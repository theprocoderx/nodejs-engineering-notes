# Lesson 10 — How Internet Comes to Our Homes?

In the previous lessons, we learned how to build a LAN and how routers connect separate LANs to create a WAN.

Now we will understand something we use every day:

> How does the Internet actually reach our homes?

When you connect your laptop or mobile phone to your home Wi-Fi and open a website, where does that Internet connection come from?

Does the Wi-Fi router generate the Internet? Does the ISP send the Internet directly to your laptop? What happens between the ISP's network and your home?

We will follow the complete journey, from the Internet Service Provider (ISP) to your home router and finally to your devices.

---

## 1. First, understand the big picture

Your home Internet connection generally follows this path:

```text
          GLOBAL INTERNET
                 |
          ISP NETWORK
                 |
        ISP ACCESS NETWORK
                 |
          FIBER / CABLE
                 |
          YOUR HOME
                 |
           ONT / MODEM
                 |
           WI-FI ROUTER
                 |
          HOME LAN (Wi-Fi)
             /       \
          Laptop    Mobile
```

The exact equipment and architecture depend on the technology used by your ISP. For example, a fiber broadband connection, cable broadband connection, and DSL connection use different access technologies.

But the overall idea is the same:

1. An ISP connects your home to its network.
2. Your home equipment provides a connection to your local network.
3. Your router forwards traffic between your home LAN and the ISP.
4. The ISP provides connectivity to the wider Internet.

---

## 2. What is an ISP?

**ISP** stands for **Internet Service Provider**.

An ISP is a company that provides Internet connectivity to homes, businesses, and other organizations.

Examples of ISPs in India include:

- Jio.
- Airtel.
- BSNL.
- ACT Fibernet.

When you purchase a broadband plan, you are essentially subscribing to an ISP's Internet access service. Your ISP provides the connection between your home network and its wider network infrastructure.

> **Important:** Your ISP does not usually send a separate Internet connection to every device in your home. It provides connectivity to your home network, and your router distributes that connectivity among your devices.

---

## 3. How does the ISP bring the Internet to your home?

There are several ways an ISP can deliver Internet connectivity. Let's understand the major access technologies.

### A. Fiber-optic broadband (FTTH)

**FTTH** stands for **Fiber To The Home**.

In this technology, optical fiber is used to deliver connectivity from the provider's network to the customer's premises. Fiber cables carry information using light signals.

A simplified path looks like this:

```text
ISP Network
     |
   OLT
     |
Fiber Distribution Network
     |
Optical Fiber Cable
     |
Your Home
     |
    ONT
     |
Wi-Fi Router
     |
Your Devices
```

Let's understand the components:

- **OLT (Optical Line Terminal):** Provider-side equipment that manages optical access connections.
- **Optical fiber:** Carries data using light.
- **ONT (Optical Network Terminal):** Terminates the optical connection at your premises and provides an interface, commonly Ethernet, to your router.
- **Wi-Fi router:** Provides local network connectivity to your devices.

Some equipment combines the ONT and Wi-Fi router into a single device.

### B. Cable broadband

Cable broadband uses coaxial cable infrastructure, often the same broad cable infrastructure historically used for television services.

The typical connection is:

```text
ISP Cable Network
       |
  Coaxial Cable
       |
   Cable Modem
       |
  Wi-Fi Router
       |
   Your Devices
```

Cable modems commonly use DOCSIS technology to communicate over the cable provider's network.

### C. DSL broadband

**DSL** stands for **Digital Subscriber Line**.

It uses existing copper telephone lines to deliver broadband connectivity.

A simplified path:

```text
Telephone Exchange
        |
   Copper Wire
        |
     DSL Modem
        |
    Wi-Fi Router
        |
     Your Devices
```

DSL is generally more limited by copper-line characteristics and distance than modern fiber connections.

### D. Mobile broadband (4G/5G)

Mobile Internet uses cellular networks instead of a fixed cable connected to your home.

The communication path is approximately:

```text
Mobile Phone
     |
   4G / 5G
     |
Cell Tower
     |
Mobile Operator Network
     |
     ISP
     |
   Internet
```

