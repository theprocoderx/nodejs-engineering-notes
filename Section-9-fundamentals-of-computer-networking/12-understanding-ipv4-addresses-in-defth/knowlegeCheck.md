# Lesson 12 — Knowledge Check Answers

## Understanding IPv4 Addresses in Depth

### 1. What is an IP address, and why is it required for network communication?

An **IP (Internet Protocol) address** is a logical address assigned to a network interface to identify it within an IP network.

It is required because network devices use source and destination IP addresses to deliver packets between devices across local and remote networks.

**Example:**

```text
Laptop A: 192.168.1.10
Laptop B: 192.168.1.20
```

When Laptop A communicates with Laptop B, its packets contain the source and destination IP addresses.

### 2. What is IPv4, and how many bits does an IPv4 address contain?

**IPv4 (Internet Protocol version 4)** is an addressing protocol used to identify devices and route packets across interconnected networks.

An IPv4 address contains **32 bits**, divided into four groups of 8 bits called octets.

The total number of possible IPv4 addresses is:

\[
2^{32} = 4,294,967,296
\]

**Example:** `192.168.1.10`

### 3. What is an octet, and why does its value range from 0 to 255?

An **octet** is a group of 8 bits. An IPv4 address contains four octets.

Each bit can contain either `0` or `1`, giving an octet 256 possible combinations.

\[
2^8 = 256
\]

Therefore, its decimal value ranges from **0 to 255**.

**Example:**

```text
192.168.1.10

192 = First Octet
168 = Second Octet
1   = Third Octet
10  = Fourth Octet
```

### 4. How do you convert an IPv4 octet from decimal to binary?

To convert a decimal octet into binary, use the eight binary place values:

```text
128  64  32  16  8  4  2  1
```

**Example: Convert 192 into binary.**

Select the place values that add up to 192:

```text
128 + 64 = 192
```

Therefore:

```text
Decimal: 192
Binary:  11000000
```

Similarly, `168` becomes `10101000`.

Thus:

```text
192.168.1.10

11000000.10101000.00000001.00001010
```

### 5. What are the network and host portions of an IP address?

An IPv4 address has two logical portions:

- **Network portion:** Identifies the network to which an IP address belongs.
- **Host portion:** Identifies an interface within that network.

**Example:**

```text
IP Address: 192.168.1.10/24

Network Portion: 192.168.1
Host Portion:                10
```

Here, `/24` means the first 24 bits identify the network, and the remaining 8 bits identify the host portion.

The division depends on the subnet mask or CIDR prefix.

### 6. What is a subnet mask, and how does it identify the network portion?

A **subnet mask** is a 32-bit value that identifies which bits of an IPv4 address belong to the network portion and which belong to the host portion.

- Bits set to `1` represent the network prefix.
- Bits set to `0` represent the host portion.

**Example:**

```text
IP Address:  192.168.1.10
Subnet Mask: 255.255.255.0
```

Binary subnet mask:

```text
11111111.11111111.11111111.00000000
```

This means the first 24 bits represent the network prefix, while the remaining 8 bits represent the host portion.

The network address is calculated using a bitwise AND operation between the IP address and subnet mask.

**Result:** `192.168.1.0`

### 7. What is CIDR notation, and what does `/24` represent?

**CIDR (Classless Inter-Domain Routing)** is a notation used to represent an IP network prefix.

It uses a slash followed by the number of network bits.

**Example:**

```text
192.168.1.10/24
```

Here, `/24` means:

- 24 bits represent the network prefix.
- 8 bits represent the host portion.
- The corresponding subnet mask is `255.255.255.0`.
- There are 256 total addresses in the subnet, traditionally 254 usable host addresses.

CIDR provides flexible IP address allocation and replaces the older class-based addressing approach.

### 8. What are network addresses and broadcast addresses?

**Network Address:**

A network address identifies an IPv4 subnet. In a conventional subnet, all host bits are set to `0`.

**Broadcast Address:**

A subnet-directed broadcast address is used to send packets to all hosts on that subnet. All host bits are set to `1`.

**Example: `192.168.1.0/24`**

```text
Network Address:   192.168.1.0
First Host:        192.168.1.1
Last Host:         192.168.1.254
Broadcast Address: 192.168.1.255
```

These addresses have special meanings and are not normally assigned to individual hosts in a conventional `/24` subnet.

### 9. What were IPv4 address classes, and why was class-based addressing replaced by CIDR?

**Classful addressing** was an older IPv4 addressing system that divided addresses into five classes.

- **Class A:** Large networks.
- **Class B:** Medium-sized networks.
- **Class C:** Smaller networks.
- **Class D:** Multicast.
- **Class E:** Reserved or experimental purposes.

Classes A, B, and C used fixed default network prefixes, which often resulted in inefficient IP address allocation.

CIDR replaced classful addressing because it supports flexible network prefix lengths, more efficient address allocation, and route aggregation.

**Important:** Modern IP networks use CIDR rather than relying on traditional address classes.

### 10. What is the difference between public and private IPv4 addresses?

