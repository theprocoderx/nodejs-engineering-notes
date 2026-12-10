# Lesson 10 — Knowledge Check Answers

## How Internet Comes to Our Homes?

### 1. What is an ISP, and what service does it provide?

**ISP (Internet Service Provider)** is a company or organization that provides individuals and businesses with access to the Internet.

An ISP connects a customer's network to its own network infrastructure and, through that infrastructure, to other networks across the Internet.

ISPs deliver Internet connectivity using different technologies, including:

- Fiber-optic cables.
- Coaxial cables.
- DSL telephone lines.
- Cellular networks (4G/5G).

ISPs may also provide related services, such as:

- Public or private IP address allocation.
- DNS resolver services.
- Broadband equipment and installation.
- Business connectivity and leased lines.

**Example:** When you subscribe to a home fiber broadband plan, your ISP provides the connection between your home network and the wider Internet.

**Key distinction:** The ISP provides Internet connectivity to your home network. Your home router distributes that connectivity among your laptop, mobile phone, smart TV, and other devices.

---

### 2. What is the difference between FTTH, cable broadband, and DSL?

These are three different technologies used to deliver broadband connectivity to a customer's premises.

| Technology          | Full Form / Medium                             | How It Works                                                                                                      |
| ------------------- | ---------------------------------------------- | ----------------------------------------------------------------------------------------------------------------- |
| **FTTH**            | Fiber To The Home; optical fiber               | Uses optical signals carried through fiber-optic cables to deliver connectivity to the home.                      |
| **Cable Broadband** | Coaxial cable; commonly DOCSIS                 | Uses a cable provider's coaxial network to carry broadband data between the home modem and provider network.      |
| **DSL**             | Digital Subscriber Line; copper telephone line | Uses existing copper telephone wiring to transmit digital data between the home DSL modem and provider equipment. |

**FTTH:**

- Uses optical fiber to deliver Internet connectivity.
- Commonly terminates at an ONT in the customer's premises.
- Offers high capacity and is generally less affected by distance than DSL.

**Cable Broadband:**

- Uses coaxial cable infrastructure.
- A cable modem communicates with the provider's network using DOCSIS technology.
- Performance depends on the provider's network design and local congestion.

**DSL:**

- Uses existing copper telephone lines.
- Requires a DSL modem.
- Performance is significantly affected by the quality and length of the copper line.

**In short:** FTTH uses optical fiber, cable broadband uses coaxial cable, and DSL uses copper telephone wiring.

---

### 3. What is the difference between an ONT and a router?

An **ONT (Optical Network Terminal)** terminates the fiber-optic access connection at the customer's premises. It converts the optical access signal into an interface, commonly Ethernet, that customer networking equipment can use.

A **router** connects different IP networks and forwards packets between them. In a typical home setup, it connects the home LAN to the ISP-facing network.

| ONT                                               | Router                                             |
| ------------------------------------------------- | -------------------------------------------------- |
| Terminates the optical fiber access link.         | Routes traffic between IP networks.                |
| Interfaces with the ISP's optical access network. | Connects the home LAN to the ISP network.          |
| Commonly provides an Ethernet handoff.            | Commonly provides LAN Ethernet ports and/or Wi-Fi. |

**Typical fiber setup:**

```text
ISP Fiber Network
       |
 Fiber-Optic Cable
       |
      ONT
       |
    Ethernet
       |
 Wi-Fi Router
       |
 Laptop / Mobile / TV
```

Some ISPs provide a combined ONT-router device. Even when both functions are inside one physical box, their responsibilities remain conceptually different.

**Important:** An ONT is specific to optical access. Cable and DSL connections use their corresponding modem technologies instead.

---

### 4. What does the OLT do in a fiber-optic network?

**OLT (Optical Line Terminal)** is provider-side equipment used in a fiber-optic access network, commonly in a Passive Optical Network (PON) architecture.

The OLT:

- Connects the provider's access network to the optical distribution network.
- Manages communication with multiple customer-side ONTs or ONUs.
- Coordinates upstream and downstream data transmission.
- Provides the interface between the optical access network and the ISP's wider network.

**Simplified fiber access path:**

