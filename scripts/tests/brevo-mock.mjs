// Preloaded with NODE_OPTIONS="--import ./scripts/tests/brevo-mock.mjs" for local tests only.
// Intercepts the Brevo send so no real email goes out, and records each attempted send.
import { appendFileSync } from "node:fs";

const LOG = process.env.BREVO_MOCK_LOG || "/tmp/brevo-mock-sends.jsonl";
const realFetch = globalThis.fetch;

globalThis.fetch = async (input, init) => {
  const url = typeof input === "string" ? input : input?.url ?? String(input);
  if (url.startsWith("https://api.brevo.com/")) {
    let payload = {};
    try {
      payload = JSON.parse(init?.body ?? "{}");
    } catch {}
    appendFileSync(
      LOG,
      JSON.stringify({ to: payload.to, subject: payload.subject, replyTo: payload.replyTo }) + "\n",
    );
    return new Response(JSON.stringify({ messageId: "mock" }), {
      status: 201,
      headers: { "content-type": "application/json" },
    });
  }
  return realFetch(input, init);
};
