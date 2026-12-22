## 11. Knowledge Check — Answers

### 1. What is the OSI model, and why is it divided into seven layers?

The **OSI (Open Systems Interconnection) model** is a conceptual reference model that explains how data travels between devices over a network.

It divides network communication into seven layers, with each layer responsible for specific networking functions.

The seven layers are:

1. **Application Layer** — Provides network services to applications.
2. **Presentation Layer** — Handles data representation, encoding, compression, and encryption.
3. **Session Layer** — Manages communication sessions between applications.
4. **Transport Layer** — Provides end-to-end data delivery using TCP or UDP.
5. **Network Layer** — Handles logical addressing and routing using IP addresses.
6. **Data Link Layer** — Handles local network delivery using MAC addresses and frames.
7. **Physical Layer** — Transmits raw bits through physical transmission media.

**Why seven layers?**

Dividing communication into layers provides modularity, simplifies network design and troubleshooting, and allows different technologies to work together through standardized interfaces.

### 2. What are the responsibilities of the Application Layer?

The **Application Layer (Layer 7)** provides network services and communication interfaces that applications use to exchange data.

Its responsibilities include:

- Providing application-level network services.
- Defining application communication protocols.
- Supporting services such as web browsing, email, file transfer, and name resolution.
- Allowing applications to communicate with remote systems.

**Common protocols:**

- HTTP / HTTPS — Web communication.
- DNS — Domain name resolution.
- SMTP — Sending email.
- FTP — File transfer.
- SSH — Secure remote access.

**Example:** When a browser sends an HTTP `POST /login` request to a Node.js server, HTTP operates at the Application Layer.

### 3. What is the difference between the Presentation Layer and Session Layer?

Both layers belong to the upper portion of the OSI model, but they have different conceptual responsibilities.

| Presentation Layer (Layer 6)                                            | Session Layer (Layer 5)                                         |
| ----------------------------------------------------------------------- | --------------------------------------------------------------- |
| Handles data representation.                                            | Manages communication sessions.                                 |
| Focuses on how data is formatted and interpreted.                       | Focuses on establishing, maintaining, and terminating sessions. |
| Includes encoding, serialization, compression, and encryption concepts. | Includes session coordination and synchronization concepts.     |

**Example:**

- Presentation: Converting application data into a suitable format for transmission or encrypting it.
- Session: Managing an ongoing communication session between two applications.

**Important:** Modern networking protocols do not necessarily implement these as separate layers. TLS, for example, provides encryption but does not map exclusively to the OSI Presentation Layer.

### 4. What is the difference between TCP and UDP?

TCP and UDP are transport-layer protocols that provide different methods of delivering application data.

| TCP                                                      | UDP                                                           |
| -------------------------------------------------------- | ------------------------------------------------------------- |
| Connection-oriented.                                     | Connectionless.                                               |
| Provides reliable, ordered delivery.                     | Does not guarantee delivery or ordering.                      |
| Uses acknowledgments and retransmissions.                | Does not provide built-in acknowledgments or retransmissions. |
| Includes flow control and congestion control.            | Does not provide TCP-style flow and congestion control.       |
| Has comparatively more protocol overhead.                | Has a smaller protocol header and generally lower overhead.   |
| Used by HTTP/1.1, HTTP/2, SSH, and many other protocols. | Used by DNS, real-time applications, and QUIC-based HTTP/3.   |

**Example:**

- TCP: Downloading a file where complete and ordered delivery matters.
- UDP: Real-time voice or video communication, where low latency can be more important than retransmitting every lost packet.

<LearningViz type_id="TCP_VS_UDP" />

### 5. What is the difference between a TCP segment and an IP packet?

A **TCP segment** and an **IP packet** belong to different networking layers and serve different purposes.

| TCP Segment                                 | IP Packet                                              |
| ------------------------------------------- | ------------------------------------------------------ |
| Created at the Transport Layer (Layer 4).   | Created at the Network Layer (Layer 3).                |
| Contains a TCP header and application data. | Contains an IP header and the transport-layer payload. |
| Uses source and destination port numbers.   | Uses source and destination IP addresses.              |
| Supports reliable, ordered communication.   | Provides logical addressing and packet routing.        |

**Example:**

```text
IP Packet
|
|-- IP Header
|
|-- TCP Segment
    |
    |-- TCP Header
    |   Source Port: 54231
    |   Destination Port: 4000
    |
    |-- Application Data
        HTTP POST /login
```

