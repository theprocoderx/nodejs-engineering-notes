# Lesson 02: What is Computer Networking?

In Lesson 01, we discussed why networking is important for backend developers and how it connects frontend applications, backend servers, databases, and cloud infrastructure.

Now we will build our understanding from the fundamentals. The first question is:

> What exactly is computer networking, why do computers need networks, and how do they communicate with each other?

By the end of this lesson, you should understand the basic architecture of a computer network and how data travels between connected devices.

---

## 1. What is Computer Networking?

**Computer networking** is the process of connecting two or more computing devices so they can communicate and share data, resources, and services with each other.

These devices can include:

- Desktop computers
- Laptops
- Smartphones
- Servers
- Printers
- Routers
- Network-attached storage (NAS)
- IoT devices

A network allows connected devices to exchange information through wired or wireless communication technologies.

### Example

Imagine you have two computers:

- **Computer A** contains a document.
- **Computer B** needs that document.

Without a communication mechanism, Computer B cannot directly access the document on Computer A. However, if both computers are connected to a network, they can communicate and transfer the document. This is one of the fundamental purposes of computer networking.

---

## 2. Why Do We Need Computer Networks?

Computer networks exist because devices need to communicate and share resources. Let's understand their major purposes.

### 2.1 Data Sharing

Networks allow computers to exchange information.

Examples:

- Sending files from one computer to another.
- Sharing documents with colleagues.
- Uploading images to cloud storage.
- Sending messages through messaging applications.

For example, when you send a message using WhatsApp, your device communicates with remote infrastructure to deliver that message.

### 2.2 Resource Sharing

A network allows multiple devices to use shared resources.

For example, imagine an office with ten computers and one network printer. Without networking, each computer might need its own printer or a manual file-transfer process. With networking, all ten computers can access the same printer.

Other shared resources include:

- Printers
- Storage devices
- Internet connections
- Application servers
- Database servers

### 2.3 Communication

Networks enable communication between people and applications.

Examples:

- Email
- Video conferencing
- Voice calls
- Instant messaging
- Online collaboration tools

Applications such as Google Meet, Slack, and WhatsApp rely on network communication.

### 2.4 Remote Access

Networking allows users to access computers and services from different physical locations.

For example, you can connect to a remote Linux server from your Windows laptop using SSH:

```bash
ssh username@server-ip
```

You can then execute commands on the remote machine without physically accessing it.

### 2.5 Centralized Data Management

Organizations often store their data on centralized servers instead of maintaining separate copies on every computer.

For example, a company may maintain a centralized database server that multiple applications access. This provides better control over data access, backups, and administration.

### 2.6 Internet Access

Networking allows multiple devices to share an internet connection.

For example, your home Wi-Fi router connects your laptop, smartphone, and smart TV to your Internet Service Provider (ISP). All these devices can access internet services through that network connection.

---

## 3. Basic Components of a Computer Network

To understand how a network works, we first need to understand its basic components.

### 3.1 Nodes

A **node** is any device or connection point that participates in a computer network.

Examples:

- Computers
- Smartphones
- Servers
- Printers
- Routers
- Switches

Every connected device that participates in network communication can be considered a node.

### 3.2 Network Links

A **network link** is the communication path connecting two or more devices. There are two major categories:

- **Wired connections:** Uses physical transmission media such as Ethernet cables, fiber-optic cables, and coaxial cables.
- **Wireless connections:** Uses electromagnetic signals to transmit data without physical network cables, such as Wi-Fi, Bluetooth, and cellular networks.

### 3.3 Network Devices

Network devices help connect computers and manage communication between them.

| Device           | Primary Purpose                                                     |
| :--------------- | :------------------------------------------------------------------ |
| **Router**       | Connects different networks and forwards packets between them.      |
| **Switch**       | Connects devices within a local network.                            |
| **Hub**          | Broadcasts incoming signals to all connected ports.                 |
| **Modem**        | Converts signals for communication over an ISP's access technology. |
| **Access Point** | Allows wireless devices to connect to a network.                    |
| **Firewall**     | Controls network traffic according to security rules.               |

> We will explore these devices in detail in **Lesson 06: Important Networking Devices**.

### 3.4 Network Protocols

A **network protocol** is a set of rules that defines how devices communicate and exchange information.

Imagine two people trying to communicate but speaking completely different languages. Even if they can hear each other, they may not understand the message. Similarly, network devices need agreed-upon communication rules.

