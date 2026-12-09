# Lesson 06 — Important Networking Devices

Networking devices are the physical and logical components that allow computers, servers, smartphones, and other devices to communicate with each other and access networks such as the Internet.

In the previous lessons, we learned about the Internet, DNS, and the World Wide Web. Now we will look at the infrastructure that makes network communication possible.

For example, when you open a website on your laptop:

- Your laptop uses a Network Interface Card (NIC) to connect to a network.
- A Wi-Fi access point or switch connects your device to the local network.
- A router forwards traffic between different networks.
- A modem or ONT provides the connection to your Internet Service Provider (ISP).
- A firewall controls which network traffic is allowed or blocked.

Let's understand each device, its purpose, and how the devices work together.

---

## 1. What Are Networking Devices?

Networking devices are hardware components that connect devices, transmit data, forward network traffic, and manage communication between networks.

They perform different responsibilities, such as:

- Connecting computers and other devices.
- Forwarding data between devices.
- Connecting separate networks.
- Providing wireless connectivity.
- Extending network coverage.
- Controlling and securing network traffic.

A typical home network may contain several of these devices, sometimes combined into one physical box.

---

## 2. Network Interface Card (NIC)

A **NIC (Network Interface Card)** is the hardware interface that enables a computer or other device to connect to a network.

A computer cannot communicate directly over Ethernet or Wi-Fi without a suitable network interface.

A NIC may be:

- An Ethernet interface (wired).
- A Wi-Fi interface (wireless).
- A USB network adapter.
- An integrated network interface on a motherboard.

### How does a NIC work?

Suppose your laptop connects to your home router using Wi-Fi.

1. Your laptop's Wi-Fi adapter communicates with the wireless access point.
2. The network interface sends and receives network frames.
3. The operating system uses the network interface to communicate through the network protocol stack.
4. Incoming data is delivered to the appropriate software and applications.

### MAC address

A network interface typically has a MAC address used for communication at the data-link layer.

Example:

```text
00:1A:2B:3C:4D:5E
```

A MAC address identifies a network interface at Layer 2 within the relevant local network technology. It is different from an IP address.

| MAC address                                                  | IP address                                              |
| :----------------------------------------------------------- | :------------------------------------------------------ |
| Used at the data-link layer.                                 | Used at the network layer.                              |
| Identifies a network interface for local link communication. | Identifies a network interface's network-layer address. |
| Typically associated with the NIC.                           | Can change depending on the network configuration.      |
| Example: `00:1A:2B:3C:4D:5E`                                 | Example: `192.168.1.10`                                 |

### Practical example on Windows

Open Command Prompt or Git Bash and run:

```bash
ipconfig /all
```

Look for:

```text
Wireless LAN adapter Wi-Fi:

   Physical Address. . . . . . : 00-1A-2B-3C-4D-5E
   IPv4 Address. . . . . . . . : 192.168.1.10
```

The physical address is the MAC address; the IPv4 address is the IP address assigned to that interface.

A device may have multiple NICs, such as Ethernet and Wi-Fi, each with its own interface address.

---

## 3. Hub

A **hub** is a basic networking device that connects multiple Ethernet devices and repeats incoming signals to all other ports.

A hub operates at **OSI Layer 1 — Physical Layer**.

### How does a hub work?

Suppose four computers are connected to a hub:

```text
       Computer A
           |
       Computer B
           |
       +-------+
       |  HUB  |
       +-------+
        |  |  |
        C  D  E
```

If Computer A sends data to Computer C:

1. The hub receives the electrical signal.
2. It repeats the signal through its other ports.
3. Computers B, C, D, and E receive the transmitted signal.
4. The intended recipient processes the frame; other devices discard it if it is not addressed to them.

### Limitations of a hub

- It forwards traffic to all other ports.
- All connected devices share the available bandwidth.
- It does not learn MAC addresses.
- It does not intelligently forward frames to specific destinations.
- Simultaneous transmissions can cause collisions in traditional shared Ethernet environments.

> **Important:** Hubs are largely obsolete in modern Ethernet networks. Switches replaced them because switches forward frames more intelligently.

---

## 4. Switch

A **switch** connects multiple devices within a Local Area Network (LAN) and forwards Ethernet frames to the appropriate destination port.

