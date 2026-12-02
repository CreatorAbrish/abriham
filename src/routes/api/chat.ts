import { createFileRoute } from "@tanstack/react-router";
import {
  AuthenticationError,
  ConfigurationError,
  GatewayError,
  PaymentRequiredError,
  PermissionDeniedError,
  RateLimitError,
  streamResponse,
  type ResponsesInputItem,
} from "@lovable.dev/ai-gateway";
import { env } from "cloudflare:workers";
import { checkRateLimit, type RateLimitKV } from "@/lib/rate-limit.server";
import { siteConfig } from "@/config";

type ChatRequestBody = { messages?: unknown };

type IncomingMessage = {
  role?: unknown;
  content?: unknown;
  parts?: unknown;
};

const MAX_MESSAGE_LENGTH = 2000;
const MAX_TOTAL_LENGTH = 20000;

function getClientIdentifier(request: Request): string {
  // Cloudflare sets this automatically on every request that reaches a Worker.
  return request.headers.get("cf-connecting-ip") ?? "unknown";
}

function extractMessageText(message: IncomingMessage): string {
  if (typeof message.content === "string") {
    return message.content.trim();
  }
  if (Array.isArray(message.parts)) {
    return message.parts
      .map((part) => {
        if (
          part &&
          typeof part === "object" &&
          "type" in part &&
          part.type === "text" &&
          "text" in part &&
          typeof part.text === "string"
        ) {
          return part.text;
        }
        return "";
      })
      .join("")
      .trim();
  }
  return "";
}

function mapGatewayError(err: GatewayError): { status: number; message: string } {
  console.error("[/api/chat] GatewayError", {
    code: err.code,
    httpStatus: err.httpStatus,
    outcome: err.outcome,
    ids: err.ids,
  });
  if (err instanceof PaymentRequiredError) {
    return { status: 402, message: "Kere is temporarily out of AI credits. Please try again later." };
  }
  if (err instanceof RateLimitError) {
    return { status: 429, message: "Kere is getting lots of questions right now — please wait a moment and try again." };
  }
  if (err instanceof AuthenticationError || err instanceof ConfigurationError) {
    return { status: 503, message: "Kere's AI connection needs attention. Please try again shortly." };
  }
  if (err instanceof PermissionDeniedError) {
    return { status: 403, message: "Kere doesn't have access to the AI model right now." };
  }
  return { status: 502, message: "Kere hit a snag — please try again in a moment." };
}

export const Route = createFileRoute("/api/chat")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        const identifier = getClientIdentifier(request);
        const rateLimitKv = (env as { RATE_LIMIT_KV?: RateLimitKV }).RATE_LIMIT_KV;
        const { allowed } = await checkRateLimit(rateLimitKv, identifier);
        if (!allowed) {
          return new Response("Too many requests — please try again later.", { status: 429 });
        }

        let body: ChatRequestBody;
        try {
          body = (await request.json()) as ChatRequestBody;
        } catch {
          return new Response("Invalid JSON body", { status: 400 });
        }

        const { messages } = body;
        if (!Array.isArray(messages) || messages.length === 0) {
          return new Response("Messages are required", { status: 400 });
        }

        const input: ResponsesInputItem[] = [];
        let totalChars = 0;
        for (const raw of messages) {
          if (!raw || typeof raw !== "object") continue;
          const msg = raw as IncomingMessage;
          if (msg.role !== "user" && msg.role !== "assistant") continue;
          const text = extractMessageText(msg);
          if (!text) continue;
          if (msg.role === "user" && text.length > MAX_MESSAGE_LENGTH) {
            return new Response("Message too long", { status: 413 });
          }
          totalChars += text.length;
          if (totalChars > MAX_TOTAL_LENGTH) {
            return new Response("Conversation too long", { status: 413 });
          }
          input.push({ role: msg.role, content: text });
        }

        if (input.length === 0) {
          return new Response("At least one text message is required", { status: 400 });
        }

        try {
          const gatewayStream = await streamResponse({
            model: "openai/gpt-6-astra",
            instructions: siteConfig.aiAgent.systemPrompt,
            input,
            reasoning: { effort: "low" },
          });

          const encoder = new TextEncoder();
          const stream = new ReadableStream<Uint8Array>({
            async start(controller) {
              try {
                for await (const event of gatewayStream) {
                  if (event.type === "response.output_text.delta" && event.delta) {
                    controller.enqueue(
                      encoder.encode(`data: ${JSON.stringify({ delta: event.delta })}\n\n`),
                    );
                  } else if (event.type === "response.refusal.delta" && event.delta) {
                    controller.enqueue(
                      encoder.encode(`data: ${JSON.stringify({ delta: event.delta })}\n\n`),
                    );
                  }
                }
                controller.enqueue(encoder.encode("data: [DONE]\n\n"));
              } catch (err) {
                const errorMessage =
                  err instanceof GatewayError
                    ? mapGatewayError(err).message
                    : "Kere hit a snag — please try again in a moment.";
                if (!(err instanceof GatewayError)) {
                  console.error("[/api/chat] Stream error:", err);
                }
                controller.enqueue(
                  encoder.encode(`data: ${JSON.stringify({ error: errorMessage })}\n\n`),
                );
              } finally {
                controller.close();
              }
            },
          });

          return new Response(stream, {
            headers: {
              "Content-Type": "text/event-stream; charset=utf-8",
              "Cache-Control": "no-cache, no-transform",
            },
          });
        } catch (err) {
          if (err instanceof GatewayError) {
            const { status, message } = mapGatewayError(err);
            return new Response(message, { status });
          }
          console.error("[/api/chat] Unexpected error:", err);
          return new Response("Kere hit a snag — please try again in a moment.", { status: 500 });
        }
      },
    },
  },
});