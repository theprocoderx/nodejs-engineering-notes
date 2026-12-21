# Lesson 26 — Inspecting Port Numbers with Wireshark

## Learning Objectives

By the end of this lesson, you should understand:

- What Wireshark is and why network developers use it.
- How to capture network packets between two devices on a LAN.
- How to identify source and destination IP addresses.
- How to identify source and destination port numbers.
- Why client and server port numbers change positions between requests and responses.
- What an ephemeral port is and why clients use it.
- How TCP establishes a connection using the three-way handshake.
- How to write Wireshark display filters to isolate specific traffic.
- How to inspect TCP conversations and HTTP requests.
- How to troubleshoot networking problems using packet captures.

---

## 1. What Is Wireshark?

**Wireshark** is a free and open-source network protocol analyzer used to capture and inspect network traffic.

It allows us to observe the packets transmitted and received by a computer through its network interfaces.

Using Wireshark, we can inspect information such as:

- Source IP address.
- Destination IP address.
- Source port number.
- Destination port number.
- Transport protocol (TCP, UDP, etc.).
- TCP flags such as SYN, ACK, and FIN.
- Packet size.
- TCP sequence and acknowledgment numbers.
- Application-layer protocols such as HTTP and DNS.

### Why Do Developers Use Wireshark?

Network developers and system administrators use Wireshark to:

1. Understand how network communication works internally.
2. Investigate connection failures.
3. Identify which devices are communicating.
4. Inspect source and destination ports.
5. Troubleshoot TCP connection problems.
6. Analyze DNS requests and responses.
7. Investigate unexpected network traffic.
8. Understand how application protocols communicate over a network.

For a Node.js backend developer, Wireshark is particularly useful for understanding how a client communicates with an HTTP server.

---

## 2. Understanding Our Practical Network Setup

In this lesson, we created a Node.js server on an Android mobile phone and accessed it from a laptop connected to the same router.

Both devices were connected to the same local network.

### Our Network Configuration

| Device       | Role            | IPv4 Address    |
| ------------ | --------------- | --------------- |
| Mobile phone | Server          | `192.168.31.38` |
| Laptop       | Client          | `192.168.31.64` |
| Router       | Default gateway | `192.168.31.1`  |

Our network can be represented as follows:

```text
                 Wi-Fi Router
                 192.168.31.1
                       |
             ---------------------
             |                   |
             |                   |
        Mobile Phone           Laptop
        192.168.31.38          192.168.31.64
             |                   |
        Node.js Server        Web Browser
        Port: 4000            Client
```

The mobile phone runs the Node.js HTTP server, while the laptop accesses that server through its browser.

### Mobile Phone — Server

Our Node.js server listens on port `4000`.

Example:

```javascript
import { createServer } from "node:http";

const server = createServer((req, res) => {
  res.writeHead(200, {
    "Content-Type": "application/json",
  });

  res.end(
    JSON.stringify({
      message: "Hello from mobile server!",
    }),
  );
});

server.listen(4000, "0.0.0.0", () => {
  console.log("Server running on port 4000");
});
```

### Laptop — Client

On the laptop, we open:

```text
http://192.168.31.38:4000
```

The browser sends an HTTP request to the mobile phone's server.

The server processes the request and sends an HTTP response.

**Important:** The server port in this example is `4000`. If you used another port during your experiment, replace `4000` with the actual port.

---

## 3. What Happens When the Laptop Accesses the Mobile Server?

When we open:

```text
http://192.168.31.38:4000
```

the laptop establishes a TCP connection with the mobile server.

The laptop acts as the client, and the mobile phone acts as the server.

The connection uses:

- Client IP: `192.168.31.64`
- Server IP: `192.168.31.38`
- Client source port: An available ephemeral port.
- Server destination port: `4000`.

For example, suppose the operating system selects port `52341` for the browser's connection.

The initial communication looks like this:

```text
Laptop (Client)                         Mobile (Server)

192.168.31.64:52341  ------------->  192.168.31.38:4000

              HTTP Request
```

Here:

| Field            | Value           |
| ---------------- | --------------- |
| Source IP        | `192.168.31.64` |
| Destination IP   | `192.168.31.38` |
| Source Port      | `52341`         |
| Destination Port | `4000`          |

The client source port is temporary. The server destination port is the port on which the Node.js application listens.

The number `52341` is only an illustrative example. Your actual source port may be different.

---

## 4. Understanding Source Port and Destination Port

Before inspecting packets in Wireshark, we need to understand these two terms.

### Source Port

The source port identifies the transport endpoint from which a packet is sent.

In our experiment, when the laptop sends a request to the mobile server, its temporary client-side port is the source port.

Example:

```text
192.168.31.64:52341
```

### Destination Port

The destination port identifies the transport endpoint to which the packet is being sent.

In our experiment, the mobile Node.js server listens on port `4000`.

Example:

```text
192.168.31.38:4000
```

### Request Direction

When the laptop sends an HTTP request:

```text
Source:
192.168.31.64:52341

Destination:
192.168.31.38:4000
```

### Response Direction

When the mobile server sends the HTTP response:

```text
Source:
192.168.31.38:4000

Destination:
192.168.31.64:52341
```

Notice that the source and destination port numbers have changed positions.

This happens because the communication direction has reversed.

### Important Observation

The port number `4000` does not become a different server port when the response is sent.

Instead:

- During the request, port `4000` is the destination port.
- During the response, port `4000` is the source port.

The client's ephemeral port follows the opposite pattern.

---

## 5. Visualizing Request and Response

Suppose the browser uses client port `52341` and connects to the server on port `4000`.

### HTTP Request

<pre>
Laptop (Client)                         Mobile (Server)

192.168.31.64:52341  ---------------->  192.168.31.38:4000

Source Port:      52341
Destination Port: 4000
</pre>

### HTTP Response

<pre>
Laptop (Client)                         Mobile (Server)

192.168.31.64:52341  <----------------  192.168.31.38:4000

Source Port:      4000
Destination Port: 52341
</pre>

### Comparison

| Field            | Request         | Response        |
| ---------------- | --------------- | --------------- |
| Source IP        | `192.168.31.64` | `192.168.31.38` |
| Destination IP   | `192.168.31.38` | `192.168.31.64` |
| Source Port      | `52341`         | `4000`          |
| Destination Port | `4000`          | `52341`         |
| Sender           | Laptop          | Mobile          |
| Receiver         | Mobile          | Laptop          |

This is one of the most important observations in this lesson.

**The source and destination fields describe the direction of each individual packet. They are not permanently assigned to a device.**

---

## 6. What Is an Ephemeral Port?

An ephemeral port is a temporary port generally selected by the operating system for a client-side connection.

When your browser connects to a server, it normally does not need to use the server's listening port as its own source port.

Instead, the operating system assigns an available local port.

For example:

```text
Client IP:       192.168.31.64
Client Port:     52341

Server IP:       192.168.31.38
Server Port:     4000
```

The client uses `52341` temporarily for this connection.

After the connection closes, that port can eventually become available for reuse.

The exact ephemeral port range is operating-system-dependent.

### Why Does the Client Need a Separate Port?

Imagine that your browser opens three connections:

```text
Connection 1:
192.168.31.64:52341 → 192.168.31.38:4000

Connection 2:
192.168.31.64:52342 → 192.168.31.38:4000

Connection 3:
192.168.31.64:52343 → 192.168.31.38:4000
```

All three connections target the same server port, but they have different client-side source ports.

This allows the operating system to distinguish separate TCP connections.

These example port numbers are illustrative; actual assignments depend on the operating system.

---

## 7. Understanding the TCP Three-Way Handshake

Before exchanging HTTP data over TCP, the client and server establish a TCP connection.

TCP normally uses a three-way handshake.