A typical Ethernet switch operates at **OSI Layer 2 — Data Link Layer**.

Unlike a hub, a switch learns MAC addresses and uses them to make forwarding decisions.

### How does a switch work?

Imagine three computers connected to a switch:

```text
 Computer A       Computer B
      |                |
      +-------+--------+
              |
          +--------+
          | SWITCH |
          +--------+
              |
          Computer C
```

Suppose Computer A wants to send data to Computer C.

The switch:

1. Receives the Ethernet frame from Computer A.
2. Reads its source MAC address.
3. Learns which port is associated with that source MAC address.
4. Checks the destination MAC address against its MAC address table.
5. Forwards the frame through the port associated with Computer C.

If the destination MAC address is unknown, the switch generally floods the frame through the other ports in the same VLAN, except the port on which it arrived.

### MAC address table

A switch maintains a table that maps MAC addresses to ports.

Example:

| MAC address         | Switch port |
| :------------------ | :---------- |
| `AA:AA:AA:AA:AA:01` | Port 1      |
| `BB:BB:BB:BB:BB:02` | Port 2      |
| `CC:CC:CC:CC:CC:03` | Port 3      |

When the switch receives a frame destined for `CC:CC:CC:CC:CC:03`, it can forward it through Port 3 instead of broadcasting it to every connected device.

### Why are switches important?

- Connect computers, printers, servers, and other wired devices.
- Reduce unnecessary traffic compared with hubs.
- Support communication within a LAN.
- Allow network expansion by adding more ports.
- Managed switches can support VLANs, monitoring, and other network-management features.

**Real-world example:** Offices commonly use switches to connect desktop computers, printers, servers, and wireless access points.

---

## 5. Router

A **router** connects different IP networks and forwards packets between them using routing information.

A router primarily operates at **OSI Layer 3 — Network Layer**.

This is one of the most important networking devices because it allows devices on one network to communicate with devices on another network.

### Why do we need a router?

Consider two separate networks:

- Home network: `192.168.1.0/24`
- Another network: `192.168.2.0/24`

A device in the first network cannot directly deliver an Ethernet frame to a device on the second network. It needs a router to forward IP packets between the networks.

### How does a router work?

Suppose your laptop wants to access a server on the Internet.

1. Your laptop checks whether the destination IP address belongs to its local subnet.
2. If the destination is outside the local subnet, the laptop sends the packet to its default gateway.
3. The router receives the packet.
4. It examines the destination IP address.
5. It checks its routing table to determine the next hop or outgoing interface.
6. It forwards the packet toward the destination network.

Simplified example:

```text
Home Laptop
192.168.1.10
      |
      | Local Network
      |
+------------------+
|      ROUTER      |
|  LAN: 192.168.1.1|
|  WAN: ISP network|
+------------------+
      |
      | Internet
      |
 Remote Web Server
```

### What is a routing table?

A routing table contains information that helps a router decide where to forward packets.

For example, a simplified routing table might look like this:

| Destination network | Next hop / interface |
| :------------------ | :------------------- |
| `192.168.1.0/24`    | LAN interface        |
| `10.0.0.0/8`        | Another router       |
| `0.0.0.0/0`         | ISP/default route    |

The `0.0.0.0/0` entry is the default route for IPv4. It is used when no more specific route matches the destination.

### Other common router functions

Home routers often provide several additional functions:

- **NAT:** Translates private IPv4 addresses to a public IPv4 address for Internet access.
- **DHCP:** Assigns IP configuration to devices automatically.
- **Firewall:** Filters network traffic according to configured rules.
- **Wi-Fi:** Provides wireless connectivity when an access point is integrated.
- **DNS forwarding:** Forwards clients' DNS queries to an upstream resolver.

These are additional functions, not the fundamental definition of a router.

> **Important distinction:** A switch primarily forwards Ethernet frames within a LAN using MAC addresses. A router forwards IP packets between networks using IP addresses and routing tables.

---

## 6. Modem

A **modem (Modulator-Demodulator)** provides communication over a particular access medium by converting or adapting signals between the customer's equipment and the ISP's network technology.

The word modem comes from:

- **Modulator.**
- **Demodulator.**

Traditionally, modems modulate digital information into signals suitable for transmission over a communication medium and demodulate received signals back into digital information.

