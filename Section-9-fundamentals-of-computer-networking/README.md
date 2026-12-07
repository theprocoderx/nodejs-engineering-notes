# Section 9: Fundamentals of Computer Networking

A practical introduction to computer networking, internet infrastructure, IP addressing, DNS, ports, transport protocols, remote access, and AWS EC2 cloud servers—establishing the networking foundation required for Node.js backend development, debugging, and deployment.

- **Total Lessons:** 41
- **Total Duration:** 15 hours 39 minutes

---

## Learning Objectives

By completing this section, you will understand:

- How computer networks, LANs, WANs, and the internet work.
- The evolution of the internet, DNS, and the World Wide Web.
- How DNS resolves domain names into IP addresses.
- IPv4 and IPv6 addressing, including public vs. private and static vs. dynamic IPs.
- How local machines and mobile devices can become publicly accessible servers.
- How ports, network interfaces, and MAC addresses support network communication.
- How the OSI and TCP/IP models structure network communication.
- The differences between TCP and UDP.
- How firewalls protect network infrastructure.
- How SSH, public/private keys, and SCP enable secure remote access and file transfers.
- How to provision AWS EC2 instances and monitor cloud infrastructure costs.

---

## Course Curriculum

### 01. Introduction to Computer Networking

- [ ] 01. Why Should We Learn Networking?
- [ ] 02. What is Computer Networking?
- [ ] 03. Story of the Internet
- [ ] 04. Story of DNS
- [ ] 05. Story of the World Wide Web

### 02. Networking Infrastructure and Network Types

- [ ] 06. Important Networking Devices
- [ ] 07. Types of Network
- [ ] 08. Creating Our Own LAN
- [ ] 09. Creating Our Own WAN
- [ ] 10. How Internet Comes to Our Homes?
- [ ] 11. How Does Mobile Internet Work?

### 03. IP Addressing and Public Servers

- [ ] 12. Understanding IPv4 Addresses in Depth
- [ ] 13. Dynamic vs Static IP Address
- [ ] 14. Private vs Public IP Address
- [ ] 15. Benefits and Drawbacks of Public and Private IP Addresses
- [ ] 16. How to Get a Public IP Address?
- [ ] 17. Turning Our Laptop into a Public Server
- [ ] 18. Running Multiple Servers on Our Laptop

### 04. Domain Name System (DNS)

- [ ] 19. Understanding Domain Name System (DNS)
- [ ] 20. Connecting Our IP Address with a Domain Name
- [ ] 21. How DNS Servers Work?
- [ ] 22. DNS Hijacking

### 05. Advanced IP Addressing

- [ ] 23. Understanding IPv6 Addresses in Depth
- [ ] 24. Turning Our Mobile Phone into a Public Server

### 06. Ports, Network Interfaces, and Security

- [ ] 25. What are Port Numbers?
- [ ] 26. Inspecting Port Numbers with Wireshark
- [ ] 27. What are Network Interfaces?
- [ ] 28. What are MAC Addresses?
- [ ] 29. What is a Firewall?

### 07. Network Models and Communication Protocols

- [ ] 30. Understanding the OSI Model
- [ ] 31. Understanding the TCP/IP Model
- [ ] 32. Network Topologies
- [ ] 33. TCP and UDP: The Backbone of the Internet

### 08. Remote Access and Secure File Transfer

- [ ] 34. Accessing Remote Terminal Using SSH
- [ ] 35. Transferring Files Using SCP
- [ ] 36. SSH Public and Private Keys
- [ ] 37. Connecting to Multiple SSH Servers

### 09. Cloud Computing with AWS

- [ ] 38. Creating AWS Account
- [ ] 39. EC2 Instance Server on AWS
- [ ] 40. AWS Cost Management

### 10. Beyond the Course

- [ ] 41. More Topics to Learn

---

## Practical Skills and Hands-on Experience

- Building and inspecting local networks and network interfaces.
- Working with public, private, static, and dynamic IP addresses.
- Running multiple servers on different ports and exposing local servers externally.
- Mapping domain names to IP addresses and understanding DNS resolution.
- Capturing and inspecting network traffic using Wireshark.
- Connecting to remote servers using SSH.
- Managing SSH keys and transferring files using SCP.
- Launching AWS EC2 instances and monitoring cloud costs.

---

## Key Concepts for Backend Development

| Concept | Why It Matters |
|---|---|
| **IP Address** | Identifies hosts and servers across networks. |
| **DNS** | Resolves human-readable domain names into IP addresses. |
| **Port Numbers** | Directs network traffic to specific services or processes on a machine. |
| **TCP** | Provides reliable, ordered, connection-oriented data delivery. |
| **UDP** | Supports connectionless data transmission with low overhead. |
| **HTTP / HTTPS** | Powers client-server web communication and encrypted transport. |
| **Network Interfaces** | Connects the operating system's networking stack to physical or virtual networks. |
| **MAC Address** | Identifies a network interface at the data-link layer for local-link communication. |
| **Firewall** | Filters incoming and outgoing network traffic based on security rules. |
| **SSH** | Enables encrypted remote terminal access and key-based authentication. |
| **AWS EC2** | Provides virtual cloud servers for hosting and deploying applications. |

---

## Connection to Node.js Backend Development

A Node.js backend relies directly on networking fundamentals when handling client requests, calling external APIs, and connecting to databases.

These concepts help explain:

- **HTTP Servers and Ports:** How servers bind to a host/IP address and port, and why errors such as `EADDRINUSE` and `ECONNREFUSED` occur.
- **DNS and TCP Lifecycle:** What happens before a request reaches application code, including DNS lookup, TCP handshake, timeouts, and connection failures.
- **Firewalls and Network Exposure:** Why a service running locally (`localhost` / `127.0.0.1`) might not be accessible from external networks or cloud environments.
- **Remote Access and Cloud Hosting:** How SSH, SCP, and cloud instances such as AWS EC2 are used to manage servers, inspect logs, transfer files, and deploy applications.

---

## Recommended Additional Topics

After completing the course lessons, explore these topics to strengthen your networking fundamentals:

1. **Subnetting and CIDR** – Subnet masks, network ranges, and IP address allocation.
2. **DHCP** – Automatic assignment of IP addresses and network configuration.
3. **ARP** – IPv4-to-MAC address resolution on local networks.
4. **NAT and PAT** – How private networks share public IP addresses.
5. **Routing and Default Gateways** – How packets travel between different networks.
6. **HTTP and HTTPS** – Request methods, status codes, headers, and secure communication.
7. **TLS Handshake** – Certificate verification and secure session establishment.
8. **WebSockets** – Persistent, bidirectional communication between clients and servers.
9. **Proxies and Reverse Proxies** – How tools such as Nginx manage traffic in front of application servers.
10. **Load Balancing** – Distributing incoming traffic across multiple backend instances.
11. **CDN** – Delivering cached content closer to users.
12. **Network Troubleshooting** – Using `ping`, `traceroute` / `tracert`, `nslookup`, `dig`, `netstat` / `ss`, and `curl`.
13. **Network Security Fundamentals** – Secure port configurations, SSH keys, TLS, and firewall rules.

---

## Learning Outcome and Next Step

By completing this section, you will develop a practical understanding of how packets travel across networks, how DNS and ports connect clients to servers, and how remote and cloud-based machines are accessed and managed.

These fundamentals will prepare you for working with Node.js networking APIs, HTTP servers, Express.js, REST APIs, database connections, and real-world backend deployment workflows.

**Next Step:** Apply these networking concepts while exploring Node.js networking modules and building practical backend applications.