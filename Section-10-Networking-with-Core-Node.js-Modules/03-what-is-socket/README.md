# Lesson 03: What Is a Socket?

## Overview

A **socket** is a communication endpoint that allows two applications or processes to exchange data over a network.

In network programming, a socket provides an interface between an application and the transport layer. It enables applications to send and receive data using transport protocols such as TCP and UDP.

In this experiment, we explore how sockets work in Node.js using the built-in `node:dgram` module. We create a UDP server on a Windows laptop and communicate with it from an Android mobile device using Termux.

We also investigate the networking differences between Windows, Ubuntu running under WSL2, and an Android device. Finally, we inspect the actual UDP communication using Wireshark.

## Learning Objectives

- Understand what a network socket is and why it is required.
- Understand the relationship between IP addresses, port numbers, and sockets.
- Learn the difference between TCP and UDP sockets.
- Create UDP sockets using Node.js `node:dgram`.
- Understand UDP socket methods and events.
- Establish UDP communication between two devices on a local network.
- Understand how a server identifies and responds to a client's endpoint.
- Investigate WSL2 networking limitations.
- Inspect UDP request and response packets using Wireshark.
- Understand packet headers, payload sizes, and observed response time.

## Development Environment

| Component            | Details                              |
| -------------------- | ------------------------------------ |
| Operating System     | Windows 10                           |
| Windows Build        | `19045.6466`                         |
| Server Environment   | Native Windows host through Git Bash |
| Linux Environment    | Ubuntu on WSL2                       |
| Client Environment   | Android using Termux                 |
| Runtime              | Node.js                              |
| Programming Language | JavaScript (ES Modules)              |
| Networking Module    | `node:dgram`                         |
| Transport Protocol   | UDP                                  |
| Network Interface    | `WiFi 2` USB NIC                     |
| Network Subnet       | `192.168.31.0/24`                    |

### Network Topology

| Property    | Windows Server      | Android Client                    |
| ----------- | ------------------- | --------------------------------- |
| IP Address  | `192.168.31.64`     | `192.168.31.155`                  |
| MAC Address | `90:de:80:dc:0e:bf` | `92:13:6f:24:fa:47`               |
| Port        | `4000`              | `52856` (observed ephemeral port) |
| Protocol    | UDP                 | UDP                               |
| Role        | Server              | Client                            |

Ubuntu WSL2 internal IP observed during the experiment:

```text
172.22.49.134
```

## 1. What Is a Socket?

A socket is an endpoint of communication between two applications over a network.

It provides applications with an interface to exchange data without requiring them to manage the underlying network transmission details directly.

A network socket endpoint is commonly associated with:

- **IP Address:** Identifies the host or network interface.
- **Port Number:** Identifies the application endpoint on that host.
- **Transport Protocol:** Defines how data is transmitted, such as TCP or UDP.

For example:

```text
192.168.31.64:4000
```

This represents an endpoint using IP address `192.168.31.64` and port `4000`.

In our experiment:

```text
Windows Laptop (UDP Server)
192.168.31.64:4000
          |
          | UDP communication
          |
Android Mobile (UDP Client)
192.168.31.155:52856
```

The server listens on port `4000`, while the mobile client uses an automatically assigned ephemeral source port.

## 2. Why Do We Need Sockets?

Applications need a mechanism to communicate with other applications running on the same machine or on remote devices.

Sockets provide that communication interface.

Examples:

- Web browsers communicate with web servers using sockets.
- Chat applications use sockets to exchange messages.
- Online games use sockets to communicate between clients and game servers.
- File-transfer applications use sockets to transfer data.
- Node.js servers use sockets to receive and respond to network requests.

Sockets provide the programming interface that applications use to communicate through transport protocols.

## 3. Types of Network Sockets

The two commonly used socket types are TCP sockets and UDP sockets.

### TCP Socket

TCP (Transmission Control Protocol) provides connection-oriented communication.

Before exchanging application data, TCP establishes a connection using a three-way handshake.

Characteristics:

- Connection-oriented communication.
- Reliable data delivery.
- Maintains data ordering.
- Uses acknowledgements and retransmissions.
- Provides flow control and congestion control.
- Transfers data as a continuous byte stream.

Examples include HTTP/1.1 and HTTPS over TCP.

### UDP Socket

UDP (User Datagram Protocol) provides connectionless communication.

It sends independent datagrams without establishing a connection through a handshake.

Characteristics:

- Connectionless communication.
- No built-in delivery guarantee.
- No built-in ordering guarantee.
- No TCP-style retransmission mechanism.
- Lower protocol overhead.
- Transfers data as individual datagrams.

Examples include DNS queries and certain real-time communication applications.

### TCP vs UDP Sockets

| Feature        | TCP Socket          | UDP Socket             |
| -------------- | ------------------- | ---------------------- |
| Communication  | Connection-oriented | Connectionless         |
| Handshake      | Required            | Not required           |
| Reliability    | Built-in            | Not guaranteed         |
| Data ordering  | Maintained          | Not guaranteed         |
| Retransmission | Supported           | Not built in           |
| Data format    | Byte stream         | Datagrams              |
| Typical use    | Web, file transfer  | DNS, real-time traffic |

**Important:** UDP sockets can send and receive messages between two endpoints, but UDP itself does not establish a connection like TCP.

## 4. Understanding a UDP Socket in Node.js

Node.js provides the built-in `node:dgram` module for UDP socket programming.

Import the module:

```javascript
import dgram from "node:dgram";
```

Create an IPv4 UDP socket:

```javascript
const socket = dgram.createSocket("udp4");
```

Here:

- `dgram` is the Node.js UDP module.
- `createSocket()` creates a UDP socket.
- `"udp4"` specifies IPv4 communication.

The socket object provides methods and events for sending and receiving UDP datagrams.

### Important Socket Methods

| Method                 | Purpose                           |
| ---------------------- | --------------------------------- |
| `dgram.createSocket()` | Creates a UDP socket.             |
| `socket.bind()`        | Binds the socket to a local port. |
| `socket.send()`        | Sends a UDP datagram.             |
| `socket.address()`     | Returns the local socket address. |
| `socket.close()`       | Closes the socket.                |

### Important Socket Events

| Event       | Purpose                                   |
| ----------- | ----------------------------------------- |
| `message`   | Emitted when a datagram is received.      |
| `listening` | Emitted when the socket starts listening. |
| `error`     | Emitted when a socket error occurs.       |
| `close`     | Emitted when the socket is closed.        |

## 5. Investigating the WSL2 Networking Problem

Initially, our objective was to run a UDP server inside Ubuntu running under WSL2 and communicate with it from an Android device using Termux.

However, the connection was not established using Ubuntu's internal IP address.

### Understanding the Network Configuration

Our Ubuntu environment was running under WSL2.

WSL2 uses a virtualized networking environment. Its internal IP address is different from the Windows host's LAN IP address.

Our observed network configuration was:

```text
Windows Laptop:
192.168.31.64

Ubuntu WSL2:
172.22.49.134

Android Mobile:
192.168.31.155
```

The Windows laptop and Android mobile were connected to the same Wi-Fi network.

However, Ubuntu's WSL2 internal IP belonged to a separate virtual network.

### Why Did the Connection Fail?

On our Windows 10 build `19045.6466`, WSL2 did not support the `networkingMode=mirrored` configuration used in newer Windows environments.

The environment therefore continued using NAT-based networking.

In this configuration, incoming LAN UDP packets addressed to the Windows host are not automatically forwarded to the UDP server running inside the WSL2 virtual machine.

The mobile device could reach the Windows host's LAN address, but that did not automatically make the Ubuntu internal address directly reachable.

### Our Solution

Instead of continuing with WSL2 port forwarding and NAT troubleshooting, we ran the Node.js UDP server natively on the Windows host through Git Bash.

We used the Windows laptop's LAN IP address:

```text
192.168.31.64
```

This allowed the Android device to communicate directly with the Windows-hosted UDP server over the local network.