A smartphone communicates wirelessly with a nearby cellular base station. A mobile operator's core network then provides connectivity to external networks, including the Internet.

You can also use a 4G/5G router to distribute cellular Internet to multiple devices through Wi-Fi.

---

## 4. Understand the difference between a modem, ONT, and router

These devices are often confused because Internet providers sometimes install a single box that performs several functions.

| Device           | Main responsibility                                                      |
| :--------------- | :----------------------------------------------------------------------- |
| **Modem**        | Adapts data communication to the access technology, such as cable or DSL |
| **ONT**          | Terminates the optical fiber access connection                           |
| **Router**       | Connects different IP networks and forwards packets between them         |
| **Access Point** | Provides wireless connectivity to a LAN                                  |

For example, in a fiber connection:

```text
Fiber Cable
    |
   ONT
    |
Ethernet Cable
    |
Wi-Fi Router
    |
   Wi-Fi
    |
Laptop / Mobile
```

The ONT and router have different responsibilities, even if they are physically combined in one device.

---

## 5. What happens inside the ISP's network?

So far, we have seen how the physical connection reaches your home. But your ISP must also connect your home to the wider Internet.

An ISP operates a network containing equipment and infrastructure such as:

- Routers and switches.
- Fiber-optic links.
- Data centers and network facilities.
- Access networks connecting customers.
- Connections to other networks and Internet providers.

Let's follow the connection.

### Step 1: Access network

The access network connects individual customers to the ISP. For example, your fiber cable connects your home ONT to the ISP's optical access infrastructure.

### Step 2: Aggregation network

Traffic from multiple customers is collected and forwarded through the provider's aggregation network. For example, many homes in one locality may share parts of the provider's fiber distribution and upstream network infrastructure.

### Step 3: ISP core network

The ISP core network carries traffic between different parts of its network and toward external networks. High-capacity routers and fiber links help transport this traffic.

### Step 4: Connection to other networks

An ISP needs connectivity beyond its own network to reach destinations across the Internet. It can connect to other networks through:

- **Internet transit:** An arrangement where another network provides access to a wider set of Internet destinations.
- **Peering:** Networks exchange traffic directly under an agreed arrangement.
- **Internet Exchange Point (IXP):** A facility where different networks interconnect and exchange Internet traffic.

For example, your ISP might exchange traffic directly with another network rather than sending every packet through a third-party transit provider.

> **Important:** The Internet is not one giant computer or one company-owned network. It is a global system of interconnected networks.

---

## 6. What happens when Internet reaches your home router?

Your ISP's connection reaches your home through an ONT, modem, or another access device. Your router then connects your home network to the ISP network.

Let's understand what the router does.

### A. It connects your home LAN to the ISP network

Your router normally has at least two logical sides:

- **WAN interface:** Connects toward the ISP.
- **LAN interface:** Connects your home devices.

| Interface      | Example IP address   |
| :------------- | :------------------- |
| **Router LAN** | `192.168.1.1`        |
| **Laptop**     | `192.168.1.10`       |
| **Mobile**     | `192.168.1.11`       |
| **Router WAN** | ISP-assigned address |

These are example addresses. Your actual configuration may differ.

### B. It assigns private IP addresses using DHCP

When your laptop connects to your home Wi-Fi, it usually receives its network configuration automatically. This is handled by **DHCP**, often running on the home router.

```text
Router (DHCP Server)
       |
       | Assigns IP configuration
       |
  +----+------+
  |           |
Laptop      Mobile
192.168.1.10 192.168.1.11
```

The router can assign:

- IP address.
- Subnet mask.
- Default gateway.
- DNS server information.

You do not normally need to configure these manually.

### C. It acts as the default gateway

When your laptop wants to communicate with a destination outside its local subnet, it sends the traffic to its default gateway.

```text
Laptop
192.168.1.10
      |
      | Default gateway
      v
Router
192.168.1.1
      |
      v
ISP Network
      |
      v
Internet
```

The router forwards traffic toward the ISP using its routing table.

### D. It commonly performs NAT

**NAT** stands for **Network Address Translation**.

Most home routers use NAT so multiple devices with private IP addresses can share an Internet connection through the router's WAN-side address.

