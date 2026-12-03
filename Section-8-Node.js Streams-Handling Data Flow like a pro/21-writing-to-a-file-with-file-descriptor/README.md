# Writing to a File Using File Descriptors in Node.js

Node.js provides low-level file system APIs that allow us to write data directly to files using **file descriptors**.

Unlike high-level methods such as `fs.writeFile()` and `fs.appendFile()`, file descriptor operations provide greater control over how data is written, where writing begins, and how many bytes are written.

Understanding file descriptor-based writing is essential when working with large files, binary data, random-access file operations, and applications that require precise control over file I/O.

## 1. What Is Writing to a File Using a File Descriptor?

A file descriptor (FD) is a numeric identifier returned by the operating system when a file is successfully opened.

Node.js uses this identifier to perform operations on the opened file.

The general workflow is:

1. Open a file using `fs.open()`.
2. Receive a file descriptor.
3. Write data using `fs.write()`.
4. Check how many bytes were written.
5. Close the file descriptor using `fs.close()`.

**Basic workflow:**

```text
Open File
    |
    v
Receive File Descriptor
    |
    v
Write Data
    |
    v
Check Bytes Written
    |
    v
Close File Descriptor
```

## 2. Writing to a File Using Callback-Based APIs

Node.js provides `fs.write()` to write data through an existing file descriptor.

### Syntax

```js
fs.write(fd, buffer, offset, length, position, callback);
```

### Parameters

| Parameter  | Description                                                               |
| ---------- | ------------------------------------------------------------------------- |
| `fd`       | File descriptor returned by `fs.open()`                                   |
| `buffer`   | Buffer containing the data to write                                       |
| `offset`   | Starting offset in the buffer                                             |
| `length`   | Maximum number of bytes to write                                          |
| `position` | File position where writing begins; `null` uses the current file position |
| `callback` | Receives the error and number of bytes written                            |

The callback has the following signature:

```js
(err, bytesWritten, buffer) => {};
```

### Example

```js
import fs from "node:fs";

fs.open("output.txt", "w", (err, fd) => {
  if (err) {
    console.error("Error opening file:", err.message);
    return;
  }

  const buffer = Buffer.from("Hello, Node.js!");

  fs.write(fd, buffer, 0, buffer.length, 0, (err, bytesWritten) => {
    if (err) {
      console.error("Error writing file:", err.message);
    } else {
      console.log(`${bytesWritten} bytes written successfully.`);
    }

    fs.close(fd, (closeErr) => {
      if (closeErr) {
        console.error("Error closing file:", closeErr.message);
      }
    });
  });
});
```

**Important:** `fs.write()` may write fewer bytes than requested. Always inspect `bytesWritten` when complete output is required.

## 3. Understanding Buffer Offset, Length, and File Position

These three parameters control different aspects of the write operation.

Consider:

```js
const buffer = Buffer.from("Hello Node.js");
```

```js
fs.write(fd, buffer, 6, 6, 0, callback);
```

| Parameter     | Value | Meaning                                       |
| ------------- | ----: | --------------------------------------------- |
| Buffer offset |   `6` | Start reading from byte index 6 in the buffer |
| Length        |   `6` | Write up to 6 bytes                           |
| File position |   `0` | Start writing at byte position 0 in the file  |

The written data will be:

```text
Node.j
```

Remember:

- Buffer offset determines where data is read from the buffer.
- Length determines how many bytes are requested.
- File position determines where those bytes are written in the file.

These values are measured in bytes, not JavaScript characters.

## 4. Understanding Partial Writes

A successful `fs.write()` call does not guarantee that all requested bytes have been written.

For example:

```js
fs.write(fd, buffer, 0, buffer.length, 0, (err, bytesWritten) => {
  if (err) {
    console.error(err);
    return;
  }

  console.log("Requested bytes:", buffer.length);
  console.log("Actual bytes written:", bytesWritten);
});
```

If the requested length is 100 bytes but `bytesWritten` is 60, only 60 bytes were written.

The remaining 40 bytes must be written separately.

This behavior is known as a **partial write**.

### Why Do Partial Writes Matter?

Partial writes are important when:

- Writing large amounts of data.
- Working with low-level file descriptors.
- Handling binary files.
- Implementing reliable file-writing utilities.
- Working with APIs that do not guarantee a complete write in one operation.

### Production-Oriented Partial Write Example

A reliable implementation should continue writing until the entire buffer has been written.

```js
import fs from "node:fs";

function writeAll(fd, buffer, position, callback) {
  let offset = 0;

  function writeNext() {
    if (offset >= buffer.length) {
      callback(null, offset);
      return;
    }

    fs.write(
      fd,
      buffer,
      offset,
      buffer.length - offset,
      position === null ? null : position + offset,
      (err, bytesWritten) => {
        if (err) {
          callback(err);
          return;
        }

        if (bytesWritten === 0) {
          callback(new Error("Unable to make progress while writing."));
          return;
        }

        offset += bytesWritten;
        writeNext();
      },
    );
  }

  writeNext();
}
```

Usage:

