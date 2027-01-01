# 05. WLAN (Wireless Local Area Network) – Knowledge Check

### 1. What is a WLAN?

A **Wireless Local Area Network (WLAN)** is a type of local area network that connects devices wirelessly within a limited geographical area, such as a home, office, school, or campus.

WLANs commonly use Wi-Fi technology, which is based on the IEEE 802.11 family of wireless networking standards.

### 2. What is the difference between WLAN and Wi-Fi?

- **WLAN:** Describes a wireless local area network that connects devices within a limited geographical area.
- **Wi-Fi:** Refers to the wireless networking technology commonly used to implement WLANs.

In simple terms, WLAN describes the network, whereas Wi-Fi is the technology used to connect devices wirelessly.

### 3. Which IEEE standard family is used by Wi-Fi?

Wi-Fi is based on the **IEEE 802.11 family** of wireless networking standards.

Common standards include:

- IEEE 802.11n – Wi-Fi 4
- IEEE 802.11ac – Wi-Fi 5
- IEEE 802.11ax – Wi-Fi 6 / Wi-Fi 6E
- IEEE 802.11be – Wi-Fi 7

The supported frequency bands depend on the standard, access point, wireless adapter, and regulatory domain.

### 4. What is a Wireless Access Point?

A **Wireless Access Point (AP)** is a networking device that allows wireless clients to connect to a wired network using Wi-Fi.

It acts as a connection point between wireless devices and the network infrastructure.

An AP typically:

1. Broadcasts a wireless network.
2. Allows wireless clients to discover the network.
3. Authenticates and associates clients.
4. Exchanges wireless data with connected clients.
5. Forwards traffic to the connected network.

### 5. What is the difference between a wireless router and a standalone access point?

A **standalone access point** primarily provides wireless connectivity to an existing network.

A **wireless router** commonly combines several networking functions:

- Wireless Access Point
- Router
- Ethernet switch
- DHCP server
- NAT gateway
- Firewall

| Feature         | Standalone Access Point  | Wireless Router                 |
| --------------- | ------------------------ | ------------------------------- |
| Primary purpose | Provides wireless access | Routes traffic between networks |
| Wi-Fi           | Usually supported        | Usually supported               |
| Routing         | Not necessarily          | Yes                             |
| DHCP server     | Not necessarily          | Commonly included               |
| NAT             | Not necessarily          | Commonly included               |
| Firewall        | Depends on device        | Commonly included               |

### 6. What is an SSID?

**SSID (Service Set Identifier)** is the name used to identify a Wi-Fi network.

For example:

- Home-WiFi
- Office-Network
- Guest-Network
- MAGAN_5G

The network names displayed in a phone's or laptop's Wi-Fi list are SSIDs.

An SSID can be hidden from ordinary beacon advertisements, but hiding it does not provide meaningful security.

### 7. What is a BSSID?

**BSSID (Basic Service Set Identifier)** identifies a particular Basic Service Set, commonly represented by the MAC address of a wireless access point radio.

For example:

`d4:35:38:f6:0e:95`

The distinction is:

- **SSID:** Identifies the wireless network by its name.
- **BSSID:** Identifies a particular Basic Service Set, commonly associated with an AP radio.

In the practical experiment, the connected network had:

- SSID: `MAGAN_5G`
- BSSID: `d4:35:38:f6:0e:95`

### 8. Can multiple access points broadcast the same SSID?

Yes. Multiple access points can broadcast the same SSID while having different BSSIDs.

This is common in offices, colleges, and larger WLAN deployments.

It allows wireless clients to connect to the same logical wireless network while moving between different access points.

### 9. What is a wireless NIC?

A **Wireless Network Interface Card (Wireless NIC)** is the hardware that enables a device to communicate over Wi-Fi.

It may be:

- Built into a laptop motherboard.
- Integrated into a smartphone.
- Connected externally through USB.

A wireless adapter requires a compatible driver to communicate with the operating system.

In the practical experiment, two wireless adapters were detected:

1. Dell Wireless 1705 802.11b/g/n (2.4 GHz) — built-in adapter.
2. Realtek 8821CU Wireless LAN 802.11ac USB NIC — external USB adapter.

The Realtek adapter was connected to the WLAN during the experiment.

### 10. What are the three commonly used Wi-Fi frequency bands?

The three commonly used Wi-Fi frequency bands are:

1. **2.4 GHz:** Generally provides better coverage and compatibility.
2. **5 GHz:** Offers more channel options and can support higher data rates.
3. **6 GHz:** Provides additional spectrum for compatible modern Wi-Fi devices.

Actual availability depends on the country, regulatory rules, access point, and wireless client capabilities.

### 11. What are the advantages and disadvantages of the 2.4 GHz band?

**Advantages:**

- Generally provides longer range than 5 GHz under comparable conditions.
- Usually offers better wall penetration.
- Supports many older wireless devices.
- Provides broad device compatibility.

**Disadvantages:**

- Has limited available spectrum.
- Has fewer non-overlapping channels.
- Often experiences more congestion.
- Can experience interference from Bluetooth devices, microwave ovens, and nearby Wi-Fi networks.

In many regions, channels 1, 6, and 11 are commonly used as a non-overlapping 20 MHz channel plan.

### 12. Why can the 5 GHz band provide higher performance in some environments?

The 5 GHz band can provide higher performance because:

- It offers more channel options than 2.4 GHz in many regions.
- It can support wider channels and higher data rates.
- It often experiences less congestion.
- It can provide better performance when compatible devices have a strong signal.

However, 5 GHz generally has shorter range and weaker wall penetration than 2.4 GHz.

Actual performance also depends on channel width, interference, signal strength, and device capabilities.

