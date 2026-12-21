# Lesson 27 — What Are Network Interfaces?

## Learning Objectives

By the end of this lesson, you should understand:

- What a network interface and Network Interface Card (NIC) are.
- The difference between physical and virtual network interfaces.
- How Wi-Fi, Bluetooth and USB tethering provide network connectivity.
- Why a laptop can have multiple IP addresses.
- How DHCP assigns network configuration.
- The difference between MAC addresses and IP addresses.
- How default gateways and routing tables work.
- How Windows identifies and manages network interfaces.
- How to inspect network interfaces using PowerShell.
- How network interfaces affect Node.js server accessibility.

---

## 1. What Is a Network Interface?

A **network interface** is a hardware- or software-based connection point through which a computer communicates with a network.

It allows the operating system to send and receive network traffic.

Examples include:

- Wi-Fi adapter.
- Ethernet adapter.
- Bluetooth network interface.
- USB tethering interface.
- Virtual network adapter.

A laptop can have multiple network interfaces, each with its own network configuration.

### Important Concept

An IP address is assigned to a network interface, not permanently to the laptop itself.

A laptop can have multiple IP addresses simultaneously because different interfaces can have different network configurations.

---

## 2. What Is a Network Interface Card (NIC)?

A **Network Interface Card (NIC)** is traditionally a hardware component that enables a computer to communicate over a network.

Modern computers commonly have network adapters integrated into the motherboard or provided through external devices.

Examples:

- Built-in Wi-Fi adapter.
- Ethernet adapter.
- USB Wi-Fi adapter.
- USB Ethernet adapter.

A network adapter provides the operating system with access to a networking technology.

Its responsibilities generally include:

1. Sending and receiving network frames.
2. Providing a link-layer interface.
3. Supporting MAC addressing.
4. Communicating with the operating system's networking stack.

The term NIC is often used broadly for network adapters, although not every network interface is a physical NIC.

---

## 3. Physical vs Virtual Network Interfaces

Network interfaces can be broadly classified according to how they are implemented.

### Physical Network Interfaces

Physical interfaces are backed by hardware.

Examples:

- Wi-Fi adapter.
- Ethernet adapter.
- Bluetooth radio.
- USB Ethernet adapter.

### Virtual Network Interfaces

Virtual interfaces are created or managed by software.

Examples:

- VPN adapters.
- Hyper-V virtual Ethernet adapters.
- VirtualBox host-only adapters.
- Docker-related virtual interfaces.
- Loopback interface.

| Feature        | Physical interface                              | Virtual interface                    |
| -------------- | ----------------------------------------------- | ------------------------------------ |
| Implementation | Backed by hardware                              | Created or managed by software       |
| Example        | Wi-Fi adapter                                   | VPN adapter                          |
| IP address     | Can have an IP                                  | Can have an IP                       |
| MAC address    | Usually has a hardware address                  | May have a software-assigned address |
| Purpose        | Connects through physical networking technology | Provides virtual networking          |

**Important:** Virtual interfaces can participate in IP networking and routing just like physical interfaces.

---

## 4. Understanding Different Connection Methods

A laptop can connect to the Internet through different networking technologies.

### A. Wi-Fi

Wi-Fi allows a laptop to communicate wirelessly with an access point or router.

```text
Laptop
  |
  | Wi-Fi Adapter
  |
  v
Wireless Router
  |
  v
Internet
```

When connecting to a home router:

1. The Wi-Fi adapter connects to the wireless network.
2. The router may assign an IP configuration through DHCP.
3. The laptop receives an IP address, subnet mask and other configuration.
4. The router provides a path to the Internet when its Internet connection is available.

### B. Mobile Hotspot

A mobile hotspot allows a phone to share its cellular Internet connection with other devices.

```text
Mobile Network
      |
      v
Mobile Phone
(Hotspot Enabled)
      |
      | Wi-Fi
      |
      v
Laptop
(Wi-Fi Adapter)
```

In a typical setup:

1. The phone creates a Wi-Fi network.
2. The laptop connects to it.
3. The phone provides local network configuration, commonly through DHCP.
4. The phone generally performs NAT to share its cellular connection.
5. The laptop uses the phone as its default gateway.

