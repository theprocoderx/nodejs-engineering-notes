# Lesson 29 — What Is a Firewall?

## Learning Objectives

By the end of this lesson, you should understand:

- What a firewall is and why it is used.
- How firewalls filter incoming and outgoing network traffic.
- The difference between inbound and outbound traffic.
- How firewall rules use IP addresses, ports, protocols, applications, and network profiles.
- The difference between Public, Private, and Domain network profiles in Windows.
- How to inspect and manage Windows Defender Firewall using PowerShell.
- How to allow or block access to a Node.js server using firewall rules.
- How to observe blocked and allowed network traffic using Wireshark.
- How IP-based outbound blocking works and why blocking a website using IP addresses has limitations.
- How DNS resolution, browser caching, IPv4, IPv6, TCP, and UDP affect firewall experiments.

---

## 1. What Is a Firewall?

A **firewall** is a network security system that monitors and controls incoming and outgoing network traffic according to a defined set of security rules.

Its primary purpose is to prevent unauthorized network communication while allowing legitimate traffic.

A firewall acts as a security boundary between networks or devices.

For example:

- It can prevent an unknown device from accessing a service running on your computer.
- It can block your computer from connecting to a particular remote IP address.
- It can allow a browser to access the Internet while preventing unauthorized inbound connections.
- It can restrict access to a Node.js server based on the source IP address.

### How Does a Firewall Work?

A firewall evaluates network traffic against its configured rules.

Depending on the rule configuration, it can:

- Allow traffic.
- Block traffic.
- Restrict traffic based on its source or destination IP address.
- Restrict traffic based on TCP or UDP ports.
- Restrict traffic based on the application or executable.
- Apply different rules depending on the active network profile.

A firewall does not necessarily inspect the content of every application request. The inspection capabilities depend on the firewall technology and configuration.

### Basic Network Communication

Consider this scenario:

- Your laptop runs a Node.js server.
- A mobile phone tries to access that server.
- Windows Firewall controls whether the incoming connection is allowed.

The firewall can permit or block the connection based on its rules.

---

## 2. Inbound and Outbound Traffic

Firewall rules commonly classify network traffic by direction.

### 2.1 Inbound Traffic

**Inbound traffic** is network traffic entering your computer or network interface from another device or network.

Example:

A mobile phone accesses a Node.js server running on your laptop.

```text
Mobile Phone
192.168.31.38
       |
       | HTTP Request
       | TCP Port 4000
       v
Windows Laptop
192.168.31.64
       |
       v
Windows Firewall
       |
       v
Node.js Server
```

In this example:

- The mobile phone is the source.
- The laptop is the destination.
- The request enters the laptop.
- Windows Firewall evaluates the inbound connection.

An inbound firewall rule can allow or block this communication.

### 2.2 Outbound Traffic

**Outbound traffic** is network traffic leaving your computer and going to another device or network.

Example:

Your laptop accesses a website.

```text
Windows Laptop
       |
       | HTTPS Request
       v
Windows Firewall
       |
       v
Internet
       |
       v
Remote Website
```

In this example:

- Your laptop initiates the connection.
- The website is the remote destination.
- Traffic leaves your laptop.
- Windows Firewall evaluates the outbound connection.

An outbound firewall rule can allow or block this communication.

### 2.3 Inbound vs Outbound

| Feature             | Inbound Traffic                     | Outbound Traffic          |
| ------------------- | ----------------------------------- | ------------------------- |
| Direction           | Entering your computer              | Leaving your computer     |
| Typical source      | Remote device or network            | Your computer             |
| Typical destination | Your computer                       | Remote device or server   |
| Example             | Mobile accesses your Node.js server | Laptop accesses a website |
| Firewall rule       | Inbound rule                        | Outbound rule             |

**Important:** Inbound and outbound are relative to the computer on which the firewall rule is applied.

---

## 3. What Information Can a Firewall Rule Use?

A firewall rule can control traffic using different network properties.

| Property          | Purpose                            | Example             |
| ----------------- | ---------------------------------- | ------------------- |
| Direction         | Determines traffic direction       | Inbound or Outbound |
| Action            | Determines what happens            | Allow or Block      |
| Protocol          | Identifies the transport protocol  | TCP or UDP          |
| Local IP address  | Identifies the local endpoint      | 192.168.31.64       |
| Remote IP address | Identifies the remote endpoint     | 192.168.31.38       |
| Local port        | Identifies the local service port  | 4000                |
| Remote port       | Identifies the remote service port | 443                 |
| Application       | Identifies an executable           | node.exe            |
| Network profile   | Determines where a rule applies    | Public or Private   |

A firewall rule can combine multiple conditions.

For example, you can create a rule that:

- Applies to inbound traffic.
- Allows TCP.
- Applies to local port 4000.
- Accepts connections only from a specific remote IP address.
- Applies only to the Private network profile.

This provides more control than allowing all incoming traffic.

---

## 4. TCP and UDP Firewall Rules

TCP and UDP are different transport-layer protocols.

A firewall rule that allows one protocol does not automatically allow the other.

### TCP

TCP provides connection-oriented communication.

It uses a connection-establishment process called the three-way handshake:

1. SYN
2. SYN-ACK
3. ACK

Many common application protocols, including ordinary HTTP and HTTPS over TCP, use TCP.

For example:

```text
http://192.168.31.64:4000
```

A standard Node.js HTTP server accessed using this URL uses TCP.

### UDP

UDP is a connectionless transport protocol.

It does not establish a connection using the TCP three-way handshake.

UDP is used by applications and protocols such as DNS, and QUIC, which is used by HTTP/3.

### Why Does the Protocol Matter?

Suppose your Node.js HTTP server listens on TCP port 4000.

If you create a firewall rule allowing:

```text
Protocol: UDP
Port: 4000
```

It will not allow the TCP connection required by your HTTP server.

You need:

```text
Protocol: TCP
Local Port: 4000
Direction: Inbound
Action: Allow
```

This distinction was confirmed in the practical experiment documented later in this lesson.

---

## 5. Windows Defender Firewall

Windows includes a built-in firewall called **Microsoft Defender Firewall**.

It monitors network traffic and applies firewall rules according to the configured security policies.

You can manage it using:

- Windows Security.
- Windows Defender Firewall with Advanced Security.
- PowerShell.
- Windows networking and firewall management commands.

### 5.1 Check Firewall Status

Open PowerShell and run:

```powershell
Get-NetFirewallProfile
```

This command displays the firewall configuration for the available network profiles.

Important properties include:

| Property              | Meaning                             |
| --------------------- | ----------------------------------- |
| Name                  | Firewall profile name               |
| Enabled               | Whether the firewall is enabled     |
| DefaultInboundAction  | Default action for inbound traffic  |
| DefaultOutboundAction | Default action for outbound traffic |

Windows Defender Firewall commonly uses these defaults:

- Inbound traffic: Block by default.
- Outbound traffic: Allow by default.

However, organizational policies and custom configurations can change these defaults.

### 5.2 Enable or Disable a Firewall Profile

To enable all profiles:

```powershell
Set-NetFirewallProfile -Profile Domain,Private,Public -Enabled True
```

To disable all profiles:

```powershell
Set-NetFirewallProfile -Profile Domain,Private,Public -Enabled False
```

Disabling the firewall reduces protection. Do not use this as a permanent solution to connectivity problems.

---

## 6. Windows Network Profiles

Windows Defender Firewall uses three network profiles:

1. Public
2. Private
3. Domain

These profiles allow Windows to apply different firewall policies depending on the network environment.

### 6.1 Public Network Profile

A Public profile is intended for networks that are not trusted.

Examples:

- Public Wi-Fi.
- Airport Wi-Fi.
- Hotel Wi-Fi.
- Cafe Wi-Fi.
- Other unfamiliar networks.

Windows applies a more restrictive network security posture to Public networks.

For example, incoming connections and network discovery are generally more restricted.

### 6.2 Private Network Profile

A Private profile is intended for networks that you trust.

Examples:

- Your home network.
- A trusted personal network.
- A controlled development or testing network.

You may enable selected network discovery and file-sharing features on a trusted Private network.

However, selecting Private does not mean every device on the network is automatically trusted. You should still configure firewall rules carefully.

### 6.3 Domain Network Profile

A Domain profile is intended for computers connected to an organization-managed Active Directory domain network.

Windows can identify the domain environment using its domain network detection mechanisms.

For example:

- An organization-managed laptop joins its company's Active Directory domain.
- The laptop connects to the corporate network.
- Windows detects the authenticated domain environment.
- The Domain firewall profile can become active.

Simply connecting to office Wi-Fi does not automatically activate the Domain profile.

A computer does not need to be connected to a domain network merely because it is connected to an office router.

### 6.4 Compare Windows Network Profiles

| Feature              | Public               | Private                         | Domain                               |
| -------------------- | -------------------- | ------------------------------- | ------------------------------------ |
| Intended environment | Untrusted networks   | Trusted networks                | Organization-managed domain networks |
| Security posture     | More restrictive     | More permissive when configured | Organization-managed                 |
| Network discovery    | Generally restricted | Can be enabled                  | Controlled by domain policy          |
| Common example       | Airport Wi-Fi        | Home Wi-Fi                      | Corporate domain network             |

### 6.5 Check the Current Network Profile

Run:

```powershell
Get-NetConnectionProfile
```

Example properties:

```text
PS C:\Users\user> Get-NetConnectionProfile


Name                     : MAGAN_5G
InterfaceAlias           : WiFi 2
InterfaceIndex           : 12
NetworkCategory          : Private
DomainAuthenticationKind : None
IPv4Connectivity         : Internet
IPv6Connectivity         : NoTraffic



PS C:\Users\user>
```

The `NetworkCategory` property indicates the active network category.

### 6.6 Change the Network Profile

To change a network to Private:

```powershell
PS C:\Windows\system32> Set-NetConnectionProfile `
>>     -InterfaceAlias "WiFi 2" `
>>     -NetworkCategory Private
PS C:\Windows\system32>
```

To change it to Public:

```powershell
PS C:\Windows\system32> Set-NetConnectionProfile `
>>     -InterfaceAlias "WiFi 2" `
>>     -NetworkCategory Public
PS C:\Windows\system32>
```

Use the actual interface name displayed by `Get-NetConnectionProfile`.

Do not change a network to Private simply to make an application accessible. First determine whether the network is trusted and configure the required firewall rule.

---

## 7. Practical Environment — Understanding the Local Network

Before experimenting with firewall rules, it is useful to identify the devices and their IP addresses.

During this lesson, the following local network addresses were observed:

| Device         | IPv4 Address    | Role            |
| -------------- | --------------- | --------------- |
| Windows laptop | `192.168.31.64` | Node.js server  |
| Mobile phone   | `192.168.31.38` | Client          |
| Home router    | `192.168.31.1`  | Default gateway |

The subnet mask was:

```text
255.255.255.0
```

This corresponds to a `/24` network.

The laptop and mobile phone were connected to the same local network.

### Check Network Configuration

Run:

```powershell
ipconfig
```

For more detailed information:

```powershell
ipconfig /all
```

These commands help identify:

- IPv4 address.
- Subnet mask.
- Default gateway.
- Network adapter.
- DNS server.

### Why Is This Important?

When a mobile phone accesses a Node.js server using the laptop's private IP address, the communication takes place over the local network.

The laptop's firewall still controls whether the incoming connection is allowed.

A device being on the same Wi-Fi network does not automatically bypass Windows Firewall.

---

## 8. How to Control Access to a Node.js Server Using Windows Firewall

A Node.js server can accept network connections through a listening port.

For this experiment, the server uses TCP port 4000.

### 8.1 Create a Basic Node.js HTTP Server

Create a file named `server.js`:

```javascript
const http = require("node:http");

const server = http.createServer((req, res) => {
  console.log(`Request received: ${req.method} ${req.url}`);

  res.writeHead(200, {
    "Content-Type": "text/plain",
  });

  res.end("Hello from the Node.js server!");
});

server.listen(4000, "0.0.0.0", () => {
  console.log("Server running on port 4000");
});
```

Run the server:

```powershell
node server.js
```

The server listens on all local IPv4 interfaces.

### 8.2 Understand the Server Binding Address

The address passed to `server.listen()` affects which network interfaces accept connections.

**Loopback address:**

```javascript
server.listen(4000, "127.0.0.1");
```

