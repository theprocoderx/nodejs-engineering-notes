# Lesson 33 — TCP and UDP: The Backbone of the Internet

## Learning Objectives

By the end of this lesson, you should understand:

- What TCP and UDP are and why they are used.
- The differences between connection-oriented and connectionless communication.
- How TCP establishes, maintains, and terminates a connection.
- How TCP sequence numbers and acknowledgement numbers work.
- How UDP transmits datagrams without establishing a transport connection.
- Which application-layer protocols use TCP, UDP, or both.
- How port numbers identify application endpoints.
- How to create TCP and UDP servers and clients using Node.js.
- How to inspect TCP and UDP communication using Wireshark.
- How to identify TCP handshakes, acknowledgements, data transmission, and connection termination.
- How to compare real TCP and UDP packet captures.

---

## 1. What Are TCP and UDP?

**TCP (Transmission Control Protocol)** and **UDP (User Datagram Protocol)** are transport-layer protocols used for communication between applications running on different devices.

They operate at the Transport Layer of the TCP/IP model.

Their primary responsibility is to provide communication between application processes using port numbers.

For example:

- A browser communicates with a web server.
- An email client communicates with a mail server.
- A Node.js application communicates with another Node.js application.
- A DNS resolver communicates with a DNS server.

TCP and UDP provide different communication mechanisms.

### TCP

TCP is a connection-oriented transport protocol.

It provides:

- Reliable data delivery.
- Ordered delivery of bytes.
- Error detection using a checksum.
- Retransmission of lost data.
- Flow control.
- Congestion control.
- Connection establishment and termination.

TCP is commonly used when reliable, ordered data delivery is required.

Examples:

- HTTP/1.1
- HTTP/2
- HTTPS over TCP
- SSH
- FTP
- SMTP
- IMAP

### UDP

UDP is a connectionless transport protocol.

It provides:

- Datagram-based communication.
- Source and destination port numbers.
- Error detection using a checksum.
- Low protocol overhead.

UDP does not provide transport-level guarantees for:

- Delivery.
- Ordering.
- Retransmission.
- Flow control.
- Congestion control.

Applications that require these features can implement them at higher layers.

Examples:

- DNS
- DHCP
- TFTP
- NTP
- SNMP
- QUIC

---

## 2. Understanding TCP — Transmission Control Protocol

TCP is designed to provide reliable communication between two application endpoints.

Before application data is transmitted, TCP establishes a connection between the client and server.

This process is called the **TCP three-way handshake**.

### 2.1 TCP Three-Way Handshake

TCP uses three packets to establish a connection.

#### Step 1 — SYN

The client sends a SYN packet to the server.

SYN means Synchronize.

It indicates that the client wants to establish a TCP connection and synchronizes the initial sequence number.

```text
Laptop (Client)                  Mobile (Server)

192.168.31.64                    192.168.31.38
     |                                |
     | -------- SYN ----------------> |
     |                                |
```

#### Step 2 — SYN-ACK

The server responds with a SYN-ACK packet.

This packet:

- Acknowledges the client's SYN.
- Sends the server's own SYN.
- Provides the server's initial sequence number.

```text
Laptop (Client)                  Mobile (Server)

     |                                |
     | <------- SYN-ACK ------------- |
     |                                |
```

#### Step 3 — ACK

The client sends an ACK packet to acknowledge the server's SYN.

```text
Laptop (Client)                  Mobile (Server)

     |                                |
     | -------- ACK ----------------> |
     |                                |
```

The TCP connection is now established.

### Complete Three-Way Handshake

```text
Laptop (Client)                  Mobile (Server)

       SYN ------------------------>

           <---------------- SYN-ACK

       ACK ------------------------>

           TCP Connection Established
```

**Important:** The TCP handshake establishes the transport connection. It is not itself the HTTP request or application data exchange.

### 2.2 TCP Data Transmission

After establishing a connection, the client and server can exchange application data.

TCP treats application data as a continuous byte stream.

For example:

```text
Client                              Server
  |                                    |
  | -------- Application Data -------> |
  |                                    |
  | <----------- ACK ----------------- |
  |                                    |
  | <-------- Response Data ---------- |
  |                                    |
  | ----------- ACK -----------------> |
  |                                    |
```

TCP uses sequence numbers to identify byte positions and acknowledgement numbers to indicate the next byte expected.

### 2.3 TCP Sequence Numbers

TCP uses sequence numbers to track the position of bytes in the data stream.

Consider this example:

```text
Client sends 22 bytes.

Initial sequence number: 1
Payload length:          22 bytes

Next expected byte:      23
```

The receiver acknowledges the next byte it expects.

Therefore:

```text
Sequence Number = 1
Payload Length  = 22

Acknowledgement Number = 1 + 22

Acknowledgement Number = 23
```

The receiver sends:

```text
ACK = 23
```

This means the receiver has acknowledged bytes up to sequence number 22 and expects byte 23 next.

**Note:** SYN and FIN each consume one sequence number, even though they do not carry application payload.

### 2.4 TCP Acknowledgements

TCP uses acknowledgements to confirm the receipt of data.

For example:

```text
Sender                          Receiver

  |                                |
  | ---- 22 bytes of data -------> |
  |                                |
  | <--------- ACK 23 ------------ |
  |                                |
```

The acknowledgement number represents the next byte expected by the receiver.

If data is not acknowledged within the required period, TCP can retransmit it.

### 2.5 TCP Retransmission

TCP can retransmit data when it determines that a segment has been lost.

For example:

```text
Client                          Server

  |                                |
  | -------- Segment 1 ----------> |
  |                                |
  | -------- Segment 2 ----------> |  Lost
  |                                |
  | -------- Segment 3 ----------> |
  |                                |
  | <------- ACK / duplicate ACK --|
  |                                |
  | -------- Segment 2 ----------> |  Retransmission
  |                                |
```

The exact recovery behaviour depends on TCP's acknowledgement and loss-detection mechanisms.

Wireshark can help identify retransmissions using:

```wireshark
tcp.analysis.retransmission
```

### 2.6 TCP Flow Control

TCP uses a receive window to prevent a fast sender from overwhelming a slower receiver.

The receiver advertises how much additional data it can accept.

This is called the **TCP receive window**.

Flow control protects the receiving endpoint.

### 2.7 TCP Congestion Control

TCP also manages the amount of data transmitted into the network.

Congestion control helps prevent excessive network congestion.

Flow control and congestion control solve different problems:

| Mechanism          | Purpose                                |
| ------------------ | -------------------------------------- |
| Flow control       | Prevents overwhelming the receiver     |
| Congestion control | Helps prevent overwhelming the network |

### 2.8 TCP Connection Termination

TCP normally uses a four-segment exchange to terminate a connection gracefully.

The two directions of a TCP connection can be closed independently.

```text
Client                              Server

  |                                    |
  | -------- FIN, ACK ---------------> |
  |                                    |
  | <------- ACK --------------------- |
  |                                    |
  | <------- FIN, ACK ---------------- |
  |                                    |
  | -------- ACK --------------------> |
  |                                    |
  |          Connection Closed         |
```

FIN means Finish.

It indicates that the sender has finished sending data in that direction.

The exact packet sequence can vary because an acknowledgement and FIN may be combined in one segment.

### 2.9 TCP Important Flags

| Flag | Meaning                                                     |
| ---- | ----------------------------------------------------------- |
| SYN  | Synchronize sequence numbers and initiate a connection      |
| ACK  | Acknowledge received data or control information            |
| FIN  | Initiate orderly connection termination                     |
| RST  | Reset or abort a connection                                 |
| PSH  | Request prompt delivery of received data to the application |
| URG  | Indicates urgent data using the urgent pointer              |

**Important:** PSH does not represent a separate application request. TCP is a byte-stream protocol, not a message-oriented protocol.

---

## 3. Understanding UDP — User Datagram Protocol

UDP is a connectionless transport protocol.

Unlike TCP, UDP does not establish a connection before sending application data.

An application can send a UDP datagram directly to a destination IP address and port.

### 3.1 How UDP Communication Works

Consider a UDP client and server.

```text
Laptop (Client)                  Mobile (Server)

192.168.31.64                    192.168.31.38
     |                                |
     | -------- UDP Request --------> |
     |                                |
     | <------- UDP Response -------- |
     |                                |
```

The server can send a response, but the response is generated by the application.

UDP itself does not automatically acknowledge the request.

### 3.2 UDP Characteristics

UDP provides:

1. Connectionless communication.
2. Datagram-based data transmission.
3. Source and destination port numbers.
4. A length field.
5. A checksum for error detection.

UDP does not provide:

1. A three-way handshake.
2. Automatic acknowledgement.
3. Automatic retransmission.
4. Guaranteed delivery.
5. Guaranteed ordering.
6. Transport-level flow control.
7. Transport-level congestion control.

### 3.3 UDP Datagram

UDP sends independent datagrams.

Each UDP datagram contains:

- Source port.
- Destination port.
- Length.
- Checksum.
- Application data.

Unlike TCP, UDP preserves datagram boundaries.

For example, if an application sends three UDP datagrams, the receiving application receives them as separate datagrams, assuming they arrive.

### 3.4 UDP Checksum

UDP uses a checksum to detect corruption in the transmitted datagram.

The checksum covers the UDP header and data, along with an IP pseudo-header.

IPv4 permits a zero UDP checksum to indicate that checksum calculation was not used. IPv6 generally requires a UDP checksum, with limited exceptions.

### 3.5 UDP Use Cases

UDP is useful when applications prefer low overhead or need to manage their own communication behaviour.

Examples:

- DNS queries.
- DHCP.
- NTP.
- Voice and video communication.
- Real-time applications.
- QUIC.

However, UDP is not automatically faster in every situation. Actual performance depends on application design, network conditions, congestion, and protocol behaviour.

---

## 4. TCP vs UDP — Complete Comparison

| Feature                | TCP                           | UDP                                  |
| ---------------------- | ----------------------------- | ------------------------------------ |
| Full form              | Transmission Control Protocol | User Datagram Protocol               |
| Communication          | Connection-oriented           | Connectionless                       |
| Handshake              | Three-way handshake           | No transport handshake               |
| Data format            | Byte stream                   | Datagrams                            |
| Reliability            | Reliable transport            | No delivery guarantee                |
| Ordering               | Ordered byte stream           | No ordering guarantee                |
| Acknowledgement        | Built-in                      | Not built-in                         |
| Retransmission         | Built-in                      | Not built-in                         |
| Flow control           | Yes                           | No                                   |
| Congestion control     | Yes                           | No                                   |
| Header size            | Minimum 20 bytes              | 8 bytes                              |
| Connection termination | Uses FIN/RST mechanisms       | No transport connection to terminate |
| Typical use            | Reliable data transfer        | Datagram-based communication         |

### When Should We Use TCP?

Use TCP when the application requires reliable, ordered delivery.

Examples:

- Loading web pages over HTTP/1.1 or HTTP/2.
- Transferring files.
- Sending email.
- Secure remote access using SSH.
- Database connections using TCP.

### When Should We Use UDP?

Use UDP when the application needs datagram communication and can tolerate loss or implement its own reliability mechanisms.

Examples:

- DNS queries.
- DHCP communication.
- Real-time media using RTP.
- NTP.
- QUIC.

**Important:** UDP is not inherently unreliable at the application level. Applications can build acknowledgement, retransmission, sequencing, and congestion-control mechanisms on top of UDP. QUIC is a major example.

---

## 5. Which Application Protocols Use TCP?

Many application-layer protocols use TCP because they need reliable and ordered transport.

| Application Protocol          |  Common Port | Transport | Purpose                            |
| ----------------------------- | -----------: | --------- | ---------------------------------- |
| HTTP/1.1                      |           80 | TCP       | Web communication                  |
| HTTP/2                        |          443 | TCP       | Multiplexed web communication      |
| HTTPS over HTTP/1.1 or HTTP/2 |          443 | TCP       | Encrypted web communication        |
| SSH                           |           22 | TCP       | Secure remote access               |
| FTP Control                   |           21 | TCP       | File transfer control              |
| SMTP                          | 25, 587, 465 | TCP       | Sending email                      |
| POP3                          |     110, 995 | TCP       | Retrieving email                   |
| IMAP                          |     143, 993 | TCP       | Accessing email                    |
| SMB                           |          445 | TCP       | File and printer sharing           |
| LDAP                          |          389 | TCP       | Directory services                 |
| LDAPS                         |          636 | TCP       | Secure directory services          |
| MySQL                         |         3306 | TCP       | Database communication             |
| PostgreSQL                    |         5432 | TCP       | Database communication             |
| Redis                         |         6379 | TCP       | In-memory data store communication |
| MQTT                          |   1883, 8883 | TCP       | Messaging protocol                 |

**Note:** Port numbers are common defaults, not proof that a particular service is running. Applications can use different ports and configurations.

---

## 6. Which Application Protocols Use UDP?

UDP is used by many protocols that benefit from datagram-based communication.

| Application Protocol |  Common Port | Transport | Purpose                          |
| -------------------- | -----------: | --------- | -------------------------------- |
| DNS                  |           53 | UDP       | Domain name resolution           |
| DHCP Server          |           67 | UDP       | Dynamic IP configuration         |
| DHCP Client          |           68 | UDP       | Dynamic IP configuration         |
| TFTP                 |           69 | UDP       | Simple file transfer             |
| NTP                  |          123 | UDP       | Time synchronization             |
| SNMP                 |          161 | UDP       | Network management queries       |
| SNMP Trap            |          162 | UDP       | Network management notifications |
| RIP                  |          520 | UDP       | Routing information exchange     |
| Syslog               |          514 | UDP       | Logging                          |
| RTP                  |      Dynamic | UDP       | Real-time media transport        |
| RTCP                 |      Dynamic | UDP       | RTP monitoring and control       |
| QUIC                 | Commonly 443 | UDP       | Modern secure transport protocol |

Some of these protocols can also use TCP or other transports depending on their versions and configuration.

---

## 7. Application Protocols That Can Use Both TCP and UDP

Some application protocols support both TCP and UDP.

The selected transport depends on the protocol specification, application, and configuration.

| Protocol | TCP Usage                                              | UDP Usage                              |
| -------- | ------------------------------------------------------ | -------------------------------------- |
| DNS      | Zone transfers, larger responses, and other operations | Common DNS queries                     |
| SIP      | Signalling                                             | Signalling                             |
| RTSP     | Control communication                                  | Control communication                  |
| Syslog   | Reliable logging transport                             | Traditional datagram logging           |
| NFS      | Depends on version and configuration                   | Depends on version and configuration   |
| RDP      | TCP transport                                          | UDP transport for performance features |

### Important DNS Example

DNS commonly uses UDP port 53 for ordinary queries.

However, DNS also uses TCP port 53 for cases such as:

- Zone transfers.
- Responses requiring TCP fallback.
- Other operations where TCP is required or selected.

Therefore, it is incorrect to say that DNS uses only UDP.

### Important HTTP Example

HTTP versions use different transport mechanisms:

| HTTP Version | Transport     |
| ------------ | ------------- |
| HTTP/1.1     | TCP           |
| HTTP/2       | TCP           |
| HTTP/3       | QUIC over UDP |

HTTP/3 uses QUIC, which operates over UDP but implements important transport capabilities such as:

- Reliable delivery.
- Stream multiplexing.
- Congestion control.
- Encryption integrated with TLS 1.3.
- Connection migration.

This demonstrates why UDP does not always mean unreliable application communication.

---

## 8. Understanding Port Numbers

A port number identifies an application endpoint on a device.

IP addresses identify network interfaces or hosts, while port numbers help identify the application process or service endpoint.

For example:

```text
192.168.31.38:4000
```

Here:

- `192.168.31.38` is the destination IP address.
- `4000` is the destination port.

TCP and UDP maintain separate port spaces.

Therefore, TCP port 4000 and UDP port 4000 are different transport endpoints.

### 8.1 Port Number Ranges

Port numbers range from 0 to 65535.

| Range       | Category                  | Description                              |
| ----------- | ------------------------- | ---------------------------------------- |
| 0–1023      | System / Well-Known Ports | Common standard services                 |
| 1024–49151  | User / Registered Ports   | Registered application services          |
| 49152–65535 | Dynamic / Private Ports   | Commonly used for ephemeral client ports |

### 8.2 What Is an Ephemeral Port?

An ephemeral port is a temporary source port generally selected by the operating system when a client initiates communication.

For example:

```text
Laptop Client                   Mobile Server

192.168.31.64:49692  -------->  192.168.31.38:4000
```

The client uses `49692` as its source port, while the server listens on port `4000`.

When the server responds, the port directions are reversed:

```text
Mobile Server                   Laptop Client

192.168.31.38:4000  -------->  192.168.31.64:49692
```

The exact ephemeral port range depends on the operating system and its configuration.

### 8.3 Why Do TCP and UDP Have Separate Ports?

TCP and UDP are separate transport protocols.

A device can use the same numerical port for both protocols.

For example:

```text
TCP Port 4000
UDP Port 4000
```

These are separate transport endpoints.

A TCP server listening on port 4000 does not automatically receive UDP datagrams sent to UDP port 4000.

---

## 9. TCP Header and UDP Header

TCP and UDP use different transport headers.

### 9.1 TCP Header

The minimum TCP header size is 20 bytes.

It can be larger when TCP options are present.

Important fields:

| Field                  | Purpose                                            |
| ---------------------- | -------------------------------------------------- |
| Source Port            | Identifies the sending application endpoint        |
| Destination Port       | Identifies the receiving application endpoint      |
| Sequence Number        | Identifies the position of data in the byte stream |
| Acknowledgement Number | Identifies the next byte expected                  |
| Data Offset            | Indicates the TCP header length                    |
| Flags                  | Controls connection and data behaviour             |
| Window Size            | Advertises receive-window information              |
| Checksum               | Detects corruption                                 |
| Urgent Pointer         | Used with the URG flag                             |
| Options                | Additional TCP capabilities and parameters         |

### 9.2 UDP Header

The UDP header is 8 bytes.

| Field            |    Size | Purpose                        |
| ---------------- | ------: | ------------------------------ |
| Source Port      | 2 bytes | Identifies sender endpoint     |
| Destination Port | 2 bytes | Identifies receiver endpoint   |
| Length           | 2 bytes | Length of UDP header plus data |
| Checksum         | 2 bytes | Error detection                |

### Header Size Comparison

```text
TCP Header
Minimum: 20 bytes

UDP Header
Fixed:    8 bytes
```

UDP has a smaller header and fewer built-in transport mechanisms.

---

## 10. Practical — Create a TCP Server and Client Using Node.js

Node.js provides the `node:net` module for TCP communication.

We can create a TCP server and a TCP client using this module.

### Project Structure

```text
tcp-udp-practical/
│
├── tcp-server.js
├── tcp-client.js
│
├── udp-server.js
├── udp-client.js
│
└── http-server.js
```

### 10.1 Create a TCP Server

Create `tcp-server.js`:

```javascript
import net from "node:net";

const HOST = "0.0.0.0";
const PORT = 4000;

const server = net.createServer((socket) => {
  console.log("Client connected:", socket.remoteAddress);

  socket.on("data", (data) => {
    console.log("Received:", data.toString());

    socket.write("Hello from TCP server!");
  });

  socket.on("end", () => {
    console.log("Client finished sending data.");
  });

  socket.on("error", (error) => {
    console.error("Socket error:", error.message);
  });
});

server.listen(PORT, HOST, () => {
  console.log(`TCP server listening on ${HOST}:${PORT}`);
});

server.on("error", (error) => {
  console.error("Server error:", error.message);
});
```

### 10.2 Create a TCP Client

Create `tcp-client.js`:

```javascript
import net from "node:net";

const HOST = "127.0.0.1";
const PORT = 4000;

const client = net.createConnection({ host: HOST, port: PORT }, () => {
  console.log("Connected to TCP server.");

  client.write("Hello from TCP client!");
});

client.on("data", (data) => {
  console.log("Server response:", data.toString());

  client.end();
});

client.on("end", () => {
  console.log("Disconnected from server.");
});

client.on("error", (error) => {
  console.error("Client error:", error.message);
});
```

**Important:** In the code above, `127.0.0.1` is appropriate when both programs run on the same device.

When the TCP server runs on the mobile phone and the client runs on the laptop, replace `127.0.0.1` with the mobile phone's LAN IP address:

```javascript
const HOST = "192.168.31.38";
```

### 10.3 Run the TCP Server

On the server device:

```bash
node tcp-server.js
```

Expected output:

```text
TCP server listening on 0.0.0.0:4000
```

### 10.4 Run the TCP Client

On the client device:

```bash
node tcp-client.js
```

Expected client output:

```text
Connected to TCP server.
Server response: Hello from TCP server!
Disconnected from server.
```

Expected server output:

```text
Client connected: ...
Received: Hello from TCP client!
Client finished sending data.
```

### TCP Practical Notes

- The server listens on TCP port 4000.
- The client initiates a TCP connection.
- TCP establishes the connection using the three-way handshake.
- The client sends application data.
- The server sends a response.
- The client closes its sending side using `client.end()`.
- The connection is terminated using TCP's orderly closing mechanism.

**Production consideration:** TCP is a byte stream. One `socket.write()` call does not guarantee that the receiving side gets exactly one matching `data` event. Production TCP applications need an explicit message-framing strategy, such as length-prefixed messages or delimiters.

---

## 11. Practical — Create a UDP Server and Client Using Node.js

Node.js provides the `node:dgram` module for UDP communication.

Unlike TCP, UDP does not require a connection to be established before sending a message.

### 11.1 Create a UDP Server

Create `udp-server.js`:

```javascript
import dgram from "node:dgram";

const HOST = "0.0.0.0";
const PORT = 5000;

const server = dgram.createSocket("udp4");

server.on("message", (message, remoteInfo) => {
  console.log("Received:", message.toString());

  console.log("Client address:", remoteInfo.address);
  console.log("Client port:", remoteInfo.port);

  const response = Buffer.from("Hello from UDP server!");

  server.send(response, remoteInfo.port, remoteInfo.address, (error) => {
    if (error) {
      console.error("Response error:", error.message);
      return;
    }

    console.log("Response sent.");
  });
});

server.on("error", (error) => {
  console.error("UDP server error:", error.message);
  server.close();
});

server.bind(PORT, HOST, () => {
  console.log(`UDP server listening on ${HOST}:${PORT}`);
});
```