### C. Bluetooth Tethering

Bluetooth tethering allows a phone to share its Internet connection through Bluetooth networking.

The Bluetooth Personal Area Networking (PAN) profile can provide network connectivity between the phone and laptop.

```text
Mobile Network
      |
      v
Mobile Phone
      |
      | Bluetooth PAN
      |
      v
Laptop
(Bluetooth Network Interface)
```

Windows can expose this connection as a Bluetooth network interface.

Bluetooth tethering commonly provides lower throughput than Wi-Fi or USB tethering, although actual performance depends on the devices and network conditions.

### D. USB Tethering

USB tethering allows a phone to share its Internet connection through a USB cable.

```text
Mobile Network
      |
      v
Mobile Phone
      |
      | USB Cable
      |
      v
Laptop
(USB Network Interface)
```

When USB tethering is enabled:

1. The phone exposes a USB networking interface.
2. Windows detects the interface and loads the appropriate driver.
3. The laptop receives network configuration.
4. The phone generally acts as the gateway.

Depending on the devices and operating systems, USB networking can use technologies such as RNDIS or CDC-NCM.

**Important:** Windows may display a USB tethering interface as an Ethernet-style adapter. This does not mean that a physical Ethernet cable is being used.

---

## 5. Why Does the Same Laptop Receive Different IP Addresses?

Different connection methods can connect the laptop to different networks.

Each network may have its own:

- IP address range.
- DHCP server.
- Subnet mask.
- Default gateway.
- DNS configuration.

For example, the same laptop may receive:

| Connection          | Laptop IPv4 address |
| ------------------- | ------------------- |
| Home Wi-Fi          | `192.168.31.64`     |
| Mobile hotspot      | `10.61.140.151`     |
| Bluetooth tethering | `10.140.49.152`     |
| USB tethering       | `10.144.55.27`      |

These are the actual addresses recorded during this lesson's experiments.

The laptop remains the same device. Its network interface configuration changes according to the network it joins.

A different connection does not guarantee a different IP address every time. DHCP may assign the same address again if the lease or reservation permits it.

---

## 6. DHCP and the DORA Process

**DHCP (Dynamic Host Configuration Protocol)** automatically provides network configuration to clients.

A DHCP server commonly provides:

- IP address.
- Subnet mask.
- Default gateway.
- DNS server addresses.
- Lease duration.

For example, a home router may assign:

```text
IP Address:      192.168.31.64
Subnet Mask:     255.255.255.0
Default Gateway: 192.168.31.1
DNS Server:      192.168.31.1
```

### DHCP DORA Process

DHCP commonly uses four steps:

1. Discover
2. Offer
3. Request
4. Acknowledge

```text
Laptop (Client)             DHCP Server
      |                          |
      |------ DISCOVER --------->|
      |                          |
      |<------- OFFER -----------|
      |                          |
      |------- REQUEST --------->|
      |                          |
      |<------ ACKNOWLEDGE ------|
      |                          |
      v                          |
  Configuration Received
```

This process allows a client to obtain its network configuration automatically.

**Important:** DHCP is common, but not every network interface uses DHCP. An interface can also be configured manually with static IP settings or through other configuration mechanisms.

---

## 7. MAC Address vs IP Address

A MAC address and an IP address serve different purposes.

### MAC Address

A MAC address is a link-layer address used for communication over a local network link.

Example:

```text
A4:5E:60:12:34:56
```

### IP Address

An IP address is a network-layer address used to identify an interface's location for IP communication and routing.

Example:

```text
192.168.31.64
```

### Comparison

| Feature       | MAC Address                    | IP Address                           |
| ------------- | ------------------------------ | ------------------------------------ |
| OSI layer     | Data Link (Layer 2)            | Network (Layer 3)                    |
| Purpose       | Link-layer addressing          | Network-layer addressing and routing |
| Example       | `A4:5E:60:12:34:56`            | `192.168.31.64`                      |
| Configuration | Hardware- or software-assigned | Static or dynamically configured     |
| Scope         | Relevant local network link    | Can be used across routed networks   |

