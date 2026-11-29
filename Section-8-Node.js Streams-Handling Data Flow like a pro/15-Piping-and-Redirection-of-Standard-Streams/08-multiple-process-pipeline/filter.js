// filter.js
import readline from "node:readline";

const rl = readline.createInterface({
  input: process.stdin,
  crlfDelay: Infinity,
});

for await (const line of rl) {
  if (line.startsWith("ERROR:")) {
    process.stdout.write(line + "\n");
  }
}