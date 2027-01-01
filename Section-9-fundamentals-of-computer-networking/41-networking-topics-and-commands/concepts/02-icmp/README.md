# 02. ICMP (Internet Control Message Protocol)

## Overview

**ICMP (Internet Control Message Protocol)** is a network-layer control protocol used by network devices to report errors, communicate network conditions, and perform diagnostic operations.

ICMP works alongside IP (Internet Protocol) and helps devices understand problems that occur during packet delivery.

Unlike TCP and UDP, ICMP does not provide application-to-application communication through port numbers. Instead, it carries control and diagnostic messages inside IP packets.

One of the most common uses of ICMP is the `ping` command, which checks network reachability using Echo Request and Echo Reply messages.

## 1. Why Is ICMP Required?

IP provides connectionless packet delivery, but it does not guarantee that packets will successfully reach their destinations.

Packets can encounter different problems, such as:

- Destination network being unreachable.
- Destination host being unreachable.
- Packet Time to Live (TTL) expiring.
- Fragmentation being required but not permitted.
- Network congestion or routing problems.

IP itself does not provide all the diagnostic information needed to report these conditions.

ICMP helps network devices communicate such errors and provide diagnostic information.

### Main Purposes of ICMP

1. Report network delivery errors.
2. Diagnose network connectivity.
3. Identify unreachable destinations.
4. Report expired packet lifetimes.
5. Support network troubleshooting.
6. Help determine network paths using diagnostic techniques.

## 2. How Does ICMP Work?

ICMP is carried inside IP packets.

When a network device encounters a condition that requires an ICMP message, it can generate an ICMP packet and send it to the relevant source device.

For example, when a destination cannot be reached, a router may send an ICMP Destination Unreachable message to the original sender.

### Basic Communication Flow

```text
Source Device
     |
     | Sends IP Packet
     v
Network Router
     |
     | Destination Unreachable
     | (ICMP Error Message)
     v
Source Device
```

The source device can use this information to understand why communication failed.

**Important:** ICMP does not guarantee that every network error will generate an ICMP response. Devices and firewalls may filter or suppress ICMP messages.

## 3. ICMP and the OSI Model

ICMP is generally associated with **Layer 3 – Network Layer** of the OSI model.

It operates alongside IP and provides network-level control and diagnostic information.

| OSI Layer             | Protocol / Technology                 |
| --------------------- | ------------------------------------- |
| Layer 7 – Application | HTTP, DNS, FTP                        |
| Layer 4 – Transport   | TCP, UDP                              |
| Layer 3 – Network     | IPv4, IPv6, ICMP, ICMPv6              |
| Layer 2 – Data Link   | Ethernet, Wi-Fi                       |
| Layer 1 – Physical    | Electrical, optical and radio signals |

ICMP does not use TCP or UDP as its transport protocol. It is encapsulated directly inside IP.

## 4. ICMP Packet Structure

An ICMP message contains several fields that identify the message and provide additional information.

A typical ICMPv4 header contains:

| Field          | Purpose                                           |
| -------------- | ------------------------------------------------- |
| Type           | Identifies the ICMP message category              |
| Code           | Provides additional information about the message |
| Checksum       | Detects errors in the ICMP message                |
| Rest of Header | Contains message-specific information             |

For example, an ICMP Echo Request includes an identifier and sequence number in the remaining header fields.

The ICMP message is carried inside an IP packet.

```text
+--------------------------------+
|          IP Header             |
+--------------------------------+
|          ICMP Header           |
+--------------------------------+
|          ICMP Data             |
+--------------------------------+
```

## 5. Important ICMP Message Types

ICMPv4 defines different message types for error reporting and diagnostics.

Some important examples are:

| Type | Message                 | Purpose                                         |
| ---: | ----------------------- | ----------------------------------------------- |
|    0 | Echo Reply              | Responds to an Echo Request                     |
|    3 | Destination Unreachable | Reports that a destination cannot be reached    |
|    5 | Redirect                | Informs a host about a potentially better route |
|    8 | Echo Request            | Requests a diagnostic response                  |
|   11 | Time Exceeded           | Reports that a packet's TTL expired             |

### 5.1 Echo Request

An Echo Request is an ICMP message sent by a source device to test whether a destination can respond.

