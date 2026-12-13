# Lesson 21 — How DNS Servers Work

In Lesson 19, we learned what DNS is and how domain names are structured. In Lesson 20, we learned how to connect a domain name to an IP address.

Now we will go one level deeper: **How do DNS servers actually find the IP address when you enter a domain name in your browser?**

For example, when you enter `https://www.google.com`, your computer does not automatically know Google's server IP address—it needs to perform a DNS lookup. DNS servers work together in a distributed hierarchy to find the required DNS information.

By the end of this lesson, you should understand:

- What DNS servers are and why they exist.
- The difference between recursive and authoritative DNS servers.
- How root, TLD, and authoritative DNS servers work together.
- How recursive DNS resolution works step by step.
- What DNS caching is and how TTL works.
- How to inspect DNS queries using Windows commands.
- How Node.js applications perform DNS lookups.

---

## 1. What Is a DNS Server?

A **DNS server** is a server that processes DNS queries and provides DNS information. Depending on its role, it may:

- Resolve a domain name using cached information.
- Find the authoritative DNS server responsible for a domain.
- Return an IP address associated with a hostname.
- Provide other DNS records, such as `MX`, `TXT`, `NS`, and `CNAME`.

```text
Domain name: [www.example.com](https://www.example.com) ──► DNS response: 93.184.216.34*
```

`*Illustrative example; not intended to represent a current lookup result.`

A DNS server does not necessarily store every domain's records—different DNS servers have different responsibilities.

---

## 2. Why Do We Need Multiple DNS Servers?

If a single DNS server had to maintain information about every domain on the Internet, it would face an enormous volume of data and queries, a single point of failure, update bottlenecks, and poor scalability.

DNS solves this through a **distributed and hierarchical architecture**, dividing responsibilities across four main DNS server roles:

1. **Recursive DNS resolver**
2. **Root DNS server**
3. **TLD DNS server**
4. **Authoritative DNS server**

---

## 3. Four Important Types of DNS Servers

### 3.1 Recursive DNS Resolver

A **recursive DNS resolver** (client-facing resolver) receives DNS queries from devices and performs DNS resolution on behalf of clients. It may return an answer from its cache, contact root, TLD, and authoritative DNS servers, and return the final answer to your computer.

| Provider              | IPv4 address |
| :-------------------- | :----------: |
| **Google Public DNS** |  `8.8.8.8`   |
| **Google Public DNS** |  `8.8.4.4`   |
| **Cloudflare DNS**    |  `1.1.1.1`   |
| **Cloudflare DNS**    |  `1.0.0.1`   |

Your ISP may also operate its own recursive DNS resolver.

> **Important:** A recursive resolver is not necessarily authoritative for the domain—it obtains answers from the DNS hierarchy and caches them.

### 3.2 Root DNS Server

**Root DNS servers** sit at the top of the public DNS hierarchy. Rather than providing the final IP address for a website, they direct resolvers toward the appropriate TLD nameservers (for example, for `www.example.com`, referring the resolver to `.com` TLD nameservers).

There are 13 named root-server identities (`A` through `M`), implemented through many globally distributed server instances using technologies such as IP anycast.

### 3.3 TLD DNS Server

**TLD (Top-Level Domain) DNS servers** (for TLDs such as `.com`, `.org`, `.net`, `.in`, `.edu`) maintain delegation information for domains registered under that TLD and refer resolvers to the domain's authoritative nameservers—not directly to the website's final `A` record.

### 3.4 Authoritative DNS Server

An **authoritative DNS server** is the source of DNS zone data and provides authoritative answers for the DNS zones it serves—for example:

```text
example.com       A       93.184.216.34
[www.example.com](https://www.example.com)   CNAME   example.com
mail.example.com  A       192.0.2.25
```

Domain owners or DNS administrators manage these records through their DNS provider, often with multiple authoritative nameservers serving the same zone data for redundancy.

---

## 4. How Do DNS Servers Work Together?

