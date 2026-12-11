# Lesson 12 — Understanding IPv4 Addresses in Depth

IPv4 addressing is one of the most important fundamentals of computer networking. It helps us understand how devices identify themselves, communicate within local networks, and exchange data across the Internet.

As a Node.js backend developer, understanding IPv4 is particularly useful when configuring servers, working with network interfaces, debugging API connectivity, configuring firewalls, and deploying applications.

In this lesson, we will go beyond simply recognizing an IP address. We will understand its binary structure, network and host portions, subnet masks, CIDR notation, network addresses, broadcast addresses, and how devices determine whether a destination is local or remote.

### Topics We Will Cover

1. What is an IP address?
2. What is IPv4, and why was it introduced?
3. What does an IPv4 address look like?
4. Why does IPv4 use 32 bits?
5. How is an IPv4 address represented in binary?
6. What are octets in IPv4?
7. What are the network and host portions of an IP address?
8. What is a subnet mask?
9. What is CIDR notation?
10. What are network addresses and broadcast addresses?
11. What are the different IPv4 address classes?
12. What are private and public IPv4 addresses?
13. What are special-purpose IPv4 addresses?
14. How does a device determine whether another device is on the same network?
15. How can we inspect and understand IPv4 configuration on Windows?
16. How does IPv4 addressing relate to Node.js backend development?

---

## 1. What Is an IP Address?

An **IP address** (Internet Protocol address) is a logical address assigned to a network interface so that it can be identified and communicate using the Internet Protocol.

Think of an IP address as a delivery address. When you send a parcel, the delivery service needs an address to determine where the parcel should go. Similarly, when one device sends data to another device over an IP network, the source and destination IP addresses help identify the communicating endpoints.

For example:

- **Laptop A:** `192.168.1.10`
- **Laptop B:** `192.168.1.20`

If Laptop A communicates with Laptop B, the IP packet contains:

```text
Source IP:      192.168.1.10
Destination IP: 192.168.1.20
```

The network infrastructure uses this addressing information to deliver packets toward their destination.

### Important distinction: IP address vs MAC address

These two addresses serve different purposes.

| IP Address                                      | MAC Address                                                                            |
| :---------------------------------------------- | :------------------------------------------------------------------------------------- |
| Logical network-layer address.                  | Link-layer address used on local network technologies such as Ethernet.                |
| Used for IP communication across networks.      | Used for frame delivery within a local link.                                           |
| Can change when a device joins another network. | Usually assigned to a network interface by its manufacturer or software configuration. |
| IPv4 uses 32 bits.                              | Traditional Ethernet MAC addresses commonly use 48 bits.                               |

```text
Laptop
  |
  | IP Address: 192.168.1.10
  | MAC Address: 00-1A-2B-3C-4D-5E
  |
  v
Home Router
```

An IP address identifies the interface at the IP layer, while a MAC address helps deliver frames over the local link. We will explore how these two addresses work together when studying ARP and packet delivery.

---

## 2. What Is IPv4, and Why Was It Introduced?

**IPv4 (Internet Protocol version 4)** is the fourth version of the Internet Protocol. It provides an addressing and packet-delivery mechanism that allows devices to communicate across interconnected networks.

IPv4 was specified in September 1981 in **RFC 791**.

Its primary responsibilities include:

- Providing logical addressing.
- Identifying source and destination devices.
- Supporting packet routing between networks.
- Defining the structure of IPv4 packets.
- Allowing networks to communicate independently of their underlying physical technologies.

### Why do we need IPv4?

Imagine a network containing millions or billions of connected devices. Without a standardized addressing system, routers would have no consistent way to determine where IP packets should be forwarded. IPv4 provides a common addressing format that enables communication across different networks.

Example:

```text
192.168.1.10
```

This is an IPv4 address commonly used in private networks. IPv4 addresses are represented using four decimal numbers separated by dots.

---

## 3. What Does an IPv4 Address Look Like?

An IPv4 address consists of four decimal numbers separated by periods. For example: `192.168.1.10`.