| Device         | Private IP     |
| :------------- | :------------- |
| **Laptop**     | `192.168.1.10` |
| **Mobile**     | `192.168.1.11` |
| **Router LAN** | `192.168.1.1`  |

Your router translates the outgoing connections so they can use its WAN-side address. For typical home IPv4 Internet access, this is commonly implemented using **Port Address Translation (PAT)**, which tracks connections using port information. This allows multiple devices to share one public-facing IPv4 address.

> **Important:** NAT is not the same thing as a firewall, although many home routers provide both functions.

---

## 7. Public IP vs Private IP

This is one of the most important concepts in understanding home Internet connectivity.

### Private IP address

A private IP address is used within private networks, such as your home or office LAN.

The three private IPv4 ranges are:

| Private range                   | CIDR             |
| :------------------------------ | :--------------- |
| `10.0.0.0 – 10.255.255.255`     | `10.0.0.0/8`     |
| `172.16.0.0 – 172.31.255.255`   | `172.16.0.0/12`  |
| `192.168.0.0 – 192.168.255.255` | `192.168.0.0/16` |

Example:

```text
Laptop:  192.168.1.10
Mobile:  192.168.1.11
Router:  192.168.1.1
```

These addresses are not globally routable over the public Internet.

### Public IP address

A public IP address is globally routable and can identify an Internet-facing network endpoint. Your ISP may assign a public IPv4 address to your router's WAN interface.

```text
Home LAN
   |
Private IP: 192.168.1.10
   |
Router
   |
WAN-side public IPv4 address
   |
ISP
   |
Internet
```

### What is CGNAT?

There is an important complication: your router may not receive a unique public IPv4 address directly. Some ISPs use **Carrier-Grade NAT (CGNAT)**.

**CGNAT** stands for **Carrier-Grade Network Address Translation**. It allows an ISP to share a smaller pool of public IPv4 addresses among many customers.

```text
Home A Router ----\
                   \
Home B Router ------> ISP CGNAT ---- Public IPv4
                   /
Home C Router ----/
```

This means the WAN address shown in your router may be a private address or an address from the shared CGNAT range `100.64.0.0/10`.

Consequences can include:

- Inbound connections to your home network may not work directly.
- Hosting a publicly accessible server can require additional arrangements.
- Port forwarding on your home router alone may not be sufficient.

This is relevant to backend developers who want to host services from a home network.

---

## 8. Complete journey: What happens when you open Google?

Now let's combine everything. Suppose your laptop is connected to your home Wi-Fi and you enter:

```text
[https://www.google.com](https://www.google.com)
```

What happens?

1. **Step 1: Browser processes the URL** — The browser identifies: Protocol: HTTPS, Hostname: `www.google.com`, Default port: `443`, Path: `/`.
2. **Step 2: DNS resolves the domain name** — The computer needs an IP address for `www.google.com`. It uses its DNS resolver configuration to obtain an address. DNS may involve local caches, a recursive resolver, and authoritative DNS infrastructure (studied in Lesson 04).
3. **Step 3: The laptop sends traffic to the router** — Because the destination is outside the home LAN, the laptop forwards the traffic to its default gateway (e.g., Laptop: `192.168.1.10`, Gateway: `192.168.1.1`).
4. **Step 4: The router forwards the traffic** — The router checks its routing table and forwards the packet toward the ISP. For typical IPv4 home networking, NAT/PAT may translate the source address and port.
5. **Step 5: The ISP transports the traffic** — The ISP forwards the traffic through its network and toward the destination network. The traffic may cross several routers and networks.
6. **Step 6: The destination server responds** — The destination server sends a response. The response travels back through the Internet toward your ISP and home router.
7. **Step 7: The router forwards the response to your laptop** — The router uses its connection-tracking/NAT state to forward the response to the correct device.
8. **Step 8: The browser displays the page** — The browser receives the response, processes HTML, CSS, JavaScript, and other resources, and renders the website.

### The complete request path

1. Browser on your laptop
2. Home Wi-Fi / LAN
3. Home router
4. ISP access and core network
5. Other interconnected networks
6. Destination server
7. Response returns through the network

The request and response do not necessarily follow exactly the same physical route. Internet routing determines the paths based on network reachability and routing policies.

