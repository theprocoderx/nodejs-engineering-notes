# Knowledge Check — Networking Topics and Commands

This knowledge check evaluates your understanding of the concepts and practical experiments covered in **Lesson 41 — Networking Topics and Commands**.

**Coverage:**

- 7 Networking Concepts
- 4 Practical Experiments
- 50 Questions
- Answers with explanations

---

## Section 1: Protocol Data Unit (PDU)

### Questions

**Q1. What does PDU stand for?**

**Answer:** Protocol Data Unit.

A PDU is the unit of data exchanged between corresponding layers of a network protocol stack.

**Q2. What are the PDUs associated with the OSI model layers?**

**Answer:**

| OSI Layer    | PDU                            |
| ------------ | ------------------------------ |
| Application  | Data                           |
| Presentation | Data                           |
| Session      | Data                           |
| Transport    | Segment (TCP) / Datagram (UDP) |
| Network      | Packet                         |
| Data Link    | Frame                          |
| Physical     | Bits                           |

**Q3. What is encapsulation in networking?**

**Answer:** Encapsulation is the process of adding protocol-specific headers and, where applicable, trailers to data as it moves down the networking layers before transmission.

**Q4. What is decapsulation?**

**Answer:** Decapsulation is the reverse process. The receiving device removes and processes protocol headers and trailers as data moves up the networking layers.

**Q5. What is the difference between a TCP segment and an IP packet?**

**Answer:**

- A TCP segment contains TCP header information and application data.
- An IP packet contains an IP header and its payload, which may be a TCP segment.

TCP operates at the Transport Layer, while IP operates at the Network Layer.

**Q6. Which OSI layer is responsible for transmitting bits over the physical medium?**

**Answer:** The Physical Layer (Layer 1).

---

## Section 2: Internet Control Message Protocol (ICMP)

### Questions

**Q7. What does ICMP stand for?**

**Answer:** Internet Control Message Protocol.

ICMP is used by network devices to communicate diagnostic and error information related to IP packet delivery.

**Q8. Does ICMP use TCP or UDP?**

**Answer:** No. ICMP is carried directly inside IP packets and does not use TCP or UDP transport ports.

**Q9. Which ICMP message types are used by the Ping command in IPv4?**

**Answer:**

- Type 8: Echo Request.
- Type 0: Echo Reply.

**Q10. What happens when a router receives an IP packet whose TTL reaches zero?**

**Answer:** The router discards the packet and normally sends an ICMP Time Exceeded message to the source.

**Q11. Does a successful Ping guarantee that every application service on the destination is available?**

**Answer:** No.

Ping verifies that an ICMP Echo Request can receive a corresponding Echo Reply. It does not establish whether a particular TCP port, HTTP endpoint, or application service is available.

**Q12. Why might Ping fail even when a website is accessible?**

**Answer:** A firewall or network security policy may block ICMP Echo Requests while allowing HTTP and HTTPS traffic.

---

## Section 3: Network Performance

### Questions

**Q13. What is bandwidth?**

**Answer:** Bandwidth is the maximum theoretical data-carrying capacity of a network connection, commonly expressed in bits per second (bps).

**Q14. What is throughput?**

**Answer:** Throughput is the actual rate at which data is successfully transferred over a network during a given period.

**Q15. What is the difference between bandwidth and throughput?**

**Answer:**

- Bandwidth represents the maximum capacity of a connection.
- Throughput represents the actual achieved data-transfer rate.

Throughput is generally affected by congestion, protocol overhead, packet loss, network equipment, and other conditions.

**Q16. What is latency?**

**Answer:** Latency is the time required for data to travel from one point to another. It is commonly measured in milliseconds (ms).

**Q17. What is the difference between latency and round-trip time (RTT)?**

**Answer:**

- Latency can refer to one-way communication delay.
- RTT measures the time for a message to travel from the source to the destination and for a response to return.

Ping commonly reports RTT.