### 13. What is the purpose of a Wi-Fi channel?

A **Wi-Fi channel** is a specific portion of radio-frequency spectrum used for wireless communication.

Access points use channels to transmit and receive wireless data.

Channels help organize wireless communication within frequency bands.

When nearby access points use the same or overlapping channels, they may compete for airtime and experience congestion.

In the practical experiment, the connected network used:

- SSID: `MAGAN_5G`
- Radio type: `802.11ac`
- Channel: `36`
- Frequency band: 5 GHz

### 14. What is the difference between infrastructure mode and ad hoc mode?

**Infrastructure Mode:**

In infrastructure mode, wireless clients communicate through a wireless access point.

Examples:

- Home Wi-Fi.
- Office Wi-Fi.
- College Wi-Fi.

**Ad Hoc Mode:**

In ad hoc mode, wireless devices communicate directly with each other without relying on a traditional wireless access point.

This can be useful for certain temporary or peer-to-peer wireless scenarios.

| Feature       | Infrastructure Mode   | Ad Hoc Mode                     |
| ------------- | --------------------- | ------------------------------- |
| Access point  | Required              | Not required                    |
| Communication | Through an AP         | Directly between devices        |
| Common use    | Home and office WLANs | Temporary peer-to-peer networks |

### 15. What are the three major IEEE 802.11 frame categories?

IEEE 802.11 defines three major frame categories:

1. **Management Frames:** Establish and manage wireless connections.
   - Beacon
   - Probe Request
   - Authentication
   - Association

2. **Control Frames:** Coordinate access to the wireless medium.
   - ACK
   - RTS
   - CTS

3. **Data Frames:** Carry user data, including IP packets and other network traffic.

These frame categories perform different functions in wireless communication.

### 16. What is CSMA/CA?

**CSMA/CA (Carrier Sense Multiple Access with Collision Avoidance)** is a medium-access mechanism used by Wi-Fi to help manage access to the shared wireless communication medium.

A simplified process:

1. A wireless device checks whether the channel is busy.
2. If the channel is busy, it waits.
3. If the channel is available, it waits for the required interval and uses a random backoff period.
4. It transmits when permitted.
5. The receiver may send an acknowledgment (ACK).

CSMA/CA attempts to reduce the likelihood of collisions, but it cannot guarantee that collisions will never occur.

### 17. What is the difference between CSMA/CA and CSMA/CD?

**CSMA/CA** stands for Carrier Sense Multiple Access with Collision Avoidance.

**CSMA/CD** stands for Carrier Sense Multiple Access with Collision Detection.

| Feature              | CSMA/CA                               | CSMA/CD                                |
| -------------------- | ------------------------------------- | -------------------------------------- |
| Common association   | Wi-Fi                                 | Traditional shared Ethernet            |
| Main approach        | Attempts to avoid collisions          | Detects collisions                     |
| Collision handling   | Backoff and retransmission mechanisms | Collision detection and retransmission |
| Communication medium | Shared wireless medium                | Traditional shared wired Ethernet      |

Wi-Fi cannot reliably detect collisions while transmitting in the same way traditional shared Ethernet did. Therefore, it uses collision avoidance mechanisms.

CSMA/CD is associated with legacy shared half-duplex Ethernet, not modern switched full-duplex Ethernet.

### 18. What are WPA2 and WPA3?

**WPA2 (Wi-Fi Protected Access 2)** and **WPA3 (Wi-Fi Protected Access 3)** are wireless security standards used to protect Wi-Fi communication and control network access.

**WPA2:**

- Commonly uses AES encryption with CCMP protection.
- Supports Personal authentication using a pre-shared password.
- Supports Enterprise authentication using 802.1X and an authentication server.

**WPA3:**

- Introduces stronger wireless authentication mechanisms.
- WPA3-Personal uses SAE (Simultaneous Authentication of Equals).
- Improves protection against certain password-guessing attacks.

In the practical experiment, the connected network `MAGAN_5G` used:

- Authentication: `WPA2-Personal`
- Cipher: `CCMP`

### 19. What is wireless roaming?

**Wireless roaming** occurs when a wireless client moves from one access point to another while maintaining connectivity to the same WLAN.

For example, an employee moves from one office floor to another and the laptop transitions from one access point to another.

Important IEEE 802.11 roaming enhancements include:

- **802.11k:** Helps clients discover nearby access points.
- **802.11v:** Provides wireless network management assistance, including transition recommendations.
- **802.11r:** Supports faster transitions between access points through Fast BSS Transition.

Roaming decisions are generally made by the client, although the wireless infrastructure can assist.

### 20. What is the difference between Wi-Fi link speed and actual Internet throughput?

**Wi-Fi link speed** is the negotiated physical-layer (PHY) data rate between a wireless client and an access point.

**Actual Internet throughput** is the amount of application data successfully transferred over the network in a given period.

They are different because actual throughput is affected by:

- Wireless signal strength.
- Channel congestion.
- Interference.
- Protocol overhead.
- Retransmissions.
- Router performance.
- ISP connection speed.
- Remote server performance.

For example, during the practical experiment, the connected Realtek adapter reported these link-rate observations:

| Observation        | Receive Rate | Transmit Rate | Signal |
| ------------------ | -----------: | ------------: | -----: |
| First observation  |     130 Mbps |      130 Mbps |    62% |
| Second observation |    97.5 Mbps |     97.5 Mbps |    55% |

These values represent reported Wi-Fi link rates, not measured Internet download or upload throughput.

The observations show that the reported link rate and signal percentage changed between measurements. They do not, by themselves, prove that the signal change caused the link-rate change.

**Important:** A higher Wi-Fi link speed does not guarantee the same level of actual Internet throughput.