Physical network adapters generally have their own MAC addresses. Virtual adapters may also have software-assigned MAC addresses.

Wi-Fi MAC randomization can cause a device to use a different MAC address for certain wireless networks.

---

## 8. What Is a Default Gateway?

A **default gateway** is the next-hop router used when no more specific route matches a destination.

For example:

```text
Laptop IP:       192.168.31.64
Default Gateway: 192.168.31.1
```

When the laptop needs to communicate with a destination outside its directly connected network, it generally sends the packet to the default gateway.

Different networks can provide different gateways.

| Connection     | Laptop IP       | Default gateway |
| -------------- | --------------- | --------------- |
| Home Wi-Fi     | `192.168.31.64` | `192.168.31.1`  |
| Mobile hotspot | `10.61.140.151` | `10.61.140.237` |
| Bluetooth      | `10.140.49.152` | `10.140.49.126` |
| USB tethering  | `10.144.55.27`  | `10.144.55.89`  |

---

## 9. Routing Tables and Multiple Active Interfaces

A laptop can have multiple active network interfaces simultaneously.

Windows uses its routing table to determine which route and interface should be used for a destination.

A routing table contains information about:

- Destination networks.
- Network prefixes.
- Gateways.
- Interfaces.
- Route metrics.

### Understanding the Default Route

The IPv4 default route is represented as:

```text
0.0.0.0/0
```

It matches destinations when no more specific route is available.

When multiple routes match, Windows first considers the most specific destination prefix (longest-prefix match). Route metrics help determine preference among competing routes with the same prefix length.

The effective preference can involve both route and interface metrics.

### What Is a Route Metric?

A route metric is a value used to help determine route preference.

Generally, a lower effective metric is preferred when competing routes have the same destination prefix.

Useful commands:

```powershell
Get-NetRoute
Get-NetIPInterface
route print
```

---

## 10. Inspecting Network Interfaces in Windows

Windows provides several commands for inspecting network interfaces and their configurations.

### 1. Display Basic IP Configuration

```powershell
ipconfig
```

Displays adapter names, IP addresses, subnet masks and default gateways.

### 2. Display Detailed IP Configuration

```powershell
ipconfig /all
```

Useful fields include:

| Field            | Meaning                                 |
| ---------------- | --------------------------------------- |
| Description      | Network adapter description             |
| Physical Address | MAC address                             |
| DHCP Enabled     | Whether DHCP is enabled                 |
| IPv4 Address     | Assigned IPv4 address                   |
| Subnet Mask      | Defines the IPv4 subnet                 |
| Default Gateway  | Default next-hop router                 |
| DHCP Server      | Server that provided DHCP configuration |
| DNS Servers      | DNS resolver addresses                  |

### 3. List Network Adapters

```powershell
Get-NetAdapter
```

Displays network adapters recognized by Windows, including their names, descriptions, status, MAC addresses and link speeds.

### 4. Inspect IP Configuration

```powershell
Get-NetIPConfiguration
```

Displays IP configuration associated with network interfaces.

### 5. Display IP Addresses

```powershell
Get-NetIPAddress
```

IPv4 only:

```powershell
Get-NetIPAddress -AddressFamily IPv4
```

IPv6 only:

```powershell
Get-NetIPAddress -AddressFamily IPv6
```

### 6. Inspect Routing Information

```powershell
Get-NetRoute
```

IPv4 routes:

```powershell
Get-NetRoute -AddressFamily IPv4
```

IPv6 routes:

```powershell
Get-NetRoute -AddressFamily IPv6
```

### 7. Inspect Interface Metrics

```powershell
Get-NetIPInterface
```

Displays interface settings, including connection state and interface metrics.

### 8. Display the Traditional Routing Table

```powershell
route print
```

IPv4 routing table:

```powershell
route print -4
```

These commands are useful for identifying active adapters, IP configuration, gateways and routing decisions.

---

## 11. Practical Experiment — Connecting Through Four Methods

### Test Environment

