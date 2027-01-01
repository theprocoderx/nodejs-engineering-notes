# Experiment 01 – Ping Command and ICMP Packet Analysis

## 1. Overview

The `ping` command is a network diagnostic utility used to test whether a destination is reachable over an IP network and measure the Round-Trip Time (RTT) of probe messages.

It primarily uses:

- ICMP Echo Request
- ICMP Echo Reply

Ping is useful for troubleshooting:

- Network connectivity.
- Host reachability.
- Network latency.
- Packet loss.
- Connectivity between devices.
- Basic DNS resolution and external network reachability.

**Important:** A successful ping indicates that the destination responded to ICMP Echo Requests. A failed ping does not necessarily mean the destination is unavailable because firewalls and network policies may block ICMP traffic.

## 2. How Does Ping Work?

When you execute a ping command, your computer sends an ICMP Echo Request to the destination.

If the destination allows and supports ICMP Echo responses, it sends an ICMP Echo Reply.

### Communication Flow

```text
Source Computer                         Destination
      |                                      |
      |-------- ICMP Echo Request ---------->|
      |                                      |
      |<------- ICMP Echo Reply -------------|
      |                                      |
      |                                      |
      |          RTT Calculated              |
```

The time taken for the request to reach the destination and for the response to return is measured as the Round-Trip Time.

## 3. Important Networking Concepts

### 3.1 ICMP (Internet Control Message Protocol)

ICMP is a network-layer protocol used by network devices to exchange control, diagnostic, and error-reporting messages.

Ping uses ICMP Echo Request and Echo Reply messages to test basic IP reachability.

Unlike TCP and UDP, ICMP does not use port numbers.

### 3.2 ICMP Echo Request

An ICMP message sent by the source device to check whether the destination can respond.

For IPv4:

- Type: `8`
- Code: `0`

### 3.3 ICMP Echo Reply

An ICMP message returned by the destination in response to an Echo Request.

For IPv4:

- Type: `0`
- Code: `0`

### 3.4 Round-Trip Time (RTT)

RTT is the time required for a packet to travel from the source to the destination and for the response to return.

It is generally displayed in milliseconds (ms).

Example:

```text
Reply from 8.8.8.8: bytes=32 time=12ms TTL=117
```

The measured round-trip time is approximately 12 milliseconds.

### 3.5 Packet Loss

Packet loss occurs when transmitted packets do not successfully reach their intended destination or their responses do not return.

Example:

```text
Sent = 4, Received = 3, Lost = 1 (25% loss)
```

One out of four Echo Requests did not receive a response.

Possible causes include:

- Network congestion.
- Wireless interference.
- Routing problems.
- Device or network failures.
- Firewall filtering.

### 3.6 Time To Live (TTL)

TTL is a field in the IPv4 header that limits how many router hops a packet can traverse.

Each forwarding router normally decrements the TTL value. When it reaches zero, the packet is discarded.

**Important:** TTL is not the time taken by a packet. It is a hop-limiting value.

## 4. Basic Ping Syntax

### Windows PowerShell

```powershell
ping <destination>
```

Example:

```powershell
ping google.com
```

### Linux / Ubuntu

```bash
ping <destination>
```

Example:

```bash
ping google.com
```

**Difference:**

- Windows sends four requests by default.
- Linux typically continues sending requests until stopped using `Ctrl + C`.

## 5. Practical Experiments – Windows PowerShell

The following experiments were performed on a Windows laptop connected to a home Wi-Fi network.

### Experiment 1: Ping the Loopback Address

**Command:**

```powershell
ping 127.0.0.1
```

**Observed output:**

```text
Pinging 127.0.0.1 with 32 bytes of data:
Reply from 127.0.0.1: bytes=32 time<1ms TTL=128
Reply from 127.0.0.1: bytes=32 time<1ms TTL=128
Reply from 127.0.0.1: bytes=32 time<1ms TTL=128
Reply from 127.0.0.1: bytes=32 time<1ms TTL=128

Ping statistics for 127.0.0.1:
    Packets: Sent = 4, Received = 4, Lost = 0 (0% loss),
Approximate round trip times in milli-seconds:
    Minimum = 0ms, Maximum = 0ms, Average = 0ms
```

