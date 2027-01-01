# 01. Protocol Data Unit (PDU)

## Overview

A **Protocol Data Unit (PDU)** is the unit of data exchanged between entities at a particular layer of a network protocol stack.

Each layer of the OSI model uses its own PDU terminology to describe how data is handled during network communication.

As data moves down the network stack, each layer adds its own protocol information, such as headers and, in some cases, trailers. This process is called **encapsulation**.

At the receiving device, the reverse process takes place, known as **decapsulation**.

Understanding PDUs helps explain how application data travels across a network and how protocols such as TCP, UDP, IP, and Ethernet work together.

## 1. Why Are PDUs Required?

Network communication involves multiple layers, and each layer performs a specific responsibility.

PDUs provide a standard way to describe the data handled by each layer.

They help networking devices and protocols:

- Identify the type of data being transmitted.
- Add protocol-specific control information.
- Manage communication between network devices.
- Identify source and destination information.
- Perform error detection and flow control where supported.
- Deliver data to the appropriate protocol or application.

Each layer processes the data according to its own protocol rules.

## 2. PDU Terminology in the OSI Model

The OSI model contains seven layers. The terminology used for PDUs changes as data moves through the network stack.

| OSI Layer | Layer Name   | PDU                            |
| --------- | ------------ | ------------------------------ |
| 7         | Application  | Data                           |
| 6         | Presentation | Data                           |
| 5         | Session      | Data                           |
| 4         | Transport    | Segment (TCP) / Datagram (UDP) |
| 3         | Network      | Packet                         |
| 2         | Data Link    | Frame                          |
| 1         | Physical     | Bits                           |

**Important:** PDU terminology can vary depending on the protocol. The table represents commonly used networking terminology.

### Layer 7 – Application

The Application layer provides network services to applications.

Examples of application-layer protocols include:

- HTTP
- HTTPS
- DNS
- SMTP
- FTP

At this layer, the PDU is generally called **Data**.

### Layer 6 – Presentation

The Presentation layer handles data representation and transformations, such as:

- Data encoding and decoding.
- Character-set conversion.
- Data serialization.
- Encryption and decryption.

The PDU is called **Data**.

### Layer 5 – Session

The Session layer manages communication sessions between applications.

Its responsibilities include:

- Establishing sessions.
- Maintaining sessions.
- Synchronizing communication.
- Managing session termination.

The PDU is called **Data**.

### Layer 4 – Transport

The Transport layer provides end-to-end communication between applications running on different devices.

Its responsibilities include:

- Segmentation and reassembly.
- Port-based application identification.
- Flow control.
- Error recovery where supported.
- Reliable or connectionless data delivery.

Two commonly used transport protocols are:

**TCP (Transmission Control Protocol)**

TCP uses a PDU called a **Segment**.

TCP provides reliable, connection-oriented communication using acknowledgements, sequence numbers, retransmissions, and flow control.

**UDP (User Datagram Protocol)**

UDP uses a PDU called a **Datagram**.

UDP provides connectionless communication with lower protocol overhead and does not guarantee delivery, ordering, or retransmission.

### Layer 3 – Network

The Network layer handles logical addressing and routing between different networks.

Its responsibilities include:

- Logical addressing using IP addresses.
- Packet forwarding.
- Routing between networks.
- Selecting paths through interconnected networks.

The PDU is called a **Packet**.

Example:

An IPv4 packet contains information such as:

- Source IP address.
- Destination IP address.
- TTL (Time to Live).
- Protocol information.
- Payload.

### Layer 2 – Data Link

The Data Link layer provides communication between devices on the same local network link.

Its responsibilities include:

- Framing.
- MAC addressing.
- Media access control.
- Error detection.

The PDU is called a **Frame**.

An Ethernet frame generally contains:

- Destination MAC address.
- Source MAC address.
- EtherType or Length field.
- Payload.
- Frame Check Sequence (FCS).

### Layer 1 – Physical

The Physical layer is responsible for transmitting raw bits over a physical or wireless medium.

It deals with:

- Electrical signals.
- Optical signals.
- Radio signals.
- Physical transmission media.
- Data transmission rates.

The PDU is called **Bits**.

Bits are represented as binary values:

`0` and `1`

## 3. Understanding Encapsulation

Encapsulation is the process of adding protocol-specific information to data as it moves down the network stack.

Each layer receives data from the layer above and adds its own header or other protocol information.

Consider sending an HTTP request from one computer to a web server.

The simplified process is:

1. The Application layer generates HTTP data.
2. The Transport layer adds a TCP header, creating a TCP segment.
3. The Network layer adds an IP header, creating an IP packet.
4. The Data Link layer adds an Ethernet header and trailer, creating an Ethernet frame.
5. The Physical layer transmits the frame as bits.

### Encapsulation Diagram

```text
Application Layer
        |
        v
   HTTP Data
        |
        v
Transport Layer
        |
        v
[TCP Header][HTTP Data]
        |
        v
Network Layer
        |
        v
[IP Header][TCP Header][HTTP Data]
        |
        v
Data Link Layer
        |
        v
[Ethernet Header][IP Header][TCP Header][HTTP Data][FCS]
        |
        v
Physical Layer
        |
        v
       Bits
```

