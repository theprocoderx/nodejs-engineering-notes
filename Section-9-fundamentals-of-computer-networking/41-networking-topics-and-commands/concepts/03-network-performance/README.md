# 03. Network Performance: Bandwidth, Throughput and Latency

## Overview

Network performance describes how efficiently data travels across a network.

Three important metrics are **Bandwidth, Throughput, and Latency**. These metrics help evaluate network capacity, actual data-transfer performance, and communication delay.

Although these terms are related, they describe different aspects of network performance.

In this lesson, we will understand these concepts, explore the factors that affect them, and perform practical experiments using PowerShell, Ubuntu WSL, and existing networking tools.

## 1. Bandwidth

**Bandwidth** is the maximum data-transfer capacity of a network connection over a given period.

It represents how much data a network connection can theoretically carry per second under specified conditions.

Bandwidth is commonly measured in bits per second (bps).

### Common Units

| Unit | Meaning             |
| ---- | ------------------- |
| bps  | Bits per second     |
| Kbps | Kilobits per second |
| Mbps | Megabits per second |
| Gbps | Gigabits per second |
| Tbps | Terabits per second |

### Example

Suppose an ISP provides an internet connection with:

- Download bandwidth: 100 Mbps
- Upload bandwidth: 50 Mbps

This means the connection has a nominal download capacity of 100 megabits per second and upload capacity of 50 megabits per second.

Actual data-transfer rates may be lower because of protocol overhead, congestion, server limitations, and other network conditions.

### Bandwidth Analogy

Think of a road:

- A narrow road can accommodate fewer vehicles at once.
- A wider road can accommodate more vehicles at once.

Similarly, a network connection with greater bandwidth can carry more data per second.

**Important:** Bandwidth describes capacity, not the actual speed achieved by an individual transfer.

## 2. Throughput

**Throughput** is the actual amount of data successfully transferred through a network during a specific period.

Unlike bandwidth, throughput represents achieved performance rather than theoretical capacity.

Throughput is also commonly measured in bits per second.

### Example

Suppose a network connection has a bandwidth of 100 Mbps.

During a file-transfer experiment, the actual measured throughput is 75 Mbps.

| Metric              |    Value |
| ------------------- | -------: |
| Available bandwidth | 100 Mbps |
| Actual throughput   |  75 Mbps |
| Difference          |  25 Mbps |

The difference can result from network overhead, congestion, packet loss, server performance, and other limitations.

### Factors Affecting Throughput

- Network congestion.
- Packet loss.
- Protocol overhead.
- Server processing capacity.
- Client processing capacity.
- Network hardware.
- Wi-Fi signal quality.
- TCP congestion control.
- Available bandwidth.

### Throughput Analogy

Imagine a road that can theoretically carry 100 vehicles per minute.

However, due to traffic congestion and road conditions, only 75 vehicles pass through each minute.

The actual number of vehicles passing through represents throughput.

**Important:** Throughput is not necessarily equal to bandwidth.

## 3. Latency

**Latency** is the time required for data to travel from a source to a destination.

In network troubleshooting, latency is commonly measured using Round-Trip Time (RTT), which measures the time taken for a packet to travel to a destination and for its response to return.

Latency is generally measured in milliseconds (ms).

### Example

Suppose you send an ICMP Echo Request to a server and receive its Echo Reply after 20 milliseconds.

The measured round-trip time is approximately 20 ms.

### Common Latency Categories

These are general illustrative ranges, not universal performance standards.

| Latency      | General Interpretation                          |
| ------------ | ----------------------------------------------- |
| 0–20 ms      | Very low latency                                |
| 20–50 ms     | Low latency                                     |
| 50–100 ms    | Moderate latency                                |
| 100–200 ms   | High latency for many interactive applications  |
| Above 200 ms | Noticeable delay in many real-time applications |

Actual acceptable latency depends on the application, network path, and user requirements.

### Factors Affecting Latency

- Physical distance between devices.
- Number of network hops.
- Routing efficiency.
- Network congestion.
- Processing delays.
- Transmission delays.
- Propagation delays.
- Queueing delays.