**Q18. Can a connection have high bandwidth but poor responsiveness?**

**Answer:** Yes.

A connection can have high bandwidth but high latency. Large files may transfer quickly once transmission begins, while interactive applications can still feel slow because of communication delays.

---

## Section 4: ISP and NSP

### Questions

**Q19. What does ISP stand for?**

**Answer:** Internet Service Provider.

An ISP provides customers with Internet connectivity and related services.

**Q20. What does NSP stand for?**

**Answer:** Network Service Provider.

An NSP provides network infrastructure and connectivity services, often supporting communication between networks, service providers, and organizations.

**Q21. What is the difference between an ISP and an NSP?**

**Answer:**

An ISP generally focuses on providing Internet access to end users and organizations. An NSP focuses on providing network connectivity and infrastructure services.

Their responsibilities can overlap, and some companies operate in both roles.

**Q22. What is an Autonomous System (AS)?**

**Answer:** An Autonomous System is a collection of IP networks and routers operated under a common routing policy and identified by an Autonomous System Number (ASN).

**Q23. What is BGP?**

**Answer:** Border Gateway Protocol (BGP) is the routing protocol used to exchange routing information between Autonomous Systems on the Internet.

---

## Section 5: Wireless Local Area Network (WLAN)

### Questions

**Q24. What does WLAN stand for?**

**Answer:** Wireless Local Area Network.

A WLAN connects devices within a limited geographical area using wireless communication, commonly Wi-Fi.

**Q25. What is an Access Point (AP)?**

**Answer:** An Access Point is a networking device that allows wireless clients to connect to a local network.

**Q26. What is an SSID?**

**Answer:** Service Set Identifier (SSID) is the name used to identify a Wi-Fi network.

**Q27. What is the difference between the 2.4 GHz and 5 GHz Wi-Fi bands?**

**Answer:**

| Property         | 2.4 GHz            | 5 GHz              |
| ---------------- | ------------------ | ------------------ |
| Coverage         | Generally longer   | Generally shorter  |
| Wall penetration | Generally better   | Generally weaker   |
| Interference     | Often more crowded | Often less crowded |
| Potential speed  | Generally lower    | Generally higher   |
| Range            | Generally greater  | Generally smaller  |

Actual performance depends on equipment, channel conditions, interference, and environmental factors.

**Q28. What is WPA2/WPA3?**

**Answer:** WPA2 and WPA3 are Wi-Fi security standards designed to protect wireless network communication through authentication and encryption mechanisms.

**Q29. What is the difference between a router and an Access Point?**

**Answer:**

- A router forwards traffic between different IP networks and commonly provides NAT, DHCP, and firewall functions.
- An Access Point provides wireless connectivity to a network.

A consumer Wi-Fi router often combines both functions in one device.

---

## Section 6: Tunneling and VPN

### Questions

**Q30. What is network tunneling?**

**Answer:** Network tunneling is a technique in which one protocol's packets are encapsulated inside another protocol to transport them across a network.

**Q31. What is a VPN?**

**Answer:** A Virtual Private Network creates a protected communication path over an existing network, commonly using encryption and authentication.

**Q32. Does every network tunnel provide encryption?**

**Answer:** No.

Tunneling provides encapsulation and transport. Encryption is a separate security capability that depends on the protocol and its configuration.

**Q33. What is the difference between a VPN and a proxy?**

**Answer:**

- A VPN generally establishes a protected network-level connection and can route multiple types of traffic.
- A proxy forwards traffic on behalf of a client, commonly for a particular application or protocol.

A proxy does not automatically encrypt traffic between the client and proxy.

**Q34. What is split tunneling in a VPN?**

**Answer:** Split tunneling allows selected traffic to use the VPN while other traffic accesses the Internet or local network directly.

---

## Section 7: Dark Web

### Questions

**Q35. What is the difference between the surface web, deep web, and dark web?**

