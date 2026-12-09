# Lesson 04: Story of DNS (Domain Name System)

In the previous lesson, we explored how the Internet evolved from ARPANET into a global network of interconnected networks. We also learned that computers communicate using IP addresses and networking protocols such as TCP/IP.

Now, let's understand an important question:

> When you enter `google.com` or `procoderx.com` into your browser, how does your computer know which server it needs to contact?

Computers use IP addresses to identify network destinations, but humans find domain names much easier to remember. This is where **DNS** comes into the picture.

DNS is one of the most important components of Internet infrastructure. Without it, accessing websites using memorable domain names would be significantly more difficult. In this lesson, we will understand why DNS was created, how it evolved, and how domain-name resolution works behind the scenes.

---

## 1. What Is DNS?

**DNS (Domain Name System)** is a distributed, hierarchical naming system that translates domain names into information required to locate network services, including IP addresses.

In simpler terms, DNS helps computers find the IP address associated with a domain name. For example:

```text
Domain Name: google.com
IP Address:  142.250.183.14
```

When you enter:

```text
[https://google.com](https://google.com)
```

Your computer needs to discover the appropriate IP address before it can establish communication with the destination server. DNS helps perform this resolution.

### Why Do We Need DNS?

Imagine having to remember IP addresses for every website you visit:

| Website        | Example IP Address |
| :------------- | :----------------- |
| **Google**     | `142.250.183.14`   |
| **Cloudflare** | `1.1.1.1`          |
| **OpenDNS**    | `208.67.222.222`   |

> These are illustrative address examples, not guaranteed permanent mappings for those services.

Remembering domain names is much easier than remembering numerical IP addresses. DNS provides a human-friendly naming system while allowing network communication to use IP addresses.

> Think of DNS as the Internet's phonebook: You remember a person's name, look it up, and find their telephone number. Similarly, you remember a domain name, and DNS helps discover its associated network address.

---

## 2. Why Do Computers Use IP Addresses Instead of Domain Names?

This is an important fundamental question. Why can't computers simply communicate using domain names?

The answer is that network communication requires structured addressing information that networking protocols can use to identify destinations. The Internet Protocol (IP) uses numerical IP addresses to identify source and destination interfaces. For example:

```text
Domain Name:  procoderx.com
IPv4 Address: 203.0.113.10
```

Let's understand the distinction.

### 2.1 Domain Names Are Human-Friendly

Humans generally find names easier to remember. Compare `google.com` with `142.250.183.14`—the domain name is easier to recognize, remember, and communicate.

### 2.2 IP Addresses Are Used for Network Addressing

Routers and networking systems use IP addresses when forwarding packets toward their destinations:

```text
Source IP:      192.168.1.10
Destination IP: 142.250.183.14
```

The IP layer uses these addresses to support packet delivery across networks.

### 2.3 Domain Names and IP Addresses Can Change Independently

Suppose your website initially runs on one server:

```text
procoderx.com -> 203.0.113.10
```

Later, you move your website to another hosting provider:

```text
procoderx.com -> 198.51.100.20
```

Your domain name can remain unchanged even though its DNS records are updated to point to a different IP address. This provides flexibility when changing hosting infrastructure.

> **Important:** A domain name does not necessarily map to one permanent IP address. A domain can resolve to multiple addresses, and DNS records can change over time.

---

## 3. Before DNS: How Did Computers Find Each Other?

Now let's explore the history of DNS. DNS did not exist from the beginning of the Internet. During the early days of ARPANET, the number of connected computers was relatively small. Researchers needed a way to associate computer names with their corresponding network addresses.

Initially, this problem was handled using a centralized file called the **`HOSTS.TXT`** file.

### 3.1 The `HOSTS.TXT` File

The `HOSTS.TXT` file maintained mappings between hostnames and IP addresses. A simplified example:

```text
192.168.1.10    computer-a
192.168.1.20    computer-b
192.168.1.30    server-c
```

Each hostname was associated with a corresponding IP address. When a computer needed to find another machine, it could consult this file.

How did it work?

1. An administrator maintained the `HOSTS.TXT` file.
2. The file contained hostname-to-IP-address mappings.
3. Updates were distributed to other connected machines.
4. Each machine used its local copy to resolve hostnames.

This approach worked when the network was relatively small. However, as the number of connected computers increased, maintaining this centralized file became increasingly difficult.

### 3.2 Problems With `HOSTS.TXT`

Consider what would happen if thousands or millions of computers needed to maintain hostname mappings. Several problems would emerge:

1. **Centralized management:** A central authority had to maintain the master file.
2. **Frequent updates:** Whenever a new computer joined the network or an IP address changed, the file needed updating.
3. **Distribution overhead:** Updated copies needed to be distributed to participating computers.
4. **Scalability:** As the Internet expanded, maintaining one centralized hostname database became impractical.
5. **Synchronization:** Different computers could have outdated copies of the file, resulting in incorrect hostname mappings.