The three steps are:

1. SYN
2. SYN-ACK
3. ACK

### Step 1 — SYN

The laptop sends a SYN packet to the mobile server.

```text
Laptop → Mobile

192.168.31.64:52341
          |
          v
192.168.31.38:4000

TCP Flag: SYN
```

Meaning:

The client is requesting to establish a TCP connection.

### Step 2 — SYN-ACK

The mobile server responds with SYN and ACK flags.

```text
Mobile → Laptop

192.168.31.38:4000
          |
          v
192.168.31.64:52341

TCP Flags: SYN, ACK
```

Meaning:

The server acknowledges the client's request and also sends its own synchronization request.

### Step 3 — ACK

The laptop sends an ACK packet.

```text
Laptop → Mobile

192.168.31.64:52341
          |
          v
192.168.31.38:4000

TCP Flag: ACK
```

Meaning:

The client acknowledges the server's response.

The TCP connection is now established.

After this, the client and server can exchange application data, such as HTTP requests and responses.

### Complete Handshake

```text
Laptop (Client)                 Mobile (Server)

      SYN ------------------------>

          <---------------- SYN-ACK

      ACK ------------------------>

          TCP Connection Established
```

**Important:** The TCP handshake establishes the transport connection. It is not itself the HTTP request or response.

---

## 8. What Is Wireshark Display Filtering?

When Wireshark captures network traffic, it may capture packets from many different applications and network services.

For example:

- DNS queries.
- Browser requests.
- Background operating-system traffic.
- TCP connections.
- UDP communication.
- Other devices' traffic visible to the capture interface.

Inspecting all packets manually would be difficult.

Wireshark provides **display filters** to show only packets matching particular conditions.

A display filter does not delete other captured packets. It only controls which packets are displayed.

### Capture Filter vs Display Filter

| Feature                            | Capture Filter                      | Display Filter                                |
| ---------------------------------- | ----------------------------------- | --------------------------------------------- |
| When applied                       | Before or during capture            | After packets are captured                    |
| Purpose                            | Controls which packets are captured | Controls which captured packets are displayed |
| Syntax                             | BPF syntax                          | Wireshark display-filter syntax               |
| Can hide packets already captured? | Not applicable                      | Yes, temporarily from the displayed view      |

In our experiment, we used a display filter.

---

## 9. Understanding Our Wireshark Filter

This was the filter used in the practical experiment:

```wireshark
ip.src == 192.168.31.38 && ip.dst == 192.168.31.64 || ip.src == 192.168.31.64 && ip.dst == 192.168.31.38
```

Let's understand it carefully.

### First Condition

```wireshark
ip.src == 192.168.31.38 && ip.dst == 192.168.31.64
```

This condition displays packets travelling:

```text
Mobile Phone → Laptop
```

That means:

```text
Source IP:      192.168.31.38
Destination IP: 192.168.31.64
```

This includes packets sent by the mobile server to the laptop.

For example, server responses.

### Second Condition

```wireshark
ip.src == 192.168.31.64 && ip.dst == 192.168.31.38
```

This condition displays packets travelling:

```text
Laptop → Mobile Phone
```

That means:

```text
Source IP:      192.168.31.64
Destination IP: 192.168.31.38
```

This includes packets sent by the laptop to the mobile server.

For example, browser requests.

### Why Did We Use OR (`||`)?

We wanted to inspect packets travelling in both directions.

The `||` operator means OR.

Therefore, a packet is displayed if either direction matches.

### Why Did We Use AND (`&&`)?

The `&&` operator means AND.

For the first condition, both of these must be true:

- Source IP must be `192.168.31.38`.
- Destination IP must be `192.168.31.64`.

The same logic applies to the second condition.

### Recommended Filter With Parentheses

For readability, write the same filter with explicit grouping:

```wireshark
(
    ip.src == 192.168.31.38 &&
    ip.dst == 192.168.31.64
)
||
(
    ip.src == 192.168.31.64 &&
    ip.dst == 192.168.31.38
)
```