Suppose your computer needs the IPv4 address for `www.example.com` and its local cache does not have the answer:

```text
Your computer (Requests [www.example.com](https://www.example.com))
       │
       ├──► DNS query ──► Recursive DNS resolver (Checks cache; resolves if needed)
       │                         │
       │                         ├── 1. Root DNS server ──► Refers to .com nameservers
       │                         ├── 2. .com TLD DNS server ──► Refers to example.com authoritative NS
       │                         └── 3. Authoritative DNS server ──► Returns requested DNS record
       │
       ◄── Answer returned through recursive resolver ──┘
       │
       ▼
Can now connect to the resolved IP address
```

1. **Step 1: Your computer sends a DNS query** — Checks applicable local caches and the `hosts` file, then sends a query (e.g., for `www.example.com`, type `A`) via the OS stub resolver to its configured recursive resolver (for example, `192.168.31.1`, which may forward to an ISP or public resolver).
2. **Step 2: Recursive resolver checks its cache** — Returns a usable cached answer immediately if available; otherwise queries the DNS hierarchy.
3. **Step 3: Resolver contacts a root DNS server** — Receives a referral to the `.com` TLD nameservers.
4. **Step 4: Resolver contacts a TLD DNS server** — Receives a referral to the authoritative nameservers for `example.com` (e.g., `ns1.dns-provider.example`, `ns2.dns-provider.example` _(illustrative)_).
5. **Step 5: Resolver contacts the authoritative DNS server** — Asks for the `A` record of `www.example.com` and receives the answer (e.g., `93.184.216.34`).
6. **Step 6: Resolver returns the answer** — Sends the result back to your computer and caches it according to its TTL so your browser can connect to the destination.

> **Key point:** Your computer normally communicates with a recursive resolver, which does the work of contacting root, TLD, and authoritative servers.

---

## 5. What Is the Difference Between Recursive and Iterative DNS Queries?

| Recursive query                                | Iterative query                                     |
| :--------------------------------------------- | :-------------------------------------------------- |
| Client expects a complete answer or failure    | Server may return a referral                        |
| Resolver performs the lookup work              | Requester follows referrals                         |
| Common between a device and recursive resolver | Common between recursive resolver and DNS hierarchy |

In short, **recursive resolution** is the overall lookup work performed by the resolver for the client, while the resolver generally uses **iterative queries** when following referrals from root to TLD to authoritative servers.

---

## 6. What Is DNS Caching?

**DNS caching** temporarily stores DNS information so repeated lookups do not have to query authoritative servers every time, reducing DNS lookup latency, unnecessary DNS traffic, and load on authoritative DNS infrastructure.

### Where caching can happen

1. Browser DNS cache
2. Operating system DNS cache
3. Local network DNS forwarder or router cache
4. ISP recursive resolver cache
5. Public recursive resolver cache

_(Not every browser, router, or network uses every caching layer.)_

### What is TTL?

**TTL (Time to Live)** tells DNS caches how long a DNS record may be cached (for example, `3600 seconds` = `60 minutes`, subject to resolver policies). Once expired, a resolver must fetch fresh information before using it as a cached answer.

> **Important:** TTL does not mean a domain or server stops working after that time—it controls the lifetime of a cached DNS record. If an IP address changes (for example, from `203.0.113.10` to `203.0.113.20` _(illustrative)_), resolvers with old entries cached may still return the old IP until their TTL expires.

---

## 7. What Is DNS Delegation?

**DNS delegation** assigns responsibility for a DNS zone to another set of authoritative nameservers—for example, `.com` delegates `example.com` to `example.com`'s authoritative nameservers rather than storing every record for `example.com`.

### What is a glue record?

If an authoritative nameserver is inside the domain it serves (e.g., `ns1.example.com` for `example.com`), a resolver might face a circular dependency when trying to look up `ns1.example.com`. A **glue record** in the parent zone (`.com`) supplies the IP address of `ns1.example.com` alongside the delegation (e.g., `ns1.example.com -> 192.0.2.53` _(illustrative)_) so resolvers can reach the delegated nameserver.