**Answer:**

- **Surface Web:** Publicly accessible content indexed by conventional search engines.
- **Deep Web:** Content not generally indexed by search engines, such as private accounts, internal databases, and password-protected resources.
- **Dark Web:** A portion of the Internet accessible through specialized software or networks designed to provide additional anonymity.

**Q36. Is the deep web necessarily illegal?**

**Answer:** No.

Private email accounts, online banking portals, subscription databases, and internal company systems are examples of legitimate deep-web content.

**Q37. What is Tor?**

**Answer:** Tor is a privacy-focused network that routes traffic through multiple relays to help conceal a user's network identity and destination from individual observers.

**Q38. Does using Tor guarantee complete anonymity?**

**Answer:** No.

Misconfiguration, browser fingerprinting, malicious downloads, account logins, and other operational mistakes can compromise privacy.

---

## Section 8: Ping Experiment

### Questions

**Q39. What is the purpose of the Ping command?**

**Answer:** Ping tests IP-level reachability by sending ICMP Echo Request messages and waiting for ICMP Echo Reply messages.

**Q40. Which command continuously sends Ping requests in Windows?**

**Answer:**

```powershell
ping 8.8.8.8 -t
```

Press `Ctrl + C` to stop the continuous test.

**Q41. What does the `Request timed out` message mean?**

**Answer:** No matching Echo Reply was received within the configured timeout.

It does not necessarily mean the destination is offline. ICMP may be filtered, or the reply may have been delayed or lost.

**Q42. Which Wireshark display filter can identify ICMP packets?**

**Answer:**

```text
icmp
```

---

## Section 9: Traceroute Experiment

### Questions

**Q43. What is the purpose of Traceroute?**

**Answer:** Traceroute helps identify the intermediate network hops between a source device and a destination.

**Q44. How does Traceroute discover intermediate routers?**

**Answer:** It sends probe packets with progressively increasing TTL values.

When a packet's TTL reaches zero at an intermediate router, the router normally returns an ICMP Time Exceeded message.

**Q45. Which Windows command performs a traceroute?**

**Answer:**

```powershell
tracert 8.8.8.8
```

**Q46. What does an asterisk (`*`) mean in Traceroute output?**

**Answer:** It indicates that a probe did not receive a response within the timeout period.

A router may forward packets normally while suppressing or rate-limiting diagnostic responses.

**Q47. Does Traceroute always reveal every router in the path?**

**Answer:** No.

Firewalls, filtering, routing policies, and devices that do not respond to probes can prevent some intermediate hops from appearing.

---

## Section 10: cURL Experiment

### Questions

**Q48. What is cURL used for?**

**Answer:** cURL is a command-line tool and library used to transfer data using protocols such as HTTP and HTTPS.

It is commonly used for API testing, inspecting HTTP headers, and debugging client-server communication.

**Q49. Which cURL option displays HTTP response headers along with the response body?**

**Answer:**

```bash
curl -i https://example.com
```

The `-i` option includes response headers in the output.

**Q50. What is the difference between `curl -I` and `curl -i`?**

**Answer:**

- `curl -I` sends a HEAD request and displays response headers.
- `curl -i` performs the normal request and includes response headers in the output.

A server's response to HEAD may differ from its response to GET.

**Q51. How can you display detailed connection information when using cURL?**

**Answer:**

```bash
curl -v https://example.com
```

The `-v` option enables verbose output, showing details such as DNS resolution, connection establishment, TLS negotiation, and HTTP request/response information.

**Q52. What does HTTP status code `200 OK` indicate?**

**Answer:** The request was successfully processed by the server.

---

## Section 11: Wget Experiment

### Questions

**Q53. What is GNU Wget used for?**

**Answer:** GNU Wget is a command-line utility used to retrieve files and resources from remote servers, supporting protocols such as HTTP, HTTPS, and FTP.

**Q54. Which Wget option displays server response headers?**