Clearly, a better system was needed.

---

## 4. The Birth of DNS (1983)

To solve the limitations of `HOSTS.TXT`, researchers developed a new naming system. In **1983**, **Paul Mockapetris** (principal designer of DNS) published two important technical documents:

- **RFC 882** — _Domain Names: Concepts and Facilities_
- **RFC 883** — _Domain Names: Implementation and Specification_

These documents established the original architecture and implementation of DNS. **Jon Postel** also played an important role in the development and transition to the new system.

### 4.1 What Made DNS Different?

DNS introduced an architecture based on three important ideas:

1. **Hierarchical naming system:** Instead of maintaining every domain in one enormous list, DNS organizes domain names into a tree-like structure.
2. **Distributed database:** DNS information is distributed across many independently managed DNS servers.
3. **Delegation of authority:** Different organizations can manage different parts of the domain namespace. For example:
   - Root DNS infrastructure provides information about top-level domains.
   - `.com` infrastructure provides information about domains under `.com`.
   - The authoritative DNS servers for `example.com` manage its DNS records.

This architecture solved the scalability problems associated with maintaining one centralized `HOSTS.TXT` file.

### 4.2 How Did DNS Evolve?

| Year             | Development                                                                             |
| :--------------- | :-------------------------------------------------------------------------------------- |
| **Before 1983**  | `HOSTS.TXT` used for hostname-to-address mappings.                                      |
| **1983**         | Paul Mockapetris published RFC 882 and RFC 883.                                         |
| **1984**         | Early DNS root-server infrastructure was established.                                   |
| **1985**         | The first registered `.com` domain was `symbolics.com`.                                 |
| **1987**         | RFC 1034 and RFC 1035 revised and standardized the DNS architecture and implementation. |
| **1990s onward** | DNS continued expanding with the growth of the public Internet.                         |

> The original DNS specifications were subsequently updated and extended, but **RFC 1034** and **RFC 1035** remain foundational documents for understanding DNS.

---

## 5. Understanding the DNS Hierarchy

One of the most important concepts in DNS is its hierarchical structure. DNS does not maintain all domain names in one flat database. Instead, it organizes names into a hierarchical namespace.

Let's understand this using an example:

```text
[www.example.com](https://www.example.com)
```

A domain name consists of multiple labels separated by dots.

### 5.1 Root Domain (`.`)

At the top of the DNS hierarchy is the **root domain**, represented by a single dot (`.`). The root is the highest level of the DNS namespace.

Root DNS servers provide referrals to the appropriate top-level domain servers. There are 13 named root-server identities, conventionally labeled **A through M**. Each identity is implemented using many physical servers distributed globally through anycast and other infrastructure.

> **Important:** These are not merely 13 physical computers.

### 5.2 Top-Level Domain (TLD)

The next level is the **Top-Level Domain (TLD)**. Examples include `.com`, `.org`, `.net`, `.edu`, `.gov`, `.in`, and `.uk`.

| TLD Category                   | Examples                                                            |
| :----------------------------- | :------------------------------------------------------------------ |
| **Generic TLDs (gTLDs)**       | `.com`, `.org`, `.net`                                              |
| **Country-code TLDs (ccTLDs)** | `.in`, `.uk`, `.us`                                                 |
| **Sponsored TLDs**             | `.edu`, `.gov` (with eligibility restrictions and special policies) |

TLD infrastructure provides referrals to the authoritative DNS servers responsible for individual domains.

### 5.3 Second-Level Domain

Consider `example.com`:

- `com` is the **TLD**.
- `example` is the **second-level label**.

The domain owner can manage its DNS records through the authoritative DNS service for the domain.

### 5.4 Subdomain

A **subdomain** is a label beneath another domain. For example:

```text
[www.example.com](https://www.example.com)
api.example.com
blog.example.com
mail.example.com
```

Here, `example.com` is the registered domain, and `www`, `api`, `blog`, and `mail` are subdomain labels. These names can point to different services or infrastructure:

```text
[www.example.com](https://www.example.com)  -> Website
api.example.com  -> Backend API
mail.example.com -> Mail service
```

The actual destination depends on the DNS records and server configuration.

### 5.5 Complete DNS Hierarchy

```text
Root Domain         (.)
Top-Level Domain    (com)
Second-Level Domain (example)
Subdomain           (www)
Full Domain         ([www.example.com](https://www.example.com).)
```

The trailing root dot is usually omitted in everyday domain-name writing.

> **Important:** DNS names are interpreted from right to left when examining their hierarchy:
>
> ```text
> [www.example.com](https://www.example.com).
>                   ^ Root
>              ^ TLD
>          ^ Second-level domain
>      ^ Subdomain
> ```

---

## 6. How Do DNS Servers Work?