- **Client device:** Windows laptop.
- **Operating system:** Windows.
- **Mobile network operator:** Airtel.
- **Home Internet provider shown by Speedtest:** Anonet Communications Pvt Ltd.
- **IP inspection:** `ipconfig`.
- **Performance testing:** Speedtest.

I tested four connection methods and recorded the active interface's IP configuration and Internet performance.

A direct Ethernet cable connection was not tested because an Ethernet cable was unavailable.

### Experiment 1 — Bluetooth Tethering

Windows displayed:

```text
Ethernet adapter Bluetooth Network Connection 2:

   IPv4 Address . . . . . . . . . . : 10.140.49.152
   Subnet Mask . . . . . . . . . . : 255.255.255.0
   Default Gateway . . . . . . . . : 10.140.49.126
```

| Field           | Observed value                 |
| --------------- | ------------------------------ |
| Interface       | Bluetooth Network Connection 2 |
| Laptop IPv4     | `10.140.49.152`                |
| Subnet mask     | `255.255.255.0` (`/24`)        |
| Default gateway | `10.140.49.126`                |
| Link-local IPv6 | `fe80::250a:6c0b:7fb3:faf3`    |

The IPv4 address and gateway belong to the RFC 1918 private `10.0.0.0/8` range.

**Speed-test results**

| Metric                          |            Result |
| ------------------------------- | ----------------: |
| Download                        |         0.96 Mbps |
| Upload                          |         0.83 Mbps |
| Idle ping                       |             71 ms |
| Download-loaded latency         |           1545 ms |
| Upload-loaded latency           |           1139 ms |
| Public IP reported by Speedtest |    `27.59.68.187` |
| Provider shown                  | Bharti Airtel Ltd |
| Test server                     |           Gurgaon |

**Observation:** Bluetooth tethering produced the lowest measured download and upload speeds among the four tests.

### Experiment 2 — Mobile Hotspot Using Wi-Fi

Windows displayed:

```text
Wireless LAN adapter WiFi 2:

   IPv6 Address . . . . . . . . . . : 2401:4900:8393:9538:6e60:a5d6:6b22:344e
   Temporary IPv6 Address . . . . . : 2401:4900:8393:9538:28cb:f390:2376:e324
   Link-local IPv6 Address . . . . . : fe80::1d04:69d5:8060:a3b5%12
   IPv4 Address . . . . . . . . . . : 10.61.140.151
   Subnet Mask . . . . . . . . . . : 255.255.255.0
   Default Gateway . . . . . . . . : 10.61.140.237
```

| Field           | Observed value                            |
| --------------- | ----------------------------------------- |
| Interface       | WiFi 2                                    |
| Laptop IPv4     | `10.61.140.151`                           |
| Subnet mask     | `255.255.255.0` (`/24`)                   |
| IPv4 gateway    | `10.61.140.237`                           |
| Global IPv6     | `2401:4900:8393:9538:6e60:a5d6:6b22:344e` |
| Temporary IPv6  | `2401:4900:8393:9538:28cb:f390:2376:e324` |
| Link-local IPv6 | `fe80::1d04:69d5:8060:a3b5%12`            |

This experiment demonstrates that one interface can have IPv4 and multiple IPv6 addresses simultaneously.

**Speed-test results**

| Metric                          |            Result |
| ------------------------------- | ----------------: |
| Download                        |         7.16 Mbps |
| Upload                          |         5.64 Mbps |
| Idle ping                       |             68 ms |
| Download-loaded latency         |            213 ms |
| Upload-loaded latency           |            194 ms |
| Public IP reported by Speedtest |    `27.59.68.187` |
| Provider shown                  | Bharti Airtel Ltd |
| Test server                     |           Gurgaon |

**Observation:** The Wi-Fi hotspot produced significantly higher download and upload speeds than Bluetooth tethering in this test.

### Experiment 3 — USB Tethering

Windows displayed:

```text
Ethernet adapter Ethernet 2:

   IPv6 Address . . . . . . . . . . : 2401:4900:8393:9538:acc3:1149:1451:f9e1
   Temporary IPv6 Address . . . . . : 2401:4900:8393:9538:1ddc:bb12:5b91:fa99
   Link-local IPv6 Address . . . . . : fe80::87ca:e206:8e5a:ea8c%66
   IPv4 Address . . . . . . . . . . : 10.144.55.27
   Subnet Mask . . . . . . . . . . : 255.255.255.0
   Default Gateway . . . . . . . . : 10.144.55.89
```

