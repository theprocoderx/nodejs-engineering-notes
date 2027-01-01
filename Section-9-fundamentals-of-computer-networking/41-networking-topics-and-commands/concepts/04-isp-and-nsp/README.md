

# 04. ISP (Internet Service Provider) and NSP (Network Service Provider)

## 1. What Is an ISP?

An **Internet Service Provider (ISP)** is a company or organization that provides Internet access to individuals, businesses, and other organizations.

An ISP connects a customer's network to the Internet using different communication technologies, such as:

- Fiber-optic connections
- DSL (Digital Subscriber Line)
- Cable Internet
- Wireless broadband
- Mobile networks (4G/5G)
- Satellite Internet

### Examples of ISP Services

- Home broadband connections
- Business Internet connections
- Public IP address allocation
- DNS resolver services
- Email and web hosting (depending on the provider)
- Technical support and network maintenance

### Example: Home Internet Connection

Suppose you purchase a broadband connection from an ISP.

Your network may look like this:

```text
Your Laptop
    |
    | Wi-Fi
    |
Home Router
    |
    | Fiber / Broadband
    |
ISP Network
    |
    | Upstream Connectivity
    |
Internet
    |
Remote Web Server
```

When you open a website, your request travels through your local network and ISP infrastructure before reaching the destination server.

The response follows the network path back to your device.

## 2. How Does an ISP Work?

An ISP provides the connectivity needed to communicate with networks across the Internet.

A simplified process:

1. Your device sends a request to a remote server.
2. Your router forwards the traffic toward your ISP.
3. The ISP routes the traffic through its network.
4. The ISP may use upstream providers, Internet exchanges, or direct peering connections to reach the destination network.
5. The destination server receives the request and sends a response.
6. The response travels back through the Internet to your device.

**Important:** Internet traffic does not necessarily travel through one fixed upstream provider. Routing depends on network topology, peering agreements, transit providers, and routing policies.

## 3. What Is an NSP?

A **Network Service Provider (NSP)** is an organization that provides network connectivity and related network services to other networks, businesses, ISPs, or customers.

NSPs may operate large-scale network infrastructure, including:

- National and international fiber-optic networks
- High-capacity backbone networks
- Long-distance communication links
- MPLS (Multiprotocol Label Switching) networks
- Dedicated leased lines
- Network interconnection and transit services

NSPs often provide connectivity between different networks over large geographical areas.

### Examples of NSP Services

- Network backbone connectivity
- Wholesale Internet transit
- Dedicated enterprise connectivity
- Private WAN connectivity
- MPLS-based network services
- International network connectivity

## 4. Difference Between ISP and NSP

| Feature | ISP | NSP |
|---|---|---|
| Full form | Internet Service Provider | Network Service Provider |
| Primary purpose | Provides Internet access | Provides network connectivity and infrastructure |
| Typical customers | Individuals, homes, businesses | ISPs, enterprises, organizations, and other networks |
| Network scope | Often provides customer access networks | Often operates regional, national, or international networks |
| Services | Broadband, mobile Internet, Internet access | Backbone, transit, leased lines, MPLS, private connectivity |
| Main focus | Connecting customers to the Internet | Connecting networks and providing network infrastructure |

**Important:** ISP and NSP are not completely separate categories. Their services can overlap. An ISP may also operate large-scale network infrastructure and function as an NSP. An ISP can also purchase wholesale connectivity from another network provider.

## 5. How ISPs and NSPs Work Together

Consider a simplified network architecture:

```text
                 Internet
                    |
          Backbone / Transit NSP
                    |
              Regional ISP
                    |
             Access Network
                    |
               Home Router
                    |
                 Laptop
```

In this example:

- The access network connects your home to the ISP.
- The regional ISP provides Internet access.
- The backbone or transit provider supplies connectivity to other networks.

In real-world networks, the architecture may be more complex. ISPs can connect directly to other networks through peering or Internet Exchange Points (IXPs), instead of relying entirely on transit providers.

## 6. ISP, NSP, and Internet Exchange Point (IXP)

An **Internet Exchange Point (IXP)** is a physical infrastructure where different networks interconnect to exchange Internet traffic.

For example, two ISPs can connect to the same IXP and exchange traffic directly rather than sending all traffic through an upstream transit provider.

### Why Are IXPs Important?

