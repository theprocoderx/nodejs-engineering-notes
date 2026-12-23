# Lesson 31 — Understanding the TCP/IP Model

## Overview

The **TCP/IP (Transmission Control Protocol / Internet Protocol) model** is a conceptual networking model that describes how devices communicate over interconnected networks, including the internet.

It defines how application data is prepared, transported, addressed, routed, and transmitted between devices.

The TCP/IP model is commonly represented using four layers:

1. Application Layer
2. Transport Layer
3. Internet Layer
4. Network Access Layer

Each layer performs specific responsibilities and works with the layers above and below it to enable end-to-end communication.

Unlike the OSI model, which contains seven conceptual layers, the TCP/IP model groups networking responsibilities into four broader layers and closely represents the architecture of practical internet communication.

---

## 1. Learning Objectives

By the end of this lesson, you should understand:

- What the TCP/IP model is and why it is used.
- Why the TCP/IP model was developed.
- The responsibilities of its four layers.
- How the four layers work together during network communication.
- The difference between TCP and UDP.
- The roles of IP addresses, MAC addresses, and port numbers.
- How encapsulation and decapsulation work in the TCP/IP model.
- How the TCP/IP model maps to the OSI model.
- How a browser communicates with a Node.js server using TCP/IP.
- How to inspect TCP/IP communication using Wireshark.

---

## 2. What Is the TCP/IP Model?

The TCP/IP model is a networking framework that describes how data is exchanged between devices across interconnected networks.

It provides a structured approach to network communication by dividing the communication process into four layers.

Each layer has a specific responsibility:

| Layer          | Main Responsibility                                              |
| -------------- | ---------------------------------------------------------------- |
| Application    | Provides network services and protocols for applications.        |
| Transport      | Provides end-to-end communication between application processes. |
| Internet       | Handles logical addressing and routing between networks.         |
| Network Access | Handles local network delivery and physical transmission.        |

### Why Is the TCP/IP Model Important?

The TCP/IP model is important because it:

- Provides the foundation for internet communication.
- Defines how different devices and operating systems communicate.
- Supports communication across different types of networks.
- Separates networking responsibilities into manageable layers.
- Allows different networking technologies and protocols to work together.
- Helps developers and network engineers understand and troubleshoot communication problems.

**Practical example:**

When a browser requests a webpage from a remote server, TCP/IP provides the communication mechanisms required to send the request across networks and deliver the response back to the browser.

---

## 3. Four Layers of the TCP/IP Model

The TCP/IP model consists of four layers, arranged from the highest layer to the lowest layer.

```text
+--------------------------------------+
|       4. Application Layer           |
|                                      |
|       HTTP, HTTPS, DNS, SSH, SMTP    |
+--------------------------------------+
|       3. Transport Layer             |
|                                      |
|       TCP, UDP                       |
+--------------------------------------+
|       2. Internet Layer              |
|                                      |
|       IPv4, IPv6, ICMP               |
+--------------------------------------+
|       1. Network Access Layer        |
|                                      |
|       Ethernet, Wi-Fi                |
+--------------------------------------+
```

### Layer 4 — Application Layer

The Application Layer is the highest layer of the TCP/IP model.

It provides network communication services and protocols that applications use to exchange information.

It combines the responsibilities of the following OSI layers:

- Application Layer (Layer 7)
- Presentation Layer (Layer 6)
- Session Layer (Layer 5)

#### Responsibilities

- Provides application-level communication protocols.
- Defines how applications exchange data.
- Supports web browsing, email, file transfer, and name resolution.
- Handles application data representation and protocol-specific formatting.
- Supports application-level authentication and session mechanisms.

#### Common Protocols

| Protocol | Purpose                                                  |
| -------- | -------------------------------------------------------- |
| HTTP     | Transfers web resources between clients and servers.     |
| HTTPS    | Provides HTTP communication protected by TLS.            |
| DNS      | Resolves domain names into IP addresses.                 |
| SSH      | Provides secure remote access.                           |
| SMTP     | Transfers email messages.                                |
| FTP      | Transfers files.                                         |
| DHCP     | Automatically provides network configuration to clients. |

#### Practical Example

When a browser requests a webpage:

```http
GET / HTTP/1.1
Host: example.com
```

The browser uses HTTP, an Application Layer protocol, to communicate with the web server.

In a Node.js application, the HTTP server receives and processes HTTP requests.

**Important:** HTTPS uses TLS to protect HTTP communication. TLS does not map exclusively to the OSI Presentation Layer; it is part of the practical protocol stack used by applications.

---

### Layer 3 — Transport Layer

The Transport Layer provides communication between application processes running on different devices.

It uses port numbers to identify the appropriate application endpoints and supports communication through transport protocols such as TCP and UDP.

#### Responsibilities

- Provides process-to-process communication.
- Uses source and destination port numbers.
- Segments application data for TCP transmission.
- Supports multiplexing and demultiplexing.
- Provides reliability and ordered delivery when TCP is used.
- Supports flow control and congestion control in TCP.
- Supports connectionless communication through UDP.

#### Common Protocols

| Protocol | Characteristics                                                                     |
| -------- | ----------------------------------------------------------------------------------- |
| TCP      | Connection-oriented and provides reliable, ordered byte-stream delivery.            |
| UDP      | Connectionless datagram transport without built-in delivery or ordering guarantees. |

#### TCP (Transmission Control Protocol)

TCP establishes a connection before exchanging application data.

It provides:

- Connection establishment.
- Reliable data delivery.
- Ordered byte-stream delivery.
- Acknowledgments and retransmissions.
- Flow control.
- Congestion control.

**Example:**

HTTP/1.1 and HTTP/2 commonly use TCP for transport.

#### TCP Three-Way Handshake

Before normal application data is exchanged, TCP establishes a connection using a three-way handshake.

```text
        CLIENT                         SERVER
           |                              |
           | -------- SYN --------------> |
           |                              |
           | <----- SYN + ACK ----------- |
           |                              |
           | -------- ACK --------------> |
           |                              |
           |       Connection             |
           |       Established            |
```

The three steps are:

1. SYN — The client requests a TCP connection.
2. SYN-ACK — The server acknowledges the request and responds.
3. ACK — The client acknowledges the server's response.

After the handshake, the connection can carry application data.

#### UDP (User Datagram Protocol)

UDP is a connectionless transport protocol.

Unlike TCP, UDP does not provide built-in:

- Connection establishment.
- Delivery acknowledgments.
- Retransmission of lost datagrams.
- Guaranteed ordering.

UDP has a smaller header and can be useful when low latency and application-controlled delivery are important.

**Examples:**

- DNS queries commonly use UDP.
- Real-time audio and video applications may use UDP.
- HTTP/3 uses QUIC, which operates over UDP.

#### TCP vs UDP

| TCP                                       | UDP                                             |
| ----------------------------------------- | ----------------------------------------------- |
| Connection-oriented.                      | Connectionless.                                 |
| Reliable delivery mechanisms.             | No built-in reliable delivery.                  |
| Ordered byte stream.                      | Independent datagrams.                          |
| Uses acknowledgments and retransmissions. | No built-in acknowledgments or retransmissions. |
| Flow and congestion control.              | No TCP-style flow and congestion control.       |
| More protocol overhead.                   | Smaller protocol header.                        |

**Important:** UDP is not automatically faster in every application. Performance depends on the application, network conditions, and the mechanisms implemented above UDP.

#### Understanding Port Numbers

Port numbers identify transport-layer communication endpoints associated with applications and services.

They range from `0` to `65535`.

Example:

```text
Client                          Server
  |                                |
  | Source Port: 54231             |
  | Destination Port: 4000         |
  |                                |
  +---------- TCP Connection ------+
```

In this example:

- `54231` is an illustrative client ephemeral port.
- `4000` is the Node.js server's listening port.

The operating system uses transport protocol and socket connection information to deliver received data to the appropriate application.

---

### Layer 2 — Internet Layer

The Internet Layer is responsible for logical addressing and routing packets between different networks.

It uses IP addresses to identify source and destination devices and allows packets to travel across interconnected networks.

#### Responsibilities

- Provides logical addressing.
- Handles packet routing and forwarding.
- Supports communication between different networks.
- Determines how packets reach their destinations.
- Supports packet fragmentation in applicable IPv4 scenarios.

