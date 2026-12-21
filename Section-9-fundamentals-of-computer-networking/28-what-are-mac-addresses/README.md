# Lesson 28 — What Are MAC Addresses?

## Learning Objectives

By the end of this lesson, you should understand:

- What a MAC address is and why network interfaces need one.
- What Layer 2 (Data Link Layer) means.
- How MAC addresses are structured and represented.
- The difference between MAC addresses and IP addresses.
- The MAC addresses used by Ethernet, Wi-Fi, and Bluetooth interfaces.
- Why routers have multiple MAC addresses.
- What physical and virtual MAC addresses are.
- What unicast, multicast, and broadcast MAC addresses mean.
- How ARP resolves IPv4 addresses into MAC addresses.
- How IPv6 Neighbor Discovery differs from ARP.
- How MAC address randomization and spoofing work.
- How to inspect MAC addresses using Windows commands.
- Why publishing real MAC addresses can create privacy risks.

---

# 1. What Is a MAC Address?

MAC stands for **Media Access Control**.

A MAC address is a link-layer address associated with a network interface. It is used to identify the interface for communication over a local network link.

MAC addresses operate at **Layer 2 (Data Link Layer)** of the OSI model.

For example, when your laptop communicates with another device on the same local Ethernet or Wi-Fi network, link-layer addressing helps deliver frames to the correct destination.

A typical MAC address looks like this:

```text
AA-BB-CC-DD-EE-FF
```

Another commonly used representation is:

```text
AA:BB:CC:DD:EE:FF
```

Both represent the same 48-bit address.

### Important points

- MAC stands for Media Access Control.
- MAC addresses are link-layer addresses.
- A conventional Ethernet/Wi-Fi MAC address is 48 bits long.
- It is represented using hexadecimal notation.
- A network interface can have a MAC address even when disconnected.
- A MAC address is used for local link communication, not end-to-end Internet routing.

**Important:** A MAC address identifies a network interface, not necessarily an entire physical device. One computer can have several network interfaces, each with its own MAC address.

# 2. Where Does a MAC Address Operate?

The OSI model contains seven layers.

| OSI Layer | Name         | Example                               |
| --------- | ------------ | ------------------------------------- |
| 7         | Application  | HTTP, DNS                             |
| 6         | Presentation | Data encoding, encryption             |
| 5         | Session      | Session management                    |
| 4         | Transport    | TCP, UDP                              |
| 3         | Network      | IPv4, IPv6                            |
| 2         | Data Link    | Ethernet, MAC addressing              |
| 1         | Physical     | Electrical, radio and optical signals |

MAC addressing belongs to **Layer 2 — Data Link Layer**.

IP addressing belongs to **Layer 3 — Network Layer**.

For example:

```text
Application Layer     HTTP
Transport Layer       TCP
Network Layer         IPv4
Data Link Layer       Ethernet / MAC
Physical Layer        Electrical or radio signals
```

When a computer sends data over a local network, the data is encapsulated into link-layer frames.

An Ethernet frame contains source and destination MAC addresses.

Wi-Fi also uses link-layer addressing, although its 802.11 frame format can contain multiple address fields depending on the communication mode.

# 3. MAC Address Structure

A conventional MAC-48 address contains:

- 48 bits.
- 6 bytes.
- 12 hexadecimal digits.
- 2 hexadecimal digits per byte.

Example:

```text
AA-BB-CC-DD-EE-FF
```

Each pair represents one byte.

```text
AA   BB   CC   DD   EE   FF
│    │    │    │    │    │
1    2    3    4    5    6 bytes
```

Since one hexadecimal digit represents 4 bits:

```text
12 hexadecimal digits × 4 bits = 48 bits
```

### Hexadecimal representation

Hexadecimal uses 16 symbols:

```text
0 1 2 3 4 5 6 7 8 9 A B C D E F
```

For example:

```text
AA = 10101010
BB = 10111011
```

Therefore, a MAC address is simply a 48-bit binary value displayed in a human-readable hexadecimal format.

