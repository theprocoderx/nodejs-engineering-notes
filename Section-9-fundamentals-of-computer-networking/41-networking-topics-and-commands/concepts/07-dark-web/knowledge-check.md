## 15. Knowledge Check

### 1. What is the Dark Web?

The **Dark Web** is a part of the internet that is intentionally hidden from standard search engines and requires specialized software, configurations, or authorization to access. It is commonly accessed through networks such as Tor.

### 2. What is the difference between the Surface Web, Deep Web, and Dark Web?

- **Surface Web:** Publicly accessible websites that are indexed by standard search engines such as Google.
- **Deep Web:** Internet content that is not indexed by standard search engines, such as private databases, email accounts, subscription content, and online banking portals.
- **Dark Web:** A deliberately hidden part of the Deep Web that requires specialized software or configurations, such as Tor, to access.

### 3. Is all Deep Web content part of the Dark Web?

No. The Dark Web is only a small part of the Deep Web. Most Deep Web content consists of legitimate private or restricted resources, such as email accounts, internal company systems, and subscription-based services.

### 4. What does Tor stand for?

Tor originally stood for **The Onion Router**. It refers to the layered encryption and routing technique used by the Tor network.

### 5. What is the primary purpose of the Tor network?

The primary purpose of the Tor network is to improve users' privacy and anonymity by routing internet traffic through multiple volunteer-operated relays and using layered encryption to make it more difficult to identify the original source and destination of a connection.

### 6. What is onion routing?

**Onion routing** is a technique in which network traffic is encrypted in multiple layers and transmitted through several relays.

Each relay removes one layer of encryption to determine the next destination. This prevents a single relay from normally knowing both the original sender and the final destination.

### 7. What are the three common relay roles in a Tor circuit?

The three common relay roles are:

1. **Guard Relay (Entry Relay):** The first relay in a Tor circuit.
2. **Middle Relay:** The intermediate relay that forwards encrypted traffic.
3. **Exit Relay:** The final relay that forwards traffic to the destination on the public internet.

### 8. What information can a Guard Relay observe?

A Guard Relay can observe the user's IP address because it receives the connection directly from the user's device.

However, it does not normally know the final destination of the user's traffic because the traffic is protected by Tor's layered encryption.

### 9. What is the role of a Middle Relay?

A Middle Relay forwards encrypted traffic between the Guard Relay and the Exit Relay.

It does not normally know the original user's IP address or the final destination of the connection.

### 10. What is the role of an Exit Relay?

An Exit Relay forwards traffic from the Tor network to the destination server on the public internet.

It can observe the destination IP address and, when the application traffic is not encrypted, potentially inspect its contents. It does not normally know the original user's IP address.

### 11. What is a `.onion` address?

A `.onion` address is a special address used to access services hosted within the Tor network.

Unlike ordinary internet domain names, `.onion` addresses are not accessed through the conventional DNS system. They are used with Tor-compatible software, such as Tor Browser.

### 12. What is a Tor Onion Service?

A **Tor Onion Service** is a service hosted within the Tor network that can be accessed through a `.onion` address.

It allows users and service operators to communicate without exposing their ordinary public IP addresses to each other through the connection.

### 13. Why does a connection to an onion service not require an exit relay?

An onion service operates entirely within the Tor network. The client and onion service establish a connection through Tor circuits using a rendezvous mechanism.

Because the connection does not need to reach a server on the conventional public internet, an Exit Relay is not required.

### 14. What is Tor Browser?

**Tor Browser** is a privacy-focused web browser based on Firefox that routes browser traffic through the Tor network.

It includes privacy protections designed to reduce tracking, fingerprinting, and the exposure of identifying information while browsing.

### 15. Does Tor Browser automatically protect every application on a computer?

No. Tor Browser protects traffic generated through the browser itself.

Other applications, such as email clients, messaging applications, and download managers, do not automatically use the Tor network just because Tor Browser is running.

### 16. What is the difference between privacy and anonymity?

- **Privacy:** Protecting personal information and controlling who can access or observe your activities.
- **Anonymity:** Preventing activities from being linked to a particular identity.

For example, HTTPS provides privacy for data exchanged with a website by encrypting communication, while Tor helps improve anonymity by separating the user's IP address from the destination through multiple relays.

### 17. What is the difference between Tor, VPN, and proxy?

