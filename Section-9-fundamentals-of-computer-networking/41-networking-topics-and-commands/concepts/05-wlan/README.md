# 05. WLAN (Wireless Local Area Network)

## 1. What Is a WLAN?

A **Wireless Local Area Network (WLAN)** is a type of local area network that connects devices wirelessly within a limited geographical area, such as a home, office, school, or campus.

WLANs commonly use Wi-Fi technology, which is based on the IEEE 802.11 family of wireless networking standards.

Instead of using Ethernet cables for every device, WLANs use radio waves to transmit and receive data.

### Examples of WLAN Devices

- Laptops
- Smartphones
- Tablets
- Smart TVs
- Wireless printers
- Wireless security cameras
- Wi-Fi access points
- Wireless routers

### Example: Home WLAN

```text
                 Internet
                    |
                 ISP Network
                    |
                Wi-Fi Router
                 /    |    \
                /     |     \
           Laptop   Phone   Smart TV

```

In this example:

- The router connects the home network to the Internet.
- Wireless devices connect to the router using Wi-Fi.
- Devices can communicate with other devices on the local network, depending on network configuration and security policies.

**Important:** WLAN describes the wireless local network. Wi-Fi is the commonly used technology for implementing WLANs.

## 2. What Is Wi-Fi?

**Wi-Fi** is a wireless networking technology that allows compatible devices to exchange data over radio frequencies.

Wi-Fi is based on IEEE 802.11 standards.

Some commonly known standards include:

| Standard      | Wi-Fi Generation   | Frequency Bands                |
| :------------ | :----------------- | :----------------------------- |
| IEEE 802.11n  | Wi-Fi 4            | 2.4 GHz and 5 GHz              |
| IEEE 802.11ac | Wi-Fi 5            | 5 GHz                          |
| IEEE 802.11ax | Wi-Fi 6 / Wi-Fi 6E | 2.4 GHz, 5 GHz, and 6 GHz (6E) |
| IEEE 802.11be | Wi-Fi 7            | 2.4 GHz, 5 GHz, and 6 GHz      |

Actual band support depends on the access point, wireless adapter, regulatory domain, and device capabilities.

## 3. What Is a Wireless Access Point (AP)?

A **Wireless Access Point (AP)** is a networking device that allows wireless clients to connect to a wired network using Wi-Fi.

It acts as a connection point between wireless devices and the network infrastructure.

### How an Access Point Works

1. The AP broadcasts a wireless network.
2. A wireless client discovers the network.
3. The client authenticates and associates with the AP.
4. The client exchanges wireless data with the AP.
5. The AP forwards traffic into the connected network.

### Access Point vs Wireless Router

| Feature         | Access Point                     | Wireless Router                 |
| :-------------- | :------------------------------- | :------------------------------ |
| Primary purpose | Provides wireless network access | Routes traffic between networks |
| Wi-Fi           | Usually supported                | Usually supported               |
| Routing         | Not necessarily                  | Yes                             |
| DHCP server     | Not necessarily                  | Commonly included               |
| NAT             | Not necessarily                  | Commonly included               |
| Firewall        | Depends on device                | Commonly included               |

A wireless router commonly combines multiple functions:

- Wireless access point
- Router
- Ethernet switch
- DHCP server
- NAT gateway
- Firewall

A standalone access point may simply provide wireless connectivity to an existing wired network.

## 4. Important WLAN Terminology

### 4.1 SSID (Service Set Identifier)

An **SSID** is the name used to identify a Wi-Fi network.

For example:

```text
Home-WiFi
Office-Network
Guest-Network

```

When you open the Wi-Fi network list on your phone or laptop, the displayed network names are SSIDs.

An SSID can be configured to be hidden, meaning it is not included in ordinary beacon advertisements. However, hiding an SSID does not provide meaningful security.

### 4.2 BSSID (Basic Service Set Identifier)

A **BSSID** identifies a particular Basic Service Set, commonly represented by the MAC address of the wireless access point radio.

Example:

```text
AA:BB:CC:11:22:33

```

The distinction:

- SSID identifies the wireless network name.
- BSSID identifies a particular access point radio or Basic Service Set.

Multiple access points can broadcast the same SSID while having different BSSIDs.

This is common in larger WLAN deployments.

### 4.3 Wireless Client

A wireless client is a device that connects to a WLAN.

Examples:

- Laptop
- Smartphone
- Tablet
- Smart TV

