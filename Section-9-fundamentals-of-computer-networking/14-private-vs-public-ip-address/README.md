# Lesson 14 — Private vs Public IP Address

This lesson builds directly on the previous topics: IPv4 addressing, DHCP, static and dynamic IP addresses, routers, and NAT.

The central question is:

> Why does your laptop have an address such as `192.168.1.10` while websites on the Internet have publicly reachable IP addresses?

The answer involves private IP addressing, public IP addressing, NAT, and how your router connects your local network to the Internet.

By the end of this lesson, you should understand how devices communicate inside a home or office network, how they access the Internet, and why a private IP address is not directly reachable from the public Internet.

---

## 1. What Is a Private IP Address?

A **private IP address** is an IPv4 address reserved for use inside private networks, such as:

- Home networks
- Office networks
- School networks
- Enterprise networks
- Internal cloud networks

Private IP addresses allow devices to communicate with one another without requiring each device to have its own public IP address.

### Home network — Private IP addresses

| Device           | Example IP     |
| :--------------- | :------------- |
| **Wi-Fi Router** | `192.168.1.1`  |
| **Laptop**       | `192.168.1.10` |
| **Mobile**       | `192.168.1.11` |
| **Printer**      | `192.168.1.12` |
| **Smart TV**     | `192.168.1.13` |

All devices communicate using private IPv4 addresses within the home network—for example, accessing a shared printer, communicating between phone and laptop, or streaming media from a local media server—without needing individual public IP addresses for local communication.

---

## 2. What Are the Three Private IPv4 Address Ranges?

Private IPv4 addresses are formally defined in **RFC 1918**. There are three reserved private address ranges:

| Private range                   | CIDR  | Address count |
| :------------------------------ | :---: | ------------: |
| `10.0.0.0 – 10.255.255.255`     | `/8`  |    16,777,216 |
| `172.16.0.0 – 172.31.255.255`   | `/12` |     1,048,576 |
| `192.168.0.0 – 192.168.255.255` | `/16` |        65,536 |

### Range 1: `10.0.0.0/8`

Commonly used in large private networks and enterprise environments (e.g., `10.0.0.1`, `10.10.1.20`, `10.100.50.25`, `10.255.255.254`).

### Range 2: `172.16.0.0/12`

Includes addresses from `172.16.0.0` through `172.31.255.255` (e.g., `172.16.0.1`, `172.18.10.20`, `172.25.5.100`, `172.31.255.254`).

> **Important:** Not every address beginning with `172` is private. For example, `172.16.1.10`, `172.20.5.10`, and `172.31.10.20` are private, whereas `172.32.1.10` is not within the RFC 1918 private range.

### Range 3: `192.168.0.0/16`

Especially common in home and small-office networks (e.g., `192.168.0.1`, `192.168.1.10`, `192.168.10.20`, `192.168.100.50`). Your home router might use `192.168.1.1` or `192.168.0.1` as its local IP address.

> **Important:** Not every address beginning with `192.168` is private under the same rules as every other `192.x.x.x` address. The complete RFC 1918 range is `192.168.0.0/16`.

---

## 3. What Is a Public IP Address?

A **public IP address** is an IPv4 address that can be globally routed across the public Internet.

Your ISP (Internet Service Provider) typically provides your Internet connection with a public IPv4 address, either directly to your router or through an upstream carrier network. Examples of public IPv4 addresses include public DNS resolvers such as `8.8.8.8` and `1.1.1.1`.

Unlike private addresses, public addresses are used for globally routed Internet communication: your computer sends a request through your router and ISP toward the destination server, and the server sends its response back using the public network path.

---

## 4. Private IP vs Public IP — Home Network Example

```text
Your laptop
Private: 192.168.1.10
      |
Local network
      |
Home router
LAN: 192.168.1.1
WAN: 203.0.113.25*
      |
ISP network
      |
Public Internet
      |
Website server
Public IP address
```

`*Illustrative topology. The WAN address shown is from a documentation-only example range, not an actual assigned public address.`

