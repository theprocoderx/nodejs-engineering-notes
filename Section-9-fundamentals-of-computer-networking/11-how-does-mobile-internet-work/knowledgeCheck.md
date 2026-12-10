# Lesson 11 — Knowledge Check Answers

## How Does Mobile Internet Work?

### 1. What is a cellular network, and why is it divided into cells?

A **cellular network** is a wireless communication network that connects mobile devices to an operator's network using radio signals.

It is divided into smaller geographical areas called **cells**, each served by radio access equipment. This allows operators to provide wider coverage, reuse radio frequencies efficiently, manage network capacity, and support user mobility.

### 2. What is the difference between Wi-Fi and mobile Internet?

| Wi-Fi                                   | Mobile Internet                                      |
| --------------------------------------- | ---------------------------------------------------- |
| Uses IEEE 802.11 wireless technology.   | Uses cellular technologies such as 4G LTE and 5G NR. |
| Connects devices to a WLAN.             | Connects devices to a cellular network.              |
| Uses a wireless access point or router. | Uses cellular base stations.                         |
| Commonly provides local coverage.       | Provides coverage across large geographical areas.   |
| Example: Home Wi-Fi.                    | Example: Jio 5G or Airtel 4G.                        |

**In short:** Wi-Fi provides local wireless network connectivity, while mobile Internet uses a cellular network to provide connectivity through a mobile operator.

### 3. What is the purpose of a SIM card or eSIM in a cellular network?

A **SIM (Subscriber Identity Module)** securely stores subscriber information and authentication credentials used by a mobile network.

It helps the operator:

- Identify the mobile subscription.
- Authenticate the subscriber.
- Verify network access permissions.
- Provide authorized cellular services.

A physical SIM is a removable card, whereas an eSIM uses an integrated SIM implementation with digitally provisioned profiles.

### 4. What is the difference between a cell tower and a base station?

A **cell tower** is the physical structure that supports antennas and telecommunications equipment.

A **base station** is the radio communication equipment that transmits and receives signals between mobile devices and the cellular network.

**In short:** The tower supports the equipment; the base station provides radio connectivity. Base stations can also be installed on rooftops or other structures without a traditional tower.

### 5. What are BTS, NodeB, eNodeB, and gNodeB?

These are names for cellular base station technologies used across different generations.

| Technology | Generation | Base Station |
| ---------- | ---------- | ------------ |
| GSM        | 2G         | BTS          |
| UMTS       | 3G         | NodeB        |
| LTE        | 4G         | eNodeB       |
| 5G NR      | 5G         | gNodeB       |

Each provides radio communication between mobile devices and the operator's network using its respective cellular technology.

### 6. What is the difference between RAN and the Core Network?

**RAN (Radio Access Network)** connects mobile devices to the operator's network through radio communication. It manages radio resources, wireless connectivity, and mobility.

**Core Network** manages subscriber authentication, registration, mobility, data sessions, routing, and connectivity to external networks such as the Internet.

**In short:** RAN handles radio access, while the Core Network manages broader network services and connectivity.

### 7. What main stages happen when a mobile phone connects to a cellular network?

The main stages are:

1. **Network Discovery:** The phone searches for available cellular networks.
2. **Cell Selection:** It selects a suitable cell and establishes initial radio communication.
3. **Subscriber Identification:** The network identifies the mobile subscription.
4. **Authentication:** The network verifies the subscriber using SIM/eSIM-based credentials.
5. **Registration:** The device registers with the cellular network.
6. **Data Session Establishment:** The network establishes the required data connectivity and IP configuration.
7. **Internet Access:** The phone can communicate with external IP networks.

The exact signaling procedures vary between cellular generations.

### 8. How does mobile data travel from a phone to an external server?

When a mobile application sends a request, data follows this simplified path:

```text
Mobile Phone
     |
     v
Cell Tower / Base Station
     |
     v
Radio Access Network (RAN)
     |
     v
Operator Core Network
     |
     v
Internet
     |
     v
External Server
```