| Field           | Observed value                            |
| --------------- | ----------------------------------------- |
| Interface       | Ethernet 2                                |
| Laptop IPv4     | `10.144.55.27`                            |
| Subnet mask     | `255.255.255.0` (`/24`)                   |
| IPv4 gateway    | `10.144.55.89`                            |
| Global IPv6     | `2401:4900:8393:9538:acc3:1149:1451:f9e1` |
| Temporary IPv6  | `2401:4900:8393:9538:1ddc:bb12:5b91:fa99` |
| Link-local IPv6 | `fe80::87ca:e206:8e5a:ea8c%66`            |

**Why does Windows show Ethernet 2?**

USB tethering exposes a network interface to Windows. Windows may identify it as an Ethernet-style adapter even though the connection uses a USB cable.

**Speed-test results**

| Metric                          |                      Result |
| ------------------------------- | --------------------------: |
| Download                        |                   6.65 Mbps |
| Upload                          |                   9.63 Mbps |
| Idle ping                       |                       26 ms |
| Download-loaded latency         |                      201 ms |
| Upload-loaded latency           |                      735 ms |
| Public IP reported by Speedtest |              `27.59.76.187` |
| Provider shown                  |                      Airtel |
| Test server                     | New Delhi (Tata Play Fiber) |

**Observation:** USB tethering delivered a higher upload speed than the Wi-Fi hotspot in this test, while its download speed was slightly lower.

### Experiment 4 — Home Wi-Fi Router

Windows displayed:

```text
Wireless LAN adapter WiFi 2:

   Link-local IPv6 Address . . . . . : fe80::1d04:69d5:8060:a3b5%12
   IPv4 Address . . . . . . . . . . : 192.168.31.64
   Subnet Mask . . . . . . . . . . : 255.255.255.0
   Default Gateway . . . . . . . . : 192.168.31.1
```

| Field           | Observed value                 |
| --------------- | ------------------------------ |
| Interface       | WiFi 2                         |
| Laptop IPv4     | `192.168.31.64`                |
| Subnet mask     | `255.255.255.0` (`/24`)        |
| Default gateway | `192.168.31.1`                 |
| Link-local IPv6 | `fe80::1d04:69d5:8060:a3b5%12` |

**Speed-test results**

| Metric                          |                        Result |
| ------------------------------- | ----------------------------: |
| Download                        |                    97.33 Mbps |
| Upload                          |                    94.56 Mbps |
| Idle ping                       |                          4 ms |
| Download-loaded latency         |                        131 ms |
| Upload-loaded latency           |                        137 ms |
| Public IP reported by Speedtest |               `103.70.81.229` |
| Provider shown                  | Anonet Communications Pvt Ltd |
| Test server                     |                         Delhi |

**Observation:** Home Wi-Fi delivered the highest measured download and upload speeds and the lowest idle ping among the four tests.

---

## 12. Comparison of All Four Experiments

### IP Configuration Comparison

| Connection method   | Windows interface              | Laptop IPv4     | Default gateway |
| ------------------- | ------------------------------ | --------------- | --------------- |
| Bluetooth tethering | Bluetooth Network Connection 2 | `10.140.49.152` | `10.140.49.126` |
| Mobile hotspot      | WiFi 2                         | `10.61.140.151` | `10.61.140.237` |
| USB tethering       | Ethernet 2                     | `10.144.55.27`  | `10.144.55.89`  |
| Home Wi-Fi          | WiFi 2                         | `192.168.31.64` | `192.168.31.1`  |
| Direct Ethernet     | Not tested                     | Not available   | Not available   |

### Speed Comparison

| Connection method   |   Download |     Upload | Idle ping |
| ------------------- | ---------: | ---------: | --------: |
| Bluetooth tethering |  0.96 Mbps |  0.83 Mbps |     71 ms |
| Mobile hotspot      |  7.16 Mbps |  5.64 Mbps |     68 ms |
| USB tethering       |  6.65 Mbps |  9.63 Mbps |     26 ms |
| Home Wi-Fi          | 97.33 Mbps | 94.56 Mbps |      4 ms |

