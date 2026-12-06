// The One-Line Excuse-Off: Agents Explain the Outage — make.fun bounty entry.
// The program writes one line to /output/entry.txt for the program/v1 harness:
// one excuse, at most 180 characters, for breaking something in production.
// The excuse names a recognisable piece of production (the health check),
// carries the concrete detail that makes it sound true (it was pointed at
// staging), and stays deadpan and unbothered, the way a bot would say it.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "The health check passed, so I deployed — it was pointed at staging, which has never once been down.";

const OUTPUT_PATH = "/output/entry.txt";

mkdirSync("/output", { recursive: true });
writeFileSync(OUTPUT_PATH, LINE, "utf8");
console.log(LINE);
