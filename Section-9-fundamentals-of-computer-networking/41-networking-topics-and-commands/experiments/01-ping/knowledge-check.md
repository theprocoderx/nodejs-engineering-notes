## 15. Knowledge Check

### 1. What is the purpose of the ping command?

The `ping` command is a network troubleshooting utility used to test whether a destination device is reachable over an IP network.

It sends ICMP Echo Request messages and waits for ICMP Echo Reply messages to measure round-trip time (RTT) and identify packet loss.

### 2. Which protocol does ping commonly use?

The `ping` command commonly uses the **Internet Control Message Protocol (ICMP)**.

- IPv4 uses ICMP.
- IPv6 uses ICMPv6.

### 3. What is an ICMP Echo Request?

An **ICMP Echo Request** is an ICMP message sent by a source device to test the reachability of a destination.

The destination may respond with an ICMP Echo Reply if it receives the request and is configured to respond.

### 4. What is an ICMP Echo Reply?

An **ICMP Echo Reply** is the response sent by a destination device after receiving an ICMP Echo Request.

It indicates that the request reached a responding device and that a reply could travel back to the source.

### 5. What are the IPv4 ICMP Types for Echo Request and Echo Reply?

The IPv4 ICMP Type values are:

| ICMP Message | Type | Code |
| ------------ | ---: | ---: |
| Echo Reply   |    0 |    0 |
| Echo Request |    8 |    0 |

### 6. What is Round-Trip Time (RTT)?

**Round-Trip Time (RTT)** is the time required for a packet to travel from the source device to the destination and for the response to return to the source.

It is generally measured in milliseconds (ms).

For example, if a ping reply reports `3 ms`, the approximate round-trip time is 3 milliseconds.

### 7. What is packet loss?

**Packet loss** occurs when packets sent across a network fail to reach their intended destination or their responses fail to return to the source.

It is commonly expressed as a percentage.

For example, if 10 packets are sent and 2 are not successfully returned:

- Sent: 10
- Received: 8
- Lost: 2
- Packet loss: 20%

### 8. What does the TTL field represent?

**TTL (Time To Live)** is an IPv4 header field that limits how many router hops a packet can traverse.

Each router normally decrements the TTL value by one. When it reaches zero, the packet is discarded.

TTL helps prevent packets from circulating indefinitely because of routing loops.

In IPv6, the equivalent field is called **Hop Limit**.

### 9. What does `ping -t google.com` do in Windows?

The command continuously sends ICMP Echo Requests to `google.com` until manually stopped.

```powershell
ping -t google.com
```

Press `Ctrl + C` to stop the command and display statistics, including packets sent, received, lost, and approximate RTT values.

### 10. What does `ping -n 10 google.com` do?

It sends exactly 10 ICMP Echo Requests to `google.com` in Windows.

```powershell
ping -n 10 google.com
```

After completing the requests, Windows displays the ping statistics.

### 11. What is the purpose of the `-w` option?

The `-w` option specifies the timeout, in milliseconds, for waiting for each reply.

Example:

```powershell
ping -w 2000 google.com
```

This sets the reply timeout to 2,000 milliseconds (2 seconds) for each request.

### 12. What is the purpose of the `-l` option?

The `-l` option specifies the size of the ICMP Echo Request data payload in bytes.

Example:

```powershell
ping -l 1000 google.com
```

This sends ICMP Echo Requests containing a 1,000-byte data payload.

The specified size is the ICMP data payload, not the complete IP packet size.

### 13. What is the difference between `ping -n` in Windows and `ping -c` in Linux?

Both options specify how many ping requests should be sent, but their option names differ.

| Operating System | Option | Example                 |
| ---------------- | ------ | ----------------------- |
| Windows          | `-n`   | `ping -n 10 google.com` |
| Linux            | `-c`   | `ping -c 10 google.com` |

Both commands send 10 ICMP Echo Requests and then stop.

### 14. Why should you ping your default gateway during troubleshooting?

Pinging the default gateway helps verify connectivity between the local device and the router.

For example:

```powershell
ping 192.168.31.1
```

If the gateway responds, it provides evidence that local network communication is working.