### 11.2 Create a UDP Client

Create `udp-client.js`:

```javascript
import dgram from "node:dgram";

const HOST = "127.0.0.1";
const PORT = 5000;

const client = dgram.createSocket("udp4");

const message = Buffer.from("Hello from UDP client!");

client.on("message", (response) => {
  console.log("Server response:", response.toString());

  client.close();
});

client.on("error", (error) => {
  console.error("UDP client error:", error.message);
  client.close();
});

client.send(message, PORT, HOST, (error) => {
  if (error) {
    console.error("Send error:", error.message);
    client.close();
    return;
  }

  console.log("UDP message sent.");
});
```

When the server is on the mobile phone and the client is on the laptop, configure the client with:

```javascript
const HOST = "192.168.31.38";
```

### 11.3 Run the UDP Server

```bash
node udp-server.js
```

Expected output:

```text
UDP server listening on 0.0.0.0:5000
```

### 11.4 Run the UDP Client

```bash
node udp-client.js
```

Expected client output:

```text
UDP message sent.
Server response: Hello from UDP server!
```

Expected server output:

```text
Received: Hello from UDP client!
Client address: ...
Client port: ...
Response sent.
```

### UDP Practical Notes

- The server listens on UDP port 5000.
- The client sends a datagram to the server.
- The server receives the datagram through its `message` event.
- The server explicitly creates and sends a response datagram.
- The client receives the response through its `message` event.
- UDP itself does not establish or terminate a transport connection.

**Important:** The server response in this example is application-generated. It is not an automatic UDP acknowledgement.

---

## 12. Practical — Create an HTTP Server Using Node.js

Node.js also provides the `node:http` module for creating HTTP servers.

HTTP/1.1 and HTTP/2 use TCP in their standard transport configurations.

Create `http-server.js`:

```javascript
import http from "node:http";

const HOST = "0.0.0.0";
const PORT = 4000;

const server = http.createServer((req, res) => {
  res.writeHead(200, {
    "Content-Type": "application/json",
  });

  res.end(
    JSON.stringify({
      message: "Hello from Node.js HTTP server!",
    }),
  );
});

server.listen(PORT, HOST, () => {
  console.log(`HTTP server listening on ${HOST}:${PORT}`);
});
```

Run:

```bash
node http-server.js
```

Access the server from another device:

```text
http://192.168.31.38:4000
```

The HTTP application uses TCP for this example.

This is why allowing UDP port 4000 does not automatically allow access to this HTTP server.

---

## 13. Practical — Inspect TCP and UDP Using PowerShell

Windows provides several commands for inspecting network endpoints.

### 13.1 Inspect TCP Connections

```powershell
Get-NetTCPConnection
```

To inspect TCP connections using port 4000:

```powershell
Get-NetTCPConnection -LocalPort 4000
```

To inspect listening TCP endpoints:

```powershell
Get-NetTCPConnection -LocalPort 4000 -State Listen
```

### 13.2 Inspect UDP Endpoints

```powershell
Get-NetUDPEndpoint
```

To inspect UDP port 5000:

```powershell
Get-NetUDPEndpoint -LocalPort 5000
```

**Important:** UDP is connectionless. `Get-NetUDPEndpoint` displays local UDP endpoints, not established UDP connections.

### 13.3 Use netstat

Inspect TCP port 4000:

```powershell
netstat -ano | findstr :4000
```

Inspect UDP port 5000:

```powershell
netstat -ano -p udp | findstr :5000
```

### 13.4 Identify the Process

After obtaining a PID:

```powershell
Get-Process -Id <PID>
```

Replace `<PID>` with the actual process ID.

---

## 14. Practical — Inspect TCP and UDP Using Wireshark

Wireshark is a network protocol analyzer used to capture and inspect network traffic.

It helps us understand what happens at the packet level when applications communicate.

In this experiment, we used two devices connected to the same local network.

### 14.1 Our Network Configuration

| Device           | IPv4 Address    |
| ---------------- | --------------- |
| Mobile phone     | `192.168.31.38` |
| Laptop           | `192.168.31.64` |
| Router / Gateway | `192.168.31.1`  |

We performed two separate experiments.

**Experiment A — TCP**

- Mobile phone: TCP server (`tcp-server.js`).
- Laptop: TCP client (`tcp-client.js`).
- Server port: TCP `4000`.
- Laptop client ephemeral port observed: `49692`.

**Experiment B — UDP**

- Mobile phone: UDP server (`udp-server.js`).
- Laptop: UDP client (`udp-client.js`).
- Server port: UDP `5000`.
- Laptop client ephemeral port observed: `61350`.

### 14.2 Select the Correct Network Interface

Open Wireshark and select the active Wi-Fi network interface on the laptop.

Start packet capture before running the Node.js client.

This allows Wireshark to observe the communication between the laptop and mobile phone.

### 14.3 Wireshark Display Filters

Display filters help isolate the traffic we want to inspect.

#### Display all TCP traffic

```wireshark
tcp
```

#### Display all UDP traffic

```wireshark
udp
```

#### Display TCP traffic on port 4000

```wireshark
tcp.port == 4000
```

#### Display UDP traffic on port 5000

```wireshark
udp.port == 5000
```

#### Display TCP traffic between the laptop and mobile phone

```wireshark
tcp &&
ip.addr == 192.168.31.38 &&
ip.addr == 192.168.31.64
```