Modern broadband modems support technologies such as cable Internet.

### How does a modem work?

Consider a cable broadband connection:

1. Your home router or computer sends digital data toward the modem.
2. The modem adapts the data for transmission over the cable network.
3. The ISP's network receives and processes the signal.
4. Incoming data travels back through the same access infrastructure.

The precise technology depends on the ISP and connection type.

### Modem vs Router

| Modem                                                      | Router                                           |
| :--------------------------------------------------------- | :----------------------------------------------- |
| Provides access through an ISP's communication technology. | Connects and routes traffic between IP networks. |
| Interfaces with the access network.                        | Makes packet-forwarding decisions.               |
| Does not necessarily provide LAN routing.                  | May provide LAN connectivity, NAT, and DHCP.     |

> **Important:** A modem and router are different functional roles, but many home broadband devices combine them into a single physical unit.

---

## 7. Optical Network Terminal (ONT)

An **ONT (Optical Network Terminal)** is a device used in fiber-optic access networks to terminate the optical connection at the customer's premises and provide an interface for customer equipment.

If your ISP provides fiber broadband, you may have an ONT instead of a traditional cable modem.

### How does an ONT work?

A simplified fiber connection looks like this:

```text
ISP Fiber Network
       |
       | Optical Fiber
       |
      ONT
       |
       | Ethernet
       |
    Router
       |
       | Wi-Fi / Ethernet
       |
  Your Devices
```

The ONT converts between the optical access network and the electrical Ethernet interface used by your router or other customer equipment.

### Modem vs ONT

| Modem                                                            | ONT                                                   |
| :--------------------------------------------------------------- | :---------------------------------------------------- |
| Used with access technologies such as cable or DSL.              | Used with fiber-optic access networks.                |
| Interfaces with the relevant cable or telephone-line technology. | Terminates the optical fiber connection.              |
| Provides the corresponding access-network interface.             | Usually provides Ethernet connectivity to the router. |

An ONT is often casually called a fiber modem, although it performs a specific optical-network termination role.

---

## 8. Wireless Access Point (WAP)

A **wireless access point (AP)** allows Wi-Fi devices to connect to a wired local area network using radio communication.

A wireless access point typically operates at the **physical and data-link layers** of the OSI model.

### How does an access point work?

Suppose your laptop connects to an office Wi-Fi network.

1. The laptop detects the Wi-Fi network.
2. It associates with the wireless access point.
3. The access point receives wireless frames.
4. It bridges the wireless traffic to the wired LAN.
5. Traffic can then travel through switches and routers toward its destination.

Simplified diagram:

```text
Laptop       Smartphone
   \             /
    \   Wi-Fi   /
     \         /
  +----------------+
  | Access Point   |
  +----------------+
          |
       Ethernet
          |
       Switch
          |
        Router
          |
       Internet
```

### Access Point vs Router

| Access Point                                | Router                                         |
| :------------------------------------------ | :--------------------------------------------- |
| Provides wireless access to a network.      | Connects different IP networks.                |
| Bridges wireless clients to the LAN.        | Routes packets between networks.               |
| Does not inherently require routing or NAT. | Commonly performs routing and may provide NAT. |

A home Wi-Fi router often contains both a router and a wireless access point, which is why these terms are sometimes confused.

---

## 9. Repeater

A **repeater** regenerates or retransmits signals to extend the reach of a network connection.

A repeater is generally associated with **OSI Layer 1 — Physical Layer**.

### Why do we need a repeater?

Network signals have limitations. As signals travel through a medium, they can become weaker or distorted.

For example, a Wi-Fi signal may be weak in a room far away from the router.

A wireless repeater can receive the wireless signal and retransmit it to extend coverage.

```text
        Main Router
             |
        Wi-Fi Signal
             |
          Repeater
             |
      Extended Coverage
             |
       Remote Device
```

### Limitations

- A repeater does not perform IP routing simply by repeating a signal.
- Wireless repeaters may reduce available throughput, depending on their radio design and configuration.
- Placement matters: the repeater must receive a sufficiently strong signal to extend coverage effectively.

Modern mesh Wi-Fi systems often provide a more coordinated alternative to basic repeaters.

---

## 10. Gateway