**Observations:**

- All four packets received replies.
- Packet loss was 0%.
- RTT was less than 1 millisecond.
- TTL was 128.

**Learning:**

`127.0.0.1` is the IPv4 loopback address. It sends traffic back to the local computer without requiring communication with the router or an external network.

This test verifies that the local IPv4 networking stack is responding.

### Experiment 2: Ping the Default Gateway

**Command:**

```powershell
ping 192.168.31.1
```

**Observed output:**

```text
Pinging 192.168.31.1 with 32 bytes of data:
Reply from 192.168.31.1: bytes=32 time=2ms TTL=64
Reply from 192.168.31.1: bytes=32 time=2ms TTL=64
Reply from 192.168.31.1: bytes=32 time=2ms TTL=64
Reply from 192.168.31.1: bytes=32 time=2ms TTL=64

Ping statistics for 192.168.31.1:
    Packets: Sent = 4, Received = 4, Lost = 0 (0% loss),
Approximate round trip times in milli-seconds:
    Minimum = 2ms, Maximum = 2ms, Average = 2ms
```

**Observations:**

- All four packets received replies.
- Packet loss was 0%.
- Average RTT was 2 milliseconds.
- TTL was 64.

**Learning:**

`192.168.31.1` is the local router's LAN address and default gateway.

This test verifies IP connectivity between the laptop and the local router.

### Experiment 3: Ping a Public IP Address

**Command:**

```powershell
ping 8.8.8.8
```

**Observed output:**

```text
Pinging 8.8.8.8 with 32 bytes of data:
Reply from 8.8.8.8: bytes=32 time=4ms TTL=117
Reply from 8.8.8.8: bytes=32 time=3ms TTL=117
Reply from 8.8.8.8: bytes=32 time=6ms TTL=117
Reply from 8.8.8.8: bytes=32 time=6ms TTL=117

Ping statistics for 8.8.8.8:
    Packets: Sent = 4, Received = 4, Lost = 0 (0% loss),
Approximate round trip times in milli-seconds:
    Minimum = 3ms, Maximum = 6ms, Average = 4ms
```

**Observations:**

- All four packets received replies.
- Packet loss was 0%.
- Average RTT was 4 milliseconds.
- TTL was 117.

**Learning:**

`8.8.8.8` is Google's public DNS server address.

This test checks external IPv4 reachability without requiring DNS resolution for the destination hostname.

### Experiment 4: Ping a Domain Name

**Command:**

```powershell
ping google.com
```

**Observed output:**

```text
Pinging google.com [192.178.177.102] with 32 bytes of data:
Reply from 192.178.177.102: bytes=32 time=6ms TTL=114
Reply from 192.178.177.102: bytes=32 time=5ms TTL=114
Reply from 192.178.177.102: bytes=32 time=7ms TTL=114
Reply from 192.178.177.102: bytes=32 time=7ms TTL=114

Ping statistics for 192.178.177.102:
    Packets: Sent = 4, Received = 4, Lost = 0 (0% loss),
Approximate round trip times in milli-seconds:
    Minimum = 5ms, Maximum = 7ms, Average = 6ms
```

**Observations:**

- `google.com` resolved to `192.178.177.102`.
- All four packets received replies.
- Packet loss was 0%.
- Average RTT was 6 milliseconds.
- TTL was 114.

**Learning:**

Before sending ICMP Echo Requests, Windows resolved the domain name into an IP address through DNS.

```text
ping google.com
       |
       v
DNS Resolution
       |
       v
google.com -> 192.178.177.102
       |
       v
ICMP Echo Request
       |
       v
ICMP Echo Reply
```

This experiment verifies both hostname resolution and ICMP reachability of the resolved destination.

### Experiment 5: Ping Another Device on the LAN

Find the current IPv4 address of another device connected to your home network.

Example:

```powershell
ping 192.168.31.155
```

Replace the example with the device's current IP address.

**Learning:**

This tests local network connectivity between two devices.

The destination device must be reachable and configured to respond to ICMP Echo Requests.

### Experiment 6: Run a Continuous Ping

