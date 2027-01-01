# 06. Tunneling and VPN (Virtual Private Network)

## 1. What Is Network Tunneling?

**Network tunneling** is a technique used to transport one type of network traffic through another network by encapsulating the original packets inside another protocol.

The encapsulated traffic travels through an intermediate network as if it were being carried through a logical tunnel.

Tunneling is commonly used for:

- Connecting private networks over the Internet.
- Remote access to internal resources.
- Secure communication between geographically separated networks.
- Carrying IPv6 traffic over IPv4 infrastructure.
- Connecting remote systems through SSH.
- Supporting VPN connections.

### Basic Example

Suppose a company has two private networks in different locations.

```text
Office A                              Office B

Private Network                       Private Network
192.168.1.0/24                        192.168.2.0/24
      |                                     |
   Router A                               Router B
      |                                     |
      +---------- Public Internet ----------+
                    |
              Logical Tunnel
```

The tunnel provides a logical connection between the two networks over the public Internet.

The original network traffic is encapsulated before transmission and decapsulated at the receiving end.

## 2. How Does Network Tunneling Work?

Tunneling generally involves three main operations:

### 2.1 Encapsulation

The original packet is wrapped inside another protocol's packet.

The outer packet contains the information required to transport the encapsulated packet across the intermediate network.

### 2.2 Transmission

The encapsulated packet travels through the underlying network.

Intermediate routers normally forward traffic using the outer packet's addressing and routing information.

### 2.3 Decapsulation

At the tunnel endpoint, the outer encapsulation is removed.

The original packet is recovered and forwarded toward its destination.

### Encapsulation Diagram

```text
Original Packet
+-----------------------------+
| Original IP Header          |
| TCP Header                  |
| Application Data            |
+-----------------------------+

              |
              | Encapsulation
              v

Tunnel Packet
+-----------------------------+
| Outer IP Header             |
| Tunnel Protocol Header      |
| Original IP Header          |
| TCP Header                  |
| Application Data            |
+-----------------------------+

              |
              | Transmission
              v

         Tunnel Endpoint

              |
              | Decapsulation
              v

Original Packet Recovered
+-----------------------------+
| Original IP Header          |
| TCP Header                  |
| Application Data            |
+-----------------------------+
```

**Important:** Encapsulation does not automatically mean encryption. A tunnel can transport traffic without encrypting it. Encryption is a separate security feature provided by protocols such as IPsec, WireGuard, and TLS-based VPN technologies.

## 3. What Is a VPN?

A **Virtual Private Network (VPN)** creates a logical private network connection over an existing network infrastructure, such as the public Internet.

VPNs commonly use tunneling to transport network traffic between endpoints.

Depending on the VPN technology, they may provide:

- Encryption
- Authentication
- Data integrity
- Confidentiality
- Secure remote access
- Private network connectivity

A VPN can protect traffic while it travels across an untrusted network.

### Example: VPN Connection

```text
       Your Laptop
            |
            |
       VPN Client
            |
            |
     Encrypted Tunnel
            |
      Public Internet
            |
            |
       VPN Server
            |
            |
     Private Network
            |
       Company Server
```

In this example:

1. Your laptop starts a VPN connection.
2. The VPN client authenticates with the VPN server.
3. A secure tunnel is established.
4. Network traffic is encapsulated and protected according to the VPN protocol.
5. The VPN server decapsulates and forwards the traffic toward the destination.

## 4. Difference Between Tunneling and VPN

Tunneling and VPN are related, but they are not the same thing.

| Feature         | Tunneling                                      | VPN                                            |
| --------------- | ---------------------------------------------- | ---------------------------------------------- |
| Definition      | Encapsulates traffic inside another protocol   | Creates a logical private network connection   |
| Primary purpose | Transport one protocol through another network | Provide private or secure network connectivity |
| Encapsulation   | Core mechanism                                 | Commonly uses tunneling                        |
| Encryption      | Not mandatory                                  | Common in secure VPN implementations           |
| Authentication  | Depends on the tunneling protocol              | Commonly supported                             |
| Examples        | GRE, SSH forwarding, IP-in-IP                  | IPsec VPN, WireGuard, OpenVPN                  |

**Key point:** A VPN commonly uses tunneling, but not every tunnel is a VPN.

For example, GRE can create a tunnel without providing encryption.

## 5. Types of VPN

VPNs are commonly classified by how users or networks connect.

### 5.1 Remote Access VPN

A Remote Access VPN allows an individual user to securely connect to an organization's private network from a remote location.

Example:

An employee working from home connects to the company network through a VPN client.

```text
       Remote Employee
              |
          VPN Client
              |
       Encrypted Tunnel
              |
        Public Internet
              |
          VPN Gateway
              |
       Company Network
              |
       Internal Resources
```

