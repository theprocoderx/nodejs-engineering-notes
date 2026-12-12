## 15. Knowledge Check

Try answering these questions without looking at the explanations above.

### 1. What is a private IP address?

**Answer:**

A private IP address is an IPv4 address reserved for communication within private networks, such as home, office, and organizational networks.

Private IP addresses are not directly routable across the public Internet.

The three private IPv4 ranges defined by RFC 1918 are:

- `10.0.0.0/8`
- `172.16.0.0/12`
- `192.168.0.0/16`

### 2. What is a public IP address?

**Answer:**

A public IP address is an IP address that is globally unique and can be routed across the public Internet, subject to Internet routing and allocation policies.

It allows devices and networks to communicate with other networks over the Internet.

Unlike private IP addresses, public IP addresses are not restricted to internal private-network communication.

**Example:** `8.8.8.8` (Google Public DNS).

### 3. What are the three private IPv4 address ranges defined by RFC 1918?

**Answer:**

RFC 1918 defines exactly three private IPv4 address blocks:

| Private Range    | CIDR  | Address Range                   |
| :--------------- | :---: | :------------------------------ |
| `10.0.0.0/8`     | `/8`  | `10.0.0.0 – 10.255.255.255`     |
| `172.16.0.0/12`  | `/12` | `172.16.0.0 – 172.31.255.255`   |
| `192.168.0.0/16` | `/16` | `192.168.0.0 – 192.168.255.255` |

These ranges are reserved for private network communication and are not globally routable on the public Internet.

### 4. Is `172.20.10.5` a private or public IP address? Why?

**Answer:**

`172.20.10.5` is a **private IPv4 address**.

According to RFC 1918, the private `172` range extends from:

`172.16.0.0 – 172.31.255.255`

The second octet must be between `16` and `31`.

In `172.20.10.5`, the second octet is `20`, which falls within this range.

Therefore, it is a private IP address.

### 5. Is `172.32.10.5` part of the RFC 1918 private address ranges?

**Answer:**

No. `172.32.10.5` is not part of the RFC 1918 private address ranges.

The private `172` range ends at:

`172.31.255.255`

Since the second octet of `172.32.10.5` is `32`, it falls outside the private range.

Therefore, it is not an RFC 1918 private address.

**Important:** Being outside the RFC 1918 ranges does not automatically mean an address is globally routable or publicly usable.

### 6. Can two different private networks use the same IP address?

**Answer:**

Yes. Two different private networks can use the same private IP address because private IP addresses do not need to be globally unique.

For example:

- Home Network A: `192.168.1.10`
- Office Network B: `192.168.1.10`

Both networks can use the same IP address without causing a conflict because they are separate networks.

However, if these networks are connected directly or through a VPN, overlapping IP address ranges can create routing conflicts.

### 7. Why can't private IPv4 addresses be routed across the public Internet?

**Answer:**

Private IPv4 addresses are not globally unique and are reserved for internal network communication.

Internet routers do not forward packets with RFC 1918 private source or destination addresses across the public Internet as globally routable traffic.

For communication with the Internet, private addresses are commonly translated into public addresses using NAT (Network Address Translation).

### 8. What is NAT, and why is it used?

**Answer:**

NAT (Network Address Translation) is a networking technique that translates IP addresses between private and public networks.

It is commonly implemented on routers and firewalls.

**Why is NAT used?**

- It allows devices with private IP addresses to communicate with the public Internet.
- It reduces the need for individual public IPv4 addresses.
- It can hide internal network addressing from external networks.

**Example:**

Suppose your home network has the following configuration:

- Laptop: `192.168.1.10`
- Phone: `192.168.1.11`
- Router's public IP: `203.0.113.10` (documentation example)

When these devices access the Internet, the router translates their private source addresses into its public IP address.

This allows both devices to communicate with Internet servers using the router's public address.

### 9. What is PAT, and how is it different from basic NAT?

**Answer:**

PAT (Port Address Translation) is a type of NAT that uses port numbers to distinguish connections from multiple devices sharing one public IP address.

It is also commonly called **NAT Overload**.

**Difference:**

| NAT                                            | PAT                                                               |
| :--------------------------------------------- | :---------------------------------------------------------------- |
| Translates IP addresses.                       | Translates IP addresses and port numbers.                         |
| Can use one-to-one address mapping.            | Allows multiple private devices to share one public IPv4 address. |
| Does not necessarily require port translation. | Uses port numbers to distinguish connections.                     |

**Example:**

Two devices access the Internet:

| Device | Private IP     | Private Source Port |
| :----- | :------------- | :------------------ |
| Laptop | `192.168.1.10` | `50000`             |
| Phone  | `192.168.1.11` | `50001`             |

The router can translate both connections to the same public IP while assigning different external source ports.

| Device | Translated Public IP | Translated Source Port |
| :----- | :------------------- | :--------------------- |
| Laptop | `203.0.113.10`       | `60001`                |
| Phone  | `203.0.113.10`       | `60002`                |

The router maintains translation state so that incoming response packets are delivered to the correct internal device.

### 10. How can multiple devices share one public IPv4 address?

**Answer:**

Multiple devices can share one public IPv4 address using **PAT (Port Address Translation)**.

A home router maintains a NAT translation table that tracks each connection using information such as IP addresses and port numbers.

For example:

- Laptop: `192.168.1.10`
- Phone: `192.168.1.11`
- Tablet: `192.168.1.12`

All three devices can access the Internet through the same public IPv4 address.

The router uses different translated source ports to distinguish their connections and correctly deliver incoming responses.

### 11. What is CGNAT, and why do ISPs use it?

**Answer:**

