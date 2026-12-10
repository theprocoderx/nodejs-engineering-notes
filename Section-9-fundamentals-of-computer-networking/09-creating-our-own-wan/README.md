# Lesson 09 — Creating Our Own WAN

In Lesson 08, we created a Local Area Network (LAN) using your laptop and mobile phone's Wi-Fi hotspot. We connected both devices and accessed a webpage hosted on your laptop without using an Internet connection.

Now we will move one level further.

In this lesson, we will understand how to connect two separate LANs to create a Wide Area Network (WAN).

The central question is:

> If two computers belong to different local networks, how can they communicate with each other?

---

## 1. What is a WAN?

A **Wide Area Network (WAN)** is a network that connects multiple geographically separated networks over a larger area.

For example:

- A company has an office in Delhi.
- The same company has another office in Mumbai.
- Both offices have their own LAN.
- Employees in Delhi need to access resources hosted in Mumbai.
- A WAN provides connectivity between these two office networks.

A WAN does not necessarily mean the public Internet.

A company can build a private WAN using dedicated connections, leased lines, or other service-provider technologies.

The Internet is a global network of interconnected networks. It can also be used to connect geographically separated LANs.

---

## 2. Understand the difference between LAN and WAN

| Feature             | LAN                              | WAN                                         |
| :------------------ | :------------------------------- | :------------------------------------------ |
| **Full form**       | Local Area Network               | Wide Area Network                           |
| **Coverage**        | Limited geographical area        | Large geographical area                     |
| **Connects**        | Devices within a local network   | Multiple networks                           |
| **Typical devices** | Switches, access points          | Routers, provider equipment                 |
| **Ownership**       | Often one person or organization | Often involves multiple providers           |
| **Example**         | Home or office network           | Company network connecting Delhi and Mumbai |

> **Remember:** A WAN is not simply a bigger LAN. Its main purpose is to connect separate networks.

---

## 3. What equipment is required to create a WAN?

Let's understand the main components.

1. **Router:** Connects different IP networks and forwards packets between them using routing tables.
2. **Switch:** Connects computers and other devices within an individual LAN.
3. **Transmission medium:** Fiber-optic cables, Ethernet, wireless links, or other technologies carry network traffic between locations.
4. **Modem or provider termination equipment:** Provides the interface to the service provider's access technology when required.
5. **End devices:** Computers, servers, printers, and other devices that communicate across the WAN.

The exact equipment depends on the WAN technology being used.

---

## 4. How do two separate LANs communicate?

Let's build a theoretical network with two offices.

Imagine:

- **Office A — Delhi:** Computer A, Switch A, Router A, Network: `192.168.10.0/24`
- **Office B — Mumbai:** Computer B, Switch B, Router B, Network: `192.168.20.0/24`

The routers are connected through a WAN link.

Our network topology:

```text
                 OFFICE A
                   Delhi

             Computer A
          192.168.10.10
                   |
                 Switch
                   |
                Router A
             192.168.10.1
                   |
             WAN Connection
              10.0.0.0/30
                   |
                Router B
             192.168.20.1
                   |
                 Switch
                   |
             Computer B
          192.168.20.10

                 OFFICE B
                  Mumbai
```

The two offices have separate LANs, but their routers provide a path between them.

---

## 5. Understand the IP addressing

This is an important concept.

We need three separate IP networks:

| Network   | Purpose               | Address           |
| :-------- | :-------------------- | :---------------- |
| **LAN A** | Delhi office          | `192.168.10.0/24` |
| **WAN**   | Router-to-router link | `10.0.0.0/30`     |
| **LAN B** | Mumbai office         | `192.168.20.0/24` |

Let's assign IP addresses to each interface.

| Device         | Interface       | IP address         |
| :------------- | :-------------- | :----------------- |
| **Router A**   | LAN             | `192.168.10.1/24`  |
| **Router A**   | WAN             | `10.0.0.1/30`      |
| **Router B**   | WAN             | `10.0.0.2/30`      |
| **Router B**   | LAN             | `192.168.20.1/24`  |
| **Computer A** | Network adapter | `192.168.10.10/24` |
| **Computer B** | Network adapter | `192.168.20.10/24` |

