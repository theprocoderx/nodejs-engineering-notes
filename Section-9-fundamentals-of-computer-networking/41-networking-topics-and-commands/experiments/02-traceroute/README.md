# Traceroute — Understanding the Network Path

## Objective

Understand how Traceroute discovers the network path between a source computer and a destination by using progressively increasing Time to Live (TTL) values.

In this experiment, we use Windows `tracert` and Wireshark to observe ICMP Echo Requests and ICMP Time-to-live Exceeded responses.

## 1. Introduction

Traceroute is a network diagnostic utility that identifies intermediate routers (hops) between a source and destination.

It helps us understand:

- The route packets take through a network.
- The IP addresses of intermediate routers.
- The round-trip response time for each hop.
- Where packets may be delayed or dropped.

### How Traceroute works

Traceroute uses the IPv4 Time to Live (TTL) field to discover intermediate routers.

Each router that forwards an IPv4 packet decrements its TTL by one. When the TTL reaches zero, the router discards the packet and typically sends an ICMP Time Exceeded message (Type 11, Code 0) to the original sender.

Windows `tracert` uses ICMP Echo Requests with progressively increasing TTL values.

| Probe             | Initial TTL | Expected behavior           |
| ----------------- | ----------: | --------------------------- |
| First probe       |           1 | First router responds       |
| Second probe      |           2 | Second router responds      |
| Third probe       |           3 | Third router responds       |
| Fourth probe      |           4 | Fourth router responds      |
| Subsequent probes |  5, 6, 7... | Discover subsequent routers |

When the destination is reached, it responds with an ICMP Echo Reply (Type 0).

Windows normally sends three probes for each TTL value.

## 2. Environment

| Component          | Configuration                 |
| ------------------ | ----------------------------- |
| Operating System   | Windows 10                    |
| Network Interface  | WiFi 2                        |
| Local IPv4 Address | `192.168.31.64`               |
| Default Gateway    | `192.168.31.1`                |
| Destination        | Google Public DNS             |
| Destination IPv4   | `8.8.8.8`                     |
| ISP                | Anonet Communications Pvt Ltd |
| Packet Analyzer    | Wireshark                     |

## 3. Experiment 1 — Traceroute Using PowerShell

### Command

```powershell
tracert 8.8.8.8
```

### Actual Output

```text
Tracing route to dns.google [8.8.8.8]
over a maximum of 30 hops:

  1     2 ms     2 ms     1 ms  XiaoQiang [192.168.31.1]
  2     3 ms     2 ms     1 ms  10.85.128.1
  3     8 ms     4 ms     4 ms  reverse.anonet.in [45.248.173.85]
  4     7 ms     4 ms     4 ms  reverse.anonet.in [45.248.173.118]
  5     6 ms     3 ms     3 ms  142.251.77.23
  6     7 ms     4 ms     4 ms  209.85.251.231
  7     3 ms     3 ms     3 ms  dns.google [8.8.8.8]

Trace complete.
```

### Results Analysis

| Hop | IP Address       | Approx. Response Time | Network             |
| --: | ---------------- | --------------------: | ------------------- |
|   1 | `192.168.31.1`   |                1–2 ms | Local Xiaomi router |
|   2 | `10.85.128.1`    |                1–3 ms | Private ISP network |
|   3 | `45.248.173.85`  |                4–8 ms | Anonet              |
|   4 | `45.248.173.118` |                3–7 ms | Anonet              |
|   5 | `142.251.77.23`  |                3–6 ms | Google network      |
|   6 | `209.85.251.231` |                3–7 ms | Google network      |
|   7 | `8.8.8.8`        |                  3 ms | Google Public DNS   |

### Observations

1. The first hop is the local router (`192.168.31.1`).
2. The second hop uses a private IPv4 address (`10.85.128.1`).
3. The third and fourth hops belong to the ISP's network.
4. The fifth and sixth hops are in Google's network.
5. The seventh hop reaches Google Public DNS.
6. Traceroute successfully completed in seven hops.

**Important:** The response time shown for each hop is a round-trip measurement to that router. It is not the individual latency of the link between consecutive routers.

## 4. Experiment 2 — Traceroute Packet Analysis Using Wireshark

### Step 1: Start Packet Capture

1. Open Wireshark.
2. Select the active network interface `WiFi 2`.
3. Start packet capture.
4. Open PowerShell.
5. Execute:

```powershell
tracert 8.8.8.8
```

6. Wait until Traceroute completes.
7. Stop the Wireshark capture.

### Step 2: Apply the Display Filter

