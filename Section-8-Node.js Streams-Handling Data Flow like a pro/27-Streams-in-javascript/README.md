# Streams in JavaScript – Initial Understanding

## Overview

Streams allow applications to process data progressively instead of waiting for the entire data source to become available.

JavaScript provides streaming APIs in both Node.js and web browsers. Although their APIs have some differences, they follow the same fundamental concept: data is processed in smaller chunks over time.

In this chapter, I explored how a Node.js backend can stream data to a browser and how the browser can consume that data using the Fetch API and Readable Streams.

The experiment demonstrates two approaches to consuming a browser ReadableStream:

1. `while` loop with `reader.read()`.
2. `for await...of` loop directly on `response.body`.

## Learning Objectives

- Understand the fundamental concept of streams in JavaScript.
- Understand how Node.js streams work with HTTP responses.
- Learn how browsers receive streamed HTTP response data.
- Understand the browser's `ReadableStream` API.
- Learn how `getReader()` and `reader.read()` work.
- Consume streams using `while` and `for await...of`.
- Understand the role of `TextDecoder` when processing text chunks.
- Observe how chunk delivery and buffering work between a backend and frontend.
- Understand the difference between Node.js streams and Web Streams.

## Project Structure

```text
27-streams-in-javascript/
│
├── backend/
│   ├── abc.txt
│   └── app.js
│
└── frontend/
    ├── index.html
    └── script.js
```

The exact folder organization can differ depending on your project setup. The important distinction is between the Node.js backend and browser frontend.

---

## Part 1: Backend – Streaming Data Using Node.js

The backend reads a text file using a Node.js Readable Stream and sends its contents to the browser through an HTTP response.

### Backend Implementation

Create an `app.js` file:

```js
import http from "node:http";
import fs from "node:fs/promises";

const server = http.createServer(async (req, res) => {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Content-Type", "text/plain; charset=utf-8");

  const fileHandle = await fs.open("abc.txt", "r");

  const readStream = fileHandle.createReadStream({
    highWaterMark: 1,
  });

  readStream.on("data", (chunk) => {
    res.write(chunk);

    readStream.pause();

    setTimeout(() => {
      readStream.resume();
    }, 100);
  });

  readStream.on("end", () => {
    res.end();
  });
});

server.listen(4000, "localhost", () => {
  console.log("Server started at http://localhost:4000");
});
```

### Understanding the Backend Code

#### 1. Creating an HTTP Server

```js
const server = http.createServer(async (req, res) => {
  // Handle incoming requests
});
```

Creates an HTTP server using Node.js.

- `req`: Represents the incoming HTTP request.
- `res`: Represents the outgoing HTTP response.

The browser sends a request, and the backend responds with streamed data.

#### 2. Setting HTTP Headers

```js
res.setHeader("Access-Control-Allow-Origin", "*");
res.setHeader("Content-Type", "text/plain; charset=utf-8");
```

**Access-Control-Allow-Origin**

Allows the frontend to access the backend response from a different origin, subject to browser CORS rules.

The wildcard `*` allows requests from any origin. It is suitable for this local learning experiment, not necessarily for production.

**Content-Type**

Specifies that the response contains plain text encoded using UTF-8.

#### 3. Opening the File

```js
const fileHandle = await fs.open("abc.txt", "r");
```

Opens the text file in read mode and returns a FileHandle.

#### 4. Creating a Readable Stream

```js
const readStream = fileHandle.createReadStream({
  highWaterMark: 1,
});
```

Creates a Readable Stream from the opened file.

Here, `highWaterMark` is set to `1` byte.

This small buffering threshold makes the experiment easier to observe because the server reads the file in very small chunks.

However, `highWaterMark` is a buffering threshold, not a strict guarantee of the emitted chunk size.

#### 5. Sending Data to the Browser

```js
readStream.on("data", (chunk) => {
  res.write(chunk);
});
```

Whenever the Readable Stream emits a chunk, `res.write()` sends that chunk to the HTTP response.

The HTTP response is a Writable Stream.

Therefore, the data flow is:

```text
abc.txt
   |
   v
Node.js Readable Stream
   |
   v
HTTP Response (Writable Stream)
   |
   v
Browser
```

#### 6. Controlling the Readable Stream

```js
readStream.pause();

setTimeout(() => {
  readStream.resume();
}, 100);
```