This clearly represents both directions of communication.

---

## 10. Useful Wireshark Filters for This Experiment

Once you understand the IP-address filter, you can use more specific filters.

### 1. Show All Traffic Between Both Devices

```wireshark
ip.addr == 192.168.31.38 && ip.addr == 192.168.31.64
```

This displays packets involving both specified IP addresses, regardless of direction.

### 2. Show Only Laptop-to-Mobile Traffic

```wireshark
ip.src == 192.168.31.64 &&
ip.dst == 192.168.31.38
```

### 3. Show Only Mobile-to-Laptop Traffic

```wireshark
ip.src == 192.168.31.38 &&
ip.dst == 192.168.31.64
```

### 4. Show All TCP Traffic Between Both Devices

```wireshark
tcp &&
ip.addr == 192.168.31.38 &&
ip.addr == 192.168.31.64
```

### 5. Show Traffic Using Server Port 4000

```wireshark
tcp.port == 4000
```

This displays TCP packets where either the source or destination port is 4000.

### 6. Show Packets Sent to Server Port 4000

```wireshark
tcp.dstport == 4000
```

This displays TCP packets whose destination port is 4000.

For our example, these include the client's connection request and HTTP request packets.

### 7. Show Packets Sent From Server Port 4000

```wireshark
tcp.srcport == 4000
```

This displays TCP packets whose source port is 4000.

For our example, these include server response packets.

### 8. Show Only TCP SYN Packets

```wireshark
tcp.flags.syn == 1 && tcp.flags.ack == 0
```

This displays initial TCP SYN packets.

### 9. Show TCP SYN-ACK Packets

```wireshark
tcp.flags.syn == 1 && tcp.flags.ack == 1
```

This displays TCP packets with both SYN and ACK flags set.

### 10. Show HTTP Traffic

```wireshark
http
```

This works when Wireshark recognizes and decodes the traffic as HTTP.

For an HTTP server running on a non-standard port such as 4000, Wireshark may not automatically identify every packet as HTTP. You may need to use **Analyze → Decode As** and select HTTP for the relevant TCP port.

---

## 11. How to Perform This Practical in Wireshark

Follow these steps to reproduce the experiment.

### Step 1 — Connect Both Devices

Connect your laptop and mobile phone to the same router.

Verify their IPv4 addresses.

On Windows, open PowerShell:

```powershell
ipconfig
```

Confirm that your laptop has:

```text
192.168.31.64
```

On the mobile phone, inspect its Wi-Fi network details and confirm:

```text
192.168.31.38
```

Your actual addresses may change if the router assigns different DHCP addresses.

### Step 2 — Start the Node.js Server on Mobile

Start your Node.js server in Termux.

For example:

```bash
node app.js
```

Confirm that the server is listening on port 4000.

### Step 3 — Start Wireshark on the Laptop

1. Open Wireshark.
2. Identify the network interface connected to your router.
3. Select the active Wi-Fi or Ethernet interface.
4. Start capturing packets.

Make sure you select the interface through which your laptop communicates with the mobile phone.

### Step 4 — Access the Mobile Server

Open the laptop browser:

```text
http://192.168.31.38:4000
```

Refresh the page a few times to generate additional requests.

### Step 5 — Apply the Display Filter

Paste this filter into Wireshark:

```wireshark
(
    ip.src == 192.168.31.38 &&
    ip.dst == 192.168.31.64
)
||
(
    ip.src == 192.168.31.64 &&
    ip.dst == 192.168.31.38
)
```

Press Enter.

Wireshark should now display packets matching communication between your laptop and mobile phone in both directions.

### Step 6 — Inspect the TCP Details

Select a relevant packet from the packet list.

Expand:

```text
Internet Protocol Version 4
Transmission Control Protocol
```

Under IPv4, inspect:

- Source Address.
- Destination Address.

Under TCP, inspect:

- Source Port.
- Destination Port.
- Sequence Number.
- Acknowledgment Number.
- Flags.

You should be able to identify the direction of communication and the ports used.

---

## 12. Understanding the Wireshark Packet Details

Suppose Wireshark displays a packet similar to this:

```text
Internet Protocol Version 4

Source Address:      192.168.31.64
Destination Address: 192.168.31.38

Transmission Control Protocol

Source Port:         52341
Destination Port:    4000
```

This represents communication from the laptop to the mobile server.

Now suppose another packet displays:

```text
Internet Protocol Version 4

Source Address:      192.168.31.38
Destination Address: 192.168.31.64

Transmission Control Protocol

Source Port:         4000
Destination Port:    52341
```

This represents communication from the mobile server to the laptop.

### What Should You Observe?

| Packet Direction | Source IP       | Destination IP  | Source Port | Destination Port |
| ---------------- | --------------- | --------------- | ----------: | ---------------: |
| Laptop → Mobile  | `192.168.31.64` | `192.168.31.38` |       52341 |             4000 |
| Mobile → Laptop  | `192.168.31.38` | `192.168.31.64` |        4000 |            52341 |

The source and destination fields reverse because the sender and receiver have changed.

Your actual ephemeral port may differ from `52341`.

---

## 13. Does the Client Port Change for Every HTTP Request?

This is an important detail.

A browser does not necessarily create a new TCP connection for every HTTP request.

For example, when a browser uses an existing persistent HTTP/1.1 connection, it can send multiple requests over the same TCP connection.

In that situation, the source and destination ports remain the same for that connection.

Example:

```text
Request 1:
192.168.31.64:52341 → 192.168.31.38:4000

Request 2:
192.168.31.64:52341 → 192.168.31.38:4000

Request 3:
192.168.31.64:52341 → 192.168.31.38:4000
```

If the browser creates another TCP connection, it may use another ephemeral port.

Example:

```text
Connection 1:
192.168.31.64:52341 → 192.168.31.38:4000

Connection 2:
192.168.31.64:52342 → 192.168.31.38:4000
```

Therefore:

- A new HTTP request does not necessarily mean a new TCP connection.
- A new TCP connection generally gets its own client-side source port.
- The server continues listening on its configured port.

This distinction is important when interpreting packet captures.

---

## 14. What Happens at the Network Layer and Transport Layer?

When your browser accesses the mobile server, the communication uses multiple networking layers.

### Application Layer

The browser creates an HTTP request.

Example:

```http
GET / HTTP/1.1
Host: 192.168.31.38:4000
```

### Transport Layer

TCP adds transport information:

```text
Source Port:      52341
Destination Port: 4000
```

It also handles connection state, sequencing, acknowledgments, and reliable ordered delivery.

### Internet Layer

IPv4 provides addressing information:

```text
Source IP:      192.168.31.64
Destination IP: 192.168.31.38
```

### Network Access Layer

The local network uses link-layer information to deliver frames between devices.

For an IPv4 Ethernet or Wi-Fi LAN, ARP can resolve the destination or next-hop IPv4 address to a MAC address.

Because both devices are on the same subnet in our experiment, the laptop can send frames directly to the mobile device through the local network.

### Simplified Packet Structure

```text
+----------------------------------+
| Ethernet / Wi-Fi Frame           |
+----------------------------------+
| IPv4 Header                      |
| Source IP: 192.168.31.64         |
| Destination IP: 192.168.31.38    |
+----------------------------------+
| TCP Header                       |
| Source Port: 52341               |
| Destination Port: 4000           |
+----------------------------------+
| HTTP Request Data                |
+----------------------------------+
```

Wireshark allows us to expand these protocol layers and inspect their fields.

---

## 15. Understanding Packet Capture and Network Interfaces

Wireshark captures packets through a selected network interface.

For example, your laptop may have:

- Wi-Fi interface.
- Ethernet interface.
- Loopback interface.
- VPN interface.

