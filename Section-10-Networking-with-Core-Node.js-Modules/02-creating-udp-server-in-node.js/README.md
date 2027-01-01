# Chapter 2: Creating a UDP Server in Node.js (`node:dgram`)

## 1. Experiment Overview

This experiment explores UDP communication using Node.js's built-in `node:dgram` module.

The practical implementation covers UDP socket creation, server binding, datagram transmission, receiving messages, bidirectional communication, and graceful socket termination.

Experiments were performed using local client-server communication and communication between a laptop and mobile device over a Wi-Fi LAN. Wireshark was used to inspect UDP packets, headers, payloads, and differences between loopback and LAN traffic.

### Objectives

- Understand UDP (User Datagram Protocol).
- Create UDP sockets using `dgram.createSocket()`.
- Understand the UDP socket lifecycle.
- Create UDP servers and clients.
- Understand local and ephemeral port assignment.
- Exchange messages between devices over a local network.
- Inspect UDP packets using Wireshark.
- Compare loopback and Wi-Fi packet captures.
- Understand UDP's connectionless and unreliable nature.
- Implement bidirectional communication using server acknowledgments.
- Close UDP sockets gracefully.

### Environment

| Component               | Details                      |
| ----------------------- | ---------------------------- |
| Runtime                 | Node.js                      |
| JavaScript              | ES Modules                   |
| Core Module             | `node:dgram`                 |
| Operating System        | Windows                      |
| Development Environment | VS Code                      |
| Debugging               | VS Code Debugger             |
| Packet Analysis         | Wireshark                    |
| Mobile Testing          | TCP/UDP REST Network Utility |
| Server Port             | `4000`                       |
| Network Interface       | `WiFi 2`                     |
| Laptop IPv4             | `192.168.31.64`              |
| Mobile IPv4             | `192.168.31.155`             |

## 2. Understanding UDP

UDP stands for **User Datagram Protocol**. It is a transport-layer protocol that allows applications to exchange datagrams over an IP network.

UDP is connectionless, meaning it does not establish a connection before transmitting data.

Characteristics:

- No connection handshake is required.
- Data is transmitted as independent datagrams.
- Delivery is not guaranteed.
- Packet ordering is not guaranteed.
- Duplicate datagrams are possible.
- No built-in retransmission mechanism.
- Applications can implement their own acknowledgment and reliability mechanisms.

### UDP vs TCP

| Feature        | UDP                        | TCP                      |
| -------------- | -------------------------- | ------------------------ |
| Connection     | Connectionless             | Connection-oriented      |
| Reliability    | Not guaranteed             | Reliable delivery        |
| Ordering       | Not guaranteed             | Ordered delivery         |
| Acknowledgment | No built-in acknowledgment | Built-in acknowledgment  |
| Retransmission | No built-in retransmission | Automatic retransmission |
| Communication  | Datagram-based             | Byte-stream-based        |
| Overhead       | Lower                      | Higher                   |

## 3. Understanding the `node:dgram` Module

Node.js provides the built-in `node:dgram` module for implementing UDP communication.

### Importing the Module

```javascript
import dgram from "node:dgram";
```

### Important APIs

| API                      | Description                                      |
| ------------------------ | ------------------------------------------------ |
| `dgram.createSocket()`   | Creates a UDP socket.                            |
| `socket.bind()`          | Binds the socket to a local IP address and port. |
| `socket.send()`          | Sends a UDP datagram.                            |
| `socket.address()`       | Returns local socket address information.        |
| `socket.close()`         | Closes the UDP socket.                           |
| `socket.on("message")`   | Listens for incoming datagrams.                  |
| `socket.on("listening")` | Listens for the listening event.                 |
| `socket.on("error")`     | Handles socket errors.                           |

### Important Socket Events

| Event       | Description                               |
| ----------- | ----------------------------------------- |
| `message`   | Emitted when a datagram is received.      |
| `listening` | Emitted when the socket starts listening. |
| `error`     | Emitted when a socket error occurs.       |
| `close`     | Emitted when the socket is closed.        |

## 4. Project Structure

```text
02-creating-udp-server-in-node.js/
│
├── server.js
├── client.js
└── README.md
```

## 5. Step-by-Step Experiments

### 5.1 Creating a UDP Socket and Inspecting It Using VS Code Debugger

First, I imported the `node:dgram` module and created a UDP socket.

```javascript
import dgram from "node:dgram";

const socket = dgram.createSocket("udp4");

console.log(socket);
```