## 3.1 First Byte of a MAC Address

The first byte contains two important bits:

- I/G bit — Individual/Group bit.
- U/L bit — Universal/Local bit.

| Bit     | Meaning    | Description                      |
| ------- | ---------- | -------------------------------- |
| I/G = 0 | Individual | Unicast address                  |
| I/G = 1 | Group      | Multicast address                |
| U/L = 0 | Universal  | Universally administered address |
| U/L = 1 | Local      | Locally administered address     |

These bits help determine how the address is interpreted.

For example:

```text
02-XX-XX-XX-XX-XX
```

The first byte `02` indicates a locally administered unicast MAC address.

The first byte `01` indicates a group address, commonly used for multicast.

# 4. MAC Address vs IP Address

MAC addresses and IP addresses serve different purposes.

A MAC address is used for communication over a local network link.

An IP address is used for logical addressing and routing between networks.

| Feature       | MAC Address                                | IP Address                                    |
| ------------- | ------------------------------------------ | --------------------------------------------- |
| Full form     | Media Access Control                       | Internet Protocol                             |
| OSI layer     | Layer 2                                    | Layer 3                                       |
| Purpose       | Link-layer delivery                        | Network addressing and routing                |
| Common format | 48-bit hexadecimal                         | IPv4: 32-bit, IPv6: 128-bit                   |
| Example       | AA-BB-CC-DD-EE-FF                          | 192.168.1.10                                  |
| Scope         | Local link                                 | Across interconnected networks                |
| Assignment    | Factory-assigned, configured or randomized | Static or dynamically assigned                |
| Changes       | Can change or be overridden                | Can change depending on network configuration |

### Practical example

Suppose your laptop has:

```text
Laptop IPv4: 192.168.31.64
Laptop MAC : AA-BB-CC-DD-EE-01
```

And your router has:

```text
Router IPv4: 192.168.31.1
Router MAC : AA-BB-CC-DD-EE-04
```

Your laptop uses the router's MAC address when sending an Ethernet/Wi-Fi frame to the gateway.

However, the IP packet can still contain the IP address of a remote Internet server.

### Important distinction

When a packet travels through multiple routers:

1. The source and destination IP addresses normally remain the same end-to-end, except where mechanisms such as NAT modify them.
2. The link-layer source and destination addresses change at each routed hop.
3. Each router removes the incoming link-layer header and creates a new one for the outgoing link.

This is why MAC addresses are not used as end-to-end Internet routing addresses.

# 5. Different Types of MAC Addresses

Network interfaces can use different MAC addresses depending on their technology and purpose.

Let's examine the interfaces from our Windows practical.

## 5.1 Ethernet MAC Address

An Ethernet MAC address belongs to an Ethernet network interface.

For example, a laptop may contain a physical Ethernet controller.

Windows can display it using:

```powershell
Get-NetAdapter
```

Example:

```text
Name        InterfaceDescription                  MacAddress
----        --------------------                  ----------
Ethernet    Realtek PCIe FE Family Controller     AA-BB-CC-DD-EE-01
```

Even if the Ethernet cable is disconnected, Windows can still display the adapter's MAC address.

**Why?**

Because the MAC address belongs to the network interface. It does not depend on whether the interface currently has an active connection.

## 5.2 Wi-Fi MAC Address

A Wi-Fi MAC address belongs to a wireless network interface.

For example:

```text
Name        InterfaceDescription
----        --------------------
WiFi 2      Realtek 8821CU Wireless LAN 802.11ac USB NIC
```

A Wi-Fi adapter uses link-layer addressing to communicate with an access point and other devices on the wireless network.

A Wi-Fi adapter may also use a randomized MAC address for privacy.

This means the MAC address observed during a wireless connection may differ from the adapter's permanent factory-assigned address.

Windows supports random hardware addresses on supported Wi-Fi configurations.

## 5.3 Bluetooth MAC Address

Bluetooth devices also have device addresses.

A Bluetooth device commonly uses a 48-bit Bluetooth Device Address (BD_ADDR).

