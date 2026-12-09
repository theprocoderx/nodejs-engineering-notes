# Lesson 07 — Types of Computer Networks

In the previous lesson, we studied networking devices such as NICs, switches, routers, modems, access points, and firewalls.

Now we will explore how computer networks are classified based on their geographical coverage, size, purpose, and connectivity.

For example:

- Your smartphone connected to wireless earbuds forms a small personal network.
- Your home Wi-Fi connects multiple devices within your home.
- A company may connect computers across multiple office buildings.
- A bank may connect branches across different cities and countries.
- The Internet connects networks worldwide.

These networks differ in size, infrastructure, ownership, and communication technologies.

---

## 1. What Is a Computer Network?

A **computer network** is a collection of interconnected devices that communicate and exchange data through wired or wireless communication technologies.

These devices may include:

- Desktop computers and laptops.
- Smartphones and tablets.
- Servers and storage systems.
- Printers and network cameras.
- Routers, switches, and access points.
- Smart TVs and IoT devices.

A network allows connected devices to share resources and communicate with each other.

### Why do we create computer networks?

Common purposes include:

1. **Communication:** Exchange information between devices.
2. **Resource sharing:** Share printers, storage, and other resources.
3. **Internet access:** Allow devices to access online services.
4. **Data sharing:** Transfer files between computers.
5. **Centralized management:** Manage users, devices, and resources.
6. **Remote access:** Access systems and applications from different locations.

### Example

Imagine a small office containing five computers, one printer, and one router.

Instead of connecting each computer separately to the Internet, you can connect them through a local network.

All connected devices can communicate according to the network configuration, share the printer, and access the Internet through the router.

---

## 2. Classification of Computer Networks

Computer networks are commonly classified according to their geographical coverage.

The four important categories in this lesson are:

1. **PAN** — Personal Area Network: Very short range; connects devices around an individual.
2. **LAN** — Local Area Network: Limited area such as a home, office, school, or building.
3. **MAN** — Metropolitan Area Network: Connects networks across a city or metropolitan area.
4. **WAN** — Wide Area Network: Connects networks across large geographical regions, countries, or continents.

Let's understand each network type individually.

---

## 3. PAN — Personal Area Network

A **PAN** is a network that connects devices within an individual's personal operating area, usually over a relatively short distance.

PANs are commonly used to connect personal electronic devices.

### Real-world examples

- Smartphone connected to wireless earbuds.
- Smartphone connected to a smartwatch.
- Laptop connected to a wireless mouse.
- Smartphone sharing its Internet connection through Bluetooth tethering.
- Personal devices communicating through USB.

### Technologies used in PAN

| Technology    | Purpose                                                   |
| :------------ | :-------------------------------------------------------- |
| **Bluetooth** | Connects wireless personal devices.                       |
| **USB**       | Connects devices using a wired connection.                |
| **NFC**       | Enables very short-range communication.                   |
| **Zigbee**    | Supports low-power personal and IoT device communication. |
| **Infrared**  | Supports short-range line-of-sight communication.         |

### How does a PAN work?

Suppose you connect Bluetooth earbuds to your smartphone.

1. You enable Bluetooth on your smartphone.
2. The smartphone discovers the earbuds.
3. The devices establish a connection.
4. Audio data is transmitted wirelessly.
5. The earbuds receive the audio and play it.

### Characteristics of PAN

- Usually covers a very small geographical area.
- Connects personal devices.
- Can be wired or wireless.
- Often uses Bluetooth, USB, NFC, or other short-range technologies.
- Commonly used for personal communication and device synchronization.

**Practical example:** When you connect your Bluetooth headphones to your laptop while coding in VS Code, you are using a personal-area connection.

---

## 4. LAN — Local Area Network

A **LAN** connects devices within a limited geographical area, such as a home, office, school, laboratory, or building.

A LAN is one of the most commonly used network types.

### Real-world examples

- Home Wi-Fi network.
- Office computer network.
- School computer laboratory.
- University campus building network.
- Small business network.

### How does a LAN work?

Imagine your home contains:

- One laptop.
- One smartphone.
- One smart TV.
- One network printer.
- One Wi-Fi router.

All these devices can connect to the same local network.