The IP packet carries the TCP segment across the network.

### 6. Why does the Network Layer use IP addresses?

The **Network Layer (Layer 3)** uses IP addresses to identify source and destination devices logically and to route packets between different networks.

Its responsibilities include:

- Logical addressing.
- Packet forwarding and routing.
- Identifying the destination network.
- Supporting communication across interconnected networks.

**Example:**

```text
Source IP:      192.168.0.5
Destination IP: 142.3.4.1
```

A router examines the destination IP address and its routing table to determine the appropriate next hop.

Unlike MAC addresses, IP addresses support communication across different networks.

### 7. Why does the Data Link Layer use MAC addresses?

The **Data Link Layer (Layer 2)** uses MAC addresses to identify network interfaces for frame delivery within a local network segment or VLAN.

Its responsibilities include:

- Framing network-layer packets.
- Local network delivery.
- MAC addressing.
- Error detection using mechanisms such as Ethernet FCS.

**Example:**

```text
Ethernet Frame
|
|-- Source MAC:      MAC-A
|-- Destination MAC: MAC-B
|
|-- Payload: IP Packet
|-- Trailer: FCS
```

A Layer 2 switch examines destination MAC addresses and uses its MAC address table to forward frames to the appropriate port.

**Important:** MAC addresses are used for local-link delivery. When a packet passes through a router, the Layer 2 frame is replaced with a new frame for the next link.

### 8. What is the difference between a switch and a router?

A switch and a router connect devices and networks, but they operate primarily at different OSI layers.

| Switch                                               | Router                                  |
| ---------------------------------------------------- | --------------------------------------- |
| Primarily operates at Layer 2.                       | Primarily operates at Layer 3.          |
| Forwards Ethernet frames using MAC addresses.        | Forwards IP packets using IP addresses. |
| Uses a MAC address table.                            | Uses a routing table.                   |
| Connects devices within a LAN or VLAN.               | Connects different IP networks.         |
| Does not normally route traffic between IP networks. | Routes traffic between IP networks.     |

**Example:**

- A switch forwards a frame from one computer to another within the same LAN.
- A router forwards an IP packet from a private home network toward the internet.

Some network devices are multilayer switches and can perform both Layer 2 switching and Layer 3 routing.

### 9. What is encapsulation?

**Encapsulation** is the process of adding protocol-specific headers, and sometimes trailers, to application data as it moves down the networking layers on the sending device.

Each layer adds the information required for its communication responsibilities.

**Encapsulation process:**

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
Ethernet Frame
       |
       v
Bits
```

**Example:**

When a browser sends an HTTP request:

1. The Application Layer produces HTTP data.
2. The Transport Layer adds a TCP header, creating a TCP segment.
3. The Network Layer adds an IP header, creating an IP packet.
4. The Data Link Layer adds an Ethernet header and trailer, creating a frame.
5. The Physical Layer transmits the bits over the medium.

### 10. What is decapsulation?

**Decapsulation** is the reverse process of encapsulation. It occurs on the receiving device as data moves up the networking layers.

Each layer processes and removes its corresponding protocol information before passing the remaining payload to the next layer.

**Decapsulation process:**

```text
Received Bits
       |
       v
Ethernet Frame
       |
       v
IP Packet
       |
       v
TCP Segment
       |
       v
Application Data
       |
       v
HTTP Request
```

**Example:**

When a Node.js server receives an HTTP request:

1. The Physical Layer receives signals and reconstructs bits.
2. The Data Link Layer processes the Ethernet frame.
3. The Network Layer processes the IP packet.
4. The Transport Layer processes the TCP segment and delivers data to the appropriate socket.
5. The application receives the data and its HTTP server implementation parses the HTTP request.

The Node.js application can then process the request.

### 11. Why do MAC addresses change when a packet passes through a router?

MAC addresses change because MAC addressing is used for local-link delivery, not end-to-end communication across different networks.

When a router receives a frame:

1. It processes the incoming Layer 2 frame.
2. It extracts and examines the IP packet.
3. It checks the destination IP address and routing table.
4. It selects the outgoing network interface and next hop.
5. It creates a new Layer 2 frame using the appropriate source and destination MAC addresses for the outgoing link.

**Example:**

```text
Incoming Frame:
Source MAC:      MAC-A
Destination MAC: MAC-R1

        |
        v
      Router
        |
        v