Each layer adds information required for its own communication responsibilities.

## 4. Understanding Decapsulation

Decapsulation is the reverse process of encapsulation.

When data reaches the receiving device, each network layer processes and removes its corresponding protocol information.

The process works as follows:

1. The Physical layer receives the transmitted bits.
2. The Data Link layer reconstructs the frame and processes its header and trailer.
3. The Network layer processes the IP packet and its addressing information.
4. The Transport layer processes the TCP segment or UDP datagram.
5. The Application layer receives the original application data.

### Decapsulation Diagram

```text
Received Bits
      |
      v
Data Link Layer
      |
      v
Remove Ethernet Header and Trailer
      |
      v
Network Layer
      |
      v
Remove IP Header
      |
      v
Transport Layer
      |
      v
Remove TCP/UDP Header
      |
      v
Application Layer
      |
      v
Original Application Data
```

Decapsulation allows the receiving application to access the original transmitted data.

## 5. Example: Opening a Website

Suppose a user opens:

`https://example.com`

The browser communicates with the web server using networking protocols.

A simplified TCP-based HTTPS communication flow is:

1. The browser generates application data.
2. The Transport layer processes the data using TCP.
3. The Network layer encapsulates the TCP segment inside an IP packet.
4. The Data Link layer encapsulates the IP packet inside a frame.
5. The Physical layer transmits the bits through the network medium.
6. The receiving server performs decapsulation.
7. The server processes the received data and generates a response.

**Note:** Modern HTTPS commonly uses HTTP over TLS over TCP. HTTP/3 uses QUIC over UDP, so not every HTTPS connection uses TCP.

## 6. PDU vs. SDU

Two important networking terms are PDU and SDU.

**SDU (Service Data Unit)** is the data received from an upper layer and passed to a lower layer as input to its service.

**PDU (Protocol Data Unit)** is the resulting protocol data unit formed by adding the protocol information required by that layer.

A simplified relationship is:

```text
        SDU
         |
         v
   Add Protocol Header
         |
         v
        PDU
```

For example, at the TCP layer:

- Data received from the upper layer is the TCP SDU.
- TCP adds its header.
- The resulting TCP PDU is called a TCP segment.

## 7. PDU and the TCP/IP Model

The TCP/IP model is commonly represented using four layers.

| TCP/IP Layer   | Common PDU Terminology |
| -------------- | ---------------------- |
| Application    | Data                   |
| Transport      | Segment / Datagram     |
| Internet       | Packet                 |
| Network Access | Frame / Bits           |

The TCP/IP model combines some responsibilities of the OSI model.

The OSI model is useful for understanding networking concepts, while the TCP/IP model describes the architecture commonly used in real-world Internet communication.

## 8. Important Observations

- PDU terminology depends on the network layer and protocol.
- TCP uses segments, whereas UDP uses datagrams.
- IP uses packets.
- Ethernet uses frames.
- The Physical layer transmits bits.
- Encapsulation adds protocol information.
- Decapsulation processes and removes protocol information.
- Routers primarily process Layer 3 information when forwarding IP packets.
- Switches commonly use Layer 2 frame information for Ethernet forwarding.
- Application data may be divided into multiple transport-layer PDUs.
- Network communication involves multiple protocols working together.

## 9. Key Differences

| PDU      | Layer                              | Description                                    |
| -------- | ---------------------------------- | ---------------------------------------------- |
| Data     | Application, Presentation, Session | Application information                        |
| Segment  | Transport (TCP)                    | TCP protocol data unit                         |
| Datagram | Transport (UDP)                    | UDP protocol data unit                         |
| Packet   | Network                            | IP protocol data unit                          |
| Frame    | Data Link                          | Link-layer protocol data unit                  |
| Bits     | Physical                           | Binary information transmitted over the medium |

## 10. Knowledge Check

1. What is a Protocol Data Unit (PDU)?
2. Why are PDUs required in network communication?
3. How many layers are present in the OSI model?
4. What is the PDU at the Application layer?
5. What is the PDU used by TCP?
6. What is the PDU used by UDP?
7. What is the PDU at the Network layer?
8. What is the PDU at the Data Link layer?
9. What is the PDU at the Physical layer?
10. What is encapsulation?
11. What is decapsulation?
12. What happens when data moves down the OSI model?
13. What information does the Transport layer add to application data?
14. What is the difference between a TCP segment and a UDP datagram?
15. What information is generally included in an IP packet?
16. What is the purpose of an Ethernet frame?
17. What is the purpose of the Frame Check Sequence (FCS)?
18. What is the difference between PDU and SDU?
19. What is the difference between the OSI model and the TCP/IP model?
20. How does PDU encapsulation work when a browser sends data to a web server?

## Conclusion

A Protocol Data Unit represents the data handled by a specific layer of a network protocol stack.

Each layer uses its own protocol information and PDU terminology to perform its communication responsibilities.

Understanding PDUs provides a foundation for learning encapsulation, decapsulation, TCP/IP communication, packet routing, and network troubleshooting.

**Key takeaway:** Data moves through the network stack using different protocol data units: Data, Segment or Datagram, Packet, Frame, and Bits.
