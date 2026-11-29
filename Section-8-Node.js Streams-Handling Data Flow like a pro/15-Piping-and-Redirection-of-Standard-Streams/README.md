# File Descriptor Redirection and Pipes in Node.js — Understanding Process Communication

Now that you understand standard streams and file descriptors, the next step is to understand how processes communicate with each other through the operating system.

Two mechanisms are particularly important:
1. **Redirection:** Changes where a process reads input or sends output.
2. **Pipes:** Connect the output of one process to the input of another process.

These mechanisms are fundamental to command-line tools, automation scripts, build systems, log processing, and Node.js applications.

Let's understand them from the fundamentals.

---

## 1. What Is I/O Redirection?

**I/O** stands for Input/Output. By default, a command-line application commonly uses:

| File Descriptor | Standard Stream | Default Destination |
| :---: | :--- | :--- |
| `0` | `stdin` | Terminal input |
| `1` | `stdout` | Terminal output |
| `2` | `stderr` | Terminal output |

However, what happens if you want to:
- Save normal output to a file?
- Save errors to a separate file?
- Read input from an existing file?
- Send both normal output and errors to one file?

This is where **I/O redirection** becomes useful. I/O redirection allows the shell to change the source or destination associated with a process's file descriptors.

For example:

```bash
node app.js > output.txt
```

Instead of sending `stdout` to the terminal, the shell connects FD `1` to `output.txt`.

```text
Default behavior:
  Node.js process ---> stdout (FD 1) ---> Terminal
                  ---> stderr (FD 2) ---> Terminal

After `> output.txt`:
  Node.js process ---> stdout (FD 1) ---> output.txt
                  ---> stderr (FD 2) ---> Terminal (still points to terminal)
```

The important point is that Node.js does not need to change its code. The shell handles the redirection before starting the process.

---

## 2. Understanding Shell Redirection Operators

Let's examine the operators individually.

### 2.1 `>` — Redirect `stdout`

```bash
node app.js > output.txt
```

This redirects standard output (FD `1`) to a file.

```javascript
// app.js

console.log('Application started');
console.log('Processing data...');
console.log('Processing completed');
```

Run:

```bash
node app.js > output.txt
```

The terminal will not display the normal output. Instead, `output.txt` will contain:

```text
Application started
Processing data...
Processing completed
```

> **Important:** `>` creates the file if it does not exist and normally truncates it if it already exists.

### 2.2 `>>` — Append `stdout`

```bash
node app.js >> output.txt
```

Unlike `>`, this operator appends output to the existing file instead of replacing its contents. This is useful for maintaining logs.

```javascript
// app.js

process.stdout.write(`Application executed at ${new Date().toISOString()}\n`);
```

Run the application multiple times:

```bash
node app.js >> output.txt
node app.js >> output.txt
node app.js >> output.txt
```

The file will contain multiple entries.

### 2.3 `<` — Redirect `stdin`

So far, we have redirected output. But what if we want a Node.js application to read input from a file instead of waiting for terminal input? Use `<`.

```bash
node app.js < input.txt
```

Here:
- The shell opens `input.txt`.
- It connects the file to FD `0`.
- Node.js receives the file contents through `process.stdin`.

```javascript
// app.js

process.stdin.setEncoding('utf8');

process.stdin.on('data', (chunk) => {
  process.stdout.write(`Received: ${chunk}`);
});

process.stdin.on('end', () => {
  console.log('Input completed.');
});
```

Create `input.txt`:

```text
Hello from file.
Learning Node.js streams.
Understanding file descriptors.
```

Run:

```bash
node app.js < input.txt
```

Node.js reads the file through its standard input stream. Notice that the application does not need to know whether the input came from a keyboard or a file.

### 2.4 `2>` — Redirect `stderr`

We previously learned that FD `2` represents standard error. The `2>` operator redirects it:

```bash
node app.js 2> errors.txt
```

```javascript
// app.js

console.log('Application started');

console.error('Something went wrong');
```

Run:

```bash
node app.js 2> errors.txt
```

Result:
- `Application started` appears in the terminal.
- `Something went wrong` is written to `errors.txt`.

### 2.5 `2>>` — Append `stderr`

You can also append error messages:

```bash
node app.js 2>> errors.txt
```