- `pause()` temporarily stops the Readable Stream from emitting `data` events.
- `resume()` allows the stream to continue.
- `setTimeout()` introduces an artificial delay of 100 milliseconds.

This delay helps demonstrate that the backend can send data progressively instead of sending the entire file immediately.

**Important:** This is a learning experiment demonstrating manual flow control. It is not a production implementation of backpressure.

#### 7. Ending the Response

```js
readStream.on("end", () => {
  res.end();
});
```

When the Readable Stream finishes reading the file, it emits the `end` event.

Calling `res.end()` signals that the HTTP response has finished.

---

## Part 2: Frontend – Consuming Streams in the Browser

The browser uses the Fetch API to request data from the Node.js backend.

The response body is exposed as a Web ReadableStream.

We can consume it using two different approaches.

### Frontend HTML

Create an `index.html` file:

```html
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>JavaScript Streams</title>
    <script src="script.js" type="module"></script>
  </head>

  <body>
    <h1>Hello World</h1>
    <input type="file" />
  </body>
</html>
```

The HTML file loads `script.js` as an ES module.

The file input is included in the initial experiment; it is not currently connected to the streaming implementation.

---

## Approach 1: Consuming Streams Using `while` and `reader.read()`

### Implementation

```js
console.time("Stream Consumption");

const decoder = new TextDecoder();

const response = await fetch("http://localhost:4000/");

const reader = response.body.getReader();

while (true) {
  const { done, value } = await reader.read();

  if (done) break;

  console.log(decoder.decode(value));
}

console.timeEnd("Stream Consumption");
```

### Understanding the Code

#### 1. Fetching Data

```js
const response = await fetch("http://localhost:4000/");
```

The Fetch API sends an HTTP request to the Node.js server.

The returned Response object provides access to the response body.

#### 2. Accessing the ReadableStream

```js
const reader = response.body.getReader();
```

`response.body` returns a Web ReadableStream.

Calling `getReader()` acquires a reader that allows us to consume the stream.

A reader provides exclusive access to the stream while it holds its lock.

#### 3. Reading Chunks

```js
const { done, value } = await reader.read();
```

The `read()` method returns a Promise that resolves to an object containing two properties:

- `done`: Indicates whether the stream has finished.
- `value`: Contains the next available chunk.

When data is available, `value` contains a Uint8Array.

When the stream finishes, `done` becomes `true`.

#### 4. Checking Stream Completion

```js
if (done) break;
```

The loop terminates when the stream has no more data to provide.

#### 5. Decoding Chunks

```js
console.log(decoder.decode(value));
```

The browser receives binary data, even when the original file contains text.

`TextDecoder` converts the binary chunk into a JavaScript string.

**Important:** When decoding arbitrary UTF-8 chunks, use streaming mode to handle characters split across chunk boundaries:

```js
console.log(decoder.decode(value, { stream: true }));
```

After the loop, flush any remaining decoder state:

```js
console.log(decoder.decode());
```

---

## Approach 2: Consuming Streams Using `for await...of`

JavaScript also allows asynchronous iteration directly over an async iterable.

A browser ReadableStream supports asynchronous iteration in modern browsers.

### Implementation

```js
console.time("Stream Consumption");

const decoder = new TextDecoder();

const response = await fetch("http://localhost:4000/");

for await (const chunk of response.body) {
  console.log(decoder.decode(chunk, { stream: true }));
}

console.log(decoder.decode());

console.timeEnd("Stream Consumption");
```

### Understanding the Code

#### 1. Asynchronous Iteration

```js
for await (const chunk of response.body) {
  // Process each chunk
}
```

The `for await...of` loop asynchronously retrieves chunks from the ReadableStream.

It automatically waits for the next available chunk before continuing.

Unlike the first approach, we do not explicitly call:

- `getReader()`
- `reader.read()`
- Check the `done` property.
- Break the loop manually.

The asynchronous iteration protocol handles these operations.

#### 2. Processing Each Chunk

```js
console.log(decoder.decode(chunk, { stream: true }));
```

Each chunk is decoded and processed as it arrives.

The streaming option preserves incomplete UTF-8 character sequences between chunks.

#### 3. Completing Text Decoding

```js
console.log(decoder.decode());
```

Flushes any remaining decoder state after iteration finishes.

---

## Approach 3: Comparing Both Approaches

Both approaches consume the same browser ReadableStream, but their syntax and control mechanisms differ.