This makes the server accessible through the laptop's loopback interface only.

For example:

```text
http://127.0.0.1:4000
```

Other devices on the LAN cannot normally access this server through the laptop's LAN IP.

**All IPv4 interfaces:**

```javascript
server.listen(4000, "0.0.0.0");
```

This allows the server to listen on all local IPv4 interfaces.

A mobile device on the same LAN can attempt to access:

```text
http://192.168.31.64:4000
```

However, listening on `0.0.0.0` does not automatically make the server accessible.

The firewall, routing, network configuration, and other security controls still apply.

**Important:** `0.0.0.0` as a listening address is not the same as the default route `0.0.0.0/0`.

---

## 9. Verify Whether Node.js Is Listening on Port 4000

Before troubleshooting Windows Firewall, verify that the Node.js server is running and listening on the expected TCP port.

A firewall rule cannot make a server accessible if the application is not listening.

### 9.1 Check the Listening Port Using PowerShell

Run:

```powershell
Get-NetTCPConnection -LocalPort 4000 -State Listen
```

**Actual observed output:**

```text
PS C:\Windows\system32> Get-NetTCPConnection -LocalPort 4000 -State Listen

LocalAddress  LocalPort  RemoteAddress    RemotePort  State   AppliedSetting
------------  ---------  -------------    ----------  -----   --------------
0.0.0.0        4000       0.0.0.0           0         Listen


PS C:\Windows\system32>
```

**Understanding the output:**

- `LocalAddress`: `0.0.0.0` means the server is listening on all available local IPv4 interfaces.
- `LocalPort`: `4000` is the port on which the server is listening.
- `State`: `Listen` indicates that the TCP socket is waiting for incoming connections.

This confirms that a TCP service is listening on port 4000.

### 9.2 Verify the Listening Port Using netstat

You can also use `netstat` to inspect listening ports and their associated process IDs.

Run:

```powershell
netstat -ano | findstr :4000
```

**Actual observed output:**

```text
PS C:\Windows\system32> netstat -ano | findstr :4000
  TCP    0.0.0.0:4000           0.0.0.0:0              LISTENING       9068
PS C:\Windows\system32>
```

**Understanding the output:**

- `TCP`: Transport protocol.
- `0.0.0.0:4000`: Listening on all local IPv4 interfaces on port 4000.
- `LISTENING`: The socket is waiting for connections.
- `9068`: Process ID (PID) associated with the listening socket.

To identify the process:

```powershell
Get-Process -Id 9068
```

**Note:** This process-identification command is an additional verification step. Its output was not recorded in this experiment.

### 9.3 Test Local Connectivity Through the Loopback Address

Run:

```powershell
Test-NetConnection 127.0.0.1 -Port 4000
```

**Actual observed output:**

```text
PS C:\Windows\system32> Test-NetConnection 127.0.0.1 -Port 4000

ComputerName     : 127.0.0.1
RemoteAddress    : 127.0.0.1
RemotePort       : 4000
InterfaceAlias   : Loopback Pseudo-Interface 1
SourceAddress    : 127.0.0.1
TcpTestSucceeded : True

PS C:\Windows\system32>
```

`TcpTestSucceeded : True` indicates that the TCP connection test to the local loopback address succeeded.

### 9.4 Test Connectivity Through the Laptop's LAN IPv4 Address

Now test the server using the laptop's LAN IPv4 address:

```powershell
Test-NetConnection 192.168.31.64 -Port 4000
```

**Actual observed output:**

```text
PS C:\Windows\system32> Test-NetConnection 192.168.31.64 -Port 4000

ComputerName     : 192.168.31.64
RemoteAddress    : 192.168.31.64
RemotePort       : 4000
InterfaceAlias   : WiFi 2
SourceAddress    : 192.168.31.64
TcpTestSucceeded : True
```

`TcpTestSucceeded : True` indicates that the TCP connection test through the laptop's LAN IPv4 address succeeded.

### 9.5 Understanding the Results

| Command                                       | What It Verifies                                      |
| --------------------------------------------- | ----------------------------------------------------- |
| `Get-NetTCPConnection`                        | Whether a TCP socket is listening.                    |
| `netstat -ano`                                | Listening address, port, and process ID.              |
| `Test-NetConnection 127.0.0.1 -Port 4000`     | Local loopback connectivity.                          |
| `Test-NetConnection 192.168.31.64 -Port 4000` | Connectivity through the laptop's LAN IPv4 interface. |

**Important observation:**

Both local connectivity tests succeeded, but they were executed from the same laptop.

A successful test using the laptop's own LAN IP does not prove that another device can connect.

Remote connectivity must be tested separately from the mobile device or another computer.

---

## 10. Create and Manage Inbound Firewall Rules

After confirming that the Node.js server is listening on TCP port 4000, configure Windows Defender Firewall to control incoming connections.

For this experiment, the following network details were used:

| Component       | Address / Value |
| --------------- | --------------- |
| Windows laptop  | `192.168.31.64` |
| Mobile device   | `192.168.31.38` |
| Node.js server  | TCP port `4000` |
| Network profile | Private         |

### 10.1 Create an Inbound Rule for TCP Port 4000

The first experiment created a broad inbound rule that allows matching TCP traffic to local port 4000 on the Private network profile.

Open PowerShell as Administrator and run:

```powershell
New-NetFirewallRule `
    -DisplayName "Allow Node.js TCP Port 4000" `
    -Direction Inbound `
    -Protocol TCP `
    -LocalPort 4000 `
    -Action Allow `
    -Profile Private
```

**Actual observed output:**

```text
PS C:\Windows\system32> New-NetFirewallRule `
>>     -DisplayName "Allow Node.js TCP Port 4000" `
>>     -Direction Inbound `
>>     -Protocol TCP `
>>     -LocalPort 4000 `
>>     -Action Allow `
>>     -Profile Private

Name                          : {999f3ab9-4819-4a9c-8be2-676d39a379c6}
DisplayName                   : Allow Node.js TCP Port 4000
Description                   :
DisplayGroup                  :
Group                         :
Enabled                       : True
Profile                       : Private
Platform                      : {}
Direction                     : Inbound
Action                        : Allow
EdgeTraversalPolicy           : Block
LooseSourceMapping            : False
LocalOnlyMapping              : False
Owner                         :
PrimaryStatus                 : OK
Status                        : The rule was parsed successfully from the store. (65536)
EnforcementStatus             : NotApplicable
PolicyStoreSource             : PersistentStore
PolicyStoreSourceType         : Local
RemoteDynamicKeywordAddresses :
PolicyAppId                   :


PS C:\Windows\system32>
```

