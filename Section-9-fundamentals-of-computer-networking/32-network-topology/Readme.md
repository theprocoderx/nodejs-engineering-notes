# Lesson 32 — Network Topologies

## 1. Overview

A **network topology** describes how network devices (such as computers, switches, routers, servers, and access points) are arranged and connected within a network.

It defines the structure of a network and helps us understand:

- How network devices are interconnected.
- How data travels between devices.
- How communication links are organized.
- How network failures affect communication.
- How easily a network can be expanded.
- The cost and complexity of network infrastructure.

Network topology is generally classified into two categories:

1. **Physical Topology:** The actual physical arrangement of network devices, cables, ports, and connections.
2. **Logical Topology:** How data flows between devices and how they communicate, regardless of their physical arrangement.

---

## 2. Learning Objectives

By the end of this lesson, you should understand:

- What network topology is.
- The difference between physical and logical topology.
- The six major types of network topologies.
- How devices communicate in each topology.
- The advantages and disadvantages of each topology.
- How network failures affect different topologies.
- Where different topologies are used in real-world networks.
- How to investigate a network's structure using practical networking commands.

---

## 3. Physical vs Logical Topology

### 3.1 Physical Topology

Physical topology describes how network devices are physically connected.

It focuses on:

- Physical cables and wireless connections.
- Network switches and routers.
- Device locations and connections.
- Network ports and physical links.

**Example:**

In a typical Ethernet star topology, multiple computers connect to a central switch using individual Ethernet cables.

### 3.2 Logical Topology

Logical topology describes how data moves through a network and how devices communicate.

It focuses on:

- Data transmission paths.
- Communication between devices.
- Network access and forwarding behavior.
- Logical connections between network nodes.

**Important:** Physical and logical topologies do not always have to be identical.

For example, Ethernet devices connected through a central switch physically form a star topology. However, their communication is logically point-to-point over individual switched Ethernet links.

---

## 4. Types of Network Topologies

The six major network topologies are:

1. Star Topology
2. Bus Topology
3. Ring Topology
4. Mesh Topology
5. Tree Topology
6. Hybrid Topology

---

## 5. Star Topology

### 5.1 What Is Star Topology?

In a **star topology**, all network devices connect to a central networking device, usually an Ethernet switch.

The central device acts as the connection point through which devices communicate.

### 5.2 Diagram

```text
                  [Computer A]
                       |
                       |
[Computer B] ---- [Switch] ---- [Computer C]
                       |
                       |
                  [Computer D]
```

### 5.3 How Does It Work?

1. Each device establishes a separate physical connection to the central switch.
2. When a device sends data, the Ethernet frame reaches the switch.
3. The switch examines the destination MAC address.
4. It forwards the frame through the appropriate port based on its MAC address table.
5. The destination device receives the frame.

If the destination MAC address is unknown, the switch may flood the frame within the relevant VLAN, subject to normal switching rules.

### 5.4 Advantages

- Easy to install and manage.
- Easy to add or remove devices.
- Failure of one device's cable generally does not affect other devices.
- Fault isolation is relatively simple.
- Dedicated switch ports provide separate Ethernet links.
- Suitable for modern Ethernet LANs.

### 5.5 Disadvantages

- The central switch is a potential single point of failure.
- Requires more cabling than a traditional bus topology.
- Additional devices may require more switch ports.
- Network performance and capacity depend partly on the central switch.

### 5.6 Failure Scenarios

| Failure | Impact |
|---|---|
| One computer fails | Other devices continue communicating. |
| One Ethernet cable fails | The connected device loses that link. |
| One switch port fails | The device connected to that port may lose connectivity. |
| Central switch fails | Devices connected through it may lose communication with one another. |

### 5.7 Real-World Applications

- Home Ethernet networks.
- Office LANs.
- School and college networks.
- Small business networks.
- Modern switched Ethernet environments.

**Practical example:** When multiple computers connect to your home router's LAN ports, they commonly form a star-like physical arrangement.

---

## 6. Bus Topology

### 6.1 What Is Bus Topology?

In a **bus topology**, all network devices share a common communication cable known as the backbone.

