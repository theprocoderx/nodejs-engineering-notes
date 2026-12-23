## 12. Knowledge Check — Answers

### 1. What is the TCP/IP model, and why is it important?

The **TCP/IP (Transmission Control Protocol / Internet Protocol) model** is a networking framework that describes how data is exchanged between devices over interconnected networks, including the internet.

It divides network communication into four layers, each responsible for specific networking functions.

**Why is it important?**

- Provides the foundation for internet communication.
- Defines how different devices and operating systems communicate.
- Enables communication across different types of networks.
- Separates networking responsibilities into manageable layers.
- Helps developers and network engineers understand and troubleshoot network communication.

### 2. How many layers does the TCP/IP model contain?

The commonly used TCP/IP model contains **four layers**:

1. Application Layer
2. Transport Layer
3. Internet Layer
4. Network Access Layer

Each layer performs specific responsibilities and works with the other layers to enable end-to-end communication.

### 3. What are the responsibilities of the Application Layer?

The **Application Layer (Layer 4)** provides network services and communication protocols that applications use to exchange data.

Its responsibilities include:

- Providing application-level communication protocols.
- Defining how applications exchange information.
- Supporting web browsing, email, file transfer, and name resolution.
- Handling application-level data representation and formatting.
- Supporting application-level authentication and session mechanisms.

**Common protocols:**

| Protocol | Purpose                                                  |
| -------- | -------------------------------------------------------- |
| HTTP     | Transfers web resources between clients and servers.     |
| HTTPS    | Provides HTTP communication protected by TLS.            |
| DNS      | Resolves domain names into IP addresses.                 |
| SSH      | Provides secure remote access.                           |
| SMTP     | Transfers email messages.                                |
| FTP      | Transfers files.                                         |
| DHCP     | Automatically provides network configuration to clients. |

### 4. Which OSI layers are combined into the TCP/IP Application Layer?

The TCP/IP Application Layer combines the responsibilities of the following three OSI layers:

- **Layer 7 — Application:** Provides application-level network services.
- **Layer 6 — Presentation:** Handles data representation, encoding, compression, and encryption concepts.
- **Layer 5 — Session:** Manages communication sessions between applications.

The TCP/IP model groups these responsibilities into one broader Application Layer instead of representing them as three separate layers.

### 5. What is the responsibility of the Transport Layer?

The **Transport Layer (Layer 3)** provides process-to-process communication between applications running on different devices.

Its responsibilities include:

- Providing end-to-end transport communication.
- Using source and destination port numbers.
- Segmenting application data when using TCP.
- Supporting multiplexing and demultiplexing.
- Providing reliable and ordered delivery through TCP.
- Supporting connectionless communication through UDP.
- Providing flow control and congestion control through TCP.

**Common protocols:** TCP and UDP.

### 6. What is the difference between TCP and UDP?

TCP and UDP are Transport Layer protocols that provide different methods of delivering application data.

| TCP                                           | UDP                                                           |
| --------------------------------------------- | ------------------------------------------------------------- |
| Connection-oriented.                          | Connectionless.                                               |
| Provides reliable delivery mechanisms.        | Does not provide built-in delivery guarantees.                |
| Provides ordered byte-stream delivery.        | Delivers independent datagrams without guaranteed ordering.   |
| Uses acknowledgments and retransmissions.     | Does not provide built-in acknowledgments or retransmissions. |
| Supports flow control and congestion control. | Does not provide TCP-style flow and congestion control.       |
| Has comparatively more protocol overhead.     | Has a smaller transport header.                               |

**Examples:**

- TCP: HTTP/1.1, HTTP/2, and SSH.
- UDP: DNS queries and many real-time communication applications.
- QUIC: Uses UDP as its underlying transport and is used by HTTP/3.

TCP is suitable when reliable, ordered delivery is required, while UDP is useful when applications need datagram-based communication and can manage delivery behavior themselves.

### 7. What happens during the TCP three-way handshake?

The **TCP three-way handshake** is the process used to establish a TCP connection between a client and a server before normal application data is exchanged.