```text
ISP Network
     |
    OLT
     |
Optical Distribution Network
     |
Fiber Connection to Premises
     |
    ONT
     |
Home Router
     |
Home Devices
```

**In short:** The OLT is generally located on the ISP side and manages the provider end of the optical access connection. The ONT is located at or near the customer's premises and terminates that connection.

---

### 5. Why does a home router use DHCP?

**DHCP (Dynamic Host Configuration Protocol)** is a network protocol that automatically provides IP configuration to devices joining a network.

A home router commonly runs a DHCP server to assign:

- IP address.
- Subnet mask.
- Default gateway.
- DNS server information.
- Lease duration.

**Example:**

When a laptop connects to a home Wi-Fi network, the router might assign:

```text
IP Address:      192.168.1.10
Subnet Mask:     255.255.255.0
Default Gateway: 192.168.1.1
DNS Server:      192.168.1.1
```

The exact values depend on the router's configuration.

DHCP is useful because it:

1. Reduces manual network configuration.
2. Helps avoid accidental duplicate IP addresses when addresses are managed correctly.
3. Makes it easier for devices to join and leave the network.
4. Provides consistent gateway and DNS configuration.

**In short:** DHCP automatically configures devices so they can communicate on the network without requiring users to enter network settings manually.

---

### 6. What is the purpose of a default gateway?

A **default gateway** is the router or another Layer 3 device that a host sends packets to when the destination is outside the host's local IP subnet and no more specific route applies.

**Example:**

```text
Laptop IP:       192.168.1.10
Subnet Mask:     255.255.255.0
Default Gateway: 192.168.1.1
```

If the laptop wants to communicate with another device in `192.168.1.0/24`, it can send traffic directly within the local network.

If it wants to reach an external destination, such as a public web server, it sends the packet to its default gateway, `192.168.1.1`.

```text
Laptop
192.168.1.10
     |
     | Destination is outside local subnet
     v
Default Gateway / Router
192.168.1.1
     |
     v
ISP Network
     |
     v
Destination Network
```

**Important:** A default gateway is not the Internet itself. It is the next-hop device used to reach destinations for which the host has no more specific route.

---

### 7. What is the difference between public and private IP addresses?

A **private IP address** is used within private networks, such as home, office, and internal enterprise networks.

Private IPv4 addresses are not globally routable across the public Internet.

The three private IPv4 ranges defined by RFC 1918 are:

| Private Range                     | CIDR             |
| --------------------------------- | ---------------- |
| `10.0.0.0` – `10.255.255.255`     | `10.0.0.0/8`     |
| `172.16.0.0` – `172.31.255.255`   | `172.16.0.0/12`  |
| `192.168.0.0` – `192.168.255.255` | `192.168.0.0/16` |

A **public IP address** is globally routable on the Internet, subject to routing and network policy.

**Example:**

```text
Home LAN:

Laptop:       192.168.1.10  (Private)
Mobile:       192.168.1.11  (Private)
Router LAN:   192.168.1.1   (Private)

Router WAN:

Public IPv4 address assigned by ISP
(if directly assigned)
```

The router commonly uses NAT/PAT to allow devices with private IPv4 addresses to share an external IPv4 address.

**Important:**

- Not every address outside the RFC 1918 ranges is a public address. Other special-purpose IPv4 ranges exist.
- IPv6 has its own addressing and global-routing rules. RFC 1918 applies specifically to IPv4.

---

### 8. Why do home routers commonly use NAT/PAT?

**NAT (Network Address Translation)** is a technique that modifies IP address information as packets pass through a network device.

Home routers commonly use **PAT (Port Address Translation)**, also called NAT overload, so multiple devices on a private IPv4 network can share one external IPv4 address.

**Example:**

```text
Laptop: 192.168.1.10 ----\
                          \
Mobile: 192.168.1.11 ------> Home Router ---- ISP
                          /       |
Smart TV: 192.168.1.12 --/        |
                              WAN-side Address
```

When devices initiate connections to Internet services, the router:

1. Receives outgoing packets from devices on the private network.
2. Translates their private source IP addresses and ports.
3. Uses its WAN-side address and translated ports.
4. Maintains connection information in a translation table.
5. Uses that information to forward returning traffic to the correct internal device.