**Command:**

```powershell
ping 8.8.8.8 -t
```

Unlike the default Windows ping command, which sends four requests, `-t` continuously sends Echo Requests until stopped.

Stop the test using:

```text
Ctrl + C
```

**Observed output:**

```text
Pinging 8.8.8.8 with 32 bytes of data:
Reply from 8.8.8.8: bytes=32 time=9ms TTL=117
Reply from 8.8.8.8: bytes=32 time=5ms TTL=117
Reply from 8.8.8.8: bytes=32 time=7ms TTL=117
Reply from 8.8.8.8: bytes=32 time=4ms TTL=117
Reply from 8.8.8.8: bytes=32 time=13ms TTL=117
Reply from 8.8.8.8: bytes=32 time=6ms TTL=117
Reply from 8.8.8.8: bytes=32 time=6ms TTL=117
Reply from 8.8.8.8: bytes=32 time=6ms TTL=117
Reply from 8.8.8.8: bytes=32 time=6ms TTL=117
Reply from 8.8.8.8: bytes=32 time=4ms TTL=117
Reply from 8.8.8.8: bytes=32 time=6ms TTL=117
Reply from 8.8.8.8: bytes=32 time=9ms TTL=117
Reply from 8.8.8.8: bytes=32 time=6ms TTL=117
Reply from 8.8.8.8: bytes=32 time=3ms TTL=117
Reply from 8.8.8.8: bytes=32 time=6ms TTL=117
Reply from 8.8.8.8: bytes=32 time=4ms TTL=117
Reply from 8.8.8.8: bytes=32 time=6ms TTL=117
Reply from 8.8.8.8: bytes=32 time=6ms TTL=117
Reply from 8.8.8.8: bytes=32 time=6ms TTL=117
Reply from 8.8.8.8: bytes=32 time=7ms TTL=117
Reply from 8.8.8.8: bytes=32 time=7ms TTL=117
Reply from 8.8.8.8: bytes=32 time=7ms TTL=117
Reply from 8.8.8.8: bytes=32 time=9ms TTL=117
Reply from 8.8.8.8: bytes=32 time=4ms TTL=117
Reply from 8.8.8.8: bytes=32 time=6ms TTL=117
Reply from 8.8.8.8: bytes=32 time=11ms TTL=117
Reply from 8.8.8.8: bytes=32 time=6ms TTL=117
Reply from 8.8.8.8: bytes=32 time=7ms TTL=117
Reply from 8.8.8.8: bytes=32 time=13ms TTL=117
Reply from 8.8.8.8: bytes=32 time=13ms TTL=117
Reply from 8.8.8.8: bytes=32 time=9ms TTL=117
Reply from 8.8.8.8: bytes=32 time=8ms TTL=117
Reply from 8.8.8.8: bytes=32 time=6ms TTL=117
Reply from 8.8.8.8: bytes=32 time=7ms TTL=117
Reply from 8.8.8.8: bytes=32 time=4ms TTL=117

Ping statistics for 8.8.8.8:
    Packets: Sent = 35, Received = 35, Lost = 0 (0% loss),
Approximate round trip times in milli-seconds:
    Minimum = 3ms, Maximum = 13ms, Average = 6ms
```

**Observations:**

| Metric           | Observed result |
| ---------------- | --------------: |
| Destination      |       `8.8.8.8` |
| Packets sent     |              35 |
| Packets received |              35 |
| Packets lost     |               0 |
| Packet loss      |              0% |
| Minimum RTT      |            3 ms |
| Maximum RTT      |           13 ms |
| Average RTT      |            6 ms |
| TTL              |             117 |

**Learning:**

- The `-t` option continuously sends ICMP Echo Requests.
- `Ctrl + C` stops the continuous ping and displays final statistics.
- RTT values can vary because network conditions and packet-processing times are not perfectly constant.
- The observed RTT range was 3–13 ms.
- No packet loss occurred during this test.

Latency variation is often discussed using the term **jitter**. However, minimum and maximum RTT values alone do not constitute a formal jitter measurement.

### Experiment 7: Limit the Number of Requests

```powershell
ping -n 10 google.com
```