### Latency Analogy

Imagine sending a letter to another city and waiting for a reply.

The time between sending the letter and receiving the response represents the communication delay.

Similarly, network latency measures the time required for data to travel through a network.

## 4. Difference Between Bandwidth, Throughput and Latency

These three metrics describe different aspects of network performance.

| Metric     | What It Measures                   | Common Unit  |
| ---------- | ---------------------------------- | ------------ |
| Bandwidth  | Maximum data-transfer capacity     | Mbps / Gbps  |
| Throughput | Actual achieved data-transfer rate | Mbps / Gbps  |
| Latency    | Communication delay                | Milliseconds |

### Real-World Example

Suppose you have a network connection with:

- Bandwidth: 100 Mbps
- Throughput: 75 Mbps
- Latency: 20 ms

Interpretation:

1. The connection has a nominal capacity of 100 Mbps.
2. The actual measured transfer rate is 75 Mbps.
3. A diagnostic round trip takes approximately 20 milliseconds.

A network can have high bandwidth but high latency, or low bandwidth but low latency.

These metrics should therefore be evaluated independently.

## 5. Other Important Network Performance Metrics

Besides bandwidth, throughput, and latency, several other metrics help evaluate network performance.

### 5.1 Jitter

Jitter refers to variation in packet delay over time.

For example:

| Packet |   RTT |
| ------ | ----: |
| 1      | 20 ms |
| 2      | 22 ms |
| 3      | 45 ms |
| 4      | 21 ms |

The varying response times indicate inconsistent packet delay.

High jitter can negatively affect:

- Voice calls.
- Video conferencing.
- Online gaming.
- Real-time communication.

### 5.2 Packet Loss

Packet loss occurs when transmitted packets fail to reach their intended destination.

For example:

If 100 packets are transmitted and 5 are lost:

\[
\text{Packet Loss} = \frac{5}{100}\times100 = 5\%
\]

Packet loss can cause:

- TCP retransmissions.
- Reduced throughput.
- Audio interruptions.
- Video quality degradation.
- Unstable network communication.

### 5.3 Round-Trip Time (RTT)

RTT is the total time taken for a packet to travel from the source to the destination and for a response to return.

Ping commonly reports RTT values.

RTT is useful for measuring network responsiveness, but it is not the same as one-way latency.

## 6. Relationship Between Bandwidth, Throughput and Latency

These metrics influence the overall network experience, but they are not interchangeable.

Consider downloading a large file:

- Bandwidth determines the nominal capacity available.
- Throughput determines how quickly data is actually being transferred.
- Latency affects the time required for communication between the client and server.

A high-bandwidth connection may still perform poorly if there is severe packet loss, congestion, or a slow server.

Similarly, a low-latency connection does not necessarily provide high download speeds.

## 7. Network Performance and TCP

TCP performance depends on more than available bandwidth.

TCP uses mechanisms such as:

- Congestion control.
- Flow control.
- Acknowledgements.
- Retransmissions.
- Sliding windows.

### TCP Window

The TCP receive window indicates how much data a receiver is currently willing to accept without requiring additional acknowledgements.

The effective amount of data in flight is also influenced by the congestion window.

### Bandwidth-Delay Product (BDP)

The Bandwidth-Delay Product estimates how much data can be in transit on a network path.

\[
BDP = Bandwidth \times RTT
\]

For example:

- Bandwidth: 100 Mbps
- RTT: 50 ms

Convert the values into bits per second and seconds:

\[
BDP = 100,000,000 \times 0.05
\]

\[
BDP = 5,000,000 \text{ bits}
\]

\[
BDP = 625,000 \text{ bytes}
\]

Therefore, approximately 625 KB of data can be in transit to fill this bandwidth-delay product.

This concept helps explain why TCP window sizes and network latency influence achievable throughput.

## 8. Practical Experiments

The following experiments help measure and understand network performance.

### Experiment 1 – Measure Internet Bandwidth

Use a browser-based speed test.

Example:

`https://www.speedtest.net/`

**Observe:**

- Download speed.
- Upload speed.
- Idle latency.
- Loaded latency, if reported.