If the laptop is connected to the router through Wi-Fi, select the active Wi-Fi interface.

### Important: Wi-Fi Packet Visibility

When Wireshark captures traffic on your laptop, it can inspect traffic sent and received by that laptop on the selected interface.

It does not automatically mean that you can see every packet exchanged between every other device connected to the router.

For example:

```text
Mobile Phone → Router → Another Phone
```

Your laptop may not see this communication in an ordinary Wi-Fi capture.

Switches and wireless access points generally forward traffic to the appropriate destination rather than sending every unicast packet to every client.

For your experiment, this is not a problem because the laptop itself is one endpoint of the communication.

It can capture its own packets to and from the mobile server.

---

## 16. Follow TCP Stream

Wireshark provides a useful feature called **Follow TCP Stream**.

It allows you to inspect the application data exchanged over a particular TCP connection.

### How to Use It

1. Select a TCP packet belonging to your server connection.
2. Right-click the packet.
3. Select **Follow → TCP Stream**.
4. Wireshark displays the data exchanged in that TCP conversation.

For an unencrypted HTTP connection, you may see:

- HTTP request headers.
- HTTP response headers.
- Request and response body content.

For example:

```http
GET / HTTP/1.1
Host: 192.168.31.38:4000
```

And a response such as:

```http
HTTP/1.1 200 OK
Content-Type: application/json
```

If the communication uses HTTPS, application data is encrypted and cannot normally be read as plain HTTP without appropriate decryption configuration.

---

## 17. Why Is This Practical Important for Node.js Developers?

As a Node.js backend developer, you will frequently create network servers.

For example:

```javascript
import { createServer } from "node:http";

const server = createServer((req, res) => {
  res.writeHead(200, {
    "Content-Type": "application/json",
  });

  res.end(
    JSON.stringify({
      message: "API is working",
    }),
  );
});

server.listen(4000, "0.0.0.0", () => {
  console.log("API server running on port 4000");
});
```

When a browser or frontend application sends a request to this server:

1. The client uses a local source port.
2. The request targets the server's listening port.
3. TCP establishes and manages the connection.
4. Node.js receives the HTTP request.
5. Node.js sends the response.
6. The client receives the response on its connection.

Wireshark allows you to verify this communication at the packet level.

This knowledge becomes useful when investigating:

- A frontend that cannot connect to a backend.
- A server that is listening but unreachable.
- Incorrect destination ports.
- TCP connection failures.
- Unexpected connection resets.
- DNS resolution issues.
- Network latency and retransmissions.

---

## 18. Common Wireshark Observations and Troubleshooting

| Observation                             | Possible explanation                                            |
| --------------------------------------- | --------------------------------------------------------------- |
| No packets appear                       | Wrong interface, no traffic generated, or capture issue         |
| Only one direction appears              | Filter condition, capture visibility, or connection behavior    |
| Destination port is not 4000            | Different server port, another connection, or unrelated traffic |
| Source port changes                     | A different client TCP connection may have been created         |
| TCP SYN packets appear without SYN-ACK  | Server unavailable, firewall, routing, or packet loss           |
| TCP connection succeeds but HTTP fails  | Application or HTTP-layer issue                                 |
| HTTP traffic is not decoded             | Non-standard port may require Decode As                         |
| Only encrypted application data appears | HTTPS/TLS is being used                                         |

### Useful Diagnostic Steps

1. Confirm both devices are connected to the same network.
2. Confirm the mobile server is running.
3. Confirm the server is listening on the expected port.
4. Check the destination IP and port.
5. Verify that Windows is capturing on the active network interface.
6. Review the TCP handshake.
7. Inspect the HTTP response if the traffic is unencrypted.

Remember that seeing a TCP packet in Wireshark does not automatically prove that the Node.js application successfully processed the request.

---

## 19. Knowledge Check

### Q1. What is Wireshark?