A simplified network:

```text
             Internet
                |
             Router
                |
       +--------+--------+
       |        |        |
     Laptop  Smartphone  Smart TV
       |
    Printer
```

The router may provide:

- Local network connectivity.
- DHCP for automatic IP configuration.
- Routing between local and external networks.
- NAT for Internet access.
- Wi-Fi connectivity.
- Firewall functionality.

A LAN does not inherently require Internet access. Two computers can communicate within a LAN even when the Internet connection is unavailable, provided the network and applications are configured appropriately.

### Characteristics of LAN

- Covers a relatively small geographical area.
- Usually managed by an individual, organization, or institution.
- Commonly uses Ethernet and Wi-Fi.
- Supports local resource sharing.
- Typically provides high-speed communication within the network.

### Wired LAN vs Wireless LAN

There are two common ways to connect devices within a LAN.

- **Wired LAN:** Uses Ethernet cables and switches to connect devices.
- **Wireless LAN (WLAN):** Uses Wi-Fi radio communication to connect devices. A WLAN is a type of LAN that uses wireless communication, commonly Wi-Fi.

**Practical example:** Your laptop connecting to your home Wi-Fi router is an example of a WLAN connection.

---

## 5. MAN — Metropolitan Area Network

A **MAN** connects multiple networks across a metropolitan area, typically a city or a large urban region.

A MAN is larger than a LAN but generally smaller than a WAN.

Think of a university that has multiple buildings across a city, or an organization with offices in different parts of the same metropolitan area.

Instead of treating each location as an isolated network, the organization can connect those LANs through a metropolitan network.

### Real-world examples

- A city-wide government network.
- A university connecting campuses across a city.
- A telecommunications provider's metropolitan fiber network.
- A cable broadband provider connecting neighborhoods.
- An organization connecting offices across a metropolitan area.

### How does a MAN work?

Suppose a university has three campuses in different parts of Delhi:

- Campus A — North Delhi.
- Campus B — Central Delhi.
- Campus C — South Delhi.

Each campus has its own LAN. The university connects these LANs through a metropolitan network.

Simplified architecture:

```text
       Campus A LAN
            |
            |
            v
     +-------------+
     |             |
     |     MAN     |
     | City Network|
     |             |
     +-------------+
        /       \
       /         \
      v           v
 Campus B LAN  Campus C LAN
```

The MAN may use:

- Fiber-optic cables.
- Metro Ethernet.
- Provider-managed network links.
- Microwave or other wireless links.

### Characteristics of MAN

- Covers a city or metropolitan region.
- Connects multiple LANs.
- May be operated by telecommunications providers, government organizations, or large institutions.
- Often uses high-capacity fiber infrastructure.
- Can support communication between geographically separated buildings.

> **Important:** MAN does not have a universally fixed geographical distance. Its classification depends on the network's scope and purpose, not a strict number of kilometers.

---

## 6. WAN — Wide Area Network

A **WAN** connects networks over large geographical distances, such as across cities, states, countries, or continents.

A WAN can connect multiple LANs and MANs, allowing organizations and users in different locations to communicate.

### Real-world examples

- A bank connecting branches across India.
- A multinational company connecting offices in India, the United States, and Europe.
- A cloud provider connecting data centers across regions.
- A company connecting remote employees to its corporate network.
- The Internet itself.

### How does a WAN work?

Imagine a bank with branches in Delhi, Mumbai, Lucknow, and Bengaluru.

Each branch has its own LAN containing:

- Employee computers.
- Local servers or network equipment.
- Printers.
- Routers and switches.

The bank connects these LANs through a WAN so employees and systems can communicate securely across branches.

Simplified architecture:

```text
       Delhi LAN
           |
           |
       +-------+
       |       |
       |  WAN  |
       |       |
       +-------+
        /     \
       /       \
      v         v
 Mumbai LAN   Lucknow LAN
                  |
                  |
             Bengaluru LAN
```

In real deployments, the WAN may use several types of connections:

- Leased lines.
- MPLS-based services.
- Fiber-optic links.
- Cellular networks (4G/5G).
- Satellite communication.
- Internet connections with VPN tunnels.
- Software-Defined WAN (SD-WAN).

