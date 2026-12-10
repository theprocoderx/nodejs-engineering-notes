# Lesson 11 — How Does Mobile Internet Work?

In this lesson, we will understand how mobile devices connect to the Internet using cellular networks such as 4G and 5G.

We will start with the fundamentals of cellular communication and gradually explore how a mobile phone communicates with a nearby cell tower, how mobile operators authenticate subscribers, how data travels through the operator's network, and how the phone accesses Internet services.

We will also explore the difference between mobile data and Wi-Fi, understand how mobile hotspots work, and perform practical networking experiments.

### Topics we will cover:

1. What is a cellular network?
2. How is mobile Internet different from Wi-Fi?
3. What are SIM cards and eSIMs?
4. What is a cell tower or base station?
5. What are BTS, NodeB, eNodeB, and gNodeB?
6. What are RAN (Radio Access Network) and Core Network?
7. How does a mobile phone connect to a cellular network?
8. How does mobile data travel from a phone to the Internet?
9. How did cellular networks evolve from 2G to 5G?
10. How does handover work when we move between cell towers?
11. What are cellular frequency bands and spectrum?
12. How do mobile hotspots and tethering work?
13. What are public IP, private IP, and CGNAT in mobile networks?
14. How can we investigate mobile network connectivity?

---

## 1. What Is a Cellular Network?

A **cellular network** is a wireless communication network that allows mobile devices to communicate with other devices and access services such as voice calls, SMS, and the Internet.

It is operated by a **Mobile Network Operator (MNO)**, such as Jio, Airtel, or Vodafone Idea in India.

Unlike a traditional home network, where devices communicate through a nearby Wi-Fi router, a cellular network uses geographically distributed radio equipment called **base stations**. These base stations provide wireless coverage across different geographical areas.

### Why is it called a cellular network?

The geographical coverage area is divided into smaller regions called **cells**. Each cell is served by radio equipment that allows mobile devices within its coverage area to communicate with the operator's network.

For example, imagine travelling through a city:

- Your home is covered by one cell.
- Your office is covered by another cell.
- A shopping mall may be covered by another cell.
- A highway may have multiple cells providing continuous coverage.

As you move, your mobile phone can communicate through different cells without requiring you to manually reconnect. This is one of the fundamental capabilities of cellular networking.

### Main components of a cellular network

| Component | Responsibility |
| :--- | :--- |
| **Mobile Device** | Connects to the cellular network and communicates with applications and services. |
| **SIM/eSIM** | Stores subscriber identity and authentication credentials. |
| **Base Station** | Provides radio connectivity between mobile devices and the network. |
| **RAN** | Connects mobile devices to the operator's network through radio access equipment. |
| **Core Network** | Handles subscriber management, mobility, sessions, routing, and other network services. |
| **Backhaul** | Connects base stations to the operator's wider network. |
| **Internet Gateway** | Provides connectivity between the operator's network and external IP networks. |

We will examine these components individually throughout this lesson.

---

## 2. How Is Mobile Internet Different from Wi-Fi?

Both cellular networks and Wi-Fi allow devices to communicate wirelessly, but they use different technologies and network infrastructures.

### Wi-Fi

Wi-Fi is a wireless networking technology commonly used to connect devices to a local area network (WLAN).

````text
Laptop
   |
   | Wi-Fi
   |
Home Router
   |
   | Broadband Connection
   |
ISP Network
   |
Internet
````

Your laptop communicates wirelessly with your home router. The router forwards traffic toward the ISP network, allowing your laptop to access Internet services.

### Mobile Internet

Mobile Internet uses a cellular network operated by a mobile network operator.

````text
Mobile Phone
      |
      | Cellular Radio
      |
Cell Tower
      |
      | Backhaul
      |
Operator Core Network
      |
      | Internet Gateway
      |
   Internet
````

Your phone communicates with a nearby cellular base station instead of a home Wi-Fi router. The operator's network then provides connectivity to external networks.

### Comparison

