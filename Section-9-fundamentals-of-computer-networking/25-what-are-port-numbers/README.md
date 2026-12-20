# Lesson 25 — What Are Port Numbers?

## Learning Objectives

By the end of this lesson, you should understand:

- What port numbers are and why they are needed.
- How an operating system manages multiple servers running on one computer.
- How IP addresses and port numbers work together.
- Why opening only `localhost` does not automatically open a running development server.
- The difference between listening ports and client-side source ports.
- How TCP and UDP use port numbers.
- How to inspect listening ports and identify processes on Windows.
- How port numbers relate to LAN communication and router port forwarding.

---

## 1. What Is a Port Number?

A **port number** is a 16-bit number used by the transport layer (TCP or UDP) to identify a communication endpoint associated with an application or service.

An IP address identifies the network destination, while a port number helps the operating system deliver network traffic to the appropriate application endpoint.

### Real-World Analogy

Think of your computer as an office building:

- **IP address:** The building's address.
- **Port number:** A particular office or department.
- **Application/server:** The service operating in that office.
- **Network request:** A visitor arriving at the building.

For example:

```text
192.168.31.64:3000
192.168.31.64:4000
192.168.31.64:5500
```

All three endpoints belong to the same laptop, but each uses a different port.

---

## 2. Why Do We Need Port Numbers?

A computer can run multiple network applications simultaneously.

For example:

| Application             | Port |
| ----------------------- | ---: |
| Node.js API server      | 3000 |
| Another Node.js server  | 4000 |
| VS Code Live Server     | 5500 |
| Vite development server | 5173 |

The IP address identifies the destination host or interface. The transport protocol and destination port identify the appropriate application endpoint.

Without port numbers, the operating system would not have this transport-layer destination information to distinguish these services.

## 3. How Does the Operating System Manage Multiple Servers?

Suppose your laptop has this IPv4 address:

```text
192.168.31.64
```

You start three servers:

| Listening address | Port | Application         |
| ----------------- | ---: | ------------------- |
| `0.0.0.0`         | 3000 | Node.js API         |
| `0.0.0.0`         | 4000 | Node.js server      |
| `0.0.0.0`         | 5500 | VS Code Live Server |

The operating system maintains networking information about the sockets opened by applications.

When TCP traffic arrives, the operating system uses the destination address, transport protocol, and destination port to identify an appropriate listening socket.

The application associated with that socket can then accept the connection.

**Important:** The operating system does not randomly select a server. The destination information determines which listening endpoint can receive the traffic.

### What Is a Socket?

A socket is an operating-system networking endpoint used by an application to communicate.

For a TCP server, the typical process is:

1. Create a socket.
2. Bind it to a local address and port.
3. Put it into listening mode.
4. Accept incoming connections.
5. Exchange data with connected clients.

Remember:

- IP address identifies the network destination.
- Port number identifies the transport-layer endpoint.
- Socket is the operating-system communication endpoint used by an application.

---

## 4. Understanding Localhost

`localhost` is a hostname that refers to the current device.

It normally resolves to loopback addresses such as:

```text
127.0.0.1
::1
```

Loopback addresses allow applications on the same device to communicate without sending traffic over the physical network.

### Why Does `http://localhost` Not Open Every Running Server?

Suppose you enter:

```text
http://localhost
```

You have specified the hostname but not the port.

Because the URL uses HTTP, the browser uses the default HTTP port:

```text
80
```

Therefore, the browser effectively attempts to connect to:

```text
http://localhost:80
```

If no server is listening on port 80, the connection fails.

The browser does not automatically scan ports 3000, 4000, 5173, or 5500 to discover running servers.

### Compare These URLs

| URL                     | Destination      |
| ----------------------- | ---------------- |
| `http://localhost`      | `localhost:80`   |
| `http://localhost:3000` | `localhost:3000` |
| `http://localhost:4000` | `localhost:4000` |
| `http://localhost:5173` | `localhost:5173` |
| `http://localhost:5500` | `localhost:5500` |
| `https://localhost`     | `localhost:443`  |

Default ports:

- HTTP: 80
- HTTPS: 443

**Remember:** `localhost` identifies the current device. The port identifies the service you want to reach.

---

## 5. How Does a Request Reach the Correct Server?

Suppose you open:

```text
http://localhost:4000
```

The general process is:

1. The browser parses the URL.
2. It resolves `localhost` to a loopback address, commonly `127.0.0.1` or `::1`.
3. The browser establishes a TCP connection to destination port 4000.
4. The operating system checks for an appropriate listening socket.
5. The operating system delivers the connection to the application listening on that endpoint.
6. The Node.js server receives the HTTP request.
7. The server sends an HTTP response.
8. The browser displays the response.

