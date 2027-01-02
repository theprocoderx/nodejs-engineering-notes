# 05. Creating a TCP Server in Node.js

This lesson demonstrates how to create a TCP server using Node.js's built-in `node:net` module. It covers listening for incoming connections, handling multiple clients, receiving and sending data, understanding TCP socket events, and inspecting TCP communication using Wireshark.

## 1. Learning Objectives

By completing this lesson, you will understand:

- How to create a TCP server using `net.createServer()`.
- How to listen for incoming connections using `server.listen()`.
- How to handle client connections using the `connection` event.
- How to receive data using `socket.on("data", ...)`.
- How to send data using `socket.write()` and `socket.end()`.
- How to handle client disconnections using the `close` event.
- How a TCP server handles multiple independent client connections.
- How browsers communicate with a TCP server using HTTP over TCP.
- How to inspect TCP communication using Wireshark.

## 2. Introduction to the Node.js `net` Module

Node.js provides the built-in `node:net` module for creating TCP servers and clients.

Import the module:

```javascript
import net from "node:net";
```

The `net` module provides APIs for working with TCP sockets. Unlike the `node:http` module, it does not automatically parse HTTP requests or generate HTTP responses.

## 3. Creating a Basic TCP Server

Create an `app.js` file:

```javascript
import net from "node:net";

const server = net.createServer();

server.listen(4000, "0.0.0.0", () => {
  console.log("Server started on port 4000");
});

server.on("connection", (socket) => {
  console.log("Client connected:", socket.remoteAddress);

  socket.on("data", (chunk) => {
    console.log(`Received data: ${chunk.toString()}`);
  });

  socket.on("close", () => {
    console.log("Client disconnected:", socket.remoteAddress);
  });
});
```

Start the server:

```bash
node app.js
```

Alternatively, use Node.js watch mode:

```bash
node --watch app.js
```

Expected output:

```text
Server started on port 4000
```

### Understanding the Implementation

**`net.createServer()`**

Creates a TCP server instance.

**`server.listen(4000, "0.0.0.0", callback)`**

Starts listening on port `4000`.

The address `0.0.0.0` is the IPv4 wildcard address. It allows the server to listen on all available IPv4 network interfaces.

**`server.on("connection", callback)`**

Emits a `connection` event whenever a client establishes a TCP connection. The callback receives a `socket` object representing that particular client connection.

**`socket.on("data", callback)`**

Receives data sent by the connected client. The received data is provided as a Buffer.

**`socket.remoteAddress`**

Provides the remote client's IP address.

**`socket.on("close", callback)`**

Fires when the socket has fully closed.

## 4. Understanding TCP Socket Properties

A TCP socket provides information about its connection.

| Property               | Description                                          |
| ---------------------- | ---------------------------------------------------- |
| `socket.address()`     | Returns the local address information of the socket. |
| `socket.remoteAddress` | Remote client's IP address.                          |
| `socket.remotePort`    | Remote client's port number.                         |
| `socket.remoteFamily`  | Remote address family, such as IPv4 or IPv6.         |

Example:

```javascript
server.on("connection", (socket) => {
  console.log(socket.address());
  console.log(socket.remoteAddress);
  console.log(socket.remotePort);
  console.log(socket.remoteFamily);
});
```

The remote port is especially useful when multiple connections originate from the same IP address.

## 5. Handling Multiple Client Connections

A TCP server can accept multiple independent client connections.

Each accepted connection receives its own socket object.

```javascript
server.on("connection", (socket) => {
  console.log(`Client connected: ${socket.remoteAddress}:${socket.remotePort}`);
});
```

During the experiment, multiple connections were observed from:

| Client          | IP address      |
| --------------- | --------------- |
| Windows browser | `10.61.140.151` |
| Android Termux  | `10.61.140.237` |

The server also displayed multiple connections from `10.61.140.151` because the browser could establish separate TCP connections.

**Important:** Every connection has its own socket and lifecycle. Data received on one socket is not automatically shared with another client's socket.

## 6. Sending Data Back to the Client

A TCP connection supports bidirectional communication. Both the client and server can send and receive data over the same established connection.

Update the server's `data` event:

```javascript
socket.on("data", (chunk) => {
  console.log(`Received data: ${chunk.toString()}`);

  socket.write("Got your Message.");
});
```

### Understanding `socket.write()`

`socket.write()` sends data through the socket's writable stream without ending the connection.

The client can continue sending and receiving data over the same connection.

Example communication:

```text
Client → Server: Hello, Node.js server
Server → Client: Got your Message.
```