However, Bluetooth addressing has additional address types and privacy mechanisms.

In Windows, we observed:

```text
Name:
Bluetooth Network Connection 2

Description:
Bluetooth Device (Personal Area Network) #2

MAC:
AA-BB-CC-DD-EE-05
```

**Important distinction:**

The address displayed for the Windows Bluetooth Personal Area Network (PAN) network adapter is the address of that network interface.

It should not automatically be treated as the Bluetooth radio's actual BD_ADDR.

Bluetooth networking and Ethernet/Wi-Fi networking use different link-layer technologies, even though their addresses may be represented using similar hexadecimal formatting.

## 5.4 Router MAC Address

A router can have multiple network interfaces.

For example, a home router may contain:

- LAN Ethernet interface.
- 2.4 GHz Wi-Fi interface.
- 5 GHz Wi-Fi interface.
- WAN interface.
- Additional virtual or bridged interfaces.

These interfaces may have different MAC addresses.

Therefore, a router does not necessarily have only one MAC address.

### Example

```text
Home Router

├── LAN Interface
│   └── MAC: AA-BB-CC-DD-EE-04
│
├── 2.4 GHz Wi-Fi
│   └── MAC: AA-BB-CC-DD-EE-06
│
├── 5 GHz Wi-Fi
│   └── MAC: AA-BB-CC-DD-EE-07
│
└── WAN Interface
    └── MAC: AA-BB-CC-DD-EE-08
```

The addresses above are illustrative.

### How do we find the router's LAN MAC address?

First, identify the default gateway:

```powershell
ipconfig
```

Example:

```text
IPv4 Address:
192.168.31.64

Default Gateway:
192.168.31.1
```

Then query the neighbor table:

```powershell
Get-NetNeighbor -AddressFamily IPv4 |
    Where-Object IPAddress -eq '192.168.31.1'
```

Or:

```powershell
arp -a
```

Example:

```text
Internet Address      Physical Address
----------------      ----------------
192.168.31.1          AA-BB-CC-DD-EE-04
```

The MAC address associated with `192.168.31.1` is the router's LAN-side MAC address as observed by the laptop.

**Important:** This does not reveal the router's WAN MAC address or necessarily the MAC addresses of its individual Wi-Fi radios.

# 6. Physical MAC Addresses vs Virtual MAC Addresses

A computer can have physical and virtual network interfaces.

Each network interface can have a MAC address.

## 6.1 Physical Network Interface

A physical network interface is associated with actual networking hardware.

Examples:

- Ethernet network adapter.
- Wi-Fi network adapter.
- Bluetooth networking hardware.

Example:

```text
Ethernet
WiFi 2
WiFi
Bluetooth Network Connection 2
```

A physical network interface can have a factory-assigned MAC address.

However, the operating system or driver may allow that address to be overridden or randomized.

## 6.2 Virtual Network Interface

A virtual network interface is created or managed by software.

It allows virtual machines, containers, VPNs, and other networking systems to participate in network communication.

Examples:

- Hyper-V virtual Ethernet adapter.
- WSL virtual Ethernet adapter.
- VMware virtual network adapter.
- VirtualBox host-only adapter.
- VPN virtual network interface.
- Wi-Fi Direct virtual adapter.

In our practical, Windows displayed:

```text
Name:
vEthernet (WSL)

Description:
Hyper-V Virtual Ethernet Adapter

MAC:
AA-BB-CC-DD-EE-03
```

This is an example of a virtual network interface with its own MAC address.

### Why do virtual interfaces need MAC addresses?

Because virtual machines and virtual networking environments also need link-layer addressing to communicate over their virtual networks.

For example:

```text
Windows Host
    |
    └── Hyper-V Virtual Switch
            |
            └── WSL Virtual Network Interface
                    |
                    └── Linux Environment
```

Virtual networking allows software environments to communicate as if they were connected through network interfaces.

**Important:** A virtual MAC address is not necessarily a randomly generated address. It may be assigned by the virtualization platform or configured by an administrator.