```wireshark
icmp
```

This displays ICMP packets, including:

- Echo Requests.
- Echo Replies.
- Time-to-live Exceeded messages.
- Destination Unreachable messages.

### Step 3: Identify ICMP Packet Types

| ICMP Type |   Code | Description                      |
| --------: | -----: | -------------------------------- |
|         0 |      0 | Echo Reply                       |
|         3 | Varies | Destination Unreachable          |
|         8 |      0 | Echo Request                     |
|        11 |      0 | Time-to-live Exceeded in Transit |

### Actual Capture Observations

The capture showed outgoing Echo Requests with progressively increasing TTL values and corresponding ICMP responses from intermediate routers.

| Frame | Source           | Destination     | ICMP Information      |
| ----: | ---------------- | --------------- | --------------------- |
|   137 | `192.168.31.64`  | `8.8.8.8`       | Echo Request, TTL 2   |
|   138 | `10.85.128.1`    | `192.168.31.64` | Time-to-live Exceeded |
|   175 | `192.168.31.64`  | `8.8.8.8`       | Echo Request, TTL 3   |
|   176 | `45.248.173.85`  | `192.168.31.64` | Time-to-live Exceeded |
|   188 | `192.168.31.64`  | `8.8.8.8`       | Echo Request, TTL 4   |
|   189 | `45.248.173.118` | `192.168.31.64` | Time-to-live Exceeded |
|   199 | `192.168.31.64`  | `8.8.8.8`       | Echo Request, TTL 5   |
|   200 | `142.251.77.23`  | `192.168.31.64` | Time-to-live Exceeded |
|   234 | `192.168.31.64`  | `8.8.8.8`       | Echo Request, TTL 6   |
|   235 | `209.85.251.231` | `192.168.31.64` | Time-to-live Exceeded |
|   256 | `192.168.31.64`  | `8.8.8.8`       | Echo Request, TTL 7   |
|   257 | `8.8.8.8`        | `192.168.31.64` | Echo Reply            |

Frame numbers refer to this particular Wireshark capture.

## 5. Experiment 3 — Detailed Analysis of Frame 188

Frame 188 represents an outgoing ICMP Echo Request generated by Windows Traceroute.

### Frame Overview

| Field               | Observed Value  |
| ------------------- | --------------- |
| Frame Number        | 188             |
| Frame Length        | 106 bytes       |
| Capture Interface   | WiFi 2          |
| Source IPv4         | `192.168.31.64` |
| Destination IPv4    | `8.8.8.8`       |
| Protocol            | ICMP            |
| IPv4 Identification | `0x88d5`        |
| IPv4 TTL            | 4               |

### IPv4 Header Analysis

| Field               | Observed Value        |
| ------------------- | --------------------- |
| Version             | 4                     |
| Header Length       | 20 bytes              |
| DSCP / ECN          | `0x00`                |
| Total Length        | 92 bytes              |
| Identification      | `0x88d5` (35029)      |
| Flags               | `0x0`                 |
| Fragment Offset     | 0                     |
| TTL                 | 4                     |
| Protocol            | ICMP (1)              |
| Header Checksum     | `0x3dd4` (Unverified) |
| Source Address      | `192.168.31.64`       |
| Destination Address | `8.8.8.8`             |

### ICMP Header Analysis

| Field           | Observed Value   |
| --------------- | ---------------- |
| Type            | 8 — Echo Request |
| Code            | 0                |
| Checksum        | `0xf7a6`         |
| Identifier      | 1 (`0x0001`)     |
| Sequence Number | 88 (`0x0058`)    |
| Payload         | 64 bytes         |

### Important Observation

Wireshark displayed:

```text
Echo (ping) request
id=0x0001, seq=88/22528, ttl=4
(no response found!)
```

The request did not receive a matching Echo Reply because its TTL expired at an intermediate router.

The corresponding error response is visible in Frame 189.

## 6. Experiment 4 — Detailed Analysis of Frame 189

Frame 189 is an incoming ICMP Time-to-live Exceeded message generated by the fourth intermediate router.

### Frame Overview

| Field            | Observed Value   |
| ---------------- | ---------------- |
| Frame Number     | 189              |
| Frame Length     | 110 bytes        |
| Source IPv4      | `45.248.173.118` |
| Destination IPv4 | `192.168.31.64`  |
| Protocol         | ICMP             |
| Outer IPv4 TTL   | 246              |

### Outer Ethernet II Header