Here, `-n` specifies the number of Echo Requests.

### Experiment 8: Set a Custom Timeout

```powershell
ping -w 2000 google.com
```

Here:

- `-w` specifies the timeout in milliseconds.
- `2000` means 2 seconds.

### Experiment 9: Set a Custom Packet Size

```powershell
ping -l 1000 google.com
```

Here:

- `-l` specifies the ICMP data payload size.
- `1000` means 1000 bytes of ICMP data.

This helps investigate how different packet sizes affect connectivity.

### Experiment 10: Set the Don't Fragment Flag

```powershell
ping -f -l 1472 8.8.8.8
```

Here:

- `-f` sets the Don't Fragment flag for IPv4.
- `-l` specifies the ICMP data payload size.

An IPv4 header and ICMP header normally add 28 bytes, so a 1472-byte payload produces a 1500-byte IPv4 packet when there are no IP options.

This experiment can help investigate Path MTU behavior.

A failed test does not automatically prove an MTU problem. ICMP filtering and other network conditions can also affect the result.

## 6. Common Windows Ping Options

| Option | Purpose                                          |
| ------ | ------------------------------------------------ |
| `-t`   | Ping continuously until stopped                  |
| `-n`   | Specify the number of Echo Requests              |
| `-w`   | Set timeout in milliseconds                      |
| `-l`   | Set the ICMP data payload size                   |
| `-f`   | Set the Don't Fragment flag for IPv4             |
| `-4`   | Force IPv4                                       |
| `-6`   | Force IPv6                                       |
| `-a`   | Resolve an IP address to a hostname, if possible |

To view all available options:

```powershell
ping /?
```

## 7. Practical Experiments – Ubuntu WSL

### Experiment 1: Ping a Domain

```bash
ping google.com
```

Stop using `Ctrl + C`.

### Experiment 2: Send a Limited Number of Requests

```bash
ping -c 5 google.com
```

Here, `-c` specifies the number of packets to send.

### Experiment 3: Ping the Local Router

```bash
ping -c 5 192.168.31.1
```

Replace the address if your gateway is different.

### Experiment 4: Set the Packet Size

```bash
ping -s 1000 -c 5 google.com
```

Here:

- `-s` specifies the ICMP data payload size.
- `-c` specifies the number of requests.

### Experiment 5: Set the Interval

```bash
ping -i 2 -c 5 google.com
```

Here:

- `-i` specifies the interval in seconds.
- `2` means two seconds between requests.

## 8. Understanding Ping Output

Example:

```text
Pinging google.com [142.250.183.14] with 32 bytes of data:

Reply from 142.250.183.14: bytes=32 time=12ms TTL=116
Reply from 142.250.183.14: bytes=32 time=14ms TTL=116
Reply from 142.250.183.14: bytes=32 time=11ms TTL=116
Reply from 142.250.183.14: bytes=32 time=13ms TTL=116

Ping statistics for 142.250.183.14:
    Packets: Sent = 4, Received = 4, Lost = 0 (0% loss),

Approximate round trip times in milli-seconds:
    Minimum = 11ms, Maximum = 14ms, Average = 12ms
```

### Output Explanation

| Field          | Meaning                                     |
| -------------- | ------------------------------------------- |
| Destination IP | IP address resolved for the hostname        |
| bytes          | ICMP data payload size                      |
| time           | Measured round-trip time                    |
| TTL            | Remaining IPv4 Time To Live value           |
| Sent           | Number of requests transmitted              |
| Received       | Number of replies received                  |
| Lost           | Number of requests without a received reply |
| Minimum        | Lowest measured RTT                         |
| Maximum        | Highest measured RTT                        |
| Average        | Average measured RTT                        |

## 9. Inspect Ping Traffic Using Wireshark

Wireshark is a network protocol analyzer used to capture and inspect packets exchanged between network devices.

In this experiment, we use Wireshark to observe the ICMP packets generated by the Windows `ping` command.

### 9.1 Environment