Common use cases:

- Remote employees accessing company systems.
- Administrators managing private infrastructure.
- Secure access to internal applications.

### 5.2 Site-to-Site VPN

A Site-to-Site VPN connects two or more geographically separated networks.

Example:

A company has two offices in different cities.

```text
       Office A                         Office B

    LAN: 10.1.0.0/16                LAN: 10.2.0.0/16
          |                               |
       Router A                         Router B
          |                               |
          +------ VPN Tunnel -------------+
                    |
              Public Internet
```

Devices in one office can communicate with authorized devices in the other office through the VPN connection.

Common use cases:

- Connecting branch offices.
- Connecting company data centers.
- Connecting an on-premises network to a cloud network.

### 5.3 Host-to-Host VPN

A Host-to-Host VPN establishes a protected connection between two individual systems.

It can be useful when two servers need secure communication without connecting entire networks.

## 6. Common VPN Protocols and Technologies

Different VPN technologies use different mechanisms for tunneling, encryption, authentication, and key management.

### 6.1 IPsec (Internet Protocol Security)

IPsec is a suite of protocols used to protect IP communication.

It can provide:

- Confidentiality through encryption.
- Authentication.
- Data integrity.
- Protection against replay attacks.

IPsec is commonly used for site-to-site and remote-access VPNs.

#### Important IPsec Components

**AH (Authentication Header)**

Provides authentication, integrity, and anti-replay protection, but does not provide encryption.

**ESP (Encapsulating Security Payload)**

Can provide encryption, integrity, authentication, and anti-replay protection.

ESP is widely used in modern IPsec VPN deployments.

#### IPsec Modes

| Mode           | Description                                                       |
| -------------- | ----------------------------------------------------------------- |
| Transport Mode | Primarily protects the payload of the original IP packet          |
| Tunnel Mode    | Encapsulates the entire original IP packet inside a new IP packet |

Tunnel mode is commonly used for site-to-site VPNs.

### 6.2 OpenVPN

OpenVPN is an open-source VPN solution that uses TLS-based security mechanisms.

Common characteristics:

- Uses SSL/TLS for authentication and secure key establishment.
- Can operate over UDP or TCP.
- Supports remote-access and site-to-site configurations.
- Uses certificates and other authentication methods.

OpenVPN is commonly used across different operating systems and network environments.

### 6.3 WireGuard

WireGuard is a modern VPN protocol designed to provide secure and efficient network tunneling.

Characteristics:

- Uses modern cryptographic primitives.
- Has a relatively small codebase.
- Uses public-key-based peer authentication.
- Supports efficient encrypted tunneling.
- Operates over UDP.

WireGuard is commonly used for remote access, site-to-site connectivity, and personal VPN setups.

### 6.4 PPTP (Point-to-Point Tunneling Protocol)

PPTP is an older VPN protocol.

It is considered insecure by modern security standards because of weaknesses in its authentication and encryption mechanisms.

**Recommendation:** Avoid PPTP for modern deployments.

### Protocol Comparison

| Technology | Main Characteristics                               | Typical Use                    |
| ---------- | -------------------------------------------------- | ------------------------------ |
| IPsec      | Network-layer security and tunneling               | Site-to-site VPN               |
| OpenVPN    | TLS-based VPN solution                             | Remote access and site-to-site |
| WireGuard  | Modern, lightweight encrypted tunnel               | Remote access and site-to-site |
| PPTP       | Legacy VPN protocol with known security weaknesses | Avoid in modern deployments    |

## 7. VPN Encryption and Authentication

VPN security depends on more than just creating a tunnel.

Two important components are encryption and authentication.

### 7.1 Encryption

Encryption transforms readable data into ciphertext so unauthorized parties cannot easily understand the communication.

Example:

```text
Plaintext:
Hello Server

        |
        | Encryption
        v

Ciphertext:
Encrypted Data

        |
        | Decryption
        v

Plaintext:
Hello Server
```

Encryption helps protect data confidentiality while it travels across an untrusted network.

### 7.2 Authentication

Authentication verifies the identity of a user, device, or VPN peer.

Common authentication methods include:

- Username and password.
- Digital certificates.
- Public/private key pairs.
- Pre-shared keys.
- Multi-factor authentication.

### 7.3 Data Integrity

Data integrity mechanisms help detect whether transmitted data has been modified.

A secure VPN protocol can use cryptographic authentication mechanisms to protect the integrity of packets.

### 7.4 Replay Protection

Replay protection helps prevent attackers from capturing valid packets and retransmitting them later to repeat an action.

**Important:** Encryption, authentication, integrity, and replay protection solve different security problems. A well-designed VPN uses appropriate mechanisms to protect against all relevant threats.

