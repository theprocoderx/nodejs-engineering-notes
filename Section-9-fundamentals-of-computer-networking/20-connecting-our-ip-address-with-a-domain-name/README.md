# Lesson 20 — Connecting Our IP Address with a Domain Name

In this lesson, we will learn how to connect a domain name to an IP address so that users can access a server using a human-readable name instead of remembering its IP address.

This builds directly on the previous lessons about public IP addresses, running multiple servers, and DNS.

- An **IP address** identifies a network destination.
- A **domain name** provides a human-readable name for that destination.
- **DNS** connects the two by publishing records that map a domain name to an IP address.

```text
Domain:     procoderx.com
IP address: YOUR_PUBLIC_IP
```

When someone enters `procoderx.com` in a browser, DNS helps the browser discover the IP address associated with that domain.

---

## 1. Why Do We Need to Connect an IP Address with a Domain Name?

Imagine running a Node.js server on your laptop:

- Locally: `http://localhost:3000`
- Over your home network (using laptop private IP): `http://192.168.31.64:3000`
- From outside your home network: `http://YOUR_PUBLIC_IP:3000`

Using raw IP addresses has clear limitations:

- IP addresses are difficult to remember.
- A dynamic public IP can change.
- Users expect websites to have domain names.
- HTTPS certificates are normally issued for domain names.

A domain name solves the human-readable naming problem, and DNS makes the domain resolve to the IP address.

---

## 2. What Is a Domain Name?

A **domain name** is a human-readable name used to identify an Internet resource—for example, `google.com`, `github.com`, `procoderx.com`, or `example.com`.

A domain name is made up of labels separated by dots:

```text
www    .    procoderx    .    com
 |              |             |
Subdomain   Registered     Top-Level
           domain label    Domain (TLD)
```

You register a domain through a **domain registrar** (which does not purchase an IP address for you).

> **Important distinction:**
>
> - **Domain registration** gives you control over a domain name for the registration period.
> - **DNS hosting** lets you manage DNS records for that domain.
> - **Web hosting** provides the server or infrastructure that runs your website.
>
> These services can come from the same provider or different providers.

---

## 3. How Does DNS Connect a Domain Name to an IP Address?

DNS uses records to associate domain names with information about network services.

### `A` record

Maps a hostname to an **IPv4** address:

```text
Type:  A
Name:  @
Value: 203.0.113.10
```

- `A` = IPv4 address record.
- `@` = root domain (such as `procoderx.com`).
- `203.0.113.10` = destination IPv4 address _(documentation-only example range)_.

### `AAAA` record

Maps a hostname to an **IPv6** address:

```text
Type:  AAAA
Name:  @
Value: 2001:db8::10
```

_(Documentation-only IPv6 example.)_

### `CNAME` record

Makes one hostname an **alias** of another hostname:

```text
Type:   CNAME
Name:   www
Value:  procoderx.com
```

Here, `www.procoderx.com` is an alias for `procoderx.com`, so DNS follows the alias to find the corresponding address records. A `CNAME` points to another domain name (not directly to an IP address) and generally cannot coexist with other ordinary records at the same owner name.

---

## 4. Understanding the Complete Architecture

```text
Visitor's browser ([https://example.com](https://example.com))
       │
       ├──► 1. DNS lookup ──► DNS provider (example.com -> public IPv4 address)
       │
       └──► 2. Network connection ──► Home router (Public IP + Port forwarding)
                                           │
                                           ▼
                                    Your laptop (192.168.31.64 + Node.js server)
```

There are two separate operations:

1. **DNS resolution:** Converts the domain name into an IP address.
2. **Network connection:** Sends traffic to that IP address and port, eventually reaching the server if routing, NAT, and firewall rules allow it.

DNS does not forward traffic to your laptop; it only provides the DNS answer.

---

## 5. Step-by-Step: What Happens When Someone Visits Your Domain?

Suppose `example.com` has an `A` record pointing to `203.0.113.10` _(documentation example)_, and a visitor enters `http://example.com:3000`:

1. The browser extracts hostname `example.com` and port `3000`.
2. The OS or browser checks its DNS cache.
3. If needed, the DNS resolver looks up `example.com`.
4. The authoritative DNS server returns the `A` record.
5. The browser learns the destination IP address.
6. The browser establishes a connection to that IP on TCP port `3000` (for HTTP/1.1 or HTTP/2).
7. The destination network routes the traffic to the server (for a home server behind NAT, the router needs an appropriate port-forwarding rule).
8. The Node.js server receives the HTTP request and sends a response.
9. The browser displays the response.

For HTTPS, TLS negotiation and certificate validation also happen before the encrypted HTTP exchange.

> **Remember:** DNS does not include the port number in an `A` record. The browser gets the port from the URL or the protocol's default port.

---

## 6. What Do We Need to Connect Our Domain to Our Server?

| Requirement                | Purpose                                           |
| :------------------------- | :------------------------------------------------ |
| **Registered domain**      | Gives you a domain name                           |
| **DNS hosting**            | Lets you configure `A`, `AAAA`, and other records |
| **Public IP address**      | Provides an Internet-facing destination           |
| **Router port forwarding** | Sends incoming traffic to your laptop             |
| **Server application**     | Handles incoming requests                         |
| **Firewall rules**         | Allow only the required traffic                   |
| **HTTPS certificate**      | Enables encrypted connections                     |

For a production website, use a hosting provider, cloud server, or managed platform rather than exposing a development server on your personal laptop.

---

## 7. Practical Example: Connecting a Domain to Your Public IP

Suppose you register `mywebsite.com` and your hosting environment has public IPv4 `203.0.113.10` _(illustrative)_.

### Root domain `A` record

| Field     | Value                      |
| :-------- | :------------------------- |
| **Type**  | `A`                        |
| **Name**  | `@`                        |
| **Value** | `203.0.113.10`             |
| **TTL**   | `Auto` or provider default |

### `www` subdomain `CNAME` record

| Field     | Value           |
| :-------- | :-------------- |
| **Type**  | `CNAME`         |
| **Name**  | `www`           |
| **Value** | `mywebsite.com` |

Once published and caches update, both hostnames can resolve to the same destination. Actual propagation delay depends on record TTLs, provider behavior, and existing cached answers.

---

## 8. Important: Domain Name vs IP Address vs Port

| Component      | Example        | Purpose                                     |
| :------------- | :------------- | :------------------------------------------ |
| **Domain**     | `example.com`  | Human-readable hostname                     |
| **IP address** | `203.0.113.10` | Identifies the network destination          |
| **Port**       | `3000`         | Identifies the application/service endpoint |

In `http://example.com:3000`, `http` is the scheme, `example.com` is the hostname, and `3000` is the port.

### Multiple domains on one public IP

```text
example.com      ──┐
shop.example.com ──┼──► 203.0.113.10* ──► Reverse Proxy (Nginx) ──► Correct App
blog.example.com ──┘
```

All three domains resolve to the same IP address (`203.0.113.10` _(illustrative)_), and a web server or reverse proxy such as **Nginx** inspects the requested hostname and routes each request to the right app (**name-based virtual hosting**).

### One domain using multiple servers

DNS can return multiple `A` records for one domain (e.g., `example.com -> 203.0.113.10` and `example.com -> 203.0.113.20` _(illustrative)_) for basic DNS-based distribution, though health checks and reliable load balancing require additional infrastructure.

---

## 9. What If Your Public IP Address Changes?

If your ISP assigns a dynamic public IP and it changes (for example, from `103.70.81.229` to `103.70.81.250` _(illustrative)_), an outdated DNS `A` record points visitors to the wrong IP.

### Option A: Purchase a static public IP

Your ISP assigns a fixed public IP address (e.g., `example.com -> 203.0.113.10` _(illustrative)_):

- **Advantages:** Predictable DNS configuration, easier remote access, no DNS updates needed when IP stays fixed.
- **Disadvantages:** Some ISPs charge extra; does not automatically provide port forwarding or bypass firewall/inbound restrictions.

### Option B: Use Dynamic DNS (DDNS)

A DDNS client or router detects when your public IP changes and automatically updates the DNS record (e.g., from `103.70.81.229` to `103.70.81.250`), sometimes providing a hostname like `myserver.example-ddns-provider.com`.