# 7. Unicast, Multicast and Broadcast MAC Addresses

MAC addresses can be classified according to how frames are delivered.

## 7.1 Unicast MAC Address

A unicast MAC address identifies an individual network interface for link-layer delivery.

Example:

```text
AA-BB-CC-DD-EE-01
```

When one device sends a frame to another individual device, it uses a unicast destination MAC address.

```text
Laptop ───────────> Router
```

## 7.2 Broadcast MAC Address

A broadcast MAC address represents all devices in the local Layer 2 broadcast domain.

The Ethernet broadcast MAC address is:

```text
FF-FF-FF-FF-FF-FF
```

A broadcast frame is intended for all devices on the local broadcast domain.

For example, ARP requests use Ethernet broadcast delivery because the sender does not yet know the destination MAC address.

```text
Laptop
   |
   ├──> Device A
   ├──> Device B
   ├──> Device C
   └──> Router
```

Routers generally do not forward ordinary Layer 2 broadcast frames between separate networks.

## 7.3 Multicast MAC Address

A multicast MAC address identifies a group of network interfaces.

Example:

```text
01-00-5E-00-00-FB
```

This is an Ethernet multicast MAC address associated with the IPv4 mDNS multicast group.

Multicast allows data to be delivered to interested members of a group instead of every device on the network.

### Comparison

| Type      | Destination                           | Example           |
| --------- | ------------------------------------- | ----------------- |
| Unicast   | Individual interface                  | AA-BB-CC-DD-EE-01 |
| Broadcast | All devices in local broadcast domain | FF-FF-FF-FF-FF-FF |
| Multicast | Group of interested interfaces        | 01-00-5E-00-00-FB |

# 8. What Is ARP?

ARP stands for **Address Resolution Protocol**.

It is used in IPv4 networks to resolve an IPv4 address into a link-layer address on the local network.

In simple terms:

```text
IPv4 Address → MAC Address
```

### Why do we need ARP?

Suppose your laptop has:

```text
Laptop IPv4:
192.168.31.64

Router IPv4:
192.168.31.1
```

Your laptop wants to send data to the router.

It knows the router's IPv4 address, but it also needs the router's MAC address to construct the local Ethernet/Wi-Fi frame.

ARP helps discover that address.

## 8.1 How ARP Works

Suppose your laptop does not already have the router's MAC address in its ARP cache.

The process is:

**Step 1: ARP Request**

Your laptop sends a broadcast request:

```text
Who has 192.168.31.1?

Tell 192.168.31.64
```

The request is delivered to devices in the local broadcast domain.

**Step 2: ARP Reply**

The router responds with its MAC address:

```text
192.168.31.1 is at AA-BB-CC-DD-EE-04
```

**Step 3: ARP Cache**

Your laptop stores the mapping temporarily in its neighbor/ARP cache.

```text
192.168.31.1 → AA-BB-CC-DD-EE-04
```

**Step 4: Communication**

Your laptop can now send the frame to the router using its MAC address.

### ARP Process Diagram

```text
Laptop
192.168.31.64
    |
    | ARP Request (Broadcast)
    |
    | Who has 192.168.31.1?
    |
    v
Local Network
    |
    v
Router
192.168.31.1
    |
    | ARP Reply (Unicast)
    |
    | My MAC is AA-BB-CC-DD-EE-04
    |
    v
Laptop updates its ARP cache
```

## 8.2 Important: ARP Does Not Resolve Every Remote Server's MAC

Suppose your laptop communicates with a public web server:

```text
Laptop:
192.168.31.64

Remote Server:
203.0.113.10

Default Gateway:
192.168.31.1
```

The remote server is outside your local network.

Your laptop does not use ARP to discover the remote server's MAC address.

Instead, it resolves the MAC address of the next hop — your default gateway.

The frame is delivered to the router, while the IP packet is addressed to the remote server.

This is an important distinction between Layer 2 addressing and Layer 3 routing.

# 9. ARP vs IPv6 Neighbor Discovery

ARP is used by IPv4.

