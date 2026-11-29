# Why Node.js Streams Are Fast: Comparing Streams, Sync, and Async File Writing

Your experiment demonstrates an important concept in Node.js: **Streams improve I/O efficiency by processing data incrementally rather than repeatedly opening and writing to a file.**

Let's compare all three approaches using your code.

---

## 1. Understanding Your Three Approaches

You tested three ways to write 100,000 numbers to a file.

| Approach   | API                                    | Behavior                                   |
| :--------- | :------------------------------------- | :----------------------------------------- |
| **Sync**   | `writeFileSync()` / `appendFileSync()` | Blocks thread until each write finishes    |
| **Async**  | `writeFile()` / `appendFile()`         | Non-blocking calls with callbacks/promises |
| **Stream** | `createWriteStream()`                  | Incremental writes via persistent stream   |

Your observed results:

- **Stream:** approximately 20 ms.
- **Synchronous writing:** approximately 40 seconds.
- **Asynchronous writing:** your experiment does not measure completion correctly.

> These are observations from your environment, not universal performance benchmarks.

---

## 2. Why Is the Stream So Fast?

Look at your stream implementation:

```javascript
import fs from "node:fs";

console.time();

const writeStream = fs.createWriteStream("streamNumbers.txt");

for (let i = 1; i <= 100000; i++) {
  writeStream.write(`${i}, `);
}

writeStream.end();

writeStream.on("finish", () => {
  console.log("Stream finish");
  console.timeEnd();
});
```

There are several important things happening here.

### Step 1: Create a Writable Stream

```javascript
const writeStream = fs.createWriteStream("streamNumbers.txt");
```

Node.js creates a writable stream connected to your destination file.

You can think of this stream as a controlled channel through which data travels from your application to the file.

Importantly, Node.js does not need to open and close the file for every individual number.

### Step 2: Write Data Incrementally

```javascript
for (let i = 1; i <= 100000; i++) {
  writeStream.write(`${i}, `);
}
```

This loop executes 100,000 times. Each call to:

```javascript
writeStream.write(`${i}, `);
```

submits a chunk of data to the writable stream.

But here is the important distinction:

Calling `write()` does not mean that the data has immediately been written to the physical disk. Instead, the data enters the writable stream's internal buffering mechanism.

### How Your Data Travels

```text
+-----------------------------------+
|      JavaScript Application       |
|       for loop: 1 to 100,000      |
+-----------------+-----------------+
                  |
                  v
+-----------------------------------+
|          Writable Stream          |
|       write() submits chunks      |
+-----------------+-----------------+
                  |
                  v
+-----------------------------------+
|          Internal Buffer          |
| Temporarily holds data before     |
|             writing               |
+-----------------+-----------------+
                  |
                  v
+-----------------------------------+
|            File System            |
| Data is written to streamNumbers.txt|
+-----------------------------------+
```

This buffering mechanism reduces the overhead of handling individual file-writing operations.

### Step 3: End the Writable Stream

```javascript
writeStream.end();
```

This tells Node.js:

- No more data will be submitted.
- Complete writing the buffered data.
- Finish the writable stream once all submitted data has been processed.

It does not mean that the file-writing operation has completed immediately.

### Step 4: Listen for the `finish` Event

```javascript
writeStream.on("finish", () => {
  console.log("Stream finish");
  console.timeEnd();
});
```

The `finish` event is emitted when all data has been flushed to the underlying system according to the writable stream's completion semantics.

This is why measuring time inside this event is important: you are measuring the asynchronous writing operation through stream completion, not just the execution of the loop.

---

## 3. Why Is Synchronous Writing So Slow?

Your synchronous implementation:

```javascript
console.time();

for (let i = 1; i <= 100000; i++) {
  if (i === 1) {
    fs.writeFileSync("numbers.txt", `${i}, `);
  } else {
    fs.appendFileSync("numbers.txt", `${i}, `);
  }
}

console.timeEnd();
```

Consider what happens:

1. Write the first number.
2. Wait for that synchronous file operation to finish.
3. Start the next file operation.
4. Wait again.
5. Repeat 100,000 times.

```text
Synchronous writing:
  1. Write number 1.
  2. Wait for file operation to complete.
  3. Write number 2.
  4. Wait for file operation to complete.
  5. Repeat until number 100,000.

  Blocking execution
```

The problem is not that `writeFileSync()` is inherently inefficient for every use case. The problem is that you are invoking a synchronous file operation 100,000 times. Every operation has overhead, and the JavaScript thread cannot proceed until that operation completes.

That is why your synchronous implementation takes significantly longer.

---

## 4. Why Is Your Asynchronous `writeFile()` Example Problematic?

Your third experiment:

```javascript
for (let i = 1; i <= 5000; i++) {
  if (i === 1) {
    fs.writeFile("numbers.txt", `${i},`, (err) => {
      if (err) console.log(err);

      if (i === 5000) {
        console.timeEnd();
      }
    });
  } else {
    fs.appendFile("numbers.txt", `${i},`, (err) => {
      if (err) console.log(err);

      if (i === 5000) {
        console.timeEnd();
      }
    });
  }
}
```

There are two major problems here.

### Problem 1: You Are Not Waiting for Previous Operations

The loop submits thousands of asynchronous operations without waiting for earlier operations to complete. For example:

```javascript
fs.writeFile("numbers.txt", "1,", callback);
fs.appendFile("numbers.txt", "2,", callback);
fs.appendFile("numbers.txt", "3,", callback);
```

These operations are initiated without waiting for one another. You cannot safely assume that they will complete in the order in which you submitted them. This can cause unexpected file contents because multiple operations are accessing the same file.

### Problem 2: Your Timing Condition Is Incorrect

```javascript
if (i === 5000)
```

The value of `i` is captured by the loop's execution, but the callback executes asynchronously. By the time the callback executes, the loop has already completed. However, because `i` is declared with `let` inside the loop, each iteration has its own binding, so the callback for the final iteration does see `i === 5000`.

That means your timer ends when the last iteration's callback completes, not necessarily when all earlier operations have completed. Consequently, this is not a reliable benchmark of total file-writing completion.

---

## 5. Why Not Simply Use Asynchronous `appendFile()`?

You can write sequentially using promises:

```javascript
import fs from "node:fs/promises";

console.time("Async file writing");

await fs.writeFile("numbers.txt", "1, ");

for (let i = 2; i <= 100000; i++) {
  await fs.appendFile("numbers.txt", `${i}, `);
}

console.timeEnd("Async file writing");
```

This is safer in terms of operation ordering because each operation waits for the previous one.

However, it still performs 100,000 separate asynchronous file operations. That creates substantial overhead.

Streams are designed for this kind of continuous data processing.

---

## 6. The Most Important Concept: Backpressure

There is another reason streams are useful, beyond simply writing data quickly.

Consider this:

```javascript
writeStream.write(`${i}, `);
```

The `write()` method returns a Boolean:

- **`true`:** the data was accepted, and the internal buffer has not exceeded its threshold.
- **`false`:** the internal buffer has reached or exceeded its `highWaterMark`; you should stop submitting more data until the `drain` event.

Your current loop ignores this return value:

```javascript
for (let i = 1; i <= 100000; i++) {
  writeStream.write(`${i}, `);
}
```

For 100,000 relatively small numbers, this might work without causing a serious memory problem. But this is not the production-ready pattern for an unbounded or very large data source.

A more robust implementation respects backpressure.

### Recommended Implementation

```javascript
import fs from "node:fs";

console.time("Stream writing");

const writeStream = fs.createWriteStream("streamNumbers.txt");

let i = 1;

function writeNumbers() {
  while (i <= 100000) {
    const canContinue = writeStream.write(`${i}, `);

    i++;

    if (!canContinue) {
      writeStream.once("drain", writeNumbers);
      return;
    }
  }

  writeStream.end();
}

writeStream.on("finish", () => {
  console.timeEnd("Stream writing");
  console.log("All numbers written successfully.");
});

writeStream.on("error", (err) => {
  console.error("File writing failed:", err);
});

writeNumbers();
```

Notice the important part:

```javascript
if (!canContinue) {
  writeStream.once("drain", writeNumbers);
  return;
}
```

When the internal buffer becomes full, the application pauses writing. When the buffer has drained sufficiently, Node.js emits the `drain` event, and writing resumes.

This is called **backpressure handling**.

---

## 7. Comparison: What Should You Remember?

| Aspect       | Sync FS     | Async FS            | Writable Streams |
| :----------- | :---------- | :------------------ | :--------------- |
| Blocking     | Yes         | No                  | No               |
| Incremental  | No          | Not inherently      | Yes              |
| Buffering    | OS-level    | Per-call            | Yes              |
| Continuous   | Poor        | Poor for loops      | Built for it     |
| Backpressure | None        | None built-in       | Yes              |
| Large data   | Avoid loops | Extra call overhead | Best             |

---

## 8. Real-World Applications of Writable Streams

Understanding this example is useful because the same concepts appear in real Node.js applications.

| Application            | How streams help                                                |
| :--------------------- | :-------------------------------------------------------------- |
| **Large file exports** | Generate CSV files without building the entire output in memory |
| **Log processing**     | Continuously write application logs                             |
| **File uploads**       | Process incoming file data incrementally                        |
| **Data pipelines**     | Transform and write large datasets                              |
| **HTTP responses**     | Send response data progressively                                |
| **Compression**        | Write compressed files using transform streams                  |

For example, when building an Express.js backend, you might need to export hundreds of thousands of database records into a CSV file. Using streams allows you to process and write records incrementally instead of constructing one enormous string in memory.

---

## 9. What You Should Learn From This Experiment

Your experiment demonstrates five important Node.js concepts:

1. **Synchronous I/O:** Blocks the JavaScript thread while waiting for file operations.
2. **Asynchronous I/O:** Allows JavaScript to continue while file operations execute asynchronously.
3. **Writable streams:** Provide a continuous interface for writing data incrementally.
4. **Buffering:** Temporarily holds data before it is processed by the underlying destination.
5. **Backpressure:** Prevents a fast data producer from overwhelming a slower destination.

> **One important qualification:** streams are not automatically faster than every asynchronous file operation. Your benchmark compares different workloads: 100,000 synchronous operations, 100,000 asynchronous operations (with only 5,000 in your example), and one stream with 100,000 `write()` calls. A fair benchmark should use the same number of records, ensure completion, and compare equivalent output.
