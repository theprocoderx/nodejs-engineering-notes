## 10. Knowledge Check — Answers

### 1. What is network performance?

**Network performance** refers to how effectively a network transfers data between devices.

It is evaluated using several metrics, including:

- Bandwidth
- Throughput
- Latency
- Jitter
- Packet loss

Good network performance generally means high throughput, low latency, low jitter, and minimal packet loss.

### 2. What is bandwidth?

**Bandwidth** is the maximum data-carrying capacity of a network connection under specified conditions.

It is commonly measured in bits per second (bps), such as:

- Kbps — Kilobits per second
- Mbps — Megabits per second
- Gbps — Gigabits per second

For example, a network connection with a bandwidth of 100 Mbps has a theoretical capacity of 100 million bits per second.

### 3. What is throughput?

**Throughput** is the actual amount of data successfully transferred over a network connection within a given period.

It is commonly measured in bits per second (bps).

For example, if a network connection has a bandwidth of 100 Mbps but transfers data at 75 Mbps, its throughput is 75 Mbps.

### 4. What is latency?

**Latency** is the time taken for data to travel from one point to another across a network.

It is commonly measured in milliseconds (ms).

Lower latency generally means faster network responsiveness.

For example, when a user clicks a link, latency contributes to the time required for the request to reach the server and for a response to begin returning.

### 5. What is the difference between bandwidth and throughput?

| Bandwidth                                                  | Throughput                                  |
| ---------------------------------------------------------- | ------------------------------------------- |
| Represents the available or maximum data-carrying capacity | Represents the actual data transfer rate    |
| Describes network capacity                                 | Describes actual network performance        |
| Usually determined by connection and network limitations   | Varies with network conditions and overhead |
| Generally expressed in bps                                 | Generally expressed in bps                  |

**Example:**

If a network connection has a bandwidth of 100 Mbps but the actual data transfer rate is 70 Mbps:

- Bandwidth = 100 Mbps
- Throughput = 70 Mbps

### 6. Why can actual throughput be lower than available bandwidth?

Actual throughput can be lower than available bandwidth because of several factors:

1. Network congestion.
2. Protocol overhead from TCP/IP and other protocols.
3. Packet loss and retransmissions.
4. Network latency.
5. Server processing and storage limitations.
6. Hardware limitations.
7. Wi-Fi interference and signal quality.
8. Traffic shaping or bandwidth restrictions imposed by an ISP.

Therefore, available bandwidth does not guarantee that applications will achieve the same throughput.

### 7. What is Round-Trip Time (RTT)?

**Round-Trip Time (RTT)** is the total time taken for a packet to travel from the source to the destination and for a response to return to the source.

It is commonly measured in milliseconds (ms).

For example, if a ping request receives a reply after 20 ms, the measured RTT is 20 ms.

RTT includes the delays encountered in both directions.

### 8. Which unit is commonly used to measure network latency?

Network latency is commonly measured in **milliseconds (ms)**.

For example:

- 5 ms — Very low latency
- 20 ms — Relatively low latency
- 100 ms — Higher latency
- 300 ms — High latency for many interactive applications

Actual acceptable latency depends on the application and network requirements.

### 9. What factors can affect network latency?

Several factors can affect network latency:

1. **Physical Distance:** Longer distances between devices generally increase propagation delay.
2. **Network Congestion:** Heavy network traffic can increase queuing delays.
3. **Routing:** Different network paths can have different delays.
4. **Transmission Medium:** Copper, fiber-optic, and wireless connections have different characteristics.
5. **Network Equipment:** Routers, switches, and firewalls introduce processing delays.
6. **Packet Size:** Larger packets take longer to transmit over a link with a given data rate.
7. **Wireless Interference:** Signal interference and retransmissions can increase delays.
8. **Server Processing:** The destination device may take time to process requests and generate responses.

### 10. Can a network have high bandwidth and high latency simultaneously?

Yes. A network can have high bandwidth and high latency simultaneously because bandwidth and latency measure different aspects of network performance.

- **Bandwidth** measures data-carrying capacity.
- **Latency** measures communication delay.

For example, a high-capacity satellite connection may provide substantial bandwidth but have relatively high latency because of the long distance signals travel.

Therefore, high bandwidth does not necessarily mean low latency.

### 11. What is jitter?

**Jitter** is the variation in packet delay over time.

For example, consider these measured packet delays:

```text
Packet 1: 20 ms
Packet 2: 22 ms
Packet 3: 45 ms
Packet 4: 18 ms
Packet 5: 35 ms
```

The variation in delay between packets indicates jitter.

High jitter can negatively affect:

- Video conferencing
- Voice calls
- Online gaming
- Live streaming

These applications benefit from consistent packet delivery timing.

### 12. What is packet loss?

**Packet loss** occurs when one or more packets fail to reach their intended destination.

Common causes include:

- Network congestion.
- Faulty network hardware.
- Wireless interference.
- Poor signal strength.
- Routing problems.
- Network configuration errors.

Packet loss can reduce network performance and negatively affect real-time communication and data transfers.

### 13. How can packet loss affect TCP throughput?

Packet loss can reduce TCP throughput because TCP interprets certain packet-loss signals as an indication of network congestion.

When TCP detects congestion, its congestion-control algorithm may reduce the congestion window, limiting the amount of unacknowledged data that can be transmitted.