A **gateway** is a device or system that connects networks or systems and may translate between different protocols or communication environments.

The term gateway has more than one meaning in networking.

### Default gateway

In a typical home network, the default gateway is the router interface that a device uses to send packets to destinations outside its local network.

Example:

```text
Laptop IP:          192.168.1.10
Subnet mask:        255.255.255.0
Default gateway:    192.168.1.1
```

When the laptop wants to access a remote Internet server, it sends the packet to `192.168.1.1`.

### Protocol gateway

In another context, a gateway can connect systems that use different protocols or communication formats.

For example, an industrial IoT gateway may collect data from sensors using one protocol and forward it to a cloud platform using another.

> **Remember:** A router can act as a default gateway. However, not every gateway is necessarily a traditional IP router.

---

## 11. Firewall

A **firewall** monitors and controls network traffic according to configured security rules.

A firewall helps protect devices and networks from unauthorized or unwanted network communication.

It can operate as:

- A hardware appliance.
- Software running on a server or computer.
- A feature integrated into a router.
- A cloud-based network security service.

### How does a firewall work?

Suppose a company allows employees to access its web server over HTTPS but blocks unwanted inbound connections.

A firewall can enforce rules such as:

| Traffic                     | Example policy                                |
| :-------------------------- | :-------------------------------------------- |
| Inbound TCP port `443`      | Allow                                         |
| Inbound TCP port `22`       | Restrict to authorized administration sources |
| Unwanted inbound traffic    | Block                                         |
| Authorized outbound traffic | Allow according to policy                     |

Firewalls can filter traffic using different criteria, including:

- Source and destination IP addresses.
- Source and destination ports.
- Protocols such as TCP and UDP.
- Connection state.
- Application-level information in more advanced firewalls.

### Types of firewalls

1. **Packet-filtering firewall:** Evaluates packets against rules such as IP addresses, protocols, and ports.
2. **Stateful firewall:** Tracks connection state and makes filtering decisions based on whether traffic belongs to an established or permitted connection.
3. **Next-generation firewall (NGFW):** May include application awareness, intrusion prevention, and other advanced security capabilities.

### Why is a firewall important for Node.js developers?

Suppose you build a Node.js API that listens on port `3000`.

Your application may be running correctly, but external devices cannot connect because the firewall blocks inbound traffic.

Understanding firewall rules helps you diagnose connection problems without unnecessarily disabling network security.

---

## 12. Bridge

A **bridge** connects separate LAN segments and forwards frames between them based on MAC addresses.

A traditional network bridge operates at **OSI Layer 2 — Data Link Layer**.

### How does a bridge work?

Imagine two LAN segments that need to communicate:

```text
 LAN Segment A                 LAN Segment B

 Computer A                    Computer C
      |                             |
      |                             |
   +------+                      +------+
   |      |                      |      |
   +------+                      +------+
       \                            /
        \                          /
         +------------------------+
         |     Network Bridge     |
         +------------------------+
```

A bridge:

1. Receives Ethernet frames.
2. Learns source MAC addresses and the segments where they are located.
3. Examines destination MAC addresses.
4. Forwards frames to the appropriate segment when necessary.
5. Filters traffic that does not need to cross the bridge.

### Bridge vs Switch

A traditional bridge and an Ethernet switch perform similar Layer 2 forwarding functions.

A switch can be understood as a multiport bridge. Modern switches provide many more ports and additional management capabilities.

---

## 13. Quick Comparison of Networking Devices

| Device           | Main responsibility                      | Typical OSI layer                |
| :--------------- | :--------------------------------------- | :------------------------------- |
| **NIC**          | Connects a device to a network           | Layer 1 and 2                    |
| **Hub**          | Repeats signals to other ports           | Layer 1                          |
| **Switch**       | Forwards frames using MAC addresses      | Layer 2                          |
| **Router**       | Routes packets between IP networks       | Layer 3                          |
| **Modem**        | Interfaces with an ISP access technology | Depends on technology            |
| **ONT**          | Terminates fiber-optic access            | Physical and data-link functions |
| **Access Point** | Connects wireless clients to a LAN       | Layers 1 and 2                   |
| **Repeater**     | Regenerates or retransmits signals       | Layer 1                          |
| **Gateway**      | Connects networks or systems             | Depends on function              |
| **Firewall**     | Filters network traffic                  | Depends on firewall type         |
| **Bridge**       | Connects LAN segments                    | Layer 2                          |