Now we understand why DNS was created and how domain names are organized. The next question is:

> Where is the actual mapping between a domain name and its IP address stored?

The answer is: DNS records are stored and served by DNS infrastructure, particularly **authoritative DNS servers**. Let's understand the different types of DNS servers involved in name resolution.

### 6.1 DNS Resolver

A **DNS resolver** is responsible for obtaining DNS information in response to a client's request. A typical operating system uses a **stub resolver**, which sends queries to a configured **recursive DNS resolver**.

Examples of public recursive DNS resolvers:

| Provider              | IPv4 Address     |
| :-------------------- | :--------------- |
| **Google Public DNS** | `8.8.8.8`        |
| **Cloudflare DNS**    | `1.1.1.1`        |
| **Quad9**             | `9.9.9.9`        |
| **OpenDNS**           | `208.67.222.222` |

### 6.2 Recursive DNS Resolver

A **recursive resolver** handles the lookup on behalf of the client. It may:

- Check its DNS cache
- Query root DNS servers
- Query TLD DNS servers
- Query authoritative DNS servers
- Return the final answer to the client

If it already has a valid cached answer, it can return the answer without repeating the entire lookup process.

### 6.3 Root DNS Server

**Root DNS servers** operate at the highest level of the DNS hierarchy. They do not normally provide the final IP address for an ordinary website. Instead, they provide referrals to the appropriate TLD nameservers. For example, when resolving `www.example.com`, a root server can direct the resolver toward the `.com` nameservers.

### 6.4 TLD DNS Server

A **TLD nameserver** manages information about domains under a particular top-level domain (such as `.com`, `.org`, `.net`, or `.in`). When the resolver asks the `.com` nameserver about `example.com`, it can provide a referral to the authoritative nameservers for `example.com`.

### 6.5 Authoritative DNS Server

An **authoritative DNS server** holds the DNS records for a domain or zone. For example, an authoritative server for `example.com` might contain:

```text
example.com       A       203.0.113.10
[www.example.com](https://www.example.com)   A       203.0.113.10
api.example.com   A       198.51.100.20
```

> These are illustrative DNS records using documentation-only IP addresses.

The authoritative server provides answers based on the DNS records it manages.

> **Important distinction:**
>
> - **Recursive resolver:** Finds the answer on behalf of the client.
> - **Root server:** Refers the resolver to a TLD.
> - **TLD server:** Refers the resolver to the domain's authoritative nameservers.
> - **Authoritative server:** Provides the domain's actual DNS records.

---

## 7. Types of DNS Records

DNS does more than translate domain names into IPv4 addresses. It supports different record types for different purposes:

| Record    | Purpose                                                                                     | Example                           |
| :-------- | :------------------------------------------------------------------------------------------ | :-------------------------------- |
| **A**     | Maps a hostname to an IPv4 address.                                                         | `example.com -> 203.0.113.10`     |
| **AAAA**  | Maps a hostname to an IPv6 address.                                                         | `example.com -> 2001:db8::10`     |
| **CNAME** | Creates an alias pointing to another domain name.                                           | `www.example.com -> example.com`  |
| **MX**    | Specifies mail-exchange servers.                                                            | `example.com -> mail.example.com` |
| **NS**    | Identifies authoritative nameservers for a DNS zone.                                        | `example.com -> ns1.example.net`  |
| **TXT**   | Stores text information, commonly used for domain verification and email security policies. | SPF verification                  |
| **PTR**   | Supports reverse DNS lookup.                                                                | IP address -> hostname            |
| **SRV**   | Specifies the location of services, including ports.                                        | Service discovery                 |

A few important details:

- `A` and `AAAA` records are used for IPv4 and IPv6 address resolution respectively.
- `CNAME` records point to names, not directly to IP addresses.
- `MX` records help route email.
- `TXT` records are frequently used for SPF, DKIM-related configuration, and domain ownership verification.
- `PTR` records are used in reverse DNS.
- `SRV` records can identify a service's target hostname and port.

> We will explore DNS records practically when we study DNS in more depth in **Lesson 19**.

---

## 8. What Happens When You Enter a Domain Name in Your Browser?

This is the most important practical concept in today's lesson. Let's understand what happens when you enter:

```text
[https://www.example.com](https://www.example.com)
```

into your browser and press **Enter**. The browser needs to determine the destination IP address before it can establish communication with the web server. This process is called **DNS Resolution**.

### Step-by-Step Resolution Process

1. **You enter a domain name:** The browser identifies the hostname `www.example.com` and needs to resolve it to the appropriate network address.
2. **Check available local information:** Before sending a query across the network, the system may check information already available locally, including:
   - Browser DNS cache
   - Operating system DNS cache
   - Local hosts file
   - Other configured name-resolution mechanisms

   For example, Windows maintains a local hosts file at:

   ```text
   C:\Windows\System32\drivers\etc\hosts
   ```

   It can contain manual hostname mappings:

   ```text
   127.0.0.1    myapp.local
   192.168.1.10 development.local
   ```

   If an applicable local mapping is found, the system may use it without querying public DNS infrastructure. The exact lookup order depends on the operating system, browser, and resolver configuration.

