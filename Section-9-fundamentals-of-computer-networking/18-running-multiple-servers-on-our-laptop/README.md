# Lesson 18 — Running Multiple Servers on Our Laptop

In the previous lesson, we learned how to make one server running on our laptop accessible through a public IP address and port forwarding.

Now we will extend that setup. Our objective is to run **multiple servers on the same laptop** and make all of them accessible to people on the Internet using **one public IP address**.

For example:

- **Server 1:** HTML website using Live Server on port `5500`
- **Server 2:** Node.js application on port `3000`
- **Server 3:** Another Node.js application on port `4000`

```text
Your Static Public IPv4 (YOUR_PUBLIC_IP — One public IP address)
       │
       ├──► Home Router (Multiple port-forwarding rules)
       │         ├── Port 5500 ──► Live Server (HTML website)
       │         ├── Port 3000 ──► Node.js Application 1
       │         └── Port 4000 ──► Node.js Application 2
       │
       ▼
Your Windows Laptop (e.g., 192.168.31.64 — One laptop running three servers)
```

---

## 1. How Can One Laptop Run Multiple Servers?

Different applications can listen on **different ports** of the same laptop IP address (for example, `192.168.31.64`):

| Application             |   IP address    |  Port  |
| :---------------------- | :-------------: | :----: |
| **VS Code Live Server** | `192.168.31.64` | `5500` |
| **Node.js Server 1**    | `192.168.31.64` | `3000` |
| **Node.js Server 2**    | `192.168.31.64` | `4000` |

The operating system uses the network endpoint information—for TCP servers, the local IP address, port, and transport protocol—to deliver incoming connections to the correct application:

- `192.168.31.64:3000`
- `192.168.31.64:4000`
- `192.168.31.64:5500`

These are three distinct endpoints.

### What if two servers use the same port?

If Server 1 is already listening on `192.168.31.64:3000` and you attempt to start Server 2 on the same IP address, port, and protocol combination, the second server normally fails with:

```text
Error: listen EADDRINUSE: address already in use
```

You must stop the first server or select another available port.

---

## 2. Run Multiple Node.js Servers on Your Laptop

Create two simple Node.js applications using this structure:

```text
multiple-servers/
├── server-3000/
│   └── server.js
└── server-4000/
    └── server.js
```

### Server 1 — Port `3000` (`server-3000/server.js`)

```javascript
import { createServer } from "node:http";

const server = createServer((req, res) => {
  res.writeHead(200, {
    "Content-Type": "text/plain",
  });

  res.end("Hello from Node.js Server 1!");
});

server.listen(3000, "0.0.0.0", () => {
  console.log("Server 1 running on port 3000");
});
```

Run it:

```bash
node server-3000/server.js
```

### Server 2 — Port `4000` (`server-4000/server.js`)

```javascript
import { createServer } from "node:http";

const server = createServer((req, res) => {
  res.writeHead(200, {
    "Content-Type": "text/plain",
  });

  res.end("Hello from Node.js Server 2!");
});

server.listen(4000, "0.0.0.0", () => {
  console.log("Server 2 running on port 4000");
});
```

Open another terminal and run:

```bash
node server-4000/server.js
```

Both servers run simultaneously. Test them locally via:

- `http://localhost:3000` and `http://localhost:4000`
- `http://192.168.31.64:3000` and `http://192.168.31.64:4000` _(using your laptop's private IP)_

---

## 3. How Can We Access Multiple Servers Through One Public IP?

Suppose your ISP provides a dedicated static public IPv4 address (illustrative example: `203.0.113.25`). Your router receives incoming Internet traffic through this public IP and uses multiple port-forwarding rules so the port number tells the router which internal application should receive the connection:

| External port |   Internal IP   | Internal port | Application      |
| :-----------: | :-------------: | :-----------: | :--------------- |
|    `5500`     | `192.168.31.64` |    `5500`     | Live Server      |
|    `3000`     | `192.168.31.64` |    `3000`     | Node.js Server 1 |
|    `4000`     | `192.168.31.64` |    `4000`     | Node.js Server 2 |

```text
                         203.0.113.25* (One Public IP)
                           ├── External :5500 ──► 192.168.31.64:5500 (HTML Website)
                           ├── External :3000 ──► 192.168.31.64:3000 (Node.js Server 1)
                           └── External :4000 ──► 192.168.31.64:4000 (Node.js Server 2)
```

`*Illustrative routing rules; public IP is documentation-only.`

---

## 4. What URLs Will People Use?

Your friend in Prayagraj can access the three applications using different URLs pointing to the same public IP address with different port numbers:

| Application          | URL                          | Illustrative URL           |
| :------------------- | :--------------------------- | :------------------------- |
| **HTML website**     | `http://YOUR_PUBLIC_IP:5500` | `http://203.0.113.25:5500` |
| **Node.js Server 1** | `http://YOUR_PUBLIC_IP:3000` | `http://203.0.113.25:3000` |
| **Node.js Server 2** | `http://YOUR_PUBLIC_IP:4000` | `http://203.0.113.25:4000` |

---

## 5. How Does the Router Know Which Server to Contact?

When your friend opens `http://YOUR_PUBLIC_IP:4000`:

1. Your friend's browser sends a request to your public IP on TCP port `4000`.
2. The router receives the incoming traffic.
3. The router checks its port-forwarding rules and matches external port `4000`.
4. It forwards the traffic to `192.168.31.64:4000` (using NAT to translate destination address and port).
5. Your second Node.js server receives the connection and sends its HTTP response.
6. The response travels back through the router to your friend's browser.

---

## 6. Can We Use the Same External Port for Multiple Servers?

Normally **no** with ordinary port forwarding to different internal servers. For example, forwarding `Public IP:5500 -> Laptop:5500` and `Public IP:5500 -> Laptop:3000` conflicts because the router cannot normally forward the same incoming TCP destination port to two different destinations simultaneously.

Instead, map different external ports:

- `Public IP:5500 -> Laptop:5500`
- `Public IP:8080 -> Laptop:3000`
- `Public IP:8081 -> Laptop:4000`

Alternatively, a **reverse proxy** such as **Nginx** can route requests to different applications based on domain names or URL paths—a more advanced architecture covered later.

---

## 7. Practical Exercise on Your Windows Laptop

Start both Node.js servers from Section 2, then run in PowerShell:

```powershell
Get-NetTCPConnection -State Listen |
  Where-Object {
    $_.LocalPort -in 3000, 4000
  } |
  Format-Table LocalAddress, LocalPort, State
```

Confirm listening entries for ports `3000` and `4000`, then test both endpoints:

```bash
curl.exe http://localhost:3000
curl.exe http://localhost:4000
```

Expected responses:

```text
Hello from Node.js Server 1!
Hello from Node.js Server 2!
```

---

## 8. Important: What About Our Static Public IP?

A static public IP is not strictly required to run multiple servers, though it keeps the public address predictable. The same multiple-port setup works with a dynamic public IP as long as the current IP is reachable and the ISP allows incoming connections.

Before running a live external test, verify your router's WAN address and whether your ISP uses **CGNAT**. Because exposing development servers directly to the Internet carries security risk, keep this as a temporary learning experiment with test files and remove the port-forwarding rules afterward.

---

## 9. Knowledge Check (Lesson 18 Quiz — 5/5)

1. **How can one laptop run three Node.js servers simultaneously?**
   — **By using different ports**
2. **Can three servers use the same laptop private IP address?**
   — **Yes, if they listen on different ports**
3. **You have one public IP and want to expose three applications. What do you normally configure?**
   — **Three different port-forwarding rules**
4. **What happens if two applications attempt to listen on the same TCP endpoint?**
   — **The second normally gets EADDRINUSE**
5. **Your router receives traffic on external port 8080. How does it know where to forward it?**
   — **It checks the configured port-forwarding rule**

---

## 10. Key Takeaways

1. One laptop can run multiple servers simultaneously.
2. Each server normally listens on a different port.
3. All servers can share the same laptop IP address.
4. One public IP can expose multiple applications through different external ports.
5. Router port-forwarding rules map external ports to internal IP-and-port combinations.
6. The same external port normally cannot be forwarded to multiple internal servers using ordinary port forwarding.
