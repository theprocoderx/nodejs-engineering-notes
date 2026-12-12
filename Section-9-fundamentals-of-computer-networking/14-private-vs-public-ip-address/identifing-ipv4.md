# Identifying Private vs. Public IPv4 Addresses by Octets

How can you identify whether an IPv4 address is private or public just by looking at its four octets? Which octets remain fixed, which can change, and what exact ranges make an IP address private?

The key is to understand that private IPv4 addresses are identified by specific reserved ranges, not simply by whether an address starts with a particular number.

---

## 1. Understanding the Four Octets of an IPv4 Address

An IPv4 address contains **32 bits**, divided into four groups of 8 bits. Each group is called an **octet**.

For example: `192.168.31.64`

| Octet         | Decimal | Binary (8 bits) | Decimal Range |
| :------------ | :-----: | :-------------: | :-----------: |
| **1st octet** |  `192`  |   `11000000`    |    `0–255`    |
| **2nd octet** |  `168`  |   `10101000`    |    `0–255`    |
| **3rd octet** |  `31`   |   `00011111`    |    `0–255`    |
| **4th octet** |  `64`   |   `01000000`    |    `0–255`    |

Total size:

`4 octets × 8 bits = 32 bits`

Each octet can have a decimal value from `0` to `255`.

The important question is: **Which combinations of these octets are reserved for private networks?**

---

## 2. The Three Private IPv4 Address Ranges

According to **RFC 1918**, there are exactly three private IPv4 address blocks.

These addresses are intended for use within private networks and are not globally routable on the public internet.

### Range 1: `10.0.0.0/8`

**Quick identification pattern:** `10.x.x.x`

| Octet         | Rule        |
| :------------ | :---------- |
| **1st octet** | Always `10` |
| **2nd octet** | `0–255`     |
| **3rd octet** | `0–255`     |
| **4th octet** | `0–255`     |

- **CIDR:** `10.0.0.0/8`
- **Address range:** `10.0.0.0 – 10.255.255.255`
- **Subnet mask:** `255.0.0.0`

**Examples:**

- `10.0.0.1`
- `10.10.1.20`
- `10.100.50.25`
- `10.255.255.254`

**Understanding:** Only the first octet is fixed at `10`. The remaining three octets can vary from `0` to `255`.

### Range 2: `172.16.0.0/12`

**Quick identification pattern:** `172.16.x.x` through `172.31.x.x`

| Octet         | Rule         |
| :------------ | :----------- |
| **1st octet** | Always `172` |
| **2nd octet** | Only `16–31` |
| **3rd octet** | `0–255`      |
| **4th octet** | `0–255`      |

- **CIDR:** `172.16.0.0/12`
- **Address range:** `172.16.0.0 – 172.31.255.255`
- **Subnet mask:** `255.240.0.0`

**Examples:**

- `172.16.0.1`
- `172.18.10.20`
- `172.25.5.100`
- `172.31.255.254`

**Understanding:**

- The first octet is fixed at `172`.
- The second octet is restricted to `16–31`.
- The third and fourth octets can vary from `0` to `255`.

**Important:** Not every IP address beginning with `172` is private.

For example:

| IP Address    | Classification       |
| :------------ | :------------------- |
| `172.15.10.5` | Not RFC 1918 private |
| `172.20.10.5` | Private              |
| `172.32.10.5` | Not RFC 1918 private |

### Range 3: `192.168.0.0/16`

**Quick identification pattern:** `192.168.x.x`

| Octet         | Rule         |
| :------------ | :----------- |
| **1st octet** | Always `192` |
| **2nd octet** | Always `168` |
| **3rd octet** | `0–255`      |
| **4th octet** | `0–255`      |

- **CIDR:** `192.168.0.0/16`
- **Address range:** `192.168.0.0 – 192.168.255.255`
- **Subnet mask:** `255.255.0.0`

**Examples:**

- `192.168.0.1`
- `192.168.1.10`
- `192.168.10.20`
- `192.168.100.50`

**Understanding:** The first two octets are fixed at `192.168`. The last two octets can vary from `0` to `255`.

