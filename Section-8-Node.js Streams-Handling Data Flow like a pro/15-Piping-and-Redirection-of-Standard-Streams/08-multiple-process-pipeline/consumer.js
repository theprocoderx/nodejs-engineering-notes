// consumer.js
import readline from "node:readline";

const rl = readline.createInterface({
  input: process.stdin,
  crlfDelay: Infinity,
});

let count = 0;

for await (const line of rl) {
  count++;
  process.stdout.write(`[Alert #${count}] ${line}\n`);
}

// user@DESKTOP-UVPBEK7  08-multiple-process-pipeline  (master)➜ node producer.js | node filter.js | node consumer.js
// [Alert #1] ERROR: Database timeout
// [Alert #2] ERROR: Invalid token


// Each application has its own responsibility.

// A realistic example:
// - Producer: reads user records.
// - Filter: removes inactive users.
// - Consumer: generates a report.
// This approach makes applications reusable because each stage can be replaced independently