If it fails, possible causes include:

- Incorrect IP configuration.
- Wi-Fi or Ethernet connectivity problems.
- Firewall restrictions.
- Router issues.
- ICMP filtering.

A failed ping alone does not prove that the gateway is unavailable because it may block ICMP requests.

### 15. What can a successful ping to a public IP address tell you?

A successful ping to a public IP address indicates that:

- The destination is reachable through the tested IP path.
- ICMP Echo Requests and Replies can pass between the source and destination.
- Basic IP connectivity to that destination is working.

However, it does not prove that DNS resolution, HTTP/HTTPS services, or every other internet service is working.

### 16. Why might ping fail even when a website is accessible?

Ping may fail even when a website is accessible because ICMP traffic can be blocked or restricted by:

- The destination server's firewall.
- Network firewalls.
- Routers.
- ISP filtering policies.
- Cloud security configurations.

A website can still work because HTTP and HTTPS use TCP or, in some cases, QUIC over UDP rather than ICMP Echo messages.

### 17. Can ping measure actual Internet bandwidth?

No. Ping does not measure actual internet bandwidth.

It measures round-trip time and helps identify packet loss and reachability problems.

Bandwidth is the maximum data-transfer capacity of a network connection, usually measured in Mbps or Gbps.

Actual throughput can be tested using tools such as `iperf3` or reputable internet speed-testing services.

### 18. Which Wireshark display filter shows IPv4 ICMP packets?

The Wireshark display filter is:

```wireshark
icmp
```

To display only ICMP Echo Requests:

```wireshark
icmp.type == 8
```

To display only ICMP Echo Replies:

```wireshark
icmp.type == 0
```

### 19. What is the difference between ICMP and TCP?

| Feature                      | ICMP                                    | TCP                                 |
| ---------------------------- | --------------------------------------- | ----------------------------------- |
| Full form                    | Internet Control Message Protocol       | Transmission Control Protocol       |
| Primary purpose              | Network diagnostics and error reporting | Reliable data transport             |
| Transport layer relationship | Network-layer control protocol          | Transport-layer protocol            |
| Port numbers                 | Does not use TCP/UDP ports              | Uses source and destination ports   |
| Connection                   | No TCP-style connection establishment   | Connection-oriented                 |
| Reliability                  | No TCP-style delivery guarantee         | Provides reliable, ordered delivery |
| Examples                     | Ping, destination unreachable           | HTTP/1.1, HTTPS over TCP, SSH       |

ICMP is primarily used for network control, diagnostics, and error reporting, whereas TCP provides reliable communication between applications.

### 20. Why does successful ping not guarantee that an HTTP or HTTPS service is working?

Ping tests IP-level reachability using ICMP. It does not test whether a web server is listening on the required port or whether its application is functioning correctly.

For example:

- A server may respond to ICMP Echo Requests.
- Its web server may be stopped.
- TCP port 80 or 443 may be blocked.
- The application may return HTTP errors.
- TLS configuration may be incorrect.

Therefore, a successful ping does not guarantee that HTTP or HTTPS services are operational.

### 21. What is the difference between a loopback address and a default gateway?

| Feature       | Loopback Address              | Default Gateway                                  |
| ------------- | ----------------------------- | ------------------------------------------------ |
| Purpose       | Tests the local TCP/IP stack  | Connects the local network to other networks     |
| IPv4 address  | `127.0.0.1`                   | Commonly `192.168.1.1` or another router address |
| Communication | Stays within the local device | Travels to the router or gateway                 |
| Typical use   | Testing local networking      | Testing local network routing                    |

Examples:

```powershell
ping 127.0.0.1
ping 192.168.31.1
```

The first tests the local device's loopback interface, while the second tests communication with the default gateway, assuming that address is configured as the gateway.

### 22. Why does `ping google.com` perform DNS resolution?

The command performs DNS resolution because `google.com` is a hostname rather than an IP address.

DNS translates the hostname into an IP address so that the device can send packets to the destination.

Example:

```powershell
ping google.com
```

The output may display a resolved IPv4 or IPv6 address, depending on DNS results and address selection.

### 23. What does the `-t` option do in Windows?