Why are we using different networks? Because each LAN must have its own network address. The router uses the destination IP address to determine where packets should go.

The `/30` WAN subnet provides two usable IPv4 addresses, which is sufficient for this point-to-point example.

---

## 6. How does a router know where to send packets?

This is where routing becomes important.

A router maintains a routing table containing information about reachable networks and the next hop or outgoing interface.

For example:

- **Router A** needs to know: To reach `192.168.20.0/24`, send the packet to Router B through `10.0.0.2`.
- **Router B** needs the opposite information: To reach `192.168.10.0/24`, send the packet to Router A through `10.0.0.1`.

This is called **static routing** when an administrator manually configures the routes.

A simplified routing table looks like this:

**Router A**

| Destination network | Next hop           |
| :------------------ | :----------------- |
| `192.168.10.0/24`   | Directly connected |
| `10.0.0.0/30`       | Directly connected |
| `192.168.20.0/24`   | `10.0.0.2`         |

**Router B**

| Destination network | Next hop           |
| :------------------ | :----------------- |
| `192.168.20.0/24`   | Directly connected |
| `10.0.0.0/30`       | Directly connected |
| `192.168.10.0/24`   | `10.0.0.1`         |

Without a valid route in the appropriate direction, communication between the two LANs may fail.

---

## 7. What happens when Computer A sends data to Computer B?

Suppose Computer A wants to communicate with:

```text
192.168.20.10
```

The communication process is:

### Packet journey across the WAN

1. **Computer A checks the destination:** It determines that `192.168.20.10` is outside its own subnet.
2. **Computer A sends the packet to its default gateway:** The default gateway is Router A at `192.168.10.1`.
3. **Router A checks its routing table:** It finds a route to `192.168.20.0/24` through Router B.
4. **The packet crosses the WAN link:** Router A forwards the packet to Router B.
5. **Router B receives the packet:** It recognizes `192.168.20.0/24` as a directly connected network.
6. **Router B forwards the packet to Computer B:** The destination computer receives the packet.
7. **The response travels back:** Router B and Router A must also have routes for the return journey.

The important concept is that routers forward packets between networks. Switches handle local network delivery.

---

## 8. Practical experiment: Create our own WAN without Internet

Now let's move from theory to a practical simulation.

We will use **Cisco Packet Tracer** to create two LANs connected by two routers.

### Why use a network simulator?

Your previous experiment used your phone hotspot to create one LAN. But creating a WAN requires connecting separate IP networks through routers.

Packet Tracer lets us simulate this topology without requiring:

- An Internet connection.
- Two physical routers.
- Two physical switches.
- Two separate office locations.
- A service-provider subscription.

### Step 1: Install or open Cisco Packet Tracer

You can find the official software and learning resources through Cisco Networking Academy. You may need a Cisco Networking Academy account to access the software.

### Step 2: Create the topology

Place these devices in the workspace:

| Device     | Quantity |
| :--------- | :------- |
| **Router** | 2        |
| **Switch** | 2        |
| **PC**     | 2        |

Connect them:

```text
PC0 ─── Switch0 ─── Router0
                         |
                      WAN Link
                         |
PC1 ─── Switch1 ─── Router1
```

For the WAN link, use router interfaces supported by the router models you select. Ethernet point-to-point links are sufficient for this learning simulation; a serial connection is another traditional WAN simulation option.

### Step 3: Assign PC IP addresses

Configure **PC0**:

```text
IP Address:      192.168.10.10
Subnet Mask:     255.255.255.0
Default Gateway: 192.168.10.1
```

Configure **PC1**:

```text
IP Address:      192.168.20.10
Subnet Mask:     255.255.255.0
Default Gateway: 192.168.20.1
```

### Step 4: Configure router interfaces

The following is an illustrative Cisco IOS configuration. Actual interface names depend on your router model and selected ports.

**Router A**

```cisco
enable
configure terminal

interface gigabitEthernet 0/0
ip address 192.168.10.1 255.255.255.0
no shutdown
exit

interface gigabitEthernet 0/1
ip address 10.0.0.1 255.255.255.252
no shutdown
exit
```