#### Display UDP traffic between the laptop and mobile phone

```wireshark
udp &&
ip.addr == 192.168.31.38 &&
ip.addr == 192.168.31.64
```

#### Display TCP SYN packets

```wireshark
tcp.flags.syn == 1
```

#### Display TCP FIN packets

```wireshark
tcp.flags.fin == 1
```

#### Display TCP reset packets

```wireshark
tcp.flags.reset == 1
```

#### Display TCP retransmissions

```wireshark
tcp.analysis.retransmission
```

**Important:** Wireshark display filters must be applied by pressing Enter or clicking the Apply button. A green filter bar indicates valid filter syntax; it does not prove that the displayed packets match the filter currently being edited.

---

## 15. Actual Wireshark Experiment — TCP Communication

In this experiment, the mobile phone acted as the TCP server and the laptop acted as the TCP client.

### 15.1 Experiment Configuration

| Property              | Value           |
| --------------------- | --------------- |
| Server device         | Mobile phone    |
| Client device         | Laptop          |
| Server IP             | `192.168.31.38` |
| Client IP             | `192.168.31.64` |
| Server TCP port       | `4000`          |
| Client ephemeral port | `49692`         |
| Protocol              | TCP             |

The communication endpoints were:

```text
Laptop Client                         Mobile Server

192.168.31.64:49692  ------------->   192.168.31.38:4000
```

### 15.2 Observed TCP Packets

Wireshark captured the TCP connection lifecycle.

The observed communication can be divided into three phases:

1. Connection establishment.
2. Application data transmission.
3. Connection termination.

#### Phase 1 — TCP Three-Way Handshake

| Packet | Direction       | TCP Flags | Meaning                                          |
| ------ | --------------- | --------- | ------------------------------------------------ |
| 337    | Laptop → Mobile | SYN       | Client initiates connection                      |
| 338    | Mobile → Laptop | SYN, ACK  | Server acknowledges client SYN and sends its SYN |
| 339    | Laptop → Mobile | ACK       | Client acknowledges server SYN                   |

The handshake:

```text
Laptop Client                         Mobile Server

192.168.31.64:49692                  192.168.31.38:4000

       SYN --------------------------->

           <---------------- SYN, ACK

       ACK --------------------------->

           Connection Established
```

**Observation:** TCP requires a three-way handshake before normal application data transmission.

#### Phase 2 — TCP Application Data Transmission

After the handshake, the client and server exchanged application data.

| Packet | Direction       | Flags    | Sequence | Acknowledgement |  Payload |
| ------ | --------------- | -------- | -------: | --------------: | -------: |
| 340    | Laptop → Mobile | PSH, ACK |        1 |               1 | 22 bytes |
| 341    | Mobile → Laptop | ACK      |        1 |              23 |  0 bytes |
| 342    | Mobile → Laptop | PSH, ACK |        1 |              23 | 31 bytes |
| 343    | Laptop → Mobile | ACK      |       23 |              32 |  0 bytes |

The client transmitted 22 bytes of application data.

The server acknowledged the received bytes:

```text
Initial Sequence Number: 1
Payload Length:          22

Next Expected Byte:      1 + 22 = 23

Acknowledgement Number:  23
```

The server then transmitted 31 bytes of response data.

The client acknowledged the server's response:

```text
Initial Sequence Number: 1
Payload Length:          31

Next Expected Byte:      1 + 31 = 32

Acknowledgement Number:  32
```

**Observation:** TCP acknowledgement numbers represent the next byte expected, not simply the number of packets received.

#### Phase 3 — TCP Connection Termination

The client and server then closed the TCP connection.

| Packet | Direction       | Flags    | Meaning                                                    |
| ------ | --------------- | -------- | ---------------------------------------------------------- |
| 344    | Laptop → Mobile | FIN, ACK | Client initiates closing                                   |
| 345    | Mobile → Laptop | FIN, ACK | Server acknowledges the client's FIN and sends its own FIN |
| 346    | Laptop → Mobile | ACK      | Client acknowledges the server's FIN                       |

The connection termination:

```text
Laptop Client                         Mobile Server

       FIN, ACK ---------------------->

           <---------------- FIN, ACK

       ACK --------------------------->

           Connection Closed
```

FIN consumes one sequence number even though the packet carries no application payload.

### 15.3 TCP Packet Count Observation

The experiment produced the following packet pattern:

| Phase                                 | Packets Observed |
| ------------------------------------- | ---------------: |
| Three-way handshake                   |                3 |
| Application data and acknowledgements |                4 |
| Connection termination                |                3 |
| **Total**                             |           **10** |

This is the packet sequence observed in this particular experiment.

The exact packet count can vary in other TCP communications because of segmentation, delayed acknowledgements, connection reuse, retransmissions, and other TCP behaviours.

### 15.4 Important TCP Observations

1. TCP established the connection using SYN, SYN-ACK, and ACK.
2. The client used ephemeral port `49692`.
3. The server used listening port `4000`.
4. The client transmitted 22 bytes of application data.
5. The server acknowledged the data using acknowledgement number `23`.
6. The server transmitted 31 bytes of application data.
7. The client acknowledged the response using acknowledgement number `32`.
8. TCP used FIN and ACK flags to terminate the connection.
9. TCP sequence numbers track bytes rather than application messages.
10. TCP acknowledgement numbers identify the next expected byte.

---

## 16. Actual Wireshark Experiment — UDP Communication

In this experiment, we reversed the device roles.

The mobile phone acted as the UDP server and the laptop acted as the UDP client.

### 16.1 Experiment Configuration