IPv6 uses Neighbor Discovery Protocol (NDP), which operates through ICMPv6.

NDP provides functions including:

- Neighbor address resolution.
- Router discovery.
- Neighbor reachability detection.
- Duplicate address detection.

| Feature            | ARP                                    | NDP                                     |
| ------------------ | -------------------------------------- | --------------------------------------- |
| Used by            | IPv4                                   | IPv6                                    |
| Protocol           | ARP                                    | ICMPv6                                  |
| Address resolution | IPv4 to MAC                            | IPv6 to link-layer address              |
| Communication      | ARP messages                           | Neighbor Solicitation and Advertisement |
| Broadcast          | Uses link-layer broadcast for requests | Uses IPv6 multicast                     |

**Important:** IPv6 does not use ARP. It uses Neighbor Discovery Protocol.

# 10. MAC Address Randomization

Modern operating systems support MAC address randomization to improve privacy.

A device can use a randomized MAC address instead of its factory-assigned address when connecting to supported wireless networks.

### Why is MAC randomization useful?

A stable MAC address can be used to recognize a device when it is visible on a network.

Randomization makes persistent tracking more difficult by changing the address used in certain wireless situations.

### Example

Factory-assigned adapter address:

```text
90-DE-80-DC-0E-BF
```

Randomized address:

```text
A2-B3-C4-D5-E6-F7
```

These are illustrative values.

The randomized address may differ from the adapter address shown in some Windows commands.

### Important distinction

MAC randomization is a privacy feature.

It does not necessarily mean someone has maliciously changed the MAC address.

# 11. What Is MAC Spoofing?

MAC spoofing means changing or impersonating the MAC address used by a network interface.

For example, a network interface may be configured to use a different locally administered MAC address.

Potential legitimate reasons include:

- Network testing.
- Troubleshooting.
- Privacy testing.
- Virtual networking.
- Compatibility with specific network configurations.

However, MAC spoofing can also be abused.

### MAC spoofing is not authentication

A MAC address alone is not a reliable security identity.

An attacker may be able to copy another device's MAC address on a network.

Therefore, MAC filtering should not be treated as strong security.

Use proper authentication, encryption, firewall rules, and secure network configuration.

# 12. How to Find MAC Addresses in Windows

Windows provides several commands for inspecting network interfaces.

## 12.1 Get-NetAdapter

Displays network adapters and their MAC addresses.

```powershell
Get-NetAdapter
```

Useful information includes:

- Interface name.
- Interface description.
- Interface index.
- Status.
- MAC address.
- Link speed.

## 12.2 Get-NetAdapter -IncludeHidden

Displays additional hidden network adapters.

```powershell
Get-NetAdapter -IncludeHidden
```

Useful for inspecting virtual and additional Windows networking interfaces.

## 12.3 ipconfig /all

Displays detailed network configuration.

```powershell
ipconfig /all
```

Useful information includes:

- Adapter description.
- Physical address.
- IPv4 address.
- IPv6 address.
- Default gateway.
- DHCP configuration.
- DNS servers.

## 12.4 getmac /v

Displays MAC addresses with verbose adapter information.

```powershell
getmac /v
```

## 12.5 arp -a

Displays the IPv4 ARP cache.

```powershell
arp -a
```

This helps identify IPv4-to-MAC mappings learned by your computer.

## 12.6 Get-NetNeighbor

Displays neighbor information for IPv4 and IPv6.

IPv4:

```powershell
Get-NetNeighbor -AddressFamily IPv4
```

IPv6:

```powershell
Get-NetNeighbor -AddressFamily IPv6
```

Filter for your default gateway:

```powershell
Get-NetNeighbor -AddressFamily IPv4 |
    Where-Object IPAddress -eq '192.168.31.1'
```

# 13. Practical Experiment — Inspecting My Network Interfaces

In this practical, I inspected the MAC addresses of my Windows laptop's physical and virtual network interfaces.

The purpose was to understand how different networking technologies and virtual networking environments use MAC addresses.

## 13.1 Inspect Network Adapters