The `ping` command commonly generates ICMP Echo Requests.

### 5.2 Echo Reply

An Echo Reply is the response to an Echo Request.

If the destination receives the request and is configured to respond, it sends an Echo Reply.

### 5.3 Destination Unreachable

This message indicates that a packet could not be delivered to its destination.

Possible reasons include:

- Network unreachable.
- Host unreachable.
- Port unreachable (in relevant ICMP error contexts).
- Communication administratively prohibited.

### 5.4 Time Exceeded

This message is generated when a packet's TTL reaches zero during forwarding.

Routers decrement the IPv4 TTL value as packets pass through them.

When TTL reaches zero, the router discards the packet and may send an ICMP Time Exceeded message to the source.

This behavior is used by traceroute.

## 6. Understanding the Ping Command

`ping` is a network diagnostic utility that commonly uses ICMP Echo Request and Echo Reply messages.

It helps determine whether a destination responds to diagnostic requests and measures round-trip time (RTT).

### Example

```powershell
ping google.com
```

The simplified communication process is:

```text
Your Computer
      |
      | ICMP Echo Request
      v
Google Destination
      |
      | ICMP Echo Reply
      v
Your Computer
```

### Sample Output

```text
Pinging google.com with 32 bytes of data:

Reply from 142.250.x.x: bytes=32 time=15ms TTL=116
Reply from 142.250.x.x: bytes=32 time=14ms TTL=116
Reply from 142.250.x.x: bytes=32 time=16ms TTL=116
Reply from 142.250.x.x: bytes=32 time=15ms TTL=116
```

The values above are illustrative.

| Field      | Meaning                        |
| ---------- | ------------------------------ |
| Reply from | Address that responded         |
| bytes      | Amount of ICMP data returned   |
| time       | Measured round-trip time       |
| TTL        | Remaining IPv4 packet lifetime |

**Note:** A successful ping indicates that an ICMP response was received. It does not prove that every application service on the destination is working.

Similarly, a failed ping does not necessarily mean that the destination is offline. A firewall may block ICMP traffic.

## 7. ICMP vs. TCP vs. UDP

These protocols perform different networking responsibilities.

| Feature             | ICMP                    | TCP                            | UDP                                    |
| ------------------- | ----------------------- | ------------------------------ | -------------------------------------- |
| Primary purpose     | Control and diagnostics | Reliable data transport        | Connectionless data transport          |
| OSI association     | Network layer           | Transport layer                | Transport layer                        |
| Uses port numbers   | No                      | Yes                            | Yes                                    |
| Connection-oriented | No                      | Yes                            | No                                     |
| Error reporting     | Yes                     | Transport-level error handling | Limited transport-level error handling |
| Common example      | Ping                    | HTTP/1.1, HTTPS over TCP       | DNS, QUIC                              |

ICMP should not be considered a replacement for TCP or UDP.

Each protocol has a different responsibility within network communication.

## 8. ICMPv4 vs. ICMPv6

ICMP is used with both IPv4 and IPv6, but IPv6 uses a specialized version called ICMPv6.

| Feature             | ICMPv4                          | ICMPv6                                                  |
| ------------------- | ------------------------------- | ------------------------------------------------------- |
| Associated protocol | IPv4                            | IPv6                                                    |
| Protocol number     | 1                               | 58                                                      |
| Echo Request Type   | 8                               | 128                                                     |
| Echo Reply Type     | 0                               | 129                                                     |
| Main purpose        | Diagnostics and error reporting | Diagnostics, error reporting and IPv6 network functions |

ICMPv6 has additional responsibilities in IPv6 networking.

For example, Neighbor Discovery Protocol (NDP) uses ICMPv6 messages to discover neighboring devices and routers.

ICMPv6 is an essential part of normal IPv6 operation and should not be indiscriminately blocked.

## 9. Why Do Some Networks Block ICMP?

Some networks restrict ICMP traffic through firewalls or network security policies.

Common reasons include:

- Reducing exposure to certain network reconnaissance techniques.
- Limiting ICMP-based abuse.
- Applying security policies.
- Controlling unnecessary diagnostic traffic.

However, blocking all ICMP traffic is not always a good security practice.