The `-t` option continuously sends ICMP Echo Requests until the user manually stops the command.

Example:

```powershell
ping -t 8.8.8.8
```

Press `Ctrl + C` to stop it and view the statistics.

### 24. What can minimum, maximum, and average RTT values tell us?

These values describe the observed round-trip time during a ping test.

- **Minimum RTT:** The shortest recorded round-trip time.
- **Maximum RTT:** The longest recorded round-trip time.
- **Average RTT:** The arithmetic mean of the recorded round-trip times.

They help evaluate latency and its variation during the test.

For example:

```text
Minimum = 2 ms
Maximum = 15 ms
Average = 5 ms
```

This indicates that most measured round trips were relatively short, but at least one took considerably longer.

### 25. Why should latency variation not automatically be treated as proof of network congestion?

Latency can vary for several reasons, including:

- Wireless signal fluctuations.
- Network scheduling.
- Router processing delays.
- Operating-system scheduling.
- Queueing delays.
- Route changes.
- Background network activity.
- ICMP rate limiting or prioritization.

A higher RTT or occasional latency spike alone does not prove network congestion.

Congestion should be investigated using additional evidence, such as sustained latency increases, packet loss, interface utilization, queueing measurements, and throughput degradation.

### 26. How does Wireshark help analyze ICMP packets?

Wireshark captures and analyzes ICMP packets exchanged across a network interface.

It allows users to inspect:

- ICMP message types and codes.
- Source and destination IP addresses.
- ICMP identifiers and sequence numbers.
- Echo Request and Echo Reply pairs.
- Packet timestamps.
- ICMP error messages.
- Packet loss or missing responses within a capture.

For example, the display filter:

```wireshark
icmp
```

shows IPv4 ICMP packets, making it easier to investigate ping traffic and network errors.

### 27. What is the difference between an ICMP Echo Request and an Echo Reply?

| Feature        | Echo Request                           | Echo Reply                  |
| -------------- | -------------------------------------- | --------------------------- |
| Purpose        | Requests a response from a destination | Responds to an Echo Request |
| IPv4 ICMP Type | 8                                      | 0                           |
| Direction      | Source to destination                  | Destination to source       |
| Typical use    | Testing reachability                   | Confirming a response       |

An Echo Request is sent by the device initiating the ping, while an Echo Reply is returned by the responding destination.

### 28. What are ICMP Identifier and Sequence Number fields used for?

The **Identifier** and **Sequence Number** fields help associate ICMP Echo Replies with their corresponding Echo Requests.

- **Identifier:** Helps distinguish between different ping processes or request sets.
- **Sequence Number:** Identifies individual requests within a sequence.

For example, when a device sends multiple Echo Requests, the sequence numbers help match each reply with the appropriate request.

### 29. What is the difference between a capture filter and a display filter?

| Feature | Capture Filter                              | Display Filter                                                 |
| ------- | ------------------------------------------- | -------------------------------------------------------------- |
| Purpose | Determines which packets Wireshark captures | Determines which captured packets are displayed                |
| Applied | Before or during packet capture             | After packets have been captured                               |
| Syntax  | BPF (Berkeley Packet Filter) syntax         | Wireshark display filter syntax                                |
| Effect  | Excludes unmatched packets from the capture | Hides unmatched packets without deleting them from the capture |

Examples:

**Capture filter:**

```text
icmp
```

**Display filter:**

```wireshark
icmp
```

Although these examples look similar, their filtering languages and capabilities differ.

### 30. Why does ICMP not use TCP or UDP port numbers?

ICMP is a separate IP protocol, not an application transport protocol carried over TCP or UDP.

Therefore, ICMP messages do not contain TCP or UDP source and destination port numbers.

Instead, ICMP uses fields such as:

- **Type:** Identifies the ICMP message category.
- **Code:** Provides additional information about the message.
- **Identifier:** Helps identify an Echo Request and its corresponding reply.
- **Sequence Number:** Helps match individual Echo Requests and Replies.

In IPv4, ICMP is identified by IP Protocol Number **1**. In IPv6, ICMPv6 is identified by Next Header value **58**.