#### Common Protocols

| Protocol | Purpose                                                                                   |
| -------- | ----------------------------------------------------------------------------------------- |
| IPv4     | Provides 32-bit logical addressing.                                                       |
| IPv6     | Provides 128-bit logical addressing.                                                      |
| ICMP     | Carries network control and diagnostic messages.                                          |
| ICMPv6   | Provides control and diagnostic functions for IPv6, including Neighbor Discovery support. |

#### Understanding IP Addresses

An IP address identifies a network-layer endpoint and helps routers forward packets toward the destination network.

Example:

```text
Source IP:      192.168.31.64
Destination IP: 142.3.4.1
```

These are illustrative addresses.

The router examines the destination IP address and its routing table to determine the next hop.

#### IPv4 vs IPv6

| IPv4                                         | IPv6                                                              |
| -------------------------------------------- | ----------------------------------------------------------------- |
| Uses 32-bit addresses.                       | Uses 128-bit addresses.                                           |
| Commonly written in dotted-decimal notation. | Written in hexadecimal notation.                                  |
| Example: `192.168.1.10`                      | Example: `2001:db8::10`                                           |
| Supports broadcast.                          | Does not use broadcast; it uses multicast and anycast mechanisms. |
| NAT is commonly used in IPv4 networks.       | NAT is generally not required for normal IPv6 connectivity.       |

#### Understanding Routing

Routing is the process of determining how packets travel from one IP network to another.

Routers use routing tables to select an appropriate outgoing interface and next hop.

Example:

```text
Network A
192.168.31.0/24
       |
       |
    [Router]
       |
       |
Network B
142.3.4.0/24
```

A router can forward packets between these networks based on its routing table.

**Important:** Routing and NAT are different functions. A router does not need to perform NAT to route packets.

---

### Layer 1 — Network Access Layer

The Network Access Layer is the lowest layer of the TCP/IP model.

It combines the responsibilities of the OSI Data Link and Physical Layers.

It handles communication over the local network and the transmission of data through the available network medium.

#### Responsibilities

- Handles local network communication.
- Creates and processes network frames.
- Uses MAC addresses for local-link delivery.
- Provides media access mechanisms.
- Detects transmission errors using mechanisms such as Ethernet FCS.
- Transmits data through wired or wireless network media.

#### Common Technologies and Protocols

| Technology / Protocol | Purpose                                                                       |
| --------------------- | ----------------------------------------------------------------------------- |
| Ethernet              | Provides wired LAN communication.                                             |
| Wi-Fi (IEEE 802.11)   | Provides wireless LAN communication.                                          |
| PPP                   | Provides point-to-point data-link communication.                              |
| ARP                   | Resolves IPv4 addresses to link-layer addresses on applicable local networks. |

#### Understanding MAC Addresses

A MAC address is used for local-link delivery within an Ethernet or Wi-Fi network.

Example:

```text
Source MAC:      AA:BB:CC:DD:EE:01
Destination MAC: AA:BB:CC:DD:EE:02
```

A Layer 2 switch uses destination MAC addresses to forward frames within a LAN or VLAN.

**Important:** MAC addresses are not normally used for end-to-end routing across the internet. When a packet passes through a router, a new Layer 2 frame is created for the outgoing link.

---

## 4. How the TCP/IP Layers Work Together

The four TCP/IP layers work together to deliver data between applications running on different devices.

Consider a browser sending an HTTP request to a Node.js server.

```text
        BROWSER (SOURCE)
                |
                v
      +---------------------+
      |  Application Layer  |
      |                     |
      |  HTTP Request       |
      |  POST /login        |
      +---------------------+
                |
                v
      +---------------------+
      |   Transport Layer   |
      |                     |
      |  TCP Segment        |
      |  Port: 54231 -> 4000|
      +---------------------+
                |
                v
      +---------------------+
      |    Internet Layer   |
      |                     |
      |  IP Packet          |
      |  Source IP          |
      |  Destination IP     |
      +---------------------+
                |
                v
      +---------------------+
      |  Network Access     |
      |                     |
      |  Ethernet Frame     |
      |  MAC Addresses      |
      +---------------------+
                |
                v
          Network Medium
                |
                v
       +--------------------+
       |  Network Access    |
       +--------------------+
                |
                v
       +--------------------+
       |   Internet Layer   |
       +--------------------+
                |
                v
       +--------------------+
       |  Transport Layer   |
       +--------------------+
                |
                v
       +--------------------+
       |  Application Layer |
       |                    |
       |  Node.js Server    |
       +--------------------+
```