**Understanding the rule:**

- `Direction : Inbound` — applies to incoming traffic.
- `Protocol : TCP` — matches TCP traffic.
- `LocalPort : 4000` — targets the local service port.
- `Action : Allow` — allows matching traffic.
- `Profile : Private` — applies when the Private firewall profile is active.
- `Enabled : True` — the rule is enabled.
- `PrimaryStatus : OK` — the rule was successfully parsed from the firewall policy store.

**Important:** `EnforcementStatus : NotApplicable` does not prove that an end-to-end connection was successfully tested or that this rule alone determined the connection outcome. Verify actual connectivity separately.

This rule does not restrict the remote device to a particular IP address. Other remote addresses may match its conditions.

### 10.2 Create an Inbound Rule for a Specific Mobile Device

Instead of allowing every remote device that matches the other rule conditions, you can restrict access to a specific client IP address.

For example, allow the mobile phone at `192.168.31.38`:

```powershell
New-NetFirewallRule `
    -DisplayName "Allow Node.js Port 4000 From Mobile" `
    -Direction Inbound `
    -Protocol TCP `
    -LocalPort 4000 `
    -RemoteAddress 192.168.31.38 `
    -Action Allow `
    -Profile Private
```

**Actual observed output:**

```text
PS C:\Windows\system32> New-NetFirewallRule `
>>     -DisplayName "Allow Node.js Port 4000 From Mobile" `
>>     -Direction Inbound `
>>     -Protocol TCP `
>>     -LocalPort 4000 `
>>     -RemoteAddress 192.168.31.38 `
>>     -Action Allow `
>>     -Profile Private

Name                          : {37e3aeb5-e36f-4c0b-8e48-55e54d447a01}
DisplayName                   : Allow Node.js Port 4000 From Mobile
Description                   :
DisplayGroup                  :
Group                         :
Enabled                       : True
Profile                       : Private
Platform                      : {}
Direction                     : Inbound
Action                        : Allow
EdgeTraversalPolicy           : Block
LooseSourceMapping            : False
LocalOnlyMapping              : False
Owner                         :
PrimaryStatus                 : OK
Status                        : The rule was parsed successfully from the store. (65536)
EnforcementStatus             : NotApplicable
PolicyStoreSource             : PersistentStore
PolicyStoreSourceType         : Local
RemoteDynamicKeywordAddresses :
PolicyAppId                   :


PS C:\Windows\system32>
```

**Understanding the rule:**

This rule allows matching inbound TCP connections when:

- The destination local port is `4000`.
- The remote source IPv4 address is `192.168.31.38`.
- The active firewall profile is Private.
- The traffic matches the remaining rule conditions.

This creates a narrower rule than the previous one because it restricts the remote source address.

**Why does restricting the remote IP matter?**

If another device has a different IP address, it will not match this rule's remote-address condition.

However, the mobile-specific rule does not automatically override or disable other applicable firewall rules.

For example, while the broad allow rule still exists, it can continue allowing matching traffic from other remote addresses.

To rely on the mobile-specific rule, remove the broad rule and inspect other applicable firewall rules and policies.

**DHCP consideration:** If the router assigns a different IP address to the mobile phone later, the existing remote-address restriction may no longer match that device.

### 10.3 Remove the Broad Inbound Rule

To remove the broad inbound rule, use its exact display name:

```powershell
Remove-NetFirewallRule `
    -DisplayName "Allow Node.js TCP Port 4000"
```

**Actual observed output:**

```text
PS C:\Windows\system32> Remove-NetFirewallRule `
>>     -DisplayName "Allow Node.js TCP Port 4000"
PS C:\Windows\system32>
```

The command returned to the PowerShell prompt without displaying an error.

The absence of output is normal for this removal operation.

**Important:** Removing this rule does not automatically remove the separate mobile-specific rule.

### 10.4 Verify That the Broad Rule Was Removed

Run:

```powershell
Get-NetFirewallRule `
    -DisplayName "Allow Node.js TCP Port 4000"
```

**Actual observed output:**

```text
PS C:\Windows\system32> Get-NetFirewallRule `
>>     -DisplayName "Allow Node.js TCP Port 4000"

Get-NetFirewallRule : No MSFT_NetFirewallRule objects found with property 'DisplayName' equal to 'Allow Node.js TCP
Port 4000'. Verify the value of the property and retry.
At line:1 char:1
+ Get-NetFirewallRule `
+ ~~~~~~~~~~~~~~~~~~~~~
    + CategoryInfo          : ObjectNotFound: (Allow Node.js TCP Port 4000:String) [Get-NetFirewallRule], CimJobExcept
   ion
    + FullyQualifiedErrorId : CmdletizationQuery_NotFound_DisplayName,Get-NetFirewallRule

PS C:\Windows\system32>
```

**Understanding the result:**

PowerShell could not find a firewall rule with the specified display name.

This is consistent with the earlier removal operation.

The error is not evidence of a firewall malfunction. It indicates that the requested rule object was not found.

### 10.5 Attempt to Inspect the Removed Rule's Port Filter

Run:

```powershell
Get-NetFirewallRule `
    -DisplayName "Allow Node.js TCP Port 4000" |
    Get-NetFirewallPortFilter
```

**Actual observed output:**

```text
PS C:\Windows\system32> Get-NetFirewallRule `
>>     -DisplayName "Allow Node.js TCP Port 4000" |
>>     Get-NetFirewallPortFilter

Get-NetFirewallRule : No MSFT_NetFirewallRule objects found with property 'DisplayName' equal to 'Allow Node.js TCP
Port 4000'. Verify the value of the property and retry.
At line:1 char:1
+ Get-NetFirewallRule `
+ ~~~~~~~~~~~~~~~~~~~~~
    + CategoryInfo          : ObjectNotFound: (Allow Node.js TCP Port 4000:String) [Get-NetFirewallRule], CimJobExcept
   ion
    + FullyQualifiedErrorId : CmdletizationQuery_NotFound_DisplayName,Get-NetFirewallRule

PS C:\Windows\system32>
```

