# IPv4 Subnetting, Network Troubleshooting & CGNAT

A practical technical reference covering IPv4 subnet calculations, Bitwise AND operations, IP address conflicts, Windows network configuration analysis, and Carrier-Grade NAT (CGNAT).

## Table of Contents

1. [Network Address Calculation (Bitwise AND)](#1-network-address-calculation-bitwise-and)
2. [IP Address Conflicts and OS Management](#2-ip-address-conflicts-and-os-management)
3. [Analyzing Windows `ipconfig /all` Output](#3-analyzing-windows-ipconfig-all-output)
4. [CGNAT Shared Address Space (`100.64.0.0/10`)](#4-cgnat-shared-address-space-100640010)
5. [IPv4 Subnetting Quick Reference](#5-ipv4-subnetting-quick-reference)

---

## 1. Network Address Calculation (Bitwise AND)

To determine which network a device belongs to, the operating system performs a **Bitwise AND operation** between the IPv4 address and its subnet mask.

The resulting value is called the **Network Address** or **Network ID**.

### 1.1 Understanding the Bitwise AND Operation

Bitwise AND compares two bits at the same position and produces `1` only when both bits are `1`.

#### Bitwise AND Truth Table

| IP Bit | Mask Bit | AND Result | Explanation     |
| :----: | :------: | :--------: | :-------------- |
|   1    |    1     |   **1**    | Both bits are 1 |
|   1    |    0     |   **0**    | Mask bit is 0   |
|   0    |    1     |   **0**    | IP bit is 0     |
|   0    |    0     |   **0**    | Both bits are 0 |

**Practical Shortcut:**

- Where the subnet mask bit is `1`, preserve the corresponding IP bit.
- Where the subnet mask bit is `0`, the result is always `0`.

### 1.2 Example A: Standard /24 Subnet

**Given:**

- IP Address: `192.168.1.10`
- Subnet Mask: `255.255.255.0`
- CIDR: `/24`

Perform the AND operation on each octet:

| Octet | IP Decimal | IP Binary  | Mask Binary | AND Result | Decimal Result |
| :---- | :--------: | :--------- | :---------- | :--------- | :------------: |
| 1st   |    192     | `11000000` | `11111111`  | `11000000` |      192       |
| 2nd   |    168     | `10101000` | `11111111`  | `10101000` |      168       |
| 3rd   |     1      | `00000001` | `11111111`  | `00000001` |       1        |
| 4th   |     10     | `00001010` | `00000000`  | `00000000` |       0        |

**Calculated Network Address:**

`192.168.1.0`

#### Derived Subnet Boundaries

| Property          | Address         |
| :---------------- | :-------------- |
| Network Address   | `192.168.1.0`   |
| First Usable Host | `192.168.1.1`   |
| Last Usable Host  | `192.168.1.254` |
| Broadcast Address | `192.168.1.255` |
| Subnet Mask       | `255.255.255.0` |
| CIDR              | `/24`           |

#### Usable Host Calculation

A `/24` subnet has 8 host bits.

Formula:

\[
2^h - 2
\]

Where `h` is the number of host bits.

\[
2^8 - 2 = 256 - 2 = 254
\]

Therefore, a conventional `/24` subnet provides **254 usable host addresses**.

Two addresses are reserved:

- Network Address: All host bits are `0`.
- Broadcast Address: All host bits are `1`.

**Special cases:** `/31` point-to-point networks (RFC 3021) and `/32` host routes follow different rules.

### 1.3 Example B: Partial-Octet Subnet Mask (/25)

A subnet mask does not always divide neatly at an octet boundary.

Consider:

- IP Address: `192.168.1.200`
- Subnet Mask: `255.255.255.128`
- CIDR: `/25`

The fourth octet of the subnet mask is `128`, which in binary is:

`128 = 10000000`

The fourth octet of the IP address is `200`:

`200 = 11001000`

#### Bitwise AND Calculation

```text
IP Address (200):     1 1 0 0 1 0 0 0
Subnet Mask (128):    1 0 0 0 0 0 0 0
                      ---------------
AND Result:           1 0 0 0 0 0 0 0

Decimal Result:       128
```

**Calculated Network Address:**

`192.168.1.128`

#### Derived Subnet Boundaries

| Property          | Address           |
| :---------------- | :---------------- |
| Network Address   | `192.168.1.128`   |
| First Usable Host | `192.168.1.129`   |
| Last Usable Host  | `192.168.1.254`   |
| Broadcast Address | `192.168.1.255`   |
| Subnet Mask       | `255.255.255.128` |
| CIDR              | `/25`             |

A `/25` subnet contains 7 host bits:

\[
2^7 - 2 = 126
\]

Therefore, it provides **126 usable host addresses**.

---

## 2. IP Address Conflicts and OS Management

### 2.1 Network Address Match vs. IP Address Conflict

These are two different networking situations.

**Normal Behavior:**

Two devices calculating the same network address simply means they belong to the same IP subnet.

For example:

- Device A: `192.168.1.10/24`
- Device B: `192.168.1.20/24`

Both devices calculate the same Network Address:

`192.168.1.0`

This is normal. They can communicate directly within the same local network.

**IP Address Conflict:**

An IP conflict occurs when two devices on the same Layer 2 network are assigned the same IPv4 address.

For example:

- Device A: `192.168.1.10`
- Device B: `192.168.1.10`

Both devices are attempting to use the same host IP address.

This can cause connectivity problems because the network cannot reliably associate that IP address with the correct device.

### 2.2 How Does the Operating System Detect IP Conflicts?

Operating systems use address-detection mechanisms to identify duplicate IP addresses.

#### A. IPv4: ARP-Based Duplicate Address Detection

According to RFC 5227, IPv4 address conflict detection uses ARP Probes and ARP Announcements.

**ARP Probe:**

Before using an IPv4 address, a device can send an ARP Probe to check whether another device is already using that address.

The probe uses the candidate IP address as its target IP.

If another device responds, the operating system can detect a potential address conflict.

**ARP Announcement:**

After configuring an address, a device can send an ARP Announcement to inform other devices on the local network about its IP-to-MAC address mapping.

#### B. IPv6: Duplicate Address Detection (DAD)

IPv6 uses Neighbor Discovery Protocol (NDP) to perform Duplicate Address Detection.

Unlike IPv4, IPv6 does not use ARP.

It uses ICMPv6 Neighbor Solicitation and Neighbor Advertisement messages to check whether an address is already in use.

### 2.3 What Happens When Two Devices Use the Same IP?

Suppose two devices have the same IP address but different MAC addresses.

The network may receive competing ARP information associating the same IP address with different MAC addresses.

This can cause:

- Incorrect ARP cache entries.
- Intermittent connectivity.
- Packet delivery to the wrong device.
- Unstable network communication.

Switches learn MAC addresses through their MAC address tables, while neighboring devices maintain IP-to-MAC mappings in their ARP caches.

Repeated conflicting ARP information can cause communication problems.

### 2.4 How Does the Operating System Handle IP Conflicts?

**1. Logging and Alerts**

The operating system may record an IP address conflict in its system logs and notify the user.

**2. DHCP Handling**

If the device receives its IP address dynamically through DHCP and detects that the offered address is already in use, it may send a `DHCPDECLINE` message to the DHCP server.

The DHCP server can then avoid assigning that address and provide another lease.

**3. Static IP Handling**

If an IP address was manually configured, the operating system cannot safely choose another static address without considering the network configuration.

The administrator must correct the duplicate address or configure an appropriate DHCP reservation.

---

## 3. Analyzing Windows `ipconfig /all` Output

Windows provides the `ipconfig /all` command to display detailed network configuration information for all network adapters.

Run this command in Command Prompt or PowerShell:

```powershell
ipconfig /all
```

It displays information such as:

- Network adapter name.
- Physical MAC address.
- IPv4 and IPv6 addresses.
- Subnet mask.
- Default gateway.
- DHCP status.
- DHCP server.
- DNS servers.
- Lease information.

### 3.1 Active vs. Disconnected Network Adapters

A Windows computer can have multiple physical and virtual network adapters.

For example:

- Wi-Fi adapter.
- Ethernet adapter.
- Hyper-V virtual adapter.
- WSL virtual adapter.
- VPN adapter.

Not every adapter is necessarily connected to an active network.

When analyzing `ipconfig /all`, distinguish between active interfaces and adapters showing `Media disconnected`.

### 3.2 Example: Analyzing Two Active Interfaces

Consider the following example configuration:

| Interface       | Adapter Type           | IPv4 Address    | Subnet Mask             | Assignment             | Gateway        |
| :-------------- | :--------------------- | :-------------- | :---------------------- | :--------------------- | :------------- |
| WiFi 2          | Realtek 8821CU USB NIC | `192.168.31.64` | `255.255.255.0` (`/24`) | Dynamic (DHCP)         | `192.168.31.1` |
| vEthernet (WSL) | Hyper-V Virtual Switch | `172.22.48.1`   | `255.255.240.0` (`/20`) | Host virtual interface | None shown     |

These two interfaces operate with different IPv4 subnet configurations.

Let's calculate their network boundaries.

### 3.3 Subnet Verification: WiFi 2

**Configuration:**

- IP Address: `192.168.31.64`
- Subnet Mask: `255.255.255.0`
- CIDR: `/24`

Network Address:

`192.168.31.0`

Broadcast Address:

`192.168.31.255`

Usable Host Range:

`192.168.31.1 – 192.168.31.254`

The device belongs to the `192.168.31.0/24` subnet.

### 3.4 Subnet Verification: vEthernet (WSL)

**Configuration:**

- IP Address: `172.22.48.1`
- Subnet Mask: `255.255.240.0`
- CIDR: `/20`

The interesting part is the third octet of the subnet mask:

`240 = 11110000`

This means the first four bits of the third octet are fixed, while the remaining four bits are available for host addressing.

#### Calculating the Block Size

Formula:

\[
\text{Block Size} = 256 - \text{Mask Value}
\]

\[
256 - 240 = 16
\]

Therefore, the block size is `16`.

The third-octet network boundaries are:

`0, 16, 32, 48, 64, 80, ...`

Since the third octet of the IP address is `48`, the network begins at `48`.

#### Derived Subnet Boundaries

| Property          | Address         |
| :---------------- | :-------------- |
| Network Address   | `172.22.48.0`   |
| First Usable Host | `172.22.48.1`   |
| Last Usable Host  | `172.22.63.254` |
| Broadcast Address | `172.22.63.255` |
| Subnet Mask       | `255.255.240.0` |
| CIDR              | `/20`           |

#### Why Does the Broadcast Address End at 63?

The block size is `16`.

The current network starts at `48`.

Therefore:

\[
48 + 16 - 1 = 63
\]

The network covers third-octet values from `48` through `63`.

The broadcast address is:

`172.22.63.255`

#### Usable Host Calculation

A `/20` network has:

\[
32 - 20 = 12 \text{ host bits}
\]

Therefore:

\[
2^{12} - 2 = 4094
\]

The subnet provides \*\*4,094 usable