Data travels along this shared communication medium, and connected devices can receive signals transmitted over it.

Traditional bus Ethernet networks used coaxial cable and terminators at both ends of the backbone.

### 6.2 Diagram

```text
[Terminator]                         [Terminator]
     |                                    |
=====+=========+=========+=========+======
               |         |         |
           [PC A]     [PC B]    [PC C]
```

### 6.3 How Does It Work?

1. Devices connect to a shared backbone cable.
2. A device transmits data over the shared medium.
3. The signal travels along the backbone.
4. Connected devices can observe the transmission.
5. The intended recipient processes the data addressed to it.
6. Terminators at both ends prevent signal reflections.

### 6.4 Advantages

- Requires less cable than some traditional topologies.
- Simple physical arrangement.
- Relatively inexpensive for small legacy networks.
- Does not require a central switch.

### 6.5 Disadvantages

- Backbone cable failure can disrupt the entire network.
- Network performance can degrade as shared-medium traffic increases.
- Fault isolation can be difficult.
- Adding devices can increase installation complexity.
- The cable has physical length and device-count limitations.
- Collisions can occur in traditional shared half-duplex Ethernet environments.

### 6.6 Failure Scenarios

| Failure | Impact |
|---|---|
| One connected device fails | Other devices may continue communicating. |
| One connection branch fails | The affected device may lose connectivity. |
| Main backbone cable breaks | Communication across the bus can be disrupted. |
| Terminator is missing or faulty | Signal reflections can cause communication problems. |

### 6.7 Real-World Applications

- Legacy coaxial Ethernet networks.
- Older computer networking environments.
- Some industrial communication systems use bus-based physical arrangements, although their protocols and implementations differ.

**Note:** Traditional bus Ethernet is largely obsolete in modern office and home LANs.

---

## 7. Ring Topology

### 7.1 What Is Ring Topology?

In a **ring topology**, each network device connects to two neighboring devices, creating a closed-loop communication structure.

Data travels around the ring according to the network's transmission mechanism.

### 7.2 Diagram

```text
          [Computer A]
           /        \
          /          \
 [Computer D]      [Computer B]
          \          /
           \        /
          [Computer C]
```

### 7.3 How Does It Work?

1. Each device connects to two neighboring devices.
2. A device sends data into the ring.
3. Data travels from one device to the next.
4. Intermediate devices forward the data according to the technology being used.
5. The destination receives the data.

Some ring technologies use token passing to control which device can transmit.

### 7.4 Advantages

- Predictable transmission behavior in token-based implementations.
- Can provide orderly access to a shared communication path.
- Each device has a defined position in the ring.
- Some implementations support redundant ring paths or recovery mechanisms.

### 7.5 Disadvantages

- A single link or device failure can disrupt a basic single-ring network.
- Adding or removing devices can interrupt communication in some implementations.
- Troubleshooting can be complex.
- Data may pass through multiple intermediate devices.
- Less common in modern general-purpose Ethernet LANs.

### 7.6 Failure Scenarios

| Failure | Impact |
|---|---|
| One device fails | A basic ring may be disrupted. |
| One link breaks | A basic single ring may lose its communication path. |
| Redundant ring protection activates | Traffic may continue through an alternate path, depending on the implementation. |

### 7.7 Real-World Applications

- Legacy Token Ring networks.
- Some industrial networks.
- Fiber-optic metropolitan and enterprise ring networks.
- Resilient network designs using ring protection mechanisms.

**Important:** Not every modern ring network behaves like a basic single ring. Industrial and carrier-grade implementations may use protection mechanisms to recover from link failures.

---

## 8. Mesh Topology

### 8.1 What Is Mesh Topology?

In a **mesh topology**, network devices are interconnected through multiple communication links.

This provides multiple possible paths for data transmission and can improve network redundancy.

Mesh topology has two main types:

1. Full Mesh Topology
2. Partial Mesh Topology

### 8.2 Full Mesh Topology

In a full mesh topology, every device has a direct connection to every other device.

**Diagram:**