Lost segments may also need retransmission, consuming additional network capacity and increasing transfer time.

As a result, packet loss can significantly reduce TCP throughput.

### 14. What is the purpose of TCP congestion control?

**TCP congestion control** prevents a sender from overwhelming the network with more data than the network can handle.

Its main purposes include:

- Reducing network congestion.
- Adjusting the transmission rate according to network conditions.
- Minimizing packet loss caused by congestion.
- Improving network stability.
- Sharing network capacity more efficiently.

TCP uses mechanisms such as Slow Start, Congestion Avoidance, and congestion recovery to regulate data transmission.

### 15. What is the TCP receive window?

The **TCP receive window (rwnd)** is the amount of data, measured in bytes, that a receiver is currently willing to accept without requiring an acknowledgment.

It is advertised by the receiving device in TCP headers.

Its purpose is to implement **flow control**, preventing a sender from overwhelming the receiver's available buffer capacity.

The receive window is different from the congestion window (cwnd), which is controlled by the sender's congestion-control algorithm.

### 16. What is the Bandwidth-Delay Product (BDP)?

The **Bandwidth-Delay Product (BDP)** represents the amount of data that can be in transit on a network path at a given time, based on its bandwidth and RTT.

It helps determine how much data should be in flight to utilize a network connection efficiently.

**Formula:**

\[
BDP = Bandwidth \times RTT
\]

For example:

Given:

- Bandwidth = 100 Mbps
- RTT = 50 ms = 0.05 seconds

Calculation:

\[
BDP = 100,000,000 \times 0.05
\]

\[
BDP = 5,000,000 \text{ bits}
\]

Converting bits into bytes:

\[
BDP = \frac{5,000,000}{8}
\]

\[
BDP = 625,000 \text{ bytes}
\]

Therefore, the BDP is approximately **625 KB** (decimal).

This means approximately 625 KB of data needs to be in flight to fully utilize a 100 Mbps connection with a 50 ms RTT, assuming no other bottlenecks.

### 17. How does latency affect TCP communication?

Latency affects TCP communication because TCP relies on acknowledgments and feedback between the sender and receiver.

Higher latency can:

1. Increase the time required for acknowledgments to return.
2. Delay retransmission of lost segments.
3. Reduce throughput when the amount of data in flight is insufficient.
4. Increase the time required to establish a TCP connection.
5. Increase the response time of applications that require multiple request-response exchanges.

TCP can still achieve high throughput over high-latency connections when sufficient data is allowed in flight and the network can support it.

### 18. Which command can be used to measure network RTT?

The **`ping`** command is commonly used to measure network Round-Trip Time (RTT).

Example:

```bash
ping 8.8.8.8
```

Sample output:

```text
Reply from 8.8.8.8: bytes=32 time=15ms TTL=117
Reply from 8.8.8.8: bytes=32 time=17ms TTL=117
Reply from 8.8.8.8: bytes=32 time=14ms TTL=117
```

The `time` value represents the RTT for each reply.

**Note:** Ping measures ICMP round-trip time, not the exact latency of every application or transport connection.

### 19. Why might SCP transfer speeds differ from the bandwidth reported by a speed test?

SCP transfer speed may differ from the bandwidth reported by a speed test because both measure network performance under different conditions.

A speed test generally measures achievable throughput using optimized connections to nearby test servers, often with multiple parallel streams.

SCP transfers files using SSH, which introduces additional processing and protocol overhead.

Other factors include:

1. SSH encryption and decryption overhead.
2. TCP protocol overhead.
3. Network latency.
4. Packet loss and retransmissions.
5. Disk read and write speeds.
6. CPU performance.
7. Server-side limitations.
8. The number of simultaneous TCP connections.
9. Wi-Fi signal quality and interference.

For example, a speed test may report 100 Mbps, while an SCP file transfer achieves only 60 Mbps.

This does not necessarily indicate a network problem because SCP performance also depends on the endpoints, SSH processing, storage, and transfer conditions.

### 20. Why should network performance be evaluated using multiple metrics?

Network performance should be evaluated using multiple metrics because no single metric provides a complete picture of network quality.

Each metric measures a different aspect:

| Metric      | What It Measures                                                     |
| ----------- | -------------------------------------------------------------------- |
| Bandwidth   | Maximum data-carrying capacity                                       |
| Throughput  | Actual data transfer rate                                            |
| Latency     | Communication delay                                                  |
| RTT         | Round-trip communication time                                        |
| Jitter      | Variation in packet delay                                            |
| Packet Loss | Percentage or number of packets that fail to reach their destination |

For example:

- High bandwidth with high latency can affect interactive applications.
- High throughput with significant packet loss may indicate unstable communication.
- Low latency with high jitter can affect voice and video quality.
- High bandwidth with low throughput may indicate congestion or another bottleneck.

Evaluating multiple metrics provides a more accurate understanding of network performance and helps identify the underlying causes of network problems.

---

**Key Takeaway:**

Network performance depends on several interconnected factors. Bandwidth represents network capacity, throughput represents actual transfer speed, latency measures communication delay, jitter measures delay variation, and packet loss indicates unsuccessful packet delivery. Understanding these metrics together is essential for analyzing and troubleshooting real-world networks.