Outgoing Frame:
Source MAC:      MAC-R2
Destination MAC: MAC-B
```

The IP packet is forwarded, but its Layer 2 frame is replaced.

**Important:** The source and destination IP addresses generally remain unchanged across routers, unless a function such as NAT modifies them. The MAC addresses are updated for each routed link.

### 12. Does a router always perform NAT?

No. A router does not always perform NAT (Network Address Translation).

**Routing** and **NAT** are separate networking functions:

- Routing determines where an IP packet should be forwarded.
- NAT modifies IP address information in packet headers.

A router can forward packets between networks without modifying their IP addresses.

**Example:**

- A home router commonly performs NAT to allow multiple private-network devices to share a public IPv4 address.
- An enterprise router can route traffic between networks without NAT.
- Some routers perform NAT, while others only perform routing.

NAT is an optional function, not an inherent requirement of Layer 3 routing.

### 13. How does a router's source NAT operation affect a private source IP address?

**Source NAT (SNAT)** modifies the source IP address of an outgoing packet, usually replacing a private IP address with a public IP address.

This allows devices using private IPv4 addresses to communicate with external networks through a public IP address.

**Example:**

Before SNAT:

```text
Source IP:      192.168.0.5
Destination IP: 142.3.4.1
```

After SNAT:

```text
Source IP:      203.0.113.10
Destination IP: 142.3.4.1
```

The router may also modify the source port. When address and port translation are used together, it is commonly called **PAT (Port Address Translation)** or NAT overload.

The router maintains translation state so that returning traffic can be mapped back to the correct internal device and connection.

### 14. How does the operating system deliver received TCP data to the correct application?

The operating system uses its TCP/IP networking stack and socket mechanism to deliver received TCP data to the correct application.

The process is:

1. The network interface receives the incoming frame.
2. The operating system processes the IP packet.
3. The TCP layer validates and processes the TCP segment.
4. TCP uses connection information, including source and destination IP addresses and port numbers, to identify the appropriate socket.
5. The operating system places received data into the socket's receive buffer.
6. The application reads the data through its socket interface.

**Example:**

Suppose a Node.js server is listening on TCP port `4000`.

```text
Client:
Source Port:      54231
Destination Port: 4000

Server:
Listening Port:   4000
```

The operating system delivers the received TCP stream to the socket associated with that connection.

Node.js reads the data and its HTTP server implementation parses the HTTP request.

**Important:** A destination port alone does not uniquely identify every TCP connection. The operating system uses the connection's protocol and socket information, including the address and port tuple.

### 15. How does the OSI model map to the TCP/IP model?

The OSI model has seven layers, while the commonly used four-layer TCP/IP model groups some OSI layers together.

| OSI Model       | TCP/IP Model          | Main Responsibility                                     |
| --------------- | --------------------- | ------------------------------------------------------- |
| 7. Application  | Application           | Application protocols and services.                     |
| 6. Presentation | Application           | Data representation, encoding, and encryption concepts. |
| 5. Session      | Application           | Communication session management concepts.              |
| 4. Transport    | Transport             | End-to-end data delivery using TCP or UDP.              |
| 3. Network      | Internet              | Logical addressing and routing using IP.                |
| 2. Data Link    | Network Access / Link | Local frame delivery and MAC addressing.                |
| 1. Physical     | Network Access / Link | Physical transmission of bits.                          |

**Visual mapping:**

```text
OSI Model                 TCP/IP Model

7. Application  ┐
6. Presentation ├------>  Application
5. Session      ┘

4. Transport    -------->  Transport

3. Network      -------->  Internet

2. Data Link    ┐
1. Physical     ┘------>  Network Access / Link
```

**Key difference:**

- The OSI model is a seven-layer conceptual reference model used to understand and describe network communication.
- The TCP/IP model represents the practical protocol architecture used by the internet.

Both models help explain how data moves between applications and network devices, but they organize networking responsibilities differently.

---

**Final Takeaway:**

The OSI model helps us understand network communication as a layered process. On the sending device, data is encapsulated as it moves from the upper layers toward the Physical Layer. On the receiving device, it is decapsulated in reverse order. Switches handle local frame forwarding, routers forward IP packets between networks, and the operating system delivers received transport data to the appropriate application.