Your laptop uses its private IP (`192.168.1.10`) inside your local network, while your router (`LAN: 192.168.1.1`, `WAN: 203.0.113.25` in this example) handles communication between your private network and the ISP using **NAT**.

---

## 5. What Is NAT?

**NAT (Network Address Translation)** is a networking technique that modifies IP address information as packets pass through a router or another network device.

In a typical home network with `Laptop: 192.168.1.10`, `Mobile: 192.168.1.11`, `Tablet: 192.168.1.12`, and `Router WAN IP: 203.0.113.25`, NAT allows all three devices to share one public IPv4 address.

### How does NAT work?

When your laptop opens a website, it creates a packet and the router translates the private source address to its WAN-side address:

```text
Before NAT:
Source IP:      192.168.1.10
Destination IP: Website server IP

After NAT:
Source IP:      203.0.113.25
Destination IP: Website server IP
```

The router tracks the connection so that when the response comes back, it knows which internal device should receive it.

---

## 6. What Is PAT?

**PAT (Port Address Translation)** is a form of NAT that uses transport-layer port numbers to distinguish connections. It is commonly used in home routers and is sometimes called **NAT overload**.

If `Laptop` (`192.168.1.10`) and `Mobile` (`192.168.1.11`) both communicate with the same website, the router maps them to different external ports:

| Device     | Private source       | Translated source    |
| :--------- | :------------------- | :------------------- |
| **Laptop** | `192.168.1.10:51500` | `203.0.113.25:40001` |
| **Mobile** | `192.168.1.11:51501` | `203.0.113.25:40002` |

Both connections share the same public IP address, and the different port mappings help the router identify which response belongs to which internal connection.

> **Key distinction:** **NAT** translates network addresses; **PAT** additionally uses port numbers to distinguish multiple connections sharing an address.

---

## 7. How Does Your Laptop Access a Website?

When your laptop opens `https://www.google.com`:

1. **Laptop** creates a network request using its private IP address.
2. **Home router** receives the packet and performs NAT/PAT where configured.
3. **ISP** routes traffic toward the destination network.
4. **Public Internet** carries traffic through interconnected networks.
5. **Website server** processes the request and sends a response.
6. **Home router** uses its translation state to forward the response to your laptop.
7. **Laptop** receives the response and displays the website.

Your laptop does not need its own public IPv4 address to access websites; the router provides the translation and connection tracking needed for the shared connection.

---

## 8. What Is CGNAT (Carrier-Grade NAT)?

Many ISPs use **CGNAT (Carrier-Grade Network Address Translation)** so multiple customers can share a smaller pool of public IPv4 addresses given the limited IPv4 address space.

### Without CGNAT (Traditional home NAT)

```text
Your laptop (192.168.1.10)
      |
Your router (Public IP: 203.0.113.25*)
      |
     ISP
      |
   Internet
```

`*Documentation-only example address. Your router receives a public IPv4 address from the ISP.`

### With CGNAT

```text
Customer A (192.168.1.10) ----\
                               \
Customer B (192.168.2.10) -------> Customer routers (Separate private networks)
                               /
                              v
                  ISP shared address space (100.64.0.0/10 example range)
                              |
                              v
                        ISP's CGNAT device
                              |
                              v
                    Shared public IPv4 address
                              |
                              v
                           Internet
```

In a CGNAT arrangement:

1. Your laptop has a private IP address.
2. Your home router performs NAT.
3. Your ISP performs another layer of address translation.
4. Multiple customers may share the same public IPv4 address.

This is commonly called **double NAT** from the customer's perspective when both translation layers are involved. ISPs use the `100.64.0.0/10` shared address range for CGNAT deployments, which is different from the RFC 1918 private address ranges.

### Why does CGNAT matter?

Because your home router does not control the ISP's CGNAT device, configuring port forwarding on your home router alone cannot create an incoming connection through the ISP's additional NAT layer. This can affect hosting a Node.js server at home, running a game server, remote access to a home computer, peer-to-peer applications, and port forwarding.