This is how multiple applications can run on one laptop without confusing one another.

---

## 6. TCP and UDP Port Numbers

Port numbers are used by two major transport protocols:

- TCP — Transmission Control Protocol.
- UDP — User Datagram Protocol.

Both use port numbers, but their communication mechanisms differ.

| Feature       | TCP                                    | UDP                               |
| ------------- | -------------------------------------- | --------------------------------- |
| Communication | Connection-oriented                    | Connectionless                    |
| Reliability   | Reliable, ordered byte-stream delivery | No delivery or ordering guarantee |
| Handshake     | TCP three-way handshake                | No TCP-style handshake            |
| Common uses   | HTTP/1.1, HTTP/2, SSH                  | DNS, real-time communication      |
| Port range    | 0–65535                                | 0–65535                           |

For example:

```text
TCP port 3000
UDP port 3000
```

These are separate transport endpoints because TCP and UDP maintain separate port spaces.

A conventional Node.js HTTP server created with `node:http` uses TCP. HTTP/3 uses QUIC over UDP.

---

## 7. Port Number Ranges

Port numbers are 16-bit unsigned values.

Therefore:

```text
2^16 = 65,536
```

The available range is:

```text
0 to 65535
```

IANA divides ports into three broad categories:

| Range       | Category                  | Typical use                          |
| ----------- | ------------------------- | ------------------------------------ |
| 0–1023      | System / Well-Known Ports | Standard services                    |
| 1024–49151  | User / Registered Ports   | Applications and registered services |
| 49152–65535 | Dynamic / Private Ports   | Often temporary client-side ports    |

### Common Port Numbers

|  Port | Service                      |
| ----: | ---------------------------- |
| 20/21 | FTP                          |
|    22 | SSH                          |
|    25 | SMTP                         |
|    53 | DNS                          |
|    80 | HTTP                         |
|   110 | POP3                         |
|   143 | IMAP                         |
|   443 | HTTPS                        |
|  3306 | MySQL                        |
|  5432 | PostgreSQL                   |
| 27017 | MongoDB                      |
|  3000 | Common development port      |
|  4000 | Common development port      |
|  5173 | Common Vite development port |
|  5500 | Common Live Server port      |

Ports such as 3000, 4000, 5173, and 5500 are development conventions, not exclusive assignments to those applications.

Port 0 has special meaning in some APIs. Asking the operating system to bind to port 0 generally requests an available ephemeral port.

---

## 8. Can Two Servers Use the Same Port?

Suppose the first Node.js server starts listening on port 4000:

```javascript
server.listen(4000);
```

Now another server tries to listen on the same local address and TCP port:

```javascript
anotherServer.listen(4000);
```

In a typical configuration, the second server fails with:

```text
Error: listen EADDRINUSE: address already in use
```

### What Does EADDRINUSE Mean?

`EADDRINUSE` means the requested address and port are already in use in a way that conflicts with the new socket binding.

For a typical development setup:

```text
Server 1 → localhost:4000
Server 2 → localhost:4000
```

Both cannot ordinarily listen on the same TCP address and port simultaneously.

Use different ports:

```text
Server 1 → localhost:3000
Server 2 → localhost:4000
Server 3 → localhost:5500
```

There are advanced exceptions involving different interfaces, address families, and socket-reuse options.

---

## 9. Practical Node.js Experiment: Running Multiple Servers

Create the following project structure:

```text
multiple-servers/
│
├── server-3000.js
├── server-4000.js
└── server-5500.js
```

### Server 1 — Port 3000

`server-3000.js`

```javascript
import { createServer } from "node:http";

const server = createServer((req, res) => {
  res.writeHead(200, {
    "Content-Type": "text/plain",
  });

  res.end("Hello from Node.js server on port 3000");
});

server.listen(3000, "127.0.0.1", () => {
  console.log("Server 1: http://localhost:3000");
});
```

### Server 2 — Port 4000

`server-4000.js`

```javascript
import { createServer } from "node:http";

const server = createServer((req, res) => {
  res.writeHead(200, {
    "Content-Type": "text/plain",
  });

  res.end("Hello from Node.js server on port 4000");
});

server.listen(4000, "127.0.0.1", () => {
  console.log("Server 2: http://localhost:4000");
});
```

### Server 3 — Port 5500

`server-5500.js`

```javascript
import { createServer } from "node:http";

const server = createServer((req, res) => {
  res.writeHead(200, {
    "Content-Type": "text/plain",
  });

  res.end("Hello from Node.js server on port 5500");
});

server.listen(5500, "127.0.0.1", () => {
  console.log("Server 3: http://localhost:5500");
});
```