**Observation:** This experiment demonstrated how virtualization and network address translation can affect communication between physical devices and applications running inside a virtualized environment.

## 6. Testing Network Connectivity Using Ping

Before testing UDP communication, we checked whether the mobile device could reach the Windows laptop.

From Termux, we initially executed:

```bash
ping -c 3 192.168.31.64
```

The first attempt failed:

```text
PING 192.168.31.64 (192.168.31.64) 56(84) bytes of data.

--- 192.168.31.64 ping statistics ---
3 packets transmitted, 0 received, 100% packet loss, time 2043ms
```

We executed the same command again:

```bash
ping -c 3 192.168.31.64
```

This time, the laptop responded successfully:

```text
PING 192.168.31.64 (192.168.31.64) 56(84) bytes of data.
64 bytes from 192.168.31.64: icmp_seq=1 ttl=128 time=4.40 ms
64 bytes from 192.168.31.64: icmp_seq=2 ttl=128 time=4.58 ms
64 bytes from 192.168.31.64: icmp_seq=3 ttl=128 time=5.45 ms

--- 192.168.31.64 ping statistics ---
3 packets transmitted, 3 received, 0% packet loss, time 2005ms

rtt min/avg/max/mdev = 4.402/4.812/5.454/0.463 ms
```

### Observation

The first ping attempt received no response, but the subsequent attempt succeeded.

The successful test confirmed IP-level reachability between the mobile device and Windows laptop.

The observed average round-trip time was:

```text
4.812 ms
```

**Note:** Ping uses ICMP, not UDP. Successful ping does not independently verify that a particular UDP port is accessible.

## 7. Configuring Windows Firewall

We created temporary inbound firewall rules to allow the traffic required by the experiment.

| Firewall Rule  | Purpose                                            |
| -------------- | -------------------------------------------------- |
| `UDP Lab 4000` | Allows inbound UDP traffic on port `4000`.         |
| `ICMPv4 Lab`   | Allows inbound IPv4 ICMP traffic for ping testing. |

These rules were configured for the lab environment to allow the mobile device to reach the Windows-hosted UDP server and perform ICMP connectivity tests.

## 8. Creating the UDP Server on the Laptop

We created `app.js` in the lesson directory.

The server creates an IPv4 UDP socket, listens on port `4000`, receives messages from clients, and sends a response to the sender.

### app.js

```javascript
import dgram from "node:dgram";

const socket = dgram.createSocket("udp4");

socket.on("message", (message, remoteAddress) => {
  console.log(message.toString());
  console.log(remoteAddress);

  socket.send(
    "Message received successfully on server.",
    remoteAddress.port,
    remoteAddress.address,
    (err) => {
      if (err) console.error("Reply error:", err);
    },
  );
});

socket.bind({ port: 4000 }, () => {
  console.log(socket.address());
  const address = socket.address();
  console.log(`Listening on port ${address.port}`);
});
```

### Code Explanation

**1. Import the UDP module**

```javascript
import dgram from "node:dgram";
```

Imports Node.js's built-in UDP networking module.

**2. Create a UDP socket**

```javascript
const socket = dgram.createSocket("udp4");
```

Creates an IPv4 UDP socket.

**3. Listen for incoming messages**

```javascript
socket.on("message", (message, remoteAddress) => {
```

The `message` event is emitted whenever a UDP datagram arrives.

It provides two arguments:

- `message`: The received data as a Buffer.
- `remoteAddress`: Information about the remote sender.

**4. Convert the received Buffer into a string**

```javascript
console.log(message.toString());
```

Converts the incoming Buffer into readable text.

**5. Display the sender's information**

```javascript
console.log(remoteAddress);
```

Displays the remote IP address, port, address family, and message size.

**6. Send a response to the sender**

```javascript
socket.send(
  "Message received successfully on server.",
  remoteAddress.port,
  remoteAddress.address,
  (err) => {
    if (err) console.error("Reply error:", err);
  },
);
```

The server sends a response to the same IP address and port from which the original datagram arrived.

The server does not need to know the client's source port in advance. It obtains this information from `remoteAddress`.

**7. Bind the socket to port 4000**

