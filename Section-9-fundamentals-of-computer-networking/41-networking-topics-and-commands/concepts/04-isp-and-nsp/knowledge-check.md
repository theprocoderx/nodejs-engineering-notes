## 10. Knowledge Check — Answers

### 1. What is an ISP?

An **ISP (Internet Service Provider)** is a company or organization that provides individuals, businesses, and other customers with access to the Internet.

ISPs offer Internet connectivity through technologies such as fiber-optic broadband, DSL, cable, fixed wireless, and mobile networks.

Examples include Airtel, Jio, and BSNL in India.

### 2. What is an NSP?

An **NSP (Network Service Provider)** is an organization that operates and provides network infrastructure and connectivity services to other networks, ISPs, businesses, and telecommunications providers.

NSPs may operate large-scale fiber-optic networks, routers, international connectivity links, and Internet backbone infrastructure.

Their services can include IP transit, network connectivity, and dedicated bandwidth.

### 3. What is the primary difference between an ISP and an NSP?

| ISP                                                               | NSP                                                                                             |
| ----------------------------------------------------------------- | ----------------------------------------------------------------------------------------------- |
| Primarily provides Internet access to end users and businesses.   | Primarily provides network infrastructure and connectivity to other networks and organizations. |
| Focuses on delivering Internet services to customers.             | Focuses on operating and connecting large-scale networks.                                       |
| Commonly provides broadband, mobile Internet, and Wi-Fi services. | Commonly provides backbone connectivity, IP transit, and dedicated network services.            |
| Connects customer networks to the Internet.                       | Connects ISPs and other networks to larger network infrastructures.                             |

**Key difference:** An ISP primarily delivers Internet access to customers, whereas an NSP primarily provides network infrastructure and connectivity between networks. However, their responsibilities can overlap.

### 4. Can an ISP also function as an NSP? Explain.

Yes. An ISP can also function as an NSP if it operates network infrastructure and provides connectivity services to other networks.

For example, a large telecommunications company may:

- Provide broadband Internet to residential customers.
- Operate national and international fiber-optic networks.
- Provide IP transit to smaller ISPs.
- Connect with other networks through Internet Exchange Points (IXPs).
- Provide dedicated network connectivity to businesses.

Therefore, a single organization can perform both ISP and NSP roles.

### 5. What types of Internet connectivity technologies can an ISP provide?

An ISP can provide Internet connectivity through several technologies:

1. **Fiber-optic Broadband:** Uses optical fiber to transmit data using light signals. It supports high bandwidth and low latency.
2. **DSL (Digital Subscriber Line):** Uses existing telephone copper lines to provide Internet connectivity.
3. **Cable Broadband:** Uses cable television infrastructure to deliver Internet access.
4. **Fixed Wireless:** Uses radio signals to connect customer premises to an ISP's network.
5. **Mobile Broadband:** Uses cellular networks such as 4G LTE and 5G.
6. **Satellite Internet:** Uses communication satellites to provide Internet access, including in remote locations.

The availability and performance of these technologies depend on the ISP and geographical location.

### 6. What is an Internet backbone network?

An **Internet backbone network** is a high-capacity network infrastructure that connects major networks, ISPs, data centers, and Internet exchange points across large geographical areas.

It consists of high-speed fiber-optic links, routers, and other networking equipment.

Its primary purpose is to carry large volumes of Internet traffic between different networks and geographical regions.

### 7. What is an upstream transit provider?

An **upstream transit provider** is a network operator that provides another network, such as an ISP, with connectivity to the broader Internet.

An ISP purchases transit services from an upstream provider to reach networks and destinations that it cannot reach directly through its own infrastructure or peering relationships.

For example:

```text
Home Network
     |
     v
Local ISP
     |
     v
Upstream Transit Provider
     |
     v
Internet Backbone
     |
     v
Destination Network
```

The upstream provider typically uses BGP (Border Gateway Protocol) to exchange routing information with the ISP.

### 8. What is an Internet Exchange Point (IXP)?

An **Internet Exchange Point (IXP)** is a physical networking infrastructure where multiple independent networks connect and exchange Internet traffic.

These networks may include:

- ISPs
- NSPs
- Content Delivery Networks (CDNs)
- Cloud providers
- Hosting companies
- Educational and research networks