**Answer:** Wireshark is a network protocol analyzer that captures and inspects network packets to help understand and troubleshoot network communication.

### Q2. In our practical, which device is the client and which device is the server?

**Answer:** The laptop (`192.168.31.64`) is the client, and the mobile phone (`192.168.31.38`) is the server.

### Q3. Why does the laptop use an ephemeral source port?

**Answer:** The operating system assigns a temporary local port to identify the client's side of a network connection.

### Q4. If the laptop sends a request from port 52341 to the mobile server on port 4000, what are the source and destination ports in the response?

**Answer:** The response uses source port 4000 and destination port 52341.

### Q5. Why did we use `&&` in the Wireshark filter?

**Answer:** `&&` means AND. It ensures that both conditions, such as the source IP and destination IP, match.

### Q6. Why did we use `||` in the Wireshark filter?

**Answer:** `||` means OR. It allows packets travelling in either direction between the laptop and mobile phone to be displayed.

### Q7. What is the TCP three-way handshake?

**Answer:** It is the process used to establish a TCP connection through SYN, SYN-ACK, and ACK packets.

### Q8. Does every HTTP request create a new TCP connection?

**Answer:** No. Multiple HTTP requests can use an existing persistent TCP connection.

### Q9. Does Wireshark automatically show every packet exchanged between all devices on a Wi-Fi network?

**Answer:** No. Packet visibility depends on the network interface, capture mode, and network infrastructure. An ordinary client capture generally shows its own traffic, not all other devices' unicast traffic.

### Q10. What is the purpose of `tcp.port == 4000`?

**Answer:** It displays TCP packets where either the source port or destination port is 4000.

---

## 20. Key Takeaways

1. Wireshark is used to capture and analyze network packets.
2. Our mobile phone acts as the server at `192.168.31.38`.
3. Our laptop acts as the client at `192.168.31.64`.
4. The server listens on port 4000 in our example.
5. The client generally uses an ephemeral source port.
6. In a request, the client's ephemeral port is the source port and the server's port is the destination port.
7. In the response, the server's port becomes the source port and the client's port becomes the destination port.
8. Source and destination fields describe each packet's direction.
9. TCP uses SYN, SYN-ACK, and ACK to establish a connection.
10. Wireshark display filters help isolate relevant packets.
11. `&&` represents AND, while `||` represents OR.
12. A persistent TCP connection can carry multiple HTTP requests.
13. Wireshark can help troubleshoot network communication at different protocol layers.

---

## Further Reading

- [Wireshark Official Website](https://www.wireshark.org/)
- [Wireshark User's Guide](https://www.wireshark.org/docs/wsug_html_chunked/)
- [Wireshark Display Filter Reference](https://www.wireshark.org/docs/dfref/)
- [RFC 9293 — Transmission Control Protocol](https://www.rfc-editor.org/rfc/rfc9293)
- [RFC 9112 — HTTP/1.1](https://www.rfc-editor.org/rfc/rfc9112)
- [Node.js HTTP Documentation](https://nodejs.org/api/http.html)
- [Procodrr](https://procodrr.com/)
- [ProCoderX — Developer Portfolio](https://procoderx.com/)

---

## Practical Completion Checklist

- [ ] Connected the laptop and mobile phone to the same router.
- [ ] Started the Node.js server on the mobile phone.
- [ ] Accessed the mobile server from the laptop.
- [ ] Captured packets using Wireshark.
- [ ] Selected the correct network interface.
- [ ] Applied the IP source/destination display filter.
- [ ] Identified the laptop's ephemeral source port.
- [ ] Identified the mobile server's destination port.
- [ ] Inspected the reverse port direction in server responses.
- [ ] Observed TCP handshake packets.
- [ ] Practised filtering by TCP port.
- [ ] Inspected the TCP stream.

---

**Lesson 26 Complete — Inspecting Port Numbers with Wireshark**

**Next:** Continue with Lesson 27 according to the original networking curriculum.
