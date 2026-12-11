# Lesson 13 — Dynamic vs Static IP Address

Your three knowledge-check questions are based on practical networking concepts: **DHCP**, automatic IP assignment, manual IP configuration, and **DHCP address pools**.

To understand them properly, we need to understand how a device gets its IP address, why that address can change, and how to configure a device with a predictable address without creating IP conflicts.

---

## 1. What is a Dynamic IP Address?

A **dynamic IP address** is an IP address automatically assigned to a device by a **DHCP server**.

**DHCP** stands for **Dynamic Host Configuration Protocol**. In a typical home network, your Wi-Fi router acts as the DHCP server.

| Device     | Role             | Example IP      |
| :--------- | :--------------- | :-------------- |
| **Router** | DHCP server      | `192.168.0.1`   |
| **Laptop** | DHCP-assigned IP | `192.168.0.100` |
| **Mobile** | DHCP-assigned IP | `192.168.0.101` |
| **Tablet** | DHCP-assigned IP | `192.168.0.102` |

When a new device connects to the Wi-Fi network, it requests network configuration from the DHCP server. The router can automatically provide:

- IP address
- Subnet mask
- Default gateway
- DNS server addresses
- Lease duration

You do not need to configure these values manually on every device.

> **Real-world example:** When you connect your mobile phone to your home Wi-Fi, your router might automatically assign it `192.168.0.101`. The next time it connects, it might receive the same address or a different one, depending on the DHCP server's lease and allocation behavior.

---

## 2. How Does DHCP Work?

DHCP follows a process commonly known as **DORA**:

1. **Discover**
2. **Offer**
3. **Request**
4. **Acknowledge**

```text
Client device (Needs an IP address)
      |
      | 1. DHCP Discover (broadcast to find DHCP server)
      v
DHCP Server
      |
      | 2. DHCP Offer (e.g. 192.168.0.100, mask, gateway, DNS)
      v
Client device
      |
      | 3. DHCP Request (requests the offered IP address)
      v
DHCP Server
      |
      | 4. DHCP Acknowledgement / ACK (confirms lease & config)
      v
Client receives configuration (192.168.0.100)
```

### Step-by-step breakdown

1. **Step 1: DHCP Discover** — The client does not initially know its IP address or the DHCP server's address, so it broadcasts a DHCP Discover message to search for available DHCP servers.
2. **Step 2: DHCP Offer** — The DHCP server receives the Discover message and offers an available IP address along with network parameters (such as offered IP `192.168.0.100`, subnet mask `255.255.255.0`, default gateway `192.168.0.1`, and DNS server `192.168.0.1`).
3. **Step 3: DHCP Request** — The client sends a DHCP Request message indicating that it wants to use the offered IP address.
4. **Step 4: DHCP Acknowledgement** — The DHCP server sends a DHCP ACK message confirming the assignment. The client can now configure its network interface and communicate over the network.

> **Important technical detail:** DHCP normally uses **UDP** with **Server: Port 67** and **Client: Port 68**. DORA is the standard initial allocation sequence; renewals and other DHCP operations can use different message sequences.

---

## 3. What Is a DHCP Lease?

A DHCP-assigned IP address is generally not permanently assigned to a device. Instead, the DHCP server grants the device permission to use that address for a specific period. This is called a **DHCP lease**.

```text
Device:       Laptop
Assigned IP:  192.168.0.100
Lease Time:   24 hours
```

The device can use that address during the lease period. Before the lease expires, the client normally attempts to renew it.

### What happens when the lease expires?

- If the DHCP server renews the lease, the device continues using the address.
- If renewal fails, the client may attempt to obtain another lease.
- If the address is no longer valid for the client, it must stop using it and obtain valid configuration.

> **Important:** A dynamic IP does not necessarily change every time you reconnect. A DHCP server may repeatedly assign the same address to the same device, particularly when it remembers the client's lease or identifier.

---

## 4. What Is a Static IP Address?