An IXP typically uses switching infrastructure to facilitate direct traffic exchange between connected networks.

### 9. Why do ISPs connect to IXPs?

ISPs connect to IXPs to exchange traffic directly with other participating networks.

The main benefits include:

1. **Reduced Latency:** Direct traffic exchange can avoid unnecessary routing through distant networks.
2. **Lower Costs:** Peering can reduce dependence on paid upstream transit.
3. **Improved Performance:** Direct connections can provide more efficient traffic paths.
4. **Reduced Network Congestion:** Traffic can be distributed across multiple interconnection points.
5. **Better Network Resilience:** Multiple network connections can provide alternative traffic paths.

### 10. What is peering in computer networking?

**Peering** is an arrangement in which two or more independent networks exchange Internet traffic directly.

Networks establish peering relationships to exchange traffic without necessarily using a third-party transit provider.

Peering is commonly established through:

- Public peering at an Internet Exchange Point (IXP).
- Private peering through a dedicated physical connection between networks.

Peering arrangements may be settlement-free or involve paid commercial agreements.

### 11. What is the difference between peering and transit?

| Peering                                                                | Transit                                                                 |
| ---------------------------------------------------------------------- | ----------------------------------------------------------------------- |
| Networks exchange traffic directly with each other.                    | One network pays another network for broader Internet connectivity.     |
| Usually provides reachability to the peer's network and its customers. | Generally provides access to a much wider set of Internet destinations. |
| May be settlement-free or paid.                                        | Typically involves a commercial payment.                                |
| Can reduce dependence on upstream providers.                           | Provides access to networks not directly reachable through peering.     |

**Key difference:** Peering involves exchanging traffic between networks, whereas transit provides access to a broader set of Internet destinations through another network.

### 12. How does an ISP connect a home network to the Internet?

An ISP connects a home network to the Internet through its access network and upstream network connections.

The process generally works as follows:

1. The ISP provides an access connection, such as fiber, DSL, cable, or fixed wireless.
2. The connection terminates at an ONT, modem, or other customer-premises equipment.
3. A router connects the home devices to the local network.
4. The router forwards outgoing traffic toward the ISP's network.
5. The ISP routes traffic through its own network and, when necessary, through peering or upstream transit providers.
6. The traffic reaches the destination network on the Internet.
7. Response traffic follows an available return route to the home network.

**Example network path:**

```text
Laptop / Mobile / Other Devices
             |
             v
       Home Router
             |
             v
       ISP Access Network
             |
             v
          Local ISP
             |
        +----+----+
        |         |
        v         v
      Peering   Transit
        |         |
        +----+----+
             |
             v
          Internet
             |
             v
     Destination Server
```

The exact routing path depends on the ISP's network architecture, routing policies, and interconnection agreements.

### 13. What is the difference between a private IP address and a public IP address?

| Private IP Address                                | Public IP Address                                                            |
| ------------------------------------------------- | ---------------------------------------------------------------------------- |
| Used within private networks.                     | Used for communication across the public Internet.                           |
| Not directly routable across the public Internet. | Globally routable, subject to routing and firewall policies.                 |
| Can be reused in different private networks.      | Must be globally unique within the public addressing system at a given time. |
| Commonly assigned by a home or business router.   | Commonly assigned by an ISP or network provider.                             |
| Often used with NAT for Internet access.          | Used for Internet-facing communication.                                      |

**Private IPv4 address ranges (RFC 1918):**

| Range                 | Address Block    |
| --------------------- | ---------------- |
| Class A private range | `10.0.0.0/8`     |
| Class B private range | `172.16.0.0/12`  |
| Class C private range | `192.168.0.0/16` |

Example:

```text
Private IP: 192.168.31.64
Public IP: 103.70.81.229
```

The private address identifies a device within a private network, while the public address identifies an Internet-facing network endpoint.

### 14. Why are private IPv4 addresses not directly routable across the public Internet?

Private IPv4 addresses are reserved for use within private networks and are not globally unique.

The Internet's public routing infrastructure does not route these private address ranges as ordinary public destinations.

Instead, home and business networks commonly use **NAT (Network Address Translation)** to translate private source addresses into a public address when communicating with the Internet.

For example:

```text
Private Network
192.168.31.64
       |
       v
Home Router (NAT)
       |
       v
Public IP Address
       |
       v
Internet
```

