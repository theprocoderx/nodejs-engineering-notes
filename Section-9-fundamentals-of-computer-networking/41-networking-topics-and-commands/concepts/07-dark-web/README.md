# 07. Dark Web – Architecture, Tor, and Privacy Concepts

## 1. What Is the Dark Web?

The **Dark Web** is a part of the Internet that is intentionally accessible through specialized software, configurations, or authorization mechanisms rather than ordinary public web browsing.

It is commonly associated with anonymity networks such as Tor.

Unlike ordinary websites, Dark Web services may use special addresses, such as `.onion`, that are accessible through the Tor network.

The Dark Web has legitimate and illegitimate uses.

### Legitimate Uses

- Protecting journalists and their sources.
- Helping whistleblowers communicate securely.
- Supporting privacy-focused communication.
- Bypassing censorship in restrictive environments.
- Providing anonymous access to information.
- Protecting sensitive research and communication.

### Illegitimate Uses

- Illegal marketplaces.
- Distribution of stolen information.
- Fraud and scams.
- Malware distribution.
- Other criminal activities.

**Important:** The Dark Web itself is not inherently illegal. Its legality depends on the activities performed and applicable laws.

## 2. Surface Web vs Deep Web vs Dark Web

The Internet is commonly described using three categories.

### 2.1 Surface Web

The **Surface Web** consists of publicly accessible web pages that can generally be discovered through conventional search engines.

Examples:

- Public websites.
- News websites.
- Public blogs.
- Documentation websites.
- Public online resources.

Examples of websites:

- `https://www.google.com`
- `https://developer.mozilla.org`
- `https://github.com`

### 2.2 Deep Web

The **Deep Web** refers to web content that is not generally indexed by public search engines.

Much of it consists of ordinary, legitimate content that requires authentication or is dynamically generated.

Examples:

- Email inboxes.
- Online banking dashboards.
- Private cloud storage.
- Subscription-based content.
- Internal company portals.
- Private database records.

A page does not need to use special software to be part of the Deep Web.

For example, your private email inbox is part of the Deep Web because its contents are not publicly indexed.

### 2.3 Dark Web

The **Dark Web** refers to intentionally hidden services that require specialized software or network access.

Examples include:

- Tor onion services.
- Privacy-focused anonymous services.
- Hidden communication platforms.

### Comparison

| Feature                   | Surface Web    | Deep Web            | Dark Web                    |
| ------------------------- | -------------- | ------------------- | --------------------------- |
| Publicly accessible       | Generally yes  | Not necessarily     | Requires specialized access |
| Search-engine indexed     | Often          | Generally no        | Generally no                |
| Special software required | Usually no     | Usually no          | Often yes                   |
| Authentication            | Optional       | Common              | Depends on service          |
| Example                   | Public website | Private email inbox | Tor onion service           |

**Important:** The Dark Web is a small subset of the broader Deep Web. Not all Deep Web content is part of the Dark Web.

## 3. What Is Tor?

**Tor** stands for **The Onion Router**.

Tor is a privacy-focused network that routes Internet traffic through multiple volunteer-operated relays to make it more difficult to associate a user's network connection with the destination.

The Tor network is maintained by a distributed collection of relays operated by volunteers and organizations.

Tor is commonly used for:

- Privacy-focused browsing.
- Circumventing some forms of censorship.
- Accessing onion services.
- Reducing direct exposure of a user's IP address to destination websites.

The Tor Project develops and maintains Tor software and related privacy tools.

Official website:

https://www.torproject.org/

## 4. How Tor Works

Tor uses a technique called **Onion Routing**.

Instead of sending traffic directly to a destination, a Tor client constructs a circuit through multiple relays.

A typical Tor circuit contains three relays:

1. Guard Relay.
2. Middle Relay.
3. Exit Relay.

### Simplified Tor Architecture

```text
       User Device
            |
            |
       Tor Browser
            |
            |
       Guard Relay
            |
            |
       Middle Relay
            |
            |
       Exit Relay
            |
            |
     Destination Website
```

Each relay has a specific role.

### 4.1 Guard Relay

The Guard Relay is the first relay in a typical Tor circuit.

Responsibilities:

- Receives traffic from the Tor client.
- Knows the client's IP address.
- Forwards traffic to the next relay.
- Does not normally know the final destination.

### 4.2 Middle Relay

The Middle Relay forwards traffic between the Guard Relay and Exit Relay.

Responsibilities:

- Receives traffic from the previous relay.
- Forwards it to the next relay.
- Does not normally know both the original client and final destination.

### 4.3 Exit Relay

The Exit Relay is the final relay in a typical Tor circuit when accessing the ordinary Internet.

Responsibilities:

- Receives traffic from the Middle Relay.
- Sends the traffic toward the destination website.
- The destination website generally sees the Exit Relay's IP address rather than the user's original IP address.

**Important:** The Exit Relay can observe traffic leaving the Tor network if that traffic is not protected by application-layer encryption such as HTTPS. Use HTTPS wherever possible.

## 5. What Is Onion Routing?

**Onion Routing** is a communication technique in which data is protected using multiple layers of encryption.

Each relay removes or processes the layer intended for it and forwards the remaining protected data to the next relay.

This is why the technique is called onion routing: the data is protected by multiple encryption layers, similar to layers of an onion.

### Simplified Onion Routing Process

```text
Original Data
     |
     v
Layer 1 Encryption
     |
     v
Layer 2 Encryption
     |
     v
Layer 3 Encryption
     |
     v
Tor Circuit
     |
     v
Guard Relay
     |
     v
Middle Relay
     |
     v
Exit Relay
     |
     v
Destination
```

Each relay knows only the information needed for its part of the circuit.

### Why Multiple Relays?

Multiple relays help separate the knowledge of:

- Who is connecting.
- Where traffic is going.

For example:

- The Guard Relay knows the client's IP address but normally not the final destination.
- The Exit Relay knows the destination but normally not the client's original IP address.
- The Middle Relay forwards traffic between the two.

This architecture makes straightforward traffic correlation more difficult.

However, Tor does not guarantee complete anonymity.

## 6. What Is a .onion Address?

A `.onion` address is a special-purpose address used by Tor onion services.

Unlike ordinary domain names, onion addresses are not resolved through the traditional public DNS system.

They are accessed through the Tor network.

Example format:

```text
exampleaddress1234567890abcdef.onion
```

The address above is illustrative, not a real service.

Modern onion service addresses generally use version 3 addressing and contain 56 characters before the `.onion` suffix.

### Important Characteristics

- Onion services are accessed through Tor.
- Their addresses are cryptographically associated with the service identity.
- They do not require a conventional public IP address to be exposed to clients.
- Both the client and service can communicate through the Tor network.
- Onion services can provide end-to-end encryption within the Tor architecture.

## 7. What Are Tor Onion Services?

A **Tor Onion Service** is a service that is accessible through the Tor network without requiring the service to expose its ordinary public IP address.

Older documentation sometimes refers to these as hidden services.

### Simplified Onion Service Architecture

```text
        Tor Client
            |
            |
       Tor Network
            |
            |
       Introduction
       / Rendezvous
         Mechanism
            |
            |
       Tor Network
            |
            |
      Onion Service
```

Onion services use specialized mechanisms involving introduction points and rendezvous points.

The client and onion service establish a connection through the Tor network.

Unlike ordinary Tor browsing through an exit relay, connections to onion services remain within the Tor network.

### Important Difference

| Ordinary Tor Browsing                            | Tor Onion Service                                              |
| ------------------------------------------------ | -------------------------------------------------------------- |
| Connects to a conventional Internet website      | Connects to a `.onion` service                                 |
| Commonly uses an exit relay                      | Does not require an exit relay                                 |
| Website sees the exit relay's IP address         | Service does not need to reveal its ordinary public IP address |
| Uses the ordinary Internet beyond the exit relay | Communication remains within Tor                               |

## 8. Tor Browser

**Tor Browser** is a web browser designed to protect user privacy by routing its network connections through the Tor network.

It is based on Firefox technology and includes privacy-oriented modifications.

### Important Features

- Routes supported browser traffic through Tor.
- Reduces certain tracking techniques.
- Helps limit browser fingerprinting.
- Supports access to `.onion` websites.
- Includes privacy-focused security settings.
- Provides security levels that can restrict certain browser features.