A **static IP address** is an IP address configured to remain consistent rather than being dynamically allocated from an ordinary DHCP pool.

It can be configured in two common ways.

### Method 1: Manual Static IP Configuration

You manually enter the IP configuration into the device's network settings:

```text
IP Address:       192.168.0.200
Subnet Mask:      255.255.255.0
Default Gateway:  192.168.0.1
DNS Server:       192.168.0.1
```

The device uses these settings instead of requesting its normal IPv4 configuration through DHCP. This is useful when a device needs a predictable IP address (such as local development servers, network printers, NAS devices, internal servers, and network infrastructure). However, manually configuring an address requires care: if another device already uses that address, an **IP address conflict** can occur.

### Method 2: DHCP Reservation

A **DHCP reservation** is configured on the router. The router associates a device's identifier—commonly its **MAC address**—with a particular IP address:

```text
Device:       Development Laptop
MAC Address:  AA-BB-CC-11-22-33
Reserved IP:  192.168.0.150
```

Whenever that device requests an IP address through DHCP, the router assigns the reserved address. This is often convenient because the device obtains its configuration automatically, the router manages the IP assignment, the device receives a predictable address, and you avoid manually entering IP configuration on the device.

### Manual Static IP vs DHCP Reservation

| Manual Static IP                                      | DHCP Reservation                      |
| :---------------------------------------------------- | :------------------------------------ |
| Configured on the device                              | Configured on the DHCP server         |
| Device does not need DHCP for that IPv4 configuration | Device still uses DHCP                |
| Device uses manually entered settings                 | Server supplies the reserved settings |
| Address must be managed carefully                     | Router manages the reservation        |

Both approaches can provide a consistent IP address, but they work differently.

---

## 5. What Is a DHCP Pool?

A **DHCP pool** is the range of IP addresses that a DHCP server is allowed to distribute automatically to clients.

Suppose your router has these settings:

```text
Router IP:       192.168.0.1
Subnet Mask:     255.255.255.0

DHCP Pool:
Start Address:   192.168.0.100
End Address:     192.168.0.199
```

### Example address allocation (`192.168.0.0/24`)

| IP / Range                      | Role / Allocation                                   |
| :------------------------------ | :-------------------------------------------------- |
| `192.168.0.1`                   | Router                                              |
| `192.168.0.2 – 192.168.0.99`    | Outside DHCP pool                                   |
| `192.168.0.100`                 | Pool start (100 possible DHCP addresses: `100–199`) |
| `192.168.0.199`                 | Pool end                                            |
| `192.168.0.200 – 192.168.0.254` | Outside DHCP pool                                   |
| `192.168.0.255`                 | Broadcast                                           |

This is an illustrative `/24` subnet. The pool only defines the automatic assignment range. The DHCP server will normally assign addresses such as `192.168.0.100` (Laptop), `192.168.0.101` (Mobile), `192.168.0.102` (Tablet), and `192.168.0.103` (Printer), managing its leases to avoid assigning the same address to multiple clients.

---

## 6. Why Was the Phone Given `192.168.0.200`?

With the router's DHCP pool set to `192.168.0.100 – 192.168.0.199`, a phone manually configured with `192.168.0.200` is allowed because the DHCP pool does not define every valid IP address in the network—it only defines which addresses the DHCP server can automatically distribute.

Since the network is `192.168.0.0/24` (subnet mask `255.255.255.0`), `192.168.0.200` belongs to the same subnet and is a valid host address, even though it is outside the DHCP pool.

### Why is choosing an address outside the DHCP pool useful?

If you manually configure a device with `192.168.0.150` (inside the DHCP pool), the DHCP server could assign that same address to another device, causing an IP conflict. Choosing an address outside the DHCP pool (such as `192.168.0.200`) reduces this risk—provided it is not already assigned or reserved for another device.

> **Best practice:** Either use a properly configured DHCP reservation or maintain a documented static-address range excluded from the DHCP pool.

---