| Protocol  | Purpose                                        |
| :-------- | :--------------------------------------------- |
| **HTTP**  | Transfers web resources and application data.  |
| **HTTPS** | HTTP communication protected using TLS.        |
| **TCP**   | Reliable, ordered data transmission.           |
| **UDP**   | Connectionless datagram transmission.          |
| **IP**    | Addresses and routes packets between networks. |
| **DNS**   | Resolves domain names into DNS records.        |
| **SSH**   | Secure remote terminal access.                 |
| **FTP**   | Transfers files between systems.               |

> We will study these protocols throughout this section.

---

## 4. How Does a Computer Network Work?

Let's understand the basic communication process using two computers connected to the same network.

Imagine:

- **Computer A** wants to send a file to **Computer B**.
- Both computers are connected to the same local network.
- **Computer A** initiates the communication.

The simplified process is:

1. **Establish network connectivity:** Both computers connect to the network through wired or wireless interfaces.
2. **Identify the destination:** Computer A needs to determine where Computer B is located on the network. Network addressing helps identify the destination.
3. **Prepare the data:** The sending computer prepares the data according to the communication protocol being used.
4. **Transmit the data:** The network interface sends the data through the communication medium.
5. **Receive the data:** Computer B receives the transmitted data and processes it according to the relevant protocols.
6. **Deliver the information:** The receiving application gets the data and makes it available to the user.

> This is a simplified explanation. Actual network communication involves several layers, addressing mechanisms, packet forwarding, and protocol-specific operations. We will explore these mechanisms in later lessons.

---

## 5. How Is Data Transferred Over a Network?

One important concept in computer networking is data transmission. When two devices communicate, information is transferred through a communication medium.

For example, suppose you send a 10 MB file from one computer to another. The file is not necessarily transmitted as one large, uninterrupted unit. Networking protocols divide data into manageable units for transmission. At the network layer, these units are called **packets**.

```text
Original File
     |
     v
+------------------+
| 10 MB File       |
+------------------+
     |
     v
Divide into packets
     |
     +------ Packet 1
     |
     +------ Packet 2
     |
     +------ Packet 3
     |
     +------ Packet 4
     |
     v
Transmit across network
     |
     v
Destination receives data
     |
     v
Reconstruct original file
```

This general approach is related to **packet switching**. Packet switching allows network resources to be shared among multiple communications rather than requiring a dedicated physical communication path for each conversation.

An important distinction:

- Application data may be divided into **TCP segments** or **UDP datagrams**.
- **IP** carries data in **IP packets**.
- **Ethernet** or **Wi-Fi** carries **frames** over a local link.

These are different protocol-layer units. We will study them when we reach the OSI and TCP/IP models.

---

## 6. What Is the Difference Between a Computer Network and the Internet?

These terms are related, but they are not identical.

- **Computer Network:** A collection of interconnected devices that can communicate and share resources. It can be limited to a home, office, school, or organization.
- **Internet:** A massive global system of interconnected networks that communicate using the Internet Protocol (IP) suite, connecting networks across the world.

For example, your home Wi-Fi network is a computer network. When your router connects that network to your ISP and provides internet access, your devices can communicate with services across the global internet.

> **Important:** A computer network does not necessarily need an internet connection. Two computers can communicate within an isolated local network.

---

## 7. Practical Example: Your Home Network

Let's take a real-world example. Imagine your home has:

- One Wi-Fi router
- One Windows laptop
- One smartphone
- One smart TV

All these devices connect to your home network and can use it to access the internet, communicate with compatible devices, stream media, share certain resources, and access local network services.

For example, your laptop might run a Node.js development server:

```javascript
const http = require("node:http");

const server = http.createServer((req, res) => {
  res.end("Hello from my laptop!");
});

server.listen(3000, "0.0.0.0", () => {
  console.log("Server running on port 3000");
});
```

If your laptop's local network IP address is `192.168.1.10`, another device on the same network may access the server through:

```text
http://192.168.1.10:3000
```

This assumes the server is listening on the appropriate interface, the devices have network connectivity, and the firewall permits the connection.

Notice the difference:

- `http://localhost:3000` accesses the server through the current device's loopback interface.
- `[http://192.168.1.10:3000](http://192.168.1.10:3000)` accesses the server through the laptop's local network address.

This is a practical example of how networking concepts directly apply to Node.js development.

---

## 8. Important Networking Terminology

Before moving forward, understand these foundational terms.