I placed a breakpoint immediately after creating the socket and inspected its internal structure using the VS Code debugger.

#### Debugger Observations

| Property / Field | Observed Value | Explanation                                   |
| ---------------- | -------------- | --------------------------------------------- |
| `socket.type`    | `'udp4'`       | Socket configured for IPv4 UDP communication. |
| `[[Prototype]]`  | `EventEmitter` | UDP socket inherits from EventEmitter.        |
| `_events`        | `{}`           | No event listeners registered at this point.  |
| `_eventsCount`   | `0`            | No registered event listeners.                |
| `handle`         | `UDP`          | Underlying UDP handle.                        |
| `receiving`      | `false`        | Socket is not currently receiving datagrams.  |
| `bindState`      | `0`            | Socket has not been bound.                    |
| `connectState`   | `0`            | Socket is not connected.                      |
| `queue`          | `undefined`    | No queued data visible in this state.         |

The debugger also displayed internal properties such as:

- `_bindState`
- `_handle`
- `_queue`
- `_receiving`
- `_reuseAddr`

These are implementation details and should not be treated as public application APIs.

**Observation:** Calling `dgram.createSocket("udp4")` creates a UDP socket but does not explicitly bind it to a local port.

For a UDP server, `socket.bind()` is required to listen on a specified local port.

A UDP client can send a datagram without explicitly binding. The operating system automatically assigns an available ephemeral source port when necessary.

### 5.2 Creating a UDP Server

I created a UDP server that listens for incoming datagrams on port `4000`.

**File: `server.js`**

```javascript
import dgram from "node:dgram"; // UDP

const socket = dgram.createSocket("udp4");

socket.on("message", (message, remoteAddress) => {
  console.log(message.toString());
  console.log(remoteAddress);

  socket.send(
    "Message received successfully from server.",
    remoteAddress.port,
    remoteAddress.address,
  );
});

socket.bind({ port: 4000 }, () => {
  console.log(socket.address());

  const address = socket.address();
  console.log(`listening on port ${address.port}`);
});
```

#### Explanation

**1. Create the UDP socket**

```javascript
const socket = dgram.createSocket("udp4");
```

Creates an IPv4 UDP socket.

**2. Listen for incoming messages**

```javascript
socket.on("message", (message, remoteAddress) => {
  console.log(message.toString());
  console.log(remoteAddress);
});
```

The `message` event is emitted whenever a datagram arrives.

It provides:

- `message`: A Buffer containing the received datagram payload.
- `remoteAddress`: An object containing information about the sender.

| Property  | Description                              |
| --------- | ---------------------------------------- |
| `address` | Sender's IP address.                     |
| `family`  | Sender's IP address family.              |
| `port`    | Sender's source port.                    |
| `size`    | Received datagram payload size in bytes. |

**3. Bind the server**

```javascript
socket.bind({ port: 4000 }, () => {
  console.log(socket.address());

  const address = socket.address();
  console.log(`listening on port ${address.port}`);
});
```

The server binds to port `4000` on the unspecified IPv4 address, normally `0.0.0.0`.

This allows the server to receive traffic through its IPv4 interfaces, subject to firewall and network configuration.

#### Server Output

```text
{ address: '0.0.0.0', family: 'IPv4', port: 4000 }
listening on port 4000
```

**Observation:** `socket.address()` returns the actual local address and port assigned to the socket. Here, the server is listening on UDP port `4000`.

### 5.3 Creating a UDP Client

Next, I created a UDP client to send a message to the server.

**File: `client.js`**

```javascript
import dgram from "node:dgram";

const socket = dgram.createSocket("udp4");

socket.on("message", (message, remoteAddress) => {
  console.log(message.toString());
  console.log(remoteAddress);
  socket.close();
});

socket.send("Message received from Client.js", 4000, "192.168.31.64", () => {
  console.log("Message Sent");
});
```

#### Explanation

```javascript
socket.send(message, port, address, callback);
```

| Argument | Value                               | Description                                   |
| -------- | ----------------------------------- | --------------------------------------------- |
| Message  | `"Message received from Client.js"` | Data to transmit.                             |
| Port     | `4000`                              | Destination UDP port.                         |
| Address  | `192.168.31.64`                     | Destination IPv4 address.                     |
| Callback | Function                            | Runs when the local send operation completes. |

The client does not explicitly bind to a local port. The operating system automatically assigns an ephemeral source port.

#### Execution

**Terminal 1 – Start the server**

```bash
node --watch server.js
```