### Security Levels

Tor Browser provides different security levels.

The available levels are designed to balance website compatibility and protection against potentially harmful browser features.

Higher security levels disable or restrict more functionality.

**Important:** Tor Browser does not automatically protect every application on your computer. Its protection applies primarily to traffic handled by the browser.

Official documentation:

https://support.torproject.org/

## 9. Tor vs VPN vs Proxy

Tor, VPNs, and proxies can all change how network traffic reaches its destination, but they have different architectures and privacy properties.

| Feature                | Tor                                                                                       | VPN                                           | Proxy                                |
| ---------------------- | ----------------------------------------------------------------------------------------- | --------------------------------------------- | ------------------------------------ |
| Architecture           | Distributed relay network                                                                 | VPN server or gateway                         | Forwarding server                    |
| Traffic routing        | Multiple relays                                                                           | Usually through VPN endpoint                  | Through proxy endpoint               |
| Encryption             | Between Tor circuit components; onion-service connections also have end-to-end protection | Depends on VPN protocol and configuration     | Not automatic                        |
| Destination visibility | Ordinary websites generally see Tor exit IP                                               | Websites generally see VPN exit IP            | Websites generally see proxy IP      |
| Trust model            | Distributed across multiple relays                                                        | Significant trust in VPN provider             | Significant trust in proxy provider  |
| Typical use            | Privacy and censorship resistance                                                         | Secure network connectivity and remote access | Application-level traffic forwarding |

### Important Distinction

A VPN does not automatically provide anonymity.

A VPN provider may be able to associate a user's connection with the traffic leaving its network, depending on its architecture, logging, and configuration.

Tor distributes trust across multiple relays, but traffic analysis and endpoint compromise remain possible.

## 10. Privacy and Anonymity

Privacy and anonymity are related but different concepts.

### Privacy

Privacy means controlling access to personal information and communication.

Examples:

- Protecting browsing activity.
- Encrypting sensitive information.
- Preventing unauthorized tracking.
- Restricting access to private communication.

### Anonymity

Anonymity means making it difficult to identify a person behind an action or communication.

Examples:

- Communicating without revealing an ordinary IP address to a destination.
- Publishing information through an anonymous service.
- Reducing direct links between identity and network activity.

### Is Tor Completely Anonymous?

No.

Tor improves privacy and makes certain forms of identification more difficult, but it cannot guarantee complete anonymity.

Potential risks include:

- Browser fingerprinting.
- User account identification.
- Malware on the endpoint.
- Incorrect browser configuration.
- Traffic correlation by capable observers.
- Revealing personal information voluntarily.
- Insecure application connections.

### Practical Privacy Guidelines

- Download Tor Browser only from the official Tor Project website.
- Keep the browser updated.
- Avoid installing unnecessary browser extensions.
- Do not reveal personal information on services where anonymity matters.
- Prefer HTTPS when visiting ordinary websites.
- Avoid downloading and opening untrusted files.
- Do not use personal accounts if your goal is to keep activity separate from your identity.
- Understand that Tor does not protect a compromised device.

## 11. How Websites Identify Network Connections

When a device connects to a conventional website, the destination server can generally observe the source IP address of the connection it receives.

### Direct Internet Connection

```text
Your Laptop
     |
     |
 Home Router
     |
     |
    ISP
     |
     |
Website Server

Website sees the public source IP
of your Internet connection.
```

### Tor Connection

```text
Your Laptop
     |
     |
 Tor Network
     |
     |
  Exit Relay
     |
     |
Website Server

Website generally sees the
Tor Exit Relay's IP address.
```

### VPN Connection

```text
Your Laptop
     |
     |
 VPN Tunnel
     |
     |
 VPN Server
     |
     |
Website Server

Website generally sees the
VPN server's public IP address.
```

These examples describe the network-level source address visible to the destination. They do not guarantee that the user cannot be identified through accounts, browser behavior, application data, or other information.

## 12. Practical Experiments

These experiments focus on understanding network privacy concepts without visiting unknown or potentially harmful websites.

### Experiment 1: Check Your Public IP Address

Using Windows PowerShell:

```powershell
curl.exe https://api.ipify.org
```

Record the result.

This shows the public source IP address observed by the external service.