The wireless adapter in the client device communicates with the access point.

### 4.4 Wireless Adapter (NIC)

A **Wireless Network Interface Card (Wireless NIC)** is the hardware that enables a device to communicate over Wi-Fi.

It may be:

- Built into a laptop motherboard.
- Integrated into a smartphone.
- Connected externally through USB.

The wireless adapter requires compatible drivers to communicate with the operating system.

## 5. Wi-Fi Frequency Bands

Wi-Fi operates across several radio-frequency bands. The most commonly used are 2.4 GHz, 5 GHz, and 6 GHz.

### 5.1 2.4 GHz Band

Characteristics:

- Generally provides better range than 5 GHz under comparable conditions.
- Often performs better through walls and obstacles.
- Has fewer non-overlapping channels.
- Is more likely to experience interference from other devices.
- Commonly supports older Wi-Fi devices.

Potential sources of interference include:

- Nearby Wi-Fi networks
- Bluetooth devices
- Microwave ovens
- Other devices using the same frequency range

### 5.2 5 GHz Band

Characteristics:

- Offers more channel options than 2.4 GHz in many regions.
- Can support higher data rates.
- Often experiences less congestion than 2.4 GHz.
- Generally has shorter range and weaker wall penetration than 2.4 GHz.
- Channel availability depends on local regulations.

### 5.3 6 GHz Band

Characteristics:

- Provides additional spectrum for compatible Wi-Fi devices.
- Supports newer Wi-Fi technologies, including Wi-Fi 6E and Wi-Fi 7.
- Can provide more capacity and less congestion.
- Requires compatible routers and client adapters.
- Has shorter practical range through obstacles compared with lower frequencies.

6 GHz availability and permitted channels depend on the country's regulatory rules.

### Frequency Band Comparison

| Feature              | 2.4 GHz                    | 5 GHz              | 6 GHz                      |
| :------------------- | :------------------------- | :----------------- | :------------------------- |
| Typical range        | Longer                     | Medium             | Shorter                    |
| Wall penetration     | Generally better           | Lower              | Lower                      |
| Congestion           | Often higher               | Often lower        | Often lower                |
| Available spectrum   | Limited                    | More               | More                       |
| Device compatibility | Very common                | Common             | Newer compatible devices   |
| Common use           | Coverage and compatibility | Speed and capacity | High-capacity modern WLANs |

**Important:** Higher frequency does not automatically mean higher Internet speed. Actual performance depends on channel width, signal strength, interference, Wi-Fi generation, client capabilities, and the Internet connection.

## 6. Wi-Fi Channels

A **Wi-Fi channel** is a specific portion of radio-frequency spectrum used by wireless communication.

Wireless access points use channels to transmit and receive data.

### Why Are Channels Important?

When nearby access points use the same or overlapping channels, wireless networks may compete for airtime and experience interference or congestion.

Choosing suitable channels can improve WLAN performance.

### 2.4 GHz Channels

In many regions, 2.4 GHz Wi-Fi uses channels 1 through 13, although permitted channels depend on local regulations.

Channels 1, 6, and 11 are commonly used as a non-overlapping channel plan in regions using the corresponding channel layout.

### 5 GHz and 6 GHz Channels

These bands provide additional channel options.

However, some 5 GHz channels are subject to Dynamic Frequency Selection (DFS) requirements. The access point may need to detect radar signals and change channels when required.

Channel availability and permitted channel widths vary by country.

**Important:** A channel number is not a separate frequency band. It identifies a specific channel within a frequency band.

## 7. WLAN Modes and Architecture

### 7.1 Infrastructure Mode

Infrastructure mode is the most common WLAN architecture.

Wireless clients communicate through an access point.

```text
       Laptop
          |
          |
      Wi-Fi AP
          |
          |
     Wired Network

```

Examples:

- Home Wi-Fi
- Office Wi-Fi
- College Wi-Fi

### 7.2 Ad Hoc Mode

In ad hoc mode, wireless devices communicate directly with each other without relying on a traditional wireless access point.

```text
       Laptop A
          |
          |
       Laptop B
          |
          |
       Laptop C

```

This is useful for certain temporary or peer-to-peer wireless scenarios.

Modern operating systems may implement direct wireless communication using other technologies rather than traditional ad hoc networking.

## 8. How Wi-Fi Communication Works

Wi-Fi uses radio waves to exchange data between wireless clients and access points.