3. **Query the recursive DNS resolver:** If a suitable answer is not available locally, the system's DNS stub resolver sends a DNS query to its configured recursive resolver (for example, `8.8.8.8`). The resolver first checks its cache; if it has a valid cached answer, it can return that answer immediately. Otherwise, it performs further DNS queries.
4. **Contact a root DNS server:** The recursive resolver starts at the root of the DNS hierarchy and asks where to find information about `.com`. The root server responds with a referral to the appropriate `.com` TLD nameservers. It does not normally return the final IP address of `www.example.com`.
5. **Contact the TLD DNS server:** The resolver contacts a `.com` TLD nameserver and asks where the authoritative nameservers for `example.com` are. The TLD server returns a referral containing information about the authoritative nameservers for `example.com`.
6. **Contact the authoritative DNS server:** The resolver contacts an authoritative nameserver for `example.com` and asks for the IP address of `www.example.com`. The authoritative server looks up its DNS records (such as `www.example.com A 203.0.113.10`) and returns the appropriate DNS answer.
7. **Return the result to the client:** The recursive resolver receives the answer and returns it to the requesting client. It can also cache the result according to its **TTL (Time To Live)**. The client now has the resolved address.
8. **Establish communication with the destination:** The browser can now proceed with network communication. For an HTTPS website, this generally involves:
   1. Establishing the required transport connection
   2. Performing TLS negotiation where applicable
   3. Sending an HTTP request
   4. Receiving an HTTP response
   5. Rendering the website

> **Notice something important:** DNS resolution and HTTP communication are two different processes. DNS helps discover where a service can be reached. HTTP is used to communicate with the web application.

---

## 9. Recursive vs. Iterative DNS Queries

You will frequently encounter these two terms when studying DNS. They describe different ways DNS queries are handled.

### 9.1 Recursive Query

In a **recursive query**, the requesting client expects the DNS resolver to return the final answer or an error:

```text
Your Computer
     |
     | Recursive Query
     v
Recursive DNS Resolver
     |
     | Finds the answer
     v
Your Computer
```

Your computer does not need to contact root, TLD, and authoritative servers individually. The recursive resolver handles that work.

### 9.2 Iterative Query

In an **iterative query**, a DNS server responds with the best information it has. If it does not know the final answer, it can provide a referral to another DNS server:

```text
Recursive Resolver
       |
       | Query
       v
Root DNS Server
       |
       | Referral to .com
       v
Recursive Resolver
       |
       | Query
       v
.com TLD Server
       |
       | Referral to example.com
       v
Recursive Resolver
       |
       | Query
       v
Authoritative DNS Server
       |
       | Final DNS Answer
       v
Recursive Resolver
```

The recursive resolver follows these referrals until it obtains the required information or encounters an error.

### Recursive vs. Iterative Comparison

| Recursive Query                               | Iterative Query                                              |
| :-------------------------------------------- | :----------------------------------------------------------- |
| Requester expects a final answer.             | Server provides the best information available.              |
| Resolver performs the lookup work.            | Requester follows referrals.                                 |
| Common between client and recursive resolver. | Common between recursive resolver and DNS hierarchy servers. |

> **Remember:** Your computer generally makes a recursive request to its configured resolver, while that resolver generally performs iterative queries to root, TLD, and authoritative nameservers.

---

## 10. DNS Caching: Why Are Subsequent Lookups Faster?

Imagine you visit `https://example.com` for the first time. Your recursive DNS resolver might need to contact several DNS servers to obtain the answer. But what happens when you visit the same website again? Does your computer need to repeat the entire process? Usually, no.

DNS uses caching to reduce repeated queries and improve lookup performance.

### 10.1 What Is DNS Caching?

**DNS caching** means temporarily storing DNS responses so they can be reused for subsequent requests. Caching can occur at multiple locations:

- Browser
- Operating system
- Local network DNS resolver
- ISP resolver
- Public recursive DNS resolver

### 10.2 What Is TTL?

**TTL** stands for **Time To Live**. It specifies how long a DNS record can be cached before it must be considered expired for caching purposes. For example:

```text
example.com    A    203.0.113.10
TTL: 3600 seconds
```

Here, `3600 seconds = 1 hour`. A DNS cache can reuse this record while it remains valid. After expiration, the resolver may need to obtain updated information.

### 10.3 Why Is DNS Caching Important?

1. Reduces repeated DNS queries
2. Improves lookup performance
3. Reduces load on DNS infrastructure
4. Reduces unnecessary network communication
5. Improves scalability

