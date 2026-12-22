# Lesson 29 — Firewall: Questions and Answers

## 1. What is a firewall, and what problem does it solve?

A **firewall** is a network security system that monitors and controls incoming and outgoing network traffic according to predefined security rules.

It protects computers and networks from unauthorized network communication.

For example, a firewall can:

- Block unauthorized devices from accessing a Node.js server.
- Prevent a computer from connecting to specific remote IP addresses.
- Allow legitimate application traffic while blocking unwanted connections.
- Restrict network communication based on IP addresses, ports, protocols, applications, and network profiles.

**In short:** A firewall acts as a security boundary that controls which network connections are allowed and which are blocked.

## 2. What is the difference between inbound and outbound traffic?

The difference is based on the direction of network traffic relative to the computer where the firewall is operating.

**Inbound traffic** is network traffic entering your computer from another device or network.

Example: A mobile phone sends an HTTP request to a Node.js server running on your laptop.

**Outbound traffic** is network traffic leaving your computer and going to another device or network.

Example: Your laptop sends an HTTPS request to access a website.

| Feature       | Inbound Traffic                     | Outbound Traffic          |
| ------------- | ----------------------------------- | ------------------------- |
| Direction     | Entering your computer              | Leaving your computer     |
| Example       | Mobile accesses your Node.js server | Laptop accesses a website |
| Firewall rule | Inbound rule                        | Outbound rule             |

## 3. Why does allowing UDP port 4000 not allow access to a TCP-based Node.js HTTP server?

Because TCP and UDP are two different transport-layer protocols.

A standard Node.js HTTP server uses TCP for communication. When a client accesses:

`http://192.168.31.64:4000`

it establishes a TCP connection with the server.

If a firewall rule allows UDP port 4000, it only permits matching UDP traffic. It does not permit TCP traffic on the same port.

Therefore, the correct firewall rule must allow:

- Direction: Inbound
- Protocol: TCP
- Local port: 4000
- Action: Allow

**In short:** Port numbers do not identify the transport protocol by themselves. TCP port 4000 and UDP port 4000 represent different communication endpoints.

## 4. What is the difference between Public, Private, and Domain network profiles?

Windows Defender Firewall uses three network profiles to apply different security policies depending on the network environment.

**Public Profile:**

- Intended for untrusted networks.
- Examples include airports, hotels, cafes, and public Wi-Fi.
- Uses a more restrictive security posture.
- Network discovery and unsolicited inbound connections are generally restricted.

**Private Profile:**

- Intended for networks you trust.
- Examples include your home network or a controlled development network.
- Allows selected network discovery and sharing features when configured.

**Domain Profile:**

- Intended for organization-managed computers connected to an authenticated Active Directory domain network.
- Commonly used in corporate environments.
- Firewall policies can be managed centrally by the organization.

| Feature          | Public           | Private                           | Domain                             |
| ---------------- | ---------------- | --------------------------------- | ---------------------------------- |
| Network type     | Untrusted        | Trusted                           | Organization-managed               |
| Security posture | More restrictive | Configurable for trusted networks | Managed by organizational policies |
| Example          | Airport Wi-Fi    | Home Wi-Fi                        | Corporate domain network           |

## 5. Does connecting to an office Wi-Fi network automatically activate the Domain profile?

No. Connecting to an office Wi-Fi network does not automatically activate the Domain profile.

The Domain profile is intended for domain-joined Windows computers that successfully detect an authenticated Active Directory domain network through Windows domain network detection.

For example:

1. An organization-managed laptop joins the company's Active Directory domain.
2. The laptop connects to the corporate network.
3. Windows detects the authenticated domain environment.
4. The Domain firewall profile can become active.

If a personal laptop simply connects to office Wi-Fi without being joined to the organization's domain, Windows will generally use its Public or Private profile instead.

**Important:** An office network and a Domain network are not necessarily the same thing.

## 6. What is the difference between `127.0.0.1` and `0.0.0.0` when binding a Node.js server?

These addresses have different meanings when used as a server's listening address.

**`127.0.0.1` — Loopback Address**

It allows the server to accept connections through the local loopback interface.

Example:

```javascript
server.listen(4000, "127.0.0.1");
```

The server can be accessed locally through:

```text
http://127.0.0.1:4000
```

Other devices cannot normally access the server through the laptop's LAN IP address.

**`0.0.0.0` — All Local IPv4 Interfaces**

It tells the server to listen on all available local IPv4 interfaces.

Example:

```javascript
server.listen(4000, "0.0.0.0");
```

If the laptop's LAN IP address is `192.168.31.64`, another device on the same network can attempt to access:

```text
http://192.168.31.64:4000
```

However, the firewall and network configuration must also permit the connection.

| Address     | Meaning                   | Remote LAN Access                             |
| ----------- | ------------------------- | --------------------------------------------- |
| `127.0.0.1` | Loopback interface only   | Not normally accessible                       |
| `0.0.0.0`   | All local IPv4 interfaces | Possible if other network conditions allow it |

## 7. Does listening on `0.0.0.0` automatically make a server publicly accessible?

No. Listening on `0.0.0.0` only makes the server listen on all local IPv4 interfaces.

It does not automatically make the server accessible over the public Internet.

Public accessibility also depends on:

- Operating system firewall rules.
- Router configuration.
- NAT and port forwarding, where applicable.
- ISP restrictions, including CGNAT.
- Public IP address and routing.
- Other network security controls.