Each number is called an **octet**.

```text
192    .    168    .    1    .    10
 |          |           |         |
Octet 1   Octet 2     Octet 3   Octet 4
  8 bits    8 bits      8 bits    8 bits
```

Each octet can represent a value from **0 to 255**. The total size is:

$$8 + 8 + 8 + 8 = 32 \text{ bits}$$

> **Important:** Not every arbitrary combination of four numbers is necessarily a usable host address. The meaning and usability of an address depend on its network prefix and special-purpose reservations.

---

## 4. Why Does IPv4 Use 32 Bits?

IPv4 uses a 32-bit addressing system. Each bit can have one of two possible values: `0` or `1`.

Therefore, the total number of possible 32-bit combinations is:

$$2^{32} = 4,294,967,296$$

That is approximately **4.29 billion** possible IPv4 addresses.

### Why is the address divided into four octets?

A 32-bit address is easier for humans to read when represented as four 8-bit groups.

```text
Binary:
11000000 10101000 00000001 00001010

Decimal:
192      168      1        10
```

This representation (`192.168.1.10`) is called **dotted-decimal notation**.

### Is every IPv4 address available for public use?

No. Although IPv4 provides approximately 4.29 billion possible combinations, some ranges are reserved for specific purposes, including private networks, loopback communication, multicast, documentation and testing, and other special-purpose uses. Additionally, not every address is globally routable or available for assignment.

This limitation contributed to the development and deployment of **IPv6**, which uses 128-bit addresses.

---

## 5. How Is an IPv4 Address Represented in Binary?

Computers process IP addresses as binary values. To understand IPv4 properly, we need to learn how decimal numbers are converted into binary.

Each octet contains eight bits. The bit positions have the following decimal weights (powers of 2, from $2^7$ to $2^0$):

|  128  |  64   |  32   |  16   |   8   |   4   |   2   |   1   |
| :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| $2^7$ | $2^6$ | $2^5$ | $2^4$ | $2^3$ | $2^2$ | $2^1$ | $2^0$ |

The decimal value of an octet is calculated by adding the weights of the positions containing `1`.

### Example: Convert `192` into binary

Since $192 = 128 + 64$:

|  128  |  64   |  32   |  16   |   8   |   4   |   2   |   1   |
| :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| **1** | **1** | **0** | **0** | **0** | **0** | **0** | **0** |

So `192` = `11000000`.

### Example: Convert `168` into binary

Since $168 = 128 + 32 + 8$:

|  128  |  64   |  32   |  16   |   8   |   4   |   2   |   1   |
| :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| **1** | **0** | **1** | **0** | **1** | **0** | **0** | **0** |

So `168` = `10101000`.

### Complete IPv4 conversion (`192.168.1.10`)

| Decimal Octet | Binary Representation |
| :------------ | :-------------------- |
| `192`         | `11000000`            |
| `168`         | `10101000`            |
| `1`           | `00000001`            |
| `10`          | `00001010`            |

Complete 32-bit representation:

```text
11000000.10101000.00000001.00001010
```

---

## 6. What Are Octets in IPv4?

An **octet** is a group of eight bits. An IPv4 address contains four octets, making a total of 32 bits.

For `192.168.1.10`:

- **First octet:** `192`
- **Second octet:** `168`
- **Third octet:** `1`
- **Fourth octet:** `10`

Each octet can represent $2^8 = 256$ different values. Because counting starts at zero, the range is **0 to 255**.

The largest possible 8-bit binary value is `11111111`, which equals:

$$128 + 64 + 32 + 16 + 8 + 4 + 2 + 1 = 255$$

Therefore, an octet cannot represent a value greater than 255.

---

## 7. What Are the Network and Host Portions of an IP Address?

An IPv4 address has two logical parts:

1. **Network portion:** Identifies the IP network.
2. **Host portion:** Identifies an interface within that network.

Consider `192.168.1.10/24`. Here, `/24` means that the first 24 bits represent the network prefix, and the remaining 8 bits represent the host portion.

