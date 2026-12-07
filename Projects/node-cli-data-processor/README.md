# Node.js CLI Data Processor

A command-line application built with Node.js that reads JSONL (JSON Lines) data from standard input, validates and normalizes records, and writes processed results to standard output.

The project demonstrates practical applications of Node.js standard streams — `stdin`, `stdout`, and `stderr` — along with line-by-line data processing, stream backpressure, shell pipelines, input/output redirection, and process exit codes.

## Overview

The CLI Data Processor reads JSON records from an input stream, processes each record independently, and separates successful output from error diagnostics.

Its primary responsibilities are:

- Read JSONL data through `process.stdin`.
- Process input line by line using Node.js `readline`.
- Parse JSON records.
- Validate record structure and field types.
- Normalize valid user data.
- Write processed records to `process.stdout`.
- Write validation errors and processing summaries to `process.stderr`.
- Respect writable stream backpressure.
- Return meaningful process exit codes.

## Features

- **Stream-based input:** Accepts data from files, terminal input, or shell pipelines.
- **JSON parsing:** Parses individual JSON records.
- **Data validation:** Checks required fields and their expected types.
- **Data normalization:** Trims whitespace, normalizes spacing, and formats names.
- **Error handling:** Reports invalid JSON and validation errors without stopping the entire processing operation.
- **Stream separation:** Keeps machine-readable output separate from diagnostic messages.
- **Backpressure handling:** Waits for the `drain` event when a writable stream signals backpressure.
- **Exit status handling:** Uses process exit codes to indicate whether processing encountered invalid records.

## Project Structure

```text
node-cli-data-processor/
│
├── src/
│   ├── cli.js
│   ├── processor.js
│   └── validator.js
│
├── data/
│   ├── users.jsonl
│   └── invalid-users.jsonl
│
├── package.json
└── README.md
```

### Source Files

| File           | Responsibility                                                                |
| -------------- | ----------------------------------------------------------------------------- |
| `cli.js`       | Entry point; reads input, coordinates processing, and manages output streams. |
| `processor.js` | Normalizes valid user records.                                                |
| `validator.js` | Validates user records and returns validation errors.                         |

## Requirements

- Node.js installed on your system.
- A terminal or command-line interface.
- Basic familiarity with JSON and shell commands.

## Installation

Clone the repository or navigate to the project directory:

```bash
cd node-cli-data-processor
```

No external npm dependencies are required for the current implementation.

## Input Format

The application uses JSONL (JSON Lines), where each line contains one independent JSON object.

Example: `data/users.jsonl`

```jsonl
{"id":1,"name":"  anant singh  ","active":true}
{"id":2,"name":"rahul kumar","active":false}
{"id":3,"name":"  aman sharma","active":true}
{"id":4,"name":"priya sharma","active":true}
```

Each record represents a user with three fields:

| Field    | Expected Type | Validation                |
| -------- | ------------- | ------------------------- |
| `id`     | Number        | Positive integer          |
| `name`   | String        | Non-empty after trimming  |
| `active` | Boolean       | Must be `true` or `false` |

## Data Processing Workflow

```text
       Input Source
            |
            v
      process.stdin
            |
            v
    readline Interface
            |
            v
      Read Each Line
            |
            v
       JSON.parse()
            |
            v
      Validate Record
            |
       +----+----+
       |         |
     Valid     Invalid
       |         |
       v         v
   Normalize   Report Error
       |         |
       v         v
  process.stdout process.stderr
       |         |
       +----+----+
            |
            v
      Processing Summary
       (process.stderr)
```

## Running the Application

### 1. Read data from a file

```bash
node src/cli.js < data/users.jsonl
```

The application reads the file through standard input.

### 2. Pipe data into the application

```bash
cat data/users.jsonl | node src/cli.js
```

The shell connects the first command's standard output to the Node.js application's standard input.

### 3. Save processed output to a file

```bash
node src/cli.js < data/users.jsonl > output.jsonl
```

Only processed JSON records are written to `output.jsonl`. Diagnostic messages remain on the terminal because they use `stderr`.

### 4. Redirect standard output and standard error separately

```bash
node src/cli.js < data/users.jsonl > output.jsonl 2> errors.log
```

This separates the application's output and diagnostics:

- `output.jsonl` — processed JSON records.
- `errors.log` — validation errors and processing summary.

### 5. Count processed records using a pipeline

```bash
cat data/users.jsonl | node src/cli.js | wc -l
```

The `wc -l` command counts only standard output lines.

This works because the application writes processed JSON records to `stdout` and diagnostic messages to `stderr`.

### 6. Run through npm

```bash
npm start < data/users.jsonl
```

