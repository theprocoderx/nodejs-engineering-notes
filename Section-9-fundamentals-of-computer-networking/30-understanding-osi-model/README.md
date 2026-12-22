# Lesson 30 — Understanding the OSI Model

## Overview

The **OSI (Open Systems Interconnection) Model** is a conceptual networking framework that explains how data moves between devices across a network.

It divides network communication into seven layers. Each layer has specific responsibilities and interacts with the layers above and below it.

The OSI model helps us understand:

- How applications communicate over a network.
- How data is encapsulated before transmission.
- How IP addresses and MAC addresses are used.
- How TCP and UDP deliver data to applications.
- How network devices such as switches and routers handle traffic.
- How the receiving device decapsulates data.

In this lesson, we will understand the OSI model using a practical example:

**A browser sends an HTTP POST request to a Node.js server running on TCP port 4000.**

---

## 1. What Is the OSI Model?

The OSI model is a reference model developed by the International Organization for Standardization (ISO).

It divides network communication into seven layers:

| Layer | Name         | Primary Responsibility                                |
| ----- | ------------ | ----------------------------------------------------- |
| 7     | Application  | Provides network services to applications             |
| 6     | Presentation | Data representation, encoding, and transformation     |
| 5     | Session      | Establishes and manages communication sessions        |
| 4     | Transport    | End-to-end transport and application-level delivery   |
| 3     | Network      | Logical addressing and routing                        |
| 2     | Data Link    | Local network delivery using frames and MAC addresses |
| 1     | Physical     | Transmission of raw bits over a physical medium       |

### OSI Layer Mnemonic

From Layer 7 to Layer 1:

**All People Seem To Need Data Processing.**

- Application
- Presentation
- Session
- Transport
- Network
- Data Link
- Physical

---

## 2. Understanding the Seven OSI Layers

### Layer 7 — Application Layer

The Application Layer provides network communication services to applications.

It is the layer closest to the end user.

Examples of application-layer protocols:

- HTTP / HTTPS
- DNS
- SMTP
- FTP
- SSH

**Practical example:**

A browser sends an HTTP POST request to a Node.js server.

```http
POST /api/users HTTP/1.1
Host: example.com
Content-Type: application/json

{
  "name": "Magan",
  "email": "user@example.com"
}
```

The HTTP request contains the application-level information that the server needs to process.

**Important:** The Application Layer does not mean the entire browser or Node.js application is a single networking layer. It describes the application-level network protocols they use.

### Layer 6 — Presentation Layer

The Presentation Layer is responsible for how data is represented and transformed.

Its conceptual responsibilities include:

- Data encoding and decoding.
- Data serialization and deserialization.
- Data compression and decompression.
- Encryption and decryption.

**Practical examples:**

- JSON serialization.
- Character encoding such as UTF-8.
- Compression.
- Data encryption.

For example, JavaScript can convert an object into a JSON string:

```javascript
const user = {
  name: "Magan",
  email: "user@example.com",
};

const serializedData = JSON.stringify(user);
```

The receiving application can convert the JSON string back into an object:

```javascript
const parsedData = JSON.parse(serializedData);
```

**Important:** These are conceptual Presentation Layer responsibilities. Modern protocols do not necessarily implement all these operations in a distinct Layer 6 component. TLS encryption, for example, does not fit neatly into one OSI layer.

### Layer 5 — Session Layer

The Session Layer is responsible for establishing, managing, and terminating communication sessions between applications.

Its conceptual responsibilities include:

- Session establishment.
- Session maintenance.
- Session termination.
- Communication coordination.
- Synchronization and recovery.

**Practical examples:**

- Managing a communication session.
- Coordinating long-running application interactions.
- Maintaining application-level session state.

For example, a web application may use a session identifier to associate multiple HTTP requests with the same authenticated user.

**Important:** HTTP is generally stateless. Applications commonly implement sessions using cookies, session identifiers, and server-side session storage. These mechanisms are not equivalent to a dedicated OSI Session Layer implementation.

### Layer 4 — Transport Layer

The Transport Layer provides communication between processes running on different devices.

Its responsibilities include:

- Segmentation and reassembly.
- Port addressing.
- Transport-level multiplexing and demultiplexing.
- Reliability and ordered delivery when using TCP.
- Flow and congestion control in TCP.

Two important transport protocols are:

**TCP (Transmission Control Protocol)**

- Connection-oriented.
- Reliable data delivery.
- Ordered byte stream.
- Uses acknowledgements and retransmissions.
- Uses a three-way handshake to establish a connection.

**UDP (User Datagram Protocol)**

- Connectionless.
- Does not guarantee delivery or ordering.
- Lower protocol overhead.
- Commonly used by DNS and QUIC.