**Router B**

```cisco
enable
configure terminal

interface gigabitEthernet 0/0
ip address 192.168.20.1 255.255.255.0
no shutdown
exit

interface gigabitEthernet 0/1
ip address 10.0.0.2 255.255.255.252
no shutdown
exit
```

### Step 5: Configure static routes

On **Router A**:

```cisco
ip route 192.168.20.0 255.255.255.0 10.0.0.2
```

On **Router B**:

```cisco
ip route 192.168.10.0 255.255.255.0 10.0.0.1
```

These commands tell each router how to reach the remote LAN.

### Step 6: Test connectivity

From **PC0**, open the Command Prompt in Packet Tracer and run:

```bash
ping 192.168.20.10
```

### Expected result

If the interfaces, addressing, and routing are configured correctly, PC0 should receive replies from PC1. Your two separate LANs can now communicate through a simulated WAN link.

---

## 9. How is a real-world WAN created?

In a real organization, the process is similar, but the routers communicate through a service provider or another interconnection technology.

Common WAN technologies include:

| Technology           | Purpose                                                                          |
| :------------------- | :------------------------------------------------------------------------------- |
| **Leased line**      | Dedicated connection between locations                                           |
| **MPLS**             | Provider-managed private WAN connectivity                                        |
| **Site-to-site VPN** | Secure tunnel between separate networks over another network, often the Internet |
| **SD-WAN**           | Software-managed WAN connectivity across multiple links                          |
| **Fiber-optic WAN**  | High-capacity connectivity over optical fiber                                    |
| **Cellular WAN**     | Uses mobile networks to connect remote locations                                 |

A company might connect its Delhi and Mumbai offices using an MPLS service or a site-to-site VPN.

The internal LANs remain separate, but routing allows authorized devices to communicate between them.

---

## 10. Static routing vs Dynamic routing

We used static routing in our example. There is another important approach.

| Static routing                        | Dynamic routing                                |
| :------------------------------------ | :--------------------------------------------- |
| Routes configured manually            | Routers learn routes through routing protocols |
| Suitable for small or simple networks | Useful for larger, changing networks           |
| Administrator maintains routes        | Routers exchange routing information           |
| Simple to understand                  | More complex to configure                      |

Common dynamic routing protocols include:

- **OSPF** — Open Shortest Path First.
- **BGP** — Border Gateway Protocol.
- **RIP** — Routing Information Protocol.
- **EIGRP** — Enhanced Interior Gateway Routing Protocol.

You do not need to configure these protocols for our first two-router experiment. We will study routing concepts further as we progress.

---

## 11. Connection to Node.js backend development

Understanding WANs is useful when deploying and operating backend applications.

Imagine:

- Your Node.js API is hosted in a server in Delhi.
- Your database is hosted in another network.
- Your users access the API from different geographical locations.

The application depends on network communication between these systems.

You will encounter concepts such as:

- IP routing.
- Public and private IP addresses.
- Ports.
- Firewalls.
- VPNs.
- DNS.
- Latency.
- Network security.

For example, a Node.js application might connect to a database using a private IP address across a company WAN.

The database should only accept connections from authorized networks and applications.

This is why networking knowledge is important for backend engineering and production deployment.

---

## 12. Knowledge check

Try answering these questions:

1. What is the primary purpose of a WAN?
2. Can a company have a private WAN without using the public Internet?
3. Why do we need routers to connect two different LANs?
4. What is the purpose of a default gateway?
5. Why did we use three different IP networks in our simulation?
6. What is static routing?
7. What is the difference between static and dynamic routing?
8. What is the role of an ISP in a typical real-world WAN?
9. What is a site-to-site VPN?
10. Why must the return route also exist for two-way communication?

---

## 13. Key takeaways

- A LAN connects devices within a limited local area.
- A WAN connects multiple separate networks over larger geographical distances.
- Routers forward packets between IP networks.
- Switches connect devices within a LAN.
- Every network needs appropriate IP addressing and routing.
- Static routes can connect two small networks.
- Real-world WANs may use leased lines, MPLS, VPNs, fiber, cellular, or SD-WAN.
- A WAN does not necessarily require the public Internet.