NAT/PAT is widely used in home networks because:

- Private IPv4 addresses can be reused in many separate networks.
- Multiple devices can share a single public IPv4 address.
- It reduces the need for every home device to have its own public IPv4 address.

**Important distinctions:**

- NAT/PAT is an address-translation mechanism, not a routing protocol.
- NAT is not the same as a firewall.
- A stateful firewall provides traffic-filtering and security policies. NAT alone should not be treated as a complete security solution.
- IPv6 commonly supports globally unique addresses without requiring traditional IPv4-style NAT, although firewalls are still important.

---

### 9. What is CGNAT, and how can it affect hosting a server from home?

**CGNAT (Carrier-Grade Network Address Translation)** is a technique used by an ISP to allow multiple customers to share a pool of public IPv4 addresses.

With ordinary home NAT, the home router translates private addresses from the home LAN to its WAN-side address.

With CGNAT, the ISP performs another translation within its own network.

**Simplified architecture:**

```text
Home Laptop
192.168.1.10
      |
Home Router (NAT)
      |
Router WAN Address
      |
ISP CGNAT
      |
Shared Public IPv4 Address
      |
Internet
```

The router's WAN address may be from the shared address range `100.64.0.0/10`, which is reserved for carrier-grade NAT use, or it may be another non-public address depending on the ISP's design.

**How can CGNAT affect hosting a server from home?**

Suppose you run a Node.js server on your laptop and configure port forwarding on your home router.

An external user still may not be able to connect because the ISP's CGNAT device is also translating traffic, and you generally cannot configure that ISP-side translation.

As a result:

- Port forwarding on your home router alone may not be enough.
- Unsolicited inbound connections may not reach your home router.
- Hosting a publicly accessible service directly from home becomes more difficult.

**Possible alternatives:**

- Ask the ISP for a public IPv4 address, if available.
- Use a supported IPv6 deployment with appropriate firewall rules.
- Use a VPN or tunnel service designed for inbound access.
- Deploy the application on a cloud or hosting provider.

**How to investigate:**

Compare the WAN IPv4 address shown in your router's administration interface with the public IPv4 address observed by an external IP-check service.

If they differ, or the WAN address is in a private or shared range, the connection may involve upstream NAT or CGNAT.

This comparison is an indication, not conclusive proof in every network design.

---

### 10. What is the difference between bandwidth, throughput, and latency?

These terms describe different aspects of network performance.

| Term           | Meaning                                                                                 | Example                             |
| -------------- | --------------------------------------------------------------------------------------- | ----------------------------------- |
| **Bandwidth**  | Maximum data-carrying capacity of a connection, usually expressed in bits per second.   | A broadband plan rated at 100 Mbps. |
| **Throughput** | Actual rate at which data is successfully transferred over the connection.              | A download running at 85 Mbps.      |
| **Latency**    | Time taken for data to travel between two endpoints, commonly measured in milliseconds. | A round-trip ping time of 20 ms.    |

**Bandwidth:**

Think of bandwidth as the capacity of a road. A wider road can carry more traffic at once.

**Throughput:**

Throughput is the amount of data actually moving through the road during a period.

It can be lower than the available bandwidth because of:

- Network congestion.
- Protocol overhead.
- Weak Wi-Fi signals.
- Server limitations.
- Other network conditions.

**Latency:**

Latency is the delay involved in communication.

It matters for:

- Interactive applications.
- Online gaming.
- Video calls.
- API requests.
- Real-time applications.

Two related terms are:

- **Jitter:** Variation in packet delay.
- **Packet loss:** The proportion of packets that fail to reach their destination.

**Backend development example:**

A high-bandwidth server connection does not guarantee a fast API response.

If an API depends on several remote services and each request has high latency, the overall response can still be slow.

---

### 11. Why can Wi-Fi work even when the Internet connection is unavailable?

Wi-Fi and the Internet are not the same thing.

**Wi-Fi** is a wireless networking technology that allows devices to connect to a local network (WLAN).

The **Internet** is a global system of interconnected networks.

A home router can continue providing local Wi-Fi connectivity even if its connection to the ISP is disconnected.

**Example:**

