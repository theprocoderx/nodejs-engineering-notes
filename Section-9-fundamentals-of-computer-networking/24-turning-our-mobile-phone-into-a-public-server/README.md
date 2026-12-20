# Lesson 24 — Turning Our Mobile Phone into a Public Server

In this lesson, we turn an Android smartphone into a web server using **Termux** and **Node.js**, comparing offline LAN communication against mobile-data IPv4 (CGNAT) and IPv6 reachability.

---

## 1. Objective

- Run a Node.js HTTP server on Android.
- Access a server over a local network without Internet access.
- Access a mobile server from another network.
- Understand private IPv4, public IPv4, and CGNAT.
- Understand how IPv6 can allow direct incoming connections.
- Compare IPv4 and IPv6 server accessibility.
- Understand why a public IP address does not automatically guarantee server accessibility.

---

## 2. Understanding the Two Experiments

- **Experiment 1 — Local network using your router (Working offline):** Router's Internet cable disconnected; two smartphones and one laptop on the same Wi-Fi; Node.js server on the laptop accessed by both phones at `http://192.168.31.64:4000`.
- **Experiment 2 — Mobile phone as a public server (IPv6 working):** Node.js server on Android via Termux over mobile data; another phone over its own mobile data reached it over **IPv6**, while **IPv4 failed**—consistent with mobile-network CGNAT blocking unsolicited inbound connections.

---

## 3. Experiment 1 — Running a Server on a Laptop Without Internet

```text
Wi-Fi Router (Internet disconnected; LAN & DHCP still operational)
 ├── Laptop (Server)  ──► 192.168.31.64:4000
 ├── Phone 1 (Client) ──► DHCP-assigned IPv4
 └── Phone 2 (Client) ──► DHCP-assigned IPv4
```

| Device      | Private IPv4 address |
| :---------- | :------------------- |
| **Router**  | `192.168.31.1`       |
| **Laptop**  | `192.168.31.64`      |
| **Phone 1** | Assigned by DHCP     |
| **Phone 2** | Assigned by DHCP     |

_(Only the laptop and router addresses were previously identified; the rest illustrate the setup.)_

### How communication happens

1. Phone 1 sees `192.168.31.64` is in its local subnet.
2. It uses ARP to discover the laptop's MAC address if needed.
3. It sends an IPv4 packet with a TCP connection request.
4. The router's local network forwards the traffic to the laptop.
5. Node.js receives the HTTP request on port `4000` and returns the response back to Phone 1 (same for Phone 2).

> **Important:** Local LAN communication does not require a public IP, ISP connection, DNS, or Internet access.

---

## 4. Experiment 2 — Installing Node.js on Android Using Termux

### Step 1: Install Node.js

```bash
pkg update && pkg upgrade
pkg install nodejs
node --version
npm --version
```

### Step 2: Create the project

```bash
mkdir mobile-server
cd mobile-server
touch app.js
nano app.js
```

### Step 3: HTTP server code

Fix single-quoted pseudo-JSON from the original draft (`JSON.stringify` ensures valid double-quoted JSON):

```javascript
import { createServer } from "node:http";

const server = createServer((req, res) => {
  res.writeHead(200, {
    "Content-Type": "application/json",
  });

  res.end(
    JSON.stringify({
      message: "Hello, world!",
    }),
  );
});

server.listen(4000, () => {
  console.log("Server running on port 4000");
  console.log(server.address());
});
```

Run with `node app.js`.

### Understanding `server.listen()`

- `server.listen(4000)` — Relies on Node.js/OS defaults.
- `server.listen(4000, "0.0.0.0")` — Explicit all local IPv4 interfaces.
- `server.listen({ port: 4000, host: "::", ipv6Only: true })` — Explicit all local IPv6 interfaces.
- `server.listen({ port: 4000, host: "::", ipv6Only: false })` — Dual-stack IPv6 socket where supported (behavior varies by OS/device).

---

## 5. Understanding Mobile IPv4 and CGNAT

Mobile operators commonly share public IPv4 addresses across subscribers using **Carrier-Grade NAT (CGNAT)**:

| Network                                  | Example address |
| :--------------------------------------- | :-------------- |
| **Phone A**                              | `10.120.10.25`  |
| **Phone B**                              | `10.120.10.26`  |
| **Mobile operator's shared public IPv4** | `103.70.81.229` |

_(Illustrative values, not confirmed current mobile network addresses.)_