This is useful when collecting diagnostic information across multiple executions.

---

## 3. Understanding File Descriptor Duplication: `2>&1`

This is one of the most important concepts in shell redirection. Consider:

```bash
node app.js > output.txt 2>&1
```

What does `2>&1` mean? Let's break it down:

| Part | Meaning |
| :--- | :--- |
| `2` | Standard error (FD `2`) |
| `>` | Redirect |
| `&1` | Refer to file descriptor `1` |

Therefore, `2>&1` means: **Redirect standard error to the current destination of standard output.**

```javascript
// app.js

console.log('Normal output');
console.error('Error output');
```

Run:

```bash
node app.js > output.txt 2>&1
```

Both messages will be written to `output.txt`.

### Why Does the Order Matter?

Compare these two commands:

**Command A:**

```bash
node app.js > output.txt 2>&1
```

Execution:
1. FD `1` is redirected to `output.txt`.
2. FD `2` is redirected to the current destination of FD `1`.
3. Both streams go to `output.txt`.

**Command B:**

```bash
node app.js 2>&1 > output.txt
```

Execution:
1. FD `2` is redirected to the current destination of FD `1` (the original terminal).
2. FD `1` is redirected to `output.txt`.
3. FD `2` remains connected to the original terminal.

```text
Command A: > output.txt 2>&1
  Node.js process ---> FD 1 ---> output.txt
                  ---> FD 2 ---> output.txt

Command B: 2>&1 > output.txt
  Node.js process ---> FD 1 ---> output.txt
                  ---> FD 2 ---> Terminal
```

The key concept is that `2>&1` duplicates the current destination of FD `1` at the point where the shell processes the redirection. It does not create a permanent relationship between the two descriptors.

---

## 4. What Is a Pipe (`|`)?

A **pipe** is an operating-system communication mechanism that allows one process to send data directly to another process.

In shell commands, the pipe operator is `|`:

```bash
node producer.js | node consumer.js
```

Here:
- `producer.js` writes data to `stdout`.
- The shell connects its `stdout` to a pipe.
- The shell connects that pipe to the consumer's `stdin`.
- `consumer.js` reads the incoming data.

```text
+---------------+                        +---------------+
|  producer.js  |                        |  consumer.js  |
| process.stdout|                        | process.stdin |
|   (FD 1)      |                        |   (FD 0)      |
+-------+-------+                        +-------+-------+
        |                                        ^
        |         Operating-system pipe          |
        +--- Buffered inter-process comm. -----+
```

This is called **inter-process communication (IPC)**.

> **Important distinction:** A pipe is not the same thing as a Node.js stream. A pipe is an OS-level communication mechanism, while a Node.js stream is an abstraction for handling data. Node.js can expose pipe-backed input and output through stream interfaces.

---

## 5. Build Your First Two-Process Pipeline

Let's implement a practical example using two Node.js applications:

```text
05-pipes/
│
├── producer.js
└── consumer.js
```

### Step 1: Create the Producer

`producer.js`

```javascript
const users = [
  { id: 1, name: 'Anant' },
  { id: 2, name: 'Rahul' },
  { id: 3, name: 'Aman' },
];

for (const user of users) {
  process.stdout.write(`${JSON.stringify(user)}\n`);
}
```

The producer sends JSON Lines (JSONL) to `stdout`.

### Step 2: Create the Consumer

`consumer.js`

```javascript
let input = '';

process.stdin.setEncoding('utf8');

process.stdin.on('data', (chunk) => {
  input += chunk;
});

process.stdin.on('end', () => {
  const lines = input.split('\n').filter(Boolean);

  for (const line of lines) {
    const user = JSON.parse(line);

    console.log(`User: ${user.name}`);
  }
});
```

### Step 3: Connect Both Applications

Run:

```bash
node producer.js | node consumer.js
```

Expected output:

```text
User: Anant
User: Rahul
User: Aman
```

**What happened?**
1. The producer generated JSON data.
2. Its `stdout` was connected to the OS pipe.
3. The pipe delivered data to the consumer.
4. The consumer received data through `process.stdin`.
5. The consumer parsed the JSON and displayed the results.

Neither application needed to know the implementation details of the other.