### Characteristics of WAN

- Covers large geographical areas.
- Connects geographically separated networks.
- Often depends on telecommunications providers.
- Uses multiple transmission technologies.
- May be operated by one organization or multiple network operators.
- Requires routing to move data between distant networks.

### Why is the Internet considered a WAN?

The Internet connects millions of networks across the world.

For example:

- Your home network in Delhi.
- A company's network in Mumbai.
- A data center in Singapore.
- A cloud server in the United States.

These networks communicate through interconnected Internet Service Providers and other network operators.

The Internet is therefore commonly described as the world's largest WAN, although technically it is a global network of independently operated, interconnected networks.

---

## 7. Difference Between PAN, LAN, MAN, and WAN

Let's compare all four network types.

| Feature                    | PAN                      | LAN                       | MAN                            | WAN                              |
| :------------------------- | :----------------------- | :------------------------ | :----------------------------- | :------------------------------- |
| **Full form**              | Personal Area Network    | Local Area Network        | Metropolitan Area Network      | Wide Area Network                |
| **Coverage**               | Around an individual     | Home, office, building    | City or metropolitan region    | Countries and continents         |
| **Typical example**        | Phone and earbuds        | Home Wi-Fi                | City-wide university network   | Bank's nationwide network        |
| **Common technologies**    | Bluetooth, USB, NFC      | Ethernet, Wi-Fi           | Metro Ethernet, fiber          | MPLS, fiber, cellular, satellite |
| **Typical administration** | Individual               | Household or organization | Provider or organization       | Providers and organizations      |
| **Main purpose**           | Connect personal devices | Connect local devices     | Connect networks across a city | Connect distant networks         |

### Easy way to remember

`PAN → LAN → MAN → WAN`

- **PAN:** Person
- **LAN:** Local area
- **MAN:** Metropolitan area
- **WAN:** Wide geographical area

Think of the progression as: personal devices → local premises → city → worldwide or long-distance networks.

---

## 8. Difference Between LAN and WAN

LAN and WAN are particularly important for backend developers because applications may run locally, within a company network, or on servers hosted in remote data centers.

Let's examine their differences more closely.

| Feature            | LAN                                    | WAN                                                  |
| :----------------- | :------------------------------------- | :--------------------------------------------------- |
| **Coverage**       | Limited geographical area              | Large geographical area                              |
| **Connectivity**   | Usually Ethernet and Wi-Fi             | Fiber, leased lines, cellular, satellite, etc.       |
| **Ownership**      | Often one household or organization    | May involve multiple service providers               |
| **Infrastructure** | Often locally managed                  | Frequently relies on provider infrastructure         |
| **Latency**        | Usually lower within the local network | Depends on distance, routing, and connection quality |
| **Example**        | Office network                         | Network connecting offices across countries          |

### Example: Office LAN

An office has 50 computers connected through switches.

Employees can communicate with an internal server using its private IP address.

For example:

```text
Office LAN: 192.168.10.0/24

Computer A: 192.168.10.10
Computer B: 192.168.10.11
Server:     192.168.10.100
```

Computer A can communicate with the server over the local network without sending traffic through the public Internet, assuming the network is configured to allow it.

### Example: Company WAN

Now imagine the same company has offices in three cities.

```text
Delhi Office LAN
       |
       |
       v
      WAN
       |
       +----------+
       |          |
       v          v
  Mumbai LAN   Lucknow LAN
```

The WAN connects the different office networks.

Employees in Delhi can access authorized services hosted in Mumbai or Lucknow through the WAN.

> **Important:** A LAN is not automatically faster or more secure than a WAN in every situation. Actual performance and security depend on network design, equipment, configuration, distance, and traffic.

---

## 9. How Do Home Networks, Office Networks, and Mobile Networks Fit Together?

Let's connect these classifications to technologies you use every day.

### 9.1 Home Network

Your home network is generally a LAN.

It may contain:

- Laptop connected through Wi-Fi.
- Smartphone connected through Wi-Fi.
- Smart TV connected through Ethernet or Wi-Fi.
- Printer connected through Wi-Fi.
- Router connected to your ISP.

Your router connects your home LAN to the ISP's network, giving your devices Internet access.