---

## 3. Comparing the Fixed and Variable Octets

The three private IPv4 ranges have different octet patterns.

| Private Range    |  1st Octet  |  2nd Octet  | 3rd Octet | 4th Octet | CIDR  |
| :--------------- | :---------: | :---------: | :-------: | :-------: | :---: |
| `10.0.0.0/8`     | `10` fixed  |   `0–255`   |  `0–255`  |  `0–255`  | `/8`  |
| `172.16.0.0/12`  | `172` fixed |   `16–31`   |  `0–255`  |  `0–255`  | `/12` |
| `192.168.0.0/16` | `192` fixed | `168` fixed |  `0–255`  |  `0–255`  | `/16` |

### Quick Identification Rules

1. If the first octet is `10`, the address belongs to the `10.0.0.0/8` private range.
2. If the first octet is `172`, check the second octet. It must be between `16` and `31`, inclusive.
3. If the first two octets are `192.168`, the address belongs to the `192.168.0.0/16` private range.
4. If none of these conditions match, the address is not RFC 1918 private. However, it is not necessarily a public, globally routable address because other special-purpose IPv4 ranges exist.

---

## 4. Why Does the `172` Private Range Start at 16 and End at 31?

This is the most confusing private range, so let's understand it through binary representation.

The private address block is:

`172.16.0.0/12`

The `/12` is **CIDR notation**, which means the first 12 bits of the IP address represent the fixed network prefix.

Let's break it down:

- The first octet contributes 8 fixed bits.
- The first 4 bits of the second octet are also fixed.
- The remaining 4 bits of the second octet can change.
- All 8 bits in the third and fourth octets can change.

### Binary Breakdown

```text
172.16.0.0/12

Octet 1          Octet 2          Octet 3          Octet 4

10101100         0001xxxx         xxxxxxxx         xxxxxxxx
|-- 8 fixed --|  |4 fixed|4 variable|  |-- 8 variable --|  |-- 8 variable --|

Total fixed bits:    8 + 4 = 12
Total variable bits: 4 + 8 + 8 = 20
```

The first octet is always `172`:

```text
172 = 10101100
```

The first four bits of the second octet are fixed as `0001`.

The remaining four bits (`xxxx`) can change.

These four variable bits can represent values from:

```text
0000 = 0
1111 = 15
```

Therefore, the second octet ranges from:

```text
00010000 = 16
        to
00011111 = 31
```

That is why the second octet is restricted to **16–31**, rather than `0–255`.

The complete private address range is:

`172.16.0.0 – 172.31.255.255`

---

## 5. Understanding CIDR and Fixed Octets

CIDR specifies how many leading bits belong to the network prefix.

It does not always mean that a whole number of octets is fixed.

| CIDR  | Fixed Bits | Meaning                                                |
| :---- | :--------: | :----------------------------------------------------- |
| `/8`  |   8 bits   | First octet is fixed                                   |
| `/12` |  12 bits   | First octet and first 4 bits of second octet are fixed |
| `/16` |  16 bits   | First two octets are fixed                             |

### Remember This Rule

- `/8` = 1 complete octet fixed.
- `/12` = 1 complete octet + 4 bits of the second octet fixed.
- `/16` = 2 complete octets fixed.

**Important:** CIDR tells us how many leading bits are fixed, not necessarily how many complete octets are fixed.

---

## 6. Private, Public, and Other Special-Purpose IPv4 Addresses

It is important to understand the difference between private addresses, public addresses, and other reserved addresses.

### A. Private IPv4 Addresses

These are the three address blocks defined by RFC 1918:

| Private Range                   | CIDR  |
| :------------------------------ | :---: |
| `10.0.0.0 – 10.255.255.255`     | `/8`  |
| `172.16.0.0 – 172.31.255.255`   | `/12` |
| `192.168.0.0 – 192.168.255.255` | `/16` |

They are used inside private networks, such as home, office, and organizational networks.

### B. Link-Local IPv4 Addresses

**Reserved range:** `169.254.0.0/16`

**Quick identification pattern:** `169.254.x.x`