**Answer:**

```bash
wget -S https://example.com
```

The `-S` option displays the server response headers.

**Q55. How can you specify the output filename when downloading a resource with Wget?**

**Answer:**

```bash
wget -O example.html https://example.com
```

The `-O` option specifies the output filename.

**Q56. What does `Transfer-Encoding: chunked` mean?**

**Answer:** The HTTP response body is transmitted in a sequence of chunks rather than requiring a predetermined Content-Length.

**Q57. Why can Wget successfully display HTTPS response headers while Wireshark shows encrypted TLS Application Data?**

**Answer:** Wget operates at the application endpoint and can decrypt the HTTPS response using the negotiated TLS session keys.

A normal passive Wireshark capture does not automatically have access to those keys, so the HTTP content remains encrypted in the captured packets.

**Q58. What does TLS SNI represent?**

**Answer:** Server Name Indication is a TLS extension that allows a client to indicate the hostname it wants to connect to during the TLS handshake.

**Q59. What is the difference between TCP FIN and TCP RST?**

**Answer:**

- **FIN:** Indicates that a TCP endpoint is closing its sending direction in an orderly manner.
- **RST:** Abruptly resets a TCP connection.

**Q60. Does a TCP RST packet always mean that a file download failed?**

**Answer:** No.

A reset indicates that the TCP connection was reset. It does not independently establish whether the application-level operation succeeded or failed. Application output and additional connection evidence are needed to determine the result.

---

## Final Review

### Important Commands

| Command                                    | Purpose                                          |
| ------------------------------------------ | ------------------------------------------------ |
| `ping 8.8.8.8`                             | Test network reachability                        |
| `ping 8.8.8.8 -t`                          | Continuously test reachability on Windows        |
| `tracert 8.8.8.8`                          | Trace the network path on Windows                |
| `curl -I https://example.com`              | Send a HEAD request and display response headers |
| `curl -i https://example.com`              | Display HTTP response headers and body           |
| `curl -v https://example.com`              | Inspect detailed connection information          |
| `wget --version`                           | Check the Wget version                           |
| `wget -S https://example.com`              | Display response headers                         |
| `wget -O example.html https://example.com` | Download and specify the output filename         |

### Important Wireshark Filters

| Filter                        | Purpose                                   |
| ----------------------------- | ----------------------------------------- |
| `icmp`                        | Display ICMP traffic                      |
| `http`                        | Display decoded HTTP traffic              |
| `tcp.port == 80`              | Display TCP traffic using port 80         |
| `tcp.port == 443`             | Display TCP traffic using port 443        |
| `tls.handshake`               | Display TLS handshake packets             |
| `tcp.flags.syn == 1`          | Display packets with SYN flag             |
| `tcp.flags.fin == 1`          | Display packets with FIN flag             |
| `tcp.flags.reset == 1`        | Display packets with RST flag             |
| `tcp.analysis.retransmission` | Display TCP retransmissions               |
| `tcp.stream eq 0`             | Display packets belonging to TCP stream 0 |

---

## Completion Checklist

- [ ] Understand Protocol Data Units and encapsulation.
- [ ] Understand ICMP and its diagnostic messages.
- [ ] Differentiate bandwidth, throughput, latency, and RTT.
- [ ] Understand ISP, NSP, Autonomous Systems, and BGP.
- [ ] Understand WLAN fundamentals and Wi-Fi security.
- [ ] Understand network tunneling and VPNs.
- [ ] Differentiate surface web, deep web, and dark web.
- [ ] Perform Ping experiments and analyze ICMP traffic.
- [ ] Perform Traceroute experiments and examine network hops.
- [ ] Perform cURL experiments using HTTP and HTTPS.
- [ ] Perform Wget downloads using HTTP and HTTPS.
- [ ] Analyze TCP and TLS communication using Wireshark.

**Lesson 41 — Networking Topics and Commands: Knowledge Check Complete.**