**Private IPv4 Address:**

A private IPv4 address is used within internal networks, such as home, office, and enterprise networks. It is not globally routable on the public Internet.

The three private IPv4 ranges defined by RFC 1918 are:

- `10.0.0.0/8`
- `172.16.0.0/12`
- `192.168.0.0/16`

**Public IPv4 Address:**

A public IPv4 address is globally routable across the Internet, subject to routing policies and special-purpose reservations.

**Key difference:** Private addresses are used for internal communication, while public addresses enable globally routed Internet communication.

NAT/PAT commonly allows multiple devices with private IPv4 addresses to share an external public IPv4 address.

### 11. What are the purposes of `127.0.0.1`, `0.0.0.0`, and `169.254.0.0/16`?

**`127.0.0.1` — Loopback Address**

It allows a computer to communicate with itself through its local networking stack.

Example:

```text
http://127.0.0.1:3000
```

**`0.0.0.0` — Unspecified Address**

It represents an unspecified IPv4 address. When used as a server bind address, it means listening on all available local IPv4 interfaces.

Example:

```js
server.listen(3000, "0.0.0.0");
```

**`169.254.0.0/16` — Link-Local Address Range**

It is used for automatic link-local IPv4 addressing when a device cannot obtain an address through DHCP.

These addresses are generally usable only within the local network link and are not routed across the Internet.

### 12. How does a device determine whether a destination belongs to its local subnet?

A device uses its own IP address and subnet mask to calculate its network prefix and compares it with the destination's network prefix.

**Example:**

```text
Device A:
IP Address: 192.168.1.10/24

Destination A:
192.168.1.20
```

Both belong to `192.168.1.0/24`, so the destination is local. The device can communicate directly over the local network.

However:

```text
Destination B:
192.168.2.20
```

This belongs to another subnet. Therefore, Device A forwards the packet to its default gateway.

**In short:** Local destinations are reached directly through the local network; remote destinations are forwarded to a router.

### 13. What is the difference between an IP address and a MAC address?

**IP Address:**

An IP address is a logical Layer 3 address used to identify network interfaces and route packets between networks.

**MAC Address:**

A MAC address is a link-layer address used for frame delivery over technologies such as Ethernet.

**Key difference:** IP addresses support logical addressing and routing across networks, whereas MAC addresses support delivery over the local network link.

For IPv4 communication over Ethernet, ARP helps resolve an IPv4 address into a corresponding MAC address.

### 14. How can you inspect your IPv4 address, subnet mask, gateway, and routing table on Windows?

Windows provides several built-in networking commands.

**View IP address and basic configuration:**

```powershell
ipconfig
```

**View detailed network configuration:**

```powershell
ipconfig /all
```

**View IPv4 routing table:**

```powershell
route print -4
```

**View ARP cache:**

```powershell
arp -a
```

These commands help inspect IP addresses, subnet masks, default gateways, DNS configuration, routing information, and local IP-to-MAC mappings.

### 15. What is the difference between binding a Node.js server to `127.0.0.1` and `0.0.0.0`?

**Binding to `127.0.0.1`:**

The server listens only on the IPv4 loopback interface. It can generally be accessed only from the same computer.

```js
server.listen(3000, "127.0.0.1");
```

**Binding to `0.0.0.0`:**

The server listens on all available local IPv4 interfaces. Other devices may access it through an appropriate network IP address if routing and firewall rules permit it.

```js
server.listen(3000, "0.0.0.0");
```

**Key difference:** `127.0.0.1` restricts the server to local loopback access, while `0.0.0.0` allows it to accept connections through all local IPv4 interfaces.

**Security note:** Binding to `0.0.0.0` can expose a development server to other devices on connected networks. Configure firewall rules appropriately.

---

## Quick Revision

- **IPv4:** 32-bit logical addressing protocol.
- **Octet:** Group of 8 bits, ranging from 0 to 255.
- **Network Portion:** Identifies the subnet.
- **Host Portion:** Identifies an interface within the subnet.
- **Subnet Mask:** Separates network and host bits.
- **CIDR:** Represents network prefixes using notation such as `/24`.
- **Network Address:** Identifies a subnet.
- **Broadcast Address:** Targets all hosts on a conventional IPv4 subnet.
- **Private IP:** Used within private networks.
- **Public IP:** Globally routable IPv4 address.
- **Loopback:** `127.0.0.1`.
- **Unspecified Address:** `0.0.0.0`.
- **Link-Local:** `169.254.0.0/16`.
- **Local Destination:** Communicated with directly over the local network.
- **Remote Destination:** Forwarded through a router.
- **Node.js Binding:** `127.0.0.1` for loopback; `0.0.0.0` for all local IPv4 interfaces.

## Lesson Summary

IPv4 provides the logical addressing foundation for communication across IP networks. Its 32-bit structure, subnet masks, and CIDR notation help devices identify network boundaries and determine where packets should be forwarded.

Understanding these concepts is essential for subnetting, routing, configuring network interfaces, and deploying Node.js backend applications.

---
