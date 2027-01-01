# Networking Topics and Commands

This chapter covers essential computer networking concepts and practical command-line tools used to understand, inspect, test, and troubleshoot network communication.

It combines theoretical networking concepts with hands-on experiments using **Ping, Traceroute, cURL, and Wget**, supported by terminal outputs and Wireshark packet analysis.

## Learning Objectives

By completing this chapter, you will understand:

- How data is represented and transmitted across network layers.
- The role of Protocol Data Units (PDUs) in network communication.
- How ICMP supports network diagnostics.
- The differences between bandwidth, throughput, and latency.
- The roles of Internet Service Providers (ISPs) and Network Service Providers (NSPs).
- How Wireless Local Area Networks (WLANs) operate.
- How tunneling and VPN technologies work.
- The basic architecture and security considerations of the dark web.
- How to use networking commands to investigate connectivity and retrieve remote resources.
- How to analyze network traffic using Wireshark.

## Concepts

This section covers the theoretical foundations of the networking topics.

| #   | Topic                                                         | Description                                                                             |
| --- | ------------------------------------------------------------- | --------------------------------------------------------------------------------------- |
| 01  | [Protocol Data Unit (PDU)](concepts/01-protocol-data-unit.md) | Understand data, segments, packets, frames, bits, encapsulation, and decapsulation.     |
| 02  | [ICMP](concepts/02-icmp.md)                                   | Understand the Internet Control Message Protocol and its role in network diagnostics.   |
| 03  | [Network Performance](concepts/03-network-performance.md)     | Understand bandwidth, throughput, and latency.                                          |
| 04  | [ISP and NSP](concepts/04-isp-and-nsp.md)                     | Explore Internet Service Providers and Network Service Providers.                       |
| 05  | [WLAN](concepts/05-wlan.md)                                   | Understand Wireless Local Area Networks and wireless communication.                     |
| 06  | [Tunneling and VPN](concepts/06-tunneling-and-vpn.md)         | Learn about network tunneling, VPN architecture, and encrypted communication.           |
| 07  | [Dark Web](concepts/07-dark-web.md)                           | Understand the surface web, deep web, dark web, and associated security considerations. |

## Practical Experiments

This section contains hands-on exercises using networking commands and Wireshark to observe real network behavior.

| #   | Experiment                                 | Description                                                                                         |
| --- | ------------------------------------------ | --------------------------------------------------------------------------------------------------- |
| 01  | [Ping](experiments/01-ping.md)             | Test network reachability and observe ICMP Echo Request and Echo Reply messages.                    |
| 02  | [Traceroute](experiments/02-traceroute.md) | Examine the network path to a destination and understand intermediate routers and TTL behavior.     |
| 03  | [cURL](experiments/03-curl.md)             | Perform HTTP and HTTPS requests, inspect response headers, and observe client-server communication. |
| 04  | [Wget](experiments/04-wget.md)             | Download remote resources over HTTP and HTTPS and analyze the underlying TCP/TLS traffic.           |

## Tools and Technologies

The following tools and technologies were used throughout this chapter:

| Tool / Technology    | Purpose                                           |
| -------------------- | ------------------------------------------------- |
| Windows PowerShell   | Execute Windows networking commands.              |
| Git Bash             | Run GNU networking utilities.                     |
| Wget                 | Download remote resources.                        |
| cURL                 | Transfer data and inspect HTTP responses.         |
| Ping                 | Test network reachability.                        |
| Traceroute / tracert | Investigate network paths.                        |
| Wireshark            | Capture and analyze network packets.              |
| TCP/IP               | Understand network communication protocols.       |
| HTTP / HTTPS         | Study web communication and secure data transfer. |
| TLS                  | Understand encryption in HTTPS communication.     |

## Key Takeaways

After completing this chapter, you should be able to:

- Explain how data moves through networking layers.
- Identify the PDU associated with different networking layers.
- Explain how ICMP is used for connectivity diagnostics.
- Differentiate bandwidth, throughput, and latency.
- Describe the roles of ISPs and NSPs.
- Explain WLAN, tunneling, and VPN fundamentals.
- Understand the distinction between the surface web, deep web, and dark web.
- Test network connectivity using Ping.
- Investigate network routes using Traceroute.
- Make HTTP/HTTPS requests using cURL.
- Download remote files using Wget.
- Interpret TCP handshakes, acknowledgements, TLS handshakes, encrypted application data, and connection termination in Wireshark.

## Knowledge Check

Test your understanding of the concepts and practical experiments covered in this chapter.

**[Open Knowledge Check](knowledge-check.md)**

---

**Chapter:** 41 — Networking Topics and Commands

**Repository:** [Node.js Engineering Notes](https://github.com/theprocoderx/nodejs-engineering-notes)