| Component         | Configuration                   |
| ----------------- | ------------------------------- |
| Operating System  | Windows 10                      |
| Packet Analyzer   | Wireshark                       |
| Network Interface | WiFi 2 (Realtek 8821CU USB NIC) |
| Source IP         | `192.168.31.64`                 |
| Destination IP    | `8.8.8.8`                       |
| Protocol          | ICMP                            |
| Display Filter    | `icmp`                          |

### 9.2 Start Wireshark Capture

1. Open Wireshark.
2. Identify the active network interface.
3. Select `WiFi 2`.
4. Double-click the interface to start capturing packets.

### 9.3 Generate ICMP Traffic

Open PowerShell and execute:

```powershell
ping -n 5 8.8.8.8
```

This command sends five ICMP Echo Requests to Google's public DNS server.

Wait until all five requests finish.

Stop the Wireshark capture using the red Stop button.

### 9.4 Apply the ICMP Display Filter

Enter the following display filter:

```wireshark
icmp
```

Press Enter.

Wireshark now displays ICMP packets captured during the experiment.

### 9.5 Understand the Captured Packet Flow

```text
Windows Laptop                         Google DNS
192.168.31.64                          8.8.8.8
      |                                    |
      |------- ICMP Echo Request -------->|
      |              Type 8                |
      |                                    |
      |<------- ICMP Echo Reply -----------|
      |              Type 0                |
      |                                    |
```

### 9.6 Analyze ICMP Echo Request

Select an Echo Request packet in the Packet List.

Expand the following section in Packet Details:

```text
Internet Control Message Protocol
```

Inspect these fields:

| Field           | Description                                       |
| --------------- | ------------------------------------------------- |
| Type            | Identifies the ICMP message type                  |
| Code            | Provides additional information about the message |
| Checksum        | Used to detect errors in the ICMP message         |
| Identifier      | Helps associate requests with replies             |
| Sequence Number | Identifies the individual Echo Request            |
| Data            | Contains the payload carried by the ICMP message  |

For an IPv4 Echo Request:

```text
Type: 8 (Echo Request)
Code: 0
```

### 9.7 Analyze ICMP Echo Reply

Select the corresponding Echo Reply packet.

Expand the ICMP section and inspect the same fields.

For an IPv4 Echo Reply:

```text
Type: 0 (Echo Reply)
Code: 0
```

Compare the Identifier and Sequence Number with the corresponding Echo Request.

Matching values help associate a reply with its original request.

### 9.8 Understand TTL in Captured Packets

TTL is an IPv4 header field that limits how long a packet can remain in a network.

Each forwarding router normally decrements the TTL value by one.

The observed TTL values in this capture were:

| Packet       | Observed TTL |
| ------------ | -----------: |
| Echo Request |          128 |
| Echo Reply   |          117 |

The reply TTL of 117 indicates that the value was reduced somewhere along its route.

**Important:** The original TTL of the reply is unknown, so the exact number of routers traversed cannot be determined from these values alone.

### 9.9 Actual Wireshark Capture Observations

The capture showed five ICMP Echo Request packets and five corresponding Echo Reply packets.

**Captured packet details:**

| Sequence Number | Request Frame | Reply Frame | Approx. RTT |
| --------------: | ------------: | ----------: | ----------: |
|              52 |           812 |         814 |     3.41 ms |
|              53 |           819 |         820 |     7.19 ms |
|              54 |           821 |         822 |     6.70 ms |
|              55 |           833 |         834 |     8.89 ms |
|              56 |           895 |         896 |     3.89 ms |

RTT values are calculated from the request and reply timestamps in the capture.

**Packet address information:**

| Field                  | Value           |
| ---------------------- | --------------- |
| Request Source IP      | `192.168.31.64` |
| Request Destination IP | `8.8.8.8`       |
| Reply Source IP        | `8.8.8.8`       |
| Reply Destination IP   | `192.168.31.64` |
| Request TTL            | `128`           |
| Reply TTL              | `117`           |

**Key observations:**

1. The laptop generated ICMP Echo Request packets.
2. The destination returned corresponding ICMP Echo Reply packets.
3. The request and reply packets used matching sequence numbers.
4. All five captured requests received corresponding replies.
5. The measured RTT values varied between approximately 3.41 ms and 8.89 ms.
6. The source and destination IP addresses were reversed in the reply packets.
7. The request and reply packets had different TTL values.

