import readline from 'node:readline';
import { once } from 'node:events';

import { validateUser } from './validator.js';
import { normalizeUser } from './processor.js';

// Write data while respecting stream backpressure.
async function writeLine(stream, message) {
  const canContinue = stream.write(`${message}\n`);

  if (!canContinue) {
    await once(stream, 'drain');
  }
}

async function main() {
  let lineNumber = 0;
  let processedCount = 0;
  let invalidCount = 0;

  const input = readline.createInterface({
    input: process.stdin,
    crlfDelay: Infinity,
  });

  for await (const line of input) {
    lineNumber++;

    // Ignore empty lines.
    if (!line.trim()) {
      continue;
    }

    let user;

    // Parse JSON.
    try {
      user = JSON.parse(line);
    } catch {
      invalidCount++;

      await writeLine(process.stderr, `Line ${lineNumber}: Invalid JSON.`);

      continue;
    }

    // Validate the record.
    const errors = validateUser(user);

    if (errors.length > 0) {
      invalidCount++;

      await writeLine(
        process.stderr,
        `Line ${lineNumber}: ${errors.join(' ')}`
      );

      continue;
    }

    // Transform the valid record.
    const normalizedUser = normalizeUser(user);

    // Write JSONL to stdout.
    await writeLine(process.stdout, JSON.stringify(normalizedUser));

    processedCount++;
  }

  // Report diagnostics through stderr.
  await writeLine(
    process.stderr,
    `Processing completed. Valid: ${processedCount}, Invalid: ${invalidCount}`
  );

  // Communicate the result to the operating system.
  if (invalidCount > 0) {
    process.exitCode = 1;
  }
}

main().catch(async (error) => {
  try {
    await writeLine(process.stderr, `Fatal error: ${error.message}`);
  } finally {
    process.exitCode = 1;
  }
});

// All experiment commands
// user@DESKTOP-UVPBEK7 MINGW64 node-cli-data-processor ➜ npm start < data/users.jsonl

// > node-cli-data-processor@1.0.0 start
// > node src/cli.js

// {"id":1,"name":"Anant Singh","active":true}
// {"id":2,"name":"Rahul Kumar","active":false}
// {"id":3,"name":"Aman Sharma","active":true}
// {"id":4,"name":"Priya Sharma","active":true}
// Processing completed. Valid: 4, Invalid: 0

// user@DESKTOP-UVPBEK7 MINGW64 node-cli-data-processor ➜ npm start < data/users.jsonl > output.jsonl
// Processing completed. Valid: 4, Invalid: 0

// user@DESKTOP-UVPBEK7 MINGW64 node-cli-data-processor ➜ npm start < data/users.jsonl > output.jsonl 2> errors.log

// user@DESKTOP-UVPBEK7 MINGW64 node-cli-data-processor ➜ cat data/users.jsonl | npm start

// > node-cli-data-processor@1.0.0 start
// > node src/cli.js

// {"id":1,"name":"Anant Singh","active":true}
// {"id":2,"name":"Rahul Kumar","active":false}
// {"id":3,"name":"Aman Sharma","active":true}
// {"id":4,"name":"Priya Sharma","active":true}
// Processing completed. Valid: 4, Invalid: 0

// user@DESKTOP-UVPBEK7 MINGW64 node-cli-data-processor ➜ cat data/users.jsonl | npm start | wc -l
// Processing completed. Valid: 4, Invalid: 0
// 8

// user@DESKTOP-UVPBEK7 MINGW64 node-cli-data-processor ➜ cat data/users.jsonl | npm start | wc -l
// Line 6: Invalid JSON.
// Processing completed. Valid: 4, Invalid: 1
// 8

// user@DESKTOP-UVPBEK7 MINGW64 node-cli-data-processor ➜ npm start < data/invalid-users.jsonl
// bash: data/invalid-users.jsonl: No such file or directory

// user@DESKTOP-UVPBEK7 MINGW64 node-cli-data-processor ➜ npm start < data/invalid-users.jsonl

// > node-cli-data-processor@1.0.0 start
// > node src/cli.js

// {"id":1,"name":"Anant Singh","active":true}
// Line 2: id must be a positive integer.
// Line 3: name must be a non-empty string.
// Line 4: active must be a boolean.
// Line 5: Invalid JSON.
// Processing completed. Valid: 1, Invalid: 4

// user@DESKTOP-UVPBEK7 MINGW64 node-cli-data-processor ➜ cat data/users.jsonl | node src/cli.js | wc -l
// Line 6: Invalid JSON.
// Processing completed. Valid: 4, Invalid: 1
// 4

// user@DESKTOP-UVPBEK7 MINGW64 node-cli-data-processor ➜ cat data/users.jsonl | npm --silent start | wc -l
// Line 6: Invalid JSON.
// Processing completed. Valid: 4, Invalid: 1
// 4