The server does not need to create another TCP connection to send its response.

## 7. Understanding `socket.end()`

The `socket.end()` method signals that the socket has finished sending data.

Example:

```javascript
socket.on("data", (chunk) => {
  console.log(`Received data: ${chunk.toString()}`);

  socket.end("Got your Message.");
});
```

Difference between the two methods:

| Method               | Behaviour                                             |
| -------------------- | ----------------------------------------------------- |
| `socket.write(data)` | Sends data but keeps the writable side open.          |
| `socket.end(data)`   | Sends optional final data and ends the writable side. |

`socket.end()` does not immediately destroy the socket. Node.js allows pending writes to be handled before completing the writable-side shutdown.

The socket's `close` event indicates that the connection has fully closed.

## 8. Browser Experiment: Accessing a TCP Server

Start the TCP server:

```bash
node app.js
```

Open the following URL in Chrome:

```text
http://localhost:4000
```

The browser connects to the local TCP server and sends an HTTP request.

Example request:

```http
GET / HTTP/1.1
Host: localhost:4000
Connection: keep-alive
User-Agent: Mozilla/5.0 ...
Accept: text/html,...
Accept-Encoding: gzip, deflate
Accept-Language: en-GB,en-US;q=0.9,en;q=0.8
```

The server receives these bytes through its `data` event.

### Actual Terminal Observation

During the experiment, the terminal displayed output similar to:

```text
Server started on port 4000
Client connected: 127.0.0.1

Received data:
GET / HTTP/1.1
Host: localhost:4000
Connection: keep-alive
Cache-Control: max-age=0
sec-ch-ua: "Google Chrome";v="159", "Not/A)Brand";v="8"
sec-ch-ua-mobile: ?0
sec-ch-ua-platform: "Windows"
Upgrade-Insecure-Requests: 1
User-Agent: Mozilla/5.0 (Windows NT 10.0; Win64; x64) ...
Accept: text/html,...
Sec-Fetch-Site: none
Sec-Fetch-Mode: navigate
Sec-Fetch-User: ?1
Sec-Fetch-Dest: document
Accept-Encoding: gzip, deflate, br, zstd
Accept-Language: en-GB,en-US;q=0.9,en;q=0.8

Client disconnected: 127.0.0.1
```

Chrome may establish additional connections, which can produce more connection messages.

### Why Was the Terminal Output So Long?

The terminal output was long because the browser sent a complete HTTP request containing a request line (`GET / HTTP/1.1`) and multiple HTTP headers, such as `Host`, `User-Agent`, `Accept`, `Accept-Encoding`, and `Accept-Language`.

Chrome may also request `/favicon.ico`, resulting in another HTTP request and additional terminal output.

Our TCP server printed the received request data as raw text because the `node:net` module does not automatically parse HTTP requests.

### Why Did the Browser Not Display the Message Properly?

For the knowledge-check experiment, the server was configured as follows:

```javascript
socket.on("data", (chunk) => {
  console.log(`Received data: ${chunk.toString()}`);

  socket.end("Hello from TCP");
});
```

The browser did not display the message properly or showed an invalid HTTP response error.

The reason is that the server sent plain text instead of a properly formatted HTTP response.

An HTTP response requires a status line, headers, a blank line, and a response body.

**Key distinction:** TCP provides the transport mechanism, whereas HTTP defines the application-level message format.

## 9. Sending a Proper HTTP Response over a TCP Socket

Although the `net` module does not implement HTTP automatically, it is possible to construct a valid HTTP response manually.

```javascript
import net from "node:net";

const server = net.createServer();

server.listen(4000, "0.0.0.0", () => {
  console.log("Server started on port 4000");
});

server.on("connection", (socket) => {
  console.log("Client connected:", socket.remoteAddress);

  socket.on("data", (chunk) => {
    console.log(`Received data:\n${chunk.toString()}`);

    const responseBody = "Hello from TCP";

    const response = [
      "HTTP/1.1 200 OK",
      "Content-Type: text/plain; charset=utf-8",
      `Content-Length: ${Buffer.byteLength(responseBody)}`,
      "Connection: close",
      "",
      responseBody,
    ].join("\r\n");

    socket.end(response);
  });

  socket.on("close", () => {
    console.log("Client disconnected:", socket.remoteAddress);
  });

  socket.on("error", (err) => {
    console.error("Socket error:", err.code, err.message);
  });
});
```

Now open:

```text
http://localhost:4000
```

Expected browser output:

```text
Hello from TCP
```

This demonstrates that HTTP can be implemented manually over TCP without using Node.js's built-in `node:http` module.

For real-world HTTP applications, prefer `node:http` rather than manually parsing HTTP requests and constructing responses.

## 10. Practical Experiment: Windows TCP Server and Android Termux Client

I also tested TCP communication between a native Windows Node.js server and an Android Termux client over a Wi-Fi hotspot.

### Network Topology

| Component         | Details                        |
| ----------------- | ------------------------------ |
| Server            | Native Windows Node.js process |
| Server IP         | `10.61.140.151`                |
| Server port       | `4000`                         |
| Client            | Android Termux                 |
| Client IP         | `10.61.140.237`                |
| Protocol          | TCP                            |
| Network interface | `WiFi 2`                       |

### Windows Firewall Configuration

An inbound Windows Firewall rule was configured to allow TCP traffic on port `4000`.

| Setting    | Value          |
| ---------- | -------------- |
| Rule name  | `TCP Lab 4000` |
| Direction  | Inbound        |
| Action     | Allow          |
| Protocol   | TCP            |
| Local port | `4000`         |
| Profile    | Any            |

This allowed the Termux client to reach the Windows TCP server over the local network.

### Client-to-Server Communication

The Termux client sent:

```text
Hello, Node.js server
```

The Windows server received and printed:

```text
Received data: Hello, Node.js server
```

The server replied:

```javascript
socket.write("Got your Message.");
```

The client application received:

```text
Got your Message.
```

This confirmed bidirectional TCP communication between the Android client and Windows server.

## 11. Wireshark Analysis: TCP Request and Response

I captured the TCP communication using Wireshark on the `WiFi 2` interface.

### Display Filter

```text
tcp.port == 4000
```

### Capture Topology

| Component          | IP address      |
| ------------------ | --------------- |
| Termux client      | `10.61.140.237` |
| Windows TCP server | `10.61.140.151` |
| Server port        | `4000`          |

### TCP Three-Way Handshake

The capture showed the three-way handshake:

1. Client → Server: `SYN`
2. Server → Client: `SYN, ACK`
3. Client → Server: `ACK`

This established the TCP connection successfully.

### Client Sends Application Data

The client sent the following message:

```text
Hello, Node.js server
```

Wireshark showed:

```text
45732 → 4000
[PSH, ACK]
Seq=1
Ack=1
Len=21
```

Observations:

- `PSH`: Push flag.
- `ACK`: Acknowledgement flag.
- `Seq=1`: Relative TCP sequence number of the first payload byte.
- `Len=21`: The segment carried 21 bytes of application data.

### Server Sends Its Response

The server returned:

```text
Got your Message.
```

Wireshark showed:

```text
4000 → 45732
[PSH, ACK]
Seq=1
Ack=22
Len=17
```

Observations:

- The server transmitted 17 bytes.
- `Ack=22` acknowledges the client's 21-byte payload, which began at relative sequence number 1.

### Client Acknowledges the Response

The client acknowledged the server's response:

```text
45732 → 4000
[ACK]
Seq=22
Ack=18
Len=0
```

The acknowledgement number `18` indicates that the client received the server's 17-byte payload, starting at relative sequence number 1.

### Connection Termination Observation

The capture also showed:

```text
45732 → 4000
[RST, ACK]
Seq=22
Ack=18
Len=0
```

This indicates that the client sent a TCP reset for this connection.

The capture did not show a server FIN for this particular stream. Therefore, this connection should not be documented as a confirmed graceful FIN-based teardown.

Other connections in the capture showed FIN-based closure.

### Wireshark Findings

1. The TCP three-way handshake completed successfully.
2. The Termux client transmitted a 21-byte application message.
3. The Windows server returned a 17-byte response.
4. The client acknowledged the server's response.
5. Bidirectional application data transfer occurred over the same TCP connection.
6. Multiple independent TCP connections were observed using different client ephemeral ports.
7. A client-side RST was observed in one captured connection.

**Note:** Wireshark's relative sequence numbers are enabled in this analysis. The sequence numbers shown are relative to each TCP stream, not the original absolute TCP sequence numbers.

To inspect an individual connection, use:

```text
tcp.stream eq 60
```

Replace `60` with the relevant stream number from your capture.

## 12. TCP Socket Events

The following events are useful when managing TCP connections:

| Event        | Description                                              |
| ------------ | -------------------------------------------------------- |
| `connection` | Emitted when the server accepts a new client connection. |
| `data`       | Emitted when data is received from the client.           |
| `end`        | Emitted when the remote peer ends its writable side.     |
| `close`      | Emitted when the socket is fully closed.                 |
| `error`      | Emitted when a socket encounters an error.               |

### Recommended Error Handling

Always handle socket errors to avoid unhandled error events.

```javascript
server.on("connection", (socket) => {
  const client = `${socket.remoteAddress}:${socket.remotePort}`;

  console.log(`Client connected: ${client}`);

  socket.on("data", (chunk) => {
    console.log(`Received data from ${client}:`);
    console.log(chunk.toString());

    socket.write("Message received.");
  });

  socket.on("end", () => {
    console.log(`Client ended its sending side: ${client}`);
  });

  socket.on("close", () => {
    console.log(`Client disconnected: ${client}`);
  });

  socket.on("error", (err) => {
    console.error(`Socket error from ${client}:`, err.code, err.message);
  });
});

server.on("error", (err) => {
  console.error("Server error:", err);
});
```

**Important:** A TCP `data` event does not necessarily represent one complete application message. TCP provides a continuous byte stream, not application-level message boundaries. Applications must implement their own message framing when necessary.

## 13. Key Takeaways

- Node.js provides the `node:net` module for TCP networking.
- `net.createServer()` creates a TCP server.
- `server.listen()` starts listening for incoming connections.
- The `connection` event provides an independent socket for each client.
- `socket.on("data")` receives incoming data as a Buffer.
- `socket.write()` sends data without ending the writable side.
- `socket.end()` sends optional final data and ends the writable side.
- Multiple clients can connect to the same TCP server independently.
- TCP supports bidirectional communication.
- Browsers send HTTP requests over TCP.
- A raw TCP server does not automatically understand HTTP.
- HTTP responses require a valid status line, headers, and response body.
- Wireshark can reveal the handshake, application data, acknowledgements, and connection termination behaviour.

## 14. Knowledge Check

**Question 1:** What is the purpose of the `net` module in Node.js?

**Answer:** The `net` module provides APIs for creating TCP servers and clients and working with TCP sockets.

**Question 2:** What does `net.createServer()` do?

**Answer:** It creates a TCP server instance that can accept incoming client connections.

**Question 3:** What is the purpose of the `connection` event?

**Answer:** It is emitted whenever the server accepts a new TCP connection. The callback receives a socket object representing that client.

**Question 4:** How can we receive data from a TCP client?

**Answer:** By listening to the socket's `data` event using `socket.on("data", callback)`.

**Question 5:** What is the difference between `socket.write()` and `socket.end()`?

**Answer:** `socket.write()` sends data while keeping the writable side open. `socket.end()` can send final data and then ends the writable side of the connection.

**Question 6:** Can multiple clients connect to the same TCP server?

**Answer:** Yes. A TCP server can accept multiple independent connections, and each connection receives its own socket object.

**Question 7:** Why does a browser send multiple lines of data when accessing a raw TCP server?

**Answer:** Because the browser sends an HTTP request containing a request line and multiple HTTP headers. The raw TCP server receives these bytes without automatically parsing them.

**Question 8:** Why might the browser display an invalid response when the server sends plain text?

**Answer:** Because a browser expects a properly formatted HTTP response containing a status line, headers, a blank line, and a response body. Plain text sent directly over TCP does not satisfy this format.

**Question 9:** What does `socket.remoteAddress` return?

**Answer:** It returns the IP address of the remote endpoint connected to the socket.

**Question 10:** What is the purpose of the TCP `close` event?

**Answer:** It indicates that the socket has been fully closed.

## 15. References

- [Node.js Net Documentation](https://nodejs.org/api/net.html)
- [Node.js HTTP Documentation](https://nodejs.org/api/http.html)
- [Wireshark User's Guide](https://www.wireshark.org/docs/wsug_html_chunked/)
- [RFC 9293 — Transmission Control Protocol (TCP)](https://www.rfc-editor.org/rfc/rfc9293)
- [RFC 9112 — HTTP/1.1](https://www.rfc-editor.org/rfc/rfc9112)

## Contact & Connect

**ProCoderX**

- **Email:** [procoderxs@gmail.com](mailto:procoderxs@gmail.com)
- **Website:** [procoderx.com](https://procoderx.com/)
- **Learning Platform:** [procodrr.com](https://procodrr.com/)
- **GitHub:** [@theprocoderx](https://github.com/theprocoderx)
- **LinkedIn:** [ProCoderX](https://www.linkedin.com/in/procoderx/)