### Experiment 2: Check DNS Resolution

```powershell
nslookup google.com
```

Observe:

- DNS server.
- Resolved IP addresses.
- Query response.

### Experiment 3: Inspect the Network Route

```powershell
tracert google.com
```

Observe the network hops reported between your system and the destination.

Some routers may not respond to traceroute probes.

### Experiment 4: Inspect Active Connections

```powershell
netstat -ano
```

This displays active network connections and listening ports.

You can also use:

```powershell
Get-NetTCPConnection
```

This provides structured TCP connection information.

### Experiment 5: Compare a Direct Connection with Tor Browser

After installing Tor Browser from the official website:

https://www.torproject.org/

1. Open a conventional IP-checking website in your normal browser.
2. Record the displayed public IP address.
3. Open the same service in Tor Browser.
4. Record the displayed IP address.
5. Compare the results.

Expected observation:

- Your ordinary browser generally displays the public source IP of your Internet connection.
- Tor Browser generally displays the IP address of the Tor exit relay.

The results may change because Tor circuits and exit relays can change.

### Experiment 6: Understand HTTPS

Open a conventional HTTPS website and inspect its connection information in the browser.

Observe:

- Whether HTTPS is used.
- The website's certificate information.
- The encrypted connection indicator.

HTTPS protects application traffic between the browser and website, including when using Tor, provided the connection is correctly established.

## 13. Common Misconceptions

### Misconception 1: The Dark Web and Deep Web Are the Same

Incorrect.

The Dark Web is a specialized part of the broader Deep Web.

### Misconception 2: Everything on the Dark Web Is Illegal

Incorrect.

The Dark Web has legitimate uses, including journalism, privacy, and censorship resistance.

### Misconception 3: Tor Guarantees Complete Anonymity

Incorrect.

Tor improves privacy, but endpoint security, user behavior, and traffic analysis can still create identification risks.

### Misconception 4: A VPN and Tor Are the Same

Incorrect.

Tor uses a distributed relay network, whereas a conventional VPN routes traffic through a VPN endpoint.

### Misconception 5: Encryption and Anonymity Are the Same

Incorrect.

Encryption protects the confidentiality of data. Anonymity makes it difficult to identify the person communicating.

A system may provide encryption without anonymity, or anonymity protections without encrypting every part of a communication.

## 14. Important Observations

- The Surface Web contains publicly accessible content commonly indexed by search engines.
- The Deep Web contains content that is not generally indexed by public search engines.
- The Dark Web uses specialized access mechanisms and includes Tor onion services.
- Tor stands for The Onion Router.
- Tor uses multiple relays to make traffic analysis more difficult.
- Onion routing uses layered encryption.
- A typical Tor circuit uses Guard, Middle, and Exit relays.
- Onion services use `.onion` addresses.
- Connections to onion services do not require an exit relay.
- VPNs, proxies, and Tor have different architectures and trust models.
- Privacy and anonymity are related but distinct concepts.
- Tor does not guarantee complete anonymity or protect a compromised endpoint.

## 15. Knowledge Check

1. What is the Dark Web?
2. What is the difference between the Surface Web, Deep Web, and Dark Web?
3. Is all Deep Web content part of the Dark Web?
4. What does Tor stand for?
5. What is the primary purpose of the Tor network?
6. What is onion routing?
7. What are the three common relay roles in a Tor circuit?
8. What information can a Guard Relay observe?
9. What is the role of a Middle Relay?
10. What is the role of an Exit Relay?
11. What is a `.onion` address?
12. What is a Tor Onion Service?
13. Why does a connection to an onion service not require an exit relay?
14. What is Tor Browser?
15. Does Tor Browser automatically protect every application on a computer?
16. What is the difference between privacy and anonymity?
17. What is the difference between Tor, VPN, and proxy?
18. Does Tor guarantee complete anonymity?
19. Why should HTTPS still be used when browsing through Tor?
20. What are some common risks to anonymity?
21. Can a VPN guarantee complete anonymity?
22. What is the difference between encryption and anonymity?
23. Why should Tor Browser only be downloaded from its official source?
24. Which PowerShell command displays active network connections?
25. Why should users avoid opening untrusted files downloaded from unknown sources?
