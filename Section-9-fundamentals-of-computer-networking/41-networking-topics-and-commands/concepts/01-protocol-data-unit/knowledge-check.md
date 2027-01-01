## 10. Knowledge Check — Answers

### 1. What is a Protocol Data Unit (PDU)?

A **Protocol Data Unit (PDU)** is the unit of data exchanged between corresponding layers of a network protocol. Each network layer has its own PDU format and terminology.

### 2. Why are PDUs required in network communication?

PDUs provide a standardized way for network layers to organize, identify, and exchange data. They allow different devices and network protocols to communicate by defining what information is transmitted at each layer.

### 3. How many layers are present in the OSI model?

The OSI (Open Systems Interconnection) model has **7 layers**:

1. Physical
2. Data Link
3. Network
4. Transport
5. Session
6. Presentation
7. Application

### 4. What is the PDU at the Application layer?

The PDU at the Application layer is generally called **Data**.

The same term is commonly used for the Presentation and Session layers.

### 5. What is the PDU used by TCP?

TCP (Transmission Control Protocol) uses a **Segment**.

A TCP segment contains application data along with a TCP header, which includes source and destination ports, sequence numbers, acknowledgment numbers, and control flags.

### 6. What is the PDU used by UDP?

UDP (User Datagram Protocol) uses a **Datagram**.

A UDP datagram contains application data and a UDP header with source port, destination port, length, and checksum fields.

### 7. What is the PDU at the Network layer?

The Network layer uses a **Packet**.

For example, an IP packet contains an IP header and payload. The header includes source and destination IP addresses.

### 8. What is the PDU at the Data Link layer?

The Data Link layer uses a **Frame**.

An Ethernet frame typically contains:

- Destination MAC address
- Source MAC address
- EtherType/Length field
- Payload
- Frame Check Sequence (FCS)

### 9. What is the PDU at the Physical layer?

The Physical layer transmits **Bits** (0s and 1s) over a physical transmission medium, such as copper cables, fiber-optic cables, or wireless signals.

### 10. What is encapsulation?

**Encapsulation** is the process of adding protocol-specific headers (and sometimes trailers) to data as it moves down the network layers before transmission.

For example:

```text
Application Data
       ↓
TCP Header + Data
       ↓
IP Header + TCP Segment
       ↓
Ethernet Header + IP Packet + FCS
       ↓
Bits
```

### 11. What is decapsulation?

**Decapsulation** is the reverse process of encapsulation.

When data reaches the receiving device, each network layer processes and removes its corresponding header (and trailer, where applicable) before passing the remaining data to the next higher layer.

### 12. What happens when data moves down the OSI model?

As data moves down the OSI model:

1. The Application layer generates application data.
2. The Presentation and Session layers handle their respective functions.
3. The Transport layer adds a TCP or UDP header.
4. The Network layer adds an IP header.
5. The Data Link layer adds a frame header and trailer.
6. The Physical layer transmits the resulting bits over the medium.

This process is called **encapsulation**.

### 13. What information does the Transport layer add to application data?

The Transport layer adds a TCP or UDP header.

Depending on the protocol, this header contains information such as:

- Source port number
- Destination port number
- Segment or datagram length (UDP)
- Sequence number (TCP)
- Acknowledgment number (TCP)
- Control flags (TCP)
- Checksum

This information supports process-to-process communication and, in TCP's case, reliable, ordered data delivery.

### 14. What is the difference between a TCP segment and a UDP datagram?

| TCP Segment                                                    | UDP Datagram                                                  |
| -------------------------------------------------------------- | ------------------------------------------------------------- |
| Used by TCP                                                    | Used by UDP                                                   |
| Connection-oriented                                            | Connectionless                                                |
| Provides reliable, ordered delivery                            | Does not guarantee delivery or ordering                       |
| Uses acknowledgments and retransmissions                       | No built-in acknowledgments or retransmissions                |
| Has a minimum header size of 20 bytes                          | Has a fixed 8-byte header                                     |
| Commonly used for HTTP/HTTPS over TCP, SSH, and file transfers | Commonly used for DNS, streaming, and real-time communication |

**Key difference:** TCP provides reliable, ordered delivery, whereas UDP prioritizes simplicity and low overhead without guaranteeing delivery.

### 15. What information is generally included in an IP packet?

An IP packet generally contains:

**IP Header:**