**Terminal 2 – Start the client**

```bash
node client.js
```

**Observation:** The server receives the client's datagram and sends an acknowledgment back to the client's ephemeral port.

### 5.4 Mobile-to-Laptop UDP Communication

I also tested UDP communication between my laptop and mobile phone using the **TCP/UDP REST Network Utility** mobile application.

Both devices were connected to the same Wi-Fi network.

#### Network Information

| Device          | IPv4 Address     |
| --------------- | ---------------- |
| Laptop          | `192.168.31.64`  |
| Mobile          | `192.168.31.155` |
| UDP Server Port | `4000`           |

The mobile application was configured to communicate using UDP.

The Node.js UDP server was running on the laptop, and the mobile device sent a datagram to the laptop's local IPv4 address.

#### Observed Mobile Message

```text
Hi, I am from mobile. tell me about you.
```

#### Server Output

```text
Hi, I am from mobile. tell me about you.

{
  address: '192.168.31.155',
  family: 'IPv4',
  port: 55507,
  size: 40
}
```

#### Observations

1. The Node.js server successfully received a datagram from the mobile device.
2. The mobile device's IPv4 address was `192.168.31.155`.
3. The laptop's UDP server was listening on port `4000`.
4. The mobile device used source port `55507`.
5. The received payload contained 40 bytes.
6. Communication took place over the local Wi-Fi network.

This experiment demonstrated that a Node.js UDP server can receive datagrams from another device on the same LAN.

### 5.5 Wireshark Capture #1 – Loopback Traffic Analysis

The first packet-level experiment examined UDP communication between two Node.js processes running on the same laptop.

#### Capture Configuration

| Setting             | Value                                |
| ------------------- | ------------------------------------ |
| Interface           | Adapter for loopback traffic capture |
| Device              | `\Device\NPF_Loopback`               |
| Display Filter      | `udp.port == 4000`                   |
| Timestamp           | `Jan 1, 2027 23:46:02.489971100 IST` |
| Frame Number        | `1`                                  |
| Protocol            | UDP                                  |
| Source IP           | `192.168.31.64`                      |
| Destination IP      | `192.168.31.64`                      |
| Source Port         | `49312`                              |
| Destination Port    | `4000`                               |
| UDP Payload Length  | `14 bytes`                           |
| Captured Frame Size | `46 bytes`                           |

#### Frame Summary

```text
192.168.31.64 → 192.168.31.64
UDP
49312 → 4000
Len = 14
Frame Length = 46 bytes
```

#### Process Information

Wireshark displayed:

| Process |  PID |
| ------- | ---: |
| Node.js | 1356 |
| Node.js | 7508 |

This confirmed that two separate Node.js processes were involved in the local communication experiment.

#### Protocol Stack

```text
null → IPv4 → UDP → Data
```

#### Byte-Level Packet Breakdown

| Offset      | Layer         |     Size | Observed Information               |
| ----------- | ------------- | -------: | ---------------------------------- |
| `0x00–0x03` | Null/Loopback |  4 bytes | Address family: IP (`02 00 00 00`) |
| `0x04–0x17` | IPv4 Header   | 20 bytes | IPv4 packet information            |
| `0x18–0x1f` | UDP Header    |  8 bytes | Source and destination ports       |
| `0x20–0x2d` | UDP Payload   | 14 bytes | `Hi from Laptop`                   |

#### IPv4 Header Details

| Field           | Value              |
| --------------- | ------------------ |
| Total Length    | `42` bytes         |
| Identification  | `0xce79` (`52857`) |
| Flags           | `0x0`              |
| TTL             | `128`              |
| Protocol        | UDP (`17`)         |
| Header Checksum | `0x0000`           |
| Source IP       | `192.168.31.64`    |
| Destination IP  | `192.168.31.64`    |

#### UDP Header Details

| Field            | Value      |
| ---------------- | ---------- |
| Source Port      | `49312`    |
| Destination Port | `4000`     |
| UDP Length       | `22` bytes |
| UDP Checksum     | `0xfb0a`   |

#### Payload Analysis

Hexadecimal:

```text
48 69 20 66 72 6f 6d 20 4c 61 70 74 6f 70
```

ASCII:

```text
Hi from Laptop
```

#### Frame Size Calculation

```text
Loopback Header = 4 bytes
IPv4 Header     = 20 bytes
UDP Header      = 8 bytes
Payload         = 14 bytes

Total           = 46 bytes
```

The IPv4 packet size was:

```text
20 + 8 + 14 = 42 bytes
```

