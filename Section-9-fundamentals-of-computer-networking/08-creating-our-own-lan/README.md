# Lesson 08 — Creating Our Own LAN

In this lesson, we will build a real Local Area Network (LAN) using your laptop and mobile phone, without using an Internet connection or mobile data.

We will use a practical setup:

- **Laptop:** Runs an HTML page using VS Code Live Server.
- **Mobile phone:** Connects to the laptop's network through the phone's hotspot.
- **Network:** The phone's Wi-Fi hotspot creates the local network.
- **Browser:** We open the same webpage on both devices using the laptop's local IP address.

The important concept is that a local network and an Internet connection are two different things. Your devices can communicate with each other over Wi-Fi even when mobile data is turned off.

---

## 1. First, understand what we are building

Our network will look like this:

```text
             LOCAL WI-FI NETWORK
             (No Internet Required)

          Mobile Phone Hotspot
             (Wi-Fi Router)
                    |
              Wi-Fi connection
                    |
          +---------+---------+
          |                   |
       Laptop              Mobile
     (Live Server)        (Browser)
          |                   |
          +-------------------+
              Local access

       http://LAPTOP-IP:5500
```

There are two important roles:

1. **Your laptop acts as a web server.** It hosts the HTML page.
2. **Your mobile phone acts as a client.** It requests that page from the laptop.

The mobile phone does not need to download the webpage from the Internet. It requests the page directly from your laptop over the local Wi-Fi network.

---

## 2. What equipment and software do we need?

| Requirement               | Purpose                             |
| :------------------------ | :---------------------------------- |
| **Laptop**                | Hosts the webpage                   |
| **Mobile phone**          | Connects to the LAN                 |
| **Wi-Fi hotspot**         | Connects both devices               |
| **VS Code**               | Edits the HTML file                 |
| **Live Server extension** | Starts the local development server |
| **Web browser**           | Displays the webpage                |

No Ethernet cable, external router, Internet subscription, or mobile data is required for this particular experiment.

> **Important:** A phone hotspot is acting as a small wireless access point/router. Depending on the phone, it may also provide DHCP and routing functions.

---

## 3. Prepare the laptop and mobile hotspot

### Step 1: Turn on the mobile hotspot

On your mobile phone:

1. Open **Settings → Hotspot & Tethering** (the exact menu name varies).
2. Turn on **Wi-Fi Hotspot / Personal Hotspot**.
3. Set a hotspot name and password.
4. Turn **Mobile Data OFF**.
5. Keep the hotspot enabled.

Your phone is now providing a local Wi-Fi network. Turning mobile data off prevents the phone from using its cellular data connection; it does not turn off its Wi-Fi hotspot.

### Step 2: Connect your laptop to the hotspot

On Windows:

1. Click the Wi-Fi icon in the taskbar.
2. Find your phone's hotspot name.
3. Connect using its password.
4. Confirm that Windows shows the Wi-Fi connection.

At this point, the laptop has joined the phone's local network.

### Step 3: Verify the laptop's local IP address

Open Command Prompt or Git Bash and run:

```bash
ipconfig
```

Find the `Wireless LAN adapter Wi-Fi` section. You should see information similar to:

```text
Wireless LAN adapter Wi-Fi:

   IPv4 Address. . . . . . . . . . . : 192.168.43.120
   Subnet Mask . . . . . . . . . . . : 255.255.255.0
   Default Gateway . . . . . . . . . : 192.168.43.1
```

These are example values. Your actual addresses may be different.

Understand these three values:

| Value            | Meaning                         |
| :--------------- | :------------------------------ |
| `192.168.43.120` | Laptop's local IPv4 address     |
| `255.255.255.0`  | Subnet mask                     |
| `192.168.43.1`   | Example hotspot gateway address |

For this experiment, the most important value is the laptop's **IPv4 Address**. It identifies your laptop within this local network.

> Do not copy the example IP address blindly. Use the address shown by your own `ipconfig` output.

---

## 4. Create an HTML page on the laptop

Create a project folder:

```text
lan-experiment/
└── index.html
```

Add this HTML:

```html
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>My First LAN Experiment</title>
    <style>
      body {
        font-family: Arial, sans-serif;
        max-width: 650px;
        margin: 80px auto;
        padding: 24px;
        text-align: center;
        background: #f1f5f9;
        color: #0f172a;
      }

      main {
        padding: 32px;
        background: white;
        border-radius: 16px;
        box-shadow: 0 4px 20px rgb(0 0 0 / 8%);
      }

      h1 {
        color: #2563eb;
      }
    </style>
  </head>
  <body>
    <main>
      <h1>My First Local Area Network!</h1>

      <p>This webpage is running on my laptop.</p>

      <p>
        My mobile phone can access this page through the same Wi-Fi network.
      </p>

      <h2>No Internet Required!</h2>
    </main>
  </body>
</html>
```

This is an ordinary HTML file. It does not need to be uploaded to a hosting provider.

---

## 5. Configure VS Code Live Server for LAN access

This is an important part of the experiment.

Normally, a development server may listen only on the loopback interface (`127.0.0.1`). If it does, another device cannot reach it through your laptop's Wi-Fi IP address.

We need the server to listen on the laptop's network interfaces.

### Step 1: Install Live Server

In VS Code:

1. Open **Extensions**.
2. Search for **Live Server**.
3. Install the extension published by **Ritwick Dey**.
4. Open your `lan-experiment` folder.
5. Open `index.html`.

### Step 2: Configure the server host

Open VS Code Settings JSON:

- Press `Ctrl + Shift + P`.
- Search for **Preferences: Open User Settings (JSON)**.
- Add or update these settings:

```json
{
  "liveServer.settings.host": "0.0.0.0",
  "liveServer.settings.port": 5500
}
```

If your settings file already contains other settings, add these properties without removing the existing ones. Make sure the JSON syntax is valid.

What does `0.0.0.0` mean here? It tells the server to listen on all available IPv4 network interfaces.

| Address          | Meaning                                                   |
| :--------------- | :-------------------------------------------------------- |
| `127.0.0.1`      | Loopback interface; access from the same computer         |
| `localhost`      | Name that normally resolves to the local loopback address |
| `0.0.0.0`        | Bind/listen on all available IPv4 interfaces              |
| `192.168.43.120` | Example specific laptop LAN address                       |

`0.0.0.0` is a server listening address, not the address you enter into your mobile browser.

### Step 3: Start Live Server

Right-click `index.html` and select **Open with Live Server**.

On your laptop, the browser should open an address similar to:

```text
[http://127.0.0.1:5500](http://127.0.0.1:5500)
```

You can also use:

```text
http://localhost:5500
```

Your HTML page is now being served by the laptop.

---

## 6. Open the same webpage on your mobile phone

Now use the laptop's actual IPv4 address from Step 3.

For example, if your laptop's IP address is:

```text
192.168.43.120
```

Open the mobile browser and enter:

```text
[http://192.168.43.120:5500](http://192.168.43.120:5500)
```

### Expected result

Your mobile phone should display the same HTML page that you see on your laptop.

If this works, you have successfully demonstrated communication between two devices on a local network without requiring Internet access.

> **One important condition:** Some phones restrict communication between the hotspot owner and connected clients, or enable client isolation. If your phone cannot reach the laptop even after the configuration below, that may be a hotspot limitation rather than an HTML or Live Server problem. We will troubleshoot that separately.

---

## 7. How does this actually work? — Under the hood

This is the most important part of the lesson. You have opened a webpage, but what happened behind the scenes?

Let's understand the complete communication process.

### A. The phone creates a Wi-Fi network

When you enable your phone's hotspot, it creates a wireless access point. Your laptop connects to that access point.

```text
       Phone Hotspot
       192.168.43.1
             |
          Wi-Fi
             |
          Laptop
       192.168.43.120
```

The hotspot commonly provides a **DHCP** service. **DHCP (Dynamic Host Configuration Protocol)** automatically assigns network configuration to devices joining the network.

| Device        | Assigned IP      |
| :------------ | :--------------- |
| Phone hotspot | `192.168.43.1`   |
| Laptop        | `192.168.43.120` |