> **Important:** DNS caching does not mean every browser lookup will always be instant. Cache expiration, different resolvers, DNS configuration changes, and network conditions all affect resolution.

---

## 11. How Does DNS Communicate? Understanding Port 53

DNS is itself a network protocol. It needs a way to send and receive DNS queries and responses. Traditional DNS primarily uses:

- **UDP port 53**
- **TCP port 53**

### 11.1 DNS over UDP

UDP is commonly used for ordinary DNS queries and responses because it has relatively low communication overhead:

```text
Client
  |
  | DNS Query (UDP Port 53)
  v
DNS Resolver
  |
  | DNS Response
  v
Client
```

### 11.2 DNS over TCP

DNS also uses **TCP port 53**. TCP can be used for:

- Zone transfers
- Responses that require TCP fallback
- Other DNS exchanges where TCP is appropriate

> **Important:** DNS is not exclusively a UDP protocol.

### 11.3 Modern Encrypted DNS

Traditional DNS traffic is generally not encrypted at the DNS transport level. Modern DNS also supports encrypted transport options:

| Technology               | Default Port | Purpose                            |
| :----------------------- | :----------- | :--------------------------------- |
| **Traditional DNS**      | `53`         | DNS queries over UDP or TCP        |
| **DNS over TLS (DoT)**   | `853`        | DNS communication protected by TLS |
| **DNS over HTTPS (DoH)** | `443`        | DNS queries carried over HTTPS     |

These technologies help protect DNS queries from being easily observed or modified in transit, although they do not eliminate every DNS privacy or security concern.

> **Why this matters:** When building backend applications, DNS is not just a name lookup mechanism. It is also part of the network communication and security architecture.

---

## 12. Can DNS Return Multiple IP Addresses?

Yes. A domain name does not necessarily point to only one IP address. For example:

```text
example.com

A Records:
203.0.113.10
203.0.113.20
203.0.113.30
```

> These are illustrative addresses.

Why would a domain have multiple IP addresses? Common reasons include:

1. **Load distribution:** Distributing incoming connections across multiple servers.
2. **High availability:** Providing alternative destinations when infrastructure changes.
3. **Geographical distribution:** Directing users toward suitable infrastructure in different regions.
4. **CDN infrastructure:** Connecting users to distributed content delivery infrastructure.

> DNS can provide multiple records, but it does not guarantee that traffic will be distributed evenly. Actual traffic management depends on the DNS provider, caching, client behavior, and the infrastructure.

---

## 13. What Happens When DNS Fails?

Imagine you enter `https://example.com`, but the domain cannot be resolved. Your browser may display an error such as:

```text
DNS_PROBE_FINISHED_NXDOMAIN
```

This generally indicates that DNS resolution returned a result indicating that the requested domain name does not exist.

Other DNS-related problems include:

| Problem                   | Meaning                                                           |
| :------------------------ | :---------------------------------------------------------------- |
| **NXDOMAIN**              | The requested domain name does not exist.                         |
| **SERVFAIL**              | The DNS server failed to complete the query.                      |
| **REFUSED**               | The DNS server refused the query.                                 |
| **DNS timeout**           | The resolver did not receive a response within the expected time. |
| **Incorrect DNS records** | The domain resolves to an unintended destination.                 |

What can cause DNS problems?

- Incorrect DNS configuration
- Expired domain registration
- Incorrect nameserver settings
- DNS server outages
- Network connectivity problems
- DNS propagation and caching differences
- DNS hijacking or malicious DNS modifications

> We will explore DNS hijacking separately in **Lesson 22**.

---

## 14. Practical: Explore DNS on Your Windows Machine

Now let's perform some practical experiments. Since you are learning Node.js on Windows, these commands will be useful for your future backend development and troubleshooting. You can use Command Prompt, PowerShell, or Git Bash.

### Experiment 1: Find the IP address of a domain

```bash
user@DESKTOP-UVPBEK7 MINGW64 04-story-of-DNS  (main)➜ nslookup google.com
Server:  XiaoQiang
Address:  192.168.31.1

Non-authoritative answer:
Name:    google.com
Addresses:  2404:6800:4002:82a::200e
          142.250.29.102
          142.250.29.139
          142.250.29.101
          142.250.29.113
          142.250.29.138
          142.250.29.100


```

> Your actual output may differ.

Understand the output:

- **Server:** DNS server that answered your query
- **Address:** Address of the DNS server
- **Name:** Requested hostname
- **Addresses:** Resolved IP addresses

### Experiment 2: Find your configured DNS servers