Alternatives include obtaining a public IP from the ISP, using an appropriate VPN or reverse-tunnel solution, or deploying the server on a public cloud platform.

---

## 9. How Can You Identify Whether Your Connection Uses CGNAT?

### Step 1: Find your router's local IP configuration

Open PowerShell and run:

```bash
ipconfig
```

Look for your `IPv4 Address` (e.g., `192.168.1.10`) and `Default Gateway` (e.g., `192.168.1.1`).

### Step 2: Check your router's WAN IP address

Open your router's administration page using its gateway address (e.g., `http://192.168.1.1`) and check the Internet, WAN, or Connection Status section. If the WAN IP is in `100.64.0.0/10` (e.g., `100.72.15.20`), that is the shared address range reserved for CGNAT use.

### Step 3: Check your externally observed public IP

Search in a browser for your public IP address and compare it with your router's WAN IP:

| Router WAN IP  | Externally observed IP | Assessment                                                                               |
| :------------- | :--------------------- | :--------------------------------------------------------------------------------------- |
| `100.72.15.20` | `203.0.113.50`         | Likely CGNAT (WAN address is in `100.64.0.0/10` and differs from externally observed IP) |

_(Example addresses are for illustration only.)_

> **Important:** A mismatch between your router's WAN address and externally observed IP indicates upstream translation or another network boundary, but it does not by itself prove CGNAT. The WAN address range and ISP configuration provide additional evidence. If your router's WAN address is in `10.0.0.0/8`, `172.16.0.0/12`, or `192.168.0.0/16`, another upstream private network or NAT device may also be involved.

---

## 10. Is a Public IP Address Always Accessible From the Internet?

No. Having a public IP address does not automatically mean that every device or service behind it is accessible from the Internet. Whether an incoming connection can reach a server depends on:

- Router NAT configuration.
- Port-forwarding rules.
- Firewall policies.
- Server listening address.
- ISP filtering or restrictions.
- Whether an upstream NAT or CGNAT exists.

For example, to forward TCP port `3000` to a Node.js server running on a laptop at `192.168.1.10`:

```text
External Port: 3000
Internal IP:   192.168.1.10
Internal Port: 3000
Protocol:      TCP
```

Exposing a development server publicly introduces security risks—use authentication, appropriate firewall rules, HTTPS, and a production-ready deployment configuration.

> **Remember:** Public IP addressing provides global routability; it does not bypass firewalls or guarantee inbound access.

---

## 11. Are Private and Public IP Addresses Related to Static and Dynamic IP Addresses?

No. These are two different classifications:

- **Private vs Public:** Describes the **scope and routability** of an IP address (`Private` = used within private networks; `Public` = globally routable on the public Internet).
- **Static vs Dynamic:** Describes **how an IP address is assigned** and whether it is intended to remain consistent (`Static` = configured to remain consistent; `Dynamic` = assigned automatically and may change).

An address can therefore be classified using both dimensions:

| Device / Address                | Scope   | Assignment                     |
| :------------------------------ | :------ | :----------------------------- |
| **Laptop IP** (`192.168.1.10`)  | Private | Dynamic                        |
| **Printer IP** (`192.168.1.50`) | Private | Static or reserved             |
| **Home router WAN IP**          | Public  | Dynamic or static              |
| **Cloud server IP**             | Public  | Static or dynamically assigned |

The exact assignment depends on the network configuration and service provider.

---

## 12. What About IPv6?

IPv6 uses **128-bit** addresses (providing a vastly larger address space than IPv4). For example:

- **IPv4:** `192.168.1.10`
- **IPv6:** `2001:db8:1234:5678::10` _(documentation-only prefix example)_

IPv6 address categories include:

- **Global Unicast:** Globally routable IPv6 addresses.
- **Unique Local:** Private-network-style addressing, generally within `fc00::/7`.
- **Link-Local:** Addresses used for communication on a local link, within `fe80::/10`.
- **Loopback:** `::1`.

Unlike typical IPv4 home networks, IPv6 networks can provide globally routable addresses directly to individual devices without requiring NAT for address conservation. However, firewalls remain essential—a globally routable IPv6 address does not mean incoming connections should automatically be permitted.