| Term                  | Meaning                                                                         |
| :-------------------- | :------------------------------------------------------------------------------ |
| **Network**           | Connected devices that communicate with each other.                             |
| **Node**              | A device or connection point participating in a network.                        |
| **Host**              | A network-connected device that can send or receive network communication.      |
| **Client**            | A system or application requesting a service.                                   |
| **Server**            | A system or application providing a service.                                    |
| **Network Interface** | A hardware or software interface through which a device connects to a network.  |
| **Protocol**          | Rules governing network communication.                                          |
| **Packet**            | A formatted unit of data at the network layer.                                  |
| **Bandwidth**         | The maximum data-transfer capacity of a connection.                             |
| **Latency**           | The time taken for data to travel between endpoints, measured in a defined way. |
| **Throughput**        | The actual rate of successful data transfer.                                    |

### Bandwidth vs. Throughput vs. Latency

These three terms are particularly important for backend developers:

- **Bandwidth** describes how much data a connection can theoretically carry per unit of time.
- **Throughput** describes how much data is actually transferred per unit of time.
- **Latency** describes communication delay.

For example, a connection can have high bandwidth but still experience high latency. This can negatively affect applications that require fast responses.

---

## 9. Common Types of Network Architecture

There are different ways computers can communicate and share resources. Two common network architectures are described below.

### 9.1 Client-Server Architecture

In this architecture, one or more servers provide services to multiple clients. The client sends a request, and the server processes it and returns a response.

For example:

- Your browser is a **client**.
- A Node.js application acts as a **server**.
- MongoDB provides **database services**.

Where is it used?

- Websites
- REST APIs
- Banking applications
- E-commerce applications
- Enterprise applications

This architecture is particularly important for our Node.js backend development journey.

### 9.2 Peer-to-Peer (P2P) Architecture

In a peer-to-peer architecture, devices can communicate and share resources directly with one another without depending on a central server for every interaction. Each participating device is called a **peer**.

Examples include:

- BitTorrent file sharing
- Certain decentralized applications
- Distributed communication systems

We will encounter these architectural concepts again when studying network types and application communication.

---

## 10. Practical: Explore Your Own Network on Windows

Let's perform a few basic networking experiments using your Windows machine. You can use Windows Terminal, Command Prompt, PowerShell, or Git Bash.

### Experiment 1: Inspect your network configuration

Run:

```bash
ipconfig
```

You will see information such as:

```text
Wireless LAN adapter Wi-Fi:

   IPv4 Address. . . . . . : 192.168.1.10
   Subnet Mask . . . . . . : 255.255.255.0
   Default Gateway . . . . : 192.168.1.1
```

> Example values only; your actual network configuration may differ.

Understand these three entries:

- **IPv4 Address:** Your computer's address on the network.
- **Subnet Mask:** Helps determine which IP addresses belong to your local subnet.
- **Default Gateway:** The router or other device used to reach destinations outside your local subnet.

### Experiment 2: Inspect detailed network information

Run:

```bash
ipconfig /all
```

This provides additional information, including:

- Physical Address (MAC address)
- DHCP status
- DNS servers
- DHCP server
- Network adapter details

### Experiment 3: Test your local TCP/IP stack

Run:

```bash
ping 127.0.0.1
```

This tests communication through your computer's IPv4 loopback interface. You should receive replies similar to:

```text
Reply from 127.0.0.1: bytes=32 time<1ms TTL=128
```

### Experiment 4: Test communication with your router

First, find your Default Gateway using:

```bash
ipconfig
```

Then run:

```bash
ping 192.168.1.1
```

Replace the example address with your actual default gateway. This tests whether your computer can communicate with that gateway using ICMP Echo messages.

> **Note:** A router may block ping requests, so a failed response does not necessarily mean the router or network is unavailable.

### Experiment 5: Inspect your network interfaces

Run:

```bash
ipconfig /all
```

Identify the interfaces available on your machine:

- Wi-Fi
- Ethernet
- Loopback Pseudo-Interface
- Other virtual adapters, if installed

> We will study network interfaces in detail in **Lesson 27**.

---

## 11. Connection to Node.js Backend Development

Let's connect today's concepts to the technologies you are learning:

| Concept               | Practical Node.js Application              |
| :-------------------- | :----------------------------------------- |
| **Computer Network**  | Communication between frontend and backend |
| **Client**            | React application or browser               |
| **Server**            | Node.js / Express.js application           |
| **Network Interface** | Binding a server to an interface           |
| **Network Protocol**  | HTTP, TCP, UDP                             |
| **Data Transmission** | Sending API requests and responses         |
| **Packet Switching**  | Understanding how network data travels     |
| **IP Address**        | Identifying server destinations            |
| **Bandwidth**         | Understanding data-transfer capacity       |
| **Latency**           | Optimizing API response times              |

As you progress into Express.js, you will understand why networking fundamentals are necessary for building and debugging real-world applications.