| Feature             | Tor                                          | VPN                                                        | Proxy                                     |
| ------------------- | -------------------------------------------- | ---------------------------------------------------------- | ----------------------------------------- |
| Primary purpose     | Privacy and anonymity                        | Encrypted connection and IP masking                        | Forwarding traffic through another server |
| Routing             | Multiple relays                              | Usually one VPN server or provider-managed route           | Usually one proxy server                  |
| Encryption          | Layered encryption within the Tor network    | Usually encrypts traffic between the device and VPN server | Depends on the proxy protocol             |
| IP visibility       | Destination generally sees the Exit Relay IP | Destination generally sees the VPN server IP               | Destination generally sees the proxy IP   |
| Trust requirement   | Distributed relay network                    | VPN provider                                               | Proxy operator                            |
| Typical performance | Often slower                                 | Usually faster than Tor                                    | Depends on the proxy                      |

**Important:** Tor, VPNs, and proxies provide different privacy and routing properties. None automatically guarantees complete anonymity.

### 18. Does Tor guarantee complete anonymity?

No. Tor improves anonymity, but it cannot guarantee complete anonymity.

Users may expose their identities through:

- Logging into personal accounts.
- Revealing identifying information.
- Browser fingerprinting.
- Downloading and opening unsafe files.
- Installing malicious browser extensions.
- Malware or compromised devices.
- Traffic correlation by sufficiently capable observers.

### 19. Why should HTTPS still be used when browsing through Tor?

HTTPS encrypts communication between the browser and the destination website.

Tor protects the routing path, but traffic leaving an Exit Relay for a website that does not use HTTPS may be readable or modified by someone observing that connection.

Using HTTPS provides an additional layer of protection for data such as login credentials, messages, and personal information.

### 20. What are some common risks to anonymity?

Common risks include:

1. Logging into accounts associated with your real identity.
2. Sharing personal information.
3. Browser fingerprinting and tracking.
4. Malware and compromised devices.
5. Opening malicious downloaded files.
6. Installing untrusted browser extensions.
7. Using applications that bypass Tor.
8. Disabling or weakening browser privacy protections.
9. Traffic correlation by powerful network observers.

### 21. Can a VPN guarantee complete anonymity?

No. A VPN cannot guarantee complete anonymity.

A VPN can hide the user's public IP address from destination websites and encrypt traffic between the user's device and the VPN server. However, the VPN provider may be able to observe connection metadata, and websites can still identify users through accounts, cookies, browser fingerprinting, and other tracking techniques.

### 22. What is the difference between encryption and anonymity?

- **Encryption:** Protects information by converting readable data into an unreadable format that requires the appropriate key to decrypt.
- **Anonymity:** Makes it difficult to associate an activity or communication with a particular identity.

Encryption protects the contents of communication, whereas anonymity protects the relationship between an activity and the person performing it.

A connection can be encrypted without being anonymous, and anonymity does not necessarily mean that all communication is encrypted.

### 23. Why should Tor Browser only be downloaded from its official source?

Tor Browser should be downloaded from its official website, **https://www.torproject.org/**, to reduce the risk of downloading modified, malicious, or counterfeit versions.

Unofficial versions may contain malware, spyware, or modifications that compromise privacy and security.

Users should also verify downloads when practical by checking the digital signature or published verification instructions.

### 24. Which PowerShell command displays active network connections?

The PowerShell command is:

```powershell
Get-NetTCPConnection
```

It displays TCP connection information, including local and remote IP addresses, ports, connection states, and owning process IDs.

To display only established TCP connections:

```powershell
Get-NetTCPConnection -State Established
```

An alternative command is:

```powershell
netstat -ano
```

The `-a` option displays active connections and listening ports, `-n` displays numerical addresses and ports, and `-o` displays the owning process ID (PID).

### 25. Why should users avoid opening untrusted files downloaded from unknown sources?

Files downloaded from unknown or untrusted sources may contain malware, ransomware, spyware, or other malicious code.

Opening such files can:

- Compromise the operating system.
- Steal passwords and personal information.
- Monitor user activities.
- Damage or encrypt important files.
- Provide attackers with unauthorized access.
- Expose information that could compromise anonymity.

Users should download files only from trusted sources, verify their authenticity when possible, and scan suspicious files with reputable security software before opening them.