It consists of three steps:

1. **SYN:** The client sends a connection request to the server.
2. **SYN-ACK:** The server acknowledges the client's request and sends its own synchronization request.
3. **ACK:** The client acknowledges the server's response.

**Diagram:**

```text
        CLIENT                         SERVER
           |                              |
           | -------- SYN --------------> |
           |                              |
           | <----- SYN + ACK ----------- |
           |                              |
           | -------- ACK --------------> |
           |                              |
           |    Connection Established    |
```

After the handshake completes, the TCP connection is established and can carry application data.

### 8. Why does the Transport Layer use port numbers?

The Transport Layer uses port numbers to identify communication endpoints associated with applications and services running on a device.

Port numbers allow the operating system to deliver incoming transport data to the appropriate application socket.

**Example:**

```text
Client                         Server
  |                               |
  | Source Port: 54231            |
  | Destination Port: 4000        |
  |                               |
  +---------- TCP ---------------+
```

In this example:

- `54231` is an illustrative client ephemeral port.
- `4000` is the Node.js server's listening port.

Port numbers range from `0` to `65535`.

### 9. What is the responsibility of the Internet Layer?

The **Internet Layer (Layer 2)** handles logical addressing and routing of packets between different networks.

Its responsibilities include:

- Providing logical IP addressing.
- Routing and forwarding IP packets.
- Identifying source and destination IP addresses.
- Supporting communication across interconnected networks.
- Supporting packet fragmentation in applicable IPv4 scenarios.

**Common protocols:**

- IPv4
- IPv6
- ICMP
- ICMPv6

**Example:**

```text
Source IP:      192.168.31.64
Destination IP: 142.3.4.1
```

A router examines the destination IP address and its routing table to determine the appropriate next hop.

### 10. What is the difference between an IP address and a MAC address?

An IP address and a MAC address operate at different networking layers and serve different purposes.

| IP Address                                               | MAC Address                                                                            |
| -------------------------------------------------------- | -------------------------------------------------------------------------------------- |
| Used at the Internet Layer.                              | Used at the Network Access Layer.                                                      |
| Provides logical addressing.                             | Provides local-link addressing.                                                        |
| Used for routing packets between networks.               | Used for frame delivery within a local network link.                                   |
| Can change depending on network configuration.           | Usually associated with a network interface, although it can be changed or randomized. |
| IPv4 uses 32-bit addresses; IPv6 uses 128-bit addresses. | Ethernet commonly uses 48-bit MAC addresses.                                           |

**Example:**

```text
IP Address:
192.168.31.64

MAC Address:
AA:BB:CC:DD:EE:01
```

**Important:** MAC addresses are used for local-link delivery. When a packet passes through a router, the outgoing Layer 2 frame uses new source and destination MAC addresses appropriate for the next link.

### 11. What is the responsibility of the Network Access Layer?

The **Network Access Layer (Layer 1)** is the lowest layer of the TCP/IP model.

It combines the responsibilities of the OSI Data Link and Physical Layers.

Its responsibilities include:

- Handling local network communication.
- Creating and processing network frames.
- Using MAC addresses for local-link delivery.
- Managing access to the network transmission medium.
- Detecting transmission errors using mechanisms such as Ethernet FCS.
- Transmitting data through wired or wireless media.

**Common technologies and protocols:**

- Ethernet
- Wi-Fi (IEEE 802.11)
- PPP
- ARP (for IPv4 address resolution on applicable local networks)

### 12. What is encapsulation in the TCP/IP model?

**Encapsulation** is the process of adding protocol-specific headers, and sometimes trailers, to application data as it moves down the TCP/IP layers on the sending device.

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
Network Frame
       |
       v