```js
import fs from "node:fs";

fs.open("output.txt", "w", (err, fd) => {
  if (err) {
    console.error("Open failed:", err.message);
    return;
  }

  const buffer = Buffer.from("Writing complete data using a file descriptor.");

  writeAll(fd, buffer, 0, (err, bytesWritten) => {
    if (err) {
      console.error("Write failed:", err.message);
    } else {
      console.log(`${bytesWritten} bytes written successfully.`);
    }

    fs.close(fd, (closeErr) => {
      if (closeErr) {
        console.error("Close failed:", closeErr.message);
      }
    });
  });
});
```

**Important:** This example is designed for sequential writes to one file descriptor. Avoid overlapping writes against the same descriptor without coordinating their file positions.

## 5. Writing Data at Different File Positions

The `position` argument determines where data is written.

```js
fs.write(fd, buffer, 0, buffer.length, 0, callback);
```

This writes at the beginning of the file.

```js
fs.write(fd, buffer, 0, buffer.length, 10, callback);
```

This writes starting at byte position 10.

### Understanding File Positions

| Position | Behavior                                 |
| -------- | ---------------------------------------- |
| `0`      | Write from the beginning                 |
| `10`     | Write from byte position 10              |
| `null`   | Use and update the current file position |

If writing starts beyond the current end of a regular file, the intervening region reads as zero bytes on filesystems that support sparse files.

### Example: Writing at a Specific Position

```js
import fs from "node:fs";

fs.open("output.txt", "r+", (err, fd) => {
  if (err) {
    console.error("Open failed:", err.message);
    return;
  }

  const buffer = Buffer.from("Node.js");

  fs.write(fd, buffer, 0, buffer.length, 6, (err, bytesWritten) => {
    if (err) {
      console.error("Write failed:", err.message);
    } else {
      console.log(`${bytesWritten} bytes written at position 6.`);
    }

    fs.close(fd, (closeErr) => {
      if (closeErr) console.error(closeErr);
    });
  });
});
```

**Note:** The `r+` flag opens an existing file without truncating its content. If the file does not exist, opening it fails.

## 6. Appending Data Using File Descriptors

To append data, open the file using the `a` flag.

```js
import fs from "node:fs";

fs.open("output.txt", "a", (err, fd) => {
  if (err) {
    console.error("Open failed:", err.message);
    return;
  }

  const buffer = Buffer.from("\nNew data appended.");

  fs.write(fd, buffer, 0, buffer.length, null, (err, bytesWritten) => {
    if (err) {
      console.error("Write failed:", err.message);
    } else {
      console.log(`${bytesWritten} bytes appended successfully.`);
    }

    fs.close(fd, (closeErr) => {
      if (closeErr) console.error(closeErr);
    });
  });
});
```

The `a` flag:

- Creates the file if it does not exist.
- Preserves existing content.
- Appends new data to the end of the file.

**Important:** On Linux, positional writes to a file opened in append mode are ignored and data is always appended. Avoid relying on a custom file position when using append mode.

## 7. Writing to a File Using Synchronous APIs

Node.js also provides `fs.writeSync()` for synchronous file writing.

### Syntax

```js
fs.writeSync(fd, buffer, offset, length, position);
```

It returns the number of bytes written.

### Example

```js
import fs from "node:fs";

let fd;

try {
  fd = fs.openSync("output.txt", "w");

  const buffer = Buffer.from("Hello from writeSync!");

  const bytesWritten = fs.writeSync(fd, buffer, 0, buffer.length, 0);

  console.log(`${bytesWritten} bytes written successfully.`);
} catch (err) {
  console.error("File operation failed:", err.message);
} finally {
  if (fd !== undefined) {
    fs.closeSync(fd);
  }
}
```

### When Should You Use `writeSync()`?

Synchronous APIs block the Node.js event loop while the operation is in progress.

Use them selectively for:

- Small scripts.
- Command-line utilities.
- Startup-time operations.
- Controlled one-off tasks.

For production servers handling concurrent requests, asynchronous APIs are generally preferable.

## 8. Writing to a File Using Promise-Based APIs

Node.js provides `FileHandle.write()` through `node:fs/promises`.

This API works naturally with `async/await`.

### Example

```js
import fs from "node:fs/promises";

async function writeFile() {
  let fileHandle;

  try {
    fileHandle = await fs.open("output.txt", "w");

    const buffer = Buffer.from("Hello from promise-based file writing!");

    const { bytesWritten } = await fileHandle.write(
      buffer,
      0,
      buffer.length,
      0,
    );

    console.log(`${bytesWritten} bytes written successfully.`);
  } catch (err) {
    console.error("File operation failed:", err.message);
  } finally {
    await fileHandle?.close();
  }
}

await writeFile();
```

### Writing a Complete Buffer with Promise-Based APIs

For reliable output, handle partial writes explicitly:

```js
import fs from "node:fs/promises";

async function writeAll(fileHandle, buffer, position = null) {
  let offset = 0;

  while (offset < buffer.length) {
    const { bytesWritten } = await fileHandle.write(
      buffer,
      offset,
      buffer.length - offset,
      position === null ? null : position + offset,
    );

    if (bytesWritten === 0) {
      throw new Error("Unable to make progress while writing.");
    }

    offset += bytesWritten;
  }

  return offset;
}
```