A simplified connection process:

1. **Scanning:** The client searches for available wireless networks.
2. **Discovery:** The client identifies a network through wireless management frames.
3. **Authentication:** The client performs the required authentication procedure.
4. **Association:** The client establishes an association with the access point.
5. **IP Configuration:** The client obtains network configuration, commonly through DHCP.
6. **Communication:** The client exchanges data over the WLAN.

### Important Wi-Fi Frame Types

IEEE 802.11 defines three major frame categories:

| Frame Type        | Purpose                                   | Examples                                           |
| :---------------- | :---------------------------------------- | :------------------------------------------------- |
| Management Frames | Establish and manage wireless connections | Beacon, Probe Request, Authentication, Association |
| Control Frames    | Coordinate access to the wireless medium  | ACK, RTS, CTS                                      |
| Data Frames       | Carry user data                           | IP packets and other network traffic               |

A Wi-Fi frame is not the same thing as an Ethernet frame. Both operate at the Data Link layer, but they use different frame formats.

## 9. How Wi-Fi Handles Shared Wireless Media

Unlike a traditional full-duplex Ethernet connection, Wi-Fi clients share a wireless communication medium.

Wi-Fi uses **CSMA/CA (Carrier Sense Multiple Access with Collision Avoidance)** to help manage access to the wireless medium.

A simplified process:

1. A wireless device checks whether the channel is busy.
2. If the channel is busy, it waits.
3. If the channel is available, it waits for the required interval and uses a random backoff period.
4. It transmits when permitted.
5. The receiver may send an acknowledgment (ACK).

### CSMA/CA vs CSMA/CD

| Feature            | CSMA/CA                               | CSMA/CD                                |
| :----------------- | :------------------------------------ | :------------------------------------- |
| Full form          | Collision Avoidance                   | Collision Detection                    |
| Common association | Wi-Fi                                 | Traditional shared Ethernet            |
| Main approach      | Attempts to avoid collisions          | Detects collisions                     |
| Collision handling | Backoff and retransmission mechanisms | Collision detection and retransmission |

Wi-Fi cannot reliably detect collisions while transmitting in the same way traditional shared Ethernet did. Therefore, it uses collision avoidance mechanisms.

## 10. Wireless Security

Wireless networks need security because radio signals can be received by devices within transmission range.

Wi-Fi security protocols help protect wireless communication and control network access.

### Common Wi-Fi Security Standards

| Standard | Description                                        |
| :------- | :------------------------------------------------- |
| WEP      | Obsolete and insecure                              |
| WPA      | Older transitional security protocol               |
| WPA2     | Uses AES-CCMP in its standard secure configuration |
| WPA3     | Newer security standard with stronger protections  |

### WPA2

WPA2 commonly uses:

- AES encryption
- CCMP protection
- Personal authentication using a pre-shared password
- Enterprise authentication using 802.1X and an authentication server

### WPA3

WPA3 improves wireless security and introduces stronger authentication mechanisms.

WPA3-Personal uses **SAE (Simultaneous Authentication of Equals)** instead of the traditional WPA2-Personal PSK authentication handshake.

### WLAN Security Best Practices

- Use WPA2-AES or WPA3 where supported.
- Avoid WEP and obsolete WPA configurations.
- Use a strong, unique Wi-Fi password.
- Keep router firmware updated.
- Disable WPS if it is not needed.
- Use a separate guest network for visitors.
- Change default router administrator credentials.
- Avoid exposing router administration interfaces to the public Internet.

## 11. Wireless Roaming

**Wireless roaming** occurs when a wireless client moves from one access point to another while maintaining connectivity to the same WLAN.

For example, an employee walks from one office floor to another.

```text
          Access Point A
                |
             Laptop
                |
          Moves to another area
                |
          Access Point B

```

If both access points provide the same WLAN and the network is configured appropriately, the client can transition between them.

Roaming decisions are generally made by the client, although infrastructure can assist.

### Important IEEE 802.11 Roaming Enhancements

- **802.11k:** Helps clients discover nearby access points.
- **802.11v:** Provides wireless network management assistance, including transition recommendations.
- **802.11r:** Supports faster transitions between access points through Fast BSS Transition.

These enhancements can improve roaming performance, but client and access-point support is required.

## 12. WLAN Performance Factors

Several factors influence wireless network performance:

### 12.1 Signal Strength

A weak signal can reduce data rates and increase retransmissions.