### 9.10 Useful Wireshark Display Filters

| Display Filter               | Purpose                                |
| ---------------------------- | -------------------------------------- |
| `icmp`                       | Display all captured ICMP packets      |
| `icmp.type == 8`             | Display Echo Request packets           |
| `icmp.type == 0`             | Display Echo Reply packets             |
| `ip.addr == 8.8.8.8`         | Display IPv4 packets involving 8.8.8.8 |
| `icmp && ip.addr == 8.8.8.8` | Display ICMP packets involving 8.8.8.8 |
| `icmpv6`                     | Display IPv6 ICMP packets              |

### 9.11 Capture Filter vs. Display Filter

A capture filter determines which packets Wireshark records during capture.

A display filter determines which already-captured packets are shown in the packet list.

For this experiment, we used the display filter:

```wireshark
icmp
```

### 9.12 ICMP vs. TCP and UDP

ICMP does not use TCP or UDP port numbers.

It operates directly over IP and uses message types and codes to identify its messages.

| Protocol | Purpose                                 | Port Numbers |
| -------- | --------------------------------------- | ------------ |
| ICMP     | Network diagnostics and error reporting | No           |
| TCP      | Reliable, connection-oriented transport | Yes          |
| UDP      | Connectionless transport                | Yes          |

**Learning:** Wireshark allows us to inspect how the ping command uses ICMP rather than TCP or UDP to test basic IP reachability.

## 10. Ping and Network Troubleshooting

Ping results can help identify where a connectivity problem might exist.

| Test                     | What It Helps Check                           |
| ------------------------ | --------------------------------------------- |
| `ping 127.0.0.1`         | Local IPv4 TCP/IP stack                       |
| `ping <local-device-IP>` | Local interface and IP configuration          |
| `ping <default-gateway>` | Connectivity to the local router              |
| `ping 8.8.8.8`           | Reachability of an external IP address        |
| `ping google.com`        | DNS resolution and external ICMP reachability |

### Scenario 1: Gateway Ping Fails

Possible causes:

- Wi-Fi disconnected.
- Incorrect IP configuration.
- Local firewall rules.
- Router not responding to ICMP.
- Wireless connectivity problems.

### Scenario 2: Gateway Ping Succeeds, but Public IP Ping Fails

Possible causes:

- ISP connectivity problem.
- Router WAN connection problem.
- Upstream routing issue.
- ICMP filtering.

### Scenario 3: Public IP Ping Succeeds, but Domain Ping Fails

Possible causes:

- DNS resolution failure.
- DNS resolver configuration problem.
- Domain-specific ICMP filtering.

### Scenario 4: Ping Succeeds, but a Website Does Not Open

Possible causes:

- DNS or browser configuration issues.
- TCP port 80 or 443 connectivity problems.
- TLS certificate issues.
- Web server problems.
- Application-level errors.

Ping alone cannot verify that a website's HTTP or HTTPS service is working.

## 11. Important Limitations of Ping

- Ping does not measure available bandwidth.
- Ping does not measure actual application throughput.
- Ping does not prove that a TCP or UDP service is available.
- ICMP packets may be blocked by firewalls.
- Some destinations intentionally ignore Echo Requests.
- A low ping time does not guarantee a fast website.
- Packet loss in ping tests does not always indicate application traffic loss because networks may treat ICMP differently.

## 12. Actual Experiment Results

### 12.1 Results from Completed PowerShell Experiments

| Destination    | Purpose                    | Packets Received | Average RTT | Packet Loss |
| -------------- | -------------------------- | ---------------: | ----------: | ----------: |
| `127.0.0.1`    | Loopback                   |              4/4 |        0 ms |          0% |
| `192.168.31.1` | Default gateway            |              4/4 |        2 ms |          0% |
| `8.8.8.8`      | External IPv4 connectivity |              4/4 |        4 ms |          0% |
| `google.com`   | DNS + connectivity         |              4/4 |        6 ms |          0% |
| `8.8.8.8 -t`   | Continuous ping            |            35/35 |        6 ms |          0% |

