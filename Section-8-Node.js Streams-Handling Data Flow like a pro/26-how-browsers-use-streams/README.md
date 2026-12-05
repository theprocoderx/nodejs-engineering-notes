# How Browsers Use Streams?

## Overview

Browsers receive data over HTTP progressively. Instead of requiring the entire response to be downloaded before processing begins, data can arrive in smaller chunks over time.

Node.js supports this behavior through Readable Streams and HTTP response streams.

In this experiment, I explored how Node.js Readable Streams handle different file types and then implemented an HTTP server to transfer an MP4 video to a browser using streams.

## Learning Objectives

- Understand how Node.js Readable Streams process different file types.
- Observe how browsers receive streamed data over HTTP.
- Understand how Node.js Readable Streams work with HTTP response streams.
- Learn about `highWaterMark`, `pause()`, and `resume()`.
- Understand stream flow control and backpressure.
- Explore how file streaming can be used for browser-based file delivery.

## Experiments Performed

Before implementing the HTTP video-streaming server, I tested Readable Streams with different types of files.

### 1. WebP Image

Tested reading a `.webp` image using a Readable Stream.

**Objective:** Understand how binary image data is read in chunks rather than loading the entire file into memory.

### 2. AVIF Image

Tested reading an `.avif` image using a Readable Stream.

**Objective:** Verify that the same stream-based file-reading approach works with another modern image format.

### 3. Text File

Tested reading a `.txt` file using a Readable Stream.

**Objective:** Observe how text data is delivered in chunks and understand the difference between reading binary data and decoding text data.

### 4. MP4 Video Through an HTTP Server

Finally, I implemented an HTTP server that reads an MP4 video using a Node.js Readable Stream and sends its chunks through an HTTP response.

**Objective:** Understand how a server can progressively transfer a large media file to a browser using HTTP streaming.

## How Streaming Works

The basic data flow in the video experiment:

```text
MP4 File
   |
   v
Node.js Readable Stream
   |
   v
HTTP Response (Writable Stream)
   |
   v
Network
   |
   v
Browser
   |
   v
Video Download / Processing
```

The server reads the file in chunks and writes those chunks to the HTTP response. The browser receives the response progressively instead of waiting for the entire file to be read by the server.

## Project Setup

### 1. Initialize the project

```bash
npm init -y
```

### 2. Configure ES Modules

Add the following property to `package.json`:

```json
{
  "type": "module"
}
```

## Implementation

### Server Code

Create an `app.js` file:

```js
import http from "node:http";
import fs from "node:fs/promises";

const server = http.createServer(async (req, res) => {
  try {
    res.setHeader("Access-Control-Allow-Origin", "*");
    res.setHeader("Content-Type", "video/mp4");
    res.setHeader("Content-Disposition", "attachment; filename=stream.mp4");

    const fileHandle = await fs.open(
      String.raw`C:\Users\user\Desktop\streams.mp4`,
      "r",
    );

    const { size } = await fileHandle.stat();

    res.setHeader("Content-Length", size);

    const readStream = fileHandle.createReadStream({
      highWaterMark: 10 * 1024 * 1024,
    });

    readStream.on("data", (chunk) => {
      res.write(chunk);

      readStream.pause();

      setTimeout(() => {
        readStream.resume();
      }, 500);
    });

    readStream.on("end", () => {
      res.end();
      console.log("Stream ended successfully.");
    });

    readStream.on("error", (error) => {
      console.error("File stream error:", error);

      if (!res.headersSent) {
        res.writeHead(500);
      }

      res.end();
    });
  } catch (error) {
    console.error("Server error:", error);

    if (!res.headersSent) {
      res.writeHead(500);
    }

    res.end("Unable to read the video file.");
  }
});

server.listen(4000, "localhost", () => {
  console.log("Server started at http://localhost:4000");
});
```

> **Note:** The `500 ms` delay is intentional. It allows you to observe manual stream flow control using `pause()` and `resume()`. It is not a production streaming technique.

## Understanding the Important Concepts

### 1. `http.createServer()`

```js
const server = http.createServer(async (req, res) => {
  // Handle incoming HTTP requests
});
```

Creates an HTTP server.

- `req` represents the incoming HTTP request.
- `res` represents the outgoing HTTP response.

### 2. HTTP Response Headers

```js
res.setHeader("Content-Type", "video/mp4");

res.setHeader("Content-Disposition", "attachment; filename=stream.mp4");
```

**Content-Type:** Tells the browser that the response contains MP4 video data.

**Content-Disposition:** Instructs the browser to treat the response as an attachment and suggests the filename.

For inline playback, use:

```js
res.setHeader("Content-Disposition", "inline");
```

You can also omit this header.

### 3. Opening the File

```js
const fileHandle = await fs.open(filePath, "r");
```

Opens the video file in read mode and returns a FileHandle.

### 4. Getting File Size

```js
const { size } = await fileHandle.stat();

res.setHeader("Content-Length", size);
```