Command:

```powershell
Get-NetAdapter
```

The command displayed the following categories:

| Adapter                        | Interface type    | Observation                      |
| ------------------------------ | ----------------- | -------------------------------- |
| Ethernet                       | Physical Ethernet | Realtek PCIe FE controller       |
| WiFi 2                         | Physical Wi-Fi    | Realtek 8821CU USB Wi-Fi adapter |
| WiFi                           | Physical Wi-Fi    | Dell Wireless 1705 adapter       |
| Bluetooth Network Connection 2 | Bluetooth PAN     | Bluetooth network interface      |
| vEthernet (WSL)                | Virtual Ethernet  | Hyper-V virtual adapter          |

The system also contained Microsoft Wi-Fi Direct virtual adapters.

## 13.2 Inspect Detailed Network Configuration

Command:

```powershell
ipconfig /all
```

The output provided:

- Physical addresses.
- Adapter descriptions.
- IPv4 and IPv6 addresses.
- Default gateway.
- DHCP server.
- DNS server.

This helped distinguish physical and virtual network interfaces.

## 13.3 Find the Router's MAC Address

The active Wi-Fi interface had the following configuration:

```text
IPv4 Address:
192.168.31.64

Default Gateway:
192.168.31.1

DHCP Server:
192.168.31.1
```

To retrieve the gateway's MAC address:

```powershell
Get-NetNeighbor -AddressFamily IPv4 |
    Where-Object IPAddress -eq '192.168.31.1'
```

Observed result:

```text
IPAddress       LinkLayerAddress      State
---------       ----------------      -----
192.168.31.1    [ANONYMIZED]          Reachable
```

The same mapping was visible in:

```powershell
arp -a
```

Observed result:

```text
Internet Address      Physical Address       Type
----------------      ----------------       ----
192.168.31.1          [ANONYMIZED]            dynamic
```

The actual MAC address has been anonymized for public documentation.

## 13.4 Verify Connectivity to the Router

Command:

```powershell
ping 192.168.31.1
```

Observed result:

```text
Packets: Sent = 4, Received = 4, Lost = 0 (0% loss)

Approximate round trip times:
Minimum = 2ms
Maximum = 6ms
Average = 3ms
```

This confirmed that the laptop could communicate with its default gateway during the experiment.

**Important:** A successful ping verifies IP connectivity to the gateway. It does not independently prove that ARP resolution happened during that exact ping, because the MAC mapping may already have existed in the cache.

## 13.5 Inspect the WSL Virtual Network

The WSL virtual adapter showed:

```text
Interface:
vEthernet (WSL)

IPv4 Address:
172.22.48.1

Subnet Mask:
255.255.240.0
```

It also had its own MAC address.

This demonstrated that a virtual network interface can have its own link-layer address and participate in a separate virtual network.

## 13.6 Practical Observations

From this experiment, I learned:

1. A laptop can have multiple MAC addresses because it contains multiple network interfaces.
2. Physical network adapters retain their MAC addresses even when disconnected.
3. Virtual network adapters can also have MAC addresses.
4. Wi-Fi Direct creates additional virtual network interfaces.
5. A router has a LAN-side MAC address that can be discovered through ARP.
6. The ARP table contains mappings between IPv4 addresses and link-layer addresses.
7. The same MAC address can appear in more than one adapter entry, so interface context matters.
8. A successful ping to the gateway confirms basic connectivity, while the neighbor table provides the MAC mapping.

**Privacy note:** Real MAC addresses, public IP addresses, device identifiers, and unnecessary personal network details should be anonymized before publishing practical outputs publicly.

# 14. Security and Privacy Considerations

MAC addresses are not secret authentication credentials, but publishing real hardware identifiers is generally unnecessary.

Potential concerns include:

- Device identification.
- Local network reconnaissance.
- Persistent device tracking when stable addresses are observable.
- MAC impersonation on networks where an attacker can transmit frames.

### Does knowing a MAC address allow someone to hack a laptop?

No. A MAC address by itself does not provide remote access to a computer.