### 12.2 Distance

Increasing distance from an access point generally reduces received signal strength.

### 12.3 Physical Obstacles

Walls, floors, furniture, and metal objects can weaken or reflect radio signals.

### 12.4 Interference

Other wireless networks and devices can compete for the same radio spectrum.

### 12.5 Channel Congestion

Too many devices using the same channel can reduce available airtime.

### 12.6 Wireless Adapter Capability

The Wi-Fi generation, antenna configuration, supported bands, and driver can affect performance.

### 12.7 Router Capability

The router's supported standards, channel widths, processing capacity, and configuration also influence performance.

**Important:** Wi-Fi link speed is not the same as Internet throughput. A wireless connection may report a high link rate while actual file-transfer or Internet throughput is considerably lower.

## 13. Practical Experiments Using Windows PowerShell

The following experiments were performed on a Windows laptop using two wireless adapters. The observations below are based on the actual command outputs collected during the WLAN practical.

### Test Environment

| Component                 | Observed configuration                       |
| :------------------------ | :------------------------------------------- |
| Operating system          | Windows 10                                   |
| Built-in wireless adapter | Dell Wireless 1705 802.11b/g/n (2.4 GHz)     |
| External wireless adapter | Realtek 8821CU Wireless LAN 802.11ac USB NIC |
| Connected interface       | WiFi 2                                       |
| Connected SSID            | MAGAN_5G                                     |
| Router LAN address        | `192.168.31.1`                               |
| Laptop IPv4 address       | `192.168.31.64`                              |
| Connected radio type      | 802.11ac                                     |
| Connected channel         | 36                                           |
| Authentication            | WPA2-Personal                                |
| Cipher                    | CCMP                                         |

### Experiment 1: Display Wireless Interface Information

**Command:**

```powershell
netsh wlan show interfaces
```

**Observed results for the connected `WiFi 2` interface:**

| Property       | Observed value                               |
| :------------- | :------------------------------------------- |
| Interface      | WiFi 2                                       |
| Adapter        | Realtek 8821CU Wireless LAN 802.11ac USB NIC |
| SSID           | MAGAN_5G                                     |
| Radio type     | 802.11ac                                     |
| Authentication | WPA2-Personal                                |
| Cipher         | CCMP                                         |
| Channel        | 36                                           |
| Receive rate   | 130 Mbps                                     |
| Transmit rate  | 130 Mbps                                     |
| Signal         | 62%                                          |

**Analysis:**

- `MAGAN_5G` is the SSID of the connected wireless network.
- `802.11ac` identifies the connected Wi-Fi generation as Wi-Fi 5.
- Channel 36 is in the 5 GHz band.
- WPA2-Personal is the authentication mode, while CCMP is the data-protection cipher.
- The 130 Mbps receive and transmit values are negotiated PHY link rates, not guaranteed application throughput.

### Experiment 2: Discover Nearby Wireless Networks

**Command:**

```powershell
netsh wlan show networks
```

**Observed results:**

The scan detected:

- 16 wireless networks through the built-in `WiFi` interface.
- 14 wireless networks through the external `WiFi 2` interface.

Some of the detected SSIDs were:

| SSID               | Authentication | Encryption |
| :----------------- | :------------- | :--------- |
| MAGAN_5G           | WPA2-Personal  | CCMP       |
| MAGAN              | WPA2-Personal  | CCMP       |
| TP-Link_6AB3       | WPA2-Personal  | CCMP       |
| Airtel_shiv_0197   | WPA2-Personal  | CCMP       |
| realme C83 5G 9169 | WPA3-Personal  | CCMP       |
| Tapo_Cam_0B0D      | Open           | None       |

**Analysis:**

- The scan shows that multiple WLANs were detectable from the laptop's location.
- The two adapters detected different numbers of networks, which can happen because of differences in adapter capabilities, antenna characteristics, driver behavior, and scan conditions.
- `Tapo_Cam_0B0D` was reported as an open network with no Wi-Fi encryption. This does not mean that every application using that network necessarily sends unencrypted data; application-layer encryption such as HTTPS is separate.

### Experiment 3: Inspect BSSIDs, Signal Strength, Radio Types, and Channels

**Command:**

```powershell
netsh wlan show networks mode=bssid
```

**Selected observed results:**

