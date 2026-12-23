# Lesson 32 — Network Topologies: Knowledge Check Answers

### 1. What is network topology?

Network topology refers to the arrangement of network devices and communication links within a network.

It describes how devices are interconnected and how data travels between them.

### 2. What is the difference between physical and logical topology?

- **Physical topology:** Describes the actual physical arrangement of devices, cables, ports, and connections.
- **Logical topology:** Describes how data flows between devices and how they communicate, regardless of their physical arrangement.

### 3. What is star topology, and why is it commonly used in Ethernet LANs?

Star topology is a network arrangement in which every device connects to a central networking device, usually an Ethernet switch.

It is commonly used because:

- Devices have individual connections to the switch.
- Adding or removing devices is relatively easy.
- A single device or cable failure generally does not affect other devices.
- Troubleshooting and fault isolation are straightforward.

### 4. What happens when the central switch fails in a basic star topology?

If the central switch fails, devices connected through that switch generally lose communication with one another.

The central switch is a potential single point of failure unless redundancy is implemented.

### 5. What is a backbone cable in bus topology?

A backbone cable is the main shared communication cable to which all network devices connect in a bus topology.

It carries signals between connected devices.

### 6. Why are terminators used in traditional bus Ethernet?

Terminators are installed at both ends of the backbone cable to absorb electrical signals and prevent signal reflections.

Without proper termination, reflected signals can interfere with communication and cause network problems.

### 7. How does ring topology connect network devices?

Ring topology connects each device to two neighboring devices, forming a closed communication loop.

Data travels from one device to another around the ring until it reaches its destination.

### 8. What is token passing?

Token passing is a network access-control mechanism in which a special control frame called a **token** circulates among devices.

A device must receive the token before transmitting data. After transmission, it releases or passes the token to another device.

This helps control access to the shared communication medium and avoid transmission collisions in token-based networks.

### 9. What is the difference between full mesh and partial mesh topology?

- **Full Mesh:** Every device has a direct connection to every other device.
- **Partial Mesh:** Only selected devices have multiple direct connections. Other devices have fewer connections and may communicate through intermediate devices.

Full mesh provides more direct paths but requires more connections and is generally more expensive.

### 10. How many direct connections are required for a full mesh of five devices?

The formula is:

\[
\text{Links} = \frac{n(n-1)}{2}
\]

Where `n` represents the number of devices.

For five devices:

\[
\text{Links} = \frac{5(5-1)}{2}
\]

\[
= \frac{5 \times 4}{2}
\]

\[
= 10
\]

**Answer: 10 direct connections.**

### 11. What is the main advantage of mesh topology?

The main advantage is **redundancy**.

Multiple communication paths can allow data to reach its destination even when an individual link fails.

However, appropriate routing and failover mechanisms must be configured to use alternative paths.

### 12. Why can a core-device failure affect a tree topology?

Tree topology uses a hierarchical structure in which lower-level devices depend on upper-level devices for connectivity.

If a core device fails, multiple downstream branches may lose communication with other network segments.

Redundant core devices and links can reduce this risk.

### 13. What is hybrid topology?

Hybrid topology combines two or more different network topologies within the same network.

For example, an organization may use star topology within individual departments and connect those departments through a hierarchical or partially meshed backbone.

### 14. Can physical and logical topologies be different?

Yes.

Physical topology describes how devices are physically connected, whereas logical topology describes how data flows between them.

**Example:** A switched Ethernet LAN can have a physical star arrangement, while its Ethernet communication uses individual point-to-point links between end devices and the switch.

### 15. Which topology is commonly used in modern switched Ethernet LANs?

**Star topology** is commonly used in modern switched Ethernet LANs.

Each device connects to a central Ethernet switch through an individual physical link.

Larger networks often combine multiple star arrangements into hierarchical or hybrid topologies.

### 16. Does `arp -a` display every device connected to a network?

No.

The `arp -a` command displays IPv4-to-MAC address mappings currently available in the local computer's ARP cache.

It does not guarantee that every device connected to the network will appear in the output.

A device may be missing if the computer has not recently communicated with it or learned its MAC address.

### 17. Does `tracert` reveal the complete physical network topology?

No.

The `tracert` command identifies responding Layer 3 routing hops along a path toward a destination.

It does not reveal:

- Every switch along the path.
- All physical cables and connections.
- Every device within each network.
- The complete physical network layout.

It is a tool for investigating IP routing paths, not for discovering complete physical topology.

### 18. Why does redundancy not automatically guarantee high availability?

Redundancy provides additional devices or communication paths, but those resources must be configured correctly.

High availability also depends on:

- Automatic failure detection.
- Routing and switching configuration.
- Failover mechanisms.
- Device reliability.
- Power redundancy.
- Proper testing and monitoring.

Without suitable failover mechanisms, a network may have redundant links that are not actually used when a failure occurs.

### 19. What type of topology might a typical home network use?

A typical home network commonly uses a **star topology** or an extended star arrangement.

For example:

```text
                 Internet
                    |
                [Router]
                    |
               [Switch]
              /    |    \
         [Laptop] [PC] [Access Point]
                           |
                      Wi-Fi Devices
```

The router or switch acts as a central connection point.

The exact arrangement depends on the home's networking equipment and connections.

### 20. Why do large enterprise networks commonly use hybrid topologies?

Large enterprise networks combine different topologies to meet their requirements for scalability, performance, redundancy, and manageability.

For example:

- Star topology connects end devices within departments.
- Tree topology organizes access and distribution switches hierarchically.
- Mesh or partially meshed connections provide redundant paths between important network devices.

Combining these designs allows organizations to build flexible networks that can grow while maintaining availability and performance.

---

## Final Takeaway

Network topology explains how network devices and communication links are arranged. Understanding physical and logical topology helps network engineers design, troubleshoot, expand, and maintain reliable networks.

Remember:

- **Star:** Central connection point.
- **Bus:** Shared backbone cable.
- **Ring:** Closed communication loop.
- **Mesh:** Multiple communication paths.
- **Tree:** Hierarchical structure.
- **Hybrid:** Combination of multiple topologies.