- Outgoing IPv4 connections and responses to established flows generally work.
- Unsolicited inbound connections to `http://PUBLIC_IPV4:4000` typically fail because the device cannot configure port forwarding on the carrier's CGNAT equipment.
- An external IP lookup shows the _externally observed_ address—not necessarily an IPv4 address assigned directly to the phone.

---

## 6. Understanding Mobile IPv6

With a **Global Unicast IPv6** address (e.g., documentation prefix `2001:db8:1234:5678::10`), direct end-to-end reachability is possible without address-conservation NAT when:

1. Phone A is on mobile data with Node.js running and a usable IPv6 address.
2. Phone B is on another mobile network with working IPv6 connectivity.
3. Carrier/device/app firewalls and routes permit TCP port `4000`.

Connect using square brackets around the IPv6 literal:

```text
http://[PHONE_A_IPV6]:4000
```

> **Note:** Global Unicast IPv6 does not guarantee reachability—carrier/device firewalls, routing, binding, client IPv6 support, and app rules still apply.

---

## 7. Why IPv4 and IPv6 Behave Differently

| Feature                         | IPv4                        | IPv6                                               |
| :------------------------------ | :-------------------------- | :------------------------------------------------- |
| **Address size**                | 32 bits                     | 128 bits                                           |
| **Mobile network addressing**   | Often uses CGNAT            | May provide Global Unicast IPv6                    |
| **NAT requirement**             | Common in mobile networks   | Not generally required for address conservation    |
| **Direct incoming connections** | Often difficult under CGNAT | Possible when routing and firewall policies permit |
| **Client IPv6 support**         | Not required                | Required for direct IPv6 access                    |
| **Firewall**                    | Required                    | Required                                           |

---

## 8. Local Hotspot IPv6 Observation

Earlier hotspot behavior—Android server over local hotspot (IPv4 worked, IPv6 failed) vs. laptop server over the same hotspot (both worked)—reflects differences in hotspot IPv6 forwarding/routing, OS/socket stacks, and interface configuration rather than contradicting mobile-data IPv6.

| Address type       | Prefix      | Purpose                                                              |
| :----------------- | :---------- | :------------------------------------------------------------------- |
| **Global Unicast** | `2000::/3`  | Globally routable IPv6                                               |
| **Link-local**     | `fe80::/10` | Communication on the local link (not for normal Internet server use) |
| **Unique Local**   | `fc00::/7`  | Private/internal IPv6 communication                                  |
| **Loopback**       | `::1`       | Communication within the same device                                 |

---

## 9. Practical Commands for Inspecting the Android Server

In a second Termux session:

```bash
ip addr
ip -4 addr
ip -6 addr
ip -6 route
ss -lntp | grep 4000
```

Also inspect `console.log(server.address())`. A listening socket does not prove the network permits inbound traffic.

---

## 10. Real-World Relevance & Security Considerations

Production backend setups typically pair a public load balancer/IP, DNS, firewalls, and reverse proxies with private app/database tiers (or tunnels like Cloudflare Tunnel / ngrok when behind NAT). Phones are great for experiments, not production hosting.

- Never expose personal files or dev directories.
- Do not disable firewalls or expose unauthenticated/sensitive APIs.
- Validate inputs, use HTTPS in real deployments, and stop the server after testing.

---

## 11. Final Takeaways

1. Routers can keep a LAN running without Internet access.
2. Same-LAN devices can talk over private IPv4 offline.
3. Termux lets Android run Node.js HTTP servers.
4. Mobile CGNAT often blocks unsolicited inbound IPv4.
5. Externally observed IPv4 may be shared, not assigned to the phone.
6. Global Unicast IPv6 can allow direct inbound connections when permitted.
7. Clients need working IPv6 for direct IPv6 access.
8. IPv6 does not eliminate firewalls or security controls.
9. LAN reachability and public Internet reachability are distinct.
10. A running server is not automatically reachable from every network.

---

## 12. Knowledge Check (5/5)

1. **Why could both smartphones access the laptop's Node.js server after the router's Internet cable was disconnected?** — The router continued providing local network connectivity.
2. **Why can CGNAT prevent another phone from initiating an IPv4 connection to your mobile server?** — The mobile operator controls the upstream NAT mapping.
3. **What makes direct IPv6 server access possible in your successful experiment?** — A usable IPv6 route and permitted inbound connection existed.
4. **Can a phone with a Global Unicast IPv6 address always accept incoming connections?** — No, firewalls and network policies may block them.
5. **What is the difference between localhost and a phone's network IP address?** — Localhost refers to the device itself; a network IP can be used by other reachable devices.