CGNAT (Carrier-Grade Network Address Translation) is a technique used by Internet Service Providers (ISPs) to allow multiple customers to share a smaller pool of public IPv4 addresses.

It performs address translation at the ISP's network level rather than only at the customer's home router.

**Why do ISPs use CGNAT?**

- Public IPv4 addresses are limited.
- It allows multiple customers to share public IPv4 addresses.
- It reduces the number of public IPv4 addresses an ISP needs.

**Example:**

A customer's home router may have a WAN address from the shared CGNAT range:

`100.64.10.5`

The ISP translates this address to a public IPv4 address shared by multiple customers.

### 12. What is the `100.64.0.0/10` address range used for?

**Answer:**

The `100.64.0.0/10` range is reserved as **Shared Address Space** under RFC 6598.

It is primarily used by ISPs for Carrier-Grade NAT (CGNAT).

Its complete address range is:

`100.64.0.0 – 100.127.255.255`

This range is not part of the RFC 1918 private IPv4 address ranges.

It is also not globally routable public IPv4 address space.

**Important distinction:**

- RFC 1918 private addresses: `10.x.x.x`, `172.16–31.x.x`, `192.168.x.x`
- CGNAT shared address space: `100.64.0.0/10`

### 13. Why might port forwarding fail when an ISP uses CGNAT?

**Answer:**

Port forwarding may fail under CGNAT because the customer's router does not have direct control over the public IP address and incoming traffic mapping at the ISP's network level.

Under normal conditions, port forwarding configures the home router to forward incoming connections to an internal device.

However, with CGNAT, another NAT layer exists at the ISP.

The connection path looks like this:

`Internet → ISP's CGNAT → Home Router → Internal Device`

Configuring port forwarding only on the home router does not configure the ISP's CGNAT.

Therefore, unsolicited incoming connections may not reach the customer's network.

**Possible solutions:**

- Request a public IPv4 address from the ISP.
- Ask the ISP whether it offers a public static or dynamic IPv4 address.
- Use an appropriate VPN or tunneling service that supports inbound connectivity.

### 14. Does having a public IP address guarantee that your server is accessible from the Internet?

**Answer:**

No. Having a public IP address does not automatically guarantee that a server is accessible from the Internet.

Several additional conditions must be satisfied:

- The server must be running.
- The required network service must be listening on the correct port.
- The router must have appropriate port forwarding configured, if NAT is present.
- Firewalls must allow incoming connections.
- The ISP must not block the required traffic.
- The public IP address must be reachable through Internet routing.

Therefore, a public IP address is only one requirement for making a server accessible from the Internet.

### 15. What is the difference between private/public addressing and static/dynamic addressing?

**Answer:**

Private/public addressing and static/dynamic addressing describe two different aspects of IP addressing.

**Private vs. Public** describes the scope and routability of an IP address.

**Static vs. Dynamic** describes how an IP address is assigned and whether it is intended to remain unchanged.

| Private/Public                                                                 | Static/Dynamic                                                             |
| :----------------------------------------------------------------------------- | :------------------------------------------------------------------------- |
| Describes the address's network scope.                                         | Describes the address assignment method.                                   |
| Private addresses are used within private networks.                            | Static addresses are manually configured or reserved to remain consistent. |
| Public addresses are globally routable when properly allocated and configured. | Dynamic addresses are assigned automatically and may change over time.     |

Examples:

- A laptop can have a dynamic private IP address assigned by DHCP.
- A server can have a static private IP address.
- A home router can have a dynamic public IP address assigned by its ISP.
- A web server can have a static public IP address.

**Important:** Private/public and static/dynamic are independent concepts. An IP address can be private and static, private and dynamic, public and static, or public and dynamic.

### 16. What is the difference between IPv4 and IPv6 addressing?

**Answer:**

IPv4 and IPv6 are two versions of the Internet Protocol used to identify devices and route packets across networks.

The main difference is their address size and address format.

| Feature          | IPv4                                  | IPv6                                            |
| :--------------- | :------------------------------------ | :---------------------------------------------- |
| Address size     | 32 bits                               | 128 bits                                        |
| Address format   | Decimal                               | Hexadecimal                                     |
| Number of groups | 4 octets                              | 8 groups (hextets)                              |
| Separator        | Dot (`.`)                             | Colon (`:`)                                     |
| Example          | `192.168.1.10`                        | `2001:db8::1`                                   |
| Address space    | Approximately 4.3 billion addresses   | Approximately 3.4 × 10³⁸ addresses              |
| NAT requirement  | Commonly used due to address scarcity | Generally not required for address conservation |

**IPv4 example:**

`192.168.1.10`

It contains four octets, each representing 8 bits.

**IPv6 example:**

`2001:db8:85a3::8a2e:370:7334`

It contains 128 bits represented using hexadecimal notation.

IPv6 was developed primarily to address IPv4 address exhaustion and provides a significantly larger address space.

**Important:** IPv6 does not use the same RFC 1918 private IPv4 ranges. It has its own address categories, including Unique Local Addresses (`fc00::/7`) and Link-Local Addresses (`fe80::/10`).

---

## Key Takeaways

1. RFC 1918 defines exactly three private IPv4 address ranges.
2. Private IP addresses are not directly routable across the public Internet.
3. NAT translates IP addresses between networks.
4. PAT allows multiple devices to share one public IPv4 address using port translation.
5. CGNAT allows ISPs to share public IPv4 addresses among multiple customers.
6. `100.64.0.0/10` is Shared Address Space, not RFC 1918 private space.
7. Port forwarding may fail under CGNAT because the customer cannot independently configure the ISP's NAT.
8. A public IP address alone does not guarantee Internet accessibility.
9. Private/public and static/dynamic describe different aspects of IP addressing.
10. IPv6 provides a much larger address space than IPv4.
