# Node.js File Operations Using File Descriptors

Since you have already studied File Descriptors, their types, and standard file descriptors (`0`, `1`, and `2`), the next step is to understand how Node.js uses file descriptors to perform low-level file operations.

We will approach this from the fundamentals, understand what happens internally, and then implement practical examples.

The main objective is to understand how Node.js interacts with files through file descriptors rather than relying only on high-level APIs such as `fs.readFile()` and `fs.writeFile()`.

---

## 1. What Are File Operations Using File Descriptors?

When you open a file in Node.js, the operating system provides a file descriptor (FD), which is an integer identifying an open file resource within the process.

Node.js can use this descriptor to perform operations such as:
- Reading data from a file.
- Writing data to a file.
- Reading or modifying specific portions of a file.
- Managing the current file position.
- Closing the file when operations are complete.

Consider this basic example:

```javascript
import fs from "node:fs";

const fd = fs.openSync("example.txt", "w");

fs.writeSync(fd, "Hello from Node.js");

fs.closeSync(fd);
```

The execution flow is:

```text
1. fs.openSync()
   Open the file and obtain an FD
        |
        v
2. fs.writeSync()
   Write data using the FD
        |
        v
3. fs.closeSync()
   Release the open file resource
```

The important relationship is:

```text
File ---> Open ---> File Descriptor ---> Read/Write ---> Close
```

---

## 2. Understanding the Node.js File System APIs

Node.js provides the built-in `node:fs` module for interacting with the file system.

There are three major API styles:

| API style | Description |
| :--- | :--- |
| **Synchronous** | Blocks the JavaScript execution thread until the operation completes |
| **Callback-based asynchronous** | Performs operations asynchronously and reports results through callbacks |
| **Promise-based asynchronous** | Performs operations asynchronously and supports `async/await` |

For file descriptor operations, you should understand all three, but prioritize asynchronous operations for application development.

---

## 3. Understanding `fs.open()` — Opening a File

Before reading or writing a file through a descriptor, you must open it.

Node.js provides three approaches:

```javascript
fs.open();         // Callback-based asynchronous
fs.openSync();     // Synchronous
fsPromises.open(); // Promise-based asynchronous
```

### 3.1 Callback-Based `fs.open()`

Syntax:

```javascript
fs.open(path, flags[, mode], callback);
```

Parameters:

| Parameter | Description |
| :--- | :--- |
| `path` | Path of the file |
| `flags` | Defines how the file should be opened |
| `mode` | Permissions for creating a new file |
| `callback` | Receives an error or file descriptor |

Example:

```javascript
import fs from "node:fs";

fs.open("example.txt", "r", (err, fd) => {
  if (err) {
    console.error("Unable to open file:", err.message);
    return;
  }

  console.log("File opened successfully.");
  console.log("File descriptor:", fd);
});
```

Suppose `example.txt` already exists. Possible output:

```text
File opened successfully.
File descriptor: 18
```

The descriptor number is illustrative; the actual number depends on the process and operating system.

What happens here?
1. Node.js requests the operating system to open the specified file.
2. The operating system checks whether the file exists and whether access is permitted.
3. If successful, an open file resource is created.
4. Node.js receives a numeric file descriptor.
5. The callback receives that descriptor.

Notice that `fs.open()` does not read the file contents. It only opens the file and provides a descriptor.

### 3.2 Understanding File Flags

The `flags` parameter determines what operations you can perform on the opened file.

These are the most important flags:

| Flag | Behaviour |
| :--- | :--- |
| `r` | Read-only; file must exist |
| `r+` | Read and write; file must exist |
| `w` | Write-only; creates or truncates file |
| `w+` | Read and write; creates or truncates file |
| `a` | Append; creates file if necessary |
| `a+` | Read and append; creates file if necessary |
| `wx` | Write-only; fails if file already exists |
| `ax` | Append; fails if file already exists |

Understand these three carefully:

- **Example A: `r`**
  ```javascript
  fs.open("example.txt", "r", callback);
  ```
  - Opens an existing file.
  - Allows reading.
  - Does not allow writing.
  - Fails if the file does not exist.

- **Example B: `w`**
  ```javascript
  fs.open("example.txt", "w", callback);
  ```
  - Creates the file if it does not exist.
  - If the file already exists, its previous contents are truncated.
  - Allows writing.