Record the results with the test date and server location.

### Experiment 2 – Measure Network Latency Using Ping

Open PowerShell:

```powershell
ping -n 10 google.com
```

**Observe:**

- Response time.
- Minimum RTT.
- Maximum RTT.
- Average RTT.
- Packet loss.

Example output:

```text
Packets: Sent = 10, Received = 10, Lost = 0 (0% loss)

Approximate round trip times in milli-seconds:
Minimum = 14ms, Maximum = 25ms, Average = 18ms
```

The values are illustrative.

### Experiment 3 – Measure Local Network Latency

Ping your local router:

```powershell
ping -n 10 192.168.31.1
```

This helps evaluate communication between your laptop and the router without involving an external internet destination.

### Experiment 4 – Measure Throughput Using SCP

Use your existing SSH/SCP setup to transfer a file between Windows, WSL, or Termux.

Example:

```bash
scp -P 8022 large-file.zip user@192.168.31.155:~/
```

Observe:

- File size.
- Transfer duration.
- Reported transfer rate.
- Network conditions.
- Any interruptions.

Compare the actual file-transfer rate with your internet or LAN connection capacity.

**Important:** SCP's reported rate is an application-level transfer rate. It is not necessarily identical to raw network throughput because protocol overhead, encryption, storage speed, and other factors affect the result.

### Experiment 5 – Inspect TCP Traffic Using Wireshark

1. Open Wireshark.
2. Select the active network interface.
3. Start packet capture.
4. Transfer a file using SCP.
5. Stop packet capture.
6. Apply the following display filter:

```text
tcp
```

Observe:

- TCP segments.
- Acknowledgements.
- Retransmissions.
- Duplicate ACKs.
- TCP window information.
- Transfer duration.

This experiment helps connect TCP behavior with throughput.

### Experiment 6 – Compare Local and Remote Latency

Run:

```powershell
ping -n 10 192.168.31.1
ping -n 10 google.com
```

Compare the average RTT values.

The local router generally has a shorter network path than a remote internet destination, although actual results depend on network conditions.

## 9. Important Observations

- Bandwidth represents network capacity.
- Throughput represents actual achieved data-transfer performance.
- Latency represents communication delay.
- RTT measures the complete round-trip time.
- Jitter measures variation in packet delay.
- Packet loss can reduce network performance.
- High bandwidth does not guarantee high throughput.
- Low latency does not guarantee high bandwidth.
- TCP congestion control can affect throughput.
- SCP transfer rates are influenced by encryption and storage performance.
- Network performance should be evaluated using multiple metrics.

## 10. Knowledge Check

1. What is network performance?
2. What is bandwidth?
3. What is throughput?
4. What is latency?
5. What is the difference between bandwidth and throughput?
6. Why can actual throughput be lower than available bandwidth?
7. What is Round-Trip Time (RTT)?
8. Which unit is commonly used to measure network latency?
9. What factors can affect network latency?
10. Can a network have high bandwidth and high latency simultaneously?
11. What is jitter?
12. What is packet loss?
13. How can packet loss affect TCP throughput?
14. What is the purpose of TCP congestion control?
15. What is the TCP receive window?
16. What is the Bandwidth-Delay Product (BDP)?
17. How does latency affect TCP communication?
18. Which command can be used to measure network RTT?
19. Why might SCP transfer speeds differ from the bandwidth reported by a speed test?
20. Why should network performance be evaluated using multiple metrics?

## Conclusion

Bandwidth, throughput, and latency are fundamental metrics used to evaluate network performance.

Bandwidth describes the maximum data-transfer capacity, throughput describes the actual achieved transfer rate, and latency measures communication delay.

Additional metrics such as jitter, packet loss, and RTT provide a more complete understanding of network behavior.

By combining these measurements with tools such as Ping, Speedtest, SCP, and Wireshark, network performance can be investigated through practical experiments.

**Key takeaway:** A fast network is not determined by bandwidth alone. Actual performance depends on throughput, latency, packet loss, jitter, congestion, and the behavior of the protocols involved.