> **Important:** DDNS solves changing IP addresses—it does not solve **CGNAT**. If your ISP uses CGNAT, ordinary router port forwarding may still not make your laptop reachable from the public Internet.

---

## 10. What Are Nameservers?

**Nameservers** identify the authoritative DNS servers responsible for a domain's DNS zone (for example, `ns1.example-dns.com` and `ns2.example-dns.com`). You configure them at your domain registrar:

```text
Domain Registrar ──(Nameserver delegation)──► DNS Provider ──(DNS records)──► A / AAAA / CNAME / MX / TXT
```

- Changing an **`A` record** changes where a hostname resolves.
- Changing **nameservers** changes which DNS provider is authoritative for the domain (you generally do not change nameservers every time your server's IP changes).

---

## 11. Practical DNS Commands on Windows

```powershell
nslookup example.com
nslookup example.com 8.8.8.8
nslookup example.com 1.1.1.1
nslookup -type=CNAME [www.example.com](https://www.example.com)
nslookup -type=MX example.com
nslookup -type=NS example.com
nslookup -type=AAAA example.com
```

These commands help separate DNS configuration issues from server or network connectivity issues.

---

## 12. Node.js Backend Connection

A Node.js API can listen locally on `127.0.0.1:3000` while a reverse proxy in front handles public traffic and HTTPS on port `443`:

```javascript
import { createServer } from "node:http";

const server = createServer((req, res) => {
  res.writeHead(200, {
    "Content-Type": "application/json",
  });

  res.end(
    JSON.stringify({
      message: "Welcome to ProCoderX API",
    }),
  );
});

server.listen(3000, "127.0.0.1", () => {
  console.log("API running on port 3000");
});
```

```text
[https://api.example.com](https://api.example.com)
       │
       ▼
DNS (Resolves hostname)
       │
       ▼
Public server / Reverse proxy (Handles HTTPS on port 443, routes by domain/path)
       │
       ▼
Node.js API (127.0.0.1:3000)
```

For example, `api.example.com` can route to a Node.js API on port `3000` and `admin.example.com` to an admin app on port `4000` over the same public IP, keeping internal ports unexposed while opening required public ports (typically TCP `80` and `443`).

---

## 13. Connecting This Lesson to Your Home Server Experiment

| Network detail               | Observed value  |
| :--------------------------- | :-------------- |
| **Laptop private IPv4**      | `192.168.31.64` |
| **Default gateway**          | `192.168.31.1`  |
| **Externally observed IPv4** | `103.70.81.229` |
| **Static public IP**         | Not purchased   |

```text
procoderx.com ──(DNS A record)──► Public IPv4 ──(Router port forwarding)──► 192.168.31.64 ──(Reverse proxy / server)──► Node.js app
```

Before configuring a real domain's `A` record, verify whether your router's WAN IPv4 address matches the externally observed address and whether your ISP uses CGNAT—a domain name cannot make an unreachable server reachable. If the IP changes later, update DNS or use DDNS.

---

## 14. Knowledge Check

1. What is the purpose of connecting a domain name to an IP address?
2. What is an `A` record, and what information does it store?
3. What is the difference between a domain registrar and a DNS provider?
4. What are nameservers, and why do we configure them?
5. What happens if your public IP address changes but your DNS `A` record still points to the old IP?
6. What is Dynamic DNS (DDNS), and how does it help when using a dynamic public IP?
7. Can multiple domain names point to the same public IP address? How can a server handle requests for different domains?
8. Does connecting a domain to a public IP automatically make your Node.js server accessible from the Internet? Explain why.

---

## 15. Key Takeaways

- A domain name provides a human-readable name for an Internet resource.
- DNS maps domain names to records containing information such as IP addresses.
- An `A` record maps a hostname to an IPv4 address.
- An `AAAA` record maps a hostname to an IPv6 address.
- A `CNAME` record creates an alias to another hostname.
- Nameservers identify the authoritative DNS servers for a domain.
- A dynamic public IP can make DNS records outdated when the address changes.
- DDNS can automatically update DNS records when a public IP changes.
- DNS resolution and network connectivity are separate operations.
- Port forwarding, routing, firewall configuration, and a running server are still required for home-hosted services.
- A reverse proxy can host multiple domain-based applications behind one public IP.