```bash
ipconfig /all

user@DESKTOP-UVPBEK7 MINGW64 04-story-of-DNS  (main)➜ ipconfig //all

Windows IP Configuration

   Host Name . . . . . . . . . . . . : DESKTOP-UVPBEK7
   Primary Dns Suffix  . . . . . . . :
   Node Type . . . . . . . . . . . . : Mixed
   IP Routing Enabled. . . . . . . . : No
   WINS Proxy Enabled. . . . . . . . : No

Ethernet adapter Ethernet:

   Media State . . . . . . . . . . . : Media disconnected
   Connection-specific DNS Suffix  . :
   Description . . . . . . . . . . . : Realtek PCIe FE Family Controller
   Physical Address. . . . . . . . . : F0-1F-AF-10-B1-69
   DHCP Enabled. . . . . . . . . . . : Yes
   Autoconfiguration Enabled . . . . : Yes

Ethernet adapter vEthernet (WSL):

   Connection-specific DNS Suffix  . :
   Description . . . . . . . . . . . : Hyper-V Virtual Ethernet Adapter
   Physical Address. . . . . . . . . : 00-15-5D-66-CD-91
   DHCP Enabled. . . . . . . . . . . : No
   Autoconfiguration Enabled . . . . : Yes
   Link-local IPv6 Address . . . . . : fe80::bf4d:520d:f1ca:1b4a%52(Preferred)
   IPv4 Address. . . . . . . . . . . : 172.22.48.1(Preferred)
   Subnet Mask . . . . . . . . . . . : 255.255.240.0
   Default Gateway . . . . . . . . . :
   DHCPv6 IAID . . . . . . . . . . . : 872420701
   DHCPv6 Client DUID. . . . . . . . : 00-01-00-01-2D-D5-AB-AD-F0-1F-AF-10-B1-69
   DNS Servers . . . . . . . . . . . : fec0:0:0:ffff::1%1
                                       fec0:0:0:ffff::2%1
                                       fec0:0:0:ffff::3%1
   NetBIOS over Tcpip. . . . . . . . : Enabled

Wireless LAN adapter WiFi:

   Media State . . . . . . . . . . . : Media disconnected
   Connection-specific DNS Suffix  . :
   Description . . . . . . . . . . . : Dell Wireless 1705 802.11b/g/n (2.4GHZ)
   Physical Address. . . . . . . . . : 64-5A-04-74-C0-38
   DHCP Enabled. . . . . . . . . . . : Yes
   Autoconfiguration Enabled . . . . : Yes

Wireless LAN adapter Local Area Connection* 12:

   Media State . . . . . . . . . . . : Media disconnected
   Connection-specific DNS Suffix  . :
   Description . . . . . . . . . . . : Microsoft Wi-Fi Direct Virtual Adapter
   Physical Address. . . . . . . . . : 92-DE-80-DC-0E-BF
   DHCP Enabled. . . . . . . . . . . : Yes
   Autoconfiguration Enabled . . . . : Yes

Wireless LAN adapter Local Area Connection* 13:

   Media State . . . . . . . . . . . : Media disconnected
   Connection-specific DNS Suffix  . :
   Description . . . . . . . . . . . : Microsoft Wi-Fi Direct Virtual Adapter #4
   Physical Address. . . . . . . . . : 90-DE-80-DC-0E-BF
   DHCP Enabled. . . . . . . . . . . : Yes
   Autoconfiguration Enabled . . . . : Yes

Wireless LAN adapter WiFi 2:

   Connection-specific DNS Suffix  . :
   Description . . . . . . . . . . . : Realtek 8821CU Wireless LAN 802.11ac USB NIC
   Physical Address. . . . . . . . . : 90-DE-80-DC-0E-BF
   DHCP Enabled. . . . . . . . . . . : Yes
   Autoconfiguration Enabled . . . . : Yes
   Link-local IPv6 Address . . . . . : fe80::1d04:69d5:8060:a3b5%13(Preferred)
   IPv4 Address. . . . . . . . . . . : 192.168.31.64(Preferred)
   Subnet Mask . . . . . . . . . . . : 255.255.255.0
   Lease Obtained. . . . . . . . . . : 09 December 2026 08:43:00
   Lease Expires . . . . . . . . . . : 09 December 2026 20:43:00
   Default Gateway . . . . . . . . . : 192.168.31.1
   DHCP Server . . . . . . . . . . . : 192.168.31.1
   DHCPv6 IAID . . . . . . . . . . . : 663805568
   DHCPv6 Client DUID. . . . . . . . : 00-01-00-01-2D-D5-AB-AD-F0-1F-AF-10-B1-69
   DNS Servers . . . . . . . . . . . : 192.168.31.1
   NetBIOS over Tcpip. . . . . . . . : Enabled

Ethernet adapter Bluetooth Network Connection 2:

   Media State . . . . . . . . . . . : Media disconnected
   Connection-specific DNS Suffix  . :
   Description . . . . . . . . . . . : Bluetooth Device (Personal Area Network) #2
   Physical Address. . . . . . . . . : 90-DE-80-DC-0E-C0
   DHCP Enabled. . . . . . . . . . . : Yes
   Autoconfiguration Enabled . . . . : Yes

user@DESKTOP-UVPBEK7 MINGW64 04-story-of-DNS  (main)➜
```