| Feature | Wi-Fi | Mobile Internet |
| :--- | :--- | :--- |
| **Technology** | IEEE 802.11 | Cellular technologies such as LTE and 5G NR |
| **Network** | WLAN | Cellular WAN |
| **Infrastructure** | Wireless access point/router | Cellular base stations and operator core |
| **Service Provider** | Home/office network administrator or ISP | Mobile network operator |
| **Coverage** | Usually local | Can cover large geographical areas |
| **Subscriber Authentication** | Wi-Fi security credentials, such as WPA2/WPA3 | SIM/eSIM-based subscriber authentication |
| **Mobility** | Roaming between access points may be supported | Cellular mobility and handover are built into the network |
| **Example** | Home Wi-Fi | Jio 5G, Airtel 4G |

> **Important:** Wi-Fi is not the Internet. Similarly, cellular connectivity and Internet access are separate concepts. A cellular network can provide services other than Internet access, just as a Wi-Fi LAN can operate without an Internet connection.

---

## 3. What Are SIM Cards and eSIMs?

Before a mobile phone can access a subscriber's cellular services, the network needs to identify and authenticate the subscriber. This is where a SIM comes into the picture.

**SIM (Subscriber Identity Module)** is a secure subscriber module that stores information and credentials used to authenticate a subscriber on a mobile network. Modern SIM technology is based on smart-card technology and contains secure functionality for authentication.

### What information does a SIM contain?

A SIM/eSIM profile can contain or provide access to information such as:

- **IMSI (International Mobile Subscriber Identity):** Identifies the mobile subscription.
- **Authentication credentials:** Used to authenticate the subscriber.
- **Network-related configuration.**
- **Operator-specific information.**

| Term | Meaning |
| :--- | :--- |
| **IMSI** | Identifies a mobile subscription on the network. |
| **ICCID** | Identifies the SIM card or SIM profile. |

> **Security note:** IMSI, ICCID, and authentication credentials are sensitive subscriber information. They should not be shared publicly.

### Physical SIM vs eSIM

A **physical SIM** is a removable card inserted into a mobile device.

An **eSIM (Embedded SIM)** is a programmable SIM implementation integrated into the device. It allows supported operator profiles to be downloaded and activated without inserting a removable SIM card.

| Physical SIM | eSIM |
| :--- | :--- |
| Removable card | Integrated SIM hardware |
| Inserted manually | Profile provisioned digitally |
| Can be transferred between compatible devices | Transfer depends on device and operator support |
| Requires a physical SIM slot | Does not require a removable SIM slot |

### Why does a cellular network need a SIM?

Imagine that millions of mobile phones are connected to the same operator's network. The operator needs a secure way to determine:

1. Which subscription is attempting to connect?
2. Is the subscription authorized?
3. Which services are available?
4. How should the subscriber's connection be managed?

SIM-based authentication helps answer these questions.

> **In short:** A SIM/eSIM helps the mobile network identify and authenticate a subscriber. It is not itself the component that provides the radio connection or Internet routing.

---

## 4. What Is a Cell Tower or Base Station?

A **base station** is radio access equipment that communicates wirelessly with mobile devices.

You will often hear people call it a **cell tower**. However, a tower is generally the physical supporting structure. The actual communication equipment includes antennas, radio units, and baseband processing equipment.

### How does a base station work?

````text
Mobile Phone
      |
      | Radio Signals
      |
Base Station
      |
      | Backhaul Connection
      |
Operator Network
      |
      Internet
````

The base station:

- Transmits radio signals toward mobile devices.
- Receives radio signals from mobile devices.
- Manages radio resources.
- Coordinates communication with connected devices.
- Transfers user data toward the operator's network.

### Why are multiple base stations required?

Radio signals have limited coverage. Coverage depends on several factors:

- Transmission frequency.
- Antenna height and orientation.
- Transmit power.
- Buildings and other physical obstacles.
- Terrain.
- Network configuration.
- Interference and network congestion.

A single base station cannot efficiently provide reliable coverage to an entire country. Therefore, operators deploy many base stations across cities, towns, highways, and rural areas.

### What happens when a mobile phone connects to a base station?