```text
192.168.1.10/24

Network Portion: 192.168.1
Host Portion:                  10

In binary:
11000000.10101000.00000001.00001010
|------------------------|--------|
       24 network bits     8 host bits
```

### Another example: `192.168.10.25/24`

- **Network:** `192.168.10.0/24`
- **Host IP:** `192.168.10.25` (host identifier: `25`)
- **Usual broadcast address:** `192.168.10.255`

> **Important:** The division between network and host portions is determined by the subnet mask or prefix length. It is not always the first three octets.

---

## 8. What Is a Subnet Mask?

A **subnet mask** identifies which bits of an IPv4 address belong to the network prefix and which bits belong to the host portion.

For example:

```text
IP Address:  192.168.1.10
Subnet Mask: 255.255.255.0
```

In binary, the subnet mask `255.255.255.0` is:

```text
11111111.11111111.11111111.00000000
```

- `1` bits represent the network prefix.
- `0` bits represent the host portion.

### Common subnet masks

| Subnet Mask       | Prefix Length | Network Bits | Host Bits |
| :---------------- | :-----------: | :----------: | :-------: |
| `255.0.0.0`       |     `/8`      |      8       |    24     |
| `255.255.0.0`     |     `/16`     |      16      |    16     |
| `255.255.255.0`   |     `/24`     |      24      |     8     |
| `255.255.255.128` |     `/25`     |      25      |     7     |
| `255.255.255.192` |     `/26`     |      26      |     6     |
| `255.255.255.224` |     `/27`     |      27      |     5     |

### How is a network address calculated?

The network address is calculated using a **bitwise AND** operation between the IP address and subnet mask.

```text
IP:   11000000.10101000.00000001.00001010  (192.168.1.10)
Mask: 11111111.11111111.11111111.00000000  (255.255.255.0)
AND:  11000000.10101000.00000001.00000000  (192.168.1.0)
```

For `192.168.1.10` with mask `255.255.255.0`:

- **Network Address:** `192.168.1.0`
- **First Host:** `192.168.1.1`
- **Last Host:** `192.168.1.254`
- **Broadcast Address:** `192.168.1.255`

The traditional usable host count is:

$$2^8 - 2 = 254$$

We subtract two addresses because the all-zero host portion represents the network address and the all-one host portion represents the subnet-directed broadcast address. Special cases such as `/31` point-to-point links and `/32` host routes do not follow this traditional calculation.

---

## 9. What Is CIDR Notation?

**CIDR (Classless Inter-Domain Routing)** is a method of representing IP network prefixes using a slash followed by the number of network bits.

In `192.168.1.10/24`, `192.168.1.10` is the IP address and `/24` indicates that the first 24 bits form the network prefix. CIDR makes IP addressing and subnetting more flexible than the older class-based addressing system.

### Common CIDR prefixes

| CIDR  | Subnet Mask       | Total Addresses |
| :---: | :---------------- | :-------------: |
| `/8`  | `255.0.0.0`       |   16,777,216    |
| `/16` | `255.255.0.0`     |     65,536      |
| `/24` | `255.255.255.0`   |       256       |
| `/25` | `255.255.255.128` |       128       |
| `/26` | `255.255.255.192` |       64        |
| `/27` | `255.255.255.224` |       32        |
| `/28` | `255.255.255.240` |       16        |
| `/30` | `255.255.255.252` |        4        |
| `/32` | `255.255.255.255` |        1        |

For ordinary IPv4 subnets, the total number of addresses is:

$$2^{(32 - \text{prefix length})}$$

For example, `/24` gives $2^{32 - 24} = 2^8 = 256$ total addresses (typically 254 usable host addresses in a conventional subnet).

> **Important:** CIDR is widely used in routing, cloud networking, firewall rules, VPC configuration, and server deployment.

---

## 10. What Are Network Addresses and Broadcast Addresses?

Every conventional IPv4 subnet has two important special addresses:

- **Network address:** Identifies the subnet itself; all host bits are set to `0` (e.g., `192.168.1.0`).
- **Broadcast address:** The subnet-directed broadcast address used to send a packet to all hosts on that subnet; all host bits are set to `1` (e.g., `192.168.1.255`).

### IPv4 `/24` subnet layout (`192.168.1.0/24`)

| Type                      | Address                         |
| :------------------------ | :------------------------------ |
| **Network address**       | `192.168.1.0`                   |
| **Usable host addresses** | `192.168.1.1` – `192.168.1.254` |
| **Broadcast address**     | `192.168.1.255`                 |

> **Important:** IPv4 broadcast behavior is relevant to local network communication. Routers do not normally forward subnet-directed broadcasts between networks.

---

## 11. What Are the Different IPv4 Address Classes?

Historically, IPv4 used a class-based addressing system divided into five classes:

| Class | First Octet Range | Default Mask    | Original Purpose      |
| :---: | :---------------: | :-------------- | :-------------------- |
| **A** |       1–126       | `255.0.0.0`     | Large networks        |
| **B** |      128–191      | `255.255.0.0`   | Medium-sized networks |
| **C** |      192–223      | `255.255.255.0` | Smaller networks      |
| **D** |      224–239      | Not applicable  | Multicast             |
| **E** |      240–255      | Not applicable  | Reserved/experimental |

Important historical exceptions:

- `0.0.0.0/8` has special meaning.
- `127.0.0.0/8` is reserved for loopback.

### Why was class-based addressing replaced?

Classful addressing used fixed network sizes, which often resulted in inefficient address allocation. CIDR introduced flexible prefix lengths, allowing more efficient address allocation and routing.

> **Important:** Class A, B, and C are historical concepts. Modern networks use CIDR rather than relying on the old class boundaries to determine subnet sizes.

---

## 12. What Are Private and Public IPv4 Addresses?

IPv4 addresses are commonly categorized as private or public based on their intended use.

### Private IPv4 addresses

Private addresses are used inside private networks and are not globally routable on the public Internet. They can be reused in different private networks.

| Private Range                   | CIDR             |
| :------------------------------ | :--------------- |
| `10.0.0.0 – 10.255.255.255`     | `10.0.0.0/8`     |
| `172.16.0.0 – 172.31.255.255`   | `172.16.0.0/12`  |
| `192.168.0.0 – 192.168.255.255` | `192.168.0.0/16` |

### Public IPv4 addresses

Public IPv4 addresses are globally routable (subject to routing policies and special-purpose reservations) and allow devices and services to communicate across the public Internet.

```text
Client Device
      |
Private IP
      |
Home Router
      |
NAT/PAT
      |
Public IP
      |
Internet
```

**NAT/PAT** allows multiple devices using private IPv4 addresses to share an external IPv4 address when accessing Internet services, helping conserve public IPv4 address space.

> **Important:** Not every address outside RFC 1918 ranges is necessarily a public address. IPv4 also includes other special-purpose ranges.

---

## 13. What Are Special-Purpose IPv4 Addresses?

Some IPv4 addresses and ranges have special meanings important for configuring networks and troubleshooting applications:

| Address / Range   | Purpose                                                             |
| :---------------- | :------------------------------------------------------------------ |
| `0.0.0.0`         | Unspecified address; also used in contexts such as a default route. |
| `127.0.0.0/8`     | Loopback address range.                                             |
| `127.0.0.1`       | Common IPv4 loopback address.                                       |
| `169.254.0.0/16`  | IPv4 link-local address range.                                      |
| `255.255.255.255` | Limited broadcast address.                                          |
| `224.0.0.0/4`     | IPv4 multicast range.                                               |
| `100.64.0.0/10`   | Shared address space commonly used for CGNAT.                       |