**Understanding the result:**

The parent firewall rule could not be retrieved.

Consequently, no rule object was passed through the pipeline to `Get-NetFirewallPortFilter`.

This is expected because the broad firewall rule had already been removed.

### 10.6 Attempt to Inspect the Removed Rule's Address Filter

Run:

```powershell
Get-NetFirewallRule `
    -DisplayName "Allow Node.js TCP Port 4000" |
    Get-NetFirewallAddressFilter
```

**Actual observed output:**

```text
PS C:\Windows\system32> Get-NetFirewallRule `
>>     -DisplayName "Allow Node.js TCP Port 4000" |
>>     Get-NetFirewallAddressFilter

Get-NetFirewallRule : No MSFT_NetFirewallRule objects found with property 'DisplayName' equal to 'Allow Node.js TCP
Port 4000'. Verify the value of the property and retry.
At line:1 char:1
+ Get-NetFirewallRule `
+ ~~~~~~~~~~~~~~~~~~~~~
    + CategoryInfo          : ObjectNotFound: (Allow Node.js TCP Port 4000:String) [Get-NetFirewallRule], CimJobExcept
   ion
    + FullyQualifiedErrorId : CmdletizationQuery_NotFound_DisplayName,Get-NetFirewallRule

PS C:\Windows\system32>
```

**Understanding the result:**

The same issue occurs because the parent firewall rule no longer exists.

Without the parent rule object, PowerShell cannot retrieve its associated address-filter configuration.

### 10.7 Verify the Mobile-Specific Rule

The mobile-specific rule has a different display name. Removing the broad rule does not automatically remove it.

To inspect the mobile-specific rule, run:

```powershell
Get-NetFirewallRule `
    -DisplayName "Allow Node.js Port 4000 From Mobile"
```

To inspect its port filter:

```powershell
Get-NetFirewallRule `
    -DisplayName "Allow Node.js Port 4000 From Mobile" |
    Get-NetFirewallPortFilter
```

To inspect its address filter:

```powershell
Get-NetFirewallRule `
    -DisplayName "Allow Node.js Port 4000 From Mobile" |
    Get-NetFirewallAddressFilter
```

**Verification status:** These commands are additional verification steps. Their outputs were not recorded in the experiment, so no actual results are claimed here.

The address-filter inspection should show the remote-address restriction configured for the mobile device if the rule exists and the query succeeds.

### 10.8 Remove the Mobile-Specific Rule

When the experiment is complete, remove the mobile-specific rule separately:

```powershell
Remove-NetFirewallRule `
    -DisplayName "Allow Node.js Port 4000 From Mobile"
```

This command removes only the rule with the specified display name.

**Note:** The output of this removal command was not recorded in the experiment.

### Key Practical Observations

1. A Node.js server listening on a TCP port does not automatically become accessible to other devices.
2. Windows Firewall can control incoming connections using protocol, local port, remote IP address, and network profile.
3. A broad allow rule and a remote-IP-specific allow rule are independent firewall entries.
4. The broad rule can continue allowing matching traffic from other remote addresses while it remains applicable.
5. Removing the broad rule does not automatically remove the mobile-specific rule.
6. A rule lookup error after removal indicates that PowerShell could not find a rule with the specified display name.
7. Port and address filters belong to their parent firewall rule. If the parent rule cannot be retrieved, its filters cannot be inspected through that pipeline.
8. DHCP address changes can affect firewall rules that depend on a specific remote IP address.

### Security Considerations

- Follow the principle of least privilege.
- Allow only the required protocol and local port.
- Restrict remote addresses when practical.
- Apply rules only to the necessary network profiles.
- Avoid broad inbound access on Public networks.
- Remove temporary firewall rules after completing experiments.
- Verify actual connectivity rather than assuming that successful rule creation guarantees access.

---

## 11. Practical Experiment 1 — Observing Inbound Firewall Traffic Using Wireshark

### Objective

Understand how Windows Firewall controls incoming connections to a Node.js server and how Wireshark can help observe the network traffic.

### Practical Setup

The experiment used:

| Component       | Value               |
| --------------- | ------------------- |
| Server device   | Windows laptop      |
| Server IP       | `192.168.31.64`     |
| Server port     | TCP `4000`          |
| Client device   | Mobile phone        |
| Client IP       | `192.168.31.38`     |
| Application     | Node.js HTTP server |
| Packet analyzer | Wireshark           |

The laptop and mobile phone were connected to the same local network.

### Step 1 — Start the Node.js Server

Run:

```powershell
node server.js
```

The server listens on port 4000.

### Step 2 — Start Wireshark

Open Wireshark and select the active Wi-Fi network interface.

Use the following display filter:

```text
ip.addr == 192.168.31.38 && tcp.port == 4000
```

This filter displays matching IPv4 TCP packets involving the mobile phone and port 4000.

### Step 3 — Block Inbound Traffic

Create or configure a firewall rule that blocks the relevant inbound TCP traffic to local port 4000.

For example:

```powershell
New-NetFirewallRule `
    -DisplayName "Block Node.js TCP Port 4000" `
    -Direction Inbound `
    -Protocol TCP `
    -LocalPort 4000 `
    -Action Block `
    -Profile Any
```

The block rule is intended to prevent the client from establishing a TCP connection to the server.

### Step 4 — Access the Server From the Mobile Phone

On the mobile phone, open:

```text
http://192.168.31.64:4000
```

### Actual Observation

When inbound traffic was blocked:

- The mobile phone attempted to access the Node.js server.
- Wireshark displayed incoming traffic from `192.168.31.38`.
- The Node.js application did not receive and process the HTTP request.
- The mobile phone could not access the server successfully.

**Important distinction:** Seeing packets in Wireshark does not mean those packets reached the Node.js application.

Wireshark captures packets at a network capture point. Windows Firewall can still filter traffic before it is delivered to the application.

The exact capture behaviour depends on the packet-capture driver and the location of the capture point in the networking stack.

### Step 5 — Test With a UDP Allow Rule

A UDP allow rule was also tested for port 4000.

The mobile phone still could not access the HTTP server.

Why?

The Node.js HTTP server was using TCP, not UDP.

Allowing UDP port 4000 does not permit a TCP connection to TCP port 4000.

### Step 6 — Allow Inbound TCP Traffic

Create an inbound TCP allow rule:

```powershell
New-NetFirewallRule `
    -DisplayName "Allow Node.js TCP Port 4000" `
    -Direction Inbound `
    -Protocol TCP `
    -LocalPort 4000 `
    -Action Allow `
    -Profile Any