```javascript
socket.bind({ port: 4000 }, () => {
  console.log(socket.address());
  const address = socket.address();
  console.log(`Listening on port ${address.port}`);
});
```

The `bind()` method associates the socket with local port `4000`.

The server output is:

```text
{ address: '0.0.0.0', family: 'IPv4', port: 4000 }
Listening on port 4000
```

Here, `0.0.0.0` indicates that the socket is bound to all available local IPv4 interfaces.

## 9. Creating the UDP Client on Android Using Termux

Next, we created a UDP client on the Android device.

We used Termux to execute the Node.js client application.

### client.js

```javascript
import dgram from "node:dgram";

const socket = dgram.createSocket("udp4");
const SERVER_HOST = "192.168.31.64";
const SERVER_PORT = 4000;

socket.on("message", (message, remoteAddress) => {
  console.log("Reply: ", message.toString());
  console.log("From: ", remoteAddress);
  socket.close();
});

socket.on("error", (err) => {
  console.error("Socket error: ", err);
  socket.close();
});

socket.send("Hello From Termux", SERVER_PORT, SERVER_HOST, (err) => {
  if (err) {
    console.log("Send Failed: ", err);
    socket.close();
    return;
  }

  console.log(`Sent to ${SERVER_HOST}: ${SERVER_PORT}`);
});
```

### Code Explanation

**1. Import the UDP module**

```javascript
import dgram from "node:dgram";
```

Imports the Node.js UDP module.

**2. Create a UDP socket**

```javascript
const socket = dgram.createSocket("udp4");
```

Creates an IPv4 UDP socket on the mobile device.

**3. Define the server endpoint**

```javascript
const SERVER_HOST = "192.168.31.64";
const SERVER_PORT = 4000;
```

Specifies the Windows laptop's LAN IP address and the UDP server port.

**4. Receive the server response**

```javascript
socket.on("message", (message, remoteAddress) => {
  console.log("Reply: ", message.toString());
  console.log("From: ", remoteAddress);
  socket.close();
});
```

The client listens for the server's response.

After receiving the response, it displays the message and sender information, then closes its socket.

**5. Handle socket errors**

```javascript
socket.on("error", (err) => {
  console.error("Socket error: ", err);
  socket.close();
});
```

Handles socket errors and closes the client socket.

**6. Send a message to the server**

```javascript
socket.send("Hello From Termux", SERVER_PORT, SERVER_HOST, (err) => {
```

Sends a UDP datagram containing `Hello From Termux` to:

```text
192.168.31.64:4000
```

The operating system automatically assigns an ephemeral source port because we did not explicitly bind the client socket.

**7. Handle the send callback**

```javascript
if (err) {
  console.log("Send Failed: ", err);
  socket.close();
  return;
}

console.log(`Sent to ${SERVER_HOST}: ${SERVER_PORT}`);
```

Handles an error reported by the local send operation or logs that the send operation completed.

A successful send callback does not guarantee that the remote server received the datagram.

## 10. Running the UDP Server and Client

### Step 1: Start the server on the laptop

Open the Windows-hosted development terminal and navigate to the lesson directory.

Run:

```bash
node app.js
```

Expected output:

```text
{ address: '0.0.0.0', family: 'IPv4', port: 4000 }
Listening on port 4000
```

The server is now listening for incoming UDP datagrams on port `4000`.

### Step 2: Run the client on Android

Open Termux and navigate to the directory containing `client.js`.

Run:

```bash
node client.js
```

The client sends a UDP datagram to the laptop.

### Step 3: Observe the laptop output

The server receives the message:

```text
anant@procoderx:03-what-is-socket (main)$ node app.js

{ address: '0.0.0.0', family: 'IPv4', port: 4000 }
Listening on port 4000

Hello from Termux
{
  address: '192.168.31.155',
  family: 'IPv4',
  port: 52856,
  size: 17
}
```

This confirms that the server received the datagram from the mobile device.

The remote address object contains:

| Property  | Value            | Meaning                        |
| --------- | ---------------- | ------------------------------ |
| `address` | `192.168.31.155` | Mobile device IP               |
| `family`  | `IPv4`           | Address family                 |
| `port`    | `52856`          | Mobile client's source port    |
| `size`    | `17`             | Received payload size in bytes |

The message `Hello from Termux` contains 17 bytes in UTF-8.

### Step 4: Observe the Termux output

The client receives the server response:

```text
Sent to 192.168.31.64:4000
Reply: Message received successfully on server.
From: {
  address: '192.168.31.64',
  family: 'IPv4',
  port: 4000,
  size: 40
}
```

This confirms that the client received a response from the laptop's UDP server.

The response contains 40 bytes.

## 11. Understanding the Complete Communication Flow

The experiment demonstrates bidirectional UDP datagram exchange between two devices on the same local network.

```text
                 Windows Laptop
                 UDP Server
                 192.168.31.64
                 Port: 4000
                       |
                       |
              Waiting for datagrams
                       |
                       |
                       | 1. Hello From Termux
                       |    UDP datagram
                       |
                       |
                 Android Mobile
                 Termux Client
                 192.168.31.155
                 Source Port: 52856
                       |
                       |
                       | 2. Server receives
                       |    the datagram
                       |
                       |
                 Windows Laptop
                 UDP Server
                       |
                       |
                       | 3. Sends response to
                       |    192.168.31.155:52856
                       |
                       |
                 Android Mobile
                 Termux Client
                       |
                       |
                       | 4. Receives server reply
                       |
                       v
                 Socket closed
```

### Communication Sequence

1. The laptop creates a UDP socket using `dgram.createSocket("udp4")`.
2. The laptop binds the socket to port `4000`.
3. The mobile device creates its own UDP socket.
4. The mobile client sends `Hello From Termux` to `192.168.31.64:4000`.
5. The operating system assigns an ephemeral source port to the mobile client.
6. The laptop receives the datagram and emits the `message` event.
7. The server extracts the sender's IP address and source port from `remoteAddress`.
8. The server sends a response to the mobile device's endpoint.
9. The mobile client receives the response.
10. The mobile client closes its socket.

## 12. Understanding the Socket Endpoints

Based on our experiment, the two endpoints can be represented as follows:

| Property    | Laptop Server   | Mobile Client    |
| ----------- | --------------- | ---------------- |
| Device      | Windows Laptop  | Android Mobile   |
| IP Address  | `192.168.31.64` | `192.168.31.155` |
| Port        | `4000`          | `52856`          |
| Protocol    | UDP             | UDP              |
| Socket Type | IPv4 UDP        | IPv4 UDP         |
| Role        | Server          | Client           |

The complete communication can be represented as:

```text
192.168.31.155:52856
        |
        | UDP Datagram
        v
192.168.31.64:4000
        |
        | UDP Response
        v
192.168.31.155:52856
```

The server does not need to know the client's source port in advance.

It obtains the sender's endpoint from the `remoteAddress` argument of the `message` event.

This is one of the important concepts demonstrated by this experiment.

## 13. Important Observation: UDP Socket vs UDP Connection

Although we successfully exchanged messages in both directions, we did not establish a connection in the TCP sense.

UDP is connectionless.

The client sends a datagram to the server, and the server sends another datagram back to the client.

There is no TCP-style three-way handshake or built-in connection state maintained by UDP.

Node.js UDP sockets also support `socket.connect()`, but this does not establish a TCP-style connection. It associates the UDP socket with a default remote endpoint and restricts its communication to that peer.

For this experiment, we used `socket.send()` directly with the destination IP address and port.

## 14. Wireshark Analysis: UDP Socket Communication

To inspect the actual UDP communication between the Android mobile client and Windows laptop server, we captured network traffic using Wireshark on the `WiFi 2` interface.

This helped us verify the UDP datagrams exchanged between both devices and inspect their source and destination endpoints, payload sizes, frame sizes, and response time.

### Capture Configuration

