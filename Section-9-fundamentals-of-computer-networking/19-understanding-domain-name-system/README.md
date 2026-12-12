# Lesson 19 — Understanding the Domain Name System (DNS)

In Lesson 04, we studied the history and basic working of DNS. In this lesson, we will understand DNS more deeply, particularly how domain names are resolved, how DNS servers communicate, and how DNS helps us access websites and backend applications.

---

## 1. Why Do We Need DNS?

Computers communicate over networks using IP addresses. Without DNS, visiting a website might require remembering an IP address such as `https://142.250.183.14`.

Instead, we use human-readable domain names such as `https://www.google.com`. **DNS (Domain Name System)** connects these names to the IP addresses required for network communication:

```text
Domain Name: [www.example.com](https://www.example.com) ──► [ DNS Resolution ] ──► IP Address: 93.184.216.34*
```

`*Illustrative documentation address.`

The browser uses the resolved address to establish a connection to the destination server.

> **Important:** DNS does not transfer the website itself. It helps the client discover the network address associated with a domain name.

---

## 2. What Is a Domain Name?

A **domain name** is a human-readable name used to identify a location or service on the Internet. For example: `www.example.com`.

```text
www    .    example    .    com
 |             |            |
Subdomain  Registered     Top-level
            name           domain
```

### A. Top-Level Domain (TLD)

The **TLD** is the final part of a domain name (for example, `.com`, `.org`, `.net`, `.edu`, `.in`, `.gov`). Different TLDs are managed through the domain name registration ecosystem.

### B. Second-Level Domain

The label immediately before the TLD is commonly called the **second-level domain**. In `example.com`, `example` is the second-level domain and `.com` is the TLD. Registering `example.com` registers the domain name under the `.com` TLD.

### C. Subdomain

A **subdomain** is a DNS name created beneath another domain (such as `www.example.com`, `api.example.com`, `blog.example.com`, or `admin.example.com`):

| Subdomain | Possible purpose         |
| :-------- | :----------------------- |
| `www`     | Main website             |
| `api`     | Backend API              |
| `blog`    | Blog application         |
| `admin`   | Administration interface |

For example, a full-stack application might use `procoderx.com`, `www.procoderx.com`, `api.procoderx.com`, and `docs.procoderx.com`, where each name can point to a different server or service subject to your DNS provider's configuration.

---

## 3. What Is a Fully Qualified Domain Name (FQDN)?

A **Fully Qualified Domain Name (FQDN)** identifies a complete name within the DNS hierarchy, such as `www.example.com.`. The final dot represents the DNS root:

```text
. (Root)
└── com
    └── example
        └── www
```

In everyday usage, we normally omit the final dot (`www.example.com`), while DNS software understands the complete name.

---

## 4. Understanding DNS Hierarchy

DNS is a distributed and hierarchical naming system organized into multiple levels:

```text
Root DNS (.)
 ├── .com (TLD)
 ├── .org (TLD)
 └── .in  (TLD)
       └── example.com (Registered domain)
             ├── [www.example.com](https://www.example.com) (Subdomain)
             └── api.example.com (Subdomain)
```

1. **Root DNS servers** know where to find the authoritative servers for TLDs.
2. **TLD DNS servers** know where to find authoritative servers for domains registered under their TLD.
3. **Authoritative DNS servers** contain the actual DNS records for a domain or delegated zone.
4. **Recursive resolvers** perform DNS lookups on behalf of clients and return the answers.

---

## 5. What Are the Different Types of DNS Servers?

### A. DNS Resolver (Recursive Resolver)

A **recursive resolver** receives DNS queries from clients and finds the requested answer. It may be operated by your ISP, Google Public DNS, Cloudflare, your organization, or another DNS provider:

| Provider              | IPv4 address |
| :-------------------- | :----------: |
| **Google Public DNS** |  `8.8.8.8`   |
| **Cloudflare DNS**    |  `1.1.1.1`   |
| **Quad9**             |  `9.9.9.9`   |

### B. Root DNS Server

Root DNS servers sit at the top of the DNS hierarchy. Rather than providing the final IP address for every website, they direct resolvers toward the appropriate TLD name servers. There are 13 named root-server identities (`A` through `M`), supported by a much larger anycast infrastructure distributed worldwide.

### C. TLD DNS Server

TLD servers manage referrals for their respective top-level domains—for example, `.com` TLD servers can direct a resolver toward the authoritative name servers for `example.com`.

### D. Authoritative DNS Server

An **authoritative DNS server** is the source of DNS data for its zone and provides answers for the zones it serves—for example:

```text
example.com       A       93.184.216.34
[www.example.com](https://www.example.com)  CNAME   example.com
api.example.com  A       203.0.113.50
```

_(Illustrative records.)_

---

## 6. How Does DNS Resolution Actually Work?

When you enter `https://www.example.com` into Chrome:

1. **Browser and operating system** check applicable local caches and name-resolution sources.
2. **Recursive DNS resolver** begins resolving the name if no usable cached answer is available.
3. **Root DNS server** returns a referral to the relevant TLD name servers.
4. **TLD DNS server** returns a referral to the domain's authoritative name servers.
5. **Authoritative DNS server** returns the requested DNS record (such as an `A` or `AAAA` record).
6. **Recursive resolver** caches the answer according to its TTL and sends it to your computer.
7. **Browser** uses the resolved address to establish the required network connection.

```text
Browser
   │
   ▼
Recursive Resolver
   │
   ▼
Root DNS ──► .com TLD DNS ──► Authoritative DNS
                                     │
Browser ◄── [Resolved IP: 93.184.216.34*] ◄──┘
   │
   ▼
Connects to server
```