The `Content-Length` header specifies the expected response body size in bytes.

### 5. Creating a Readable Stream

```js
const readStream = fileHandle.createReadStream({
  highWaterMark: 10 * 1024 * 1024,
});
```

Creates a Readable Stream from the opened file.

Here, `highWaterMark` is set to 10 MiB. It represents a buffering threshold, not a guarantee that every emitted chunk will always have exactly that size.

### 6. Sending Chunks to the Browser

```js
readStream.on("data", (chunk) => {
  res.write(chunk);
});
```

Whenever the Readable Stream emits a chunk, `res.write()` writes that chunk to the HTTP response.

The Readable Stream reads the file, while the Writable HTTP response sends its data to the browser.

### 7. Controlling Stream Flow

```js
readStream.pause();

setTimeout(() => {
  readStream.resume();
}, 500);
```

- `pause()` temporarily stops the Readable Stream from emitting `data` events.
- `resume()` allows it to continue.

This experiment introduces an artificial delay after each chunk to demonstrate manual flow control.

### 8. Ending the HTTP Response

```js
readStream.on("end", () => {
  res.end();
});
```

When the Readable Stream has no more data, it emits `end`. Calling `res.end()` signals that the HTTP response is complete.

## Understanding Backpressure

Backpressure occurs when the Writable Stream cannot accept data as quickly as the Readable Stream produces it.

```js
const canContinue = res.write(chunk);
```

- `true`: The writable buffer is below its high-water mark.
- `false`: The writable buffer has reached or exceeded its high-water mark. Further writes should wait for the `drain` event.

Node.js provides `.pipe()` to coordinate flow control automatically.

### Recommended Implementation Using `pipeline()`

For actual file transfers, prefer `pipeline()`:

```js
import http from "node:http";
import fs from "node:fs/promises";
import { pipeline } from "node:stream/promises";

const server = http.createServer(async (req, res) => {
  let fileHandle;

  try {
    fileHandle = await fs.open(
      String.raw`C:\Users\user\Desktop\streams.mp4`,
      "r",
    );

    const { size } = await fileHandle.stat();

    res.writeHead(200, {
      "Content-Type": "video/mp4",
      "Content-Length": size,
      "Content-Disposition": "attachment; filename=stream.mp4",
    });

    const readStream = fileHandle.createReadStream();

    await pipeline(readStream, res);

    console.log("File transferred successfully.");
  } catch (error) {
    console.error("Transfer failed:", error);

    if (!res.headersSent) {
      res.writeHead(500);
      res.end("Unable to transfer the video.");
    } else if (!res.destroyed) {
      res.destroy(error);
    }
  }
});

server.listen(4000, "localhost", () => {
  console.log("Server started at http://localhost:4000");
});
```

`pipeline()` manages backpressure, stream completion, and error propagation.

For a production server, also handle client disconnections, validate requested paths, and implement appropriate HTTP status codes.

## Running the Experiment

Start the server:

```bash
node app.js
```

Open the following URL in your browser:

```text
http://localhost:4000
```

The `Content-Disposition: attachment` header normally causes the browser to download the video.

To test inline playback, change the header to:

```js
res.setHeader("Content-Disposition", "inline");
```

You can also omit it.

## Experiments to Try

1. Change `highWaterMark` from 10 MiB to 64 KiB and observe the number of chunks emitted.
2. Remove `pause()` and `resume()` and compare the transfer behavior.
3. Change the artificial delay from 500 ms to 100 ms.
4. Replace manual `data` event handling with `readStream.pipe(res)`.
5. Replace `.pipe()` with `pipeline()` and compare error handling.
6. Monitor the browser's Network tab to observe response transfer.
7. Compare how the browser handles attachment downloads and inline video playback.

## Key Takeaways

- Readable Streams can process image, text, and video files in chunks.
- Browsers can receive response data progressively over HTTP.
- Node.js HTTP responses are Writable Streams.
- `res.write(chunk)` sends data to the HTTP response.
- `pause()` and `resume()` provide manual control over Readable Stream flow.
- `highWaterMark` controls a stream's buffering threshold; it does not impose a fixed chunk size.
- Backpressure helps prevent a faster producer from overwhelming a slower consumer.
- `pipeline()` is generally preferable to manually coordinating streams in production.

## Future Experiment: HTTP Range Requests

A useful next step is implementing HTTP Range Requests.

Range requests allow a browser or media player to request specific portions of a video file. They are important for features such as:

- Seeking to a specific timestamp.
- Resuming interrupted downloads.
- Loading only the required portion of a large media file.

This requires handling the `Range` request header and responding with `206 Partial Content` and `Content-Range` when appropriate.

## References

- [Node.js HTTP Documentation](https://nodejs.org/api/http.html)
- [Node.js File System Documentation](https://nodejs.org/api/fs.html)
- [Node.js Streams Documentation](https://nodejs.org/api/stream.html)
- [Node.js Stream Promises API](https://nodejs.org/api/stream.html#stream-promises-api)