| Field           | Observed Value      |
| --------------- | ------------------- |
| Source MAC      | `d4:35:38:f6:0e:92` |
| Destination MAC | `90:de:80:dc:0e:bf` |
| EtherType       | IPv4 (`0x0800`)     |

These MAC addresses identify the devices on the local Ethernet/Wi-Fi link. They do not identify the remote routers' MAC addresses across the Internet.

### Outer IPv4 Header

| Field                   | Observed Value        |
| ----------------------- | --------------------- |
| Version                 | 4                     |
| Header Length           | 20 bytes              |
| Total Length            | 96 bytes              |
| Identification          | `0xc726` (50982)      |
| Flags / Fragment Offset | `0x0`                 |
| TTL                     | 246                   |
| Protocol                | ICMP (1)              |
| Header Checksum         | `0x420f` (Unverified) |
| Source Address          | `45.248.173.118`      |
| Destination Address     | `192.168.31.64`       |

### Outer ICMP Header

| Field                    | Observed Value                       |
| ------------------------ | ------------------------------------ |
| Type                     | 11 — Time-to-live Exceeded           |
| Code                     | 0 — Time to live exceeded in transit |
| Checksum                 | `0xf4ee`                             |
| Original Datagram Length | 68 bytes (as reported by Wireshark)  |

This message indicates that the router discarded the original packet because its TTL expired.

### Embedded Original IPv4 Header

An ICMP error message includes a portion of the original packet that caused the error. This allows the sender to identify the failed request.

| Field               | Observed Value   |
| ------------------- | ---------------- |
| Version             | 4                |
| Header Length       | 20 bytes         |
| Total Length        | 92 bytes         |
| Identification      | `0x88d5` (35029) |
| TTL                 | 1                |
| Protocol            | ICMP (1)         |
| Source Address      | `192.168.31.64`  |
| Destination Address | `8.8.8.8`        |

### Embedded Original ICMP Header

| Field      | Observed Value   |
| ---------- | ---------------- |
| Type       | 8 — Echo Request |
| Code       | 0                |
| Identifier | 1 (`0x0001`)     |
| Checksum   | `0xf7a6`         |

The quoted request information matches Frame 188.

### Request-to-Error Correlation

| Field               | Frame 188       | Frame 189 (Embedded Request)            |
| ------------------- | --------------- | --------------------------------------- |
| IPv4 Identification | `0x88d5`        | `0x88d5`                                |
| Source IP           | `192.168.31.64` | `192.168.31.64`                         |
| Destination IP      | `8.8.8.8`       | `8.8.8.8`                               |
| ICMP Type           | 8               | 8                                       |
| ICMP Identifier     | 1               | 1                                       |
| ICMP Sequence       | 88              | Not included in the quoted header shown |
| ICMP Checksum       | `0xf7a6`        | `0xf7a6`                                |

**Conclusion:** The matching IPv4 Identification and ICMP fields establish that Frame 189 reports the expiration of the request represented by Frame 188.

### Understanding the Two TTL Values

Frame 189 contains two separate IPv4 headers:

| TTL               | Value | Meaning                                        |
| ----------------- | ----: | ---------------------------------------------- |
| Outer IPv4 TTL    |   246 | TTL of the newly generated ICMP error response |
| Embedded IPv4 TTL |     1 | Remaining TTL in the quoted original request   |

These values belong to different IP packets and must not be confused.

The original request arrived at the intermediate router with TTL 1. The router's forwarding attempt exhausted that TTL, causing it to generate the ICMP Time Exceeded response.

## 7. Understanding the Complete Packet Flow

The following sequence explains how Traceroute discovers the network path.

```text
Laptop (192.168.31.64)
        |
        | Echo Request, TTL = 1
        v
Router 1 (192.168.31.1)
        |
        | ICMP Type 11
        v
Laptop receives router response

Laptop
        |
        | Echo Request, TTL = 2
        v
Router 1
        |
        v
Router 2 (10.85.128.1)
        |
        | ICMP Type 11
        v
Laptop receives router response

The same process continues with increasing TTL values.

TTL = 7
        |
        v
Google DNS (8.8.8.8)
        |
        | ICMP Echo Reply (Type 0)
        v
Laptop
```

## 8. Useful Wireshark Display Filters

