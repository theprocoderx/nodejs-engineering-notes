# Lesson 04: Transferring Files Using UDP

## Overview

This lesson demonstrates how to transfer files between two applications using **UDP (User Datagram Protocol)** and Node.js's built-in `node:dgram` and `node:fs` modules.

The experiments progress from transferring a small text file to transferring a large text file and a binary MP4 video.

Initially, transferring an entire large file as a single UDP datagram resulted in an `EMSGSIZE` error. This limitation was addressed by using Node.js streams to read files incrementally and transmit their contents as multiple UDP datagrams.

The experiments demonstrate how UDP sockets can transport both text and binary data, while also highlighting the limitations of UDP for reliable file transfer.

## Learning Objectives

By completing this lesson, you will understand:

- How to transfer files using UDP sockets in Node.js.
- How to use `node:dgram` for UDP communication.
- How to read files using `createReadStream()`.
- How to write received data using `createWriteStream()`.
- Why sending a large file as one UDP datagram can produce an `EMSGSIZE` error.
- How to divide file contents into smaller chunks using streams.
- How to transfer binary files such as MP4 videos without converting their contents into strings.
- How UDP's connectionless and unreliable nature affects file transfer.

## Technologies and Modules

| Technology / Module | Purpose                       |
| ------------------- | ----------------------------- |
| Node.js             | JavaScript runtime            |
| `node:dgram`        | UDP socket communication      |
| `node:fs`           | File streams                  |
| `node:fs/promises`  | Promise-based file operations |
| Git Bash            | Generating test files         |
| Windows PowerShell  | File verification             |
| Wireshark           | Network packet analysis       |

## Project Structure

```text
04-transferring-files-using-udp/
│
├── app.js          # UDP file receiver
├── client.js       # UDP file sender
├── numbers.txt     # Text file used for testing
├── num.txt         # Output from the initial small-file experiment
└── css2.mp4        # Received MP4 file
```

The generated files are experimental outputs and do not necessarily need to be committed to Git.

---

## 1. Understanding UDP File Transfer

UDP transfers application data through individual datagrams.

Unlike TCP, UDP does not establish a connection before transmitting data and does not guarantee delivery, ordering, or duplicate protection.

When transferring a file using UDP, the application must handle the file contents itself.

For small files, an application can attempt to send the entire file as one datagram. However, UDP datagrams have size limitations.

For larger files, a better approach is to read the file incrementally and send smaller chunks as separate UDP datagrams.

## 2. Experiment 1: Transferring a Small Text File

### Objective

Transfer a small text file containing the characters `0123456789` from the client to the server.

### Server Implementation

**app.js**

```javascript
import dgram from "node:dgram";
import { writeFile } from "node:fs/promises";

const socket = dgram.createSocket("udp4");

socket.on("message", async (message, remoteAddress) => {
  await writeFile("num.txt", message);

  console.log(message.toString());
  console.log(remoteAddress);

  socket.send(
    "Message received successfully on server.",
    remoteAddress.port,
    remoteAddress.address,
    (err) => {
      if (err) console.error("Reply error:", err);
    },
  );
});

socket.bind({ port: 4000 }, () => {
  console.log(socket.address());

  const address = socket.address();
  console.log(`Listening on port ${address.port}`);
});
```

### Client Implementation

**client.js**

```javascript
import dgram from "node:dgram";
import { readFile } from "node:fs/promises";

const socket = dgram.createSocket("udp4");

const SERVER_HOST = "192.168.31.64";
const SERVER_PORT = 4000;

socket.on("message", (message, remoteAddress) => {
  console.log("Reply: ", message.toString());
  console.log("From: ", remoteAddress);

  socket.close();
});

const content = await readFile("C:\\Users\\user\\Desktop\\numbers.txt", "utf8");

socket.on("error", (err) => {
  console.error("Socket error: ", err);
  socket.close();
});

socket.send(content, SERVER_PORT, SERVER_HOST, (err) => {
  if (err) {
    console.log("Send Failed: ", err);
    socket.close();
    return;
  }

  console.log(`Sent to ${SERVER_HOST}: ${SERVER_PORT}`);
});
```

### Execution

Start the server:

```bash
node app.js
```

Run the client in another terminal:

```bash
node client.js
```

### Server Output

```text
{ address: '0.0.0.0', family: 'IPv4', port: 4000 }
Listening on port 4000

0123456789

{
  address: '192.168.31.64',
  family: 'IPv4',
  port: 53991,
  size: 10
}
```

### Observation

The server successfully received the 10-byte message and wrote its contents into `num.txt`.

The server also received the client's source address and port through the `remoteAddress` argument.