```text
             Home Wi-Fi Router
                    |
             Local Wireless LAN
                /       \
             Laptop    Mobile
                \       /
             Local Communication

          ISP Connection: Unavailable
          Internet Access: Unavailable
```

The laptop and mobile may still be able to:

- Communicate with each other locally.
- Access a local web server.
- Share files, if sharing is configured.
- Communicate with a local network printer.

However, they cannot reach public Internet services through that disconnected ISP connection.

**Example from Lesson 08:**

The mobile phone accessed an HTML page hosted by the laptop through the phone's hotspot while mobile data was turned off.

The local Wi-Fi connection was enough for that communication. Internet access was not required.

**In short:** Wi-Fi provides local network connectivity. Internet access requires a working path from that local network to external networks.

---

### 12. What does `tracert` help us investigate?

`tracert` is a Windows command-line utility that attempts to show the network hops taken by packets toward a destination.

**Command:**

```powershell
tracert google.com
```

It sends probes with progressively increasing IP Time To Live (TTL) values.

Routers decrement the TTL of forwarded packets. When it reaches zero, a router may return an ICMP Time Exceeded message, allowing the tool to identify intermediate hops.

**Simplified output:**

```text
Tracing route to example.com

  1     2 ms     1 ms     2 ms  192.168.1.1
  2    10 ms    11 ms    10 ms  ISP gateway
  3    18 ms    17 ms    19 ms  ...
  4    25 ms    24 ms    26 ms  ...
```

The first hop is often the home router, but the exact output depends on the network.

`tracert` helps investigate:

- The sequence of responding routers along a path.
- Where responses stop appearing.
- Approximate round-trip times to responding hops.
- Potential routing or reachability problems.

**Important limitations:**

- Some routers do not respond to traceroute probes.
- A row of asterisks (`* * *`) does not automatically mean traffic cannot pass through that router.
- The displayed path may not reveal the complete physical route.
- Forward and return paths can differ.
- Intermediate-hop response times do not necessarily represent the latency experienced by the final application.

**Useful related commands:**

```powershell
ping 1.1.1.1
nslookup google.com
ipconfig /all
tracert google.com
```

Together, these commands help investigate local connectivity, IP reachability, DNS resolution, and the route toward a destination.

---

## Quick Revision

| Concept         | Remember                                                                                                  |
| --------------- | --------------------------------------------------------------------------------------------------------- |
| ISP             | Provides connectivity between customer networks and the Internet.                                         |
| FTTH            | Delivers broadband using optical fiber to the premises.                                                   |
| Cable Broadband | Uses coaxial cable and commonly DOCSIS.                                                                   |
| DSL             | Uses copper telephone wiring.                                                                             |
| ONT             | Terminates the customer-side optical access connection.                                                   |
| OLT             | Provider-side equipment managing optical access connections.                                              |
| DHCP            | Automatically provides IP configuration to devices.                                                       |
| Default Gateway | Next-hop router used for destinations outside the local subnet when no more specific route applies.       |
| Private IP      | Used within private networks; not globally routable on the public Internet.                               |
| Public IP       | Globally routable address, subject to routing and policy.                                                 |
| NAT/PAT         | Translates addresses and, with PAT, ports so multiple private IPv4 devices can share an external address. |
| CGNAT           | ISP-level address translation that lets multiple customers share public IPv4 addresses.                   |
| Bandwidth       | Maximum data-carrying capacity.                                                                           |
| Throughput      | Actual achieved data-transfer rate.                                                                       |
| Latency         | Communication delay.                                                                                      |
| Wi-Fi           | Wireless local network connectivity; it does not itself guarantee Internet access.                        |
| `tracert`       | Shows responding network hops toward a destination.                                                       |

## Lesson Summary

Internet connectivity reaches a home through an ISP's access network, using technologies such as fiber, cable, DSL, or cellular.

Customer-premises equipment terminates that connection, while a home router connects the local network to external IP networks.

DHCP configures devices, the default gateway forwards off-subnet traffic, and NAT/PAT commonly allows multiple private IPv4 devices to share an external IPv4 address.

Understanding these components helps when configuring home networks, diagnosing connectivity problems, and deploying or troubleshooting backend applications.

---