It does not reveal:

- Windows login passwords.
- Wi-Fi passwords.
- Router administration credentials.
- Authentication tokens.
- Private encryption keys.

However, it can contribute to reconnaissance when combined with other network information.

### Best practices

- Avoid publishing real MAC addresses in public repositories.
- Anonymize private IP addresses when unnecessary.
- Never publish router passwords or administration credentials.
- Do not share Wi-Fi configuration exports containing secrets.
- Review screenshots and command outputs before uploading them.
- Use WPA2-AES or WPA3 where supported.
- Keep router firmware and operating systems updated.
- Do not rely on MAC filtering as your primary security mechanism.

For public educational documentation, use illustrative MAC addresses or anonymized values while preserving the actual technical relationships.

# 15. Common Misconceptions

| Misconception                                        | Correct understanding                                              |
| ---------------------------------------------------- | ------------------------------------------------------------------ |
| A computer has only one MAC address.                 | A computer can have multiple network interfaces and MAC addresses. |
| A MAC address is the same as an IP address.          | MAC addresses operate at Layer 2; IP addresses operate at Layer 3. |
| A disconnected adapter has no MAC address.           | The adapter can retain its MAC address while disconnected.         |
| Every router has only one MAC address.               | Routers can have multiple interfaces with different MAC addresses. |
| MAC addresses never change.                          | They can be overridden or randomized.                              |
| Virtual adapters do not need MAC addresses.          | Virtual network interfaces can have MAC addresses.                 |
| ARP is used by IPv6.                                 | IPv6 uses Neighbor Discovery Protocol.                             |
| A MAC address can identify a device securely.        | MAC addresses are not secure authentication credentials.           |
| Knowing a MAC address is enough to hack a computer.  | A MAC address alone does not provide access to a computer.         |
| The remote server's MAC is used across the Internet. | Each routed link uses its own link-layer addressing.               |

# 16. Knowledge Check

Try answering these questions without looking at the notes.

1. What does MAC stand for?
2. At which OSI layer does MAC addressing operate?
3. How many bits are in a conventional MAC-48 address?
4. What is the difference between a MAC address and an IP address?
5. Why can one laptop have multiple MAC addresses?
6. What is the difference between a physical and virtual network interface?
7. Why can a disconnected Ethernet adapter still have a MAC address?
8. Why can a router have multiple MAC addresses?
9. What is the purpose of ARP?
10. What happens when a laptop sends data to a remote Internet server?
11. What is the Ethernet broadcast MAC address?
12. What is the difference between unicast, multicast, and broadcast?
13. What is MAC address randomization?
14. What is MAC spoofing?
15. Why is MAC filtering not strong authentication?
16. Which protocol does IPv6 use instead of ARP?
17. How can you find the MAC address of your default gateway in Windows?
18. Does a MAC address alone allow someone to access your laptop?

---

# 17. Key Takeaways

- MAC stands for Media Access Control.
- A conventional Ethernet/Wi-Fi MAC-48 address is 48 bits or 6 bytes.
- MAC addresses are used for link-layer communication.
- IP addresses provide logical addressing and routing.
- Physical and virtual network interfaces can both have MAC addresses.
- Ethernet, Wi-Fi, and Bluetooth have different link-layer technologies and addressing details.
- A router can have multiple MAC addresses because it has multiple network interfaces.
- ARP resolves IPv4 addresses to link-layer addresses on the local network.
- IPv6 uses Neighbor Discovery Protocol instead of ARP.
- MAC addresses can be randomized or overridden.
- MAC addresses should not be treated as authentication credentials.
- Anonymize actual hardware identifiers before publishing practical experiments.

## 18. Developer / Website Links

- **Developer:** ProCoderX
- **GitHub:** https://github.com/theprocoderx
- **LinkedIn:** https://www.linkedin.com/in/procoderx/
- **Website:** https://procoderx.com
- **Additional Learning Resource:** https://procodrr.com

---

**End of Lesson 28 — What Are MAC Addresses?**