This experiment demonstrates that a small file can be transferred by reading its contents into memory and sending them as a single UDP datagram.

---

## 3. Experiment 2: Transferring a Large Text File

### Objective

Understand what happens when an application attempts to send a large file as a single UDP datagram.

### Generating a Large Test File

Initially, I generated a file containing 100,000 numbers using Git Bash.

Generate newline-separated numbers:

```bash
seq 1 100000 > numbers.txt
```

Alternatively, generate comma-separated numbers:

```bash
seq -s ', ' 1 100000 > numbers.txt
```

### Attempting to Transfer the Entire File

The original client implementation used:

```javascript
const content = await readFile("C:\\Users\\user\\Desktop\\numbers.txt", "utf8");

socket.send(content, SERVER_PORT, SERVER_HOST, (err) => {
  if (err) {
    console.log("Send Failed: ", err);
    socket.close();
    return;
  }

  console.log(`Sent to ${SERVER_HOST}: ${SERVER_PORT}`);
});
```

### Client Error

When attempting to send the large file as one UDP datagram, Node.js returned:

```text
Send Failed: Error: send EMSGSIZE 192.168.31.64:4000

{
  errno: -4065,
  code: 'EMSGSIZE',
  syscall: 'send',
  address: '192.168.31.64',
  port: 4000
}
```

### Server Observation

The server did not receive the message, and its `message` event was not triggered for that failed transmission.

### Why Did This Error Occur?

The `readFile()` method reads the entire file into memory.

The subsequent `socket.send()` call attempts to transmit the entire contents as a single UDP datagram.

However, a UDP datagram cannot carry an arbitrarily large application payload.

For IPv4 without IP header options:

- Maximum IPv4 packet size: 65,535 bytes.
- IPv4 header: 20 bytes.
- UDP header: 8 bytes.
- Maximum theoretical UDP payload: 65,507 bytes.

This is a theoretical protocol limit, not a recommended application datagram size.

For a typical Ethernet MTU of 1,500 bytes, the maximum UDP payload that fits without IP fragmentation is approximately 1,472 bytes, assuming standard IPv4 and UDP headers.

IP fragmentation is possible, but it introduces additional reliability concerns. It should not be treated as a solution for transferring large files.

### Key Observation

**UDP does not automatically divide an application's large file into multiple UDP datagrams.**

The application must implement its own chunking strategy when transferring larger files.

---

## 4. Experiment 3: Transferring a Large Text File Using Streams

### Objective

Use Node.js streams to read a large file incrementally and transmit its contents as multiple UDP datagrams.

Instead of loading the entire file into memory, the client reads smaller chunks and sends each chunk independently.

### Updated Server Implementation

**app.js**

```javascript
import dgram from "node:dgram";
import { createWriteStream } from "node:fs";

const socket = dgram.createSocket("udp4");

const writerStream = createWriteStream("numbers.txt");

socket.on("message", (message, remoteAddress) => {
  if (message.toString() === "EOF") {
    socket.send(
      "File uploaded successfully on the server",
      remoteAddress.port,
      remoteAddress.address,
    );
  } else {
    writerStream.write(message);
  }
});

socket.bind({ port: 4000 }, () => {
  console.log(socket.address());

  const address = socket.address();
  console.log(`Listening on port ${address.port}`);
});
```

### Updated Client Implementation

**client.js**

```javascript
import dgram from "node:dgram";
import { createReadStream } from "node:fs";

const socket = dgram.createSocket("udp4");

const SERVER_HOST = "192.168.31.64";
const SERVER_PORT = 4000;

socket.on("message", (message, remoteAddress) => {
  console.log("Reply: ", message.toString());
  console.log("From: ", remoteAddress);

  socket.close();
});

const readStream = createReadStream("C:\\Users\\user\\Desktop\\numbers.txt", {
  highWaterMark: 1000,
});

readStream.on("data", (chunk) => {
  socket.send(chunk, SERVER_PORT, SERVER_HOST, (err) => {
    if (err) {
      console.log("Send Failed: ", err);
      socket.close();
      return;
    }

    console.log("Message Sent");
  });
});

socket.on("error", (err) => {
  console.error("Socket error: ", err);
  socket.close();
});

readStream.on("end", () => {
  socket.send("EOF", SERVER_PORT, SERVER_HOST, () => {
    console.log("Message Sent");
  });
});
```

### How the Implementation Works

**Client side:**

1. `createReadStream()` opens the source file.
2. `highWaterMark: 1000` configures the stream's internal buffering threshold to 1,000 bytes.
3. The stream emits `data` events containing chunks.
4. Each chunk is passed to `socket.send()`.
5. Once the stream reaches the end of the file, the `end` event is emitted.
6. The client sends an `EOF` marker to indicate that it has finished reading the file.