| Parameter          | Value              |
| ------------------ | ------------------ |
| Capture Interface  | `WiFi 2`           |
| Display Filter     | `udp.port == 4000` |
| Client IP          | `192.168.31.155`   |
| Server IP          | `192.168.31.64`    |
| Server UDP Port    | `4000`             |
| Transport Protocol | UDP                |

**Wireshark display filter:**

```wireshark
udp.port == 4000
```

This filter displays UDP packets where either the source or destination port is `4000`.

### 14.1 UDP Probe: Mobile to Laptop

During the capture, we observed an additional UDP packet.

**Frame 28755:**

| Field               | Value               |
| ------------------- | ------------------- |
| Source IP           | `192.168.31.155`    |
| Source Port         | `57287`             |
| Destination IP      | `192.168.31.64`     |
| Destination Port    | `4000`              |
| Protocol            | UDP                 |
| UDP Payload         | 17 bytes            |
| Ethernet Frame Size | 59 bytes            |
| Payload             | `Hello from Termux` |

The packet direction was:

```text
192.168.31.155:57287
        |
        | UDP Datagram
        | Payload: 17 bytes
        v
192.168.31.64:4000
```

This packet used source port `57287`, which is different from the source port `52856` observed in the successful request.

This demonstrates that separate UDP socket instances or executions can use different ephemeral source ports.

### 14.2 UDP Request: Mobile to Laptop

The Android Termux client sent:

```text
Hello from Termux
```

**Packet details:**

| Field               | Value            |
| ------------------- | ---------------- |
| Source IP           | `192.168.31.155` |
| Source Port         | `52856`          |
| Destination IP      | `192.168.31.64`  |
| Destination Port    | `4000`           |
| Protocol            | UDP              |
| UDP Payload         | 17 bytes         |
| Ethernet Frame Size | 59 bytes         |

**Packet direction:**

```text
192.168.31.155:52856
        |
        | UDP Datagram
        | Payload: 17 bytes
        v
192.168.31.64:4000
```

The packet confirms that the mobile device sent a UDP datagram to the laptop's listening port.

### 14.3 UDP Response: Laptop to Mobile

After receiving the request, the Node.js server sent:

```text
Message received successfully on server.
```

**Packet details:**

| Field               | Value                 |
| ------------------- | --------------------- |
| Source IP           | `192.168.31.64`       |
| Source Port         | `4000`                |
| Destination IP      | `192.168.31.155`      |
| Destination Port    | `52856`               |
| Protocol            | UDP                   |
| UDP Payload         | 40 bytes              |
| Ethernet Frame Size | 82 bytes              |
| Observed RTT        | Approximately 8.13 ms |

**Packet direction:**

```text
192.168.31.64:4000
        |
        | UDP Datagram
        | Payload: 40 bytes
        v
192.168.31.155:52856
```

The server replied to the mobile client's original source port, `52856`.

This matches the Node.js server implementation:

```javascript
socket.send(
  "Message received successfully on server.",
  remoteAddress.port,
  remoteAddress.address,
);
```

The server dynamically uses the client's source port and IP address instead of assuming that the client listens on a predefined port.

### 14.4 Request and Response Comparison

| Parameter           | UDP Request      | UDP Response     |
| ------------------- | ---------------- | ---------------- |
| Source IP           | `192.168.31.155` | `192.168.31.64`  |
| Source Port         | `52856`          | `4000`           |
| Destination IP      | `192.168.31.64`  | `192.168.31.155` |
| Destination Port    | `4000`           | `52856`          |
| UDP Payload Size    | 17 bytes         | 40 bytes         |
| Ethernet Frame Size | 59 bytes         | 82 bytes         |
| Direction           | Mobile → Laptop  | Laptop → Mobile  |

The source and destination endpoints are reversed in the response.

This confirms that the server used the client's original endpoint to send the reply.

### 14.5 Understanding the Observed RTT

Wireshark showed an observed request-to-response time of approximately:

```text
0.008128800 seconds
```

Convert seconds into milliseconds:

```text
0.008128800 × 1000 = 8.1288 ms
```

Therefore:

```text
Observed RTT ≈ 8.13 ms
```

This represents the observed time between the captured request and its corresponding response.

