# Lesson 17 — Turning Our Laptop into a Server

Now let's move from theory to building a practical setup: making a website running on your Windows laptop accessible to your friend in Prayagraj while you are in Delhi.

Your laptop will run **VS Code Live Server** on port `5500`, and your friend will open your website through your **public IP address** over the Internet.

---

## 1. What Are We Going to Build?

Your friend does not need to be connected to your Wi-Fi—both of you communicate through the Internet:

```text
[Delhi]                                              [Prayagraj, UP]
Windows Laptop                                       Friend's Mobile / Laptop
 ├── VS Code Live Server (Port 5500)                   └── Opens browser:
 └── Private IP: 192.168.1.105 (example)                   http://YOUR_PUBLIC_IP:5500
         │
         ▼
Home Router (Port Forwarding: TCP 5500 -> 192.168.1.105:5500)
         │
         ▼
Public IP:5500 ──► [ Internet ] ──► Friend's Browser
```

---

## 2. Understand the Complete Network Architecture

Before configuring anything, understand each component's responsibility:

| Component               | Responsibility                                 |
| :---------------------- | :--------------------------------------------- |
| **Your laptop**         | Runs the website                               |
| **VS Code Live Server** | Serves your HTML, CSS, and JavaScript files    |
| **Home router**         | Connects your LAN to the Internet              |
| **Static public IP**    | Provides a predictable Internet-facing address |
| **Port forwarding**     | Directs incoming traffic to your laptop        |
| **Windows Firewall**    | Allows permitted incoming connections          |
| **Friend's browser**    | Requests and displays your website             |

### Request journey

```text
Friend's Browser
      │
      │ HTTP request
      ▼
Your Static Public IP:5500
      │
      ▼
Your Home Router (Destination NAT / DNAT)
      │
      │ Port Forwarding -> 192.168.1.105:5500
      ▼
Windows Firewall
      │
      ▼
VS Code Live Server
      │
      ▼
HTML / CSS / JavaScript Files
```

The router performs **destination NAT (DNAT)** for the incoming connection, forwarding the request to your laptop's private IP and port, while the response travels back through the established connection.

---

## 3. Step 1 — Obtain a Static Public IPv4 Address

> **Important prerequisite:** First, contact your Internet Service Provider (for example, Jio, Airtel, BSNL, or whichever ISP provides your home broadband) and ask about a dedicated static public IPv4 address with incoming connections supported.

Explain your requirement clearly:

> _"I want to host a small web server on my laptop for remote access. I need a dedicated static public IPv4 address with incoming connections supported. Does my current broadband plan support this, or do I need to purchase an additional service?"_

### Questions to ask your ISP

1. Can you provide a dedicated static public IPv4 address?
2. Is my connection currently behind **CGNAT**?
3. Will the public IP be assigned directly to my router's WAN interface?
4. Are incoming connections permitted?
5. Is TCP port `5500` blocked by your network?
6. What is the additional monthly charge, if any?

### Why do we need a dedicated public IP?

Your router must be reachable from the Internet. If your ISP uses CGNAT, the address shown on an external IP-checking website may belong to the ISP's shared gateway rather than your router, in which case port forwarding on your own router alone will not work. A dedicated public IPv4 address from the ISP can solve this provided inbound traffic is permitted.

> **Note:** A static public IP is convenient, though not strictly required for a one-time experiment—a dynamic public IP can also work while unchanged if it is genuinely reachable and not behind CGNAT.

---

## 4. Step 2 — Verify Your Public IP Address

After your ISP configures the connection, open **PowerShell** and check your externally observed IPv4 address:

```bash
curl.exe -4 [https://api.ipify.org](https://api.ipify.org)
```

Example output:

```text
203.0.113.25
```

_(Documentation-only example address.)_

Next, log in to your router's administration panel, open the **WAN** or **Internet Status** section, and check `WAN IPv4 Address`:

- **If they match:** Good indication that the router has the externally observed public IPv4 address.
- **If they differ:** Investigate CGNAT, upstream NAT, or other network configuration before proceeding.

> **Tip:** Do not share your real public IP address unnecessarily in screenshots or public posts.

---

## 5. Step 3 — Give Your Laptop a Stable Private IP Address

If DHCP assigns `192.168.1.105` today and `192.168.1.110` tomorrow, a port-forwarding rule pointing to `192.168.1.105` will break. Make your laptop's private IP predictable using a **DHCP reservation** on your router.

### How to configure DHCP reservation

1. Open **PowerShell** and run:

```bash
ipconfig /all
```

2. Locate your active Wi-Fi or Ethernet adapter and note its **Physical Address (MAC address)**.
3. Open your router's administration panel and go to **DHCP** settings.
4. Find **DHCP Reservation**, **Address Reservation**, **Static DHCP**, or **IP and MAC Binding**.
5. Select your laptop's MAC address and reserve an available IP address (for example, `192.168.1.105`).
6. Save the configuration and reconnect your laptop if needed.

> **Why DHCP reservation over manual static IP on Windows?** DHCP reservation centralizes address management on the router and reduces the chance of accidentally creating an IP conflict.

---

## 6. Step 4 — Configure VS Code Live Server

Create a dedicated project folder with sample files:

```text
public-server-demo/
├── index.html
├── style.css
└── script.js
```

**`index.html`**

```html
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>My Public Server</title>
    <link rel="stylesheet" href="style.css" />
  </head>

  <body>
    <h1>Hello from Delhi!</h1>
    <p>This website is running on my Windows laptop.</p>

    <script src="script.js"></script>
  </body>
</html>
```

