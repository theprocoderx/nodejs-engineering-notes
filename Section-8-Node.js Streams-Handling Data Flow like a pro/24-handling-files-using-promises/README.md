# Handling Files Using Promises in Node.js

Node.js provides a Promise-based File System API through the `node:fs/promises` module. It allows us to perform file operations using `async/await` instead of traditional callback-based APIs.

In this section, we will learn how to open a file, read its contents into a Buffer, and write data using the `FileHandle` object.

## 1. What Is FileHandle?

When we open a file using `fs.open()`, Node.js returns a `FileHandle` object.

A `FileHandle` represents an opened file and provides methods to perform operations on that file.

Some commonly used methods include:

| Method | Description |
|---|---|
| `read()` | Reads data from the file |
| `write()` | Writes data to the file |
| `readFile()` | Reads the entire file |
| `writeFile()` | Writes data to the file |
| `appendFile()` | Appends data to the file |
| `stat()` | Retrieves file information |
| `truncate()` | Changes the file size |
| `sync()` | Synchronizes file data with storage |
| `close()` | Closes the file handle |

## 2. Opening a File Using Promises

First, import the Promise-based File System API:

```js
import fs from "node:fs/promises";
```

Open a file using `fs.open()`:

```js
const fileHandle = await fs.open("text.txt", "r+");
```

### Understanding the arguments

- `text.txt`: The file to open.
- `r+`: Opens the file for reading and writing without truncating its existing contents.
- `await`: Waits for the file-opening operation to complete.

The returned value is a `FileHandle` object.

**Important:** The `r+` flag requires the file to exist. It does not create a new file.

## 3. Reading a File Using FileHandle.read()

The `read()` method reads data from an opened file into a Buffer.

### Code

```js
const { buffer, bytesRead } = await fileHandle.read({
  buffer: Buffer.alloc(10),
});

console.log(buffer);
console.log(bytesRead);
```

### Understanding the read() method

The `read()` method accepts an options object.

| Option | Description |
|---|---|
| `buffer` | Buffer into which the file data is read |
| `offset` | Buffer position where reading begins |
| `length` | Maximum number of bytes to read |
| `position` | File position from which reading begins |

In this example:

```js
buffer: Buffer.alloc(10)
```

We allocate a Buffer of 10 bytes.

Node.js reads up to 10 bytes from the current file position and stores the data inside this Buffer.

### Understanding the returned values

The `read()` method resolves to an object containing:

- `buffer`: The Buffer supplied to the method, containing the data read.
- `bytesRead`: The actual number of bytes read.

For example, if the file contains fewer than 10 bytes, `bytesRead` will be smaller than 10.

**Important:** A read operation is not guaranteed to fill the entire requested Buffer. Always check `bytesRead` when implementing reliable file-reading logic.

## 4. Writing to a File Using FileHandle.write()

The `write()` method writes data to an opened file.

### Code

```js
const { buffer: writtenBuffer, bytesWritten } =
  await fileHandle.write(
    Buffer.from("Hello dear Node.js. How are you."),
  );

console.log({ writtenBuffer });
console.log({ bytesWritten });
```

### Understanding the write() method

First, we convert the string into a Buffer:

```js
Buffer.from("Hello dear Node.js. How are you.")
```

Then we pass that Buffer to `fileHandle.write()`.

The method writes the Buffer's contents to the file and resolves to an object containing:

- `buffer`: The Buffer passed to the write operation.
- `bytesWritten`: The number of bytes actually written.

**Important:** The `write()` method can write fewer bytes than requested. For reliable low-level file-writing code, check `bytesWritten` and continue writing any remaining bytes.

## 5. Understanding File Position

File operations using a `FileHandle` maintain a current file position when no explicit position is provided.

For example:

```js
const fileHandle = await fs.open("text.txt", "r+");

const { bytesRead } = await fileHandle.read({
  buffer: Buffer.alloc(10),
});

const { bytesWritten } = await fileHandle.write(
  Buffer.from("Hello"),
);
```

Here:

1. The first operation reads from the current file position.
2. The file position advances by the number of bytes read.
3. The subsequent write uses the current file position.
4. The file position advances by the number of bytes written.

You can also provide an explicit `position` to read or write at a particular file offset without relying on the current file position.

## 6. Complete Example

Here is the complete example combining file opening, reading, and writing:

```js
import fs from "node:fs/promises";

const fileHandle = await fs.open("text.txt", "r+");

try {
  // Read 10 bytes from the file.
  const { buffer, bytesRead } = await fileHandle.read({
    buffer: Buffer.alloc(10),
  });

  console.log(buffer);
  console.log(bytesRead);

  // Write data to the file.
  const { buffer: writtenBuffer, bytesWritten } =
    await fileHandle.write(
      Buffer.from("Hello dear Node.js. How are you."),
    );

  console.log({ writtenBuffer });
  console.log({ bytesWritten });
} finally {
  await fileHandle.close();
}
```

### Why use finally?

A file handle represents an operating-system resource. It should be closed after the operation completes, including when an error occurs.

Using `try...finally` ensures that the file handle is closed even if reading or writing throws an error.

## 7. Important Considerations

- Always close file handles after completing file operations.
- Use `try...finally` to ensure resource cleanup.
- `r+` requires an existing file and does not truncate it.
- `Buffer.alloc()` initializes the allocated memory with zeros.
- `bytesRead` and `bytesWritten` indicate actual operation results.
- Reading and writing operate on bytes, not JavaScript characters.
- A Buffer's allocated size does not guarantee that all its bytes were read or written.
- For large files, consider streams instead of loading the entire file into memory.

## 8. Key Takeaways

- `node:fs/promises` provides Promise-based file system operations.
- `fs.open()` returns a `FileHandle`.
- `FileHandle.read()` reads file data into a Buffer.
- `FileHandle.write()` writes Buffer data to a file.
- `bytesRead` and `bytesWritten` help track actual I/O progress.
- File positions advance when operations use the current position.
- Always close the file handle to release the associated resource.

## 9. References

- [Node.js File System Documentation](https://nodejs.org/api/fs.html#promises-api)
- [Node.js FileHandle Documentation](https://nodejs.org/api/fs.html#class-filehandle)
- [Node.js Buffer Documentation](https://nodejs.org/api/buffer.html)