- **Example C: `a`**
  ```javascript
  fs.open("example.txt", "a", callback);
  ```
  - Creates the file if it does not exist.
  - Preserves existing contents.
  - Writes new data at the end.

These flags are essential because the operating system needs to know what access you are requesting.

### 3.3 Synchronous `fs.openSync()`

Unlike `fs.open()`, the synchronous method returns the descriptor directly.

```javascript
import fs from "node:fs";

try {
  const fd = fs.openSync("example.txt", "r");

  console.log("File descriptor:", fd);

  fs.closeSync(fd);
} catch (error) {
  console.error(error.message);
}
```

The important difference:

| `fs.open()` | `fs.openSync()` |
| :--- | :--- |
| Asynchronous | Synchronous |
| Uses callback | Returns FD directly |
| Does not block while waiting for file I/O | Blocks JavaScript execution until the operation completes |
| Suitable for asynchronous application workflows | Useful for scripts and controlled initialization tasks |

> **Production recommendation:** Prefer asynchronous operations in normal server-side application code. Avoid synchronous filesystem operations in request-handling paths because they block the event loop.

---

## 4. Understanding `fs.read()` — Reading Data Using a File Descriptor

Now that we can open a file and obtain its descriptor, we can read its contents.

The important thing to understand is that `fs.read()` does not return the entire file as a string. It reads bytes into a `Buffer` that you provide.

### 4.1 Why Does `fs.read()` Use a `Buffer`?

Suppose your file contains:

```text
Hello Node.js
```

When Node.js reads this file, it works with bytes. A `Buffer` provides a fixed-size region of memory where those bytes can be stored.

For example:

```javascript
const buffer = Buffer.alloc(5);
```

This creates a `Buffer` with a capacity of five bytes.

```text
Buffer memory (5 bytes):
+-----+-----+-----+-----+-----+
|  H  |  e  |  l  |  l  |  o  |
+-----+-----+-----+-----+-----+
   0     1     2     3     4
```
*Illustrative result after reading five ASCII bytes.*

You can then convert the bytes into a string:

```javascript
buffer.toString("utf8");
```

### 4.2 Callback-Based `fs.read()`

Syntax:

```javascript
fs.read(
  fd,
  buffer,
  offset,
  length,
  position,
  callback
);
```

Let's understand each parameter.

| Parameter | Meaning |
| :--- | :--- |
| `fd` | File descriptor |
| `buffer` | Destination `Buffer` where bytes will be stored |
| `offset` | Starting position inside the `Buffer` |
| `length` | Maximum number of bytes to read |
| `position` | Position in the file from which to read |
| `callback` | Receives error, bytes read, and `Buffer` |

The callback signature is:

```javascript
(err, bytesRead, buffer) => {}
```

The most important distinction:
- `offset` refers to the `Buffer`.
- `position` refers to the file.

These are two different positions.

### 4.3 Practical Example: Reading a File

Create `example.txt`:

```text
Hello Node.js
```

Now create `read-file.js`:

```javascript
import fs from "node:fs";

fs.open("example.txt", "r", (err, fd) => {
  if (err) {
    console.error("Open error:", err.message);
    return;
  }

  const buffer = Buffer.alloc(5);

  fs.read(fd, buffer, 0, 5, 0, (err, bytesRead, buffer) => {
    if (err) {
      console.error("Read error:", err.message);
    } else {
      console.log("Bytes read:", bytesRead);

      console.log(
        "File content:",
        buffer.toString("utf8", 0, bytesRead)
      );
    }

    fs.close(fd, (closeError) => {
      if (closeError) {
        console.error("Close error:", closeError.message);
      }
    });
  });
});
```

Output:

```text
Bytes read: 5
File content: Hello
```

Let's understand what happened:
1. `fs.open()` opened the file.
2. Node.js received a file descriptor.
3. `Buffer.alloc(5)` allocated five bytes.
4. `fs.read()` requested five bytes starting from file position zero.
5. The bytes were stored in the `Buffer`.
6. `bytesRead` indicated how many bytes were actually read.
7. `buffer.toString()` converted the relevant bytes into text.
8. `fs.close()` released the descriptor.

### 4.4 Understanding `bytesRead`

This is particularly important. Suppose your file contains only:

```text
Hi
```

But you request ten bytes:

```javascript
const buffer = Buffer.alloc(10);

fs.read(fd, buffer, 0, 10, 0, (err, bytesRead) => {
  console.log(bytesRead);
});
```