**Server side:**

1. The server creates a writable stream using `createWriteStream()`.
2. It receives UDP datagrams through the `message` event.
3. Each received chunk is written using `writerStream.write(message)`.
4. When the server receives `EOF`, it sends an acknowledgement to the client.

### Client Output

```text
Message Sent
Message Sent
Message Sent
Message Sent
Message Sent
Message Sent
...
Message Sent

Reply: File uploaded successfully on the server

From: {
  address: '192.168.31.64',
  family: 'IPv4',
  port: 4000,
  size: 40
}
```

The repeated `Message Sent` output represents individual chunks being submitted for transmission.

### Observation

The large text file was transferred successfully using multiple UDP datagrams.

The previous `EMSGSIZE` error was avoided because the application no longer attempted to send the entire file as one datagram.

Instead, Node.js streams processed the file incrementally.

### Important Note About `highWaterMark`

`highWaterMark: 1000` is a buffering threshold, not a strict guarantee that every emitted chunk will contain exactly 1,000 bytes.

The actual chunk size can vary.

---

## 5. Experiment 4: Transferring a Binary MP4 File Using UDP

### Objective

Transfer a binary MP4 video file using UDP and Node.js streams.

This experiment demonstrates that UDP can transport binary data in addition to text data.

Unlike the previous text-file experiment, the MP4 file must be transferred as raw bytes without converting its contents into a string.

### Server Implementation

**app.js**

```javascript
import dgram from "node:dgram";
import { createWriteStream } from "node:fs";

const socket = dgram.createSocket("udp4");

const writerStream = createWriteStream("css2.mp4");

socket.on("message", (message, remoteAddress) => {
  if (message.toString() === "EOF") {
    socket.send(
      "File uploaded successfully on the server",
      remoteAddress.port,
      remoteAddress.address,
    );
  } else {
    writerStream.write(message);
  }
});

socket.bind({ port: 4000 }, () => {
  console.log(socket.address());

  const address = socket.address();
  console.log(`Listening on port ${address.port}`);
});
```

### Client Implementation

**client.js**

```javascript
import dgram from "node:dgram";
import { createReadStream } from "node:fs";

const socket = dgram.createSocket("udp4");

const SERVER_HOST = "192.168.31.64";
const SERVER_PORT = 4000;

socket.on("message", (message, remoteAddress) => {
  console.log("Reply: ", message.toString());
  console.log("From: ", remoteAddress);

  socket.close();
});

const readStream = createReadStream("C:\\Users\\user\\Desktop\\css.mp4", {
  highWaterMark: 1000,
});

readStream.on("data", (chunk) => {
  socket.send(chunk, SERVER_PORT, SERVER_HOST, (err) => {
    if (err) {
      console.log("Send Failed: ", err);
      socket.close();
      return;
    }
  });
});

socket.on("error", (err) => {
  console.error("Socket error: ", err);
  socket.close();
});

readStream.on("end", () => {
  socket.send("EOF", SERVER_PORT, SERVER_HOST, () => {
    console.log("Message Sent");
  });
});
```

### How Binary Transfer Works

The important difference is that the client does not specify an encoding when creating the read stream.

```javascript
const readStream = createReadStream("css.mp4", {
  highWaterMark: 1000,
});
```

Node.js therefore provides `Buffer` objects through the `data` event.

Each buffer contains a portion of the original MP4 file's binary data.

The client sends each buffer directly:

```javascript
socket.send(chunk, SERVER_PORT, SERVER_HOST);
```

On the server, the received buffer is written directly to the destination file:

```javascript
writerStream.write(message);
```

No text conversion is performed.

This is important because converting arbitrary binary data into a text encoding can corrupt the original file contents.

### Client Output

```text
Message Sent

Reply: File uploaded successfully on the server

From: {
  address: '192.168.31.64',
  family: 'IPv4',
  port: 4000,
  size: 40
}
```

The client successfully received the server's acknowledgement.

### Server Output

```text
{ address: '0.0.0.0', family: 'IPv4', port: 4000 }
Listening on port 4000
```

### Observation

The MP4 file was transferred successfully, and the received `css2.mp4` file played properly.

This demonstrates that UDP datagrams can carry binary data and that Node.js streams can process binary files incrementally.

**Important:** Successful playback demonstrates that the received file is playable, but it does not prove that every byte matches the original file. File integrity should be verified separately.

---

## 6. Verifying File Integrity

A stronger verification method is to compare the SHA-256 hashes of the original and received files.