---

## 13. Practical Exercises for Windows

1. **Exercise 1 — Find your private IPv4 address:** Run `ipconfig` to identify your IPv4 address, subnet mask, and default gateway.
2. **Exercise 2 — Inspect detailed network configuration:** Run `ipconfig /all` to check DHCP enabled status, DHCP server, DNS servers, physical (MAC) address, and IPv4 address.
3. **Exercise 3 — Test your router:** Run `ping <your-gateway>` (e.g., `ping 192.168.1.1`) to test connectivity to your local router.
4. **Exercise 4 — Test Internet connectivity:** Run `ping 1.1.1.1` to test connectivity to an external IP address (note that some networks block ICMP, so a failed ping does not necessarily mean the Internet is unavailable).
5. **Exercise 5 — Trace the network path:** Run `tracert google.com` to inspect intermediate network hops (some routers do not respond to traceroute probes).
6. **Exercise 6 — Compare your local and public addresses:** Run `ipconfig`, check your router's WAN IPv4 address on its admin page, search for your externally observed public IP address, and compare the values to understand the difference between your laptop's private IP, your router's WAN IP, and the address visible to external Internet services.

---

## 14. Why Is This Important for Node.js Backend Development?

Consider a Node.js API server:

```javascript
import { createServer } from "node:http";

const server = createServer((req, res) => {
  res.writeHead(200, {
    "Content-Type": "application/json",
  });

  res.end(
    JSON.stringify({
      message: "Hello from Node.js API",
    }),
  );
});

server.listen(3000, "0.0.0.0", () => {
  console.log("Server running on port 3000");
});
```

If your laptop has private IP `192.168.1.10`, another device on your local network can reach `http://192.168.1.10:3000`, but an Internet user cannot normally access that private IP directly. Public deployment requires a proper hosting and networking setup:

```text
Client Browser
      |
      v
[https://api.procoderx.com](https://api.procoderx.com)
      |
      v
Public DNS
      |
      v
Cloud Server / Load Balancer
      |
      v
Nginx Reverse Proxy
      |
      v
Node.js API
```

Key pieces for public deployment include a cloud server with public IP addressing, a domain name and DNS configuration, a reverse proxy such as Nginx, HTTPS using TLS, and firewall/security configuration.

---

## 15. Knowledge Check

Try answering these questions without looking at the explanations above:

1. What is a private IP address?
2. What is a public IP address?
3. What are the three private IPv4 address ranges defined by RFC 1918?
4. Is `172.20.10.5` a private or public IP address? Why?
5. Is `172.32.10.5` part of the RFC 1918 private address ranges?
6. Can two different private networks use the same IP address?
7. Why can't private IPv4 addresses be routed across the public Internet?
8. What is NAT, and why is it used?
9. What is PAT, and how is it different from basic NAT?
10. How can multiple devices share one public IPv4 address?
11. What is CGNAT, and why do ISPs use it?
12. What is the `100.64.0.0/10` address range used for?
13. Why might port forwarding fail when an ISP uses CGNAT?
14. Does having a public IP address guarantee that your server is accessible from the Internet?
15. What is the difference between private/public addressing and static/dynamic addressing?
16. What is the difference between IPv4 and IPv6 addressing?

---

## 16. Key Takeaways

- Private IPv4 addresses are used within private networks.
- Public IPv4 addresses are globally routable on the Internet.
- RFC 1918 defines three private IPv4 address ranges.
- NAT allows private networks to communicate with external networks.
- PAT allows multiple connections to share a public IP using port translation.
- CGNAT allows ISPs to share public IPv4 addresses among customers.
- `100.64.0.0/10` is the shared address range used for CGNAT.
- Port forwarding alone generally cannot overcome an ISP's CGNAT.
- Public IP addressing does not automatically permit inbound connections.
- Private/public and static/dynamic describe different aspects of IP addressing.
- IPv6 provides a much larger address space and has different address categories.