Bits
```

**Example:**

When a browser sends an HTTP request:

1. The Application Layer produces HTTP application data.
2. The Transport Layer adds a TCP header, creating a TCP segment.
3. The Internet Layer adds an IP header, creating an IP packet.
4. The Network Access Layer adds a link-layer header and trailer, creating a frame.
5. The network interface transmits the resulting bits.

### 13. What is decapsulation?

**Decapsulation** is the reverse process of encapsulation. It occurs on the receiving device as data moves from the lower TCP/IP layers toward the Application Layer.

Each layer processes its corresponding protocol information and passes the remaining payload to the next layer.

**Decapsulation process:**

```text
Received Bits
       |
       v
Network Frame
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

1. The Network Access Layer processes the received frame.
2. The Internet Layer processes the IP packet.
3. The Transport Layer processes the TCP segment and delivers the data to the appropriate socket.
4. The Application Layer receives and parses the HTTP request.

The Node.js application can then process the request and generate an HTTP response.

### 14. What are the Protocol Data Units (PDUs) of the TCP/IP layers?

A **Protocol Data Unit (PDU)** is the unit of data handled by a particular networking layer.

Each TCP/IP layer uses a corresponding data unit.

| TCP/IP Layer          | Protocol Data Unit         |
| --------------------- | -------------------------- |
| Application           | Data / Message             |
| Transport             | TCP Segment / UDP Datagram |
| Internet              | IP Packet                  |
| Network Access        | Frame                      |
| Physical transmission | Bits                       |

**Important:** The four-layer TCP/IP model includes physical transmission within its Network Access Layer. Bits are the transmission unit at the physical level, not a separate fifth TCP/IP layer.

### 15. How does the TCP/IP model map to the OSI model?

The OSI model contains seven layers, while the commonly used TCP/IP model contains four layers.

The TCP/IP model combines certain OSI layers into broader functional layers.

| OSI Model       | TCP/IP Model   |
| --------------- | -------------- |
| 7. Application  | Application    |
| 6. Presentation | Application    |
| 5. Session      | Application    |
| 4. Transport    | Transport      |
| 3. Network      | Internet       |
| 2. Data Link    | Network Access |
| 1. Physical     | Network Access |

**Visual mapping:**

```text
OSI Model                  TCP/IP Model

7. Application  ┐
6. Presentation ├------->  Application
5. Session      ┘

4. Transport    -------->  Transport

3. Network      -------->  Internet

2. Data Link    ┐
1. Physical     ┘------->  Network Access
```

The OSI model is primarily a conceptual reference model for understanding and describing network communication, while the TCP/IP model represents the architecture underlying practical internet communication.

### 16. What is the difference between routing and NAT?

**Routing** and **NAT (Network Address Translation)** are separate networking functions.

| Routing                                            | NAT                                                             |
| -------------------------------------------------- | --------------------------------------------------------------- |
| Determines where an IP packet should be forwarded. | Modifies IP address information in packet headers.              |
| Uses routing tables.                               | Uses translation rules and, where applicable, connection state. |
| Connects different IP networks.                    | Translates addresses between network addressing domains.        |
| Does not inherently change IP addresses.           | Changes selected IP addresses.                                  |

**Example:**

A home router can perform both routing and Source NAT.

Before SNAT:

```text
Source IP:      192.168.31.64
Destination IP: 142.3.4.1
```

After SNAT:

```text
Source IP:      Public IPv4 Address
Destination IP: 142.3.4.1
```

The router may also translate the source port. This is commonly called PAT (Port Address Translation).

**Important:** A router does not always perform NAT. It can forward packets between networks without modifying their IP addresses.

### 17. How does a Node.js server receive an HTTP request over TCP/IP?

A Node.js server receives an HTTP request through the operating system's networking stack and its listening socket.

The process is:

1. The browser creates an HTTP request at the Application Layer.
2. TCP establishes a connection with the server's listening port.
3. IP handles packet addressing and routing toward the server.
4. Ethernet or Wi-Fi handles local-link frame delivery.
5. The receiving operating system processes the incoming frame and IP packet.
6. TCP processes the received segments and delivers the data to the appropriate socket.
7. Node.js reads the TCP stream, and its HTTP server implementation parses the HTTP request.
8. The application executes the appropriate request handler and sends an HTTP response.