```text
             [A]
            / | \
           /  |  \
          /   |   \
        [B]---|---[C]
          \   |   /
           \  |  /
            \ | /
             [D]
```

For a network with `n` devices, the number of direct links required in a full mesh is:

\[
\text{Links} = \frac{n(n-1)}{2}
\]

**Example:**

For four devices:

\[
\frac{4(4-1)}{2} = 6
\]

Therefore, six direct links are required.

### 8.3 Partial Mesh Topology

In a partial mesh topology, only selected devices have multiple direct connections.

Other devices may connect through fewer links.

**Diagram:**

```text
        [A]--------- [B]
         | \          |
         |  \         |
         |   \        |
        [C]--------- [D]
                     /
                    /
                  [E]
```

### 8.4 How Does It Work?

1. Devices have multiple communication links.
2. Network devices exchange traffic over available paths.
3. Routing or forwarding mechanisms determine the path.
4. If one link fails, an alternate path may be available.
5. Routing protocols or configured failover mechanisms can help redirect traffic.

### 8.5 Advantages

- High redundancy.
- Multiple communication paths.
- Improved fault tolerance.
- Can support high availability.
- A single link failure does not necessarily interrupt communication.

### 8.6 Disadvantages

- Expensive to install and maintain.
- Requires more cabling and network ports.
- Full mesh becomes increasingly complex as devices increase.
- Network configuration and troubleshooting can be more difficult.

### 8.7 Failure Scenarios

| Failure | Impact |
|---|---|
| One link fails | Traffic may use another available path. |
| One device fails | Other devices may continue communicating through remaining paths. |
| Multiple links fail | Network connectivity may be reduced or lost. |
| All paths to a destination fail | That destination becomes unreachable. |

### 8.8 Real-World Applications

- Data center networks.
- Enterprise WANs.
- Wireless mesh networks.
- High-availability network infrastructure.
- Router interconnections.

**Important:** Having multiple physical links does not automatically guarantee failover. Appropriate routing, switching, redundancy, and configuration mechanisms are also required.

---

## 9. Tree Topology

### 9.1 What Is Tree Topology?

A **tree topology** is a hierarchical network structure in which devices are arranged in parent-child relationships.

It commonly combines multiple star networks connected through a hierarchical backbone.

### 9.2 Diagram

```text
                   [Core Switch]
                         |
                +--------+--------+
                |                 |
          [Distribution A]  [Distribution B]
                |                 |
           +----+----+        +---+---+
           |         |        |       |
        [Switch]  [Switch] [Switch] [Switch]
           |         |        |       |
         PCs       PCs      PCs     PCs
```

### 9.3 How Does It Work?

1. A central or core device connects to distribution devices.
2. Distribution devices connect to access switches or network segments.
3. End devices connect to access switches.
4. Data travels through the appropriate hierarchy of devices.
5. Switches and routers forward traffic according to their configurations.

### 9.4 Advantages

- Supports hierarchical network organization.
- Easy to expand by adding branches.
- Suitable for large networks.
- Easier to organize departments and network segments.
- Fault isolation can be performed by identifying the affected branch.

### 9.5 Disadvantages

- Failure of an upper-level device can affect multiple downstream branches.
- Requires more networking equipment.
- Installation and maintenance can be expensive.
- Configuration can become complex in large networks.
- The design depends on the capacity and redundancy of higher-level devices.

### 9.6 Failure Scenarios

| Failure | Impact |
|---|---|
| One end device fails | Other devices continue working. |
| One access switch fails | Devices connected to that switch may lose connectivity. |
| One distribution switch fails | Multiple downstream network segments may be affected. |
| Core device fails | A large part of the network may become unavailable unless redundancy exists. |

### 9.7 Real-World Applications

- University networks.
- Large office networks.
- Enterprise LANs.
- Campus networks.
- Multi-floor building networks.

---

## 10. Hybrid Topology

### 10.1 What Is Hybrid Topology?

A **hybrid topology** combines two or more different network topologies within the same network.

For example, an organization may use star topology within individual departments and connect those departments through a hierarchical or partially meshed backbone.

### 10.2 Diagram

