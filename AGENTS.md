# Architecture rules

- Keep optional repository, status, and tag fields in the existing project configuration and render them in the shared Projects component; this preserves existing live-project behavior while supporting undeployed projects.
- Route Kere chat (`/api/chat`) through `@lovable.dev/ai-gateway` `streamResponse` and stream SSE `{ delta }` events to `AIAgent.tsx`, so chat works on Lovable's managed `LOVABLE_API_KEY` without an external provider key.