**Example:**

```text
Browser
   |
   | HTTP Request
   v
TCP Connection
   |
   | Destination Port: 4000
   v
IP Packet Delivery
   |
   v
Network Interface
   |
   v
Operating System
   |
   v
Node.js HTTP Server
   |
   v
HTTP Request Handler
```

**Important:** The Node.js server must be listening on an appropriate network interface and TCP port. The applicable firewall rules must also permit the incoming connection.

### 18. Why might traffic to `localhost` not appear on a physical Wi-Fi interface in Wireshark?

`localhost` refers to the loopback interface of the same device, commonly represented by:

- IPv4: `127.0.0.1`
- IPv6: `::1`

When a browser communicates with a server using `localhost`, the traffic remains within the device's local networking stack rather than travelling through the physical Wi-Fi or Ethernet interface.

Therefore, the traffic may not appear in a capture on the physical network interface.

**Example:**

```text
Browser
   |
   | http://localhost:4000
   v
Loopback Interface
   |
   v
Node.js Server
```

To inspect traffic on a physical network interface, communicate with a server using its LAN IP address from another device on the same network.

For example:

```text
http://192.168.31.64:4000
```

The address above is an example; use the server's actual LAN IP address.

### 19. How does HTTP/3 differ from HTTP/1.1 and HTTP/2 at the transport layer?

HTTP/1.1 and HTTP/2 commonly use TCP, whereas HTTP/3 uses QUIC over UDP.

| HTTP Version | Transport     |
| ------------ | ------------- |
| HTTP/1.1     | TCP           |
| HTTP/2       | TCP           |
| HTTP/3       | QUIC over UDP |

**HTTP/1.1:**

- Uses TCP.
- Supports persistent connections.
- Can experience application-level head-of-line blocking when multiple requests share a connection.

**HTTP/2:**

- Uses TCP.
- Supports multiplexing multiple streams over a single connection.
- TCP packet loss can still cause transport-level head-of-line blocking across streams.

**HTTP/3:**

- Uses QUIC over UDP.
- Supports multiplexed streams.
- Provides stream-level loss isolation, reducing cross-stream head-of-line blocking.
- Integrates TLS 1.3 into the QUIC protocol.

**Important:** HTTP/3 uses UDP as its underlying transport, but QUIC provides reliability, congestion control, and secure connection mechanisms above UDP.

### 20. What is the difference between an HTTP request and a TCP connection?

An **HTTP request** and a **TCP connection** operate at different networking layers and serve different purposes.

| HTTP Request                                                   | TCP Connection                                                                      |
| -------------------------------------------------------------- | ----------------------------------------------------------------------------------- |
| Operates at the Application Layer.                             | Operates at the Transport Layer.                                                    |
| Defines a request for a resource or server operation.          | Provides a communication channel between endpoints.                                 |
| Contains an HTTP method, path, headers, and optionally a body. | Uses TCP connection state, sequence numbers, acknowledgments, and port information. |
| Is interpreted by an HTTP implementation.                      | Is managed by the operating system's TCP networking stack.                          |

**Example:**

```http
POST /login HTTP/1.1
Host: localhost:4000
Content-Type: application/json

{"username":"demo","password":"example"}
```

The HTTP request is application data transmitted through a TCP connection when HTTP/1.1 is used.

One TCP connection can carry multiple HTTP requests, depending on the HTTP version and connection behavior.

**Important:** HTTP/3 is different because it uses QUIC over UDP rather than TCP.

---

### Final Takeaway

The TCP/IP model explains how data travels between applications across interconnected networks.

- The Application Layer defines application-level communication.
- The Transport Layer provides process-to-process communication.
- The Internet Layer handles logical addressing and packet routing.
- The Network Access Layer handles local-link delivery and transmission.

On the sending device, data is encapsulated as it moves down the networking layers. On the receiving device, it is decapsulated as it moves toward the application.

Together, these layers provide the foundation for communication between browsers, Node.js servers, and other internet-connected devices.