| Purpose                               | Display Filter                                |
| ------------------------------------- | --------------------------------------------- |
| All ICMP packets                      | `icmp`                                        |
| Echo Requests                         | `icmp.type == 8`                              |
| Echo Replies                          | `icmp.type == 0`                              |
| Time-to-live Exceeded                 | `icmp.type == 11`                             |
| Destination Unreachable               | `icmp.type == 3`                              |
| Requests to Google DNS                | `icmp.type == 8 && ip.dst == 8.8.8.8`         |
| Responses from an intermediate router | `ip.src == 45.248.173.118 && icmp.type == 11` |
| Traffic involving Google DNS          | `ip.addr == 8.8.8.8 && icmp`                  |
| All ICMP errors                       | `icmp.type in {3 4 5 11 12}`                  |

## 9. Additional Traceroute Commands

### Windows PowerShell

```powershell
# Trace the route to Google DNS
tracert 8.8.8.8

# Disable hostname resolution
tracert -d 8.8.8.8

# Set maximum number of hops
tracert -h 20 8.8.8.8

# Set timeout per response in milliseconds
tracert -w 1000 8.8.8.8

# Display command help
tracert /?
```

### Linux / Ubuntu WSL

```bash
# Trace the route to Google DNS
traceroute 8.8.8.8

# Disable hostname resolution
traceroute -n 8.8.8.8

# Set maximum number of hops
traceroute -m 20 8.8.8.8

# Set wait time for each response
traceroute -w 1 8.8.8.8
```

Note: Linux `traceroute` commonly uses UDP probes by default, unlike Windows `tracert`, which uses ICMP Echo Requests. Linux can also use ICMP probes with the `-I` option.

## 10. Troubleshooting

### Why does Traceroute show `* * *`?

Possible reasons:

- An intermediate router does not respond to traceroute probes.
- ICMP messages are blocked by a firewall.
- A router applies ICMP rate limiting.
- The network device forwards traffic but does not generate diagnostic responses.

An asterisk does not necessarily mean that the router is offline.

### Why does Traceroute show Destination Unreachable?

An intermediate router or the destination may be unable to forward the packet or reach the requested destination.

Inspect the ICMP Type and Code to identify the reported error.

### Why can response times vary between probes?

Possible reasons include:

- Network congestion.
- Router processing delays.
- Different routing paths.
- ICMP rate limiting.

Traceroute response times are diagnostic measurements, not a complete measurement of application performance.

## 11. Key Takeaways

1. Traceroute discovers intermediate routers using progressively increasing TTL values.
2. Windows `tracert` uses ICMP Echo Requests.
3. IPv4 routers decrement the TTL when forwarding packets.
4. ICMP Type 11, Code 0 indicates TTL expiration in transit.
5. ICMP Type 0 indicates a successful Echo Reply.
6. ICMP error messages include part of the original packet for correlation.
7. Wireshark can reveal both the outgoing probes and the intermediate routers' responses.
8. A missing traceroute response does not automatically indicate a network failure.

## 12. Knowledge Check

**Q1. What is the primary purpose of Traceroute?**

To discover the intermediate routers between a source and destination.

**Q2. What does TTL stand for?**

Time to Live.

**Q3. What happens when an IPv4 packet's TTL reaches zero?**

The router discards the packet and typically sends an ICMP Time Exceeded message.

**Q4. Which ICMP Type represents an Echo Request?**

Type 8.

**Q5. Which ICMP Type represents an Echo Reply?**

Type 0.

**Q6. Which ICMP Type represents Time-to-live Exceeded?**

Type 11.

**Q7. What is the default probe protocol used by Windows `tracert`?**

ICMP Echo Request.

**Q8. Why does Traceroute increase TTL progressively?**

To discover each successive intermediate router.

**Q9. What does an asterisk (`*`) mean in Traceroute output?**

A probe did not receive a response within the configured timeout. It does not necessarily indicate that the router is offline.

**Q10. Why does an ICMP Time Exceeded message contain part of the original packet?**

To help the originating host identify which packet caused the error.

**Q11. What is the difference between the outer and embedded TTL in Frame 189?**

The outer TTL belongs to the router's ICMP error response, while the embedded TTL belongs to the original Echo Request.

**Q12. What is the difference between Windows `tracert` and the default Linux `traceroute`?**

Windows `tracert` uses ICMP Echo Requests, while Linux `traceroute` commonly uses UDP probes by default.

## 13. References

- [Microsoft — tracert command](https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/tracert)
- [RFC 792 — Internet Control Message Protocol](https://www.rfc-editor.org/rfc/rfc792)
- [RFC 791 — Internet Protocol](https://www.rfc-editor.org/rfc/rfc791)
- [Wireshark Display Filter Reference — ICMP](https://www.wireshark.org/docs/dfref/i/icmp.html)
- [Linux traceroute manual](https://man7.org/linux/man-pages/man8/traceroute.8.html)