---

## 8. Which Protocol and Port Do DNS Servers Use?

DNS primarily uses **port 53** over **UDP** and **TCP**, with encrypted options on other ports:

| Protocol  | Port  | Usage                                                                                         |
| :-------: | :---: | :-------------------------------------------------------------------------------------------- |
|  **UDP**  | `53`  | Common DNS queries and responses                                                              |
|  **TCP**  | `53`  | Truncated response retries over TCP, zone transfers, and other TCP DNS exchanges              |
|  **TCP**  | `853` | **DNS over TLS (DoT)** — encrypts DNS traffic with TLS                                        |
| **HTTPS** | `443` | **DNS over HTTPS (DoH)** — sends DNS queries over HTTPS (or HTTP/3 over QUIC where supported) |

UDP is common for standard queries because of low overhead and no connection setup delay. DoT and DoH encrypt the DNS exchange between client and resolver (not subsequent website traffic, which HTTPS encrypts separately).

---

## 9. What Is DNSSEC?

**DNSSEC (Domain Name System Security Extensions)** adds cryptographic authentication (via digital signatures and a chain of trust, using records such as `DNSKEY`, `RRSIG`, `DS`, and `NSEC`/`NSEC3`) so resolvers can verify that DNS responses are authentic and unmodified.

> **Important distinction:**
>
> - **DNSSEC** provides data authenticity and integrity.
> - **DoT** and **DoH** encrypt communication between a client and its resolver.
> - **HTTPS** encrypts communication between a browser and a website.

---

## 10. Practical: Inspect DNS on Windows

Run these commands in Windows PowerShell:

1. **Find configured DNS servers:** `ipconfig /all` (check `DNS Servers` under your active adapter).
2. **Resolve a domain:** `nslookup google.com`
3. **Query specific public resolvers:**
   ```powershell
   nslookup google.com 8.8.8.8
   nslookup google.com 1.1.1.1
   ```
   _(Answers may differ due to caching, geographic routing, CDN infrastructure, or DNS responses.)_
4. **Inspect record types:**
   ```powershell
   nslookup -type=A google.com
   nslookup -type=AAAA google.com
   nslookup -type=MX gmail.com
   nslookup -type=NS example.com
   ```
5. **View and clear Windows DNS cache:**
   ```powershell
   ipconfig /displaydns
   ipconfig /flushdns
   ```
   _(`ipconfig /flushdns` clears the Windows DNS Client cache only—browsers, routers, ISP resolvers, and public resolvers keep their own caches.)_

---

## 11. How Does Node.js Perform DNS Lookups?

Node.js provides the built-in `node:dns` module, including `dns.lookup()` and `dns.resolve4()`.

### `dns.lookup()`

Uses the operating system's name-resolution facilities (which can include the `hosts` file and OS DNS configuration) and returns one address by default:

```javascript
import { lookup } from "node:dns/promises";

const result = await lookup("google.com");

console.log(result);
```

### `dns.resolve4()`

Performs a DNS query for IPv4 `A` records through configured DNS infrastructure (does not use the `hosts` file) and can return multiple IPv4 addresses:

```javascript
import { resolve4 } from "node:dns/promises";

const addresses = await resolve4("google.com");

console.log(addresses);
```

| `lookup()`                            | `resolve4()`                                  |
| :------------------------------------ | :-------------------------------------------- |
| Uses OS name-resolution facilities    | Performs a DNS `A`-record query               |
| Can use `hosts`-file entries          | Does not use the `hosts` file                 |
| Returns one address by default        | Can return multiple IPv4 addresses            |
| Useful for normal hostname resolution | Useful when you specifically need `A` records |

### Practical DNS lookup utility (`dns-lookup.js`)

