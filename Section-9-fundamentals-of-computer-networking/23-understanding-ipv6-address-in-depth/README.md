# Lesson 23 — Understanding IPv6 Addresses in Depth

**IPv6** (Internet Protocol version 6) is the successor to IPv4, created primarily to solve IPv4 address exhaustion while supporting network autoconfiguration, modernized packet handling, and end-to-end addressing.

By the end of this lesson, you should understand:

- Why IPv6 was introduced.
- How a 128-bit IPv6 address is structured and written in hexadecimal.
- How to expand and shorten IPv6 addresses.
- Key IPv6 address types (Global Unicast, Link-Local, Unique Local, Loopback, Unspecified, Multicast, and Anycast).
- IPv6 prefixes, subnetting basics, address assignment (`SLAAC` and `DHCPv6`), and neighbor discovery (`NDP`).
- How to inspect IPv6 on Windows and bind IPv4/IPv6 listeners or resolve addresses in Node.js.

---

## 1. Why Was IPv6 Created?

IPv4 uses **32-bit** addresses (for example, `192.168.1.10`), providing $2^{32} = 4,294,967,296$ (~4.3 billion) addresses. Rapid growth across PCs, phones, servers, cloud instances, TVs, IoT devices, industrial gear, and connected vehicles exhausted that pool despite NAT and private IPv4 ranges.

IPv6 uses **128-bit** addresses, providing $2^{128} = 340,282,366,920,938,463,463,374,607,431,768,211,456$ ($\approx 3.4 \times 10^{38}$) addresses.

| Feature                   | IPv4           | IPv6                            |
| :------------------------ | :------------- | :------------------------------ |
| **Address size**          | 32 bits        | 128 bits                        |
| **Address notation**      | Decimal        | Hexadecimal                     |
| **Groups**                | 4 octets       | 8 groups                        |
| **Separator**             | Dot (`.`)      | Colon (`:`)                     |
| **Address space**         | $2^{32}$       | $2^{128}$                       |
| **Example**               | `192.168.1.10` | `2001:db8::1`                   |
| **Broadcast**             | Supported      | No broadcast; multicast is used |
| **Address configuration** | Manual, DHCP   | SLAAC, DHCPv6, manual           |

> **Important:** IPv6 removes the IPv4 address-scarcity pressure that drove widespread NAT, but it does not automatically eliminate NAT from every design or replace firewalls.

---

## 2. What Is an IPv6 Address & How Hexadecimal Works?

An IPv6 address is a **128-bit** logical interface address written in **hexadecimal** (base-16):

- **8 groups** of **16 bits** each ($8 \times 16 = 128\text{ bits}$).
- **4 hexadecimal digits** per group ($4\text{ bits per hex digit} \times 4 = 16\text{ bits}$).
- Colons (`:`) separate groups; they do not represent bits or numeric operations.

```text
Group:   1      2      3      4      5      6      7      8
Hex:    2001 : 0db8 : 0000 : 0000 : 0000 : 0000 : 0000 : 0001
Bits:   16b    16b    16b    16b    16b    16b    16b    16b   = 128 bits total
```

### Hexadecimal digits (`0`–`9`, `A`–`F`)

| Hex         | `0` | `1` | `2` | `3` | `4` | `5` | `6` | `7` | `8` | `9` | `A`  | `B`  | `C`  | `D`  | `E`  | `F`  |
| :---------- | :-: | :-: | :-: | :-: | :-: | :-: | :-: | :-: | :-: | :-: | :--: | :--: | :--: | :--: | :--: | :--: |
| **Decimal** | `0` | `1` | `2` | `3` | `4` | `5` | `6` | `7` | `8` | `9` | `10` | `11` | `12` | `13` | `14` | `15` |

Each hex digit maps to 4 bits—for example, binary `0010000000000001` groups into `0010` (`2`), `0000` (`0`), `0000` (`0`), `0001` (`1`) $\rightarrow$ `2001`.

---

## 3. IPv6 Address Shortening Rules

### Rule 1: Drop leading zeros inside each 16-bit group

Remove leading `0`s at the start of a group—never trailing or middle zeros (`0042` $\rightarrow$ `42`, `0001` $\rightarrow$ `1`, `1000` $\rightarrow$ `1000`).

```text
2001:0db8:0000:0042:0000:0000:0000:0001
  ──► 2001:db8:0:42:0:0:0:1
```