The sender moves down through the layers, while the receiver processes the received data from the lower layers toward the Application Layer.

This process is called encapsulation and decapsulation.

---

## 5. Encapsulation in the TCP/IP Model

**Encapsulation** is the process of adding protocol-specific information to application data as it moves down the TCP/IP layers on the sending device.

Each layer adds the information required for its responsibilities.

### Encapsulation Process

```text
+----------------------------------+
| Application Data                 |
| HTTP Request                     |
+----------------------------------+
                 |
                 v
+----------------------------------+
| TCP Header + Application Data    |
| TCP Segment                      |
+----------------------------------+
                 |
                 v
+----------------------------------+
| IP Header + TCP Segment          |
| IP Packet                        |
+----------------------------------+
                 |
                 v
+----------------------------------+
| Link Header + IP Packet + FCS    |
| Network Frame                    |
+----------------------------------+
                 |
                 v
| Bits transmitted over the medium |
```

### Protocol Data Units (PDUs)

Each TCP/IP layer works with a corresponding data unit.

| TCP/IP Layer          | Protocol Data Unit         |
| --------------------- | -------------------------- |
| Application           | Data / Message             |
| Transport             | TCP Segment / UDP Datagram |
| Internet              | IP Packet                  |
| Network Access        | Frame                      |
| Physical transmission | Bits                       |

**Note:** The TCP/IP model has four layers, so the physical transmission of bits is included within the Network Access Layer rather than being a separate fifth TCP/IP layer.

### Example

When a browser sends an HTTP request:

1. The Application Layer produces HTTP application data.
2. The Transport Layer adds a TCP header, creating a TCP segment.
3. The Internet Layer adds an IP header, creating an IP packet.
4. The Network Access Layer adds a link-layer header and trailer, creating a frame.
5. The network interface transmits the resulting bits.

---

## 6. Decapsulation in the TCP/IP Model

**Decapsulation** is the reverse process of encapsulation.

It occurs on the receiving device as data moves from the Network Access Layer toward the Application Layer.

Each layer processes its corresponding protocol information and passes the remaining payload to the next layer.

### Decapsulation Process

```text
+----------------------------------+
| Received Bits                    |
+----------------------------------+
                 |
                 v
+----------------------------------+
| Network Frame                    |
| Process Link Header and FCS      |
+----------------------------------+
                 |
                 v
+----------------------------------+
| IP Packet                        |
| Process IP Header                |
+----------------------------------+
                 |
                 v
+----------------------------------+
| TCP Segment                      |
| Process TCP Header               |
+----------------------------------+
                 |
                 v
+----------------------------------+
| Application Data                 |
| HTTP Request                     |
+----------------------------------+
                 |
                 v
       Node.js HTTP Server
```

### Example

When the Node.js server receives an HTTP request:

1. The Network Access Layer processes the received frame.
2. The Internet Layer processes the IP packet.
3. The Transport Layer processes the TCP segment and delivers the data to the appropriate socket.
4. The Application Layer receives and parses the HTTP request.

The Node.js application can then execute the appropriate request handler.

---

## 7. OSI Model vs TCP/IP Model

The OSI and TCP/IP models both describe network communication through layers, but they organize networking responsibilities differently.

The OSI model has seven layers, whereas the commonly used TCP/IP model has four layers.

### Layer Mapping

| OSI Model       | TCP/IP Model   |
| --------------- | -------------- |
| 7. Application  | Application    |
| 6. Presentation | Application    |
| 5. Session      | Application    |
| 4. Transport    | Transport      |
| 3. Network      | Internet       |
| 2. Data Link    | Network Access |
| 1. Physical     | Network Access |

### Visual Comparison