> **Important:** This complete sequence does not happen on every lookup. Caches at different levels can eliminate some or all of the external DNS queries.

---

## 7. What Are DNS Records?

DNS records are instructions or data stored in DNS zones:

|  Record   | Purpose                               | Example                             |
| :-------: | :------------------------------------ | :---------------------------------- |
|   **A**   | Maps a hostname to IPv4               | `example.com -> 93.184.216.34`      |
| **AAAA**  | Maps a hostname to IPv6               | `example.com -> IPv6 address`       |
| **CNAME** | Creates an alias to another DNS name  | `www -> example.com`                |
|  **MX**   | Identifies mail servers               | `example.com -> mail server`        |
|  **NS**   | Identifies authoritative name servers | `ns1.example.net`                   |
|  **TXT**  | Stores text information               | SPF verification                    |
|  **PTR**  | Reverse DNS lookup                    | `IP address -> hostname`            |
|  **SRV**  | Identifies a service endpoint         | Service, protocol, port, and target |

For web applications, the most common records are `A`, `AAAA`, `CNAME`, and sometimes `TXT`.

- **`A` Record:** Maps a name to an IPv4 address (e.g., Type: `A`, Name: `example.com`, Value: `93.184.216.34`).
- **`AAAA` Record:** Maps a name to an IPv6 address (e.g., Type: `AAAA`, Name: `example.com`, Value: `2001:db8::10`).
- **`CNAME` Record:** Makes one DNS name an alias of another DNS name—not directly to an IP address (e.g., Type: `CNAME`, Name: `www.example.com`, Value: `example.com`).

---

## 8. What Is DNS TTL?

**TTL** stands for **Time To Live**. It specifies how long a DNS record may be cached before the cache needs to refresh it.

```text
Record: example.com | Type: A | Value: 93.184.216.34 | TTL: 3600 seconds (60 minutes)
```

If you change your domain's IP address, old DNS answers may remain in caches until their TTL expires, which is why DNS changes are not necessarily visible everywhere immediately. A lower TTL can help planned DNS changes propagate sooner through caches, though it increases DNS query traffic.

---

## 9. How Can We Inspect DNS on Windows?

### Experiment 1: Find the DNS servers configured on your laptop

```bash
ipconfig /all
```

Check the `DNS Servers` field (it may show your router's IP or an ISP DNS server).

### Experiment 2: Resolve a domain using `nslookup`

```bash
nslookup google.com
```

Shows the DNS server queried and the returned answer.

### Experiment 3: Query a specific DNS resolver

```bash
nslookup google.com 8.8.8.8
nslookup google.com 1.1.1.1
```

Returned addresses may differ because large websites often use multiple IP addresses, geographic routing, load balancing, or CDN infrastructure.

### Experiment 4: Inspect your Windows DNS cache

```bash
ipconfig /displaydns
```

Displays DNS resolver cache entries on Windows.

### Experiment 5: Clear your Windows DNS cache

Run PowerShell as Administrator:

```powershell
ipconfig /flushdns
```

Clears the Windows DNS client cache—not every cache across the Internet.

---

## 10. How Does DNS Help Our Node.js Applications?

Instead of clients remembering `http://203.0.113.50:3000`, you can point an `A` record for `api.example.com` to `203.0.113.50` so clients can use `https://api.example.com`:

```text
Client (Browser / React app)
   │
   ▼
DNS (api.example.com -> Public server IP)
   │
   ▼
Reverse Proxy (Nginx / Caddy — HTTPS termination & request routing)
   │
   ▼
Node.js / Express API (Application logic)
   │
   ▼
Database (Private network)
```

> **Important:** DNS does not automatically configure HTTPS, port forwarding, firewall rules, or application routing—those are separate responsibilities.

---

## 11. How Can We Use DNS with Our Multiple Servers?

Suppose you own `example.com` and create subdomains pointing to the same server IP (e.g., `203.0.113.50`):

| Hostname            | DNS destination | Target application (via reverse proxy) |
| :------------------ | :-------------: | :------------------------------------- |
| `www.example.com`   | `203.0.113.50`  | Frontend application                   |
| `api.example.com`   | `203.0.113.50`  | Node.js API                            |
| `admin.example.com` | `203.0.113.50`  | Admin application                      |

A reverse proxy routes incoming requests by hostname, which is a common production pattern compared with exposing multiple development servers on different public ports.

---

## 12. Knowledge Check (Lesson 19 Quiz — 7/7)

1. **What does DNS primarily do?** — **Resolves domain names into DNS records such as IP addresses**
2. **In `www.example.com`, which part is the TLD?** — `com`
3. **Which DNS server provides authoritative answers for its DNS zone?** — **Authoritative DNS server**
4. **What does an A record contain?** — **An IPv4 address**
5. **What does TTL control in DNS?** — **How long a DNS record can be cached**
6. **Which Windows command displays DNS cache entries?** — `ipconfig /displaydns`
7. **What does a CNAME record do?** — **Creates an alias to another DNS name**

---

## 13. Key Takeaways

1. DNS is a distributed, hierarchical naming system.
2. A domain name consists of labels such as subdomains, registered domain names, and TLDs.
3. Recursive resolvers perform lookups on behalf of clients.
4. Root and TLD servers provide referrals toward authoritative DNS servers.
5. Authoritative DNS servers provide records for their zones.
6. `A` records map names to IPv4 addresses; `AAAA` records map names to IPv6 addresses.
7. `CNAME` records create aliases between DNS names.
8. TTL determines how long DNS answers can be cached.
9. Windows provides useful DNS troubleshooting commands such as `nslookup` and `ipconfig /displaydns`.
10. DNS helps clients find servers, but it does not itself establish the application connection.