```text
              [Core Network]
                /        \
               /          \
         [Switch A]      [Switch B]
          /  |  \          /  |  \
        PC  PC  PC        PC  PC  PC
```

This example combines multiple star-shaped access networks with a central backbone.

### 10.3 How Does It Work?

1. Different network segments use suitable topology designs.
2. Networking devices connect those segments.
3. Data travels between segments through switches and routers.
4. The network uses the forwarding and routing mechanisms configured for each segment.
5. Redundant links may be added where availability is important.

### 10.4 Advantages

- Flexible network design.
- Suitable for large and complex networks.
- Can combine the strengths of different topologies.
- Supports network expansion.
- Allows redundancy to be introduced where required.

### 10.5 Disadvantages

- Can be expensive to design and implement.
- Requires careful planning.
- Troubleshooting can be complex.
- Network management may require specialized knowledge.
- Poor design can introduce bottlenecks or single points of failure.

### 10.6 Failure Scenarios

The impact depends on the topologies combined.

For example:

- A failed access switch may affect only its connected devices.
- A failed distribution device may affect an entire department.
- A failed core device may affect multiple network segments if no redundancy exists.

### 10.7 Real-World Applications

- Large enterprise networks.
- Corporate campuses.
- Data centers.
- University networks.
- Large organizational infrastructures.

---

## 11. Comparison of Network Topologies

| Topology | Structure | Main Advantage | Main Disadvantage |
|---|---|---|---|
| Star | Devices connect to a central device. | Easy management and fault isolation. | Central device failure affects connected devices. |
| Bus | Devices share one backbone cable. | Simple and inexpensive legacy design. | Backbone failure can disrupt the network. |
| Ring | Devices form a closed loop. | Predictable communication in some implementations. | Basic ring can be disrupted by a link failure. |
| Mesh | Devices have multiple interconnections. | Redundancy and alternative paths. | High cost and complexity. |
| Tree | Hierarchical branching structure. | Scalable organization. | Upper-level failures can affect many devices. |
| Hybrid | Combination of multiple topologies. | Flexible and adaptable design. | Complex planning and maintenance. |

---

## 12. Physical Topology vs Logical Topology — Key Differences

| Physical Topology | Logical Topology |
|---|---|
| Describes physical connections. | Describes data flow and communication. |
| Focuses on cables, ports, and devices. | Focuses on forwarding and transmission behavior. |
| Shows how devices are physically arranged. | Shows how devices communicate. |
| Can be inspected through cabling and network diagrams. | Requires understanding network protocols and configurations. |

**Example:**

A switched Ethernet LAN can physically use a star arrangement. Each device has an individual cable to a switch, while the switch forwards Ethernet frames based on destination MAC addresses.

---

## 13. Real-World Example — Understanding a Home Network

A typical home network may look like this:

```text
                   Internet
                      |
                  [ISP Network]
                      |
                  [Home Router]
                      |
                 [Ethernet Switch]
                  /      |      \
                 /       |       \
             [Laptop] [Desktop] [Access Point]
                                      |
                                 Wi-Fi Devices
```

This is a simplified example of an extended star or hierarchical star arrangement.

### Understanding the Components

| Component | Purpose |
|---|---|
| ISP Network | Provides internet connectivity. |
| Home Router | Connects the home network to the ISP network and performs routing. |
| Ethernet Switch | Connects wired devices within the LAN. |
| Access Point | Provides wireless network connectivity. |
| Laptop/Desktop | End devices that communicate over the network. |

**Note:** A home router often combines multiple functions, including routing, Ethernet switching, wireless access point functionality, NAT, and DHCP.

The exact physical topology depends on how the devices are connected.

---

## 14. Practical — Investigating Your Network on Windows

The following commands help inspect your local network and understand some of its connections.

### 14.1 Inspect Network Interfaces

```powershell
ipconfig /all
```

This displays:

- Network adapters.
- IPv4 and IPv6 addresses.
- Subnet masks.
- Default gateways.
- DNS servers.
- Physical MAC addresses.

### 14.2 Inspect the ARP Cache

```powershell
arp -a
```

This displays IPv4-to-MAC address mappings currently present in the ARP cache.