```text
         OSI MODEL              TCP/IP MODEL

    +------------------+
    | 7. Application   |
    +------------------+
    | 6. Presentation  |
    |                  |       +------------------+
    +------------------+ ----> |                  |
    | 5. Session       |       |   Application    |
    +------------------+       |                  |
                               +------------------+

    +------------------+       +------------------+
    | 4. Transport     | ----> |    Transport     |
    +------------------+       +------------------+

    +------------------+       +------------------+
    | 3. Network       | ----> |     Internet     |
    +------------------+       +------------------+

    +------------------+       +------------------+
    | 2. Data Link     |       |                  |
    +------------------+ ----> | Network Access   |
    | 1. Physical      |       |                  |
    +------------------+       +------------------+
```

### Key Differences

| OSI Model                                                          | TCP/IP Model                                                            |
| ------------------------------------------------------------------ | ----------------------------------------------------------------------- |
| Contains seven layers.                                             | Commonly represented using four layers.                                 |
| Developed as a general reference model.                            | Developed around the TCP/IP protocol suite.                             |
| Separates Application, Presentation, and Session responsibilities. | Combines these responsibilities into the Application Layer.             |
| Separates Data Link and Physical Layers.                           | Combines them into the Network Access Layer.                            |
| Primarily used for conceptual understanding and troubleshooting.   | Describes the architecture underlying practical internet communication. |

**Important:** The TCP/IP model is also described using a five-layer teaching model in some networking resources. In that representation, the Network Access Layer is divided into Data Link and Physical Layers. This lesson uses the four-layer model.

---

## 8. Practical: Browser-to-Node.js Server Communication

Now let's connect the TCP/IP model to a practical Node.js application.

### Objective

Understand how a browser communicates with a Node.js HTTP server using the TCP/IP model.

### Environment

| Component            | Configuration       |
| -------------------- | ------------------- |
| Client               | Web browser         |
| Server               | Node.js HTTP server |
| Application protocol | HTTP                |
| Transport protocol   | TCP                 |
| Server port          | 4000                |
| Network protocol     | IPv4                |
| Network access       | Ethernet / Wi-Fi    |

### Step 1 — Create a Node.js HTTP Server

Create a file named `server.js`.

```javascript
const http = require("node:http");

const HOST = "0.0.0.0";
const PORT = 4000;

const server = http.createServer((req, res) => {
  console.log(`${req.method} ${req.url}`);

  res.writeHead(200, {
    "Content-Type": "text/plain",
  });

  res.end("Hello from the Node.js server!");
});

server.listen(PORT, HOST, () => {
  console.log(`Server running at http://${HOST}:${PORT}`);
});
```

Start the server:

```bash
node server.js
```

Expected output:

```text
Server running at http://0.0.0.0:4000
```

**Explanation:**

- `http.createServer()` creates an HTTP server.
- `0.0.0.0` allows the server to listen on all available IPv4 network interfaces.
- `4000` is the server's listening TCP port.
- `req` contains information about the incoming HTTP request.
- `res` is used to send the HTTP response.

Listening on `0.0.0.0` does not automatically make the server accessible from the internet. Firewall rules and network configuration also matter.

### Step 2 — Verify the Listening Port

Open PowerShell and run:

```powershell
Get-NetTCPConnection -LocalPort 4000 -State Listen


PS C:\Users\user> Get-NetTCPConnection -LocalPort 4000 -State Listen

LocalAddress  LocalPort  RemoteAddress  RemotePort  State  AppliedSetting
------------  ---------  -------------  ----------  -----  --------------
0.0.0.0       4000       0.0.0.0        0           Listen

PS C:\Users\user>
```

You can also use:

```powershell
netstat -ano | findstr :4000

PS C:\Users\user> netstat -ano | findstr :4000
  TCP    0.0.0.0:4000           0.0.0.0:0              LISTENING       21672
  TCP    192.168.31.64:4000     192.168.31.64:64031    TIME_WAIT       0
PS C:\Users\user>