**Practical example:**

The browser connects to the Node.js server using TCP.

```text
Source Port:      54231
Destination Port: 4000
Protocol:         TCP
```

The operating system uses port information to deliver incoming transport data to the appropriate application socket.

**PDU (Protocol Data Unit):**

- TCP: Segment
- UDP: Datagram

### Layer 3 — Network Layer

The Network Layer handles logical addressing and routing between networks.

Its responsibilities include:

- IP addressing.
- Packet forwarding.
- Routing.
- Selecting the next hop.

Important protocols include:

- IPv4
- IPv6
- ICMP

**Practical example:**

```text
Source IP:      192.168.0.5
Destination IP: 142.3.4.1
```

The source and destination IP addresses identify the communicating network endpoints in this example.

Routers inspect the destination IP address to determine where to forward packets.

**PDU:** Packet.

**Important:** IP addresses are generally maintained end-to-end across routed networks. However, NAT can modify IP addresses and, in some cases, transport port numbers.

### Layer 2 — Data Link Layer

The Data Link Layer handles communication over a local network link.

Its responsibilities include:

- Framing.
- MAC addressing.
- Local network delivery.
- Error detection using mechanisms such as the Ethernet Frame Check Sequence (FCS).

Important technologies include:

- Ethernet.
- Wi-Fi (IEEE 802.11).
- PPP.

**Practical example:**

```text
Source MAC:      MAC-A
Destination MAC: MAC-B
```

The source and destination MAC addresses identify interfaces on the local link.

An Ethernet frame typically contains:

- Destination MAC address.
- Source MAC address.
- EtherType or length information.
- Payload.
- Frame Check Sequence (FCS).

A Layer 2 switch uses MAC addresses to forward Ethernet frames within a local network.

**PDU:** Frame.

**Important:** MAC addresses are hop-by-hop addresses. When a packet passes through a router, the Layer 2 frame is replaced for the next link.

### Layer 1 — Physical Layer

The Physical Layer transmits raw bits through a physical or wireless medium.

Its responsibilities include:

- Signal transmission.
- Electrical, optical, or radio characteristics.
- Bit transmission.
- Physical connectors and interfaces.
- Data rates and signaling.

Examples:

- Ethernet cables.
- Fiber-optic cables.
- Radio signals used by Wi-Fi.

At this layer, the frame is represented as a sequence of bits and transmitted through the medium.

**PDU:** Bits.

---

## 3. Encapsulation — How Data Travels From Source to Destination

Encapsulation is the process of adding protocol-specific information as data moves down the networking layers.

Each layer adds its own header and, in some cases, a trailer.

Consider a browser sending an HTTP POST request to a Node.js server.

### Step 1 — Application Layer (Layer 7)

The browser creates an HTTP request.

```text
HTTP POST Request
       |
       v
Application Data
```

The request contains information such as:

- HTTP method.
- URL path.
- Headers.
- Request body.

### Step 2 — Presentation Layer (Layer 6)

Data representation and transformations take place as required by the protocols and application.

Examples include:

- Character encoding.
- JSON serialization.
- Encryption through TLS.

### Step 3 — Session Layer (Layer 5)

Communication session management is conceptually handled here.

In modern web applications, session-related functionality may be implemented through application logic, cookies, tokens, and other mechanisms.

### Step 4 — Transport Layer (Layer 4)

TCP adds its transport header.

```text
Source Port:      54231
Destination Port: 4000
Protocol:         TCP
```

The resulting PDU is called a TCP segment.

```text
[TCP Header] + [Application Data]
```

### Step 5 — Network Layer (Layer 3)

IP adds its network header.

```text
Source IP:      192.168.0.5
Destination IP: 142.3.4.1
```

The resulting PDU is called an IP packet.

```text
[IP Header] + [TCP Segment]
```

### Step 6 — Data Link Layer (Layer 2)

The Data Link Layer adds a frame header and trailer.

```text
Source MAC:      MAC-A
Destination MAC: MAC-B
```

The resulting Ethernet frame contains:

```text
[Ethernet Header] + [IP Packet] + [FCS]
```

### Step 7 — Physical Layer (Layer 1)

The frame is transmitted as bits over the network medium.

```text
010101010101...
```

These bits travel through Ethernet, Wi-Fi, or another physical transmission technology.

---

## 4. Complete Encapsulation and Decapsulation Flow

The following diagram summarizes the complete communication process.

