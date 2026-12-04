# Working with Streams Using Promises in Node.js

Node.js provides a Promise-based File System API that allows us to work with files using `async/await`.

We can combine this API with Node.js Streams to efficiently read and write large files without loading the entire file into memory.

In this example, we will copy an MP4 video from one location to another using:

- `fs.open()` to open files.
- `FileHandle.createReadStream()` to create a readable stream.
- `FileHandle.createWriteStream()` to create a writable stream.
- `pipeline()` to transfer data between streams.
- `console.time()` to measure execution time.

## 1. Project Structure

```text
working-with-streams-using-promises/
├── app.js
├── streams.mp4
└── package.json
```

The source video is located on the desktop, and the copied video will be created in the project directory.

## 2. Import Required Modules

```js
import fs from "node:fs/promises";
import { pipeline } from "node:stream/promises";
```

We import two modules:

- `node:fs/promises`: Provides Promise-based file operations.
- `node:stream/promises`: Provides Promise-based stream utilities, including `pipeline()`.

## 3. Opening Files Using Promises

Before creating streams, we need to open the source and destination files.

```js
const sourcePath = String.raw`C:\Users\user\Desktop\streams.mp4`;

const fileHandleRead = await fs.open(sourcePath, "r");

const fileHandleWrite = await fs.open("streams-copy.mp4", "w");
```

### Understanding the file flags

**Source file:**

```js
await fs.open(sourcePath, "r");
```

- Opens the existing file in read-only mode.
- Does not modify the original file.
- Throws an error if the source file does not exist.

**Destination file:**

```js
await fs.open("streams-copy.mp4", "w");
```

- Creates the destination file if it does not exist.
- Truncates the existing file if it already exists.
- Opens the file in write-only mode.

## 4. Creating a Readable Stream

Once the source file is open, we can create a readable stream using its FileHandle.

```js
const readStream = fileHandleRead.createReadStream();
```

The `createReadStream()` method creates a readable stream associated with the already-open file.

The stream reads data in chunks instead of loading the entire MP4 file into memory.

**Important:** We do not pass the file path to `createReadStream()` because the FileHandle already identifies the opened file.

## 5. Creating a Writable Stream

Similarly, we can create a writable stream using the destination FileHandle.

```js
const writeStream = fileHandleWrite.createWriteStream();
```

The writable stream allows us to write incoming chunks to the destination file.

As data arrives from the readable stream, it is written to the destination without requiring us to manually manage every file-writing operation.

## 6. Connecting Readable and Writable Streams

We can connect the two streams using `pipe()`.

```js
readStream.pipe(writeStream);
```

The `pipe()` method transfers data from the readable stream to the writable stream.

It also handles backpressure by preventing the readable stream from continuously overwhelming the writable stream.

### Why not manually write every chunk?

We could also implement the transfer manually:

```js
readStream.on("data", (chunk) => {
  writeStream.write(chunk);
});
```

However, this approach is incomplete for a reliable file-copy implementation.

We would need to handle:

- Backpressure when `write()` returns `false`.
- The `drain` event.
- Readable and writable stream errors.
- Proper completion of the destination stream.

For this reason, using `pipe()` or `pipeline()` is preferable.

## 7. Using pipeline() with Promises

Node.js provides `pipeline()` through `node:stream/promises`.

Unlike the basic `pipe()` method, the Promise-based `pipeline()` allows us to use `await` and handles stream errors and cleanup more reliably.

```js
await pipeline(readStream, writeStream);
```

The Promise resolves when the pipeline completes successfully and rejects if an error occurs.

This makes it particularly useful when working with asynchronous file operations.

## 8. Complete Example

Here is the complete implementation using Promise-based FileHandles and Streams.

### app.js

```js
import fs from "node:fs/promises";
import { pipeline } from "node:stream/promises";

console.time("MP4 File Copy");

const sourcePath = String.raw`C:\Users\user\Desktop\streams.mp4`;

// Open source and destination files.
const fileHandleRead = await fs.open(sourcePath, "r");
const fileHandleWrite = await fs.open("streams-copy.mp4", "w");

// Create readable and writable streams.
const readStream = fileHandleRead.createReadStream();
const writeStream = fileHandleWrite.createWriteStream();

try {
  // Transfer data from source to destination.
  await pipeline(readStream, writeStream);

  console.log("File copied successfully.");
} catch (error) {
  console.error("File copying failed:", error);
  process.exitCode = 1;
} finally {
  console.timeEnd("MP4 File Copy");
}
```

**Note:** FileHandle-created streams automatically close their associated file handles by default when the streams finish or fail. Avoid closing those same handles again after automatic closure.

## 9. Understanding the Data Flow

The overall process can be represented as follows:

```text
Source MP4 File
      |
      v
fs.open(sourcePath, "r")
      |
      v
FileHandle.createReadStream()
      |
      v
   Readable
    Stream
      |
      | pipeline()
      v
   Writable
    Stream
      |
      v
FileHandle.createWriteStream()
      |
      v
fs.open(destinationPath, "w")
      |
      v
Destination MP4 File
```

The readable stream retrieves data in chunks, while the writable stream writes those chunks to the destination file.

The entire file does not need to be loaded into memory at once.

## 10. Important Concepts

| Concept               | Purpose                                                        |
| --------------------- | -------------------------------------------------------------- |
| `fs.open()`           | Opens a file and returns a FileHandle                          |
| `createReadStream()`  | Creates a readable stream from an opened file                  |
| `createWriteStream()` | Creates a writable stream from an opened file                  |
| `pipe()`              | Connects readable and writable streams                         |
| `pipeline()`          | Connects streams with error handling and completion management |
| `await`               | Waits for the asynchronous pipeline to finish                  |

## 11. Key Takeaways

- Promise-based File System APIs can be combined with Node.js Streams.
- A FileHandle can create readable and writable streams.
- Streams process large files in chunks rather than loading everything into memory.
- `pipe()` automatically manages backpressure.
- `pipeline()` provides better error handling and Promise-based completion.
- FileHandle-created streams close their associated handles automatically by default.

**The key lesson:** Combining Promise-based FileHandles with Node.js Streams gives us a practical way to perform efficient, memory-conscious file operations.

## 12. References

- [Node.js File System Documentation](https://nodejs.org/api/fs.html)
- [Node.js Streams Documentation](https://nodejs.org/api/stream.html)
- [Node.js Stream Promises API](https://nodejs.org/api/stream.html#streams-promises-api)