**Important:** ARP entries do not represent a complete list of all devices connected to your network. They show mappings learned or retained by your system.

### 14.3 Identify the Default Gateway

```powershell
ipconfig
```

Look for:

```text
Default Gateway . . . . . . . . : 192.168.31.1
```

The address above is an illustrative example. Your actual gateway may be different.

### 14.4 Trace the Route to a Destination

```powershell
tracert google.com
```

This displays the network-layer route toward the destination, subject to router responses and network filtering.

**Important:** `tracert` does not reveal the complete physical network topology. It helps identify responding Layer 3 hops.

### 14.5 Test Connectivity to Your Gateway

```powershell
ping 192.168.31.1
```

Replace the example address with your actual default gateway.

This tests IP connectivity to the gateway. A failed ping does not always indicate that the gateway is unavailable because ICMP may be blocked.

### 14.6 Inspect Active Network Connections

```powershell
netstat -ano
```

This displays active connections, listening ports, protocol information, and associated process IDs.

It is useful for understanding the endpoint connections maintained by your computer, but it does not reveal the entire physical topology.

---

## 15. Important Concepts and Common Misconceptions

### 15.1 Topology Does Not Determine the Network Protocol

Topology describes the arrangement of devices and links.

Protocols such as Ethernet, IP, TCP, and UDP define communication rules.

### 15.2 A Switch Does Not Automatically Mean a Complete Network Is Star-Shaped

Devices connected to one switch form a star-like physical arrangement around that switch.

However, larger networks may connect multiple switches in hierarchical or mesh-like structures.

### 15.3 Redundancy Does Not Automatically Guarantee High Availability

Multiple links provide alternative physical paths, but the network also needs suitable configuration and failover mechanisms.

### 15.4 Wireless Networks Can Have Different Topologies

A wireless network may use:

- Infrastructure mode, where clients communicate through an access point.
- Wireless mesh arrangements, where multiple nodes participate in forwarding traffic.
- Ad hoc communication, where devices communicate directly without a conventional access point.

### 15.5 Modern Networks Often Use Hybrid Designs

Real-world enterprise networks rarely follow only one simple topology.

They commonly combine star-shaped access networks, hierarchical switching, redundant backbone links, and routed connections.

---

## 16. Key Takeaways

- Network topology describes how devices and communication links are arranged.
- Physical topology describes actual physical connections.
- Logical topology describes how data flows through a network.
- Star topology is widely used in modern Ethernet LANs.
- Bus topology is associated mainly with legacy shared-medium networks.
- Ring topology connects devices in a closed loop.
- Mesh topology provides multiple communication paths.
- Tree topology organizes devices hierarchically.
- Hybrid topology combines multiple topology designs.
- Network redundancy and failover require appropriate configuration.
- Real-world networks commonly use a combination of topologies.

---

## 17. Knowledge Check

1. What is network topology?
2. What is the difference between physical and logical topology?
3. What is star topology, and why is it commonly used in Ethernet LANs?
4. What happens when the central switch fails in a basic star topology?
5. What is a backbone cable in bus topology?
6. Why are terminators used in traditional bus Ethernet?
7. How does ring topology connect network devices?
8. What is token passing?
9. What is the difference between full mesh and partial mesh topology?
10. How many direct connections are required for a full mesh of five devices?
11. What is the main advantage of mesh topology?
12. Why can a core-device failure affect a tree topology?
13. What is hybrid topology?
14. Can physical and logical topologies be different?
15. Which topology is commonly used in modern switched Ethernet LANs?
16. Does `arp -a` display every device connected to a network?
17. Does `tracert` reveal the complete physical network topology?
18. Why does redundancy not automatically guarantee high availability?
19. What type of topology might a typical home network use?
20. Why do large enterprise networks commonly use hybrid topologies?

---

## 18. Developer / Website Links

- **Developer:** ProCoderX
- **GitHub:** https://github.com/theprocoderx
- **LinkedIn:** https://www.linkedin.com/in/procoderx/
- **Website:** https://procoderx.com
- **Additional Learning Resource:** https://procodrr.com