### 12.2 Results from Wireshark

| Observation            | Result                           |
| ---------------------- | -------------------------------- |
| Protocol               | ICMP                             |
| Display Filter         | `icmp`                           |
| Echo Requests          | 5                                |
| Echo Replies           | 5                                |
| Request Type           | 8                                |
| Reply Type             | 0                                |
| Request TTL            | 128                              |
| Reply TTL              | 117                              |
| Packet Loss in Capture | No missing corresponding replies |
| Approx. RTT Range      | 3.41–8.89 ms                     |

## 13. Overall Conclusion

In this experiment, we used the Windows `ping` command to test local and external network connectivity.

We tested:

- The IPv4 loopback address.
- The local default gateway.
- Google's public DNS IP address.
- A Google domain name.
- Continuous ping to observe RTT variation.

All four basic ping tests completed successfully with zero packet loss. The continuous ping test also completed successfully:

- 35 packets sent.
- 35 packets received.
- 0% packet loss.
- Average RTT of 6 ms.

We also used Wireshark to capture and analyze ICMP traffic.

We identified:

- Echo Request (Type 8).
- Echo Reply (Type 0).
- Source and destination IP addresses.
- ICMP sequence numbers.
- IPv4 TTL values.
- Request and reply timing.

These experiments demonstrate how ICMP supports basic network diagnostics and how Wireshark can be used to inspect network-layer communication.

The results describe network conditions during the tests and do not guarantee that the network will always have the same latency or availability.

## 14. Further Practice

- [ ] Inspect the complete ICMP Echo Request header.
- [ ] Inspect the corresponding Echo Reply header.
- [ ] Compare Identifier and Sequence Number fields.
- [ ] Observe the IPv4 TTL field in both packets.
- [ ] Capture ICMP traffic to the local router (`192.168.31.1`).
- [ ] Compare local-network RTT with internet RTT.
- [ ] Investigate ICMP Destination Unreachable messages.
- [ ] Explore how traceroute uses TTL and ICMP messages.
- [ ] Save the Wireshark capture as a `.pcapng` file.

## 15. Knowledge Check

1. What is the purpose of the ping command?
2. Which protocol does ping commonly use?
3. What is an ICMP Echo Request?
4. What is an ICMP Echo Reply?
5. What are the IPv4 ICMP Types for Echo Request and Echo Reply?
6. What is Round-Trip Time (RTT)?
7. What is packet loss?
8. What does the TTL field represent?
9. What does `ping -t google.com` do in Windows?
10. What does `ping -n 10 google.com` do?
11. What is the purpose of the `-w` option?
12. What is the purpose of the `-l` option?
13. What is the difference between `ping -n` in Windows and `ping -c` in Linux?
14. Why should you ping your default gateway during troubleshooting?
15. What can a successful ping to a public IP address tell you?
16. Why might ping fail even when a website is accessible?
17. Can ping measure actual Internet bandwidth?
18. Which Wireshark display filter shows IPv4 ICMP packets?
19. What is the difference between ICMP and TCP?
20. Why does successful ping not guarantee that an HTTP or HTTPS service is working?
21. What is the difference between a loopback address and a default gateway?
22. Why does `ping google.com` perform DNS resolution?
23. What does the `-t` option do in Windows?
24. What can minimum, maximum, and average RTT values tell us?
25. Why should latency variation not automatically be treated as proof of network congestion?
26. How does Wireshark help analyze ICMP packets?
27. What is the difference between an ICMP Echo Request and an Echo Reply?
28. What are ICMP Identifier and Sequence Number fields used for?
29. What is the difference between a capture filter and a display filter?
30. Why does ICMP not use TCP or UDP port numbers?

## References

- [RFC 792 – Internet Control Message Protocol](https://www.rfc-editor.org/rfc/rfc792)
- [Wireshark Documentation](https://www.wireshark.org/docs/)
- [Wireshark Display Filter Reference – ICMP](https://www.wireshark.org/docs/dfref/i/icmp.html)
- [Microsoft – Ping Command](https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/ping)
- [Linux – ping Manual](https://man7.org/linux/man-pages/man8/ping.8.html)