These are illustrative addresses, not guaranteed values. The laptop receives an IP address, subnet mask, and potentially a default gateway and DNS server.

### B. Your browser sends an HTTP request

When you enter:

```text
[http://192.168.43.120:5500](http://192.168.43.120:5500)
```

your mobile browser understands:

- **Protocol:** HTTP
- **Destination IP:** `192.168.43.120`
- **Destination port:** `5500`
- **Resource:** `/` (the default page)

The browser needs to communicate with the laptop at that IP address and port.

### C. The devices determine that they are on the same subnet

Suppose the laptop and mobile have these addresses:

- **Laptop:** `192.168.43.120`
- **Mobile:** `192.168.43.1`
- **Subnet mask:** `255.255.255.0`

With this subnet mask, both addresses belong to the same IPv4 subnet:

```text
Network: 192.168.43.0/24
```

The `/24` means the first 24 bits identify the network. Because the destination is considered local, the laptop's default gateway is not needed to route this traffic.

> **Important:** A local connection does not need to travel through your ISP or the public Internet.

### D. ARP helps discover the destination's MAC address

IP addresses identify devices at the network layer. Ethernet and Wi-Fi frames use MAC addresses at the link layer.

For IPv4, a device uses **ARP (Address Resolution Protocol)** to discover the MAC address associated with a local IP address. In this example, the mobile device needs to determine the link-layer destination for the laptop's IP address. The hotspot's Wi-Fi infrastructure handles delivery of the traffic to the laptop.

### E. TCP establishes a connection

Because our URL uses HTTP over TCP, the browser establishes a TCP connection to:

```text
192.168.43.120:5500
```

TCP uses a three-way handshake:

```text
Mobile (Client)                 Laptop (Server)
      |                                |
      | -------- SYN ----------------> |
      |                                |
      | <------ SYN + ACK ------------ |
      |                                |
      | -------- ACK ----------------> |
      |                                |
      |       Connection Ready         |
```

This establishes a reliable transport connection.

### F. The browser sends an HTTP request

The mobile browser sends a request similar to:

```http
GET / HTTP/1.1
Host: 192.168.43.120:5500
```

Live Server receives the request and finds the requested HTML file. It responds with an HTTP response containing the HTML.

### G. The mobile browser renders the page

The browser receives the response and displays the HTML.

### Complete LAN communication flow

1. **Mobile browser:** User enters `http://192.168.43.120:5500`.
2. **Local network:** The mobile sends traffic through the Wi-Fi hotspot.
3. **Laptop network interface:** The laptop receives the packets addressed to its IP.
4. **TCP port 5500:** The operating system delivers the connection to the listening Live Server process.
5. **Live Server:** Reads the requested HTML file and generates an HTTP response.
6. **Mobile browser:** Receives the response and renders the webpage.

> Notice something important: **DNS** is not required in this experiment, because we are using the laptop's IP address directly instead of a domain name.

---

## 8. Why does it work without the Internet?

This distinction is essential. There are two separate concepts:

- **Local network communication:** Devices communicate with other devices on their local network.
  - Examples: Sharing files between computers, accessing a local development server, printing through a network printer, playing multiplayer games on a local network.
- **Internet communication:** Your local network connects to external networks through an Internet service provider (ISP).
  - Examples: Opening Google, watching YouTube, accessing a public website, calling an external API.

Your phone hotspot can provide local Wi-Fi connectivity even when mobile data is disabled.

| Mobile Data State        | Result                                                                                              |
| :----------------------- | :-------------------------------------------------------------------------------------------------- |
| **With mobile data OFF** | **Possible:** Laptop and mobile can communicate locally, provided the hotspot allows it.            |
| **With mobile data OFF** | **No cellular Internet:** The phone cannot use its mobile data connection to reach public websites. |

This is why you can access your local HTML page without an active Internet connection.

---

## 9. What if the webpage does not open on your mobile?

There are several possible causes. Check them in this order.

