// producer.js
const events = [
  "INFO: Server started",
  "ERROR: Database timeout",
  "INFO: Request received",
  "ERROR: Invalid token",
];

for (const line of events) {
  process.stdout.write(line + "\n");
}