For example, a Node.js server may be accessible from mobile devices on the same Wi-Fi network but remain inaccessible from the public Internet.

**In short:** `0.0.0.0` controls the local listening interfaces; it does not configure Internet routing or public access.

## 8. Why can Wireshark display packets even when the Node.js application does not receive the request?

Wireshark captures network packets at a packet-capture point in the networking stack.

Seeing a packet in Wireshark does not mean that the packet was successfully delivered to the destination application.

For example:

1. A mobile phone sends a TCP connection request to the laptop.
2. The packet reaches a network capture point.
3. Wireshark displays the captured packet.
4. Windows Firewall filters the traffic.
5. The TCP connection is not successfully established.
6. The Node.js application does not receive and process the HTTP request.

The exact capture behaviour depends on the packet-capture driver and its position in the networking stack.

**In short:** Packet visibility and application-level delivery are two different things. Wireshark can show a connection attempt even when the firewall prevents the application from receiving the request.

## 9. Why might blocking only one IP address returned by DNS fail to block a website?

Because a domain name can resolve to multiple IP addresses.

For example, during our experiment:

```text
procodrr.com

172.67.70.203
104.26.9.83
104.26.8.83
```

If we block only `172.67.70.203`, the browser may connect using another available IP address.

Other possible reasons include:

- The browser uses an existing connection.
- DNS returns additional or different addresses.
- The browser uses IPv6 instead of IPv4.
- Cached resources are displayed without a fresh network request.

Therefore, blocking one resolved IP address does not guarantee that the entire website becomes inaccessible.

## 10. Why can blocking a shared CDN IP address affect unrelated websites?

A CDN (Content Delivery Network) can serve multiple websites through shared infrastructure and IP addresses.

For example, multiple domains may resolve to the same CDN IP address.

If you create a firewall rule blocking that shared IP address, your computer may lose access to every service using that address, not just the website you intended to block.

This is because an IP-based firewall rule matches the network destination address rather than uniquely identifying the domain name.

**In short:** Blocking a shared CDN IP address can unintentionally block unrelated websites hosted behind the same infrastructure.

## 11. What is the difference between browser HTTP cache and the Windows DNS cache?

They store different types of information.

**Browser HTTP Cache:**

Stores previously downloaded web resources, such as:

- HTML documents.
- CSS files.
- JavaScript files.
- Images.
- Fonts.

The browser can reuse cached resources instead of downloading them again when the cached response is still valid.

**Windows DNS Cache:**

Stores recently resolved DNS information, such as the mapping between a domain name and its IP address.

For example:

```text
procodrr.com → 172.67.70.203
```

This helps avoid repeating DNS lookups.

| Feature         | Browser HTTP Cache        | Windows DNS Cache      |
| --------------- | ------------------------- | ---------------------- |
| Stores          | Web resources             | DNS resolution results |
| Example         | CSS, JavaScript, images   | Domain-to-IP mapping   |
| Purpose         | Reduce resource downloads | Reduce DNS lookups     |
| Clearing method | Browser settings          | `ipconfig /flushdns`   |

To clear the Windows DNS cache:

```powershell
ipconfig /flushdns
```

This does not clear the browser's HTTP cache.

## 12. Why might an IPv4-only firewall rule fail to block all connections to a domain?

Because modern networks support both IPv4 and IPv6.

A domain can have:

- A records for IPv4 addresses.
- AAAA records for IPv6 addresses.

If a firewall rule blocks only IPv4 addresses, an application may still connect using IPv6 when a suitable IPv6 address and route are available.

For example:

```text
IPv4: 172.67.70.203
IPv6: An address returned by an AAAA lookup
```

To investigate both address families, inspect:

```powershell
nslookup -type=A procodrr.com
```

```powershell
nslookup -type=AAAA procodrr.com
```

**In short:** Blocking IPv4 destinations does not automatically block IPv6 destinations. Both address families must be considered when testing network restrictions.

## 13. What is the relationship between HTTP/3 and QUIC?

HTTP/3 is a version of the HTTP protocol that uses QUIC as its transport protocol.

QUIC operates over UDP and provides features such as encrypted communication, connection establishment, and reliable data delivery.

The relationship is:

```text
HTTP/3
   |
   v
QUIC
   |
   v
UDP
   |
   v
IP
```

For comparison:

| HTTP Version | Transport     |
| ------------ | ------------- |
| HTTP/1.1     | TCP           |
| HTTP/2       | TCP           |
| HTTP/3       | QUIC over UDP |

HTTP/3 commonly uses UDP port 443.

This matters during firewall testing because inspecting or blocking only TCP port 443 may not cover HTTP/3 traffic.

Useful Wireshark filter:

```text
udp.port == 443
```

**In short:** HTTP/3 uses QUIC, and QUIC operates over UDP rather than TCP.

## 14. Why should firewall rules follow the principle of least privilege?

The principle of least privilege means allowing only the minimum network access required for an application or service to operate.

Broad firewall rules increase the attack surface because they permit more communication than necessary.

For example, instead of allowing all inbound traffic, a Node.js development server may need only:

- Inbound direction.
- TCP protocol.
- Local port 4000.
- A specific remote IP address, where practical.
- The Private network profile, if that is the intended environment.

This limits unnecessary access.

**Benefits:**

- Reduces unauthorized access.
- Minimizes the attack surface.
- Limits unnecessary network communication.
- Makes firewall policies easier to understand and maintain.
- Improves overall system security.

**In short:** Allow only the traffic your application actually needs, and block unnecessary communication.