| Problem                             | What to check                                                         |
| :---------------------------------- | :-------------------------------------------------------------------- |
| **Wrong IP address**                | Run `ipconfig` again and use the laptop's current Wi-Fi IPv4 address. |
| **Server not listening externally** | Confirm `liveServer.settings.host` is `0.0.0.0`.                      |
| **Live Server stopped**             | Restart Live Server.                                                  |
| **Wrong port**                      | Use the actual port shown by Live Server.                             |
| **Windows Firewall**                | Allow the server's inbound connection on the trusted Private network. |
| **Different network**               | Confirm both devices are connected to the same LAN.                   |
| **Hotspot isolation**               | Check whether the phone blocks communication with connected clients.  |

### Check the Windows network profile

Open PowerShell:

```powershell
Get-NetConnectionProfile
```

If the hotspot is a network you trust, you can set its profile to `Private`. First identify the exact interface name with `Get-NetConnectionProfile`. Then, if its interface alias is `Wi-Fi`:

```powershell
Set-NetConnectionProfile -InterfaceAlias "Wi-Fi" -NetworkCategory Private
```

Only use the `Private` profile on networks you trust.

### Check whether the server is listening

In PowerShell:

```powershell
Get-NetTCPConnection -LocalPort 5500 -State Listen
```

If the server is listening, you should see a listening connection on port `5500`.

You can also test it from the laptop:

```powershell
Test-NetConnection 127.0.0.1 -Port 5500
```

For a more meaningful LAN test, try:

```powershell
Test-NetConnection 192.168.43.120 -Port 5500
```

Replace the example IP with your laptop's actual Wi-Fi IPv4 address.

### Windows Firewall

Windows Firewall may block another device from accessing your server. Keep the firewall enabled. If necessary, create a narrowly scoped inbound rule for TCP port `5500`, restricted to the trusted `Private` network. Do not disable the firewall entirely.

---

## 10. A practical Node.js connection to this experiment

This experiment is directly relevant to your Node.js backend learning.

Live Server is serving static HTML. Later, you can replace it with a Node.js HTTP server.

```javascript
import { createServer } from "node:http";

const server = createServer((req, res) => {
  res.writeHead(200, {
    "Content-Type": "text/html; charset=utf-8",
  });

  res.end(`
    <!DOCTYPE html>
    <html lang="en">
      <head>
        <meta charset="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <title>Node.js LAN Server</title>
      </head>
      <body>
        <h1>Hello from Node.js!</h1>
        <p>This page is served by my laptop.</p>
        <p>My mobile phone is accessing it through the LAN.</p>
      </body>
    </html>
  `);
});

server.listen(3000, "0.0.0.0", () => {
  console.log("Server running on port 3000");
});
```

Save it as `server.js` and run:

```bash
node server.js
```

On your mobile browser, open:

```text
http://YOUR-LAPTOP-IP:3000
```

For example:

```text
[http://192.168.43.120:3000](http://192.168.43.120:3000)
```

This is a real Node.js HTTP server accepting connections from other devices on the LAN.

Remember:

- `localhost` means the device itself.
- `0.0.0.0` tells the server to listen on all IPv4 interfaces.
- The laptop's LAN IP is what the mobile uses to connect.
- Port `3000` identifies the server application endpoint.
- Windows Firewall must permit the incoming connection.

> Do not expose a development server to untrusted networks or the public Internet without appropriate security controls.

---

## 11. What have we actually learned?

| Concept                        | What we demonstrated                                      |
| :----------------------------- | :-------------------------------------------------------- |
| **LAN**                        | Laptop and mobile connected through a local Wi-Fi network |
| **WLAN**                       | A LAN using wireless connectivity                         |
| **Access Point**               | Phone hotspot providing Wi-Fi connectivity                |
| **DHCP**                       | Automatic IP configuration                                |
| **IPv4**                       | Address used to identify the laptop on the LAN            |
| **Subnet mask**                | Determines which addresses are local                      |
| **MAC address**                | Link-layer addressing                                     |
| **ARP**                        | Resolves local IPv4 addresses to MAC addresses            |
| **TCP**                        | Reliable connection between client and server             |
| **Port**                       | Identifies the application endpoint                       |
| **HTTP**                       | Browser-server request and response                       |
| **Firewall**                   | Controls whether other devices can reach the server       |
| **Client-server architecture** | Laptop serves; mobile requests                            |