The phone establishes a radio connection with a suitable cell. The base station then communicates with the operator's network so the phone can access authorized services. We will examine the complete connection process later in this lesson.

---

## 5. What Are BTS, NodeB, eNodeB, and gNodeB?

These terms refer to base station technologies used in different generations of cellular networks. The names are important because you will encounter them when studying mobile networking and telecommunications architecture.

| Technology | Base Station Name | Generation |
| :--- | :--- | :--- |
| **GSM** | **BTS** (Base Transceiver Station) | 2G |
| **UMTS** | **NodeB** | 3G |
| **LTE** | **eNodeB** (Evolved Node B) | 4G |
| **5G NR** | **gNodeB** (Next Generation Node B) | 5G |

- **2G — BTS:** Stands for *Base Transceiver Station*. It provides radio communication between mobile phones and the GSM network.
- **3G — NodeB:** The base station used in UMTS networks. It handles radio transmission and reception between mobile devices and the 3G network.
- **4G — eNodeB:** Stands for *Evolved Node B*. It is the LTE base station. Compared with earlier generations, LTE integrates more radio-access control functionality into the eNodeB architecture.
- **5G — gNodeB:** Stands for *Next Generation Node B*. It is the base station used in 5G New Radio (NR) networks. It provides radio connectivity between 5G-capable devices and the 5G network.

> **Key takeaway:** BTS, NodeB, eNodeB, and gNodeB are generation-specific names for cellular radio access equipment. They are not interchangeable terms.

---

## 6. What Are RAN and Core Network?

A cellular network is broadly divided into two important parts:

1. **Radio Access Network (RAN).**
2. **Core Network.**

Understanding this separation makes the complete mobile Internet architecture easier to understand.

### 6.1 Radio Access Network (RAN)

The **Radio Access Network (RAN)** is responsible for connecting mobile devices to the operator's network through radio communication.

Its responsibilities include:

- Establishing and maintaining radio connectivity.
- Managing radio resources.
- Scheduling wireless transmissions.
- Supporting mobility and handover.
- Connecting mobile devices to the operator's core network.

Examples of RAN equipment include **BTS** in GSM, **NodeB** in UMTS, **eNodeB** in LTE, and **gNodeB** in 5G NR.

### 6.2 Core Network

The **Core Network** is the central part of the operator's network. It handles important network functions, including:

- Subscriber authentication and authorization.
- Mobility management.
- Session management.
- IP connectivity.
- Data routing.
- Voice and other operator services.
- Policy enforcement.

The core network connects the radio access infrastructure to external networks, including the Internet.

### Architecture overview

````text
             Mobile Device
                   |
                   | Radio Connection
                   |
                   v
          Radio Access Network
                  (RAN)
                   |
                   | Backhaul
                   |
                   v
             Core Network
                   |
                   | IP Connectivity
                   |
                   v
                Internet
````

### Why are RAN and Core Network separated?

Because they perform different responsibilities. The RAN manages wireless communication, while the core network manages the broader network services and connectivity. This separation allows operators to manage radio infrastructure and core services independently.

---

## 7. How Does a Mobile Phone Connect to a Cellular Network?

Now let's understand what happens when you turn on your mobile phone and enable mobile network connectivity. The process involves several stages.

1. **Step 1: The phone searches for available networks** — When the phone starts its cellular modem, it scans supported radio frequencies to discover available cellular networks. It identifies suitable cells based on supported frequency bands, signal strength and quality, network information broadcast by nearby cells, and subscriber and roaming permissions.
2. **Step 2: The phone selects a suitable cell** — The phone selects an appropriate cell belonging to an available network and establishes initial communication with the cell's base station.
3. **Step 3: The network identifies the subscriber** — The phone provides the necessary subscriber identity information so the network can determine which subscription is attempting to access its services.
4. **Step 4: Authentication takes place** — The mobile network authenticates the subscriber using a challenge-response mechanism. The SIM/eSIM contains secret credentials used by the authentication process. The network checks whether the subscriber is legitimate and authorized. The actual secret authentication key is not transmitted over the radio interface.
5. **Step 5: The phone registers with the network** — After successful authentication and registration procedures, the network recognizes the device and subscriber as registered. The exact terminology and signaling sequence differ between 4G and 5G.
6. **Step 6: A data session is established** — When mobile data is enabled and connectivity is authorized, the network establishes the necessary data session. The phone receives IP connectivity through the operator's network (an IPv4 address, an IPv6 address, or both, depending on the network architecture).
7. **Step 7: The phone accesses the Internet** — Now the phone can send and receive IP packets through the cellular network.

