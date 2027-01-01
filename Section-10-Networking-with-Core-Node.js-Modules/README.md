# Section 10: Networking with Core Node.js Modules

This section explores how Node.js handles network communication using its built-in modules. It covers UDP and TCP networking, sockets, HTTP fundamentals, file transfers, network packet inspection, and the development of a practical online storage application.

The primary objective is to understand network communication at a lower level and learn how to build networked applications using Node.js core APIs without depending on third-party networking libraries.

## Learning Objectives

By completing this section, you will learn how to:

- Understand the networking capabilities of Node.js.
- Create UDP servers and transfer data using the `dgram` module.
- Understand sockets and event-driven network communication.
- Build TCP servers and clients using the `net` module.
- Handle multiple simultaneous TCP client connections.
- Transfer files over UDP and TCP.
- Understand how HTTP works over TCP.
- Create an HTTP server using the `net` module.
- Understand HTTP request and response headers.
- Control data transfer speed using streams and backpressure.
- Inspect TCP packets and network communication using Wireshark.
- Understand the two-stage response handling of the Fetch API.
- Upload files using HTTP.
- Build HTTP servers and clients using the `http` module.
- Understand HTTP methods and response status codes.
- Analyze the anatomy of HTTP requests and responses.
- Build a web server using Node.js.
- Develop an online storage application similar to Google Drive.
- Implement file preview, download, upload, delete, and rename functionality.
- Understand client-side and server-side rendering.
- Separate client-side and server-side application code.
- Deploy a Node.js application to the internet.

## Lessons

|   # | Topic                                                        | Duration |
| --: | ------------------------------------------------------------ | -------: |
|  01 | Networking Capabilities of Node.js                           |    07:25 |
|  02 | Creating UDP Server in Node.js                               |    38:21 |
|  03 | What is Socket?                                              |    07:40 |
|  04 | Transferring Files Using UDP                                 |    24:15 |
|  05 | Creating TCP Server in Node.js                               |    51:01 |
|  06 | Creating TCP Client using Node.js                            |    16:47 |
|  07 | Handling Multiple TCP Clients                                |    29:27 |
|  08 | Transferring Files Using TCP                                 |    36:02 |
|  09 | Creating HTTP Server using Net Module                        |    32:16 |
|  10 | Understanding HTTP Headers                                   |    31:27 |
|  11 | Important Response Headers                                   |    41:37 |
|  12 | Controlling Data Transfer Speeds                             |    14:41 |
|  13 | Inspecting TCP Data Packets in Wireshark                     |    14:04 |
|  14 | Why We Await Twice When Making a Fetch Call?                 |    22:55 |
|  15 | Uploading Files                                              |    19:08 |
|  16 | Creating HTTP Server Using HTTP Module                       |    38:31 |
|  17 | HTTP Request Methods                                         |    15:13 |
|  18 | HTTP Response Status Codes                                   |    11:36 |
|  19 | Creating HTTP Client                                         |    10:53 |
|  20 | Anatomy of HTTP Request and Response                         |    17:04 |
|  21 | Creating a Web Server                                        |    42:19 |
|  22 | Creating Online Storage Platform Like Google Drive           |    39:36 |
|  23 | Implementing Preview and Download Feature in Our Storage App |    40:25 |
|  24 | Client-Side vs Server-Side Rendering                         |    12:45 |
|  25 | Separating Our Client-Side and Server-Side Code              |    21:38 |
|  26 | Implementing File Upload with Progress                       |    58:27 |
|  27 | Adding Delete Functionality                                  |    24:08 |
|  28 | Implementing Rename Functionality                            |    17:21 |
|  29 | Making Our Application Live on Internet                      |    14:13 |

**Total Lessons:** 29

**Total Video Duration:** 12 hours, 31 minutes, 15 seconds

## Core Node.js Modules

This section primarily explores the following built-in modules and APIs:

| Module / API  | Purpose                                            |
| ------------- | -------------------------------------------------- |
| `node:dgram`  | UDP datagram communication                         |
| `node:net`    | TCP servers, clients, and sockets                  |
| `node:http`   | HTTP servers and clients                           |
| `node:fs`     | File system operations and file transfers          |
| `node:stream` | Stream-based data processing and backpressure      |
| `node:events` | Event-driven programming                           |
| `node:os`     | Operating system and network interface information |
| Fetch API     | Making HTTP requests and processing responses      |

Additional APIs will be documented as they are introduced in the lessons.

## Practical Experiments

The practical experiments in this section focus on understanding how network communication works internally.

| Area               | Practical Work                                                                         |
| ------------------ | -------------------------------------------------------------------------------------- |
| UDP Networking     | Create UDP servers and clients, exchange messages, and experiment with file transfers. |
| TCP Networking     | Establish TCP connections, exchange data, and handle multiple clients.                 |
| Socket Programming | Understand socket events, connection handling, and data transmission.                  |
| File Transfer      | Transfer files over UDP and TCP and examine their differences.                         |
| HTTP Fundamentals  | Implement HTTP communication using the low-level `net` module.                         |
| HTTP Headers       | Inspect request headers, response headers, and their effects on communication.         |
| Data Transfer      | Experiment with streams, transfer speeds, and backpressure.                            |
| Wireshark          | Inspect TCP connections, packet payloads, and data transfer behavior.                  |
| HTTP Server        | Build servers using Node.js's built-in `http` module.                                  |
| HTTP Client        | Send HTTP requests and process server responses.                                       |
| File Upload        | Implement HTTP-based file uploads and monitor transfer progress.                       |

## Major Project: Online Storage Application

The final lessons focus on building an online storage application inspired by Google Drive.

The application progressively introduces the following functionality:

- Upload files to the server.
- Display stored files.
- Preview supported files.
- Download stored files.
- Track file upload progress.
- Delete stored files.
- Rename stored files.
- Separate frontend and backend code.
- Deploy the application to the internet.

This project combines networking, HTTP, file system operations, streams, and client-server architecture into a practical application.

## Tools and Technologies

The following tools are used throughout this section:

- **Runtime:** Node.js
- **Language:** JavaScript
- **Networking:** UDP, TCP, HTTP
- **Built-in APIs:** `dgram`, `net`, `http`, `fs`, `stream`
- **Packet Analysis:** Wireshark
- **Development Environment:** Windows, PowerShell, WSL, VS Code
- **Version Control:** Git and GitHub

## Repository Structure

The section is organized by lesson, with separate directories for concepts, experiments, and project implementations as needed.

```text
10-networking-with-core-nodejs-modules/
│
├── README.md
│
├── 01-networking-capabilities-of-nodejs/
│   ├── README.md
│   └── knowledge-check.md
│
├── 02-creating-udp-server-in-nodejs/
│   ├── README.md
│   ├── server.js
│   ├── client.js
│   └── knowledge-check.md
│
├── 03-what-is-socket/
│   ├── README.md
│   └── knowledge-check.md
│
└── ...
```

_This is an illustrative structure. Actual lesson directories and files will be added as the experiments are completed._

## Learning Approach

Each lesson follows a practical, experiment-driven approach:

1. **Concepts:** Understand the underlying networking principles.
2. **Implementation:** Write JavaScript code using Node.js core modules.
3. **Execution:** Run experiments and verify their behavior.
4. **Observation:** Examine network communication and application output.
5. **Analysis:** Use Wireshark when packet-level inspection is relevant.
6. **Documentation:** Record implementations, commands, results, and important observations.
7. **Knowledge Check:** Reinforce understanding through questions and answers.

## Key Takeaway

Node.js provides built-in networking capabilities that allow developers to work directly with UDP, TCP, HTTP, sockets, streams, and file systems.

Understanding these fundamentals helps developers move beyond using high-level frameworks and gain a deeper understanding of how networked applications communicate, transfer data, and handle client-server interactions.

---

**Part of:** [Node.js Engineering Notes](https://github.com/theprocoderx/nodejs-engineering-notes)

**Developer:** [ProCoderX](https://procoderx.com)