Output:

```text
2
```

Why? Because the file contains only two bytes. The requested length is the maximum amount to read, not a guarantee that the requested amount will be returned.

When no more data is available at the current file position, `bytesRead` can be `0`. For regular files, this indicates end-of-file.

> **Important:** Always use `bytesRead` when converting the `Buffer` to text. Do not assume the entire allocated `Buffer` contains valid file data.

### 4.5 Understanding `position`

Consider this file:

```text
ABCDEFGHIJ
```

You can read specific sections by changing the file position:

```javascript
fs.read(fd, buffer, 0, 3, 0, callback); // Reads: ABC
fs.read(fd, buffer, 0, 3, 3, callback); // Reads: DEF
fs.read(fd, buffer, 0, 3, 6, callback); // Reads: GHI
```

Here:
- `0` = start at the first byte.
- `3` = start at the fourth byte.
- `6` = start at the seventh byte.

When `position` is `null`, reading occurs from the current file position maintained by the open file description. When a numeric position is provided, the read starts at that explicit offset without advancing that current position.

This is useful for random-access file operations.

### 4.6 Synchronous `fs.readSync()`

Syntax:

```javascript
fs.readSync(fd, buffer, offset, length, position);
```

Unlike `fs.read()`, it returns the number of bytes read directly.

```javascript
import fs from "node:fs";

let fd;

try {
  fd = fs.openSync("example.txt", "r");

  const buffer = Buffer.alloc(5);

  const bytesRead = fs.readSync(
    fd,
    buffer,
    0,
    5,
    0
  );

  console.log("Bytes read:", bytesRead);

  console.log(
    buffer.toString("utf8", 0, bytesRead)
  );
} catch (error) {
  console.error(error.message);
} finally {
  if (fd !== undefined) {
    fs.closeSync(fd);
  }
}
```

Notice that the synchronous method does not need a callback.

---

## 5. Understanding `fs.write()` — Writing Data Using a File Descriptor

Now let's perform the opposite operation. Instead of reading bytes from a file into memory, we will write bytes from memory into a file.

### 5.1 Callback-Based `fs.write()`

Syntax:

```javascript
fs.write(
  fd,
  buffer,
  offset,
  length,
  position,
  callback
);
```

Parameters:

| Parameter | Meaning |
| :--- | :--- |
| `fd` | File descriptor |
| `buffer` | `Buffer` containing the data to write |
| `offset` | Starting position in the `Buffer` |
| `length` | Maximum number of bytes to write |
| `position` | Position in the file where writing starts |
| `callback` | Receives error, bytes written, and `Buffer` |

Callback:

```javascript
(err, bytesWritten, buffer) => {}
```

### 5.2 Practical Example: Writing to a File

```javascript
import fs from "node:fs";

fs.open("output.txt", "w", (err, fd) => {
  if (err) {
    console.error("Open error:", err.message);
    return;
  }

  const buffer = Buffer.from("Hello from Node.js");

  fs.write(fd, buffer, 0, buffer.length, 0, (err, bytesWritten) => {
    if (err) {
      console.error("Write error:", err.message);
    } else {
      console.log("Bytes written:", bytesWritten);
    }

    fs.close(fd, (closeError) => {
      if (closeError) {
        console.error("Close error:", closeError.message);
      }
    });
  });
});
```

Output:

```text
Bytes written: 18
```

Contents of `output.txt`:

```text
Hello from Node.js
```

Execution flow:
1. Open `output.txt` with the `w` flag.
2. Obtain the file descriptor.
3. Convert the string into a `Buffer`.
4. Pass the `Buffer` to `fs.write()`.
5. Node.js writes the bytes to the file.
6. The callback receives `bytesWritten`.
7. Close the descriptor.

### 5.3 Understanding `bytesWritten`

Just like `bytesRead`, `bytesWritten` tells you how many bytes were actually written.

You must not assume that one write operation always writes the entire requested `Buffer`. A write can be partial. For reliable low-level file operations, your code should account for this possibility.

### 5.4 Synchronous `fs.writeSync()`

Syntax:

```javascript
fs.writeSync(fd, buffer, offset, length, position);
```