| Octet         | Rule         |
| :------------ | :----------- |
| **1st octet** | Always `169` |
| **2nd octet** | Always `254` |
| **3rd octet** | `0–255`      |
| **4th octet** | `0–255`      |

**Example:** `169.254.10.5`

A Link-Local address is automatically assigned to a device when it cannot obtain an IPv4 address through DHCP, in common IPv4 autoconfiguration scenarios.

Important points:

- It is intended for communication on the same local link.
- It is not routable through routers.
- It does not provide normal internet connectivity.

**Remember:** Link-Local means communication within the same local network link, not communication with the same device.

### C. Loopback IPv4 Addresses

**Reserved range:** `127.0.0.0/8`

**Quick identification pattern:** `127.x.x.x`

| Octet         | Rule         |
| :------------ | :----------- |
| **1st octet** | Always `127` |
| **2nd octet** | `0–255`      |
| **3rd octet** | `0–255`      |
| **4th octet** | `0–255`      |

**Common example:** `127.0.0.1`

A Loopback address is used when a device communicates with itself.

Important points:

- The first octet is always `127`.
- All addresses within `127.0.0.0/8` are reserved for loopback.
- `127.0.0.1` is commonly known as `localhost`.
- It does not require a physical network connection.
- It is commonly used for local development and testing.

**Remember:** Loopback means communication with the same device.

### D. Comparing Private, Link-Local, and Loopback

| Address Type | Reserved Range   | Fixed Octets             | Purpose                              |
| :----------- | :--------------- | :----------------------- | :----------------------------------- |
| Private      | `10.0.0.0/8`     | 1st: `10`                | Private network communication        |
| Private      | `172.16.0.0/12`  | 1st: `172`; 2nd: `16–31` | Private network communication        |
| Private      | `192.168.0.0/16` | 1st: `192`; 2nd: `168`   | Private network communication        |
| Link-Local   | `169.254.0.0/16` | 1st: `169`; 2nd: `254`   | Communication on the same local link |
| Loopback     | `127.0.0.0/8`    | 1st: `127`               | Communication within the same device |

**Important distinction:** Link-Local and Loopback are special-purpose IPv4 ranges. They are not part of the three RFC 1918 private IPv4 ranges.

Also, an address outside the RFC 1918 ranges is not automatically a usable public internet address. Other special-purpose ranges also exist, including multicast and other reserved blocks.

---

## 7. Practical Examples: Identify the Address Type

Let's identify different IPv4 addresses by examining their octets.

| IPv4 Address     | Classification       | Reason                         |
| :--------------- | :------------------- | :----------------------------- |
| `10.20.30.40`    | Private              | First octet is `10`            |
| `172.16.5.10`    | Private              | Second octet is within `16–31` |
| `172.31.255.254` | Private              | Second octet is `31`           |
| `172.15.5.10`    | Not RFC 1918 private | Second octet is below `16`     |
| `172.32.5.10`    | Not RFC 1918 private | Second octet is above `31`     |
| `192.168.1.100`  | Private              | First two octets are `192.168` |
| `169.254.10.5`   | Link-Local           | Belongs to `169.254.0.0/16`    |
| `127.0.0.1`      | Loopback             | Belongs to `127.0.0.0/8`       |

---

## 8. Key Takeaways

- IPv4 addresses contain four octets, each ranging from `0` to `255`.
- RFC 1918 defines exactly three private IPv4 address blocks.
- `10.0.0.0/8`: Only the first octet is fixed at `10`.
- `172.16.0.0/12`: The first octet is fixed at `172`, while the second octet is restricted to `16–31`.
- `192.168.0.0/16`: The first two octets are fixed at `192.168`.
- CIDR tells us how many leading bits are fixed, not necessarily how many complete octets.
- Link-Local (`169.254.0.0/16`) and Loopback (`127.0.0.0/8`) are special-purpose ranges, not RFC 1918 private ranges.
- An address that is not RFC 1918 private is not necessarily globally routable or public.

**The most reliable method:** Check the complete IPv4 address against its reserved CIDR ranges. Use the octet patterns as a quick identification shortcut.