## 8. Full Tunnel vs Split Tunnel VPN

VPN routing can be configured in different ways.

### 8.1 Full Tunnel VPN

In a full tunnel configuration, the VPN client sends most or all of its IP traffic through the VPN connection, according to the configured routes.

```text
Laptop
   |
VPN Tunnel
   |
VPN Server
   |
Internet / Private Network
```

Advantages:

- Centralized network security policies.
- Internet traffic can be inspected by the organization's security infrastructure.
- Useful for managed corporate devices.

Disadvantages:

- Can increase latency.
- Uses VPN server bandwidth.
- May reduce performance if the VPN gateway is overloaded.

### 8.2 Split Tunnel VPN

In a split tunnel configuration, only selected traffic travels through the VPN.

Other traffic uses the normal network connection.

```text
                 Laptop
                    |
             Routing Decision
                /       \
               /         \
       VPN Tunnel       Local ISP
            |               |
       Company Network   Public Internet
```

Advantages:

- Reduces unnecessary VPN traffic.
- Can improve performance.
- Uses fewer VPN gateway resources.

Disadvantages:

- Requires careful routing and security configuration.
- Some traffic may bypass corporate security inspection.
- Incorrect configuration can create security risks.

## 9. SSH Tunneling

SSH tunneling forwards network traffic through an encrypted SSH connection.

It is useful for securely accessing services that are not directly exposed to the network.

SSH supports three common forwarding techniques:

1. Local port forwarding.
2. Remote port forwarding.
3. Dynamic port forwarding.

### 9.1 Local Port Forwarding

Local port forwarding allows a service on a remote system to be accessed through a local port.

Example:

```bash
ssh -L 8080:localhost:3000 user@remote-server
```

Explanation:

- `-L` enables local port forwarding.
- `8080` is the port on your local machine.
- `localhost:3000` identifies the destination from the remote SSH server's perspective.
- `user@remote-server` identifies the SSH server.

After establishing the connection, opening this URL locally:

```text
http://localhost:8080
```

forwards the connection through SSH to port 3000 on the remote server.

### 9.2 Remote Port Forwarding

Remote port forwarding exposes a service running on the local machine through a port on the remote SSH server.

Example:

```bash
ssh -R 9090:localhost:3000 user@remote-server
```

Explanation:

- `-R` enables remote port forwarding.
- `9090` is the port opened on the remote SSH server.
- `localhost:3000` identifies the destination from the SSH client's perspective.

Whether other machines can access the forwarded remote port depends on SSH server configuration and network exposure.

### 9.3 Dynamic Port Forwarding

Dynamic forwarding creates a local SOCKS proxy through SSH.

Example:

```bash
ssh -D 1080 user@remote-server
```

Applications configured to use the SOCKS proxy can route their connections through the SSH server.

**Important:** SSH tunneling provides encrypted forwarding for selected connections. It is not automatically equivalent to a full-device VPN.

## 10. Tunneling vs Proxy vs VPN

These technologies are related but serve different purposes.

| Feature           | Tunneling           | Proxy                        | VPN                                         |
| ----------------- | ------------------- | ---------------------------- | ------------------------------------------- |
| Primary purpose   | Encapsulate traffic | Forward application requests | Create logical private network connectivity |
| Scope             | Depends on tunnel   | Usually application-level    | Commonly network-level                      |
| Encryption        | Not automatic       | Not automatic                | Common in secure VPNs                       |
| Network interface | Not necessarily     | Not usually                  | Often creates a virtual network interface   |
| Example           | GRE, SSH tunnel     | HTTP proxy, SOCKS proxy      | IPsec, WireGuard                            |

A proxy generally handles requests on behalf of an application or client.

A VPN can route traffic from multiple applications through a virtual network interface, depending on its configuration.

## 11. Tunneling and MTU

Encapsulation adds additional headers to the original packet.

This increases the packet's total size.

### What Is MTU?

**Maximum Transmission Unit (MTU)** is the maximum size of a network-layer packet that can be carried in a particular link-layer frame without fragmentation at that layer.

For standard Ethernet, the common IP MTU is 1500 bytes.

When a tunnel adds outer headers, the encapsulated packet may exceed the underlying network's MTU.

### Example

Assume:

- Underlying IP MTU: 1500 bytes.
- Tunnel overhead: 60 bytes.

The maximum inner packet size without exceeding the outer MTU would be approximately:

```text
1500 - 60 = 1440 bytes
```

The actual overhead depends on the tunneling protocol, IP version, encryption, and configuration.

### Why Does MTU Matter?

Incorrect MTU configuration can cause:

- Fragmentation.
- Packet drops.
- Reduced throughput.
- Connection problems.
- Applications that partially load or fail to transfer data.

Path MTU Discovery (PMTUD) helps determine the maximum packet size that can travel across a network path without fragmentation.