| Property              | Value           |
| --------------------- | --------------- |
| Server device         | Mobile phone    |
| Client device         | Laptop          |
| Server IP             | `192.168.31.38` |
| Client IP             | `192.168.31.64` |
| Server UDP port       | `5000`          |
| Client ephemeral port | `61350`         |
| Protocol              | UDP             |

The communication endpoints were:

```text
Laptop Client                         Mobile Server

192.168.31.64:61350  ------------->   192.168.31.38:5000
```

### 16.2 Observed UDP Packets

Wireshark displayed two UDP datagrams.

| Packet | Direction       | Source Port | Destination Port | UDP Payload | Frame Length |
| ------ | --------------- | ----------: | ---------------: | ----------: | -----------: |
| 763    | Laptop → Mobile |       61350 |             5000 |    22 bytes |     64 bytes |
| 764    | Mobile → Laptop |        5000 |            61350 |    31 bytes |     73 bytes |

#### Packet 763 — UDP Request

```text
Source IP:       192.168.31.64
Destination IP:  192.168.31.38

Source Port:      61350
Destination Port: 5000

Protocol: UDP
UDP Payload: 22 bytes
Frame Length: 64 bytes
```

The laptop sent a UDP datagram to the mobile server.

#### Packet 764 — UDP Response

```text
Source IP:       192.168.31.38
Destination IP:  192.168.31.64

Source Port:      5000
Destination Port: 61350

Protocol: UDP
UDP Payload: 31 bytes
Frame Length: 73 bytes
```

The mobile server sent a response datagram to the laptop's ephemeral port.

The second packet appeared approximately 64 milliseconds after the first packet in this capture.

### 16.3 UDP Communication Flow

```text
Laptop UDP Client                   Mobile UDP Server

192.168.31.64:61350                192.168.31.38:5000

       UDP Request -------------------->

           <---------------- UDP Response
```

### 16.4 Why Were Only Two UDP Packets Observed?

The UDP application example performed two datagram transmissions:

1. The client sent one UDP request.
2. The server explicitly sent one UDP response.

UDP does not require:

- A three-way handshake.
- Transport-level acknowledgement packets.
- A transport-level connection termination exchange.

Therefore, the observed application communication consisted of two UDP datagrams.

**Important:** The server's response is not an automatic UDP acknowledgement. It is a separate datagram generated by the Node.js server application.

### 16.5 Important UDP Observations

1. The laptop used ephemeral port `61350`.
2. The mobile server listened on UDP port `5000`.
3. The client sent a 22-byte UDP payload.
4. The server sent a 31-byte UDP payload.
5. The source and destination ports reversed in the response.
6. No TCP-style handshake was required.
7. UDP did not automatically acknowledge the request.
8. UDP did not require a transport-level connection termination exchange.

---

## 17. Comparing Our Actual TCP and UDP Experiments

Both experiments used the same two devices, but the transport protocol and application behaviour were different.

### 17.1 Experiment Comparison

| Observation               | TCP Experiment      | UDP Experiment           |
| ------------------------- | ------------------- | ------------------------ |
| Server device             | Mobile              | Mobile                   |
| Client device             | Laptop              | Laptop                   |
| Server port               | 4000                | 5000                     |
| Client ephemeral port     | 49692               | 61350                    |
| Handshake                 | Three-way handshake | No handshake             |
| Client payload            | 22 bytes            | 22 bytes                 |
| Server response payload   | 31 bytes            | 31 bytes                 |
| Transport acknowledgement | Yes                 | No                       |
| Connection termination    | FIN/ACK exchange    | No transport termination |
| Observed packet count     | 10                  | 2                        |

### 17.2 Communication Comparison

**TCP:**

```text
1. SYN
2. SYN-ACK
3. ACK

4. Client Data (22 bytes)
5. Server ACK

6. Server Data (31 bytes)
7. Client ACK

8. Client FIN, ACK
9. Server FIN, ACK
10. Client ACK
```

**UDP:**

```text
1. Client Datagram (22 bytes)

2. Server Datagram (31 bytes)
```

### 17.3 What Did We Learn?

The experiments demonstrated the fundamental differences between TCP and UDP.

**TCP:**

- Establishes a connection before normal data exchange.
- Tracks byte positions using sequence numbers.
- Acknowledges received data.
- Provides retransmission and ordered delivery mechanisms.
- Uses connection termination mechanisms.

**UDP:**

- Sends independent datagrams.
- Does not establish a transport connection.
- Does not automatically acknowledge received datagrams.
- Does not automatically retransmit lost datagrams.
- Does not require a transport-level connection termination exchange.

**Important:** The observed packet counts belong to these specific Node.js experiments. They are not fixed packet counts for every TCP or UDP application.

---

## 18. Understanding TCP and UDP in Wireshark

When inspecting packets, distinguish between transport-layer packets and application-level requests.

A TCP packet is not necessarily one complete application request.

TCP provides a byte stream. One application message may be divided across multiple TCP segments, and multiple application writes may be combined from the receiver's perspective.

UDP preserves datagram boundaries, but a UDP datagram is not automatically an application request. The application protocol defines what the payload represents.

### 18.1 TCP Fields to Inspect

When expanding a TCP packet in Wireshark, inspect:

- Source Port.
- Destination Port.
- Sequence Number.
- Acknowledgement Number.
- Header Length.
- Flags.
- Window Size.
- Checksum.
- TCP Payload Length.

### 18.2 UDP Fields to Inspect

When expanding a UDP packet, inspect:

- Source Port.
- Destination Port.
- Length.
- Checksum.
- UDP Payload.

### 18.3 Useful Wireshark Filters

