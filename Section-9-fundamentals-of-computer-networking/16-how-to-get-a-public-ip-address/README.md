# Lesson 16 — How to Get a Public IP Address

In the previous lessons, we learned the difference between public and private IP addresses, along with their benefits and drawbacks.

Now we will learn how to obtain, identify, and use a public IP address. This lesson is important for understanding how Internet-facing servers work, how ISPs assign IP addresses, and how we can make applications accessible over the Internet.

---

## 1. What Does It Mean to Get a Public IP Address?

A **public IP address** is an IP address that is globally routable on the Internet.

When you purchase an Internet connection from an Internet Service Provider (ISP), such as Jio, Airtel, or BSNL, the ISP provides your connection with Internet access. Depending on the connection and its configuration, your ISP may assign a public IP address to your router's WAN interface.

````text
Internet Service Provider (ISP)
  │  203.0.113.10* (Illustrative public IPv4 address)
  ▼
Home Router — WAN Interface (203.0.113.10* — Public IP assigned to the router)
  │  NAT / PAT
  ▼
Home Network — LAN (Private IP addresses assigned inside the home network)
  ├── Laptop:   192.168.1.10
  ├── Mobile:   192.168.1.11
  └── Smart TV: 192.168.1.12
````

`*Illustrative address for demonstration only.`

Here, the router has a public IP on its WAN interface, while devices inside the home network use private IP addresses. The router uses **NAT/PAT** to allow multiple devices to share the Internet connection.

> **Important:** You normally do not manually create a public IP address. Your ISP or cloud provider allocates one to your connection or server.

---

## 2. How Can We Get a Public IP Address?

There are several ways to obtain a public IP address.

### Method 1: Get a Public IP Through an ISP

This is the most common method for home and office Internet connections. You purchase a broadband connection from an ISP (for example, **JioFiber**, **Airtel Xstream Fiber**, **BSNL Broadband**, or **ACT Fibernet** in India), and the ISP configures your connection and may assign a public IPv4 address or IPv6 address.

There are two common types of public IPv4 allocation:

#### A. Dynamic Public IP

A **dynamic public IP** is assigned automatically by the ISP and may change over time.

| Timeframe | Example Public IP |
| :--- | :--- |
| **Monday** | `49.36.100.10` |
| **Tuesday** | `49.36.100.10` |
| **Wednesday** | `49.36.105.25` |

The address may remain the same for days or weeks, but the ISP can change it. Dynamic public IP addresses are common in residential broadband connections.

#### B. Static Public IP

A **static public IP** is an address that remains assigned to your connection unless the ISP changes or removes the allocation (for example, `203.0.113.25` *(illustrative)*).

Static public IP addresses are useful for:

- Hosting servers from an office or business network.
- Remote access to network equipment.
- Hosting services that need a predictable IP address.
- Configuring IP-based access controls.

Many ISPs offer static public IPv4 addresses as an additional service, sometimes for an extra charge.

#### Dynamic vs Static Public IP

| Feature | Dynamic Public IP | Static Public IP |
| :--- | :--- | :--- |
| **Stability** | May change over time | Normally remains the same |
| **Availability** | Commonly included in residential plans | May require an additional service |
| **Predictability** | Less predictable | Predictable |
| **Best suited for** | Ordinary Internet access | Services requiring a fixed address |

### Method 2: Get a Public IP Through a Cloud Provider

You can also obtain a public IP address by deploying a server on a cloud platform such as **Amazon Web Services (AWS)**, **Microsoft Azure**, **Google Cloud Platform (GCP)**, or **DigitalOcean**.

For example, when you create an AWS EC2 instance, you can configure it with public IPv4 connectivity:

````text
Internet
   │
   ▼
Cloud Server / EC2 (Public IP — e.g., 203.0.113.50*)
   │
   ▼
Node.js Application (Express.js / Node.js backend on Port 3000)
````

`*Illustrative address for demonstration only.`

A user can potentially access the application using `http://203.0.113.50:3000`, provided the application listens on the appropriate network interface and the cloud firewall / security group permits the required traffic.

Cloud providers may offer automatically assigned public IPs, reserved or static public IPs, **Elastic IPs (AWS)**, or **Static external IP addresses (Google Cloud)**, with allocation and pricing depending on the provider and configuration.

---

## 3. How to Find Your Current Public IP Address

You can check your Internet-facing IP address without accessing your router's settings.

### Method 1: Use a Website

Open a public IP lookup service such as **What Is My IP Address**, **IPinfo**, or **IPify**. These services identify the public IP address from which your request reaches them (for example, `49.36.100.10`).

> **Note:** This is the *externally observed* address. It does not necessarily mean that this address is assigned directly to your router.

### Method 2: Use Windows Command Prompt or PowerShell

Use `curl.exe` to query an external IP service:

Check public IPv4:

````bash
curl.exe -4 [https://api.ipify.org](https://api.ipify.org)
````

Check public IPv6:

````bash
curl.exe -6 [https://api64.ipify.org](https://api64.ipify.org)
````

Example output:

````text
49.36.100.10
````

The command makes an HTTPS request to an external service, which reports the source IP address it sees.

### Method 3: Use Node.js

You can also retrieve your externally observed IP using Node.js's built-in `fetch()` API. Create `public-ip.js`:

````javascript
const response = await fetch('[https://api.ipify.org?format=json](https://api.ipify.org?format=json)');

if (!response.ok) {
  throw new Error(`HTTP error: ${response.status}`);
}

const data = await response.json();

console.log('Your public IP:', data.ip);
````

Run it:

````bash
node public-ip.js
````

Example output:

````text
Your public IP: 49.36.100.10
````

This example uses an external service; it does not discover the IP address directly from your computer's network interface.

---

## 4. How to Find Your Public IP in Router Settings

You can also check your router's WAN IP address:

1. Connect your computer to your home Wi-Fi.
2. Open Command Prompt or PowerShell.
3. Run `ipconfig` and find your **Default Gateway** (for example, `192.168.1.1`).
4. Open the gateway address in your browser (e.g., `http://192.168.1.1`).
5. Log in to your router's administration panel.
6. Look for a section named **Internet Status**, **WAN Status**, **Network Status**, or **Internet Connection**.

You may see a WAN IP address such as `49.36.100.10` assigned to the router's WAN interface (exact menus vary by router manufacturer).

---

## 5. Important: What If Your ISP Uses CGNAT?

Sometimes your ISP does not assign a dedicated public IPv4 address directly to your router. Instead, it uses **Carrier-Grade NAT (CGNAT)**, where multiple customers share one public IPv4 address:

````text
Customer A (100.64.1.10) ──┐
                           ├──► ISP's CGNAT Gateway (198.51.100.20*) ──► Internet
Customer B (100.64.1.20) ──┘
````

`*Illustrative shared public IPv4 address.`

The `100.64.0.0/10` range is reserved for shared address space used in carrier-grade NAT.

### Why does CGNAT matter?

If you want to host a Node.js application on your laptop and make it accessible from the Internet, configuring port forwarding on your home router alone may not be sufficient when your ISP uses CGNAT because your router sits behind another NAT device controlled by the ISP.

Possible solutions include:

- Requesting a dedicated public IPv4 address from your ISP.
- Using IPv6 if your ISP and clients support it.
- Using a VPN or tunnelling service.
- Deploying the application on a cloud server.

> **Important distinction:** An external IP-checking website shows the address it observes. Under CGNAT, this can be the ISP's shared public address, not an address assigned directly to your router.

---

## 6. Practical Experiment: Compare Your Private and Public IP Addresses

### Step 1 — Find your private IP address

Open PowerShell and run:

````bash
ipconfig
````

Look for your active Wi-Fi or Ethernet adapter (for example, `IPv4 Address: 192.168.1.10`, `Subnet Mask: 255.255.255.0`, `Default Gateway: 192.168.1.1`).

### Step 2 — Find your externally observed public IP

Run:

````bash
curl.exe -4 [https://api.ipify.org](https://api.ipify.org)
````

### Step 3 — Compare both addresses

| Address Type | Example |
| :--- | :--- |
| **Laptop private IP** | `192.168.1.10` |
| **Router WAN IP** | `49.36.100.10` |
| **Externally observed IP** | `49.36.100.10` |

If the router WAN IP matches the externally observed IP, your router appears to have that public IPv4 address directly. If they differ, there may be another NAT layer—such as CGNAT—or another network configuration causing the mismatch.

> **Note about mobile hotspots:** When your laptop connects through a mobile hotspot, the mobile carrier may use CGNAT, so `curl.exe` can show the carrier's shared public IP rather than an address assigned directly to your laptop or phone.

---

## 7. Important Security Considerations

Getting a public IP address does not mean you should expose your computer or application directly to the Internet. Before hosting a service:

- Keep your operating system and applications updated.
- Configure firewall rules carefully.
- Expose only the ports your application needs.
- Use HTTPS for production applications.
- Avoid exposing databases directly to the Internet.
- Use authentication and authorization.
- Never disable your firewall just to make a server accessible.

For production Node.js applications, a common architecture is:

````text
Internet
   │
   ▼
Public IP
   │
   ▼
Reverse Proxy (Nginx)
   │
   ▼
Node.js / Express API
   │
   ▼
Private Database
````

The public-facing component accepts Internet traffic, while the application and database can remain on private network addresses.

---

## 8. Knowledge Check (Lesson 16 Quiz — 6/6)

1. **Who normally assigns a public IP address to a home Internet connection?**
   - **Answer:** **Your ISP** — The ISP allocates or provides the public IP connectivity for your Internet connection.
2. **What is a dynamic public IP address?**
   - **Answer:** **An address that may change over time** — A dynamic public IP may change when the ISP reassigns the address.
3. **Which command can show your externally observed IPv4 address on Windows?**
   - **Answer:** `curl.exe -4 https://api.ipify.org` — Makes an HTTPS request to an external IP-checking service.
4. **What does CGNAT allow an ISP to do?**
   - **Answer:** **Allow multiple customers to share public IPv4 addresses** — CGNAT lets an ISP share a smaller pool of public IPv4 addresses among customers.
5. **If your router WAN IP differs from the IP shown by an external IP-checking service, what might that indicate?**
   - **Answer:** **There may be another NAT layer upstream** — An upstream NAT device, including CGNAT, may be translating your traffic.
6. **Does having a public IP automatically make a Node.js server accessible from the Internet?**
   - **Answer:** **No; firewall, routing, NAT and server configuration also matter** — A public IP alone does not guarantee inbound connectivity.

---

## 9. Key Takeaways

1. A public IP address is generally provided by an ISP or cloud provider.
2. A dynamic public IP may change, whereas a static public IP normally remains fixed.
3. Websites and external services can reveal the IP address from which your request reaches them.
4. `curl.exe -4 https://api.ipify.org` can help identify your externally observed IPv4 address.
5. Router WAN IP and externally observed IP may differ because of CGNAT or another upstream NAT layer.
6. A public IP does not automatically make a server accessible or secure.
7. Cloud servers commonly use public IP addresses for Internet-facing services.