**`style.css`**

```css
body {
  font-family: Arial, sans-serif;
  text-align: center;
  padding: 50px;
}
```

**`script.js`**

```javascript
console.log("My laptop is serving this website!");
```

### Configure Live Server to listen on `0.0.0.0`

By default, servers may bind only to loopback (`127.0.0.1`). Open **Preferences: Open User Settings (JSON)** via `Ctrl + Shift + P` and add (preserving existing properties):

```json
{
  "liveServer.settings.host": "0.0.0.0",
  "liveServer.settings.port": 5500
}
```

Binding to `0.0.0.0` tells Live Server to listen on all available local IPv4 network interfaces—it does not give your laptop a public IP address.

Open `public-server-demo` in VS Code, click **Go Live**, and test locally:

```text
[http://127.0.0.1:5500](http://127.0.0.1:5500)
[http://192.168.1.105:5500](http://192.168.1.105:5500)
```

---

## 7. Step 5 — Configure Windows Firewall

Open **PowerShell as Administrator** and allow inbound TCP traffic on port `5500` for the `Private` network profile:

```powershell
New-NetFirewallRule `
  -DisplayName "Live Server TCP 5500" `
  -Direction Inbound `
  -Protocol TCP `
  -LocalPort 5500 `
  -Action Allow `
  -Profile Private
```

Verify the rule and current network profile:

```powershell
Get-NetFirewallRule -DisplayName "Live Server TCP 5500"
Get-NetConnectionProfile
```

If a trusted home network is marked `Public`, switch it to `Private` via Windows Settings or PowerShell—never mark an untrusted network as `Private` just to expose a server.

> **Security note:** Remove this inbound rule once your temporary experiment is finished.

---

## 8. Step 6 — Configure Port Forwarding on Your Router

Log in to your router's administration panel (for example, `http://192.168.1.1`), navigate to **Port Forwarding** / **Virtual Server** / **NAT Forwarding** / **Port Mapping**, and add:

| Field                   | Value           |
| :---------------------- | :-------------- |
| **Service name**        | `Live Server`   |
| **External / WAN port** | `5500`          |
| **Internal / LAN IP**   | `192.168.1.105` |
| **Internal port**       | `5500`          |
| **Protocol**            | `TCP`           |
| **Status**              | `Enabled`       |

Save the rule so incoming traffic to `YOUR_PUBLIC_IP:5500` forwards to `192.168.1.105:5500`.

---

## 9. Step 7 — Test Your Server from Another Network

Have your friend in Prayagraj (on their own mobile data or independent Internet connection—not your Wi-Fi) open Chrome and visit:

```text
http://YOUR_PUBLIC_IP:5500
```

They should see the page displaying **Hello from Delhi!** and _"This website is running on my Windows laptop."_

---

## 10. Troubleshooting — If It Doesn't Work

Check items in order:

| Check                   | What to verify                                      |
| :---------------------- | :-------------------------------------------------- |
| **ISP**                 | Dedicated public IP, no blocking of inbound traffic |
| **CGNAT**               | Router WAN IP and externally observed IP            |
| **Laptop IP**           | DHCP reservation is correct                         |
| **Live Server**         | Running on port `5500`                              |
| **Binding**             | Live Server listening on `0.0.0.0`                  |
| **Windows Firewall**    | TCP `5500` allowed                                  |
| **Router**              | Port forwarding rule enabled and correct            |
| **Friend's connection** | Testing from a different network                    |

### Diagnostic commands

```powershell
Get-NetTCPConnection -LocalPort 5500 -State Listen
ipconfig
curl.exe -4 [https://api.ipify.org](https://api.ipify.org)
Test-NetConnection YOUR_PUBLIC_IP -Port 5500
```

_(Run `Test-NetConnection` from an external network, not your own LAN. Some routers do not support NAT loopback / hairpin NAT, so testing your public IP from inside your own Wi-Fi may fail even when external access works.)_

---

## 11. Important Security Warning

VS Code Live Server is a development tool, not a secure public hosting platform:

- Use a dedicated folder containing only test files.
- Never serve personal documents, home directories, `.env` files, credentials, secrets in source maps, or private projects.
- Do not expose router admin panels, Remote Desktop, SSH, or database ports unnecessarily.
- Keep the experiment temporary and delete the port-forwarding and firewall rules afterward.
- For real public websites, deploy to a hosting platform or use a properly configured production web server behind HTTPS.

---

## 12. Complete Network Configuration — Quick Reference

| Setting                 | Value                            |
| :---------------------- | :------------------------------- |
| **Laptop OS**           | Windows 10                       |
| **Web server**          | VS Code Live Server              |
| **Server port**         | `5500`                           |
| **Server bind address** | `0.0.0.0`                        |
| **Laptop private IP**   | `192.168.1.105` _(example)_      |
| **Router LAN IP**       | `192.168.1.1` _(example)_        |
| **Router WAN IP**       | Your dedicated public IPv4       |
| **Port forwarding**     | `TCP 5500 -> 192.168.1.105:5500` |
| **Friend's URL**        | `http://YOUR_PUBLIC_IP:5500`     |

---

## 13. Knowledge Check

1. Why do we need to reserve a private IP address for our laptop?
2. Why must Live Server listen on `0.0.0.0` instead of only `127.0.0.1`?
3. What is the difference between the public IP of the router and the private IP of your laptop?
4. What exactly does port forwarding do?
5. Why might port forwarding fail when the ISP uses CGNAT?
6. Why should we not expose VS Code Live Server as a permanent production server?