| Purpose              | Display Filter                |
| -------------------- | ----------------------------- |
| All TCP packets      | `tcp`                         |
| All UDP packets      | `udp`                         |
| TCP server port 4000 | `tcp.port == 4000`            |
| UDP server port 5000 | `udp.port == 5000`            |
| TCP SYN packets      | `tcp.flags.syn == 1`          |
| TCP FIN packets      | `tcp.flags.fin == 1`          |
| TCP ACK packets      | `tcp.flags.ack == 1`          |
| TCP RST packets      | `tcp.flags.reset == 1`        |
| TCP retransmissions  | `tcp.analysis.retransmission` |
| DNS traffic          | `dns`                         |

**Troubleshooting note:** If the filter bar contains `tcp` but the displayed packet list contains UDP packets, verify that you actually applied the filter. Press Enter or click Apply after changing a display filter.

---

## 19. Common Misconceptions

### Misconception 1 — UDP Is Always Faster Than TCP

UDP has less transport-layer overhead, but it is not guaranteed to be faster in every application.

Performance depends on the application, network conditions, congestion, and implementation.

### Misconception 2 — UDP Cannot Be Reliable

UDP does not provide transport-level reliability.

However, applications can implement their own reliability mechanisms.

QUIC, for example, implements reliable streams over UDP.

### Misconception 3 — TCP Sends One Packet for Every Application Message

TCP is a byte-stream protocol.

Application writes and TCP segments do not have a guaranteed one-to-one relationship.

### Misconception 4 — TCP Acknowledgement Means the Application Processed the Data

A TCP acknowledgement confirms that the receiving TCP implementation has accepted the acknowledged bytes.

It does not guarantee that the application processed, validated, or permanently stored the data.

### Misconception 5 — UDP Does Not Have Ports

UDP has source and destination port fields, just like TCP.

### Misconception 6 — DNS Uses Only UDP

DNS commonly uses UDP for ordinary queries, but it also uses TCP in several situations, including zone transfers and TCP fallback.

### Misconception 7 — HTTP/3 Uses TCP

HTTP/3 uses QUIC over UDP.

HTTP/1.1 and HTTP/2 commonly use TCP.

### Misconception 8 — TCP and UDP Port 4000 Are the Same Endpoint

They are different transport endpoints.

A TCP service and a UDP service can use the same numerical port without becoming the same service.

---

## 20. Key Takeaways

| Concept             | What We Learned                                              |
| ------------------- | ------------------------------------------------------------ |
| TCP                 | Connection-oriented, reliable, ordered byte-stream transport |
| UDP                 | Connectionless, datagram-based transport                     |
| TCP handshake       | SYN, SYN-ACK, ACK                                            |
| TCP termination     | Uses FIN and ACK mechanisms                                  |
| TCP sequence number | Tracks byte positions in a stream                            |
| TCP acknowledgement | Indicates the next expected byte                             |
| TCP retransmission  | Helps recover lost data                                      |
| UDP datagram        | Independent unit of application data                         |
| UDP header          | Fixed 8-byte header                                          |
| TCP header          | Minimum 20-byte header                                       |
| Ephemeral port      | Temporary client-side port                                   |
| DNS                 | Commonly uses UDP and also supports TCP                      |
| HTTP/3              | Uses QUIC over UDP                                           |
| Wireshark           | Helps inspect actual network packets                         |

### Practical Lessons From This Experiment

Our TCP experiment demonstrated:

- Three-way connection establishment.
- Application data transmission.
- TCP acknowledgement numbers.
- Server response transmission.
- Graceful connection termination.

Our UDP experiment demonstrated:

- Direct datagram transmission.
- Client and server port reversal.
- Application-generated response datagrams.
- Absence of TCP-style handshake and transport acknowledgements.

The most important conclusion is that TCP and UDP solve different transport-layer problems. The application should select the transport mechanism according to its communication requirements.

---

## 21. Knowledge Check

1. What is TCP, and what is UDP?
2. At which layer of the TCP/IP model do TCP and UDP operate?
3. What is the difference between connection-oriented and connectionless communication?
4. Explain the TCP three-way handshake.
5. What are SYN, SYN-ACK, and ACK?
6. What is the purpose of TCP sequence numbers?
7. What does a TCP acknowledgement number represent?
8. Why does TCP use retransmission?
9. What is the difference between flow control and congestion control?
10. How does TCP normally terminate a connection?
11. What is the purpose of the FIN flag?
12. What is the purpose of the RST flag?
13. Why is TCP called a byte-stream protocol?
14. What is a UDP datagram?
15. Does UDP provide automatic acknowledgement and retransmission?
16. What is the size of the minimum TCP header?
17. What is the size of the UDP header?
18. What is an ephemeral port?
19. Why can TCP and UDP use the same numerical port?
20. Which transport protocol does HTTP/1.1 commonly use?
21. Which transport protocol does HTTP/2 commonly use?
22. Why does HTTP/3 use QUIC over UDP?
23. Does DNS use only UDP?
24. What is the difference between TCP and UDP in terms of delivery guarantees?
25. Why did the TCP experiment produce more packets than the UDP experiment?
26. Why did the UDP experiment show two datagrams?
27. Why is the server's UDP response not an automatic UDP acknowledgement?
28. What is the difference between a TCP acknowledgement and application-level processing of data?

---

## Developer / Website Links

- **Developer:** ProCoderX
- **GitHub:** [github.com/theprocoderx](https://github.com/theprocoderx)
- **LinkedIn:** [linkedin.com/in/procoderx](https://www.linkedin.com/in/procoderx/)
- **Website:** [procoderx.com](https://procoderx.com)
- **Additional Learning Resource:** [procodrr.com](https://procodrr.com)

---

**Lesson 33 Complete — TCP and UDP: The Backbone of the Internet**