Some ICMP messages are important for proper network operation, especially Path MTU Discovery and IPv6 Neighbor Discovery.

A network administrator should allow the ICMP message types required for normal network functionality.

## 10. Practical Experiments

The following experiments can be performed using Windows PowerShell.

### Experiment 1 – Ping a Public Host

```powershell
ping google.com
```

**Objective:**

Check whether your computer receives ICMP Echo Replies from the destination.

**Observe:**

- Destination IP address.
- Response time.
- TTL value.
- Packet loss.

### Experiment 2 – Send a Limited Number of Requests

```powershell
ping -n 5 google.com
```

**Objective:**

Send five Echo Requests instead of using the default Windows ping count.

### Experiment 3 – Ping Your Local Router

```powershell
ping 192.168.31.1
```

**Objective:**

Test connectivity between your laptop and your local router.

**Observe:**

- Whether the router responds.
- Round-trip time.
- Packet loss.

### Experiment 4 – Ping Your WSL Environment

First, check the WSL IPv4 address:

```bash
ip -4 addr show eth0
```

Then use the address in PowerShell:

```powershell
ping <WSL-IP-ADDRESS>
```

**Objective:**

Explore connectivity between Windows and the WSL virtual network.

### Experiment 5 – Ping an Unreachable Address

Use a documentation-only IPv4 address:

```powershell
ping 192.0.2.1
```

**Objective:**

Observe how Windows reports unsuccessful ping attempts.

**Important:** A timeout does not prove that the destination is unreachable. It may simply not respond to ICMP.

### Experiment 6 – Capture ICMP Packets Using Wireshark

1. Open Wireshark.
2. Select the network interface currently being used.
3. Start packet capture.
4. Run:

```powershell
ping -n 4 google.com
```

5. Stop packet capture.
6. Apply the display filter:

```text
icmp
```

For IPv6 ICMP traffic, use:

```text
icmpv6
```

**Observe:**

- Echo Request packets.
- Echo Reply packets.
- Source and destination IP addresses.
- ICMP Type and Code.
- Packet sequence information.

This experiment helps connect the theoretical ICMP structure with actual network packets.

## 11. Important Observations

- ICMP operates alongside IP at the network layer.
- ICMP messages are encapsulated inside IP packets.
- ICMP does not use TCP or UDP port numbers.
- Ping commonly uses Echo Request and Echo Reply messages.
- ICMP can report network delivery errors.
- Traceroute uses TTL expiration and ICMP Time Exceeded messages in common implementations.
- A firewall may block ICMP requests or responses.
- Successful ping does not guarantee that an application service is available.
- Failed ping does not always mean that a host is offline.
- ICMPv6 provides important IPv6 network functionality.

## 12. Knowledge Check

1. What is ICMP?
2. Why is ICMP required in network communication?
3. At which OSI layer does ICMP operate?
4. Does ICMP use TCP or UDP?
5. Does ICMP use port numbers?
6. What is the purpose of an ICMP Echo Request?
7. What is an ICMP Echo Reply?
8. Which ICMP message type is used for Echo Request in IPv4?
9. Which ICMP message type is used for Echo Reply in IPv4?
10. What is an ICMP Destination Unreachable message?
11. What is the purpose of an ICMP Time Exceeded message?
12. How does the ping command use ICMP?
13. What is Round-Trip Time (RTT)?
14. What is the difference between ICMP, TCP and UDP?
15. Why does a router generate an ICMP Time Exceeded message?
16. Does a successful ping guarantee that an application service is working?
17. Why might a destination fail to respond to a ping request?
18. What is the difference between ICMPv4 and ICMPv6?
19. Why is ICMPv6 important for IPv6 networking?
20. How can Wireshark be used to inspect ICMP packets?

## Conclusion

ICMP is an important network-layer control protocol that supports error reporting and network diagnostics.

It helps devices communicate information about packet delivery problems and provides diagnostic functionality through messages such as Echo Request, Echo Reply, Destination Unreachable, and Time Exceeded.

The `ping` command is one of the most common practical tools that uses ICMP.

**Key takeaway:** IP handles packet addressing and delivery, while ICMP provides control and diagnostic messages that help network devices understand and troubleshoot network communication problems.
