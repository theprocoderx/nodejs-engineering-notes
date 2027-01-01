# Networking Capabilities of Node.js

## 1. Overview

Node.js provides built-in networking capabilities through several core modules. These modules allow developers to create network servers and clients, establish communication between devices, transfer data, and inspect network-related information.

Node.js provides access to networking functionality through core modules such as:

| Module       | Purpose                                                   |
| ------------ | --------------------------------------------------------- |
| `node:os`    | Access operating system and network interface information |
| `node:dgram` | Create UDP servers and clients                            |
| `node:net`   | Create TCP servers and clients                            |
| `node:http`  | Create HTTP servers and clients                           |
| `node:https` | Handle HTTPS communication                                |
| `node:dns`   | Perform DNS lookups and resolve domain names              |

These are built-in Node.js modules and do not require third-party package installation.

## 2. Inspecting Network Interfaces Using the OS Module

Node.js provides the `os.networkInterfaces()` method through its built-in `node:os` module.

This method returns an object containing information about the network interfaces available on the local machine.

Each property represents a network interface, and its value is an array containing the network addresses assigned to that interface.

### Implementation

**File:** `app.js`

```javascript
// import dgram from "node:dgram"; // UDP
// import net from "node:net"; // TCP
// import http from "node:http";
// import https from "node:https";
// import dns from "node:dns";

import os from "node:os";

const networkInterface = os.networkInterfaces();

console.log(networkInterface);
```

### Execution

```bash
node app.js
```

## 3. Inspecting Results Using VS Code Debugger

Instead of examining only the console output, I used the VS Code debugger to inspect the returned `networkInterface` object.

The debugger displayed three network interfaces:

1. Loopback Pseudo-Interface 1
2. vEthernet (WSL)
3. WiFi 2

Each interface contained IPv4 and IPv6 address information.

### Observed Network Interfaces

#### 3.1 Loopback Pseudo-Interface 1

| Property     | Observed Value                            |
| ------------ | ----------------------------------------- |
| IPv6 Address | `::1`                                     |
| IPv4 Address | `127.0.0.1`                               |
| IPv6 Netmask | `ffff:ffff:ffff:ffff:ffff:ffff:ffff:ffff` |
| IPv4 Netmask | `255.0.0.0`                               |
| Family       | `IPv6`, `IPv4`                            |
| Internal     | `true`                                    |

**Observation:**

The loopback interface represents the local machine itself. It allows applications running on the same computer to communicate with each other without sending traffic through an external network interface.

Common loopback addresses:

- IPv4: `127.0.0.1`
- IPv6: `::1`

#### 3.2 vEthernet (WSL)

| Property     | Observed Value              |
| ------------ | --------------------------- |
| IPv6 Address | `fe80::2119:310f:329f:798b` |
| IPv4 Address | `172.22.48.1`               |
| IPv4 Netmask | `255.255.240.0`             |
| Family       | `IPv6`, `IPv4`              |
| Internal     | `false`                     |

**Observation:**

This is a virtual network interface associated with Windows Subsystem for Linux (WSL).

It provides network connectivity between the Windows host and the WSL virtual networking environment.

#### 3.3 WiFi 2

| Property     | Observed Value              |
| ------------ | --------------------------- |
| IPv6 Address | `fe80::1d04:69d5:8060:a3b5` |
| IPv4 Address | `192.168.31.64`             |
| IPv4 Netmask | `255.255.255.0`             |
| MAC Address  | `90:de:80:dc:0e:bf`         |
| Family       | `IPv6`, `IPv4`              |
| Internal     | `false`                     |

**Observation:**

This is the Wi-Fi network interface used by my Windows machine to connect to the local network.

The IPv4 address `192.168.31.64` is the local IP address assigned to this interface.

It belongs to the `192.168.31.0/24` network.

## 4. Understanding Network Interface Properties

The `os.networkInterfaces()` method returns an array of address objects for each network interface.

Important properties include:

| Property   | Description                                              |
| ---------- | -------------------------------------------------------- |
| `address`  | IP address assigned to the network interface.            |
| `netmask`  | Subnet mask associated with the IP address.              |
| `family`   | Address family, either `IPv4` or `IPv6`.                 |
| `mac`      | MAC address associated with the network interface.       |
| `internal` | Indicates whether the interface is internal.             |
| `cidr`     | IP address represented in CIDR notation, when available. |

### Understanding the `internal` Property

The `internal` property indicates whether a network address belongs to an internal interface.

- `true`: The address belongs to an internal interface, such as loopback.
- `false`: The address belongs to a non-loopback interface, such as a physical or virtual network interface.

**Important:** `internal: false` does not necessarily mean that an interface is physically connected to the internet. A virtual interface can also have this value.

## 5. Extracting IPv4 Addresses Programmatically

Instead of printing the entire network interface object, we can extract specific information using JavaScript.

### Implementation

```javascript
import os from "node:os";

const networkInterfaces = os.networkInterfaces();

for (const [interfaceName, addresses] of Object.entries(networkInterfaces)) {
  for (const address of addresses) {
    if (address.family === "IPv4") {
      console.log({
        interfaceName,
        address: address.address,
        netmask: address.netmask,
        mac: address.mac,
        internal: address.internal,
      });
    }
  }
}
```

### Explanation

1. `os.networkInterfaces()` retrieves all available network interface information.
2. `Object.entries()` converts the interface object into key-value pairs.
3. The outer loop iterates over each network interface.
4. The inner loop iterates over the addresses assigned to that interface.
5. `address.family === "IPv4"` filters IPv4 addresses.
6. `console.log()` displays the selected network information.

This approach is useful when an application needs to identify the local IPv4 addresses available on a machine.

## 6. Important Observations

From this experiment, I observed that:

1. Node.js can access network interface information through its built-in `node:os` module.
2. A single computer can have multiple network interfaces.
3. Network interfaces can contain both IPv4 and IPv6 addresses.
4. Windows exposes virtual network interfaces, such as the WSL virtual Ethernet adapter.
5. The loopback interface uses `127.0.0.1` for IPv4 and `::1` for IPv6.
6. My Wi-Fi interface uses `192.168.31.64` as its local IPv4 address.
7. The debugger makes it easier to inspect nested objects and understand the structure returned by Node.js APIs.

## 7. Important Limitations

The `os.networkInterfaces()` method provides information about network interfaces available on the local machine.

It does not directly provide:

- Public IP address.
- Router WAN IP address.
- Internet connection speed.
- DNS server configuration.
- A list of all devices connected to the local network.

These require additional operating-system information, network protocols, or external services.

## 8. Conclusion

This experiment demonstrates how Node.js can inspect local network interfaces using the built-in `node:os` module.

By examining the returned object in the VS Code debugger, I identified the loopback interface, WSL virtual Ethernet interface, and physical Wi-Fi interface, along with their IPv4 and IPv6 addresses.

Understanding network interfaces and IP addressing provides a foundation for building TCP servers, UDP servers, HTTP servers, and other network applications using Node.js core modules.

## References

- [Node.js OS Documentation – `os.networkInterfaces()`](https://nodejs.org/api/os.html#osnetworkinterfaces)
- [Node.js OS Module Documentation](https://nodejs.org/api/os.html)