| Feature | `while` + `reader.read()` | `for await...of` |
|---|---|---|
| Reader acquisition | Explicit `getReader()` | Managed by iteration |
| Reading data | Explicit `reader.read()` | Automatic |
| Completion check | Manual `done` check | Automatic |
| Loop termination | Manual `break` | Automatic |
| Control over reader | More direct | Less direct |
| Code readability | More verbose | More concise |

### When Should You Use Each Approach?

**Use `while` with `reader.read()` when:**

- You need explicit control over the reader.
- You want to call `reader.cancel()`.
- You need to manage reader locks manually.
- You want to explore the underlying Web Streams API.

**Use `for await...of` when:**

- You want simpler asynchronous iteration.
- You only need to process chunks sequentially.
- You do not need direct reader management.

For ordinary sequential stream consumption, `for await...of` is generally easier to read.

---

## Understanding the Complete Data Flow

The experiment connects two different streaming implementations:

- Node.js Readable Stream on the backend.
- Web ReadableStream on the browser frontend.

```text
                 BACKEND
              (Node.js)
                  |
                  v
              abc.txt
                  |
                  v
         fs.createReadStream()
                  |
                  v
          Readable Stream
                  |
                  v
             res.write()
                  |
                  v
          HTTP Response
                  |
                  |
             HTTP Network
                  |
                  v
          Browser Fetch API
                  |
                  v
            response.body
                  |
                  v
          Web ReadableStream
                  |
          +-------+-------+
          |               |
          v               v
     while loop       for await...of
          |               |
          v               v
     reader.read()     Each chunk
          |               |
          +-------+-------+
                  |
                  v
             TextDecoder
                  |
                  v
           JavaScript String
                  |
                  v
             console.log()
```

**Important:** Node.js and browser stream chunks do not necessarily have matching boundaries. HTTP transport, buffering, and browser implementation details can combine or split the data differently.

---

## Experiments to Perform

### Experiment 1: Change `highWaterMark`

Try different values:

```js
highWaterMark: 1
```

```js
highWaterMark: 64
```

```js
highWaterMark: 1024
```

Observe how the number and size of chunks emitted by the Node.js Readable Stream change.

### Experiment 2: Remove `pause()` and `resume()`

Remove the following code:

```js
readStream.pause();

setTimeout(() => {
  readStream.resume();
}, 100);
```

Compare the data delivery behavior.

### Experiment 3: Compare Both Frontend Approaches

Run the same experiment using:

1. `while` with `reader.read()`.
2. `for await...of` with `response.body`.

Observe the differences in implementation and readability.

### Experiment 4: Change the Text File Size

Add more content to `abc.txt` and observe how the browser receives the response progressively.

### Experiment 5: Inspect the Browser Network Tab

Open Developer Tools and navigate to the Network tab.

Observe:

- Request URL.
- HTTP response status.
- Response headers.
- Content type.
- Transferred data size.
- Request duration.

This helps connect the JavaScript streaming APIs with the underlying HTTP communication.

---

## Important Concepts to Remember

1. Node.js and browsers both support stream-based data processing.
2. Node.js Readable Streams can send data through HTTP responses.
3. Browser Fetch API exposes response data through `response.body`.
4. `getReader()` provides explicit control over a Web ReadableStream.
5. `reader.read()` retrieves the next available chunk.
6. `while` loops allow manual stream consumption.
7. `for await...of` provides a simpler asynchronous iteration interface.
8. `TextDecoder` converts binary chunks into readable text.
9. Stream chunk boundaries are not guaranteed to remain the same across HTTP.
10. Streaming allows data to be processed progressively without requiring the entire response to be buffered in application memory.

## References

- [Node.js Streams Documentation](https://nodejs.org/api/stream.html)
- [Node.js HTTP Documentation](https://nodejs.org/api/http.html)
- [MDN – Streams API](https://developer.mozilla.org/en-US/docs/Web/API/Streams_API)
- [MDN – ReadableStream](https://developer.mozilla.org/en-US/docs/Web/API/ReadableStream)
- [MDN – ReadableStreamDefaultReader.read()](https://developer.mozilla.org/en-US/docs/Web/API/ReadableStreamDefaultReader/read)
- [MDN – Fetch API](https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API)
- [MDN – TextDecoder](https://developer.mozilla.org/en-US/docs/Web/API/TextDecoder)