### 9.2 Office Network

An office generally uses one or more LANs.

For example:

- Employee computers connect through switches.
- Wireless devices connect through access points.
- Internal servers provide company services.
- Routers connect the office network to external networks.
- Firewalls enforce security policies.

A large office may use multiple VLANs to separate departments or types of devices while sharing the same physical network infrastructure.

### 9.3 Mobile Network

When you use mobile data on your smartphone, you are using a cellular network.

Examples include:

- 4G LTE.
- 5G NR.

A simplified communication path looks like this:

```text
Smartphone
    |
    | Radio connection
    |
Cell Tower
    |
    |
Mobile Network
    |
    |
Mobile Operator Core
    |
    |
Internet
    |
    |
Web Server
```

The mobile network uses radio access infrastructure and a cellular core network to provide connectivity.

### Is a mobile network a LAN or WAN?

A cellular network generally covers a much larger area than a local Wi-Fi network. It is commonly associated with a wide-area wireless network (WWAN).

However, the PAN/LAN/MAN/WAN classification describes geographical scope, while 4G and 5G describe cellular access technologies. These are different ways of classifying networks.

---

## 10. How Is the Internet Connected to PAN, LAN, MAN, and WAN?

Now let's combine everything.

Imagine you are sitting at home using your laptop.

Your laptop connects to your home Wi-Fi network, which is a WLAN and therefore a type of LAN.

Your home router connects to your ISP. Your ISP connects to other networks, and those networks exchange traffic through the global Internet.

Simplified architecture:

```text
       Your Personal Devices
                 |
                PAN
                 |
                 v
          Home Wi-Fi / LAN
                 |
                 v
              Router
                 |
                 v
                ISP
                 |
                 v
        ISP and Transit Networks
                 |
                 v
              INTERNET
                 |
          +------+------+
          |             |
          v             v
      Company LAN   Cloud Data Center
          |             |
          v             v
       Web Server    Node.js API
```

The exact Internet topology is much more complex, but this model illustrates how local networks connect to the wider Internet.

### Important distinction: Network size vs technology

Do not confuse these terms:

| Term                   | What it describes                                 |
| :--------------------- | :------------------------------------------------ |
| **PAN, LAN, MAN, WAN** | Network coverage and geographical scope           |
| **Ethernet**           | Wired networking technology                       |
| **Wi-Fi**              | Wireless LAN technology                           |
| **Bluetooth**          | Short-range wireless communication technology     |
| **4G and 5G**          | Cellular communication technologies               |
| **Fiber optics**       | Physical transmission medium                      |
| **VPN**                | A logical private connection over another network |

For example, a LAN can use Ethernet or Wi-Fi. A WAN can use fiber, cellular, satellite, or combinations of these technologies.

---

## 11. Practical Exercise: Identify Your Network Type

Let's apply the concepts to your own devices.

Consider these situations:

| Scenario                                      | Network type          |
| :-------------------------------------------- | :-------------------- |
| Smartphone connected to Bluetooth earbuds     | PAN                   |
| Laptop connected to home Wi-Fi                | WLAN / LAN            |
| Computers connected in an office building     | LAN                   |
| University campuses connected across a city   | MAN                   |
| Bank branches connected across India          | WAN                   |
| Smartphone accessing the Internet through 5G  | Cellular WWAN         |
| Internet connecting networks around the world | Global WAN / Internet |

### Try these Windows commands

Open Command Prompt or Git Bash.

1. **Inspect your network adapters**

```bash
ipconfig /all
```

Identify your Wi-Fi or Ethernet interface.

2. **Find your default gateway**

```bash
ipconfig
```

Your default gateway is commonly your home router's local IP address.

3. **Inspect your network route**

```bash
route print
```

Look for the default route.

4. **Check connectivity to your router**

Replace the address with the gateway shown on your computer:

```bash
ping 192.168.1.1
```

5. **Trace the route toward a public destination**

```bash
tracert example.com
```

This helps you observe the network path toward a destination. Some routers may not respond to traceroute probes, so missing hops do not necessarily indicate a network failure.

These experiments will become more useful when we study routing, IP addressing, and network troubleshooting in later lessons.