## 7. What Happens When Two Devices Have the Same IP Address?

This is called an **IP address conflict**. If `Laptop A` and `Phone B` both use `192.168.0.200`, other devices cannot reliably determine which device should receive packets for that IP address.

### Possible symptoms

- Intermittent network connectivity.
- Connection failures.
- Devices becoming unreachable.
- Duplicate IP address warnings.
- Unpredictable communication.

### How to prevent conflicts

1. Avoid manually assigning addresses already in use.
2. Configure DHCP reservations where appropriate.
3. Exclude static-address ranges from the DHCP pool.
4. Keep a record of manually assigned IP addresses.

---

## 8. Dynamic vs Static IP Address — Comparison

| Feature               | Dynamic IP                        | Static IP                           |
| :-------------------- | :-------------------------------- | :---------------------------------- |
| **Assignment**        | Usually DHCP                      | Manual or DHCP reservation          |
| **Address stability** | May change                        | Designed to remain consistent       |
| **Configuration**     | Mostly automatic                  | Manual configuration or reservation |
| **Administration**    | Easier for large networks         | Requires address management         |
| **Common usage**      | Phones, laptops, ordinary clients | Servers, printers, infrastructure   |

For ordinary devices such as laptops, smartphones, and tablets, dynamic IP addressing is generally the best choice. For devices that need a predictable address, such as servers, printers, and NAS devices, a static configuration or DHCP reservation is more appropriate.

---

## 9. Practical: Inspect Your DHCP Configuration on Windows

Open PowerShell or Git Bash and run:

```bash
ipconfig /all
```

Look for your active Wi-Fi adapter (`Wireless LAN adapter Wi-Fi`):

```text
Wireless LAN adapter Wi-Fi:

   DHCP Enabled. . . . . . . . . . : Yes
   IPv4 Address. . . . . . . . . . : 192.168.0.105
   Subnet Mask . . . . . . . . . . : 255.255.255.0
   Default Gateway . . . . . . . . : 192.168.0.1
   DHCP Server . . . . . . . . . . : 192.168.0.1
   DNS Servers . . . . . . . . . . : 192.168.0.1
   Lease Obtained. . . . . . . . . : ...
   Lease Expires . . . . . . . . . : ...
```

| Field                 | Meaning                                                                  |
| :-------------------- | :----------------------------------------------------------------------- |
| **DHCP Enabled: Yes** | The adapter is configured to obtain its IPv4 configuration through DHCP. |
| **IPv4 Address**      | The address assigned to your computer.                                   |
| **Subnet Mask**       | Defines the network prefix.                                              |
| **Default Gateway**   | Router used to reach other networks.                                     |
| **DHCP Server**       | Server that provides DHCP configuration.                                 |
| **DNS Servers**       | Servers used to resolve domain names.                                    |
| **Lease Obtained**    | Time the current lease was obtained.                                     |
| **Lease Expires**     | Time the current lease is scheduled to expire.                           |

### Experiment 1: Release your DHCP address

```bash
ipconfig /release
```

Releases the DHCP configuration for applicable network adapters; your connection may temporarily lose IPv4 connectivity.

### Experiment 2: Request a new DHCP configuration

```bash
ipconfig /renew
```

Requests DHCP configuration again. You may receive the same IP address or a different one (releasing and renewing does not guarantee a different IP address).

### Experiment 3: Check the configuration again

```bash
ipconfig /all
```

Inspect the IPv4 address, DHCP server, and lease information.

---

## 10. Practical: Configure a Static IPv4 Address on Windows

Before experimenting with manual static IP configuration, check your actual network configuration. For example, if your network uses router `192.168.0.1`, subnet mask `255.255.255.0`, and DHCP pool `192.168.0.100 – 192.168.0.199`, an unused address outside the pool might be:

```text
IP Address:       192.168.0.200
Subnet Mask:      255.255.255.0
Default Gateway:  192.168.0.1
Preferred DNS:    1.1.1.1
Alternate DNS:    8.8.8.8
```