It includes network transit time and server processing time. It should not be interpreted as network transit time alone or as a guaranteed UDP latency.

### 14.6 Understanding Ethernet Frame Sizes

The captured Ethernet frame sizes can be explained using the protocol headers and application payload.

**UDP Request:**

```text
Ethernet Header     = 14 bytes
IPv4 Header         = 20 bytes
UDP Header          =  8 bytes
Application Payload = 17 bytes
--------------------------------
Total Frame Size    = 59 bytes
```

**UDP Response:**

```text
Ethernet Header     = 14 bytes
IPv4 Header         = 20 bytes
UDP Header          =  8 bytes
Application Payload = 40 bytes
--------------------------------
Total Frame Size    = 82 bytes
```

These calculations assume standard Ethernet II and IPv4 headers without additional options or VLAN tags.

### 14.7 What Did We Learn from Wireshark?

The packet capture provided practical evidence of the following concepts:

1. UDP communication uses source and destination IP addresses and port numbers.
2. The mobile client sends its request from an ephemeral source port.
3. The server receives the datagram on its listening port `4000`.
4. The server sends the response back to the client's original source port.
5. UDP request and response payloads can have different sizes.
6. UDP communication does not require a TCP-style connection handshake.
7. Wireshark can inspect individual UDP datagrams and their protocol headers.
8. The observed request-response time was approximately `8.13 ms`.

**Important distinction:** The request and response form an application-level exchange. UDP itself does not provide built-in acknowledgements, reliable delivery, or connection establishment.

## 15. Firewall Cleanup

After completing the experiment, we should remove the temporary Windows Defender Firewall rules created for this lab.

Open PowerShell as Administrator and execute:

```powershell
Remove-NetFirewallRule -DisplayName "UDP Lab 4000", "ICMPv4 Lab"
```

This removes the two lab-specific inbound rules without requiring changes to unrelated firewall configuration.

## 16. Key Takeaways

- A socket is a communication endpoint used by applications to exchange data.
- An IP address identifies a host or network interface, while a port identifies an application endpoint.
- TCP and UDP are transport protocols that can be used through sockets.
- TCP is connection-oriented, whereas UDP is connectionless.
- Node.js provides the `node:dgram` module for UDP socket programming.
- `dgram.createSocket("udp4")` creates an IPv4 UDP socket.
- `socket.bind()` associates a socket with a local port.
- `socket.send()` sends a UDP datagram to a destination endpoint.
- The `message` event provides the received message and sender information.
- A UDP server can reply using the sender's IP address and source port.
- The operating system can automatically assign an ephemeral source port to a UDP client.
- WSL2 networking configuration can affect communication between virtualized applications and physical LAN devices.
- A successful UDP send callback does not guarantee remote delivery.
- Wireshark allows us to inspect UDP packets, protocol headers, payloads, and communication timing.

## 17. Conclusion

In this experiment, we explored the concept of network sockets and implemented a practical UDP communication system using Node.js.

We initially attempted to communicate between an Ubuntu server running under WSL2 and an Android Termux client. However, the Ubuntu environment's internal IP address was not directly reachable from the mobile device through our existing WSL2 NAT configuration.

We then ran the UDP server natively on the Windows host and used the laptop's LAN IP address to communicate with the mobile client.

The experiment successfully demonstrated how two applications running on separate devices can exchange UDP datagrams using socket endpoints.

Finally, we used Wireshark to inspect the actual request and response packets, verify their source and destination endpoints, and observe the communication timing.

Most importantly, we learned that a socket is not itself a transport protocol. It is the communication interface through which an application uses a transport protocol such as TCP or UDP.

## Contact & Connect

**ProCoderX**

- **Email:** [procoderxs@gmail.com](mailto:procoderxs@gmail.com)
- **Website:** [procoderx.com](https://procoderx.com/)
- **Learning Platform:** [procodrr.com](https://procodrr.com/)
- **GitHub:** [@theprocoderx](https://github.com/theprocoderx)
- **LinkedIn:** [ProCoderX](https://www.linkedin.com/in/procoderx/)