````text
Mobile Browser
      |
      v
Mobile Network Connection
      |
      v
Cell Tower / Base Station
      |
      v
Operator Core Network
      |
      v
Internet
      |
      v
Web Server
      |
      v
Response Returns to Mobile
````

This is a simplified overview. Actual 4G and 5G registration, authentication, and session establishment involve multiple signaling messages and network functions.

> **Key takeaway:** A mobile phone does not simply connect to a tower and immediately receive Internet access. The network also performs subscriber authentication, registration, and data-session establishment.

---

## 8. How Does Mobile Data Travel from a Phone to the Internet?

Let's understand the complete journey of a mobile data request. Suppose you open:

````text
[https://www.google.com](https://www.google.com)
````

on your mobile phone while connected to 4G or 5G. What happens behind the scenes?

1. **Step 1: Browser processes the URL** — Identifies scheme (`https`), hostname (`www.google.com`), and port (`443`).
2. **Step 2: DNS resolution** — The phone sends a DNS query to a configured DNS resolver to resolve the hostname into an IP address.
3. **Step 3: The phone creates network packets** — Establishes required transport and security connections (for example, TCP and TLS for HTTPS, or QUIC over UDP for HTTP/3). Application data is carried inside IP packets.
4. **Step 4: Data travels through the radio link** — The phone transmits data wirelessly to the serving base station. The RAN forwards the data toward the operator's core network through the backhaul.
5. **Step 5: Operator core network processes the traffic** — Handles the subscriber's data session and forwards traffic through the appropriate user-plane infrastructure, routing it toward the Internet.
6. **Step 6: The request reaches the destination server** — Travels through the Internet to the destination network; the web server processes the request and generates a response.
7. **Step 7: The response returns to the mobile phone** — Travels back through the network and operator core network to the base station and mobile phone, where the browser processes and displays it.

### Complete simplified data path

````text
Mobile Phone
     |
     | Cellular Radio
     v
Base Station
     |
     | Backhaul
     v
Radio Access Network
     |
     v
Operator Core Network
     |
     | User Plane / Internet Gateway
     v
Internet
     |
     v
Destination Server
````

The response follows the reverse communication path through the network.

> **Backend development connection:** When a Node.js application receives a request from a mobile client, the request has travelled through the mobile operator's network before reaching your server. Understanding this path helps when debugging mobile API connectivity, DNS failures, latency, and intermittent network problems.

---

## 9. How Did Cellular Networks Evolve from 2G to 5G?

Mobile communication has evolved through multiple generations. Each generation introduced improvements in network capabilities, data communication, efficiency, and services.

| Generation | Technology | Major Development |
| :--- | :--- | :--- |
| **1G** | Analog Cellular | Analog voice communication. |
| **2G** | GSM, CDMA | Digital voice, SMS, and limited packet data. |
| **3G** | UMTS, CDMA2000 | Improved mobile data and multimedia services. |
| **4G** | LTE | High-speed all-IP mobile broadband. |
| **5G** | 5G NR | Higher capacity, lower-latency capabilities, and support for diverse use cases. |

- **1G — First Generation:** Introduced analog cellular voice communication for wireless voice calling without modern digital mobile Internet services.
- **2G — Second Generation:** Introduced digital cellular communication, including digital voice, SMS, improved spectral efficiency, and data technologies such as **GPRS** and **EDGE**.
- **3G — Third Generation:** Improved mobile data capabilities, enabling web browsing, email, multimedia services, video calling, and mobile applications.
- **4G — Fourth Generation:** **4G LTE** introduced high-speed mobile broadband using an all-IP network architecture, delivering higher data rates, lower latency than earlier generations, better spectral efficiency, improved mobile app support, and **VoLTE** (Voice over LTE).
- **5G — Fifth Generation:** **5G NR (New Radio)** introduced a more flexible radio interface and a new generation of cellular network architecture.

| 5G Capability | Potential Use Cases |
| :--- | :--- |
| **eMBB** (Enhanced Mobile Broadband) | High-speed downloads, 4K/8K streaming, high-capacity mobile broadband. |
| **URLLC** (Ultra-Reliable Low-Latency Communication) | Industrial automation and applications requiring highly reliable, low-latency communication. |
| **mMTC** (Massive Machine-Type Communication) | Large-scale IoT deployments with many connected devices. |

> **Important:** 5G does not automatically guarantee lower latency or higher speed in every situation. Actual performance depends on spectrum, network deployment, device capabilities, signal quality, congestion, and operator infrastructure.

---

## 10. How Does Handover Work When We Move Between Cell Towers?

One important feature of cellular networks is mobility. Imagine travelling in a car while listening to music using mobile data. As the car moves, the signal from the currently serving cell may become weaker, while another cell becomes more suitable. The network needs to maintain connectivity as the device changes cells. This process is called **handover** or **handoff**.

````text
        Cell A                    Cell B
   +---------------+        +---------------+
   |               |        |               |
   |   Tower A     |        |    Tower B    |
   |               |        |               |
   +---------------+        +---------------+

              Mobile Phone
                    |
                    v
              Moving to Cell B
````

Initially, the phone communicates through Cell A. As it moves toward Cell B:

1. The phone measures signal conditions.
2. The network evaluates whether a different cell is more suitable.
3. Handover coordination takes place.
4. The phone transitions to the target cell.
5. Communication continues through the new serving cell.

The precise handover procedure depends on the cellular generation and network architecture.

### Why is handover important?

Without mobility management, a mobile connection could be interrupted whenever a device moved outside the coverage of its current cell. Handover helps maintain connectivity while travelling (for example, moving through many cells on a train while keeping an active data connection).

---

## 11. What Are Cellular Frequency Bands and Spectrum?

Cellular networks use radio-frequency spectrum to transmit and receive wireless signals. A mobile operator obtains rights to use specific frequency bands under the relevant regulatory framework.

In India, spectrum allocation and regulation are handled by the **Department of Telecommunications (DoT)**, with regulatory functions also involving **TRAI**.

### What is a frequency band?

A **frequency band** is a defined range of radio frequencies used for wireless communication.

- Lower-frequency bands can provide broader coverage.
- Higher-frequency bands can offer greater capacity and bandwidth in suitable deployments.
- Higher frequencies generally experience greater propagation challenges and may have shorter practical coverage.

### Low-band, mid-band, and high-band spectrum

| Spectrum Category | General Characteristics |
| :--- | :--- |
| **Low-band** | Broad coverage and better building penetration, but often more limited bandwidth. |
| **Mid-band** | A balance between coverage and capacity; important for many 5G deployments. |
| **High-band / mmWave** | Very high capacity and bandwidth, but shorter practical coverage and greater obstruction sensitivity. |

### Why does spectrum matter?

Imagine two mobile operators serving the same city. Their performance may differ because of spectrum holdings, number of deployed base stations, network capacity, frequency bands, backhaul capacity, network configuration, and subscriber load. This explains why two different networks can deliver different speeds even in the same geographical location.

> **Important:** More frequency does not automatically mean better coverage. Frequency, bandwidth, transmit power, antenna design, and deployment density all influence performance.

---

## 12. How Do Mobile Hotspots and Tethering Work?

A **mobile hotspot** allows a smartphone to share its cellular Internet connection with other devices. For example, you can connect your laptop to your phone's hotspot and use the phone's mobile data connection.

### How does it work?

Your smartphone performs two networking roles:

1. It acts as a **cellular client** connected to the mobile operator.
2. It acts as a **Wi-Fi access point** for other devices.

````text
             Mobile Network
                   |
                   | 4G / 5G
                   |
                   v
              Smartphone
                   |
                   | Wi-Fi Hotspot
                   |
             +-----+-----+
             |           |
           Laptop      Tablet
````

The phone receives Internet connectivity through the cellular network and shares it over a local Wi-Fi network. The connected devices typically receive private IP addresses through **DHCP**. The smartphone then forwards their traffic through its cellular connection, commonly using **NAT**.

### Mobile hotspot vs USB tethering vs Bluetooth tethering

| Method | Connection |
| :--- | :--- |
| **Wi-Fi Hotspot** | Shares connectivity wirelessly over Wi-Fi. |
| **USB Tethering** | Shares connectivity through a USB connection. |
| **Bluetooth Tethering** | Shares connectivity through Bluetooth networking. |

> **Important distinction:** When your laptop connects to your phone's hotspot, the laptop-to-phone connection is a local wireless network connection, the phone-to-operator connection is a cellular WAN connection, and the phone forwards traffic between these networks. This is similar in concept to how a home router connects a local LAN to an ISP network.
>
> **Connection to Lesson 08:** When we used a phone hotspot to connect the laptop and access a Live Server page, we were using the local Wi-Fi network created by the phone. Mobile data was not necessary for communication within that local network.

---

## 13. What Are Public IP, Private IP, and CGNAT in Mobile Networks?

Mobile networks also use IP addressing to provide connectivity to devices. However, the IP address assigned to a mobile device may not be a globally reachable public IPv4 address.

- **Private IP address:** Used within a private network and not globally routable on the public Internet (for example, `192.168.1.10`, `10.0.0.15`, `172.16.5.20`).
- **Public IP address:** Globally routable across the Internet, subject to routing policies and network configuration.

### CGNAT in mobile networks

Mobile operators commonly use **CGNAT (Carrier-Grade NAT)** to conserve public IPv4 addresses. This allows multiple mobile subscribers to share public IPv4 addresses.

````text
Mobile Phone A
Private IPv4
      |
      |
Mobile Phone B
Private IPv4
      |
      |
Mobile Phone C
Private IPv4
      |
      v
Operator CGNAT
      |
      v
Shared Public IPv4
      |
      v
Internet
````

### Why does this matter for backend developers?

Suppose you are running a Node.js server on your laptop and want someone to access it through your mobile Internet connection. If your operator uses CGNAT, unsolicited inbound connections generally cannot reach your device directly. This can affect:

- Hosting a server from a mobile connection.
- Direct inbound connections.
- Port forwarding.
- Remote access to development environments.

### What are possible alternatives?

- Use a cloud server or hosting provider.
- Use a secure tunnelling solution.
- Obtain a public IP service from an operator if available.
- Use appropriately configured IPv6 connectivity where supported.

> **Important:** Having a public IP does not automatically make a device accessible. Firewall rules, routing, and server configuration must also permit the connection.

---

## 14. How Can We Investigate Mobile Network Connectivity?

Now let's connect these concepts with practical experiments using a smartphone and a Windows laptop.

### Experiment 1: Identify your cellular network

On your smartphone:

1. Turn off Wi-Fi.
2. Enable mobile data.
3. Check whether the phone displays `4G`, `LTE`, `5G`, or another network indicator.
4. Open a website.

This confirms that the phone is using its cellular data connection rather than your home Wi-Fi. The exact settings menu varies between Android and iOS devices.

### Experiment 2: Check mobile hotspot connectivity

1. Enable the mobile hotspot on your phone.
2. Connect your Windows laptop to it.
3. Open PowerShell or Command Prompt and run:

````bash
ipconfig /all
````

Look for the Wi-Fi adapter. You should find information similar to:

````text
Wireless LAN adapter Wi-Fi:

IPv4 Address:       192.168.x.x
Subnet Mask:        255.255.255.0
Default Gateway:    192.168.x.1
````

The actual values depend on your phone's hotspot configuration.

### Experiment 3: Test Internet connectivity

Run:

````bash
ping 1.1.1.1
````

This attempts to test IP connectivity to Cloudflare's public DNS address. Next, run:

````bash
nslookup google.com
````

This investigates DNS resolution. Finally:

````bash
tracert google.com
````

This attempts to display the network hops toward the destination. Remember that some networks block or limit ICMP responses, so missing replies do not necessarily indicate a complete connectivity failure.

### Experiment 4: Compare Wi-Fi and mobile data

| Test | Home Wi-Fi | Mobile Data |
| :--- | :--- | :--- |
| **Connection type** | WLAN | Cellular |
| **Network provider** | Broadband ISP | Mobile operator |
| **Default gateway** | Home router | Phone or operator-managed network |
| **IP assignment** | Usually home router DHCP | Managed by mobile network |
| **Public IPv4** | ISP-dependent | Often shared through CGNAT |
| **Coverage** | Local Wi-Fi coverage | Cellular coverage |

Observe how the network configuration changes when you switch between Wi-Fi and cellular connectivity.

### Experiment 5: Understand mobile hotspot networking

With your laptop connected to the phone's hotspot:

1. Run `ipconfig /all`.
2. Identify the Wi-Fi adapter's IPv4 address.
3. Identify the default gateway.
4. Open the default gateway address in your browser if the device exposes an administration page.
5. Start a local Node.js HTTP server on your laptop.
6. Access it from your phone using the laptop's hotspot-assigned IP address.

````javascript
import { createServer } from 'node:http';

const server = createServer((req, res) => {
  res.writeHead(200, {
    'Content-Type': 'text/plain; charset=utf-8',
  });

  res.end('Hello from Node.js!');
});

server.listen(3000, '0.0.0.0', () => {
  console.log('Server running on port 3000');
});
````

From the phone browser, open:

````text
http://<laptop-ip-address>:3000
````

For example:

````text
[http://192.168.43.100:3000](http://192.168.43.100:3000)
````

The IP address above is only an example. Use the actual address assigned to your laptop.

> **Security note:** Only expose development servers on networks you trust. Configure Windows Firewall to permit the required inbound connection rather than disabling the firewall.

---

## 15. Key Takeaways

1. A cellular network provides wireless communication through geographically distributed cells.
2. Mobile Network Operators provide cellular services using technologies such as 4G LTE and 5G NR.
3. SIM/eSIM technology helps identify and authenticate subscribers.
4. A base station provides the radio connection between mobile devices and the operator's network.
5. BTS, NodeB, eNodeB, and gNodeB refer to base station technologies used across different cellular generations.
6. RAN handles radio access, while the Core Network manages broader network services and connectivity.
7. Mobile phones must complete network registration and authentication before accessing authorized services.
8. Mobile data travels through the base station, operator network, and Internet gateway to reach external servers.
9. Handover allows mobile devices to maintain connectivity while moving between cells.
10. Cellular spectrum, frequency bands, network capacity, and signal conditions influence mobile Internet performance.
11. Mobile hotspots share cellular connectivity through a local Wi-Fi network.
12. CGNAT can prevent direct inbound connections to devices using mobile Internet.
13. Understanding cellular networking helps backend developers investigate API connectivity, DNS, latency, and deployment problems.

---

## 16. Knowledge Check

Try answering these questions before moving to the next lesson:

1. What is a cellular network, and why is it divided into cells?
2. What is the difference between Wi-Fi and mobile Internet?
3. What is the purpose of a SIM card or eSIM in a cellular network?
4. What is the difference between a cell tower and a base station?
5. What are BTS, NodeB, eNodeB, and gNodeB?
6. What is the difference between RAN and the Core Network?
7. What main stages happen when a mobile phone connects to a cellular network?
8. How does mobile data travel from a phone to an external server?
9. What are the key differences across 2G, 3G, 4G, and 5G?
10. How does handover work, and why is it important?
11. How do low-band, mid-band, and high-band spectrum differ?
12. How does a mobile hotspot work, and how does CGNAT affect hosting a backend server on a mobile connection?