```

These commands help verify that the operating system has a TCP listening socket on port `4000`.

### Step 3 — Send a Request from the Browser

Open the following address in your browser:

```text
http://localhost:4000
```

Expected response:

```text
Hello from the Node.js server!
```

The Node.js terminal should display:

```text
GET /
```

### Step 4 — Understand the TCP/IP Communication

When the browser requests the server:

| TCP/IP Layer   | What Happens                                                     |
| -------------- | ---------------------------------------------------------------- |
| Application    | Browser creates an HTTP GET request.                             |
| Transport      | TCP establishes a connection and carries the HTTP data.          |
| Internet       | IP handles logical addressing and packet delivery.               |
| Network Access | Ethernet or Wi-Fi handles local frame delivery and transmission. |

At the receiving end, the operating system processes the incoming data and delivers the TCP stream to the Node.js server socket.

The Node.js HTTP implementation parses the HTTP request and generates a response.

### Step 5 — Test the HTTP Server Using PowerShell

You can also send an HTTP request using:

```powershell
curl.exe -v http://localhost:4000

PS C:\Users\user> curl.exe -v http://localhost:4000
* Host localhost:4000 was resolved.
* IPv6: ::1
* IPv4: 127.0.0.1
*   Trying [::1]:4000...
*   Trying 127.0.0.1:4000...
* Connected to localhost (127.0.0.1) port 4000
* using HTTP/1.x
> GET / HTTP/1.1
> Host: localhost:4000
> User-Agent: curl/8.13.0
> Accept: */*
>
< HTTP/1.1 200 OK
< Content-Type: text/plain
< Date: Wed, 23 Dec 2026 13:35:55 GMT
< Connection: keep-alive
< Keep-Alive: timeout=5
< Transfer-Encoding: chunked
<
Hello from the Node.js server!* Connection #0 to host localhost left intact
PS C:\Users\user>

```

Expected response body:

```text
Hello from the Node.js server!
```

The verbose output helps inspect the HTTP request and response details.

**Note:** `curl.exe` is used explicitly because PowerShell may define `curl` as an alias for `Invoke-WebRequest`.

---

## 9. Inspecting TCP/IP Communication Using Wireshark

Wireshark allows us to inspect packets and observe how different TCP/IP protocols work.

### Objective

Observe the communication between a browser and the Node.js server.

### Procedure

1. Start the Node.js server on port `4000`.
2. Open Wireshark.
3. Select the network interface carrying the traffic.
4. Start packet capture.
5. Open `http://localhost:4000` in your browser.
6. Stop the capture after the request and response are complete.
7. Apply suitable display filters.

### Useful Wireshark Display Filters

**Filter TCP traffic:**

```wireshark
tcp
```

**Filter traffic using port 4000:**

```wireshark
tcp.port == 4000
```

**Filter HTTP traffic:**

```wireshark
http
```

**Filter IPv4 traffic:**

```wireshark
ip
```

**Filter Ethernet frames:**

```wireshark
eth
```

**Filter TCP connection establishment:**

```wireshark
tcp.flags.syn == 1
```

**Filter TCP retransmissions:**

```wireshark
tcp.analysis.retransmission
```

### What to Observe

| Observation                                 | TCP/IP Layer   |
| ------------------------------------------- | -------------- |
| HTTP request and response                   | Application    |
| TCP handshake, source and destination ports | Transport      |
| Source and destination IP addresses         | Internet       |
| Source and destination MAC addresses        | Network Access |

**Important practical considerations:**

- Traffic to `localhost` uses the loopback interface, so it may not appear on your physical Wi-Fi or Ethernet interface.
- To inspect LAN communication, access the Node.js server using the laptop's actual LAN IPv4 address from another device on the same network.
- For example: `http://192.168.31.64:4000`, if that is the server's current LAN address.
- The Windows Firewall must permit the applicable inbound TCP connection.
- HTTPS encrypts HTTP application data, so Wireshark generally cannot display the plaintext HTTP request without appropriate decryption configuration.
- HTTP/3 uses QUIC over UDP rather than TCP, so its transport behavior differs from HTTP/1.1 and HTTP/2.

---

## 10. Important Networking Concepts

### 10.1 Port Numbers vs IP Addresses vs MAC Addresses

These three addressing mechanisms operate at different networking layers.

| Addressing  | Layer          | Purpose                                                     |
| ----------- | -------------- | ----------------------------------------------------------- |
| Port Number | Transport      | Identifies an application communication endpoint.           |
| IP Address  | Internet       | Identifies a logical network endpoint and supports routing. |
| MAC Address | Network Access | Identifies a local-link interface for frame delivery.       |

**Example:**

```text
Application:
Destination Port: 4000

Internet:
Destination IP: 192.168.31.64

Network Access:
Destination MAC: AA:BB:CC:DD:EE:FF
```

### 10.2 Routing vs Switching

| Routing                         | Switching                              |
| ------------------------------- | -------------------------------------- |
| Primarily Layer 3 forwarding.   | Primarily Layer 2 forwarding.          |
| Uses IP addresses.              | Uses MAC addresses.                    |
| Uses routing tables.            | Uses MAC address tables.               |
| Connects different IP networks. | Connects devices within a LAN or VLAN. |

### 10.3 Routing vs NAT

Routing and NAT are separate operations.

- Routing determines the next hop for a packet.
- NAT modifies IP address information.
- SNAT modifies the source IP address.
- PAT may also translate source port numbers.

A router can route traffic without performing NAT.

### 10.4 TCP Connection vs HTTP Request

These are not the same thing.

- A TCP connection provides a transport communication channel.
- An HTTP request is application-layer data exchanged through that channel.

One TCP connection can carry multiple HTTP requests, depending on the HTTP version and connection behavior.

### 10.5 TCP/IP vs HTTP

TCP/IP provides the underlying networking architecture and transport mechanisms.

HTTP is an Application Layer protocol that defines how web clients and servers exchange requests and responses.

```text
HTTP
 |
 | Application Protocol
 v
TCP (HTTP/1.1 and HTTP/2)
 |
 v
IP
 |
 v
Ethernet / Wi-Fi
```

For HTTP/3:

```text
HTTP/3
 |
 v
QUIC
 |
 v
UDP
 |
 v
IP
 |
 v
Ethernet / Wi-Fi
```

---

## 11. Key Takeaways

- The TCP/IP model is commonly represented using four layers.
- The Application Layer provides protocols and services for applications.
- The Transport Layer supports process-to-process communication through TCP and UDP.
- TCP provides reliable, ordered byte-stream delivery.
- UDP provides connectionless datagram delivery without built-in reliability guarantees.
- The Internet Layer handles logical addressing and routing using IP.
- The Network Access Layer handles local-link delivery and physical transmission.
- Port numbers identify transport communication endpoints.
- IP addresses support logical addressing and routing.
- MAC addresses support local-link frame delivery.
- Encapsulation occurs as data moves down the sending device's networking stack.
- Decapsulation occurs as received data moves up the receiving device's networking stack.
- The TCP/IP model groups the seven OSI layers into four broader layers.
- TCP/IP is fundamental to practical internet communication.

---

## 12. Knowledge Check

1. What is the TCP/IP model, and why is it important?
2. How many layers does the TCP/IP model contain?
3. What are the responsibilities of the Application Layer?
4. Which OSI layers are combined into the TCP/IP Application Layer?
5. What is the responsibility of the Transport Layer?
6. What is the difference between TCP and UDP?
7. What happens during the TCP three-way handshake?
8. Why does the Transport Layer use port numbers?
9. What is the responsibility of the Internet Layer?
10. What is the difference between an IP address and a MAC address?
11. What is the responsibility of the Network Access Layer?
12. What is encapsulation in the TCP/IP model?
13. What is decapsulation?
14. What are the Protocol Data Units (PDUs) of the TCP/IP layers?
15. How does the TCP/IP model map to the OSI model?
16. What is the difference between routing and NAT?
17. How does a Node.js server receive an HTTP request over TCP/IP?
18. Why might traffic to `localhost` not appear on a physical Wi-Fi interface in Wireshark?
19. How does HTTP/3 differ from HTTP/1.1 and HTTP/2 at the transport layer?
20. What is the difference between an HTTP request and a TCP connection?

---

## Developer / Website Links

**Developer:** ProCoderX

- **GitHub:** https://github.com/theprocoderx
- **LinkedIn:** https://www.linkedin.com/in/procoderx/
- **Website:** https://procoderx.com
- **Additional Learning Resource:** https://procodrr.com