| SSID               | BSSID               | Signal | Radio type | Channel |
| :----------------- | :------------------ | -----: | :--------- | ------: |
| Airtel_shiv_0197   | `30:15:77:fd:de:b6` |    72% | 802.11ax   |       6 |
| MAGAN              | `d4:35:38:f6:0e:94` |    56% | 802.11n    |      11 |
| TP-Link_6AB3       | `ac:15:a2:c6:6a:b3` |    82% | 802.11n    |       3 |
| realme C83 5G 9169 | `6a:7d:3e:ed:a1:2a` |    82% | 802.11ac   |      11 |
| Tenda_6A37D0       | `04:95:e6:6a:37:d0` |    36% | 802.11n    |       5 |
| MAGAN_5G           | `d4:35:38:f6:0e:95` |    62% | 802.11ac   |      36 |

**Analysis:**

The `MAGAN` and `MAGAN_5G` networks were reported with different BSSIDs:

```text
MAGAN
BSSID   : d4:35:38:f6:0e:94
Radio   : 802.11n
Channel : 11

MAGAN_5G
BSSID   : d4:35:38:f6:0e:95
Radio   : 802.11ac
Channel : 36
```

This demonstrates that the two wireless network names are associated with distinct BSSIDs and operate on different channels. The scan is consistent with `MAGAN` operating on 2.4 GHz and `MAGAN_5G` operating on 5 GHz.

The scan also detected several nearby networks on 2.4 GHz channels such as 3, 5, 6, and 11. Networks using overlapping channels can compete for airtime and contribute to congestion. A scan alone does not prove that harmful interference occurred; it shows the channel environment visible to the adapter.

### Experiment 4: Inspect Wireless Adapter Capabilities and Drivers

**Command:**

```powershell
netsh wlan show drivers
```

**Observed built-in adapter:**

```text
Driver  : Dell Wireless 1705 802.11b/g/n (2.4GHZ)
Vendor  : Qualcomm Communications Inc.
Provider: Qualcomm Communications Inc.
Version : 10.0.0.349

Radio types supported:
802.11b 802.11g 802.11n
```

**Observed external adapter:**

```text
Driver  : Realtek 8821CU Wireless LAN 802.11ac USB NIC
Vendor  : Realtek Semiconductor Corp.
Provider: Realtek Semiconductor Corp.
Version : 1030.52.1216.2025

Radio types supported:
802.11n 802.11g 802.11b 802.11ac 802.11n 802.11a
```

**Analysis:**

- The built-in Dell adapter supports 802.11b/g/n and is identified as a 2.4 GHz adapter.
- The external Realtek adapter supports 802.11ac and 802.11a, enabling it to connect to compatible 5 GHz networks.
- The laptop connected to `MAGAN_5G` through the Realtek adapter using 802.11ac.
- The adapter's supported capabilities do not determine the security mode of every network it connects to. The connected access point and negotiated configuration also matter.

### Experiment 5: Test Connectivity to the Wireless Router

**Command:**

```powershell
ping 192.168.31.1
```

**Observed output:**

```text
Pinging 192.168.31.1 with 32 bytes of data:

Reply from 192.168.31.1: bytes=32 time=3ms TTL=64
Reply from 192.168.31.1: bytes=32 time=3ms TTL=64
Reply from 192.168.31.1: bytes=32 time=3ms TTL=64
Reply from 192.168.31.1: bytes=32 time=3ms TTL=64

Ping statistics:
    Packets: Sent = 4, Received = 4, Lost = 0 (0% loss)

Minimum = 3ms, Maximum = 3ms, Average = 3ms
```

**Analysis:**

- `192.168.31.1` is the local router's LAN address.
- All four ICMP Echo Requests received replies.
- Packet loss was 0%.
- The measured average round-trip time was 3 ms.

**Conclusion:** The laptop successfully communicated with its local wireless gateway during this test. This confirms local IP connectivity to the router, but does not by itself prove that Internet access is working.

### Experiment 6: Compare Wireless Link Rates

The following observations were collected by running `netsh wlan show interfaces` at different times.

**First observation:**

```text
Radio type             : 802.11ac
Channel                : 36
Receive rate (Mbps)    : 130
Transmit rate (Mbps)   : 130
Signal                 : 62%
```

**Second observation:**

```text
Radio type             : 802.11ac
Channel                : 36
Receive rate (Mbps)    : 97.5
Transmit rate (Mbps)   : 97.5
Signal                 : 55%
```

**Analysis:**