```

Then try accessing the server again:

```text
http://192.168.31.64:4000
```

### Actual Observation

After the TCP allow rule was configured:

- The mobile phone could access the Node.js server.
- The HTTP request reached the Node.js application.
- The server processed the request and returned a response.

### Understanding the Result

| Firewall Configuration | Mobile Access       |
| ---------------------- | ------------------- |
| Inbound TCP blocked    | Access unsuccessful |
| UDP port 4000 allowed  | Access unsuccessful |
| Inbound TCP allowed    | Access successful   |

This experiment demonstrates three important concepts:

1. Wireshark packet visibility is not proof of application-level delivery.
2. Firewall rules must match the transport protocol used by the application.
3. A listening server still depends on firewall policy to accept connections from other devices.

### Useful Wireshark Filters

Show traffic involving the mobile phone and TCP port 4000:

```text
ip.addr == 192.168.31.38 && tcp.port == 4000
```

Show UDP traffic involving the same client and port:

```text
ip.addr == 192.168.31.38 && udp.port == 4000
```

Show TCP SYN packets:

```text
tcp.flags.syn == 1
```

Show TCP connection resets:

```text
tcp.flags.reset == 1
```

These filters help investigate connection attempts and TCP behaviour.

**Note:** A blocked connection may be silently dropped or actively rejected, depending on the firewall behaviour and configuration. Do not assume that every blocked connection produces the same packet sequence.

---

## 12. Outbound Firewall Rules — Blocking Access to a Remote Website

An outbound firewall rule controls traffic leaving your computer.

For example, you can create an outbound rule that blocks connections to a particular remote IP address.

However, blocking a website using its IP address is not always equivalent to blocking its domain name.

To understand why, we first need to understand DNS.

---

## 13. DNS Resolution and Multiple IP Addresses

DNS stands for **Domain Name System**.

It translates human-readable domain names into IP addresses that network clients can use to communicate with remote systems.

For example:

```text
procodrr.com
```

A DNS lookup can return one or more IP addresses.

### Practical DNS Lookup

During this experiment, the following command was executed:

```powershell
nslookup procodrr.com
```

### Actual Output

```text
Server:  XiaoQiang
Address:  192.168.31.1

Non-authoritative answer:
Name:    procodrr.com
Addresses:  172.67.70.203
          104.26.9.83
          104.26.8.83
```

### Understanding the Output

| Output          | Meaning                                  |
| --------------- | ---------------------------------------- |
| `XiaoQiang`     | DNS server name reported by the lookup   |
| `192.168.31.1`  | DNS server address, which is your router |
| `procodrr.com`  | Requested domain name                    |
| `172.67.70.203` | Resolved IPv4 address                    |
| `104.26.9.83`   | Resolved IPv4 address                    |
| `104.26.8.83`   | Resolved IPv4 address                    |

The lookup returned three IPv4 addresses.

A domain name can resolve to multiple addresses for reasons such as load distribution, redundancy, and CDN infrastructure.

These addresses were associated with Cloudflare infrastructure in this experiment. They should not be treated as the website's origin-server addresses.

**Important:** DNS results can change. The addresses observed in this experiment are not permanent values.

### A Records and AAAA Records

DNS uses different record types for different IP address families.

| DNS Record | Purpose                          | Address Family |
| ---------- | -------------------------------- | -------------- |
| A          | Maps a domain to an IPv4 address | IPv4           |
| AAAA       | Maps a domain to an IPv6 address | IPv6           |

The `nslookup` output above displayed IPv4 addresses.

It does not prove that the domain has no IPv6 addresses.

To check for IPv6 records:

```powershell
nslookup -type=AAAA procodrr.com
```

Alternatively:

```powershell
Resolve-DnsName procodrr.com -Type AAAA
```

---

## 14. Practical Experiment 2 — Blocking a Website Using Its Resolved IP Addresses

### Objective

Understand how outbound firewall rules can block connections to remote IP addresses and why blocking only one resolved IP address may not block an entire website.

### Step 1 — Resolve the Website's IP Addresses

Run:

```powershell
nslookup procodrr.com
```

During the experiment, the following IPv4 addresses were returned:

```text
172.67.70.203
104.26.9.83
104.26.8.83
```

### Step 2 — Block Only One Resolved IP Address

Create an outbound block rule for one address:

```powershell
New-NetFirewallRule `
    -DisplayName "Block Procodrr IP 1" `
    -Direction Outbound `
    -Action Block `
    -RemoteAddress 172.67.70.203 `
    -Profile Any
```

### Actual Observation

The website continued to work in the browser.

### Why Did the Website Continue to Work?

The DNS lookup returned multiple IPv4 addresses.

Blocking only one address does not necessarily block the other available addresses.

The browser or network stack may establish a connection to another resolved address.

Other possible factors include:

- An existing connection.
- A cached DNS result.
- An alternative address returned by DNS.
- IPv6 connectivity.
- Browser caching or service-worker behaviour.

Therefore, a single blocked IP address does not guarantee that a domain becomes inaccessible.

### Step 3 — Block All Three Observed IPv4 Addresses

Create an outbound block rule for all three addresses:

```powershell
New-NetFirewallRule `
    -DisplayName "Block Procodrr Website IPs" `
    -Direction Outbound `
    -Action Block `
    -RemoteAddress "172.67.70.203","104.26.9.83","104.26.8.83" `
    -Profile Any