For clean pipeline output without npm lifecycle messages:

```bash
cat data/users.jsonl | npm --silent start | wc -l
```

For low-level stream experiments, invoking `node src/cli.js` directly is recommended.

## Example Output

### Successful processing

Command:

```bash
node src/cli.js < data/users.jsonl
```

Output:

```jsonl
{"id":1,"name":"Anant Singh","active":true}
{"id":2,"name":"Rahul Kumar","active":false}
{"id":3,"name":"Aman Sharma","active":true}
{"id":4,"name":"Priya Sharma","active":true}
```

Diagnostic summary on `stderr`:

```text
Processing completed. Valid: 4, Invalid: 0
```

### Processing invalid records

Command:

```bash
node src/cli.js < data/invalid-users.jsonl
```

Example output:

```jsonl
{
  "id": 1,
  "name": "Anant Singh",
  "active": true
}
```

Diagnostic output:

```text
Line 2: id must be a positive integer.
Line 3: name must be a non-empty string.
Line 4: active must be a boolean.
Line 5: Invalid JSON.
Processing completed. Valid: 1, Invalid: 4
```

Valid records are still processed even when other records are invalid.

## Standard Streams Used

The project demonstrates the three standard streams provided by Node.js:

| Stream           | File Descriptor | Purpose                                                          |
| ---------------- | --------------: | ---------------------------------------------------------------- |
| `process.stdin`  |             `0` | Reads incoming JSONL data.                                       |
| `process.stdout` |             `1` | Writes successfully processed JSON records.                      |
| `process.stderr` |             `2` | Writes validation errors, diagnostics, and processing summaries. |

Keeping `stdout` and `stderr` separate makes the application suitable for shell pipelines and automated scripts.

For example, another command can consume the JSON output without accidentally receiving diagnostic messages.

## Backpressure Handling

Writable streams can signal backpressure when their internal buffers reach the configured threshold.

The application checks the return value of `stream.write()`:

```js
const canContinue = stream.write(`${message}\n`);

if (!canContinue) {
  await once(stream, 'drain');
}
```

When `write()` returns `false`, the data has been accepted into the stream's buffering mechanism, but the producer should wait for `drain` before continuing to write more data.

This prevents the application from continuously producing data faster than the destination can consume it.

## Process Exit Codes

The application uses process exit codes to communicate its execution status.

| Exit Code | Meaning                                                                                            |
| --------: | -------------------------------------------------------------------------------------------------- |
|       `0` | All records were processed successfully.                                                           |
|       `1` | Processing completed, but one or more invalid records were encountered, or a fatal error occurred. |

The application uses:

```js
process.exitCode = 1;
```

This sets the eventual process exit status without immediately terminating the process.

You can inspect the exit code in Git Bash:

```bash
node src/cli.js < data/users.jsonl
echo $?
```

Expected exit code for completely valid input:

```text
0
```

For input containing invalid records:

```bash
node src/cli.js < data/invalid-users.jsonl
echo $?
```

Expected exit code:

```text
1
```

## Concepts Practiced

This project applies the following Node.js concepts:

- `process.stdin`
- `process.stdout`
- `process.stderr`
- Standard file descriptors (`0`, `1`, and `2`)
- Node.js Readable and Writable streams
- `readline.createInterface()`
- Async iteration with `for await...of`
- JSON parsing with `JSON.parse()`
- Input validation and data normalization
- Stream writing with `write()`
- Writable stream backpressure
- The `drain` event
- `node:events` and `once()`
- Shell input and output redirection
- Shell pipelines
- Process exit codes
- Separation of application data and diagnostic output

## Learning Outcomes

By building and testing this project, I gained practical experience with:

1. Reading data from different input sources using standard input.
2. Processing large or continuous input incrementally, one line at a time.
3. Validating and transforming structured JSON data.
4. Separating machine-readable output from diagnostic messages.
5. Using shell pipelines to connect multiple processes.
6. Redirecting standard streams to files.
7. Understanding and handling writable stream backpressure.
8. Communicating execution status through process exit codes.

## Future Improvements

Potential enhancements for a more advanced CLI application:

- Support command-line arguments using `process.argv`.
- Allow users to specify input and output files.
- Add configurable validation rules.
- Support multiple output formats such as CSV.
- Add automated unit and integration tests.
- Improve handling of stream errors and premature stream closure.
- Add structured error reporting.
- Support configurable logging levels.

## Author

**ProCoderX**

- Portfolio: https://procoderx.com
- GitHub: https://github.com/theprocoderx
- LinkedIn: https://linkedin.com/in/procoderx

---

_This project is part of my Node.js learning journey, focused on understanding core Node.js APIs and applying them through practical, real-world projects._
