// Hits a running local server (next start with the Brevo mock preloaded) and checks
// which submissions would send email. Usage: BASE=http://localhost:3100 node scripts/tests/quote-spam.test.mjs
import { readFileSync, writeFileSync, existsSync } from "node:fs";

const BASE = process.env.BASE || "http://localhost:3100";
const LOG = process.env.BREVO_MOCK_LOG || "/tmp/brevo-mock-sends.jsonl";

const legit = {
  name: "Jordan Lee",
  email: "jordan@gmail.com",
  phone: "(555) 010-2030",
  company: "Acme Events",
  service: "Event Security",
  message:
    "We have a 400-person outdoor festival on March 14 from 4 to 11 PM. Looking for 6 unarmed officers for gates and the beer garden.",
  website: "",
  elapsedMs: 48000,
};

const cases = [
  {
    name: "spam Dec 9 (Pamela Perez)",
    expectSend: false,
    body: {
      name: "Pamela Perez",
      email: "pamela.perez@team.sharonhouse.co",
      phone: "(607) 463-9525",
      company: "Ogden Capital",
      service: "Other",
      message: "Hi, My family office is looking to invest in security companies like yours.",
      website: "",
      elapsedMs: 25000,
    },
  },
  {
    name: "spam Dec 7 (Thomas Evans)",
    expectSend: false,
    body: {
      name: "Thomas Evans",
      email: "thomas.evans@team.oviedoboard.co",
      phone: "(914) 704-9751",
      company: "Ogden Capital",
      service: "Other",
      message: "Hi, My family office has been following your company.",
      website: "",
    },
  },
  {
    name: "rotated spam: new company, team.*.co domain only",
    expectSend: false,
    body: { ...legit, name: "Ann Moore", email: "ann.moore@team.westbrookhall.co", company: "Harbor Partners" },
  },
  {
    name: "rotated spam: family office message only",
    expectSend: false,
    body: { ...legit, email: "x@outlook.com", company: "Birch Holdings", message: "Hello, my family office would like to talk." },
  },
  { name: "honeypot filled", expectSend: false, body: { ...legit, website: "http://spam.example" } },
  { name: "too fast (800 ms)", expectSend: false, body: { ...legit, elapsedMs: 800 } },
  { name: "legit: Jordan Lee / Acme Events", expectSend: true, body: legit },
  { name: "legit: no timing value (allowed, logged)", expectSend: true, body: { ...legit, elapsedMs: undefined } },
  {
    name: "legit: .co domain that is not team.*.co",
    expectSend: true,
    body: { ...legit, email: "sam@acme.co", company: "Acme Co" },
  },
];

function sends() {
  if (!existsSync(LOG)) return [];
  return readFileSync(LOG, "utf8").split("\n").filter(Boolean);
}

let failed = 0;
writeFileSync(LOG, "");
for (const c of cases) {
  const before = sends().length;
  const res = await fetch(`${BASE}/api/quote`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(c.body),
  });
  const json = await res.json().catch(() => ({}));
  const sent = sends().length > before;
  const ok = res.status === 200 && json.ok === true && sent === c.expectSend;
  if (!ok) failed += 1;
  console.log(`${ok ? "PASS" : "FAIL"}  ${c.name}: http=${res.status} ok=${json.ok} emailSent=${sent} (expected ${c.expectSend})`);
}
console.log(failed ? `${failed} FAILED` : "ALL PASSED");
process.exit(failed ? 1 : 0);