### Rule 2: Compress one consecutive run of all-zero groups with `::`

Replace a single consecutive run of `:0:0:...` groups with `::`. **Use `::` at most once** in an address, because using it twice (such as `2001::db8::1`) makes the number of omitted zero groups ambiguous.

| Full IPv6 Address                         | Shortened Form            |
| :---------------------------------------- | :------------------------ |
| `2001:0db8:0000:0000:0000:0000:0000:0001` | `2001:db8::1`             |
| `2001:0db8:0000:0000:0000:0000:0000:0002` | `2001:db8::2`             |
| `2001:0db8:0000:0000:0000:0000:0000:0000` | `2001:db8::`              |
| `0000:0000:0000:0000:0000:0000:0000:0001` | `::1`                     |
| `fe80:0000:0000:0000:1d04:0069:8060:a3b5` | `fe80::1d04:69:8060:a3b5` |

---

## 4. Important Types of IPv6 Addresses

| Address Type             | Prefix / Address                   | Purpose & Notes                                                                                                                                    |
| :----------------------- | :--------------------------------- | :------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Global Unicast (GUA)** | `2000::/3`                         | Globally routable Internet communication (e.g., `2001:4860:4860::8888`); firewalls still govern inbound access                                     |
| **Link-Local**           | `fe80::/10`                        | Local link only (e.g., `fe80::1d04:69:8060:a3b5`); not routed across links; used for NDP, RAs, and gateway discovery; may need a zone/interface ID |
| **Unique Local (ULA)**   | `fc00::/7` _(commonly `fd00::/8`)_ | Private/internal networks (e.g., `fd12:3456:789a::10`), similar in role to private IPv4                                                            |
| **Loopback**             | `::1/128` (`::1`)                  | Local host (equivalent to IPv4 `127.0.0.1`)                                                                                                        |
| **Unspecified**          | `::/128` (`::`)                    | No address specified / wildcard bind (equivalent in concept to IPv4 `0.0.0.0`)                                                                     |
| **Multicast**            | `ff00::/8`                         | Group communication (e.g., `ff02::1` all local-link nodes, `ff02::2` all local-link routers); replaces IPv4 broadcast                              |
| **Anycast**              | Uses unicast space                 | Assigned to multiple instances; routed to an appropriate (often nearest by policy) instance, used by DNS and CDNs                                  |

---

## 5. Prefixes, Subnetting, Address Assignment & NDP

### Prefixes and CIDR notation

In `2001:db8:1234:5678::1/64`, `/64` specifies a **64-bit network prefix** (`2001:db8:1234:5678::/64`) and **64 bits** for interface identifiers ($2^{64} = 18,446,744,073,709,551,616$ possible interface IDs in a `/64`).

| Prefix | Typical Allocation / Role   |
| :----: | :-------------------------- |
| `/32`  | ISP or large organization   |
| `/48`  | Organization or larger site |
| `/56`  | Customer site               |
| `/64`  | Standard LAN subnet size    |
| `/128` | Single IPv6 host address    |

### Address assignment: SLAAC vs. DHCPv6 vs. Manual

- **SLAAC (Stateless Address Autoconfiguration):** A host joins the link, forms a link-local address, runs Duplicate Address Detection (DAD), receives a Router Advertisement (RA) with the network prefix, and builds an address (optionally with privacy randomization).
- **DHCPv6 (stateful or stateless):** Supplies IPv6 addresses, DNS server info, and other options as indicated by router advertisements.
- **Manual:** Static address, prefix length, and gateway configured by hand.

### Neighbor Discovery Protocol (NDP) & NAT

Instead of IPv4's **ARP** (which uses broadcast), IPv6 uses **NDP over ICMPv6** (with multicast such as Neighbor Solicitation) for neighbor link-layer resolution, router/prefix discovery, DAD, and reachability checks.

Because IPv6 has a vast address space, end-to-end globally routable addressing is practical without traditional IPv4 NAT, though **firewalls** and ISP filters remain essential. In mixed environments, **dual-stack** (running IPv4 and IPv6 together, often using address selection / Happy Eyeballs), **tunneling**, or **translation** (such as NAT64) support coexistence.

---

## 6. IPv6 Addresses in URLs

Because IPv6 literals contain colons (`:`), enclose the IPv6 address in **square brackets** `[...]` before `:port`:

```text
[http://[2001:db8::10]:3000](http://[2001:db8::10]:3000)
[http://[::1]:3000](http://[::1]:3000)
```

Avoid unbracketed `http://2001:db8::10:3000`, which is ambiguous with port notation.

---

## 7. Practical: Inspect IPv6 on Windows

Run these commands in PowerShell:

```powershell
ipconfig /all
Get-NetIPAddress -AddressFamily IPv6
route print -6
ping -6 ::1
ping -6 google.com
nslookup -type=AAAA google.com
Get-NetIPConfiguration
```

Having a local IPv6 or link-local address does not guarantee global IPv6 Internet reachability if your ISP or network lacks global IPv6 routing.

---

## 8. IPv6 in Node.js Backend Development

### IPv4 loopback (`127.0.0.1`)

```javascript
import { createServer } from "node:http";

const server = createServer((req, res) => {
  res.end("Hello from IPv4!");
});

server.listen(3000, "127.0.0.1", () => {
  console.log(
    "Server running at [http://127.0.0.1:3000](http://127.0.0.1:3000)",
  );
});
```

### IPv6 loopback (`::1`)

```javascript
import { createServer } from "node:http";

const server = createServer((req, res) => {
  res.end("Hello from IPv6!");
});

server.listen(3000, "::1", () => {
  console.log("Server running at [http://[::1]:3000](http://[::1]:3000)");
});
```

### All IPv6 interfaces (`::`) with `ipv6Only: true`

```javascript
import { createServer } from "node:http";

const server = createServer((req, res) => {
  res.end("Hello from IPv6!");
});

server.listen(
  {
    host: "::",
    port: 3000,
    ipv6Only: true,
  },
  () => {
    console.log("Server listening on IPv6 port 3000");
  },
);
```

### Resolving IPv4 and IPv6 addresses with `node:dns/promises`

```javascript
import { lookup } from "node:dns/promises";

const hostname = "google.com";

const addresses = await lookup(hostname, {
  all: true,
});

console.log(addresses);
```

Each entry includes `address` and `family` (`4` for IPv4, `6` for IPv6).

---

## 9. Knowledge Check (IPv6 Quiz — 12 / 12)

1. **How many bits does an IPv6 address contain?** — `128 bits`
2. **How many hexadecimal groups are present in a fully expanded IPv6 address?** — `8 groups`
3. **What does `::` represent in an IPv6 address?** — **One consecutive sequence of zero groups** (usable at most once)
4. **What is the IPv6 loopback address?** — `::1`
5. **Which IPv6 range is used for link-local addresses?** — `fe80::/10`
6. **Which IPv6 range is used for multicast?** — `ff00::/8`
7. **What does `/64` mean in an IPv6 address?** — **The network prefix is 64 bits long**
8. **Which protocol replaces ARP for IPv6 neighbor discovery?** — **NDP** (Neighbor Discovery Protocol via ICMPv6)
9. **Which IPv6 address type is intended for private internal networks?** — **Unique Local Address** (`fc00::/7`)
10. **How should an IPv6 literal be written in a URL when specifying a port?** — `http://[2001:db8::1]:3000`
11. **Does IPv6 eliminate the need for firewalls?** — **No**
12. **What is dual-stack networking?** — **Running IPv4 and IPv6 together**

---

## 10. Key Takeaways

1. IPv6 uses 128-bit addresses written in eight 16-bit hexadecimal groups.
2. Leading zeros per group can be dropped, and `::` can compress one consecutive run of zero groups.
3. IPv6 addresses IPv4 address exhaustion and removes broadcast in favor of multicast.
4. Key address blocks include Global Unicast (`2000::/3`), Link-Local (`fe80::/10`), Unique Local (`fc00::/7`), Loopback (`::1/128`), Unspecified (`::/128`), and Multicast (`ff00::/8`).
5. CIDR prefixes (commonly `/64` for LANs) separate the network prefix from interface identifiers.
6. SLAAC, DHCPv6, and NDP/ICMPv6 handle IPv6 autoconfiguration and neighbor/router discovery.
7. Dual-stack setups run IPv4 and IPv6 side by side while firewalls still control inbound access.
8. Node.js supports IPv4 and IPv6 socket binding (`127.0.0.1`, `::1`, `::`) and `node:dns` lookups returning `family` `4` or `6`.

```

```
