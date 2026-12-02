import { lazy, Suspense, useCallback, useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { siteConfig } from "@/config";
import avatarUrl from "@/assets/abriham-avatar.png";

function KereAvatar({ className = "" }: { className?: string }) {
  return (
    <span
      className={
        "relative inline-flex h-6 w-6 shrink-0 overflow-hidden rounded-full border border-primary/40 bg-black ring-1 ring-primary/30 " +
        className
      }
    >
      <img
        src={avatarUrl}
        alt="Kere"
        className="h-full w-full object-cover"
        loading="lazy"
      />
      <span className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-primary/30 via-transparent to-[oklch(0.5_0.13_155/0.4)] mix-blend-overlay" />
    </span>
  );
}

const AgentVisual = lazy(() => import("./AgentVisual"));
const HeroNetwork3D = lazy(() => import("./HeroNetwork3D"));

const SUGGESTIONS = [
  "Tell me about Darcho",
  "What makes Abriham's work different?",
  "How can we work together?",
  "Show me the digital menu project",
];

type ChatMessage = {
  id: string;
  role: "user" | "assistant";
  content: string;
};

type ChatStatus = "ready" | "submitted" | "streaming";

export default function AIAgent() {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [status, setStatus] = useState<ChatStatus>("ready");
  const [error, setError] = useState<string | null>(null);
  const [input, setInput] = useState("");
  const scrollRef = useRef<HTMLDivElement>(null);
  const messagesRef = useRef<ChatMessage[]>([]);
  const abortRef = useRef<AbortController | null>(null);

  messagesRef.current = messages;
  const isBusy = status === "submitted" || status === "streaming";
  const active = isBusy || messages.length > 0;

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, status]);

  const sendMessage = useCallback(async (text: string) => {
    const trimmed = text.trim();
    if (!trimmed) return;

    const userMessage: ChatMessage = {
      id: `user-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      role: "user",
      content: trimmed,
    };
    const assistantId = `assistant-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
    const history = [...messagesRef.current, userMessage];

    setMessages(history);
    setError(null);
    setStatus("submitted");

    const controller = new AbortController();
    abortRef.current = controller;

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: history.map(({ role, content }) => ({ role, content })),
        }),
        signal: controller.signal,
      });

      if (!response.ok || !response.body) {
        const serverMessage = (await response.text()).trim();
        setError(serverMessage || "Kere hit a snag — please try again in a moment.");
        setStatus("ready");
        return;
      }

      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      let buffer = "";
      let receivedText = "";

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        buffer += decoder.decode(value, { stream: true });

        const lines = buffer.split("\n");
        buffer = lines.pop() ?? "";

        for (const rawLine of lines) {
          const line = rawLine.trim();
          if (!line.startsWith("data:")) continue;
          const payload = line.slice(5).trim();
          if (!payload || payload === "[DONE]") continue;

          let parsed: { delta?: string; error?: string };
          try {
            parsed = JSON.parse(payload) as { delta?: string; error?: string };
          } catch {
            continue;
          }

          if (parsed.error) {
            setError(parsed.error);
            continue;
          }

          if (parsed.delta) {
            receivedText += parsed.delta;
            setStatus("streaming");
            setMessages((prev) => {
              const exists = prev.some((m) => m.id === assistantId);
              if (exists) {
                return prev.map((m) =>
                  m.id === assistantId ? { ...m, content: receivedText } : m,
                );
              }
              return [...prev, { id: assistantId, role: "assistant", content: receivedText }];
            });
          }
        }
      }
    } catch (err) {
      if (!(err instanceof DOMException && err.name === "AbortError")) {
        setError("Kere hit a snag — please try again in a moment.");
      }
    } finally {
      if (abortRef.current === controller) {
        abortRef.current = null;
      }
      setStatus("ready");
    }
  }, []);

  const submit = (text: string) => {
    if (!text.trim() || isBusy) return;
    setInput("");
    void sendMessage(text);
  };

  const stop = () => {
    abortRef.current?.abort();
  };

  // Listen for "Discuss with Kere" triggers from project cards.
  useEffect(() => {
    const handler = (e: Event) => {
      const detail = (e as CustomEvent<{ prompt: string }>).detail;
      if (!detail?.prompt) return;
      document.getElementById("agent")?.scrollIntoView({ behavior: "smooth" });
      setTimeout(() => {
        void sendMessage(detail.prompt);
      }, 350);
    };
    window.addEventListener("discuss-with-kere", handler as EventListener);
    return () => window.removeEventListener("discuss-with-kere", handler as EventListener);
  }, [sendMessage]);

  return (
    <section id="agent" className="relative isolate overflow-hidden">
      <div className="pointer-events-none absolute inset-0 -z-10">
        <Suspense fallback={null}>
          <HeroNetwork3D density={0.5} opacity={0.5} />
        </Suspense>
        <div className="absolute inset-0 bg-background/50" />
      </div>
      <div className="mx-auto max-w-7xl px-6 py-32 md:px-12">
      <div className="mb-12 max-w-3xl">
        <div className="text-mono mb-4 text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
          ✦ Conversational layer
        </div>
        <h2 className="text-display text-[clamp(2.5rem,6vw,5rem)] font-medium">
          Meet <span className="italic font-light text-gradient-gold">Kere</span>.
        </h2>
        <p className="mt-6 text-base text-muted-foreground md:text-lg">
          Kere is Abriham's portfolio AI — trained on every project, decision, and outcome. Ask anything.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-5">
        {/* Chat */}
        <div className="lg:col-span-3 relative overflow-hidden rounded-3xl glass-panel shimmer-border">
          <div className="flex items-center justify-between border-b border-border/60 px-5 py-3 text-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
            <div className="flex items-center gap-2">
              <span className="relative flex h-2 w-2">
                <span className={`absolute inset-0 rounded-full ${isBusy ? "animate-ping bg-primary" : ""}`} />
                <span className="relative h-2 w-2 rounded-full bg-primary" />
              </span>
              kere@kassa.dev — online
            </div>
            <div>v1.0</div>
          </div>

          <div
            ref={scrollRef}
            className="h-[28rem] overflow-y-auto px-5 py-6 text-sm md:h-[32rem]"
          >
            {messages.length === 0 && (
              <div className="text-foreground/90">
                <span className="flex items-center gap-2 text-mono text-[10px] uppercase tracking-[0.3em] text-primary">
                  <KereAvatar />
                  kere
                </span>
                <p className="mt-2 leading-relaxed cursor-caret">{siteConfig.aiAgent.greeting}</p>
              </div>
            )}

            <AnimatePresence initial={false}>
              {messages.map((m) => {
                const isUser = m.role === "user";
                return (
                  <motion.div
                    key={m.id}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mt-5"
                  >
                    <div className="flex items-center gap-2 text-mono text-[10px] uppercase tracking-[0.3em]">
                      {!isUser && <KereAvatar />}
                      <span className={isUser ? "text-muted-foreground" : "text-primary"}>
                        {isUser ? "you" : "kere"}
                      </span>
                    </div>
                    <p className="mt-2 whitespace-pre-wrap leading-relaxed text-foreground/90">
                      {m.content}
                    </p>
                  </motion.div>
                );
              })}
            </AnimatePresence>

            {status === "submitted" && (
              <div className="mt-5">
                <div className="flex items-center gap-2 text-mono text-[10px] uppercase tracking-[0.3em] text-primary">
                  <KereAvatar />
                  kere
                </div>
                <div className="mt-2 flex gap-1">
                  {[0, 1, 2].map((i) => (
                    <span
                      key={i}
                      className="inline-block h-1.5 w-1.5 animate-pulse rounded-full bg-primary"
                      style={{ animationDelay: `${i * 120}ms` }}
                    />
                  ))}
                </div>
              </div>
            )}

            {error && (
              <p className="mt-5 text-mono text-xs text-destructive">
                {error}
              </p>
            )}
          </div>

          {/* Suggestions */}
          {messages.length === 0 && (
            <div className="flex flex-wrap gap-2 border-t border-border/60 px-5 py-3">
              {SUGGESTIONS.map((s) => (
                <button
                  key={s}
                  onClick={() => submit(s)}
                  data-cursor="hover"
                  className="rounded-full border border-border bg-card/40 px-3 py-1.5 text-xs text-muted-foreground transition hover:border-primary/50 hover:text-foreground"
                >
                  {s}
                </button>
              ))}
            </div>
          )}

          {/* Composer */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              submit(input);
            }}
            className="flex items-center gap-2 border-t border-border/60 px-3 py-3"
          >
            <span className="text-mono pl-2 text-xs text-primary">{">"}</span>
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask Kere anything…"
              className="text-mono flex-1 bg-transparent text-sm text-foreground placeholder:text-muted-foreground/60 focus:outline-none"
              autoFocus
            />
            {isBusy ? (
              <button
                type="button"
                onClick={stop}
                data-cursor="hover"
                className="rounded-full border border-border bg-card/60 px-4 py-1.5 text-xs font-medium text-foreground transition hover:border-primary/50"
              >
                Stop
              </button>
            ) : (
              <button
                type="submit"
                disabled={!input.trim()}
                data-cursor="hover"
                className="rounded-full bg-primary px-4 py-1.5 text-xs font-medium text-primary-foreground transition disabled:opacity-40"
              >
                Send ↵
              </button>
            )}
          </form>
        </div>

        {/* Visual */}
        <div className="relative h-[24rem] overflow-hidden rounded-3xl glass-panel lg:col-span-2 lg:h-auto">
          <Suspense fallback={null}>
            <AgentVisual active={active} />
          </Suspense>
          <div className="pointer-events-none absolute inset-x-0 bottom-0 p-5">
            <div className="text-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
              {isBusy ? "✦ Kere is thinking" : active ? "✦ Listening" : "✦ Idle"}
            </div>
          </div>
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_120%,transparent,oklch(0.07_0.005_60)_75%)]" />
        </div>
      </div>
      </div>
    </section>
  );
}