```javascript
import fs from "node:fs";

let fd;

try {
  fd = fs.openSync("output.txt", "w");

  const buffer = Buffer.from("Hello from Node.js");

  const bytesWritten = fs.writeSync(
    fd,
    buffer,
    0,
    buffer.length,
    0
  );

  console.log("Bytes written:", bytesWritten);
} catch (error) {
  console.error(error.message);
} finally {
  if (fd !== undefined) {
    fs.closeSync(fd);
  }
}
```

Again, the return value is the number of bytes written.

---

## 6. Understanding Partial Reads and Partial Writes

This is one of the most important concepts in low-level file operations.

When working with file descriptors, you must understand that a single read or write operation is not guaranteed to process the entire requested amount of data.

### 6.1 Why Can Partial Reads Happen?

Suppose a file contains 100 bytes. You allocate a `Buffer` of 100 bytes:

```javascript
const buffer = Buffer.alloc(100);
```

You request 100 bytes:

```javascript
fs.read(fd, buffer, 0, 100, null, callback);
```

However, the operation might return fewer than 100 bytes:

```text
Requested:     100 bytes
Actually read:  60 bytes
```

You have to make another read operation if you want the remaining data.

### 6.2 Why Can Partial Writes Happen?

Suppose you want to write 100 bytes:

```text
Requested:        100 bytes
Actually written:  70 bytes
```

The remaining 30 bytes still need to be written.

A common beginner mistake is assuming:

```javascript
fs.write(fd, buffer, 0, buffer.length, null, callback);
```

always writes the entire `Buffer`. That assumption is incorrect.

### 6.3 Handling Partial Writes Correctly

Let's understand the logic first:

```text
Write 100 bytes
  |
  +---> First write: 70 / 100 bytes
  |
  +---> Second write: 30 / 30 bytes
  |
  v
All 100 bytes written
```

The algorithm is:
1. Start writing from offset zero.
2. Record how many bytes were written.
3. Increase the offset by that amount.
4. Reduce the remaining byte count.
5. Continue until all bytes are written.

Example using the promise-based API:

```javascript
import { open } from "node:fs/promises";

async function writeAll(fileHandle, buffer) {
  let offset = 0;

  while (offset < buffer.length) {
    const { bytesWritten } = await fileHandle.write(
      buffer,
      offset,
      buffer.length - offset,
      null
    );

    if (bytesWritten === 0) {
      throw new Error("Unable to make progress while writing.");
    }

    offset += bytesWritten;
  }
}

async function main() {
  let fileHandle;

  try {
    fileHandle = await open("output.txt", "w");

    const buffer = Buffer.from("Hello from Node.js");

    await writeAll(fileHandle, buffer);

    console.log("All data written successfully.");
  } catch (error) {
    console.error(error.message);
  } finally {
    await fileHandle?.close();
  }
}

main();
```

This is a useful low-level implementation pattern.

> **Important:** This loop handles partial writes, but it does not make concurrent writes to the same file position safe. Coordinate writes when multiple operations share a descriptor.

---

## 7. Understanding `fs.close()` — Closing a File Descriptor

Whenever you open a file, you acquire an operating-system resource. After completing your operations, you should release that resource.

Node.js provides:

```javascript
fs.close();
fs.closeSync();
```

### 7.1 Callback-Based `fs.close()`

Syntax:

```javascript
fs.close(fd, callback);
```

```javascript
import fs from "node:fs";

fs.open("example.txt", "r", (err, fd) => {
  if (err) {
    console.error(err.message);
    return;
  }

  fs.close(fd, (err) => {
    if (err) {
      console.error("Close error:", err.message);
      return;
    }

    console.log("File descriptor closed.");
  });
});
```

### 7.2 Synchronous `fs.closeSync()`

```javascript
import fs from "node:fs";

let fd;

try {
  fd = fs.openSync("example.txt", "r");

  console.log("File opened:", fd);
} catch (error) {
  console.error(error.message);
} finally {
  if (fd !== undefined) {
    fs.closeSync(fd);
    console.log("File descriptor closed.");
  }
}
```

### 7.3 Why Is Closing Important?

Consider an application that opens hundreds of files but never closes them. Each open file consumes an operating-system resource. Eventually, the application can exhaust its available file descriptors and fail to open additional files.

This is known as a **file descriptor leak**.

The rule is simple: **every successfully opened file descriptor must have a clear ownership and cleanup strategy.** For asynchronous operations, don't close a descriptor before pending operations have completed.

---

## 8. Promise-Based File Descriptor Operations