Look for `DNS Servers . . . . . . . . . :` to identify which DNS servers your Windows machine is configured to use.

### Experiment 3: Find IPv4 records

```bash
nslookup -type=A google.com

user@DESKTOP-UVPBEK7 MINGW64 04-story-of-DNS  (main)➜ nslookup -type=A google.com
Server:  XiaoQiang
Address:  192.168.31.1

Non-authoritative answer:
Name:    google.com
Addresses:  142.250.29.139
          142.250.29.101
          142.250.29.102
          142.250.29.100
          142.250.29.138
          142.250.29.113


user@DESKTOP-UVPBEK7 MINGW64 04-story-of-DNS  (main)➜
```

This requests `A` records.

### Experiment 4: Find IPv6 records

```bash
nslookup -type=AAAA google.com

user@DESKTOP-UVPBEK7 MINGW64 04-story-of-DNS  (main)➜ nslookup -type=AAAA google.com
Server:  XiaoQiang
Address:  192.168.31.1

Non-authoritative answer:
Name:    google.com
Addresses:  2404:6800:4013:804::8a
          2404:6800:4013:804::66
          2404:6800:4013:804::8b
          2404:6800:4013:804::64


user@DESKTOP-UVPBEK7 MINGW64 04-story-of-DNS  (main)➜
```

This requests `AAAA` records.

### Experiment 5: Find authoritative nameservers

```bash
nslookup -type=NS example.com

user@DESKTOP-UVPBEK7 MINGW64 04-story-of-DNS  (main)➜ nslookup -type=NS example.com
Server:  XiaoQiang
Address:  192.168.31.1

Non-authoritative answer:
example.com     nameserver = elliott.ns.cloudflare.com
example.com     nameserver = hera.ns.cloudflare.com

user@DESKTOP-UVPBEK7 MINGW64 04-story-of-DNS  (main)➜
```

This requests `NS` records.

### Experiment 6: Find mail servers

```bash
nslookup -type=MX gmail.

user@DESKTOP-UVPBEK7 MINGW64 04-story-of-DNS  (main)➜ nslookup -type=MX gmail.com
Server:  XiaoQiang
Address:  192.168.31.1

Non-authoritative answer:
gmail.com       MX preference = 30, mail exchanger = alt3.gmail-smtp-in.l.google.com
gmail.com       MX preference = 20, mail exchanger = alt2.gmail-smtp-in.l.google.com
gmail.com       MX preference = 40, mail exchanger = alt4.gmail-smtp-in.l.google.com
gmail.com       MX preference = 5, mail exchanger = gmail-smtp-in.l.google.com
gmail.com       MX preference = 10, mail exchanger = alt1.gmail-smtp-in.l.google.com

user@DESKTOP-UVPBEK7 MINGW64 04-story-of-DNS  (main)➜

```

This requests `MX` records.

### Experiment 7: Inspect your local DNS cache

```bash
ipconfig /displaydns

user@DESKTOP-UVPBEK7 MINGW64 04-story-of-DNS  (main)➜ ipconfig //displaydns

Windows IP Configuration

    api.gitkraken.dev
    ----------------------------------------
    Record Name . . . . . : api.gitkraken.dev
    Record Type . . . . . : 1
    Time To Live  . . . . : 264
    Data Length . . . . . : 4
    Section . . . . . . . : Answer
    A (Host) Record . . . : 172.67.68.156


    Record Name . . . . . : api.gitkraken.dev
    Record Type . . . . . : 1
    Time To Live  . . . . : 264
    Data Length . . . . . : 4
    Section . . . . . . . : Answer
    A (Host) Record . . . : 104.26.14.40


    Record Name . . . . . : api.gitkraken.dev
    Record Type . . . . . : 1
    Time To Live  . . . . : 264
    Data Length . . . . . : 4
    Section . . . . . . . : Answer
    A (Host) Record . . . : 104.26.15.40


    1.48.22.172.in-addr.arpa
    ----------------------------------------
    Record Name . . . . . : 1.48.22.172.in-addr.arpa.
    Record Type . . . . . : 12
    Time To Live  . . . . : 430237
    Data Length . . . . . : 8
    Section . . . . . . . : Answer
    PTR Record  . . . . . : DESKTOP-UVPBEK7.mshome.net


    chatgpt.com
    ----------------------------------------
    Record Name . . . . . : chatgpt.com
    Record Type . . . . . : 1
    Time To Live  . . . . : 49
    Data Length . . . . . : 4
    Section . . . . . . . : Answer
    A (Host) Record . . . : 104.18.32.47


    Record Name . . . . . : chatgpt.com
    Record Type . . . . . : 1
    Time To Live  . . . . : 49
    Data Length . . . . . : 4
    Section . . . . . . . : Answer
    A (Host) Record . . . : 172.64.155.209


    desktop-uvpbek7.mshome.net
    ----------------------------------------
    No records of type AAAA


    desktop-uvpbek7.mshome.net
    ----------------------------------------
    Record Name . . . . . : DESKTOP-UVPBEK7.mshome.net
    Record Type . . . . . : 1
    Time To Live  . . . . : 430236
    Data Length . . . . . : 4
    Section . . . . . . . : Answer
    A (Host) Record . . . : 172.22.48.1

user@DESKTOP-UVPBEK7 MINGW64 04-story-of-DNS  (main)➜
```

