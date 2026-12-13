# Lesson 22 — DNS Hijacking

Before studying DNS hijacking, let's connect your two knowledge-check answers to the practical behavior of your computer:

1. **Hosts file:** A local text file that maps hostnames to IP addresses. The operating system's name-resolution process can use these entries before querying DNS.
2. **DNS hijacking:** Manipulating DNS resolution so that a legitimate domain name leads to an unintended or malicious destination.

The key concept in this lesson is that a hostname does not have to resolve through an Internet DNS server—your own computer can resolve a hostname to a different IP address using its **hosts file**.

---

## 1. What Is DNS Hijacking?

**DNS hijacking** is an attack in which DNS resolution is manipulated so that a user is directed to an unintended IP address—for example:

```text
Legitimate DNS:  google.com ──► 142.250.x.x
Manipulated DNS: google.com ──► 192.0.2.50*
```

`*Illustrative documentation address.`

Depending on the attack method and security protections in place, an attacker may use DNS hijacking to:

- Redirect users to fake login pages.
- Steal login credentials.
- Redirect users to malicious websites.
- Display fraudulent advertisements.
- Intercept or manipulate network traffic.

---

## 2. How Does the Hosts File Work?

The **hosts file** is a plain-text file on your operating system that maps hostnames to IP addresses:

```text
192.0.2.50    example.com
192.0.2.60    api.example.com
```

When resolving `example.com`, your computer's local name-resolution path can use the hosts file directly without querying an external DNS resolver. This is useful for:

- Local development.
- Testing websites before changing public DNS.
- Mapping internal hostnames.
- Blocking selected hostnames.
- Demonstrating DNS redirection.

> **Important distinction:** A hosts-file edit is local to the computer where the file is modified—it does not change public DNS records or affect other computers automatically.

---

## 3. Practical Example: Redirect a Domain Using the Hosts File

Suppose you want `myapp.test` to resolve to your local Node.js server running on `127.0.0.1:3000`:

```text
Browser ([http://myapp.test:3000](http://myapp.test:3000))
       │
       ▼
Operating System checks hosts file (myapp.test -> 127.0.0.1)
       │
       ▼
Local Node.js server (127.0.0.1:3000)
```

### Windows hosts file location

```text
C:\Windows\System32\drivers\etc\hosts
```

### How to edit it on Windows

1. Open the Start menu, search for **Notepad**, right-click it, and select **Run as administrator**.
2. In Notepad, select **File -> Open**, navigate to `C:\Windows\System32\drivers\etc\`, change the filter from **Text Documents (`*.txt`)** to **All Files (`*.*`)**, and open `hosts`.
3. Add the mapping at the bottom and save:

```text
127.0.0.1    myapp.test
```

### Test the mapping

In PowerShell, run:

```powershell
ping myapp.test
```

Look for `127.0.0.1` as the resolved address (ping replies may or may not return depending on firewall settings), and test `http://myapp.test:3000` in your browser while your port `3000` server runs.

> **Important detail:** `nslookup myapp.test` may not show hosts-file mappings because `nslookup` queries a DNS server directly rather than following the normal OS hosts-file lookup path. Use `ping` or an application connection to test OS-level mapping.

---

## 4. Can We Change the Hosts File on Any PC or Laptop to Redirect a Domain to a Given IP?

**Yes, with conditions.** On any machine where you have permission to edit the hosts file, you can map a hostname to an IP address.

### Example: Two computers on the same LAN

Suppose **Computer A** (`192.168.31.64`) runs a web server and **Computer B** (another laptop on the same LAN) has this hosts entry:

```text
192.168.31.64    myapp.test
```

```text
Computer B (Client)
  ├── Hosts entry: myapp.test -> 192.168.31.64
  └── Connects to 192.168.31.64:3000 ──► Computer A (Server, e.g., 0.0.0.0:3000)
```

For this to succeed:

1. Both computers must have network connectivity to each other.
2. The server must listen on an address reachable by Computer B (such as `0.0.0.0:3000`, not only `127.0.0.1:3000`).
3. The server's firewall must allow inbound TCP port `3000`.
4. Computer B must have the valid hosts-file entry.

### What if the IP is a public IP?

Mapping `203.0.113.10    mywebsite.test` _(illustrative)_ makes your computer attempt to connect to `203.0.113.10` when resolving `mywebsite.test` through the normal hosts-file path, provided the destination is actually reachable (routing, firewall, NAT, port forwarding, and server state still apply).

> **Fundamental distinction:**
>
> - **Hosts file:** hostname -> IP address.
> - **Router port forwarding:** incoming IP/port -> internal IP/port.
> - **DNS server:** provides DNS records to clients.

---

## 5. How Can an Attacker Use the Hosts File for DNS Hijacking?

If an attacker gains sufficient access to a computer and adds:

```text
192.0.2.50    bank.example
```

_(Illustrative documentation address.)_

```text
Legitimate resolution:  bank.example ──► Legitimate IP
Modified hosts file:    bank.example ──► Attacker's IP ──► Potential fake site / malicious server
```

Even though the browser address bar may show `https://bank.example`, it attempts to connect to the mapped IP. However, **HTTPS certificate validation** is a key defense: if the attacker cannot present a valid certificate for `bank.example`, the browser should display a certificate warning rather than silently establish a trusted HTTPS connection.

---

## 6. Other Common DNS Hijacking Methods

### A. Router DNS hijacking

If an attacker compromises a home router's admin settings and changes the DNS server addresses distributed via DHCP, multiple connected devices may query an attacker-controlled DNS resolver instead of the intended one.

```text
Normal:      Home router ──► Legitimate DNS ──► Devices
Compromised: Compromised router ──► Attacker DNS ──► Devices (Manipulated answers)
```

### B. Rogue DHCP server

An unauthorized DHCP server on the network can hand out malicious DNS resolver settings (for example, pointing clients to an attacker-controlled DNS address instead of `192.168.1.1`).

### C. Compromised DNS resolver

A compromised or malicious recursive resolver can return manipulated answers (such as an attacker-controlled IP for `example.com`) to clients using that resolver.

### D. DNS cache poisoning

**DNS cache poisoning** inserts false DNS information into a resolver's cache so subsequent clients receive the forged answer until the entry expires or is cleared. Defenses include transaction ID randomization, source-port randomization, and **DNSSEC** validation.

### E. Domain registrar or DNS account compromise

If an attacker accesses a domain owner's registrar or DNS provider account, they can alter nameserver delegation or `A`, `AAAA`, and `CNAME` records—affecting public DNS resolution for the domain rather than just a single local machine.

---

## 7. DNS Hijacking vs DNS Spoofing vs DNS Cache Poisoning

| Term                     | Meaning                                                           |
| :----------------------- | :---------------------------------------------------------------- |
| **DNS hijacking**        | Broad term for maliciously manipulating DNS resolution            |
| **DNS spoofing**         | Providing forged DNS information or responses                     |
| **DNS cache poisoning**  | Inserting false DNS data into a DNS cache                         |
| **Hosts-file hijacking** | Modifying a computer's hosts file to redirect hostname resolution |
| **Router DNS hijacking** | Changing router DNS settings to influence connected devices       |

---

## 8. How to Detect and Prevent DNS Hijacking

No single command detects every form of DNS hijacking; inspect each layer:

1. **Inspect the Windows hosts file:**
   ```powershell
   Get-Content "$env:SystemRoot\System32\drivers\etc\hosts"
   ```
   Check for unexpected mappings of familiar domains to unfamiliar IP addresses (entries can also be legitimate development/admin overrides).
2. **Check configured DNS servers:**
   ```powershell
   ipconfig /all
   ```
   Review `DNS Servers` on your active adapter for unfamiliar resolvers.