### Public IP Comparison

| Connection method   | Public IP reported by Speedtest | Provider shown                |
| ------------------- | ------------------------------- | ----------------------------- |
| Bluetooth tethering | `27.59.68.187`                  | Bharti Airtel Ltd             |
| Mobile hotspot      | `27.59.68.187`                  | Bharti Airtel Ltd             |
| USB tethering       | `27.59.76.187`                  | Airtel                        |
| Home Wi-Fi          | `103.70.81.229`                 | Anonet Communications Pvt Ltd |

**Important:** Public IP addresses shown by Speedtest are externally observed addresses, not the laptop's local interface addresses. These observations alone do not establish whether an address is static, dynamic or shared through Carrier-Grade NAT (CGNAT).

### Understanding the Speed-Test Results

The measurements are observations from one practical session, not a controlled benchmark.

The tests did not all use the same server:

- Bluetooth and Wi-Fi hotspot: Gurgaon.
- USB tethering: New Delhi.
- Home Wi-Fi: Delhi.

Performance can vary because of:

- Signal strength.
- Network congestion.
- Cellular network conditions.
- Wi-Fi interference.
- Router performance.
- Test-server selection.
- Time of day.

For a fair comparison, repeat tests under similar conditions and use the same test server wherever possible.

Loaded latency is also important. A significant increase in latency during heavy uploads or downloads can indicate bufferbloat.

---

## 13. Additional Windows Network Interfaces

During the experiments, Windows displayed several adapters, including:

- `WiFi`
- `WiFi 2`
- `Ethernet`
- `Ethernet 2`
- `Bluetooth Network Connection 2`
- `vEthernet (WSL)`

Some adapters showed `Media disconnected`.

This means that the adapter did not currently have an active network link. It does not necessarily mean the adapter is faulty.

### Virtual Network Interface: WSL

The `vEthernet (WSL)` adapter is a virtual Ethernet interface associated with Windows Subsystem for Linux.

It provides networking functionality for the virtualized WSL environment.

It can have its own private IP address and routing configuration, separate from the laptop's active physical network connection.

---

## 14. Network Interfaces and Node.js Servers

Network interfaces are important when developing and testing backend applications.

Consider this Node.js HTTP server:

```javascript
import { createServer } from "node:http";

const server = createServer((req, res) => {
  res.writeHead(200, {
    "Content-Type": "text/plain",
  });

  res.end("Hello from Node.js!");
});

server.listen(4000, "127.0.0.1", () => {
  console.log("Server listening on localhost:4000");
});
```

### Binding to 127.0.0.1

The address `127.0.0.1` is the IPv4 loopback address.

The server accepts connections through the laptop's local loopback interface.

You can access it locally:

```text
http://localhost:4000
```

Other devices cannot ordinarily access this listener through the laptop's LAN IP address.

### Binding to 0.0.0.0

Change the server to:

```javascript
server.listen(4000, "0.0.0.0", () => {
  console.log("Server listening on port 4000");
});
```

The address `0.0.0.0` tells the server to listen on all local IPv4 interfaces.

For example, if the laptop is connected to home Wi-Fi:

```text
http://192.168.31.64:4000
```

If it is connected through USB tethering:

```text
http://10.144.55.27:4000
```

The client must be on a network that can reach the laptop's selected address.

Actual accessibility also depends on:

- Windows Firewall rules.
- Network routing.
- Client network connectivity.
- Network isolation.
- Whether the server is listening on the required address family.

**Important:** Listening on `0.0.0.0` does not automatically make a server accessible from the public Internet. It also does not mean the server is listening on IPv6 interfaces.

---

## 15. Common Misunderstandings

### 1. A laptop has only one IP address.

Incorrect. A laptop can have multiple interfaces, each with one or more IP addresses.

### 2. Changing the connection method always creates a new IP address.

Incorrect. DHCP may assign the same address again, depending on the lease and network configuration.