Start each server in a separate VS Code terminal:

```bash
node server-3000.js
```

```bash
node server-4000.js
```

```bash
node server-5500.js
```

Open these URLs:

```text
http://localhost:3000
http://localhost:4000
http://localhost:5500
```

Expected responses:

```text
Hello from Node.js server on port 3000
Hello from Node.js server on port 4000
Hello from Node.js server on port 5500
```

All three servers run on the same laptop, but each port directs the browser to a different application.

---

## 10. Localhost vs. LAN IP Address

Your laptop's known IPv4 address is:

```text
192.168.31.64
```

Suppose a Node.js server listens on:

```javascript
server.listen(4000, "127.0.0.1");
```

You can access it from the laptop:

```text
http://localhost:4000
```

But another phone cannot use its own localhost to reach your laptop.

Why?

Because `localhost` always refers to the device making the request.

### Allow LAN Access

Change the server to:

```javascript
server.listen(4000, "0.0.0.0", () => {
  console.log("Server running on port 4000");
});
```

`0.0.0.0` tells the operating system to listen on all local IPv4 interfaces.

Now:

| Device  | URL                         |
| ------- | --------------------------- |
| Laptop  | `http://localhost:4000`     |
| Phone 1 | `http://192.168.31.64:4000` |
| Phone 2 | `http://192.168.31.64:4000` |

The other devices must be able to reach the laptop over the LAN. Windows Firewall must also permit the incoming TCP port on the appropriate network profile.

Important distinctions:

- `127.0.0.1`: IPv4 loopback only.
- `0.0.0.0`: All local IPv4 interfaces when binding.
- `192.168.31.64`: Your laptop's actual LAN IPv4 address.

Binding to `0.0.0.0` does not automatically make the server publicly accessible over the Internet.

---

## 11. Inspect Listening Ports on Windows

### Method 1 — PowerShell

Show listening TCP connections:

```powershell
Get-NetTCPConnection -State Listen
```

Filter development ports:

```powershell
Get-NetTCPConnection -State Listen |
Where-Object {
    $_.LocalPort -in 3000, 4000, 5500
}
```

Example output:

```text
LocalAddress    LocalPort    State
------------    ---------    -----
0.0.0.0         3000         Listen
0.0.0.0         4000         Listen
0.0.0.0         5500         Listen
```

Actual addresses depend on server configuration.

### Method 2 — netstat

Show listening TCP ports:

```powershell
netstat -ano | findstr LISTENING
```

Check a specific port:

```powershell
netstat -ano | findstr :4000
```

The last column contains the PID (Process ID).

Identify the application:

```powershell
tasklist /FI "PID eq 12345"
```

Replace `12345` with the actual PID.

### Method 3 — Test a TCP Port

```powershell
Test-NetConnection localhost -Port 4000
```

Look for:

```text
TcpTestSucceeded : True
```

This tests TCP connectivity from your laptop to the specified endpoint. It does not prove that another device can reach the server.

---

## 12. Client-Side Source Ports and Server Destination Ports

The client also uses a port.

Suppose your browser connects to:

```text
http://localhost:4000
```

The server listens on destination port 4000.

The browser normally uses a temporary source port for its TCP connection.

For example:

```text
Source:      127.0.0.1:52341
Destination: 127.0.0.1:4000
```

Here:

- `52341` is an illustrative temporary client-side port.
- `4000` is the server's listening port.

A TCP connection is identified by a four-part combination:

1. Source IP address.
2. Source port.
3. Destination IP address.
4. Destination port.

The transport protocol is also part of the connection's identity.

### Multiple Clients Connecting to One Server

Imagine two phones connecting to your laptop:

```text
Phone 1: 192.168.31.101:51001
                   |
                   v
Laptop:  192.168.31.64:4000
```

```text
Phone 2: 192.168.31.102:51002
                   |
                   v
Laptop:  192.168.31.64:4000
```

Both clients connect to the same server port, 4000.

The operating system and TCP stack maintain separate connection state for each client.

This is how one server can handle multiple simultaneous client connections.

---

## 13. Port Numbers and Router Port Forwarding

Multiple servers can be exposed through one public IP address using different router port-forwarding rules.

Example:

| Public endpoint  | Internal destination |
| ---------------- | -------------------- |
| `PUBLIC_IP:3000` | `192.168.31.64:3000` |
| `PUBLIC_IP:4000` | `192.168.31.64:4000` |
| `PUBLIC_IP:5500` | `192.168.31.64:5500` |

The router uses the incoming destination port to select the appropriate forwarding rule.