The reported link rate changed from 130 Mbps to 97.5 Mbps. The signal indicator also changed from 62% to 55%, while the radio type and channel remained the same.

Wi-Fi link rates can change dynamically as the devices adapt to current radio conditions. Possible factors include signal quality, interference, retransmissions, channel conditions, and the capabilities of the communicating devices.

**Important:** The two observations show a change in reported signal and link rate. They do not establish that the signal change alone caused the link-rate change. The values are PHY rates, not actual file-transfer or Internet throughput.

### Experiment 7: Display IP Configuration

**Command:**

```powershell
ipconfig
```

For the wireless interface, inspect:

- IPv4 address
- Subnet mask
- Default gateway

**Observed network values:**

| Property            | Value             |
| :------------------ | :---------------- |
| Laptop IPv4 address | `192.168.31.64`   |
| Default gateway     | `192.168.31.1`    |
| Network             | `192.168.31.0/24` |

These values identify the laptop's local IPv4 network and its router gateway.

### Experiment 8: Inspect Wireless Interface Statistics at Different Locations

**Command:**

```powershell
netsh wlan show interfaces
```

Run the command at different locations and compare the signal percentage, receive rate, and transmit rate.

**Observation:** Signal strength and negotiated link rate can vary with distance, obstacles, and radio conditions. Signal percentage is an operating-system-reported indicator; it is not a direct measurement of throughput or a universally calibrated signal-quality value.

## 14. Practical Experiment: Inspect Wi-Fi Traffic Using Wireshark

Wireshark can help inspect network traffic generated by devices communicating over a WLAN.

A normal Windows Wi-Fi capture commonly shows traffic after the wireless adapter and driver have processed it. Capturing raw IEEE 802.11 management and control frames generally requires monitor-mode support from the adapter and driver.

### Useful Display Filters

For IP traffic:

```text
ip
```

For DNS traffic:

```text
dns
```

For ICMP traffic:

```text
icmp
```

For DHCP traffic:

```text
dhcp
```

For TCP traffic:

```text
tcp
```

If the adapter and driver support monitor mode, raw 802.11 traffic may also be available for inspection, including management frames such as beacons and probe requests.

**Observation:** Identify the protocols generated when a device communicates over the WLAN. Do not assume that a normal Wi-Fi interface capture contains every over-the-air 802.11 frame.

## 15. Practical Findings and Observations

The experiments produced the following findings:

- The laptop had two wireless adapters: a built-in Dell Wireless 1705 adapter and an external Realtek 8821CU USB adapter.
- The external Realtek adapter was connected to the `MAGAN_5G` WLAN.
- The connected network used 802.11ac (Wi-Fi 5), channel 36, WPA2-Personal authentication, and CCMP encryption.
- The `MAGAN` and `MAGAN_5G` networks were reported with different BSSIDs and operated on different channels.
- The nearby-network scan detected multiple WLANs, including networks using 802.11n, 802.11ac, and 802.11ax.
- Several detected 2.4 GHz networks used different but potentially overlapping channels.
- The built-in and external adapters reported different wireless capabilities.
- A ping to the local router at `192.168.31.1` completed with 0% packet loss and an average RTT of 3 ms during the recorded test.
- The connected wireless link rate was observed at both 130 Mbps and 97.5 Mbps at different times.
- The reported signal indicator changed from 62% to 55% between those two observations.
- The reported link rate is a PHY rate and should not be treated as actual application throughput.

## 16. Knowledge Check

## 16. Knowledge Check

1. What is a WLAN?
2. What is the difference between WLAN and Wi-Fi?
3. Which IEEE standard family is used by Wi-Fi?
4. What is a Wireless Access Point?
5. What is the difference between a wireless router and a standalone access point?
6. What is an SSID?
7. What is a BSSID?
8. Can multiple access points broadcast the same SSID?
9. What is a wireless NIC?
10. What are the three commonly used Wi-Fi frequency bands?
11. What are the advantages and disadvantages of the 2.4 GHz band?
12. Why can the 5 GHz band provide higher performance in some environments?
13. What is the purpose of a Wi-Fi channel?
14. What is the difference between infrastructure mode and ad hoc mode?
15. What are the three major IEEE 802.11 frame categories?
16. What is CSMA/CA?
17. What is the difference between CSMA/CA and CSMA/CD?
18. What are WPA2 and WPA3?
19. What is wireless roaming?
20. What is the difference between Wi-Fi link speed and actual Internet throughput?