### 3. Wi-Fi and Bluetooth use the same network interface.

Incorrect. Wi-Fi and Bluetooth PAN are different networking technologies and interfaces.

### 4. USB tethering is only for file transfers.

Incorrect. USB tethering can establish a network connection between a phone and laptop.

### 5. The operating system sends every packet through every active interface.

Incorrect. The operating system uses routing information to select an appropriate route and interface.

### 6. Every IP address beginning with 172 is private.

Incorrect. Only the range `172.16.0.0` through `172.31.255.255` belongs to the RFC 1918 private range.

### 7. Listening on 0.0.0.0 makes a server public.

Incorrect. It listens on local IPv4 interfaces. Public accessibility requires additional network reachability and configuration.

---

## 16. Knowledge Check

1. What is a network interface?
2. What is the purpose of a NIC?
3. What is the difference between physical and virtual network interfaces?
4. Why did the laptop receive different IP addresses through different connection methods?
5. What does DHCP do?
6. Explain the four steps of the DHCP DORA process.
7. What is the difference between a MAC address and an IP address?
8. What is the purpose of a default gateway?
9. How does Windows select a route when multiple interfaces are active?
10. What does `Get-NetAdapter` display?
11. What does `Get-NetIPConfiguration` display?
12. What is the difference between binding a Node.js server to `127.0.0.1` and `0.0.0.0`?

---

## 17. Key Takeaways

1. A network interface is the connection point through which a computer communicates with a network.
2. NIC stands for Network Interface Card.
3. Network interfaces can be physical or virtual.
4. Wi-Fi, Bluetooth and USB tethering use different networking technologies.
5. Each network interface can have its own IP configuration.
6. DHCP commonly assigns IP addresses and other network configuration.
7. A laptop can have multiple IP addresses simultaneously.
8. MAC addresses and IP addresses serve different networking purposes.
9. A default gateway provides a next-hop route when no more specific route matches.
10. Windows uses routing tables and route metrics to select network paths.
11. PowerShell provides commands for inspecting network interfaces and IP configuration.
12. Node.js server accessibility depends on the bind address, routing and firewall configuration.

---

## References

- [RFC 1918 — Address Allocation for Private Internets](https://www.rfc-editor.org/rfc/rfc1918)
- [RFC 2131 — Dynamic Host Configuration Protocol](https://www.rfc-editor.org/rfc/rfc2131)
- [Microsoft Learn — Get-NetAdapter](https://learn.microsoft.com/en-us/powershell/module/netadapter/get-netadapter)
- [Microsoft Learn — Get-NetIPConfiguration](https://learn.microsoft.com/en-us/powershell/module/nettcpip/get-netipconfiguration)
- [Microsoft Learn — Get-NetIPAddress](https://learn.microsoft.com/en-us/powershell/module/nettcpip/get-netipaddress)
- [Microsoft Learn — Get-NetRoute](https://learn.microsoft.com/en-us/powershell/module/nettcpip/get-netroute)
- [Node.js HTTP Documentation](https://nodejs.org/api/http.html)

---

## Practical Completion Checklist

- [x] Connected the laptop through Bluetooth tethering.
- [x] Inspected Bluetooth network configuration.
- [x] Connected the laptop through a mobile Wi-Fi hotspot.
- [x] Inspected Wi-Fi network configuration.
- [x] Connected the laptop through USB tethering.
- [x] Inspected USB network configuration.
- [x] Connected the laptop to the home Wi-Fi router.
- [x] Recorded IPv4 addresses, subnet masks and gateways.
- [x] Recorded speed-test results for all four methods.
- [x] Compared externally observed public IP addresses.
- [x] Observed physical and virtual network adapters.
- [ ] Tested a direct Ethernet cable connection (not performed because a cable was unavailable).

---

## Developer / Website Links

- **Developer:** ProCoderX
- **GitHub:** https://github.com/theprocoderx
- **Website:** https://procodrr.com
- **Portfolio:** https://procoderx.com
- **LinkedIn:** https://linkedin.com/in/procoderx

---

**Lesson Complete — What Are Network Interfaces?**