- **What is `localhost`?** `127.0.0.1` is the IPv4 loopback address allowing a computer to communicate with itself through its local networking stack (e.g., `http://127.0.0.1:3000`). The hostname `localhost` commonly resolves to both IPv4 and IPv6 loopback addresses.
- **What is `0.0.0.0`?** In server configuration, binding to `0.0.0.0` means listening on all available local IPv4 interfaces (e.g., `server.listen(3000, '0.0.0.0')`). It is not the address a remote client should normally enter in its browser.
- **What is `169.254.x.x`?** An address in `169.254.0.0/16` is a link-local IPv4 address that a device may automatically assign when it cannot obtain an address through DHCP. It is generally usable only on the local link and is not routed across the Internet.

> **Backend development connection:** Understanding these addresses is essential when configuring Node.js servers, Docker containers, local development environments, and cloud deployments.

---

## 14. How Does a Device Determine Whether Another Device Is on the Same Network?

A device uses its own IPv4 address and subnet mask to determine whether a destination belongs to the same IP subnet.

If **Laptop A** (`192.168.1.10`, mask `255.255.255.0`) communicates with **Laptop B** (`192.168.1.20`, mask `255.255.255.0`), both belong to `192.168.1.0/24` (the same IP subnet), so Laptop A can send traffic directly toward Laptop B over the local network.

### What if the destination is on another network?

If Laptop A (`192.168.1.10/24`) sends traffic to `192.168.2.20` (in `192.168.2.0/24`), the destination is outside its subnet, so Laptop A sends the packet to its default gateway (`192.168.1.1`).

```text
Laptop A
192.168.1.10
      |
      v
Default Gateway
192.168.1.1
      |
      v
Router
      |
      v
Destination Network
192.168.2.0/24
      |
      v
Laptop B
192.168.2.20
```

### What happens with MAC addresses?

- **Local IPv4 communication:** The sender determines the destination is on the local subnet, uses **ARP** to resolve the destination IPv4 address to a MAC address, and sends an Ethernet/Wi-Fi frame directly toward that destination.
- **Remote communication:** The sender determines the destination is outside the local subnet, uses **ARP** to resolve the default gateway's local IPv4 address to a MAC address if necessary, sends a frame to the gateway, and the router forwards the IP packet toward the destination network.

> **Important distinction:** When a router forwards an IPv4 packet, the source and destination IP addresses generally remain the same end-to-end (except when mechanisms such as NAT modify them), while the link-layer frame addresses change at each routed hop.

### Practical example: How does Windows determine the destination network?

With IP `192.168.1.10`, mask `255.255.255.0`, and gateway `192.168.1.1`:

- `192.168.1.20` is in `192.168.1.0/24` → treated as local.
- `192.168.2.20` is in another subnet → forwarded to the default gateway.

This decision is based on the routing table and subnet information, not simply on comparing the first three octets.

---

## 15. How Can We Inspect and Understand IPv4 Configuration on Windows?

Perform these experiments using Windows PowerShell or Command Prompt.

### Experiment 1: Find your IPv4 address

```bash
ipconfig
```

| Field               | Meaning                                                     |
| :------------------ | :---------------------------------------------------------- |
| **IPv4 Address**    | Address assigned to your network interface.                 |
| **Subnet Mask**     | Identifies the network prefix.                              |
| **Default Gateway** | Router used to reach destinations outside the local subnet. |

### Experiment 2: View detailed network configuration

```bash
ipconfig /all
```

Shows network adapter description, physical (MAC) address, DHCP status, DHCP server, DNS servers, IPv4 address, subnet mask, default gateway, and lease information.

### Experiment 3: View your routing table

```bash
route print -4
```

Displays the IPv4 routing table. Look for the default route (`0.0.0.0` destination, `0.0.0.0` netmask, gateway e.g. `192.168.1.1`), used when no more specific route matches.

### Experiment 4: Check your ARP table

```bash
arp -a
```

Displays IPv4-to-MAC address mappings currently in the ARP cache.

### Experiment 5: Test local and external connectivity

```bash
ping 192.168.1.1
ping 1.1.1.1
nslookup google.com
```