## 12. Practical Experiments

These experiments use Windows PowerShell and Ubuntu WSL.

### Experiment 1: Inspect Network Interfaces

Run in PowerShell:

```powershell
ipconfig /all
```

Run in Ubuntu:

```bash
ip addr
```

Observe:

- Interface names.
- IPv4 addresses.
- IPv6 addresses.
- Subnet information.
- Default gateways.

### Experiment 2: Inspect the Routing Table

PowerShell:

```powershell
route print
```

Ubuntu:

```bash
ip route
```

These commands display routing information.

A VPN commonly installs or modifies routes so selected traffic uses the VPN interface.

### Experiment 3: Inspect Listening Ports

PowerShell:

```powershell
netstat -ano
```

Ubuntu:

```bash
ss -tuln
```

These commands help identify listening network services.

### Experiment 4: Create an SSH Local Tunnel

If you have an SSH server running and a web service available on that remote system, you can test local port forwarding.

Example:

```bash
ssh -L 8080:localhost:3000 user@remote-server
```

Keep the SSH connection open.

Then visit:

```text
http://localhost:8080
```

Replace the example hostname, username, and service port with values from your own environment.

### Experiment 5: Inspect SSH Tunnel Traffic

You can use Wireshark to inspect the SSH connection.

Useful display filter:

```text
tcp.port == 22
```

You should observe TCP communication between the SSH client and server.

The SSH application data is encrypted, so Wireshark cannot normally display the forwarded application's original plaintext content from the encrypted SSH stream.

### Experiment 6: Check MTU

PowerShell:

```powershell
netsh interface ipv4 show subinterfaces
```

Ubuntu:

```bash
ip link show
```

These commands display interface MTU values.

To test an IPv4 path with a specific packet size on Windows:

```powershell
ping -f -l 1472 8.8.8.8
```

Explanation:

- `-f` sets the Don't Fragment flag.
- `-l 1472` specifies the ICMP data payload size.
- The IPv4 header and ICMP header add another 28 bytes, resulting in a 1500-byte IPv4 packet.

If the test fails, the result may be caused by filtering or other network conditions, not necessarily an MTU limitation.

## 13. Important Security Considerations

- Use trusted VPN providers or organization-managed VPN gateways.
- Prefer modern protocols such as IPsec, WireGuard, or OpenVPN.
- Avoid PPTP.
- Use strong authentication.
- Keep VPN software and servers updated.
- Protect private keys and certificates.
- Apply firewall rules to restrict access to VPN-connected systems.
- Avoid exposing SSH or VPN management interfaces unnecessarily.
- Understand whether split tunneling is enabled.
- Verify DNS and routing behavior when troubleshooting VPN connections.

**Important:** A VPN does not make a user completely anonymous or guarantee protection against malware, phishing, tracking, or compromised devices. It protects specific network communication according to its configuration and security design.

## 14. Important Observations

- Tunneling transports packets by encapsulating them inside another protocol.
- Encapsulation and encryption are different concepts.
- A VPN creates logical private network connectivity over an existing network.
- VPNs commonly use tunneling and cryptographic security mechanisms.
- Remote Access VPN connects individual users to private networks.
- Site-to-Site VPN connects geographically separated networks.
- IPsec, OpenVPN, and WireGuard are commonly used VPN technologies.
- Full tunneling sends selected or all traffic through the VPN, depending on configuration.
- Split tunneling sends only specified traffic through the VPN.
- SSH supports local, remote, and dynamic port forwarding.
- Tunnel overhead can reduce the effective MTU available to the original packet.
- VPN security depends on correct configuration, authentication, encryption, and endpoint security.

## 15. Knowledge Check

1. What is network tunneling?
2. What is encapsulation?
3. What is decapsulation?
4. Does tunneling automatically provide encryption?
5. What is a VPN?
6. What is the difference between tunneling and VPN?
7. What are the main security features commonly provided by a VPN?
8. What is a Remote Access VPN?
9. What is a Site-to-Site VPN?
10. What is a Host-to-Host VPN?
11. What is IPsec?
12. What is the difference between AH and ESP?
13. What is the difference between IPsec Transport Mode and Tunnel Mode?
14. What is OpenVPN?
15. What is WireGuard?
16. Why is PPTP considered insecure?
17. What is the difference between Full Tunnel and Split Tunnel VPN?
18. What is SSH tunneling?
19. What are Local, Remote, and Dynamic SSH port forwarding?
20. What is the difference between a proxy and a VPN?
21. What is MTU?
22. Why can tunnel encapsulation affect MTU?
23. What is Path MTU Discovery?
24. Which PowerShell command displays the routing table?
25. Why should a VPN not be considered a complete anonymity solution?