The additional four bytes belonged to the loopback capture header.

### 5.6 Wireshark Capture #2 – Mobile to Laptop (Wi-Fi LAN)

The second capture examined UDP communication from the mobile device to the Node.js server running on the laptop.

#### Capture Configuration

| Setting                | Value                           |
| ---------------------- | ------------------------------- |
| Interface              | `WiFi 2`                        |
| Display Filter         | `udp.port == 4000`              |
| Capture File           | `wireshark_WiFi 2CGR303.pcapng` |
| Total Captured Packets | `2730`                          |
| Displayed Packets      | `1`                             |
| Frame Number           | `1519`                          |

#### Frame Summary

```text
192.168.31.155 → 192.168.31.64

Protocol: UDP
Source Port: 55507
Destination Port: 4000
Payload Length: 40 bytes
Frame Length: 82 bytes
```

#### Layer 2 – Ethernet II

| Field           | Value               |
| --------------- | ------------------- |
| Header Size     | 14 bytes            |
| Source MAC      | `92:13:6f:24:fa:47` |
| Destination MAC | `90:de:80:dc:0e:bf` |

#### Layer 3 – IPv4

| Field           | Value                  |
| --------------- | ---------------------- |
| Header Size     | 20 bytes               |
| Total Length    | 68 bytes               |
| Identification  | `0x4231` (`16945`)     |
| Flags           | `0x2` (Don't Fragment) |
| TTL             | `64`                   |
| Protocol        | UDP (`17`)             |
| Header Checksum | `0x384c`               |
| Source IP       | `192.168.31.155`       |
| Destination IP  | `192.168.31.64`        |
| Stream Index    | `24`                   |

#### Layer 4 – UDP

| Field            | Value      |
| ---------------- | ---------- |
| Header Size      | 8 bytes    |
| Source Port      | `55507`    |
| Destination Port | `4000`     |
| UDP Length       | `40` bytes |

#### UDP Payload Analysis

Hexadecimal:

```text
48 69 2c 20 49 20 61 6d 20 66 72 6f 6d 20 6d
6f 62 69 6c 65 2e 20 74 65 6c 6c 20 6d 65 20
61 62 6f 75 74 20 79 6f 75 2e
```

ASCII:

```text
Hi, I am from mobile. tell me about you.
```

#### Frame Size Calculation

```text
Ethernet II Header = 14 bytes
IPv4 Header        = 20 bytes
UDP Header         = 8 bytes
Payload            = 40 bytes

Total              = 82 bytes
```

The IPv4 packet size was:

```text
20 + 8 + 40 = 68 bytes
```

This matches the IPv4 Total Length field observed in Wireshark.

### 5.7 Loopback vs Wi-Fi Packet Comparison

| Field                  | Loopback Capture | Wi-Fi LAN Capture |
| ---------------------- | ---------------- | ----------------- |
| Interface              | Loopback Adapter | WiFi 2            |
| Link-Layer Header      | Null/Loopback    | Ethernet II       |
| Link-Layer Header Size | 4 bytes          | 14 bytes          |
| Source IP              | `192.168.31.64`  | `192.168.31.155`  |
| Destination IP         | `192.168.31.64`  | `192.168.31.64`   |
| IPv4 TTL               | `128`            | `64`              |
| IPv4 Flags             | `0x0`            | `0x2`             |
| Source Port            | `49312`          | `55507`           |
| Destination Port       | `4000`           | `4000`            |
| Payload Size           | 14 bytes         | 40 bytes          |
| Total Frame Size       | 46 bytes         | 82 bytes          |

#### Important Observations

1. Both captures used UDP for transport-layer communication.
2. The loopback capture contained a four-byte loopback header instead of an Ethernet II header.
3. The Wi-Fi capture contained source and destination MAC addresses.
4. The TTL values differed because the packets originated from different operating systems and network stacks.
5. Both packets were addressed to the same UDP server port, `4000`.
6. Both UDP payloads were visible directly in Wireshark because they contained plaintext data.

### 5.8 Implementing Bidirectional Communication (Server Acknowledgment)

Initially, the server only received messages from clients.

Next, I modified the server to send an acknowledgment back to the client after receiving a datagram.

The server uses the client's IP address and source port from the `remoteAddress` object.

```javascript
socket.send(
  "Message received successfully from server.",
  remoteAddress.port,
  remoteAddress.address,
);
```

#### Experiment Run 1

Server received:

```text
Hi from Client.js

{
  address: '192.168.31.64',
  family: 'IPv4',
  port: 53292,
  size: 17
}
```

Client received:

```text
Message Received Successfully

{
  address: '192.168.31.64',
  family: 'IPv4',
  port: 4000,
  size: 29
}
```

#### Experiment Run 2 – Final Message

Server received:

```text
Message received from Client.js

{
  address: '192.168.31.64',
  family: 'IPv4',
  port: 56463,
  size: 31
}
```

Client received:

```text
Message received successfully from server.

{
  address: '192.168.31.64',
  family: 'IPv4',
  port: 4000,
  size: 42
}
```

#### Observations

1. The server received the client's message.
2. The server extracted the client's IP address and ephemeral port.
3. The server sent an acknowledgment to the client's address.
4. The client received the acknowledgment from server port `4000`.
5. The client's source port changed between executions because the operating system dynamically assigned ephemeral ports.

This demonstrated bidirectional communication using UDP datagrams.

### 5.9 Demonstrating UDP's Reliability Limitation – Silent Packet Drop

To demonstrate UDP's delivery limitations, I intentionally changed the client's destination port from `4000` to `3000`, while the server continued listening on port `4000`.

#### Modified Client Code

```javascript
socket.send("Message received from Client.js", 3000, "192.168.31.64", () => {
  console.log("Message Sent");
});
```

#### Observed Results

**Client Terminal:**

```text
Message Sent
```

**Server Terminal:**

```text
No message received.
```

#### Why Did This Happen?

UDP does not establish a connection with the destination before sending a datagram.

The `socket.send()` callback indicates that the local send operation completed. It does not guarantee that the destination application received or processed the message.

Depending on the operating system and network conditions, an unreachable UDP port may generate an ICMP error. However, UDP does not provide guaranteed application-level delivery acknowledgment.

#### Important Conclusion

```text
Successful socket.send() callback
             ≠
Guaranteed application-level delivery
```

This experiment demonstrates why applications requiring reliable UDP communication must implement their own acknowledgment, timeout, retry, and duplicate-handling mechanisms.

### 5.10 Graceful Client Shutdown Using `socket.close()`

After restoring the destination port to `4000`, I added `socket.close()` inside the client's `message` event handler.

```javascript
socket.on("message", (message, remoteAddress) => {
  console.log(message.toString());
  console.log(remoteAddress);

  socket.close();
});
```

#### Execution Flow

1. The client creates a UDP socket.
2. The client sends a datagram to the server.
3. The server receives the message.
4. The server sends an acknowledgment.
5. The client receives the acknowledgment.
6. The client calls `socket.close()`.
7. The UDP socket closes and the client process exits cleanly.

#### Server Terminal

```text
Message received from Client.js

{
  address: '192.168.31.64',
  family: 'IPv4',
  port: 63918,
  size: 31
}
```

The server continued running and remained available for additional client messages.

#### Client Terminal

```text
Message Sent

Message received successfully from server.

{
  address: '192.168.31.64',
  family: 'IPv4',
  port: 4000,
  size: 42
}
```

After receiving the acknowledgment, the client exited and returned to the shell prompt.

**Observation:** Calling `socket.close()` releases the UDP socket resources and allows the Node.js event loop to exit when no other active handles remain.

---

## 6. Final Working Implementation

### 6.1 UDP Server (`server.js`)

```javascript
import dgram from "node:dgram"; // UDP

const socket = dgram.createSocket("udp4");

socket.on("message", (message, remoteAddress) => {
  console.log(message.toString());
  console.log(remoteAddress);

  socket.send(
    "Message received successfully from server.",
    remoteAddress.port,
    remoteAddress.address,
  );
});

socket.bind({ port: 4000 }, () => {
  console.log(socket.address());

  const address = socket.address();
  console.log(`listening on port ${address.port}`);
});
```

### 6.2 UDP Client (`client.js`)

```javascript
import dgram from "node:dgram";

const socket = dgram.createSocket("udp4");

socket.on("message", (message, remoteAddress) => {
  console.log(message.toString());
  console.log(remoteAddress);
  socket.close();
});

socket.send("Message received from Client.js", 4000, "192.168.31.64", () => {
  console.log("Message Sent");
});
```

---

## 7. How to Run the Experiment

### Prerequisites

- Node.js installed.
- VS Code installed.
- Wireshark installed (optional, for packet analysis).
- Laptop and mobile connected to the same Wi-Fi network (for LAN testing).

### Step 1: Start the UDP Server

Open the first terminal in the project directory.

```bash
node --watch server.js
```

### Step 2: Run the UDP Client

Open a second terminal.

```bash
node client.js
```

The client sends a datagram to the server and receives its acknowledgment.

### Step 3: Test Localhost Communication

For testing on the same laptop, change the destination address in `client.js`:

```javascript
socket.send("Message received from Client.js", 4000, "127.0.0.1", () => {
  console.log("Message Sent");
});
```

### Step 4: Test Wi-Fi LAN Communication

Use the following network configuration:

```text
Laptop IP: 192.168.31.64
Mobile IP: 192.168.31.155
Server Port: 4000
Protocol: UDP
```

Ensure that Windows Firewall permits inbound UDP traffic on port `4000` for the Private network profile.

Use the TCP/UDP REST Network Utility mobile application to send UDP messages to the laptop.

### Step 5: Inspect UDP Packets Using Wireshark

For local traffic:

- Select `Adapter for loopback traffic capture`.
- Apply the display filter:

```text
udp.port == 4000
```

For mobile-to-laptop communication:

- Select `WiFi 2`.
- Apply the same display filter:

```text
udp.port == 4000
```

Inspect:

- Source IP address.
- Destination IP address.
- Source UDP port.
- Destination UDP port.
- UDP payload length.
- UDP payload data.
- IPv4 TTL.
- IPv4 header information.
- Link-layer header information.

---

## 8. Key Takeaways

1. **Node.js provides UDP functionality through `node:dgram`.** No third-party networking package is required.

2. **`dgram.createSocket("udp4")` creates an IPv4 UDP socket.** Creating the socket and binding it to a port are separate operations.

3. **UDP servers must bind to a local port.** The `socket.bind()` method makes the server available to receive datagrams on that port.

4. **UDP clients can send without explicitly binding.** The operating system automatically assigns an ephemeral source port when necessary.

5. **The `message` event receives incoming datagrams.** It provides the message Buffer and sender information.

6. **`remoteAddress` contains sender information.** Its IP address and source port can be used to send a response.

7. **UDP supports bidirectional communication.** A server can send an acknowledgment back to a client using the client's IP address and source port.

8. **UDP is connectionless and does not guarantee delivery.** Successful execution of `socket.send()` does not guarantee that the destination application received the message.

9. **Wireshark enables packet-level inspection.** UDP payloads can be examined directly when transmitted as plaintext.

10. **Loopback and Wi-Fi captures can have different link-layer headers.** Loopback captures do not necessarily contain Ethernet headers or physical MAC addresses.

11. **UDP datagrams contain an 8-byte UDP header.** The UDP length includes both the header and payload.

12. **Short-lived UDP clients should close their sockets.** Calling `socket.close()` after communication is complete allows the application to terminate cleanly.

13. **Mobile-to-laptop communication demonstrates LAN networking.** A UDP server can receive datagrams from another device connected to the same local network.

---

## 9. Conclusion

In this experiment, I created a UDP server and client using Node.js's built-in `node:dgram` module.

I started by inspecting the UDP socket object in the VS Code debugger and understanding its initial state before binding.

I then implemented local client-server communication, tested communication between my laptop and mobile device over Wi-Fi, and examined actual UDP packets using Wireshark.

The packet analysis provided a practical understanding of UDP headers, source and destination ports, payload sizes, IPv4 headers, and differences between loopback and LAN traffic.

I also implemented bidirectional communication using server acknowledgments, intentionally sent a datagram to an incorrect destination port to demonstrate UDP's delivery limitations, and used `socket.close()` to terminate the client cleanly.

This experiment establishes the foundation for understanding TCP networking and more advanced client-server communication in Node.js.

## References

- [Node.js Official Documentation – `node:dgram`](https://nodejs.org/api/dgram.html)
- [Node.js Official Documentation – Events](https://nodejs.org/api/events.html)
- [RFC 768 – User Datagram Protocol](https://www.rfc-editor.org/rfc/rfc768)
- [Wireshark Documentation](https://www.wireshark.org/docs/)

## Contact & Connect

**ProCoderX**

- **Email:** [procoderxs@gmail.com](mailto:procoderxs@gmail.com)
- **Website:** [procoderx.com](https://procoderx.com/)
- **Learning Platform:** [procodrr.com](https://procodrr.com/)
- **GitHub:** [@theprocoderx](https://github.com/theprocoderx)
- **LinkedIn:** [ProCoderX](https://www.linkedin.com/in/procoderx/)