So far, we have studied callback-based and synchronous APIs. Now let's examine the approach I recommend prioritizing in modern Node.js application development.

Node.js provides:

```javascript
import { open } from "node:fs/promises";
```

Unlike callback-based `fs.open()`, this API returns a Promise that resolves to a `FileHandle` object.

### 8.1 What Is a `FileHandle`?

A `FileHandle` is an object representing an open file. It provides methods to operate on the underlying file descriptor.

| `FileHandle` method | Purpose |
| :--- | :--- |
| `fileHandle.read()` | Read bytes |
| `fileHandle.write()` | Write bytes |
| `fileHandle.stat()` | Get file information |
| `fileHandle.truncate()` | Change file size |
| `fileHandle.sync()` | Request synchronization of file data |
| `fileHandle.close()` | Close the file |

You can also access its numeric descriptor through:

```javascript
fileHandle.fd
```

The important distinction:
- Callback-based `fs.open()` returns a numeric FD through its callback.
- Promise-based `open()` returns a `FileHandle`.
- The `FileHandle` manages access to the underlying descriptor.

### 8.2 Opening a File Using Promises

```javascript
import { open } from "node:fs/promises";

const fileHandle = await open("example.txt", "r");

console.log("File descriptor:", fileHandle.fd);

await fileHandle.close();
```

Here, `await` waits for the opening operation to complete.

### 8.3 Reading Using `FileHandle.read()`

Syntax:

```javascript
fileHandle.read(
  buffer,
  offset,
  length,
  position
);
```

```javascript
import { open } from "node:fs/promises";

async function readFile() {
  let fileHandle;

  try {
    fileHandle = await open("example.txt", "r");

    const buffer = Buffer.alloc(5);

    const { bytesRead } = await fileHandle.read(
      buffer,
      0,
      5,
      0
    );

    console.log("Bytes read:", bytesRead);

    console.log(
      buffer.toString("utf8", 0, bytesRead)
    );
  } catch (error) {
    console.error("Read error:", error.message);
  } finally {
    await fileHandle?.close();
  }
}

readFile();
```

Notice the difference in the return value:
- Callback API: `(err, bytesRead, buffer) => {}`
- Promise API: `const { bytesRead, buffer } = await fileHandle.read(...);`

The Promise-based method returns an object containing the read result.

### 8.4 Writing Using `FileHandle.write()`

```javascript
import { open } from "node:fs/promises";

async function writeFile() {
  let fileHandle;

  try {
    fileHandle = await open("output.txt", "w");

    const buffer = Buffer.from("Learning Node.js File System");

    const { bytesWritten } = await fileHandle.write(
      buffer,
      0,
      buffer.length,
      0
    );

    console.log("Bytes written:", bytesWritten);
  } catch (error) {
    console.error("Write error:", error.message);
  } finally {
    await fileHandle?.close();
  }
}

writeFile();
```

Again, remember that `bytesWritten` reports the actual number of bytes written. For arbitrary `Buffer` writes, use the partial-write loop discussed earlier when complete output is required.

### 8.5 Understanding `FileHandle.writeFile()`

There is another useful method:

```javascript
await fileHandle.writeFile("Hello Node.js");
```

It writes the supplied data to the file. But understand the difference:

| Method | Purpose |
| :--- | :--- |
| `fileHandle.write()` | Lower-level control over `Buffer`, offset, length, and file position |
| `fileHandle.writeFile()` | Conveniently writes complete data |
| `fileHandle.read()` | Lower-level control over reading bytes |
| `fileHandle.readFile()` | Reads the entire file contents |

When learning file descriptor operations, prioritize `read()` and `write()` because they expose the underlying mechanics.

---

## 9. File Position: Sequential vs Random Access

This topic deserves separate attention because it connects file descriptors with practical file processing.

There are two common ways to access data inside a file.

### 9.1 Sequential Access

You read data from the beginning and continue forward. For example, consider:

```text
ABCDEFGHIJKL
```

Reading three bytes at a time:
- Read 1: `ABC`
- Read 2: `DEF`
- Read 3: `GHI`
- Read 4: `JKL`

When you pass `null` as the position, Node.js uses the current file position. This is useful when processing a file sequentially.

### 9.2 Random Access

You can directly access a particular location without reading everything before it. For example:

```javascript
const { bytesRead } = await fileHandle.read(
  buffer,
  0,
  3,
  6
);
```

This reads three bytes starting at byte offset `6`. Result:

```text
GHI
```

Random access is useful for:
- Reading specific sections of large files.
- Working with binary file formats.
- Accessing fixed-size records.
- Modifying specific portions of a file.

> **Important distinction:** `null` uses the current file position, while a numeric position specifies an explicit offset. Explicit-position operations do not advance the current file position.

---

## 10. Understanding File Flags at a Deeper Level

Earlier, we discussed `r`, `w`, `a`, and other flags. Node.js also supports operating-system-style constants.

```javascript
import fs from "node:fs";

const fd = fs.openSync(
  "example.txt",
  fs.constants.O_RDWR | fs.constants.O_CREAT
);

fs.closeSync(fd);
```

Here:
- `O_RDWR` allows reading and writing.
- `O_CREAT` creates the file if it does not exist.
- `|` combines the flags using bitwise OR.

Some useful constants:

| Constant | Purpose |
| :--- | :--- |
| `O_RDONLY` | Read-only access |
| `O_WRONLY` | Write-only access |
| `O_RDWR` | Read and write |
| `O_CREAT` | Create if missing |
| `O_EXCL` | Fail if the file already exists when used with `O_CREAT` |
| `O_TRUNC` | Truncate an existing file |
| `O_APPEND` | Append writes to the end |

You don't need to memorize every constant now. Understand how flags control file access. The string flags such as `r`, `w`, and `a` are generally easier to use for everyday development.

---

## 11. Understanding the Three API Approaches Together

Let's compare the same operations across all three approaches.

| Operation | Callback API | Synchronous API | Promise API |
| :--- | :--- | :--- | :--- |
| **Open** | `fs.open()` | `fs.openSync()` | `open()` |
| **Read** | `fs.read()` | `fs.readSync()` | `handle.read()` |
| **Write** | `fs.write()` | `fs.writeSync()` | `handle.write()` |
| **Close** | `fs.close()` | `fs.closeSync()` | `handle.close()` |

A useful way to remember them:

- **Callback-based asynchronous:**
  ```javascript
  fs.open("file.txt", "r", (err, fd) => {
    // Use fd
    fs.close(fd, callback);
  });
  ```

- **Synchronous:**
  ```javascript
  const fd = fs.openSync("file.txt", "r");

  try {
    // Use fd
  } finally {
    fs.closeSync(fd);
  }
  ```

- **Promise-based asynchronous:**
  ```javascript
  const handle = await open("file.txt", "r");

  try {
    // Use handle
  } finally {
    await handle.close();
  }
  ```

Which approach should you use? My recommendation:
1. Understand callback APIs because they expose the traditional numeric file descriptor directly.
2. Understand synchronous APIs because they make execution order easy to observe.
3. Practise Promise-based APIs because they integrate naturally with modern `async/await` application code.

One technical detail: callback-based and Promise-based filesystem operations generally use Node.js's underlying libuv threadpool. They are asynchronous from JavaScript's perspective, whereas synchronous operations block the JavaScript thread.

---

## 12. File Descriptor Operations vs High-Level File APIs

You might wonder: if Node.js already provides `fs.readFile()` and `fs.writeFile()`, why should we learn `fs.read()` and `fs.write()`?

This is an important question. Consider these APIs:

| API | Abstraction level | Behaviour |
| :--- | :--- | :--- |
| `fs.readFile()` | High-level | Reads an entire file |
| `fs.writeFile()` | High-level | Writes data to a file |
| `fs.read()` | Low-level | Reads a specified number of bytes |
| `fs.write()` | Low-level | Writes a specified number of bytes |
| `fs.createReadStream()` | Stream abstraction | Reads data incrementally |
| `fs.createWriteStream()` | Stream abstraction | Writes data incrementally |

Consider a 2 GB file. Using:

```javascript
const data = await fs.readFile("large-file.txt");
```

Node.js attempts to read the entire file into memory. Using a low-level descriptor:

```javascript
const buffer = Buffer.alloc(64 * 1024);

const { bytesRead } = await fileHandle.read(
  buffer,
  0,
  buffer.length,
  null
);
```

You control how many bytes you read in each operation. This gives you more control over:
- Memory consumption.
- File positions.
- Buffer allocation.
- Random access.
- Partial reads and writes.
- Binary file processing.

For ordinary application development, high-level APIs and streams are usually more convenient. Low-level descriptor operations are useful when you need precise control.