Usage:

```js
import fs from "node:fs/promises";

async function main() {
  let fileHandle;

  try {
    fileHandle = await fs.open("output.txt", "w");

    const buffer = Buffer.from("Complete file writing with FileHandle.");

    const bytesWritten = await writeAll(fileHandle, buffer, 0);

    console.log(`${bytesWritten} bytes written successfully.`);
  } catch (err) {
    console.error("Write failed:", err.message);
  } finally {
    await fileHandle?.close();
  }
}

await main();
```

This example writes the entire buffer before proceeding.

## 9. Writing Strings Directly

The `fs.write()` API also supports strings.

### Syntax

```js
fs.write(fd, string, position, encoding, callback);
```

Example:

```js
import fs from "node:fs";

fs.open("output.txt", "w", (err, fd) => {
  if (err) {
    console.error("Open failed:", err.message);
    return;
  }

  fs.write(fd, "Hello directly from a string!", 0, "utf8", (err, written) => {
    if (err) {
      console.error("Write failed:", err.message);
    } else {
      console.log("Bytes written:", written);
    }

    fs.close(fd, (closeErr) => {
      if (closeErr) console.error(closeErr);
    });
  });
});
```

For binary data and precise byte-level operations, use a `Buffer`.

**Important:** The string overload reports the number of bytes written, not necessarily the number of JavaScript characters. For example, a Unicode character can occupy multiple UTF-8 bytes.

## 10. File Descriptor Writing vs. High-Level File Writing

Node.js provides multiple ways to write files.

| API                      | Level        | Control | Typical use                              |
| ------------------------ | ------------ | ------- | ---------------------------------------- |
| `fs.write()`             | Low-level    | High    | File descriptor operations               |
| `fs.writeSync()`         | Low-level    | High    | Synchronous file writing                 |
| `FileHandle.write()`     | Low-level    | High    | Promise-based file descriptor operations |
| `fs.writeFile()`         | High-level   | Lower   | Writing complete file content            |
| `fs.appendFile()`        | High-level   | Lower   | Appending complete content               |
| `fs.createWriteStream()` | Stream-based | High    | Large or continuous data                 |

### When Should You Use Each API?

- Use `fs.write()` when you need callback-based control over a file descriptor.
- Use `fs.writeSync()` for controlled synchronous operations.
- Use `FileHandle.write()` when working with promise-based file operations.
- Use `fs.writeFile()` when writing complete content without managing a descriptor yourself.
- Use `fs.appendFile()` for straightforward append operations.
- Use `fs.createWriteStream()` for large or continuous data where buffering and backpressure matter.

## 11. Best Practices

1. **Always handle errors:** File operations can fail due to permissions, invalid paths, missing directories, or filesystem issues.
2. **Close file descriptors:** Release resources after completing file operations.
3. **Handle partial writes:** Do not assume one write operation always writes the entire requested buffer.
4. **Use asynchronous APIs:** Avoid blocking the event loop in production server applications.
5. **Choose the correct file flag:** Understand whether opening a file will create, truncate, or append.
6. **Use buffers for binary data:** Buffers provide precise control over byte-level operations.
7. **Avoid overlapping writes:** Coordinate writes when multiple operations share the same file descriptor.
8. **Use streams for large data:** Streams provide a more suitable abstraction for continuous data processing.

## 12. Key Takeaways

- A file descriptor provides direct access to an opened file.
- `fs.write()` writes data using callback-based APIs.
- `fs.writeSync()` performs synchronous writes.
- `FileHandle.write()` supports promise-based file operations.
- Buffer offset, length, and file position control different parts of a write operation.
- Partial writes must be handled when complete output is required.
- The `a` flag enables append behavior.
- File descriptors should always be closed when no longer needed.
- Streams are generally more appropriate for large or continuous data processing.

## 13. Practice Exercises

1. Open a file using the `w` flag and write a string using `fs.write()`.
2. Write a `Buffer` containing binary data to a file.
3. Write data at byte position 10 using the `r+` flag.
4. Append multiple records using the `a` flag.
5. Implement a function that handles partial writes.
6. Write the same data using `fs.writeSync()`.
7. Rewrite the example using `FileHandle.write()` and `async/await`.
8. Handle errors when the file does not exist or permission is denied.
9. Compare file descriptor writing with `fs.writeFile()`.
10. Write a large file using `fs.createWriteStream()` and compare its behavior with file descriptor-based writing.

## References

- [Node.js File System Documentation](https://nodejs.org/api/fs.html)
- [Node.js `fs.write()` Documentation](https://nodejs.org/api/fs.html#fswritefd-buffer-offset-length-position-callback)
- [Node.js `fs.writeSync()` Documentation](https://nodejs.org/api/fs.html#fswritesyncfd-buffer-offset-length-position)
- [Node.js FileHandle Documentation](https://nodejs.org/api/fs.html#filehandlewritebuffer-offset-length-position)
- [Node.js Streams Documentation](https://nodejs.org/api/stream.html)