```

### Actual Observation

After blocking all three observed IPv4 addresses, the website stopped opening from the laptop during the experiment.

This demonstrated that blocking the remote addresses used by the website can prevent the browser from establishing a successful connection to those destinations.

However, it does not establish a permanent or domain-exclusive block.

### Why Is This Not a Reliable Domain-Blocking Method?

The addresses returned for `procodrr.com` were associated with Cloudflare infrastructure.

CDNs and reverse proxies can serve multiple domains through shared IP addresses.

This creates two important limitations:

**Limitation 1 — Shared IP addresses**

Blocking a shared CDN IP can affect other websites that use the same infrastructure.

You may unintentionally block access to unrelated domains.

**Limitation 2 — Changing IP addresses**

The domain may resolve to different addresses in the future.

A firewall rule containing only the previously observed addresses may no longer cover every address used by the domain.

Therefore, IP-based blocking is not always a reliable way to block one specific website.

---

## 15. Browser Cache and Firewall Testing

During the outbound blocking experiment, the website sometimes appeared to open even after firewall rules had been configured.

This is an important observation because a browser does not always need to download every resource again when a page is opened.

### 15.1 What Is Browser Cache?

A browser cache stores previously downloaded resources so they can be reused.

Examples include:

- HTML documents.
- CSS files.
- JavaScript files.
- Images.
- Fonts.
- Other static resources.

If a resource is already cached and its cached response is still usable, the browser may display it without making a new network request for that resource.

Therefore:

**A website appearing in the browser does not always prove that a fresh network connection to its server was successful.**

### 15.2 Browser Cache vs DNS Cache

These are two different things.

| Cache                      | Purpose                                                                      |
| -------------------------- | ---------------------------------------------------------------------------- |
| Browser HTTP cache         | Stores previously downloaded web resources                                   |
| Operating-system DNS cache | Stores recently resolved domain-to-IP mappings                               |
| Browser DNS cache          | May retain DNS results independently of the OS cache                         |
| Existing connection        | May allow communication to continue over a previously established connection |

Clearing one cache does not automatically clear all the others.

### 15.3 Clear Browser Cache

In Chrome:

1. Press `Ctrl + Shift + Delete`.
2. Select the relevant time range.
3. Select cached images and files.
4. Clear the data.

Alternatively, open Chrome DevTools:

1. Press `F12`.
2. Open the Network tab.
3. Enable **Disable cache**.
4. Keep DevTools open while testing.

The DevTools Disable cache option applies while DevTools remains open.

### 15.4 Flush the Windows DNS Cache

Run:

```powershell
ipconfig /flushdns
```

This clears the Windows DNS resolver cache.

It does not clear the browser's HTTP cache.

### 15.5 Inspect a Fresh HTTP Request Using curl

You can test the website without relying on the browser's normal HTTP cache.

Run:

```powershell
curl.exe -v https://procodrr.com/
```

The verbose output helps inspect:

- DNS resolution performed by curl.
- The remote address it connects to.
- Connection establishment.
- TLS negotiation.
- HTTP response information.

To force HTTP/1.1, which uses TCP:

```powershell
curl.exe -v --http1.1 https://procodrr.com/
```

This is useful when you want to avoid ambiguity about HTTP/3 and QUIC during a test.

Remember that curl may still use the operating system's DNS cache. It avoids the normal browser HTTP cache, not every possible cache.

### 15.6 A More Reliable Testing Procedure

For a cleaner experiment:

1. Inspect the domain's current A records.
2. Inspect its AAAA records.
3. Verify the outbound firewall rule.
4. Flush the Windows DNS cache.
5. Fully close and reopen the browser.
6. Clear relevant browser cache and site data.
7. Keep DevTools open with Disable cache enabled.
8. Make a fresh request.
9. Inspect the actual remote IP address used by the connection.
10. Repeat the test using `curl.exe -v --http1.1`.

This helps distinguish a genuine firewall block from caching or alternate network paths.

---

## 16. IPv4, IPv6, and Outbound Firewall Rules

One important limitation of the IP-blocking experiment is that the DNS lookup returned IPv4 addresses.

Modern systems can use both IPv4 and IPv6.

If you block only IPv4 destinations, an application may still be able to connect through IPv6 if:

- The domain has an AAAA record.
- IPv6 connectivity is available.
- The application selects an IPv6 destination.

Therefore, an IPv4-only block does not necessarily block all communication with a domain.

### Inspect IPv4 Addresses

```powershell
nslookup -type=A procodrr.com
```

### Inspect IPv6 Addresses

```powershell
nslookup -type=AAAA procodrr.com
```

### Inspect DNS Using PowerShell

```powershell
Resolve-DnsName procodrr.com
```

### Wireshark Filters for IPv6

To inspect IPv6 traffic over TCP port 443:

```text
ipv6 && tcp.port == 443
```

To inspect traffic using UDP port 443:

```text
udp.port == 443
```

This is useful because HTTP/3 uses QUIC over UDP, commonly on port 443.

A TCP-only inspection may not show all browser connections.

---

## 17. Understanding HTTP, HTTPS, and HTTP/3 During Firewall Testing

Web traffic does not always use the same transport protocol.

| Protocol            | Common Transport | Common Port |
| ------------------- | ---------------- | ----------- |
| HTTP/1.1            | TCP              | 80          |
| HTTPS over HTTP/1.1 | TCP              | 443         |
| HTTPS over HTTP/2   | TCP              | 443         |
| HTTP/3              | QUIC over UDP    | 443         |

This matters when inspecting or blocking website traffic.

For example:

- A TCP outbound rule can affect HTTPS connections using TCP.
- HTTP/3 uses QUIC over UDP.
- A UDP-based connection may not be represented by the TCP filters you are using.

To inspect DNS packets in Wireshark:

```text
dns
```

To inspect TCP traffic on HTTPS port 443:

```text
tcp.port == 443
```

To inspect UDP traffic on port 443:

```text
udp.port == 443
```

To inspect traffic involving one of the observed IPv4 addresses:

```text
ip.addr == 172.67.70.203 ||
ip.addr == 104.26.9.83 ||
ip.addr == 104.26.8.83
```

These filters help identify traffic, but packet visibility alone does not establish whether an application request succeeded.

---

## 18. Inspect and Remove the Outbound Firewall Rule

To inspect the address filter for the rule:

```powershell
Get-NetFirewallRule `
    -DisplayName "Block Procodrr Website IPs" |
    Get-NetFirewallAddressFilter
```

To remove the rule:

```powershell
Remove-NetFirewallRule `
    -DisplayName "Block Procodrr Website IPs"
```

If you created a separate rule for one IP address, remove that rule using its own display name:

```powershell
Remove-NetFirewallRule `
    -DisplayName "Block Procodrr IP 1"
```

You can inspect matching rules using:

```powershell
Get-NetFirewallRule |
    Where-Object DisplayName -Like "*Procodrr*"
```

This helps avoid leaving experimental block rules enabled unintentionally.

---

## 19. Important Firewall Behaviour and Best Practices

### 19.1 Explicit Block Rules

In Windows Defender Firewall, an explicit block rule takes precedence over a conflicting allow rule.

For example, creating an allow rule does not necessarily override an existing matching block rule.

When troubleshooting, inspect all relevant rules instead of assuming that the most recently created rule determines the result.

### 19.2 Least Privilege

Allow only the traffic required by your application.

For example, instead of allowing all inbound traffic, allow:

- Only the required direction.
- Only the required protocol.
- Only the required local port.
- Only the required remote addresses, where practical.
- Only the network profiles where the rule is needed.

### 19.3 Avoid Broad IP Blocking

Blocking an IP address can affect multiple services if that address is shared.

This is particularly relevant to CDNs and reverse proxies.

### 19.4 Do Not Confuse Listening With Accessibility

A Node.js application listening on a port does not mean other devices can access it.

The following are separate conditions:

1. The application is running.
2. The application is listening on the correct interface and port.
3. The operating system allows the traffic.
4. The network provides a valid route.
5. Other security controls do not block the connection.

### 19.5 Do Not Disable the Firewall to Fix Every Problem

Disabling the firewall may make a connection work, but it does not identify the underlying cause.

A better troubleshooting process is to inspect:

- Server binding address.
- Listening port.
- Firewall rules.
- Network profile.
- Remote and local IP addresses.
- Transport protocol.
- Routing and connectivity.

Then create a narrow rule for the required traffic.

---

## 20. Complete Practical Troubleshooting Checklist

When another device cannot access your Node.js server, follow this order.

### Application Checks

```powershell
Get-NetTCPConnection -LocalPort 4000 -State Listen
```

Confirm that the server is listening.

Check that it is bound to the correct interface, such as `0.0.0.0` rather than only `127.0.0.1`.

### Local Connectivity Checks

```powershell
Test-NetConnection 127.0.0.1 -Port 4000
```

```powershell
Test-NetConnection 192.168.31.64 -Port 4000
```

### Network Checks

```powershell
ipconfig
```

```powershell
Get-NetConnectionProfile
```

Confirm the laptop's IP address, the client's network, and the active network profile.

### Firewall Checks

```powershell
Get-NetFirewallProfile
```

```powershell
Get-NetFirewallRule -PolicyStore ActiveStore
```

Inspect the rules that match the direction, protocol, port, address, and active profile.

### Remote Client Check

From another Windows device, if available:

```powershell
Test-NetConnection 192.168.31.64 -Port 4000
```

From a mobile browser:

```text
http://192.168.31.64:4000
```

### Packet Inspection

Use Wireshark to determine whether connection attempts are visible and inspect the relevant TCP or UDP traffic.

Remember that seeing packets does not necessarily mean the server application received them.

---

## 21. Key Takeaways

| Concept                | What We Learned                                                              |
| ---------------------- | ---------------------------------------------------------------------------- |
| Firewall               | Monitors and controls network traffic according to security rules            |
| Inbound traffic        | Traffic entering the local computer                                          |
| Outbound traffic       | Traffic leaving the local computer                                           |
| TCP vs UDP             | Firewall rules must match the protocol used by the application               |
| Network profiles       | Windows uses Public, Private, and Domain profiles                            |
| Node.js binding        | `127.0.0.1` is loopback-only; `0.0.0.0` listens on all local IPv4 interfaces |
| Inbound firewall rules | Can allow or block access to a local service                                 |
| Wireshark              | Can display packets without proving application-level delivery               |
| DNS                    | One domain can resolve to multiple IP addresses                              |
| IP-based blocking      | Blocking one address may not block the entire domain                         |
| Shared CDN addresses   | Blocking one address may affect unrelated websites                           |
| Browser cache          | A page can sometimes appear without a fresh request for every resource       |
| IPv6                   | An IPv4-only block does not necessarily block IPv6 communication             |
| HTTP/3                 | Uses QUIC over UDP, commonly on port 443                                     |

### Practical Lessons From This Chapter

Two experiments were particularly important:

**Experiment 1 — Inbound Node.js traffic**

The mobile phone attempted to access the laptop's Node.js server. Wireshark displayed incoming traffic, but the application did not process the request while inbound TCP traffic was blocked. Allowing TCP port 4000 enabled access.

**Experiment 2 — Outbound website blocking**

The DNS lookup for `procodrr.com` returned three IPv4 addresses. Blocking only one address did not stop the website from working. Blocking all three observed addresses stopped it from opening during the experiment. Browser caching, alternate IP addresses, IPv6, and shared CDN infrastructure demonstrated why IP-based website blocking has limitations.

---

## 22. Knowledge Check

1. What is a firewall, and what problem does it solve?
2. What is the difference between inbound and outbound traffic?
3. Why does allowing UDP port 4000 not allow access to a TCP-based Node.js HTTP server?
4. What is the difference between Public, Private, and Domain network profiles?
5. Does connecting to an office Wi-Fi network automatically activate the Domain profile?
6. What is the difference between `127.0.0.1` and `0.0.0.0` when binding a Node.js server?
7. Does listening on `0.0.0.0` automatically make a server publicly accessible?
8. Why can Wireshark display packets even when the Node.js application does not receive the request?
9. Why might blocking only one IP address returned by DNS fail to block a website?
10. Why can blocking a shared CDN IP address affect unrelated websites?
11. What is the difference between browser HTTP cache and the Windows DNS cache?
12. Why might an IPv4-only firewall rule fail to block all connections to a domain?
13. What is the relationship between HTTP/3 and QUIC?
14. Why should firewall rules follow the principle of least privilege?

---

## Developer / Website Links

- **Developer:** ProCoderX
- **GitHub:** [github.com/theprocoderx](https://github.com/theprocoderx)
- **LinkedIn:** [linkedin.com/in/procoderx](https://www.linkedin.com/in/procoderx/)
- **Website:** [procoderx.com](https://procoderx.com)
- **Additional Learning Resource:** [procodrr.com](https://procodrr.com)

---

**End of Lesson 29 — What Is a Firewall?**