<!-- prettier-ignore -->
```text
[Browser] -> POST /login (user/pass)

SOURCE (Encapsulation)      CENTER: OSI MODEL        DEST (Decapsulation)

  [POST] (HTTP req)
         |
         v
  Data (Payload)            7. Application Layer     ^   [Node Server]
         |                  6. Presentation Layer    |   (:4000 active,
         v                  5. Session Layer         |    firewall open)
  Encrypt / Serialize                                |        ^
         |                                           |   Receives req +
         v                                           |   Decrypt/Parse
  Session Mgmt                                       |        |
         |                                           |   [Session/App]
         v                                           |        ^
  [Segment]                 4. Transport (TCP/UDP)   |   [:4000]
   S:54231 -> D:4000                                 |   (TCP demux)
         |                                           |        ^
         v                                           |        |
  [Packet]                  3. Network Layer         |   [Packet]
   S:192.168.0.5                                     |   (IP check)
   D:142.3.4.1                                       |        ^
         |                                           |        |
         v                                           |        |
  [Frame]                   2. Data Link Layer       |   [Frame]
   S:MAC-A -> D:MAC-B                                |   (MAC/FCS strip)
         |                                           |        ^
         v                                           |        |
  [Frame + FCS]             1. Physical Layer        |   [Bits / PHY]
         |                                           |        ^
         +---> [L2 Switch] ---> [Router: MAC + SNAT] --------+
               (Hop-to-Hop: L2 frames, L3 NAT for private->public IP)

````

**Note:** This is a conceptual diagram. Presentation and Session functions are not necessarily implemented as separate components in modern TCP/IP networking.

---

## 5. What Happens at a Switch and Router?

Understanding the difference between a switch and a router is essential for understanding encapsulation.

### Layer 2 Switch

A Layer 2 switch forwards Ethernet frames using its MAC address table.

It primarily operates at the Data Link Layer.

Its responsibilities include:

- Learning source MAC addresses.
- Maintaining a MAC address table.
- Forwarding frames based on destination MAC addresses.
- Flooding unknown unicast and broadcast frames within the applicable VLAN.

A switch does not normally route IP packets between different IP networks.

### Router

A router connects different IP networks.

It primarily operates at the Network Layer.

Its responsibilities include:

- Inspecting destination IP addresses.
- Consulting its routing table.
- Selecting the next hop.
- Decrementing the IPv4 TTL or IPv6 Hop Limit.
- Forwarding packets through an appropriate interface.

When forwarding an IP packet over Ethernet, the router removes the incoming Layer 2 frame and creates a new Layer 2 frame for the outgoing link.

### What Happens to MAC Addresses?

MAC addresses are used for local-link delivery.

For example:

```text
First Ethernet Link:

Source MAC:      MAC-A
Destination MAC: MAC-ROUTER-LAN
```

After the router forwards the packet:

```text
Next Ethernet Link:

Source MAC:      MAC-ROUTER-WAN
Destination MAC: MAC-NEXT-HOP
```

The actual MAC addresses depend on the network technology and next-hop device.

The important distinction is:

- MAC addresses identify interfaces on a local link.
- IP addresses identify network-layer endpoints.
- TCP/UDP ports identify transport-layer communication endpoints.

### Does the Router Change IP Addresses?

Normally, a router forwards IP packets without changing their source and destination IP addresses.

However, when Network Address Translation (NAT) is configured, the router can modify IP addresses.

For example, a home router may translate a private source address into its public address.

Before source NAT:

```text
Source IP:      192.168.0.5
Destination IP: 142.3.4.1
```

After source NAT:

```text
Source IP:      PUBLIC_IP
Destination IP: 142.3.4.1
```

With Port Address Translation (PAT), the router may also modify the source transport port.

The router maintains translation state so that returning traffic can be mapped back to the original internal device.

**Important:** NAT is not required for every routed connection. It is a separate address-translation function, not an automatic requirement of the Network Layer.

---

## 6. Decapsulation — How the Destination Receives Data

Decapsulation is the reverse process of encapsulation.

When the destination receives the transmitted data, each networking layer processes and removes its corresponding protocol information.

For the Node.js server example:

### Layer 1 — Physical Layer

The network interface receives signals and reconstructs bits.

### Layer 2 — Data Link Layer

The network interface processes the received frame.

It checks the frame structure and, for Ethernet, uses the FCS for error detection.

The Layer 2 header and trailer are processed and removed before the IP packet is passed upward.

### Layer 3 — Network Layer

The IP layer processes the packet.

It examines information such as:

- Source IP address.
- Destination IP address.
- Protocol field or Next Header.
- Packet length and other header fields.

The packet is passed to the appropriate transport protocol.

### Layer 4 — Transport Layer

The transport layer processes the TCP segment.

The operating system uses port information and connection state to deliver the data to the appropriate socket.

For example:

```text
Destination Port: 4000
Transport Protocol: TCP
```

The Node.js server is listening on TCP port 4000, so the operating system delivers the received stream data to its socket.

### Layer 5 — Session Layer

Session-related functionality is handled according to the application and protocol implementation.

### Layer 6 — Presentation Layer

Data transformations, decoding, and decryption are performed where required.

For HTTPS, TLS decryption takes place before the HTTP application receives the decrypted request.

### Layer 7 — Application Layer

The HTTP server parses the incoming HTTP request.

The Node.js application can then process:

- HTTP method.
- Request path.
- Headers.
- Request body.

For example, an Express.js route might handle the request:

```javascript
app.post("/api/users", (req, res) => {
  console.log(req.body);

  res.status(201).json({
    message: "User created successfully",
  });
});
```

At this point, the application processes the request and generates an HTTP response.

The response travels back through the networking stack using the corresponding encapsulation process.

---

## 7. Protocol Data Units (PDU)

A Protocol Data Unit (PDU) is the name given to data at a particular networking layer.

| OSI Layer              | PDU                            |
| ---------------------- | ------------------------------ |
| Layer 7 — Application  | Data                           |
| Layer 6 — Presentation | Data                           |
| Layer 5 — Session      | Data                           |
| Layer 4 — Transport    | Segment (TCP) / Datagram (UDP) |
| Layer 3 — Network      | Packet                         |
| Layer 2 — Data Link    | Frame                          |
| Layer 1 — Physical     | Bits                           |

Remember:

```text
Application Data
       |
       v