Replace `192.168.1.1` with your actual default gateway. These commands help distinguish local network problems, external connectivity problems, and DNS resolution problems (note that some networks block ICMP, so a failed ping alone does not prove a destination is unreachable).

---

## 16. How Does IPv4 Addressing Relate to Node.js Backend Development?

### 16.1 Running a Node.js server on `localhost`

```javascript
import { createServer } from "node:http";

const server = createServer((req, res) => {
  res.writeHead(200, {
    "Content-Type": "text/plain",
  });

  res.end("Hello from Node.js!");
});

server.listen(3000, "127.0.0.1", () => {
  console.log(
    "Server running at [http://127.0.0.1:3000](http://127.0.0.1:3000)",
  );
});
```

`127.0.0.1` is the IPv4 loopback address (`http://localhost:3000` on the same machine). Other devices generally cannot access a service bound only to `127.0.0.1`.

### 16.2 Listening on all IPv4 interfaces

```javascript
server.listen(3000, "0.0.0.0", () => {
  console.log("Server listening on port 3000");
});
```

Binding to `0.0.0.0` listens on all available local IPv4 interfaces (e.g., `http://192.168.1.10:3000` from another device on the same network, subject to firewall and routing rules).

> **Security consideration:** Listening on all interfaces can expose the development server to other devices on connected networks. Use it only when required and configure appropriate firewall restrictions.

### 16.3 Understanding server IP and port

In `192.168.1.10:3000`, `192.168.1.10` identifies the destination IP interface and `3000` identifies the destination port (application/service endpoint). This matters when configuring Express.js apps, reverse proxies, firewalls, and cloud deployments.

### 16.4 IPv4 in cloud networking

Cloud platforms commonly use CIDR blocks to organize virtual networks:

```text
VPC Network: 10.0.0.0/16

Public Subnet:  10.0.1.0/24
Private Subnet: 10.0.2.0/24
```

Understanding IPv4 addressing and subnetting helps configure cloud VPCs and subnets, security groups/firewalls, private application servers, database network access, inter-subnet routing, and container/Kubernetes networks.

---

## 17. Knowledge Check

Try answering these questions before moving to the next lesson:

1. What is an IP address, and why is it required for network communication?
2. What is IPv4, and how many bits does an IPv4 address contain?
3. What is an octet, and why does its value range from 0 to 255?
4. How do you convert an IPv4 octet from decimal to binary?
5. What are the network and host portions of an IPv4 address?
6. What is a subnet mask, and how does it identify the network portion?
7. What is CIDR notation, and what does `/24` represent?
8. What are network addresses and broadcast addresses?
9. What were IPv4 address classes, and why was class-based addressing replaced by CIDR?
10. What is the difference between public and private IPv4 addresses?
11. What are the purposes of `127.0.0.1`, `0.0.0.0`, and `169.254.0.0/16`?
12. How does a device determine whether a destination belongs to its local subnet?
13. What is the difference between an IP address and a MAC address?
14. How can you inspect your IPv4 address, subnet mask, gateway, and routing table on Windows?
15. What is the difference between binding a Node.js server to `127.0.0.1` and `0.0.0.0`?

---

## 18. Key Takeaways

1. IPv4 is a logical addressing protocol that uses 32-bit addresses.
2. An IPv4 address consists of four 8-bit octets.
3. Each octet has a decimal range of 0–255.
4. The network prefix identifies the subnet, while the remaining bits identify the host portion.
5. A subnet mask determines the network prefix.
6. CIDR represents network prefixes using notation such as `/24` and `/16`.
7. Network and broadcast addresses have special meanings in conventional IPv4 subnets.
8. IPv4 address classes are historical; modern networks use CIDR.
9. Private IPv4 addresses are used within private networks, while public IPv4 addresses are globally routable.
10. NAT/PAT allows multiple private IPv4 devices to share an external IPv4 address.
11. Devices use subnet information and routing tables to determine where packets should be forwarded.
12. Understanding IPv4 is essential for configuring Node.js servers, firewalls, cloud networks, and backend infrastructure.