> OSI layers are simplified classifications. Real devices can perform multiple functions across multiple layers.

---

## 14. How Do These Devices Work Together in a Home Network?

Suppose you have:

- One laptop.
- One smartphone.
- One Wi-Fi router.
- One fiber ONT.
- One Internet connection from an ISP.

Your network may look like this:

```text
                 INTERNET
                    |
                    |
              ISP Network
                    |
                    |
              Optical Fiber
                    |
                    v
              +-----------+
              |    ONT    |
              +-----------+
                    |
                 Ethernet
                    |
                    v
              +-----------+
              |  ROUTER   |
              |           |
              | DHCP      |
              | NAT       |
              | Firewall  |
              | Wi-Fi AP  |
              +-----------+
                 /     \
                /       \
             Wi-Fi     Wi-Fi
              /           \
             v             v
         +--------+    +----------+
         | Laptop |    | Smartphone|
         +--------+    +----------+
```

This is a simplified home fiber setup. Some ISPs provide an integrated ONT-router device, so you may not see two separate boxes.

### What happens when your laptop accesses a website?

Let's assume your laptop opens:

```text
[https://www.example.com](https://www.example.com)
```

1. The laptop's NIC sends network traffic through its Wi-Fi connection.
2. The router acts as the laptop's default gateway.
3. DNS resolution obtains an IP address for the website's hostname.
4. The router forwards traffic toward the ISP network.
5. The ISP routes traffic through the Internet toward the destination.
6. The destination server receives the request and sends a response.
7. The response returns through the network to your laptop.

This connects the topics from our previous lessons:

- **Lesson 02:** Computer networking.
- **Lesson 03:** The Internet.
- **Lesson 04:** DNS.
- **Lesson 05:** The World Wide Web.
- **Lesson 06:** Networking devices.

---

## 15. Practical: Explore Your Own Network on Windows

You can identify several networking components and configuration details on your own computer.

Open Command Prompt or Git Bash.

### Experiment 1 — Identify your network interfaces

```bash
ipconfig /all
```

Observe:

- Network adapter names.
- Physical (MAC) addresses.
- IPv4 and IPv6 addresses.
- Subnet masks.
- Default gateways.
- DHCP configuration.
- DNS servers.

You may see separate interfaces for Wi-Fi, Ethernet, Bluetooth, VPNs, and virtual networking.

### Experiment 2 — Find your default gateway

```bash
ipconfig
```

Look for:

```text
Default Gateway . . . . . . : 192.168.1.1
```

This is typically your router's LAN address in a home network. The address may be different depending on your router's configuration.

### Experiment 3 — Inspect your routing table

```bash
route print
```

This displays the computer's routing table.

Look for the IPv4 route:

```text
0.0.0.0          0.0.0.0          192.168.1.1
```

This represents a default route through the gateway `192.168.1.1`, assuming that is the address assigned in your network.

### Experiment 4 — Inspect the ARP cache

```bash
arp -a
```

ARP (Address Resolution Protocol) helps resolve IPv4 addresses to MAC addresses on a local network.

You may see entries resembling:

```text
Internet Address      Physical Address
192.168.1.1           aa-bb-cc-dd-ee-ff
192.168.1.10          11-22-33-44-55-66
```

These entries can help you understand how devices discover the link-layer addresses needed for local IPv4 communication.

### Experiment 5 — Test connectivity to your router

Use the default gateway address you found earlier:

```bash
ping 192.168.1.1
```

A successful response indicates that your computer can reach that address and receive ICMP Echo Replies.

A failed ping does not necessarily mean the router is unavailable; firewall rules or ICMP filtering may block responses.

### What should you record in your notes?

| Information                    | Command            |
| :----------------------------- | :----------------- |
| Network adapters and addresses | `ipconfig /all`    |
| Default gateway                | `ipconfig`         |
| Routing table                  | `route print`      |
| ARP cache                      | `arp -a`           |
| Connectivity test              | `ping 192.168.1.1` |

> **Security Note:** Do not share your complete `ipconfig /all` output publicly without reviewing it first. It may contain network identifiers and other configuration details.