---

## 9. Why does your Internet plan have different speeds?

You may have seen broadband plans advertised as:

- `40 Mbps`.
- `100 Mbps`.
- `300 Mbps`.
- `1 Gbps`.

What do these numbers mean? They generally describe the connection's advertised data transfer rate, measured in bits per second.

| Speed      | Approximate theoretical transfer rate |
| :--------- | :------------------------------------ |
| `40 Mbps`  | `5 MB/s`                              |
| `100 Mbps` | `12.5 MB/s`                           |
| `300 Mbps` | `37.5 MB/s`                           |
| `1 Gbps`   | `125 MB/s`                            |

Remember:

- **Mbps** = Megabits per second.
- **MB/s** = Megabytes per second.
- **1 byte = 8 bits.**

Actual download speeds are affected by protocol overhead, Wi-Fi quality, server capacity, congestion, and other factors.

### Download speed vs Upload speed

- **Download speed:** How quickly your device receives data (e.g., watching a video, downloading a package from npm, loading a website).
- **Upload speed:** How quickly your device sends data (e.g., uploading a video, sending files to cloud storage, uploading code to GitHub, sending data to a backend API).

Some Internet plans offer symmetrical speeds, where upload and download rates are similar. Others provide higher download than upload speeds.

### Bandwidth vs latency

These are different measurements.

| Term            | Meaning                                                    |
| :-------------- | :--------------------------------------------------------- |
| **Bandwidth**   | Maximum data transfer capacity                             |
| **Throughput**  | Actual achieved data transfer rate                         |
| **Latency**     | Time taken for data to travel between endpoints            |
| **Jitter**      | Variation in packet delay                                  |
| **Packet loss** | Percentage of packets that fail to reach their destination |

For backend applications, latency can be just as important as bandwidth. A server may have a high-bandwidth connection but still feel slow if its network latency is high.

---

## 10. Practical experiment: Inspect your home Internet connection on Windows

Now let's investigate your own network instead of relying only on diagrams. You can perform these experiments using Windows PowerShell or Command Prompt.

### Experiment 1: Find your laptop's network configuration

Run:

```bash
ipconfig /all
```

Find your active Wi-Fi adapter and look for `IPv4 Address`, `Subnet Mask`, `Default Gateway`, `DHCP Server`, `DNS Servers`, and `Physical Address`.

| Field                | What it tells you                           |
| :------------------- | :------------------------------------------ |
| **IPv4 Address**     | Your laptop's local IP address              |
| **Subnet Mask**      | Identifies the local network boundary       |
| **Default Gateway**  | Router used to reach other networks         |
| **DHCP Server**      | Device providing automatic IP configuration |
| **DNS Servers**      | Servers used to resolve domain names        |
| **Physical Address** | Your network adapter's MAC address          |

### Experiment 2: Test communication with your router

Find the default gateway from `ipconfig`. For example:

```bash
ping 192.168.1.1
```

Replace the example address with your actual gateway. If you receive replies, your laptop can communicate with the router. Note that some routers block ICMP echo requests, so a failed ping does not always prove the router is unreachable.

### Experiment 3: Test Internet connectivity using an IP address

Run:

```bash
ping 1.1.1.1
```

This tests connectivity to Cloudflare's public DNS address using ICMP. If it succeeds, your laptop can reach that destination using IP connectivity. If it fails, the cause could be a routing issue, firewall, ISP restriction, or ICMP filtering.

### Experiment 4: Test DNS resolution

Run:

```bash
nslookup google.com
```

This checks whether your configured DNS resolver can resolve the domain.

| Test                  | What it checks                             |
| :-------------------- | :----------------------------------------- |
| `ping 192.168.1.1`    | Local router connectivity                  |
| `ping 1.1.1.1`        | IP connectivity to an external destination |
| `nslookup google.com` | DNS name resolution                        |

Together, these commands help isolate common network problems.

### Experiment 5: Trace the network path

Run:

```bash
tracert google.com
```

This attempts to show the intermediate network hops between your laptop and the destination. Some routers do not respond to traceroute probes, so asterisks do not necessarily mean the connection is broken.