The phone sends IP packets through its cellular radio connection. The base station forwards traffic through the operator's network, which routes it toward the destination server.

The response travels back through the network to the phone.

### 9. What are the key differences across 2G, 3G, 4G, and 5G?

| Generation | Technology     | Major Development                                                                                         |
| ---------- | -------------- | --------------------------------------------------------------------------------------------------------- |
| 2G         | GSM, CDMA      | Digital voice communication and SMS.                                                                      |
| 3G         | UMTS, CDMA2000 | Improved mobile data and multimedia services.                                                             |
| 4G         | LTE            | High-speed, all-IP mobile broadband.                                                                      |
| 5G         | 5G NR          | Higher capacity, improved latency capabilities, and support for advanced IoT and industrial applications. |

Each generation improves network capabilities, efficiency, and support for different communication services.

### 10. How does handover work, and why is it important?

**Handover** is the process of transferring a mobile device's active cellular connection from one cell to another.

As a user moves, the phone and network evaluate signal conditions. When another cell becomes more suitable, the network coordinates the transition to that cell.

Handover is important because it helps maintain connectivity during movement, such as while travelling in a car or train.

### 11. How do low-band, mid-band, and high-band spectrum differ?

| Spectrum               | Characteristics                                                                                                 |
| ---------------------- | --------------------------------------------------------------------------------------------------------------- |
| **Low-band**           | Wider coverage and better building penetration, generally with less available bandwidth.                        |
| **Mid-band**           | Balances coverage and capacity; widely used for 5G deployments.                                                 |
| **High-band (mmWave)** | Offers very high capacity and bandwidth but has shorter practical coverage and greater obstruction sensitivity. |

**In short:** Lower frequencies generally provide better coverage, while higher frequencies can provide greater capacity when sufficient bandwidth is available.

### 12. How does a mobile hotspot work, and how does CGNAT affect hosting a backend server on a mobile connection?

A **mobile hotspot** allows a smartphone to share its cellular Internet connection with other devices through Wi-Fi, USB, or Bluetooth.

The smartphone acts as both:

- A cellular client connected to the mobile operator.
- A local access point that shares connectivity with other devices.

Connected devices typically receive private IP addresses through DHCP, and the phone forwards their traffic through the cellular network.

**CGNAT (Carrier-Grade Network Address Translation)** allows a mobile operator to share public IPv4 addresses among multiple subscribers.

Because the operator performs additional address translation, incoming connections generally cannot reach a mobile device directly.

Consequently, configuring port forwarding on a phone or local device is usually insufficient to expose a backend server publicly.

**Possible alternatives:**

- Deploy the backend on a cloud server.
- Use a secure tunnelling service.
- Obtain a public IP address if the operator offers one.
- Use properly configured IPv6 connectivity where supported.

---

## Quick Revision

| Concept          | Remember                                                    |
| ---------------- | ----------------------------------------------------------- |
| Cellular Network | Wireless network divided into cells.                        |
| SIM/eSIM         | Subscriber identification and authentication.               |
| Base Station     | Provides cellular radio connectivity.                       |
| RAN              | Handles radio access and mobility.                          |
| Core Network     | Manages subscriber services, sessions, and routing.         |
| Handover         | Transfers an active connection between cells.               |
| 2G–5G            | Successive generations of cellular technology.              |
| Spectrum         | Radio frequencies used for cellular communication.          |
| Mobile Hotspot   | Shares cellular connectivity through a local network.       |
| CGNAT            | Allows multiple subscribers to share public IPv4 addresses. |

## Lesson Summary

Mobile Internet uses cellular networks to connect smartphones to external IP networks through base stations, radio access infrastructure, and the operator's core network.

SIM/eSIM-based authentication, network registration, data-session establishment, and handover make mobile connectivity possible.

Understanding these concepts helps backend developers investigate mobile connectivity, network latency, IP addressing, and server accessibility.

---

**Next recorded lesson: Check the next lesson title in your course curriculum.**