- Source IP address
- Destination IP address
- Version (IPv4 or IPv6)
- Header length (IPv4)
- Total length (IPv4)
- Time to Live (TTL) in IPv4 or Hop Limit in IPv6
- Protocol field in IPv4 or Next Header in IPv6
- Other control and fragmentation-related information, depending on the IP version

**Payload:**

The data carried by the IP packet, such as a TCP segment, UDP datagram, or ICMP message.

### 16. What is the purpose of an Ethernet frame?

An Ethernet frame provides a structured format for transmitting data over an Ethernet network.

It contains source and destination MAC addresses, identifies the payload type, and includes error-detection information through its Frame Check Sequence (FCS).

### 17. What is the purpose of the Frame Check Sequence (FCS)?

The **Frame Check Sequence (FCS)** is used for error detection in Ethernet frames.

It contains a CRC-32 (Cyclic Redundancy Check) value calculated by the sender. The receiver recalculates the CRC and compares it with the received FCS.

If the values do not match, the frame is considered corrupted and is typically discarded.

**Important:** FCS detects transmission errors; it does not correct them.

### 18. What is the difference between PDU and SDU?

| PDU                                                     | SDU                                                     |
| ------------------------------------------------------- | ------------------------------------------------------- |
| Protocol Data Unit                                      | Service Data Unit                                       |
| Data exchanged between corresponding protocol layers    | Data received from the layer above for processing       |
| Contains the SDU and protocol control information (PCI) | Contains the data passed to a layer from an upper layer |
| Used for communication between peer layers              | Used for communication between adjacent layers          |

**Formula:**

\[
\text{PDU} = \text{SDU} + \text{PCI}
\]

Where:

- **SDU:** Service Data Unit
- **PCI:** Protocol Control Information, such as headers and trailers.

### 19. What is the difference between the OSI model and the TCP/IP model?

| OSI Model                                 | TCP/IP Model                                           |
| ----------------------------------------- | ------------------------------------------------------ |
| Has 7 layers                              | Commonly represented with 4 layers                     |
| Developed by ISO                          | Developed through DARPA/DoD networking research        |
| Primarily a conceptual reference model    | A practical protocol architecture used by the Internet |
| Separates Session and Presentation layers | Includes their functions in the Application layer      |
| Separates Physical and Data Link layers   | Combines them into the Network Access layer            |

**TCP/IP four-layer model:**

1. Application
2. Transport
3. Internet
4. Network Access (Link)

### 20. How does PDU encapsulation work when a browser sends data to a web server?

When a browser sends an HTTP request to a web server, data passes through the network stack using encapsulation.

Consider a browser accessing:

`https://example.com`

The process works as follows:

**Step 1 — Application Layer**

The browser generates an HTTP request.

```http
GET / HTTP/1.1
Host: example.com
```

For HTTPS, HTTP data is protected using TLS before being transmitted over the transport connection.

**Step 2 — Transport Layer**

TCP adds its header, including source and destination port numbers, sequence numbers, and control information.

The destination port is typically **443** for HTTPS over TCP.

```text
TCP Header + TLS Records
```

The resulting PDU is called a **TCP segment**.

**Step 3 — Network Layer**

IP adds its header, including source and destination IP addresses.

```text
IP Header + TCP Segment
```

The resulting PDU is called an **IP packet**.

**Step 4 — Data Link Layer**

Ethernet or another link-layer protocol adds its own header and trailer.

```text
Ethernet Header + IP Packet + FCS
```

The resulting PDU is called a **Frame**.

**Step 5 — Physical Layer**

The frame is transmitted as bits over the network medium.

```text
0 1 0 1 1 0 1 0 ...
```

**Complete encapsulation process:**

```text
Application Layer
       HTTP Data
           ↓
Transport Layer
 TCP Header + Data
           ↓
Network Layer
 IP Header + TCP Segment
           ↓
Data Link Layer
 Ethernet Header + IP Packet + FCS
           ↓
Physical Layer
        Bits
```

**At the receiving web server:**

The reverse process, called decapsulation, takes place. Each layer processes its corresponding protocol information and passes the remaining data upward until the application receives the HTTP request.

**Important networking detail:** Each router removes the incoming link-layer frame and creates a new frame for the next network link. The IP packet is generally forwarded across the route, although some IP header fields, such as TTL in IPv4, change along the way.