### Experiment 6: Inspect the public-facing IP address

You can inspect your router's WAN status through its administration interface. Look for:

- WAN IP address.
- Connection status.
- WAN gateway.
- DNS servers.

If the WAN IP belongs to a private range or `100.64.0.0/10`, your ISP may be using CGNAT. Do not confuse your laptop's private IPv4 address with the WAN address shown by your router.

---

## 11. What if Wi-Fi is connected but the Internet is not working?

This is a very common networking situation. Your laptop might show **Connected to Wi-Fi**, but websites still do not open. Why? Because Wi-Fi connectivity does not automatically mean Internet connectivity.

| Situation                                        | Possible problem                                         |
| :----------------------------------------------- | :------------------------------------------------------- |
| **Laptop cannot connect to router**              | Wi-Fi authentication, signal, or adapter issue           |
| **Laptop can reach router but not external IPs** | ISP, WAN connection, or routing issue                    |
| **External IP works but domain names fail**      | DNS issue                                                |
| **Some websites work but others fail**           | Destination, routing, filtering, or DNS issue            |
| **Internet is slow**                             | Congestion, weak Wi-Fi, latency, or bandwidth limitation |

This distinction is particularly useful when debugging backend applications. For example, a Node.js application may report:

```text
getaddrinfo ENOTFOUND example.com
```

This can indicate a hostname-resolution problem, rather than a problem with your Node.js HTTP request logic itself.

---

## 12. Home network security

Your home router is an important security boundary between your local network and external networks. Follow these practices:

1. Change the router's default administrator password.
2. Use WPA2-AES or WPA3 Wi-Fi security where supported.
3. Use a strong Wi-Fi password.
4. Keep router firmware updated.
5. Keep the firewall enabled.
6. Disable WPS if it is not needed.
7. Avoid exposing unnecessary ports through port forwarding.
8. Use a guest Wi-Fi network for untrusted devices when available.

For development, avoid exposing your Node.js server directly to the public Internet simply because it works on your home LAN.

---

## 13. Final understanding: How Internet reaches your devices

Let's summarize the complete architecture.

| Component                    | Responsibility                                                    |
| :--------------------------- | :---------------------------------------------------------------- |
| **ISP**                      | Provides Internet connectivity                                    |
| **ISP access network**       | Connects customer premises to the provider                        |
| **Fiber/cable/DSL/cellular** | Provides the physical or wireless access medium                   |
| **OLT**                      | Manages provider-side optical access                              |
| **ONT/modem**                | Terminates the broadband access connection                        |
| **Router**                   | Connects home LAN to other IP networks                            |
| **DHCP**                     | Automatically assigns IP configuration                            |
| **NAT/PAT**                  | Allows multiple private IPv4 devices to share an external address |
| **Wi-Fi access point**       | Connects wireless devices to the LAN                              |
| **DNS**                      | Resolves domain names into network information                    |

---

## 14. Knowledge check

Try answering these questions before moving to the next lesson.

1. What is an ISP, and what service does it provide?
2. What is the difference between FTTH, cable broadband, and DSL?
3. What is the difference between an ONT and a router?
4. What does the OLT do in a fiber-optic network?
5. Why does a home router use DHCP?
6. What is the purpose of a default gateway?
7. What is the difference between public and private IP addresses?
8. Why do home routers commonly use NAT/PAT?
9. What is CGNAT, and how can it affect hosting a server from home?
10. What is the difference between bandwidth, throughput, and latency?
11. Why can Wi-Fi work even when the Internet connection is unavailable?
12. What does `tracert` help us investigate?

---

## 15. Key takeaways

- An ISP connects your home network to the wider Internet.
- Internet can reach homes through fiber, cable, DSL, and cellular technologies.
- ONTs and modems terminate different types of access connections.
- Routers connect your local network to external networks.
- DHCP assigns network configuration automatically.
- NAT/PAT allows multiple private IPv4 devices to share an external IPv4 address.
- CGNAT is used by some ISPs to share public IPv4 addresses among customers.
- The Internet consists of interconnected networks operated by different organizations.
- Bandwidth, throughput, latency, jitter, and packet loss describe different aspects of network performance.