3. **Compare DNS answers:**
   ```powershell
   nslookup example.com
   nslookup example.com 1.1.1.1
   ```
   _(Differences do not automatically prove hijacking—CDN routing, geography, caching, and DNS policies also cause differences.)_
4. **Clear the Windows DNS cache:**
   ```powershell
   ipconfig /flushdns
   ```
   _(Clears the Windows DNS Client cache only; does not remove hosts-file entries or fix a compromised router or external resolver.)_

### Security best practices

- Keep Windows and security software updated.
- Use a strong, unique router admin password and keep router firmware updated.
- Protect domain registrar and DNS provider accounts with multi-factor authentication (MFA) and monitor DNS records for unexpected changes.
- Restrict hosts-file write access, investigate unexpected DNS settings, and use trusted resolvers with DNSSEC validation where supported.
- Use **HTTPS** and never ignore certificate warnings—certificate validation makes impersonation substantially harder, though it does not stop DNS records themselves from being altered.

---

## 9. Practical Exercise: Simulate Hosts-File Redirection Safely

Use a test hostname (`myapp.test`) rather than a real website:

1. **Start a local Node.js server (`server.js`):**

   ```javascript
   import { createServer } from "node:http";

   const server = createServer((req, res) => {
     res.writeHead(200, {
       "Content-Type": "text/html",
     });

     res.end("<h1>Local DNS Redirection Test</h1>");
   });

   server.listen(3000, "127.0.0.1", () => {
     console.log(
       "Server running at [http://127.0.0.1:3000](http://127.0.0.1:3000)",
     );
   });
   ```

   Run `node server.js`.

2. **Add a hosts-file entry** in `C:\Windows\System32\drivers\etc\hosts` (using Notepad as Administrator):
   ```text
   127.0.0.1    myapp.test
   ```
3. **Test in browser:** Open `http://myapp.test:3000` to see `Local DNS Redirection Test`.
4. **Clean up afterward:** Remove `127.0.0.1    myapp.test` from `hosts`, save, and run `ipconfig /flushdns`.

---

## 10. Knowledge Check (DNS Hijacking Quiz — 10 / 10)

1. **What is DNS hijacking?** — **Manipulating DNS resolution to redirect a domain to an unintended destination**
2. **Where is the Windows hosts file located?** — `C:\Windows\System32\drivers\etc\hosts`
3. **If you add `192.168.1.50 example.test` to your hosts file, what happens?** — **Your computer can resolve `example.test` to `192.168.1.50`**
4. **If you modify the hosts file on Computer A, will Computer B automatically use the same mapping?** — **No, the change is local to Computer A**
5. **What does a hosts-file entry actually change?** — **The hostname-to-IP resolution**
6. **What is router DNS hijacking?** — **Changing the router's DNS configuration to use an attacker-controlled resolver**
7. **What is DNS cache poisoning?** — **Inserting false DNS information into a resolver's cache**
8. **Does changing a hosts-file entry guarantee that a connection to the specified IP will succeed?** — **No, network reachability, firewall rules, ports, and server availability still matter**
9. **Which command displays the Windows DNS Client cache?** — `ipconfig /displaydns`
10. **What should you do if HTTPS displays a certificate warning after a domain unexpectedly redirects?** — **Stop and investigate the destination and certificate**

---

## 11. Key Takeaways

- DNS hijacking manipulates hostname resolution to redirect users.
- The hosts file provides local hostname-to-IP mappings.
- Windows checks applicable local name-resolution information before relying on external DNS resolution.
- Editing one computer's hosts file affects that computer, not every device on the network.
- You can map a hostname to any specified IP, but successful connections still depend on network reachability and server availability.
- Router DNS hijacking can affect multiple devices.
- DNS cache poisoning inserts false DNS information into a resolver's cache.
- HTTPS certificate validation helps protect users against impersonation.
- Regularly inspect hosts-file entries, router DNS settings, and domain DNS configuration.