> **Important learning:** This is the foundation of composable command-line applications: each program performs one responsibility and communicates through standard streams.
>
> **Production note:** The example collects all input before parsing. For large input, use line-by-line processing with `readline` or an appropriate streaming parser so the entire dataset does not need to stay in memory.

---

## 6. How Does the Shell Connect Two Processes?

When you execute:

```bash
node producer.js | node consumer.js
```

The shell is responsible for establishing the communication channel. Conceptually, the process-launch sequence looks like this:
1. The shell creates a pipe.
2. It starts the producer process with its `stdout` connected to the pipe's write end.
3. It starts the consumer process with its `stdin` connected to the pipe's read end.
4. Both processes execute independently.
5. The consumer reads data as the producer writes it.

```text
                         SHELL
                           |
                    Creates OS Pipe
                           |
                 +---------+---------+
                 |                   |
                 v                   v
            PRODUCER            CONSUMER
                 |                   ^
                 |                   |
            stdout (FD 1)       stdin (FD 0)
                 |                   |
                 +----- OS PIPE -----+
```

The underlying OS pipe has a finite buffer. If the consumer cannot keep up, the buffer can fill, and the producer may experience **backpressure**. This connects directly to the stream backpressure concepts you studied earlier.

---

## 7. What Happens When You Use Multiple Pipes?

You can connect more than two processes:

```bash
node producer.js | node filter.js | node consumer.js
```

```text
producer.js ---> filter.js ---> consumer.js
```

Each application has its own responsibility. A realistic example:
- **Producer:** reads user records.
- **Filter:** removes inactive users.
- **Consumer:** generates a report.

This approach makes applications reusable because each stage can be replaced independently.

---

## 8. Shell Pipes vs. Node.js `.pipe()`

You have already studied `.pipe()` in Node.js. Now distinguish it from the shell pipe operator:

| Feature | Shell `\|` | Node.js `.pipe()` |
| :--- | :--- | :--- |
| **Level** | Operating system / shell | Node.js runtime |
| **Connects** | Separate processes | Readable and Writable streams |
| **Example** | `node a.js \| node b.js` | `readable.pipe(writable)` |
| **Communication** | OS pipe or shell-managed connection | Stream interface |
| **Backpressure** | Supported through OS pipe behavior | Managed by Node.js stream mechanism |

Example of Node.js `.pipe()`:

```javascript
import fs from 'node:fs';

const readable = fs.createReadStream('input.txt');
const writable = fs.createWriteStream('output.txt');

readable.pipe(writable);
```

This connects two streams within the same Node.js process. By contrast, `node producer.js | node consumer.js` connects two separate processes through an OS-level pipe.

> **Important:** For production stream pipelines inside Node.js, prefer `pipeline()` from `node:stream/promises` when you need coordinated error handling and completion.

---

## 9. Practical Experiments

Create a dedicated learning directory:

```text
15-File-Descriptor-Redirection-and-Pipes/
│
├── 01-stdout-redirection/
├── 02-stdout-append/
├── 03-stdin-redirection/
├── 04-stderr-redirection/
├── 05-stdout-stderr-combined/
├── 06-file-descriptor-duplication/
├── 07-basic-pipe/
├── 08-multiple-process-pipeline/
└── README.md
```

Work through these experiments in order:

| Experiment | Command / Concept | What to Understand |
| :---: | :--- | :--- |
| 1 | `>` | Redirect `stdout` |
| 2 | `>>` | Append `stdout` |
| 3 | `<` | Redirect `stdin` |
| 4 | `2>` | Redirect `stderr` |
| 5 | `2>>` | Append `stderr` |
| 6 | `2>&1` | Duplicate file descriptor destination |
| 7 | `\|` | Connect two processes |
| 8 | Multiple pipes | Build a multi-stage pipeline |

> **Windows-specific note:** Since you are using Windows and Git Bash, keep the shell environment in mind. The examples above use Unix-style shell syntax. Git Bash supports these operators. PowerShell also supports common native-process redirection and pipeline syntax, but its pipeline has additional PowerShell object-stream semantics. For these low-level experiments, Git Bash provides a more direct Unix-style learning environment. Also, remember that PowerShell's `2>&1` and Git Bash's `2>&1` have different underlying shell implementations, even though the basic native-process redirection concept is similar.