```javascript
import { resolve4, resolve6 } from "node:dns/promises";

const hostname = "google.com";

async function inspectDNS(hostname) {
  try {
    const [ipv4Addresses, ipv6Addresses] = await Promise.all([
      resolve4(hostname),
      resolve6(hostname),
    ]);

    console.log(`Hostname: ${hostname}`);

    console.log("\nIPv4 addresses:");
    console.log(ipv4Addresses);

    console.log("\nIPv6 addresses:");
    console.log(ipv6Addresses);
  } catch (error) {
    console.error("DNS lookup failed:", error.code, error.message);
  }
}

await inspectDNS(hostname);
```

Run it with `node dns-lookup.js`. Note that `Promise.all()` rejects if either query rejects; for independent handling of IPv4 and IPv6 failures, use `Promise.allSettled()`.

In Node.js backend apps connecting to hosts such as `mongodb.example.com`, `api.payment-provider.com`, or `smtp.example.com`, DNS issues often surface as **`ENOTFOUND`** (hostname could not be resolved) or **`EAI_AGAIN`** (temporary name-resolution failure).

---

## 12. Common DNS Problems and Troubleshooting

| Error or problem                      | Possible cause                                       |
| :------------------------------------ | :--------------------------------------------------- |
| **`ENOTFOUND`**                       | Hostname does not resolve                            |
| **`EAI_AGAIN`**                       | Temporary DNS resolution failure                     |
| **DNS timeout**                       | Resolver is unreachable or not responding            |
| **Old IP returned**                   | Cached DNS record has not expired                    |
| **Some domains work, others fail**    | DNS configuration or domain-specific issue           |
| **Domain resolves but website fails** | Server, routing, firewall, TLS, or application issue |

### Troubleshooting sequence

1. Check Internet connectivity.
2. Check the configured DNS server.
3. Run `nslookup` for the hostname.
4. Query another DNS resolver (e.g., `nslookup example.com 8.8.8.8`).
5. Inspect the domain's DNS records.
6. Check whether the destination server is reachable (e.g., `ping example.com`, `tracert example.com`—note `ping` may fail if ICMP is blocked even when DNS works).
7. Check the application and firewall.

---

## 13. Knowledge Check (DNS Quiz — 10 / 10)

1. **What is the primary responsibility of a recursive DNS resolver?** — **Resolve DNS queries on behalf of clients**
2. **What does a root DNS server provide during a typical lookup?** — **A referral to the appropriate TLD nameservers**
3. **What is the responsibility of a TLD DNS server?** — **Provide delegation information for domains under its TLD**
4. **Which DNS server provides authoritative DNS records for a zone?** — **Authoritative DNS server**
5. **What does TTL control in DNS?** — **How long a DNS record can be cached**
6. **What is the difference between recursive and iterative DNS queries?** — **Recursive queries request a complete answer; iterative queries can return referrals**
7. **Which port is commonly used by traditional DNS?** — `53`
8. **What does DNSSEC help protect against?** — **Unauthorized modification or forgery of DNS data**
9. **Which Node.js API uses the operating system's name-resolution facilities?** — `lookup()`
10. **Does successful DNS resolution guarantee that a website is accessible?** — **No, routing, firewall, server, and application conditions also matter**

---

## 14. Key Takeaways

1. DNS is a distributed, hierarchical naming system.
2. A recursive resolver performs DNS resolution on behalf of clients.
3. Root servers direct resolvers to TLD servers.
4. TLD servers provide referrals to authoritative nameservers.
5. Authoritative servers provide DNS records for their zones.
6. Recursive and iterative queries describe different query-handling behaviors.
7. DNS caching reduces lookup time and unnecessary network traffic.
8. TTL controls how long DNS records can remain cached.
9. Glue records help resolve nameserver address dependencies.
10. Traditional DNS uses UDP/TCP port `53`.
11. DoH and DoT encrypt communication with a DNS resolver.
12. DNSSEC authenticates DNS data.
13. Node.js provides `node:dns` for hostname resolution and DNS record queries.