Run these commands in PowerShell.

Original file:

```powershell
Get-FileHash "C:\Users\user\Desktop\css.mp4" -Algorithm SHA256
```

Received file:

```powershell
Get-FileHash ".\css2.mp4" -Algorithm SHA256
```

If both files produce the same SHA-256 hash, they are byte-for-byte identical.

A matching hash provides stronger evidence of successful file reconstruction than playback alone.

_Note: Hash verification is a recommended verification step; it should only be recorded as completed after actually running both commands and comparing their results._

---

## 7. Understanding the EOF Marker

In these experiments, the client sends the string `EOF` after the file read stream emits its `end` event.

```javascript
readStream.on("end", () => {
  socket.send("EOF", SERVER_PORT, SERVER_HOST);
});
```

The server checks whether an incoming datagram contains the EOF marker:

```javascript
if (message.toString() === "EOF") {
  // Send acknowledgement
} else {
  writerStream.write(message);
}
```

This is a simple application-level mechanism for indicating that the sender has finished reading the source file.

However, it is not a reliable end-of-transfer protocol.

UDP does not guarantee that the EOF datagram will arrive after all previously sent data. It could arrive before some file chunks, and the server currently has no mechanism to detect this.

For a more robust implementation, the application needs explicit transfer metadata, chunk sequencing, completion verification, and appropriate acknowledgements.

---

## 8. Important Limitations of the Current Implementation

These experiments demonstrate basic UDP file transfer. They do not implement a complete reliable file-transfer protocol.

| Limitation                        | Explanation                                                                                     |
| --------------------------------- | ----------------------------------------------------------------------------------------------- |
| No delivery guarantee             | UDP does not guarantee that every datagram reaches the destination.                             |
| No ordering guarantee             | Datagrams can arrive in a different order from the sending order.                               |
| No retransmission                 | Lost chunks are not automatically sent again.                                                   |
| No duplicate detection            | The server does not identify repeated chunks.                                                   |
| No integrity verification         | The server does not verify the reconstructed file against the original.                         |
| EOF limitations                   | Receiving EOF does not prove that all previous chunks arrived.                                  |
| No stream finalization            | The current server sends its acknowledgement without waiting for the writable stream to finish. |
| No transfer identification        | The implementation does not distinguish concurrent file transfers.                              |
| No application-level flow control | The sender does not wait for the receiver to process individual chunks.                         |

### Important Stream Consideration

The current server sends its success response immediately after receiving EOF.

A more accurate implementation should end the writable stream:

```javascript
writerStream.end();
```

Then wait for the stream's `finish` event before acknowledging completion.

This ensures that the writable stream has finished processing its buffered data.

The current example is suitable for demonstrating the basic concept, but it should not be considered production-ready.

---

## 9. Key Learnings

Through these experiments, I learned:

1. UDP can be used to transfer files between applications.
2. Small files can be transmitted as individual UDP datagrams.
3. Sending a large file as one datagram can produce an `EMSGSIZE` error.
4. Node.js streams allow large files to be processed incrementally.
5. `createReadStream()` reads files in chunks instead of loading the entire file into memory.
6. `createWriteStream()` writes received data incrementally.
7. Each file chunk can be transmitted as a separate UDP datagram.
8. UDP can transport both text and binary data.
9. MP4 files can be transferred without converting their binary contents into strings.
10. Successful playback is not sufficient proof of file integrity.
11. UDP requires application-level mechanisms when reliable and ordered file transfer is necessary.

## 10. Conclusion

This lesson demonstrated the fundamentals of file transfer using UDP and Node.js.

The experiments started with a small text file, explored the `EMSGSIZE` error when attempting to send a large file as one datagram, and then used Node.js streams to transfer larger text and binary files incrementally.

The MP4 experiment further demonstrated that UDP can carry binary data without requiring text encoding or decoding.

However, UDP does not guarantee reliable or ordered delivery. Building a robust file-transfer application requires additional mechanisms such as chunk sequencing, acknowledgements, retransmissions, duplicate detection, and file-integrity verification.

These experiments provide a practical foundation for understanding UDP-based data transfer and the responsibilities an application must handle when using a connectionless transport protocol.

---

## 11. Contact & Connect

**ProCoderX**

- **Email:** [procoderxs@gmail.com](mailto:procoderxs@gmail.com)
- **Website:** [procoderx.com](https://procoderx.com/)
- **Learning Platform:** [procodrr.com](https://procodrr.com/)
- **GitHub:** [@theprocoderx](https://github.com/theprocoderx)
- **LinkedIn:** [ProCoderX](https://www.linkedin.com/in/procoderx/)