These are example values, not settings to copy blindly. Confirm your actual subnet, gateway, DHCP range, and available address first.

### Steps

1. Open **Control Panel**.
2. Navigate to **Network and Internet**.
3. Open **Network and Sharing Center**.
4. Select **Change adapter settings**.
5. Right-click your active Wi-Fi adapter.
6. Select **Properties**.
7. Select **Internet Protocol Version 4 (TCP/IPv4)**.
8. Click **Properties**.
9. Select **Use the following IP address**.
10. Enter the appropriate network configuration.
11. Save the settings.

To verify, run `ipconfig /all` and confirm `DHCP Enabled: No` for the manually configured IPv4 address.

> **Important:** Do not change the IP address of your active Wi-Fi adapter unless you have confirmed the correct network settings. An incorrect address, gateway, or subnet mask can disconnect your computer.

To restore automatic configuration, open the same IPv4 properties and select **Obtain an IP address automatically** and **Obtain DNS server address automatically**.

---

## 11. Why Does This Matter for Node.js Backend Development?

Imagine you build a Node.js API server on your laptop:

```javascript
import { createServer } from "node:http";

const server = createServer((req, res) => {
  res.writeHead(200, {
    "Content-Type": "text/plain",
  });

  res.end("Hello from Node.js server!");
});

server.listen(3000, "0.0.0.0", () => {
  console.log("Server running on port 3000");
});
```

If your laptop receives a dynamic IP address such as `192.168.0.105`, your mobile phone can access the server via `http://192.168.0.105:3000`. If the laptop disconnects and reconnects, DHCP might assign `192.168.0.110`, breaking the old URL until you update to the new IP address.

In production environments, servers commonly use stable network addressing, private IPs, DNS names, load balancers, and cloud networking rather than relying on an arbitrary DHCP address.

> **Remember:** A static IP does not automatically make a server accessible from the Internet. Routing, firewall rules, NAT, and other network configuration still matter.

---

## 12. Key Takeaways

- DHCP automatically provides IP addresses and other network configuration.
- DHCP commonly uses the DORA process: **Discover, Offer, Request, Acknowledge**.
- A dynamic IP is assigned through DHCP and may change.
- A static IP is configured manually or provided through a DHCP reservation.
- A DHCP lease defines how long a client can use an assigned address.
- A DHCP pool defines the range of addresses available for automatic assignment.
- A static IP can be outside the DHCP pool, provided it is valid and unused.
- Two devices using the same IP address can cause an IP conflict.
- DHCP reservations are a convenient way to give devices predictable IP addresses.
- Node.js servers and other network services can benefit from stable addressing.

---

## 13. Knowledge Check & Answers

### 1. What does DHCP do? (1 / 1 pt — Correct)

- **Your answer:** It automatically gives an IP address to each device that joins the network.
- **Explanation:** DHCP (Dynamic Host Configuration Protocol) is the service, usually inside your router, that automatically gives each device an IP address (along with subnet mask, gateway, DNS, and lease info) when it joins the network.

### 2. What is the difference between a dynamic and a static IP address? (1 / 1 pt — Correct)

- **Your answer:** A dynamic address is assigned automatically and can change. A static address is set by hand and stays the same.
- **Explanation:** A dynamic address is given automatically by DHCP and may be different next time you connect. A static address is set by hand (or reserved for the device via DHCP reservation) and stays the same, which is what a server needs so others can always find it.

### 3. The DHCP pool of a router is `192.168.0.100` to `192.168.0.199`. In the video, a phone was given the static address `192.168.0.200`. How is that allowed? (1 / 1 pt — Correct)

- **Your answer:** The pool limits only automatic addresses. A static address can be any free address in the network, and outside the pool is safest.
- **Explanation:** The pool only limits which addresses DHCP hands out automatically. A static address is set by hand, and any free address in the same network works. Choosing one outside the pool is actually better, because DHCP will never give that address to another device.