TCP Segment
       |
       v
IP Packet
       |
       v
Data Link Frame
       |
       v
Bits
```

---

## 8. OSI Model vs TCP/IP Model

The OSI model is a seven-layer conceptual reference model.

The TCP/IP model describes the architecture used by the internet.

A common four-layer TCP/IP model maps to the OSI model as follows:

| TCP/IP Layer          | Corresponding OSI Layers |
| --------------------- | ------------------------ |
| Application           | 7, 6, 5                  |
| Transport             | 4                        |
| Internet              | 3                        |
| Network Access / Link | 2, 1                     |

The TCP/IP model is commonly used to explain real-world internet communication, while the OSI model provides a more detailed framework for understanding networking responsibilities.

---

## 9. Important Networking Concepts to Remember

### Encapsulation

Adding protocol-specific headers and trailers as data moves down the networking stack.

### Decapsulation

Processing and removing protocol-specific information as data moves up the networking stack.

### Port Number

Identifies a transport-layer communication endpoint associated with an application or service.

Example: TCP port 4000 for a Node.js server.

### IP Address

Provides logical network addressing and supports routing between networks.

### MAC Address

Used for local-link delivery at the Data Link Layer.

### NAT

Translates IP addresses and, when applicable, transport ports between network address spaces.

### Switch

Forwards frames using MAC address information.

### Router

Forwards packets between IP networks using routing information.

---

## 10. Key Takeaways

- The OSI model divides network communication into seven conceptual layers.
- Each layer has specific responsibilities.
- Encapsulation occurs as data moves from the Application Layer toward the Physical Layer.
- Decapsulation occurs as received data moves from the Physical Layer toward the Application Layer.
- TCP uses segments, UDP uses datagrams, IP uses packets, and the Data Link Layer uses frames.
- Switches primarily forward Layer 2 frames using MAC addresses.
- Routers forward Layer 3 packets using IP addresses.
- MAC addresses are hop-by-hop, while IP addressing is generally maintained end-to-end unless NAT modifies it.
- TCP/UDP ports help deliver received data to the correct application socket.
- NAT and PAT are separate translation functions and are not mandatory parts of every routing operation.
- The OSI model is a conceptual framework; real-world TCP/IP implementations do not always map cleanly to seven separate software layers.

---

## 11. Knowledge Check

1. What is the OSI model, and why is it divided into seven layers?
2. What are the responsibilities of the Application Layer?
3. What is the difference between the Presentation Layer and Session Layer?
4. What is the difference between TCP and UDP?
5. What is the difference between a TCP segment and an IP packet?
6. Why does the Network Layer use IP addresses?
7. Why does the Data Link Layer use MAC addresses?
8. What is the difference between a switch and a router?
9. What is encapsulation?
10. What is decapsulation?
11. Why do MAC addresses change when a packet passes through a router?
12. Does a router always perform NAT?
13. How does a router's source NAT operation affect a private source IP address?
14. How does the operating system deliver received TCP data to the correct application?
15. How does the OSI model map to the TCP/IP model?

---

## Developer / Website Links

**Developer:** ProCoderX

- GitHub: https://github.com/theprocoderx
- LinkedIn: https://www.linkedin.com/in/procoderx/
- Website: https://procoderx.com
- Additional Learning Resource: https://procodrr.com