Port forwarding and server listening are separate operations:

1. The server must listen on its local port.
2. The router must have an appropriate forwarding rule.
3. The firewall must permit the connection.
4. The ISP network must support the inbound connection.

CGNAT can prevent straightforward inbound IPv4 port forwarding because the customer usually cannot configure the mobile operator's upstream NAT.

---

## 14. Important Concepts to Remember

| Concept          | Meaning                                                          |
| ---------------- | ---------------------------------------------------------------- |
| IP address       | Identifies the network destination                               |
| Port number      | Identifies a transport-layer endpoint                            |
| Socket           | Operating-system networking endpoint                             |
| `localhost`      | Refers to the current device                                     |
| `127.0.0.1`      | IPv4 loopback                                                    |
| `::1`            | IPv6 loopback                                                    |
| `0.0.0.0`        | All local IPv4 interfaces when binding                           |
| `::`             | All local IPv6 interfaces when binding                           |
| Listening port   | Port on which a server waits for connections                     |
| Source port      | Client-side port used for a connection                           |
| Destination port | Port the client is trying to reach                               |
| `EADDRINUSE`     | Requested address/port binding conflicts with an existing socket |

---

## 15. Knowledge Check

### 1. What is the primary purpose of a port number?

**Answer:** A port number identifies a transport-layer application endpoint. It helps the operating system deliver TCP or UDP traffic to the appropriate application.

### 2. You have three servers running on ports 3000, 4000, and 5500. What happens when you open `http://localhost`?

**Answer:** The browser normally connects to port 80 because that is the default HTTP port. It does not automatically search for servers running on other ports.

### 3. Why can't another phone use `localhost:4000` to access your laptop's server?

**Answer:** Because `localhost` refers to the device making the request. On the phone, localhost refers to the phone itself, not the laptop.

### 4. Which host should you generally use to make a Node.js IPv4 server listen on all local IPv4 interfaces?

**Answer:** `0.0.0.0`. It is the IPv4 unspecified bind address and tells the operating system to listen on all local IPv4 interfaces.

### 5. Can two different phones connect to the same server port 4000 simultaneously?

**Answer:** Yes. Each TCP connection has its own connection state, distinguished by its source and destination IP addresses and ports.

---

## 16. Key Takeaways

1. An IP address identifies the network destination, while a port number identifies the transport-layer service endpoint.
2. Multiple servers can run on one laptop by listening on different ports.
3. The browser does not automatically discover running servers.
4. Opening `http://localhost` normally targets port 80.
5. Opening `https://localhost` normally targets port 443.
6. Use `localhost:3000`, `localhost:4000`, or another explicit port to reach the corresponding server.
7. `127.0.0.1` is loopback; `0.0.0.0` is used to bind to all local IPv4 interfaces.
8. Another device must use the server's reachable LAN IP address, not its own localhost.
9. TCP and UDP have separate port spaces.
10. Multiple clients can connect to the same server port simultaneously.
11. `EADDRINUSE` usually means the requested listening address and port conflict with an existing socket.
12. Router port forwarding maps an external endpoint to an internal server endpoint; it is separate from the server's listening configuration.

---

## 17. Practical Exercises

1. Start three Node.js servers on ports 3000, 4000, and 5500.
2. Open each server using its corresponding localhost URL.
3. Open only `http://localhost` and observe what happens when no server listens on port 80.
4. Run `Get-NetTCPConnection -State Listen` and identify your server ports.
5. Run `netstat -ano` and identify the PIDs associated with your servers.
6. Try starting two servers on the same port and inspect the `EADDRINUSE` error.
7. Bind one server to `127.0.0.1` and test it from your laptop.
8. Bind another server to `0.0.0.0` and test it from a phone connected to the same LAN.
9. Connect two phones to the same server and observe that both can use the same destination port.

---

## Further Reading

- [IANA — Service Name and Transport Protocol Port Number Registry](https://www.iana.org/assignments/service-names-port-numbers/service-names-port-numbers.xhtml)
- [RFC 9293 — Transmission Control Protocol (TCP)](https://www.rfc-editor.org/rfc/rfc9293)
- [RFC 768 — User Datagram Protocol (UDP)](https://www.rfc-editor.org/rfc/rfc768)
- [Node.js Documentation — HTTP](https://nodejs.org/api/http.html)
- [Node.js Documentation — Net](https://nodejs.org/api/net.html)
- [Microsoft Learn — Get-NetTCPConnection](https://learn.microsoft.com/en-us/powershell/module/nettcpip/get-nettcpconnection)

---

**Next Lesson:** Lesson 26 — Follow the exact title in your networking curriculum.