Windows displays locally cached DNS information.

### Experiment 8: Clear your local DNS cache

```bash
ipconfig /flushdns
```

This clears the Windows DNS client resolver cache. It does not clear every DNS cache across browsers, routers, ISPs, or public resolvers.

### Your Practical Assignment

Execute these commands and observe their outputs:

```bash
nslookup google.com
nslookup -type=A google.com
nslookup -type=AAAA google.com
nslookup -type=NS google.com
nslookup -type=MX gmail.com
ipconfig /displaydns
```

You do not need to memorize the output. Focus on understanding what information each command retrieves.

---

## 15. How DNS Works in Node.js

Now let's connect DNS to your backend development journey. Node.js provides a built-in module called `node:dns` for performing DNS-related operations. You can use it to resolve domain names and retrieve DNS records.

### 15.1 Using `dns.lookup()`

```javascript
import dns from "node:dns";

dns.lookup("google.com", (error, address, family) => {
  if (error) {
    console.error("DNS lookup failed:", error.message);
    return;
  }

  console.log("IP Address:", address);
  console.log("IP Version:", family);
});
```

This uses the operating system's name-resolution facilities to obtain an address.

### 15.2 Using `dns.resolve4()`

```javascript
import dns from "node:dns";

dns.resolve4("google.com", (error, addresses) => {
  if (error) {
    console.error("DNS resolution failed:", error.message);
    return;
  }

  console.log("IPv4 Addresses:", addresses);
});
```

This performs a DNS query specifically for IPv4 `A` records.

### 15.3 Understanding the Difference

| `dns.lookup()`                                 | `dns.resolve4()`                             |
| :--------------------------------------------- | :------------------------------------------- |
| Uses OS name-resolution facilities.            | Performs DNS resolution for `A` records.     |
| Can use the local hosts file.                  | Does not use the hosts file in the same way. |
| Can return an IPv4 or IPv6 address.            | Returns IPv4 addresses.                      |
| Uses the operating system's resolver behavior. | Uses Node.js DNS resolution mechanisms.      |

This distinction is useful when debugging DNS-related issues in Node.js.

---

## 16. Complete DNS Resolution Flow — Revision

When you enter `https://www.example.com`, the simplified process is:

1. **Browser:** User enters the domain name.
2. **Local resolution:** Browser cache, operating-system cache, hosts file, and configured resolver mechanisms are checked as applicable.
3. **Recursive DNS resolver:** Receives the query and checks its cache.
4. **Root DNS server:** Provides a referral to the appropriate TLD nameserver.
5. **TLD DNS server:** Provides a referral to the domain's authoritative nameserver.
6. **Authoritative DNS server:** Returns the requested DNS record.
7. **Recursive resolver:** Returns the result and may cache it according to its TTL.
8. **Browser:** Uses the resolved address to proceed with the network connection and HTTP communication.

> Remember that cached records can shorten this process considerably. In practice, the browser may not need to contact the root, TLD, and authoritative servers for every visit.

---

## 17. Connection to Node.js Backend Development

Why is DNS important when developing real-world backend applications? Consider these scenarios:

| Scenario                               | Why DNS Matters                                                       |
| :------------------------------------- | :-------------------------------------------------------------------- |
| **Calling external APIs**              | Node.js needs to resolve API hostnames.                               |
| **Connecting to MongoDB**              | Database connection hostnames may require DNS resolution.             |
| **Deploying applications**             | Domain names need appropriate DNS records.                            |
| **Configuring reverse proxies**        | Proxy destinations may be domain names.                               |
| **Troubleshooting `ENOTFOUND`**        | Helps identify hostname-resolution failures.                          |
| **Managing production infrastructure** | Understanding `A`, `AAAA`, `CNAME`, `MX`, and `NS` records is useful. |
| **Using CDNs**                         | DNS can direct users toward distributed infrastructure.               |

For example:

```javascript
const response = await fetch(
  "[https://api.example.com/users](https://api.example.com/users)",
);
```

Before Node.js can communicate with the destination, the hostname must be resolved through the applicable networking mechanisms. If DNS resolution fails, your application may encounter an error such as:

```text
getaddrinfo ENOTFOUND api.example.com
```

This is why understanding DNS is important for debugging backend applications.