This allows multiple devices with private IP addresses to share a public IPv4 address.

### 15. What is Carrier-Grade NAT (CGNAT)?

**Carrier-Grade NAT (CGNAT)** is a network address translation technique used by ISPs to allow multiple customers to share a smaller pool of public IPv4 addresses.

Instead of assigning a unique public IPv4 address directly to every customer, the ISP performs NAT within its own network.

A typical CGNAT arrangement looks like this:

```text
Customer Device
192.168.31.64
       |
       v
Home Router
       |
       v
ISP CGNAT Network
100.64.0.0/10
       |
       v
Shared Public IPv4 Address
       |
       v
Internet
```

The IPv4 address range `100.64.0.0/10` is specifically reserved for shared address space used in carrier-grade NAT deployments (RFC 6598).

### 16. Why can CGNAT make hosting a home server difficult?

CGNAT makes hosting a publicly accessible home server difficult because the customer does not directly control the ISP's public-facing NAT configuration.

In a typical CGNAT setup:

1. The home router has a private WAN-side address or shared address.
2. The ISP performs another layer of NAT.
3. Incoming Internet connections reach the ISP's shared public address.
4. The ISP does not automatically know which customer or internal server should receive an incoming connection.

Configuring port forwarding on the home router alone is therefore insufficient.

Possible solutions include:

- Requesting a public IPv4 address from the ISP.
- Requesting a static public IP address if required.
- Using IPv6 when the ISP and client networks support it and firewall rules permit inbound access.
- Using a reverse tunnel or VPN solution that supports inbound access through an outbound connection.

**Important:** A public IP address does not automatically make a server accessible. Firewall rules, router configuration, and ISP restrictions must also be considered.

### 17. Which PowerShell command displays local network configuration?

The following PowerShell command displays detailed network configuration:

```powershell
ipconfig /all
```

It displays information such as:

- Network adapter names.
- MAC addresses.
- IPv4 and IPv6 addresses.
- Subnet masks.
- Default gateways.
- DNS servers.
- DHCP configuration.

For a shorter output, use:

```powershell
ipconfig
```

### 18. Which command can display the public IP address visible to an external service?

You can use PowerShell's `curl.exe` command to query an external IP detection service:

```powershell
curl.exe https://api.ipify.org
```

The service returns the public IP address it observes for your outgoing connection.

Alternatively:

```powershell
curl.exe https://ifconfig.me/ip
```

**Important:** The returned address is the public source IP visible to that external service. It may belong to your router, an ISP's CGNAT infrastructure, or another upstream NAT device.

### 19. What does `nslookup google.com` do?

The `nslookup` command is a DNS troubleshooting utility used to query DNS servers and retrieve DNS records.

Command:

```powershell
nslookup google.com
```

It typically displays:

- The DNS server used for the query.
- The resolved IP address or addresses associated with `google.com`.
- DNS response information.

For example, it may return IPv4 (A) or IPv6 (AAAA) records, depending on the query and DNS response.

It helps verify whether DNS name resolution is working.

### 20. What does `tracert google.com` display?

The `tracert` command in Windows traces the network route taken by packets toward a destination.

Command:

```powershell
tracert google.com
```

It displays:

- The intermediate routers (hops) along the route.
- The IP address or hostname of each responding hop.
- The measured round-trip times for probe packets.
- Hops that do not respond within the timeout period, usually displayed as `*`.

For example:

```text
Tracing route to google.com

  1     2 ms     1 ms     2 ms  192.168.31.1
  2     5 ms     4 ms     5 ms  10.0.0.1
  3    12 ms    11 ms    13 ms  ...
```

Windows `tracert` typically uses ICMP Echo Request probes with progressively increasing TTL values.

Each router that allows the probes to reach it may return an ICMP Time Exceeded message.

**Important:** Some routers block or deprioritize these responses. Therefore, an asterisk (`*`) does not necessarily mean that the router or network is down.

---

**Key Takeaway:**

ISPs provide Internet access to end users, while NSPs operate and provide network connectivity infrastructure. The Internet works through interconnected networks using technologies such as peering, transit, and Internet Exchange Points. Understanding public and private IP addressing, NAT, and CGNAT is essential for troubleshooting connectivity and hosting services over the Internet.