- Reduce unnecessary traffic through distant networks.
- Improve routing efficiency.
- Reduce latency for some network paths.
- Help networks exchange traffic directly.
- Improve Internet connectivity and resilience.

### Simplified IXP Architecture

```text
        ISP A                 ISP B
          |                     |
          |                     |
          +------ IXP ----------+
                    |
             Shared Switching
              Infrastructure
```

The IXP provides the interconnection infrastructure. Each participating network independently decides which routes to exchange.

## 7. ISP and Public IP Address

When you connect to the Internet, your ISP provides or enables the public Internet connectivity used by your network.

Your home router commonly has two types of IP addresses:

### Private IP Address

A private IP address is used for communication inside your local network.

Example:

```text
192.168.31.64
```

Private IPv4 addresses are not directly routable across the public Internet.

### Public IP Address

A public IP address is globally routable on the Internet.

Example:

```text
203.0.113.10
```

The address above belongs to the documentation-only IPv4 range. It is an example, not a real public server address.

Your ISP may assign a public IPv4 address directly to your router, or your connection may use Carrier-Grade NAT (CGNAT).

### What Is CGNAT?

**Carrier-Grade Network Address Translation (CGNAT)** allows an ISP to share one public IPv4 address among multiple customers.

With CGNAT:

- Your router may receive a private or shared address on its WAN interface.
- Multiple customers can share a public IPv4 address.
- Ordinary inbound IPv4 connections to your home network are generally not possible without an ISP-supported arrangement.

This is one reason why hosting a server at home can be difficult with some Internet connections.

## 8. Practical Experiment: Identify Your ISP and Public IP

You can perform these experiments using Windows PowerShell.

### Experiment 1: Check Your Local IP Configuration

```powershell
ipconfig
```

Look for:

- IPv4 Address
- Subnet Mask
- Default Gateway

Example:

```text
IPv4 Address:     192.168.31.64
Subnet Mask:      255.255.255.0
Default Gateway:  192.168.31.1
```

These are local network settings, not necessarily your public Internet address.

### Experiment 2: Check Your Public IP Address

```powershell
curl.exe https://api.ipify.org
```

This command asks an external service to report the public IP address from which it received your request.

**Note:** If your network uses NAT or CGNAT, this is the public address visible to the external service. It does not necessarily identify an address assigned directly to your router.

### Experiment 3: Check Your Internet Connectivity

```powershell
ping 8.8.8.8
```

This tests whether ICMP Echo traffic can reach Google's public DNS address and return.

A failed ping does not necessarily mean the Internet connection is unavailable because ICMP traffic may be filtered.

### Experiment 4: Check DNS Resolution

```powershell
nslookup google.com
```

This checks whether your configured DNS resolver can resolve a domain name.

### Experiment 5: Trace the Network Path

```powershell
tracert google.com
```

This displays the intermediate network hops reported by traceroute.

Some routers may not respond to traceroute probes, so missing hops do not necessarily indicate a network failure.

## 9. Important Observations

- An ISP provides Internet access to end users and organizations.
- An NSP provides network connectivity and infrastructure, often at a larger scale.
- ISP and NSP functions can overlap.
- ISPs may connect through peering, IXPs, and upstream transit providers.
- Private IP addresses are used inside local networks.
- Public IP addresses enable globally routable Internet communication.
- CGNAT can prevent ordinary inbound IPv4 connections to a home network.
- Network routing determines how packets travel between different networks.

## 10. Knowledge Check

1. What is an ISP?
2. What is an NSP?
3. What is the primary difference between an ISP and an NSP?
4. Can an ISP also function as an NSP? Explain.
5. What types of Internet connectivity technologies can an ISP provide?
6. What is an Internet backbone network?
7. What is an upstream transit provider?
8. What is an Internet Exchange Point (IXP)?
9. Why do ISPs connect to IXPs?
10. What is peering in computer networking?
11. What is the difference between peering and transit?
12. How does an ISP connect a home network to the Internet?
13. What is the difference between a private IP address and a public IP address?
14. Why are private IPv4 addresses not directly routable across the public Internet?
15. What is Carrier-Grade NAT (CGNAT)?
16. Why can CGNAT make hosting a home server difficult?
17. Which PowerShell command displays local network configuration?
18. Which command can display the public IP address visible to an external service?
19. What does `nslookup google.com` do?
20. What does `tracert google.com` display?

