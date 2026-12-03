# Writing 100,000 Numbers Using File Descriptors in Node.js

This experiment demonstrates how writing data through a single file descriptor can significantly reduce file-writing overhead compared with repeatedly opening, writing, and appending to a file.

We will write 100,000 numbers to a file using two approaches:

1. Repeatedly using `fs.writeFileSync()` and `fs.appendFileSync()`.
2. Opening the file once with `fs.openSync()` and writing through the same file descriptor using `fs.writeSync()`.

## 1. Project Structure

```text
writing-one-lakh-numbers/
├── numbers.txt
├── number.txt
├── write-using-file-methods.js
├── write-using-file-descriptor.js
└── package.json
```

## 2. Approach 1: Using `writeFileSync()` and `appendFileSync()`

In this approach, we use `writeFileSync()` to write the first number and `appendFileSync()` to append the remaining numbers.

### Code

```js
import fs from "node:fs";

console.time("File Writing");

for (let i = 1; i <= 100000; i++) {
  if (i === 1) {
    fs.writeFileSync("numbers.txt", `${i}, `);
  } else {
    fs.appendFileSync("numbers.txt", `${i}, `);
  }
}

console.timeEnd("File Writing");
```

### Execution Time

```text
File Writing: approximately 35 seconds
```

_Note: Execution time depends on the machine, storage device, operating system, and system load._

### Why Is This Approach Slower?

The main issue is that we repeatedly perform file operations inside the loop.

- `writeFileSync()` creates or overwrites the file.
- `appendFileSync()` appends data to the file.
- Each operation involves additional file-handling overhead.
- The application performs 100,000 separate synchronous file-writing operations.

Because these are synchronous operations, the Node.js event loop cannot continue executing other JavaScript tasks while each operation is in progress.

## 3. Approach 2: Using a Single File Descriptor

Instead of repeatedly using file-writing methods, we can open the file once and reuse its file descriptor throughout the loop.

### Code

```js
import fs from "node:fs";

console.time("File Descriptor Writing");

// Open the file once.
const fd = fs.openSync("number.txt", "w");

// Write 100,000 numbers using the same file descriptor.
for (let i = 1; i <= 100000; i++) {
  fs.writeSync(fd, `${i}, `);
}

// Close the file after writing is complete.
fs.closeSync(fd);

console.timeEnd("File Descriptor Writing");
```

### Execution Time

```text
File Descriptor Writing: approximately 900ms
```

### How Does This Work?

**1. Open the file**

```js
const fd = fs.openSync("number.txt", "w");
```

- Opens the file in write mode.
- Creates the file if it does not exist.
- Truncates the existing file if it already exists.
- Returns a file descriptor that identifies the opened file.

**2. Write data using the same file descriptor**

```js
for (let i = 1; i <= 100000; i++) {
  fs.writeSync(fd, `${i}, `);
}
```

- Reuses the same file descriptor for every write.
- Avoids repeatedly opening and closing the file.
- Writes each number synchronously.

When no explicit file position is provided, Node.js writes at the current file position and advances it as data is written.

**3. Close the file**

```js
fs.closeSync(fd);
```

Closes the file descriptor and releases the associated operating-system resource.

## 4. Performance Comparison

**Approach 1: Repeated File Methods**

- Numbers written: 100,000
- File opening: Repeated
- Write operations: 100,000
- Execution time: ~35 seconds

**Approach 2: Single File Descriptor**

- Numbers written: 100,000
- File opening: Once
- Write operations: 100,000
- File closing: Once
- Execution time: ~900 ms
  **Result:** Reusing a single file descriptor was approximately **39× faster** in this experiment.

> **Note:** These are observations from one experiment, not universal performance guarantees. Run both approaches under identical conditions for a reliable benchmark.

## 5. Why Does Reusing a File Descriptor Improve Performance?

A file descriptor represents an already-open file managed by the operating system.

When we reuse it:

1. We avoid repeatedly opening and closing the file.
2. We reduce file-handling overhead.
3. We maintain the same open-file reference throughout the writing process.
4. We perform writes directly through the existing file descriptor.

The improvement comes primarily from avoiding repeated file-opening and appending operations.

However, `fs.writeSync()` is still called 100,000 times. This approach does not eliminate the overhead of individual write operations.

## 6. Is This Faster Than Node.js Streams?

Not necessarily.

This experiment compares two synchronous file-writing approaches. It does not compare file-descriptor writes against streams.

Node.js writable streams provide internal buffering and backpressure handling. Instead of issuing an individual synchronous write for every small piece of data, a stream can buffer multiple chunks and manage the underlying writes.

For large-scale or continuous data processing, streams are generally a better choice because they provide:

- Efficient buffering.
- Backpressure management.
- Non-blocking I/O.
- Memory-efficient data processing.
- Better integration with pipelines.

A fair comparison would require testing all approaches with the same data, output format, storage conditions, and completion criteria.

## 7. Important Considerations

- Always close file descriptors after completing file operations.
- Use `try...finally` or another reliable cleanup strategy when an operation can throw an error.
- Synchronous file operations block the event loop.
- For large datasets, consider buffered writes or `fs.createWriteStream()`.
- Benchmark actual completion, not just the time taken to initiate an asynchronous operation.
- Ensure all approaches write identical output before comparing performance.

## 8. Key Takeaways

- A file descriptor allows us to reuse an already-open file.
- Reusing a file descriptor avoids repeated file-opening overhead.
- `fs.writeSync()` performs synchronous writes using the supplied file descriptor.
- Fewer file-opening operations can produce substantial performance improvements.
- Synchronous file operations block the Node.js event loop.
- Streams offer buffering and backpressure, making them suitable for scalable data processing.

**The key lesson:** Understanding file descriptors helps us control file operations more directly and avoid unnecessary overhead. However, the fastest approach depends on the workload and the way data is written.

## 9. References

- [Node.js File System Documentation](https://nodejs.org/api/fs.html)
- [Node.js Streams Documentation](https://nodejs.org/api/stream.html)
- [Node.js Performance Hooks Documentation](https://nodejs.org/api/perf_hooks.html)
