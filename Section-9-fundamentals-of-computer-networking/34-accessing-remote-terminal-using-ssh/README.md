# 34. Accessing Remote Terminals Using SSH

Learn how Secure Shell (SSH) works by establishing remote terminal connections between Windows, Ubuntu WSL2, and Android Termux.

This practical lab covers SSH client-server architecture, password authentication, host-key verification, Windows TCP port forwarding, bidirectional remote access, remote file operations, connection troubleshooting, and packet analysis using Wireshark.

## Learning Objectives

By completing this lesson, you will understand how to:

- Explain SSH and its client-server architecture.
- Configure and run an SSH server on Ubuntu WSL2.
- Connect to Ubuntu using its local SSH client.
- Access Ubuntu remotely from Windows PowerShell and Git Bash.
- Configure an SSH server on Android Termux.
- Connect Android Termux to Ubuntu through Windows TCP port forwarding.
- Establish a reverse SSH connection from Ubuntu to Android Termux.
- Create, inspect, and edit files on a remote machine.
- Understand SSH host-key verification and password authentication.
- Analyze SSH traffic using Wireshark.
- Understand how TCP port forwarding works and why SSH application data is encrypted.

---

# 1. What Is SSH?

**SSH (Secure Shell)** is a cryptographic network protocol used to securely access and manage remote computers over an unsecured network.

SSH provides an encrypted communication channel between an SSH client and an SSH server.

Common SSH use cases include:

- Remotely accessing Linux servers.
- Executing commands on remote machines.
- Managing cloud infrastructure.
- Transferring files securely using SCP and SFTP.
- Managing remote development environments.
- Authenticating with remote Git repositories.

## SSH Client-Server Architecture

SSH uses a client-server architecture.

| Component    | Responsibility                                                  |
| ------------ | --------------------------------------------------------------- |
| SSH Client   | Initiates a connection to the remote server.                    |
| SSH Server   | Listens for incoming SSH connections and authenticates clients. |
| SSH Protocol | Provides encrypted communication and secure session management. |
| TCP          | Provides reliable transport for SSH communication.              |

**Default SSH server port:** TCP 22.

An SSH server can also use a custom port, such as TCP 8022.

### Basic Communication Flow

```text
+----------------------+          +----------------------+
|     SSH Client       |          |      SSH Server      |
|                      |          |                      |
|  ssh user@host       |--------->|  Listen on TCP 22     |
|                      |          |                      |
|  Authentication      |<-------->|  Authentication      |
|                      |          |                      |
|  Encrypted Session   |<========>|  Encrypted Session   |
|                      |          |                      |
+----------------------+          +----------------------+
```

### SSH Connection Establishment

An SSH connection involves several stages:

1. TCP connection establishment.
2. SSH protocol version exchange.
3. SSH key exchange and server host-key verification.
4. Encryption and integrity protection negotiation.
5. User authentication.
6. Creation of an interactive shell or another requested SSH channel.

SSH uses TCP as its transport. The SSH protocol then establishes its own secure communication mechanisms over that connection.

---

# 2. Lab Environment

This experiment uses three environments:

| Environment        | Role                  | IP Address      | SSH Port            |
| ------------------ | --------------------- | --------------- | ------------------- |
| Windows PowerShell | SSH Client            | Windows LAN IP  | Dynamic client port |
| Git Bash           | SSH Client            | Windows LAN IP  | Dynamic client port |
| Ubuntu WSL2        | SSH Server and Client | `172.22.51.192` | `22`                |
| Android Termux     | SSH Server and Client | `192.168.31.38` | `8022`              |

**Windows LAN IP:** `192.168.31.64`

**Android Termux username:** `u0_a311`

**Ubuntu Linux username:** `user` for the original connection examples. The observed Ubuntu prompt later displayed `magan@procoderx`.

> Note: These IP addresses represent the observed lab environment. DHCP and WSL2 networking can assign different IP addresses after reconnecting or restarting the systems.

## Network Architecture

```text
                    WINDOWS COMPUTER
             +-----------------------------+
             |                             |
             |       Windows 10            |
             |                             |
             |  +-----------------------+  |
             |  | Windows PowerShell    |  |
             |  | SSH Client            |  |
             |  +-----------------------+  |
             |                             |
             |  +-----------------------+  |
             |  | Git Bash              |  |
             |  | SSH Client            |  |
             |  +-----------------------+  |
             |                             |
             |  +-----------------------+  |
             |  | Ubuntu WSL2           |  |
             |  |                       |  |
             |  | SSH Server: TCP 22    |  |
             |  | SSH Client            |  |
             |  | IP: 172.22.51.192     |  |
             |  +-----------------------+  |
             |                             |
             +-------------+---------------+
                           |
                        Home Wi-Fi
                           |
             +-------------+---------------+
             |                             |
             |       Android Mobile        |
             |                             |
             |  +-----------------------+  |
             |  | Termux                |  |
             |  |                       |  |
             |  | SSH Server: TCP 8022  |  |
             |  | SSH Client            |  |
             |  +-----------------------+  |
             |                             |
             +-----------------------------+
```

---

# Practical Experiments

## 3. Experiment 1: Configure the SSH Server on Ubuntu WSL2

The first step was to verify that the OpenSSH client and server were installed on Ubuntu.

### Step 1: Verify the SSH client

```bash
ssh -V
```

Observed output:

```text
OpenSSH_10.2p1 Ubuntu-2ubuntu3.8, OpenSSL 3.5.5
```

### Step 2: Update Ubuntu package indexes

```bash
sudo apt update
```

This refreshes the local package indexes. It does not automatically upgrade installed packages.

### Step 3: Check whether OpenSSH Server is installed

```bash
dpkg -l | grep openssh-server
```

Observed package:

```text
openssh-server
```

### Step 4: Check SSH server status

```bash
sudo service ssh status
```

Observed status:

```text
Active: active (running)
```

The server was listening on:

```text
0.0.0.0:22
[::]:22
```

This confirmed that the SSH server was listening on IPv4 and IPv6 wildcard addresses.

If the server is not running, start it using:

```bash
sudo service ssh start
```

### Important Concepts

- `openssh-client` provides the SSH client.
- `openssh-server` provides the SSH server.
- `sshd` is the SSH server daemon.
- TCP port `22` is the default SSH server port.
- `0.0.0.0` means the server listens on all available IPv4 interfaces.

---

## 4. Experiment 2: Ubuntu to Ubuntu Using SSH

Before connecting from another environment, I tested SSH locally.

Command:

```bash
ssh localhost
```

The terminal requested the Ubuntu account password.

After successful authentication, the remote shell opened.

Observed prompt:

```text
magan@procoderx:~$
```

### What happened?

Although the SSH client and SSH server were running on the same Ubuntu WSL2 instance, the connection still used SSH over the loopback interface.

```text
+-------------------------+
|       Ubuntu WSL2       |
|                         |
|  SSH Client             |
|       |                 |
|       | ssh localhost   |
|       v                 |
|  SSH Server             |
|       |                 |
|       v                 |
|  Remote Shell           |
|                         |
+-------------------------+
```

**Key takeaway:** SSH does not require two physically separate computers. A machine can act as both an SSH client and an SSH server.

---

## 5. Experiment 3: Windows PowerShell to Ubuntu WSL2

Next, I connected to the Ubuntu SSH server directly from Windows PowerShell.

Command executed in Windows PowerShell:

```powershell
ssh user@172.22.51.192
```

The SSH client requested the Ubuntu account password.

After successful authentication, the Ubuntu login banner appeared.

Observed prompt:

```text
magan@procoderx:~$
```

### Connection Details

| Property         | Value              |
| ---------------- | ------------------ |
| SSH Client       | Windows PowerShell |
| SSH Server       | Ubuntu WSL2        |
| Destination IP   | `172.22.51.192`    |
| Destination Port | `22`               |
| Protocol         | TCP                |
| Authentication   | Password-based     |

### What happened?

1. PowerShell initiated a TCP connection to the Ubuntu WSL2 IP.
2. Ubuntu's SSH server accepted the connection.
3. SSH negotiated its secure session.
4. Ubuntu authenticated the Linux account.
5. The remote Ubuntu shell became available in PowerShell.

**Important:** Commands executed after successful login run inside Ubuntu, not inside Windows PowerShell.

---

## 6. Experiment 4: Git Bash to Ubuntu WSL2

I also tested the same SSH connection from Git Bash.

Command:

```bash
ssh user@172.22.51.192
```

After entering the Ubuntu password, the connection was successful.

Before SSH:

```text
anant@procoderx:34-accessing-remote-terminal-using-ssh (main)$
```

After SSH:

```text
magan@procoderx:~$
```

### What does this demonstrate?

Git Bash and Windows PowerShell are different terminal environments, but both can use the Windows OpenSSH client to connect to the same Ubuntu SSH server.

```text
+-----------------------+
|      Windows          |
|                       |
|  PowerShell           |
|       |               |
|       |               |
|  Git Bash             |
|       |               |
+-------+---------------+
        |
        | SSH / TCP 22
        |
        v
+-----------------------+
|      Ubuntu WSL2      |
|                       |
|      SSH Server       |
|      TCP 22           |
+-----------------------+
```

**Key takeaway:** Multiple SSH clients can connect to the same SSH server simultaneously.

---

## 7. Experiment 5: Configure SSH Server on Android Termux

Next, I configured Android Termux to act as an SSH server.

### Step 1: Update packages and install OpenSSH

```bash
pkg update
pkg install openssh
```

Observed package status:

```text
openssh is already the newest version (10.3p1-1).
```

### Step 2: Set the Termux account password

```bash
passwd
```

During the first attempt, the password was left empty.

Observed output:

```text
New password:
Password cannot be empty.
```

I then executed `passwd` again, entered a password, and confirmed it.

Observed output:

```text
New password was successfully set.
```

**Observation:** Termux requires a non-empty password for this password-authentication experiment.

### Step 3: Verify the Termux username

```bash
whoami
```

Observed output:

```text
u0_a311
```

### Step 4: Start the SSH server

```bash
sshd
```

Termux OpenSSH normally listens on TCP port `8022` by default.

Verify that the daemon is running:

```bash
pgrep -a sshd
```

Observed output:

```text
32108 sshd /data/data/com.termux/files/usr/bin/sshd
```

This confirms that the SSH server daemon was running.

### Step 5: Inspect listening sockets

```bash
ss -tln
```

In this experiment, Termux returned:

```text
Cannot open netlink socket: Permission denied
```

This is an Android permission limitation encountered during the experiment. It does not prove that the SSH server was not listening.

The running `sshd` process and subsequent successful SSH connection provided stronger evidence that the service was available.

### Step 6: Find the Android LAN IP address

```bash
ifconfig
```

Observed output included:

```text
wlan0:
    inet 192.168.31.38
    netmask 255.255.255.0
    broadcast 192.168.31.255
```

The Android LAN IP was:

```text
192.168.31.38
```

The `ifconfig` command also displayed a permission warning:

```text
Warning: cannot open /proc/net/dev (Permission denied). Limited output.
```

Despite the warning, the output provided the Wi-Fi interface IPv4 address needed for the SSH experiment.

### Termux SSH Server Details

| Property   | Value           |
| ---------- | --------------- |
| SSH Server | Android Termux  |
| Username   | `u0_a311`       |
| IP Address | `192.168.31.38` |
| TCP Port   | `8022`          |
| SSH Daemon | `sshd`          |

---

## 8. Experiment 6: Android Termux to Ubuntu WSL2 Using Windows Port Forwarding

The Android phone could not directly use the WSL2 virtual IP from the LAN.

The WSL2 instance was using:

```text
172.22.51.192
```

The Windows laptop's LAN IP was:

```text
192.168.31.64
```

To make the Ubuntu SSH server accessible from the mobile device, I configured Windows TCP port forwarding.

### Step 1: Find the Windows LAN IP

Run this command in Windows PowerShell:

```powershell
ipconfig
```

Find the active Wi-Fi adapter's IPv4 address.

Observed address:

```text
192.168.31.64
```

### Step 2: Configure Windows Port Forwarding

Open PowerShell as Administrator.

Execute:

```powershell
netsh interface portproxy add v4tov4 listenaddress=0.0.0.0 listenport=2222 connectaddress=172.22.51.192 connectport=22
```

### Understanding the Command

| Parameter                      | Purpose                             |
| ------------------------------ | ----------------------------------- |
| `listenaddress=0.0.0.0`        | Listen on all local IPv4 interfaces |
| `listenport=2222`              | Windows TCP listening port          |
| `connectaddress=172.22.51.192` | Ubuntu WSL2 destination IP          |
| `connectport=22`               | Ubuntu SSH server port              |

The forwarding path became:

```text
Android Termux
192.168.31.38
       |
       | TCP 2222
       v
Windows Laptop
192.168.31.64
       |
       | Windows TCP Port Proxy
       |
       | New TCP connection to WSL2
       | TCP 22
       v
Ubuntu WSL2
172.22.51.192
```

### Step 3: Add a Windows Firewall Rule

```powershell
New-NetFirewallRule `
  -DisplayName "WSL SSH Port Forwarding 2222" `
  -Direction Inbound `
  -Protocol TCP `
  -LocalPort 2222 `
  -Action Allow `
  -Profile Private
```

This permits inbound TCP traffic to port `2222` under the Private firewall profile.

### Step 4: Verify Port Forwarding

```powershell
netsh interface portproxy show all
```

### Step 5: Connect from Termux

Run this command inside Android Termux:

```bash
ssh -p 2222 user@192.168.31.64
```

After entering the Ubuntu account password, the Ubuntu shell opened successfully.

Observed prompt:

```text
magan@procoderx:~$
```

### Important: How Windows Port Forwarding Works

Windows `portproxy` does not simply modify the destination port of one TCP connection.

It accepts an incoming TCP connection and establishes another TCP connection to the configured destination.

Therefore, there are two TCP connection legs:

1. Android Termux to Windows: `192.168.31.38` → `192.168.31.64:2222`.
2. Windows to Ubuntu: Windows → `172.22.51.192:22`.

This distinction matters when analyzing the traffic in Wireshark.

### Verify the Windows Listener

```powershell
Get-NetTCPConnection -LocalPort 2222 -State Listen
```

You can also inspect the forwarding configuration:

```powershell
netsh interface portproxy show all
```

**Key takeaway:** Windows acts as an intermediary between the Android device and the SSH server running inside WSL2.

---

## 9. Experiment 7: Ubuntu WSL2 to Android Termux

After successfully connecting from Android to Ubuntu, I tested the reverse direction.

This time:

- Ubuntu acted as the SSH client.
- Android Termux acted as the SSH server.

Command executed inside Ubuntu:

```bash
ssh -p 8022 u0_a311@192.168.31.38
```

### Step 1: Verify the SSH Server Host Key

On the first connection, SSH displayed a host authenticity warning.

Observed output:

```text
The authenticity of host '[192.168.31.38]:8022' can't be established.
ED25519 key fingerprint is:
SHA256:OnJg1xPWfE29m8FvlxSZ4dLd6DR99S39chsukVPdzOQ

This key is not known by any other names.

Are you sure you want to continue connecting (yes/no/[fingerprint])?
```

After accepting the host key in the lab:

```text
yes
```

SSH displayed:

```text
Warning: Permanently added '[192.168.31.38]:8022' (ED25519) to the list of known hosts.
```

### What is happening here?

SSH uses host keys to identify servers.

The host key helps the SSH client verify that it is communicating with the expected SSH server rather than an impersonating server.

The client's `known_hosts` file stores previously trusted server host keys.

**Important distinction:**

- Host-key verification identifies the SSH server.
- Password or public-key authentication verifies the SSH user.

These are separate security mechanisms.

### Step 2: Authenticate the Termux User

SSH requested the Termux account password:

```text
u0_a311@192.168.31.38's password:
```

After successful authentication, the Termux welcome message appeared:

```text
Welcome to Termux

Docs:       https://doc.termux.com
Community:  https://community.termux.com

Working with packages:
 - Search:  pkg search <query>
 - Install: pkg install <package>
 - Upgrade: pkg upgrade

Report issues at https://bugs.termux.com
```

The shell changed to the Termux environment:

```text
~ $
```

### Connection Architecture

```text
+-------------------------+
|       Ubuntu WSL2       |
|                         |
|       SSH Client        |
|            |            |
+------------|------------+
             |
             | TCP 8022
             |
             v
+-------------------------+
|      Android Termux     |
|                         |
|       SSH Server        |
|                         |
|       Remote Shell      |
+-------------------------+
```

**Key takeaway:** Ubuntu and Android Termux can both operate as SSH clients and SSH servers.

---

## 10. Experiment 8: Create and Edit Files on a Remote Machine

After establishing the Ubuntu-to-Termux SSH connection, I attempted to access a directory named `Desktop`.

Command:

```bash
cd Desktop
```

Observed output:

```text
bash: cd: Desktop: No such file or directory
```

This showed that the directory did not exist in the Termux home directory.

I then created and accessed a directory named `Deaktop`:

```bash
mkdir Deaktop
cd Deaktop
```

**Observation:** `Deaktop` was the actual directory name used in the experiment. It was not the conventional spelling `Desktop`.

### Step 1: Create a JavaScript file

```bash
nano app.js
```

The file initially contained:

```javascript
Console.log("Hello, Termux How are you. I am from Laptop 192.168.31.64");

consol.log(" Hi darling, Ubuntu how are you. I am waiting for you.");
```

I inspected the file using:

```bash
cat app.js
```

Observed output:

```javascript
Console.log("Hello, Termux How are you. I am from Laptop 192.168.31.64");
consol.log(" Hi darling, Ubuntu how are you. I am waiting for you.");
```

### Step 2: Understand the JavaScript Errors

JavaScript is case-sensitive.

The correct method name is:

```javascript
console.log();
```

The following names are incorrect:

```javascript
Console.log();
consol.log();
```

A corrected version is:

```javascript
console.log("Hello, Termux! How are you? I am from Laptop 192.168.31.64.");

console.log("Hi Ubuntu! How are you? I am waiting for you.");
```

### Step 3: Create a Directory and File on Ubuntu Remotely

In a later experiment, I connected from Termux to Ubuntu using Windows port forwarding:

```bash
ssh -p 2222 user@192.168.31.64
```

After authentication, I entered the Ubuntu Desktop directory:

```bash
cd Desktop
```

I inspected the existing files:

```bash
ls
```

Observed output:

```text
app.js
ssh-server-installation.txt
ssh-server-installation.txt:Zone.Identifier
```

I inspected the JavaScript file:

```bash
cat app.js
```

Initially:

```javascript
console.log("Hello from mobile server");
```

I later updated the file. Its contents became:

```javascript
console.log("Hello from mobile server");
console.log("Hi meri jan i response you.");
```

I then created a directory named `react`:

```bash
mkdir react
cd react
```

Created a file:

```bash
touch index.js
```

Verified the file:

```bash
ls
```

Observed output:

```text
index.js
```

The directory structure became:

```text
Desktop/
├── app.js
├── ssh-server-installation.txt
├── ssh-server-installation.txt:Zone.Identifier
└── react/
    └── index.js
```

### What does this demonstrate?

The two directions of remote access allowed me to perform file operations on the remote machine.

| SSH Direction   | Remote Machine | Operations                                                                |
| --------------- | -------------- | ------------------------------------------------------------------------- |
| Ubuntu → Termux | Android        | Created and inspected `app.js` inside `Deaktop`                           |
| Termux → Ubuntu | Ubuntu WSL2    | Inspected and modified `app.js`, created `react/`, and created `index.js` |

**Important:** SSH does not copy the remote files to the local machine merely because a remote shell is opened. Commands such as `nano`, `cat`, `mkdir`, and `touch` execute in the remote environment.

To execute the corrected JavaScript file in Termux, install Node.js if necessary:

```bash
pkg install nodejs
```

Then execute:

```bash
node app.js
```

---

## 11. Experiment 9: Observe SSH Connection Interruption and Recovery

During the reverse SSH experiment, the terminal displayed the following error:

```text
Read from remote host 192.168.31.64:
Software caused connection abort

Connection to 192.168.31.64 closed.

client_loop: send disconnect: Broken pipe
```

The connection was interrupted while communicating with the remote host.

### What do these messages mean?

| Message                            | Meaning                                                                      |
| ---------------------------------- | ---------------------------------------------------------------------------- |
| `Software caused connection abort` | The local networking stack reported that the connection was aborted.         |
| `Connection ... closed`            | The SSH session was terminated.                                              |
| `Broken pipe`                      | SSH attempted to communicate through a connection that was no longer usable. |

These messages indicate a connection failure. They do not, by themselves, identify the exact root cause.

Possible causes include:

- A temporary Wi-Fi or network interruption.
- The remote SSH server stopping or restarting.
- WSL2 or Windows networking changes.
- The Windows port-forwarding connection being interrupted.
- A firewall or other networking component terminating the connection.

### Recovery Experiment

After the interruption, I initiated another SSH connection from Termux to Ubuntu:

```bash
ssh -p 2222 user@192.168.31.64
```

SSH requested the Ubuntu account password:

```text
user@192.168.31.64's password:
```

After successful authentication, the Ubuntu login banner appeared:

```text
Welcome to Ubuntu 26.04.1 LTS
```

The shell opened successfully:

```text
magan@procoderx:~$
```

### What does this demonstrate?

An interrupted SSH session does not necessarily mean the SSH service is permanently unavailable.

A new TCP connection and SSH authentication can establish a fresh remote session if the server and network path are available.

**Important:** An existing terminal session cannot generally be resumed automatically after its underlying TCP connection is lost. Reconnecting creates a new SSH session.

---

## 12. Experiment 10: Additional Termux Commands and Observations

During the experiment, I also explored some Termux commands.

### Inspect the Home Directory

```bash
ls
```

Observed output:

```text
app.js      tcp-client.js  udp-client.js
server.jsx  tcp-server.js  udp-server.js
```

This showed that the Termux home directory already contained files from earlier Node.js networking experiments.

### Create an Additional Directory

```bash
mkdir Deaktop
```

The directory was created successfully.

### Create Files

```bash
cd Deaktop
touch file.txt
touch app.js
```

### Inspect the Running SSH Server

```bash
pgrep -a sshd
```

Observed output:

```text
32108 sshd /data/data/com.termux/files/usr/bin/sshd
```

### Inspect the Network Interface

```bash
ifconfig
```

Observed Wi-Fi interface:

```text
wlan0:
    inet 192.168.31.38
    netmask 255.255.255.0
    broadcast 192.168.31.255
```

### Inspect the Routing Table

```bash
ip route
```

Observed output:

```text
Cannot bind netlink socket: Permission denied
```

This command was restricted by the Android environment. Therefore, the routing table was not successfully inspected in this experiment.

### A Small Command-Line Observation

I accidentally entered:

```bash
hsh
```

Termux returned:

```text
No command hsh found
```

It suggested similar commands such as `ssh`, `sh`, and `chsh`.

This was a command typo, not an SSH server error.

---

## 13. Experiment 11: Analyze SSH Traffic Using Wireshark

After establishing SSH connections, I used Wireshark to inspect network traffic.

The objective was to observe:

- TCP connection establishment.
- SSH protocol communication.
- Source and destination IP addresses.
- Source and destination ports.
- TCP flags.
- Packet sizes and timing.
- Encrypted SSH payloads.

### SSH Connection Details

| Connection          | Source                      | Destination     | Destination Port |
| ------------------- | --------------------------- | --------------- | ---------------: |
| PowerShell → Ubuntu | Windows                     | `172.22.51.192` |             `22` |
| Git Bash → Ubuntu   | Windows                     | `172.22.51.192` |             `22` |
| Termux → Ubuntu     | `192.168.31.38`             | `192.168.31.64` |           `2222` |
| Ubuntu → Termux     | Windows/WSL networking path | `192.168.31.38` |           `8022` |

### Wireshark Display Filters

**A. PowerShell and Git Bash to Ubuntu**

```wireshark
ip.addr == 172.22.51.192 && tcp.port == 22
```

**B. Android Termux to Windows Port Forwarding**

```wireshark
ip.addr == 192.168.31.38 &&
tcp.port == 2222
```

**C. Ubuntu to Android Termux**

```wireshark
ip.addr == 192.168.31.38 &&
tcp.port == 8022
```

**D. All SSH-related TCP ports**

```wireshark
tcp.port == 22 ||
tcp.port == 2222 ||
tcp.port == 8022
```

**E. Combined filter**

```wireshark
(
    ip.addr == 192.168.31.38 &&
    tcp.port == 2222
)
||
(
    ip.addr == 172.22.51.192 &&
    tcp.port == 22
)
||
(
    ip.addr == 192.168.31.38 &&
    tcp.port == 8022
)
```

### Important: Capture Interfaces

The capture interface matters.

| Traffic               | Recommended Capture Interface                                             |
| --------------------- | ------------------------------------------------------------------------- |
| Android → Windows     | Physical Wi-Fi adapter                                                    |
| Windows → Ubuntu WSL2 | `vEthernet (WSL)`                                                         |
| Ubuntu → Android      | WSL virtual or physical network interface, depending on packet visibility |

You may need separate captures on Wi-Fi and `vEthernet (WSL)` to observe both sides of Windows port forwarding.

### Understanding the TCP Connection

During a new SSH connection, TCP establishes a connection using the three-way handshake.

```text
       SSH CLIENT                    SSH SERVER
            |                             |
            | -------- SYN -------------> |
            |                             |
            | <------ SYN + ACK --------- |
            |                             |
            | -------- ACK -------------> |
            |                             |
            |       TCP CONNECTED         |
            |                             |
            | <==== SSH COMMUNICATION ===>|
            |                             |
```

| TCP Flag | Meaning                                               |
| -------- | ----------------------------------------------------- |
| SYN      | Initiates a TCP connection                            |
| SYN, ACK | Acknowledges the SYN and responds with SYN            |
| ACK      | Acknowledges received TCP data or control information |
| PSH, ACK | TCP segment carrying application data                 |
| FIN, ACK | Initiates an orderly connection shutdown              |
| RST      | Resets a connection                                   |

### Understanding SSH Encryption

Wireshark can display:

- TCP connection establishment.
- SSH protocol version exchange.
- SSH key-exchange traffic.
- Packet sizes and timing.
- Encrypted SSH application data.
- TCP acknowledgements and connection termination.

However, Wireshark cannot directly display the actual terminal commands or passwords as plaintext from an ordinary encrypted SSH capture.

This is an important distinction:

**Wireshark can inspect the network transport and SSH protocol exchange without revealing the contents of an encrypted SSH session.**

---

# 14. Troubleshooting and Practical Observations

## Issue 1: SSH Connection Refused

Possible causes:

- OpenSSH Server is not installed.
- SSH service is not running.
- Incorrect destination IP.
- Incorrect SSH port.
- Firewall blocks the connection.

Check the Ubuntu server:

```bash
sudo service ssh status
```

Start it if necessary:

```bash
sudo service ssh start
```

Check the listening TCP port:

```bash
sudo ss -tlnp
```

## Issue 2: `ipconfig: command not found`

`ipconfig` is a Windows command and is not available by default in Ubuntu.

Use:

```bash
ip addr
```

or:

```bash
hostname -I
```

For Windows, execute:

```powershell
ipconfig
```

## Issue 3: `-p expects an argument`

Different commands can use the same option for different purposes.

For example, `sudo` uses `-p` for its password prompt:

```bash
sudo -p "Enter password: " command
```

SSH uses `-p` to specify the destination port:

```bash
ssh -p 8022 user@host
```

Do not confuse the options belonging to different commands.

## Issue 4: Wireshark Shows No SSH Traffic

Possible causes:

- Wrong capture interface.
- Display filter does not match the actual connection.
- Capture started after the connection was established.
- WSL2 traffic is visible on a virtual adapter rather than the physical Wi-Fi adapter.
- The selected interface does not see the traffic path.

For mobile-to-Windows forwarding:

```wireshark
ip.addr == 192.168.31.38 && tcp.port == 2222
```

For Windows-to-Ubuntu forwarding:

```wireshark
ip.addr == 172.22.51.192 && tcp.port == 22
```

Start a fresh SSH connection while capturing to observe the complete TCP handshake.

## Issue 5: SSH Host Authenticity Warning

On the first connection, SSH may display:

```text
The authenticity of host '...' can't be established.
```

This is expected when the server's host key is not yet stored in the client's `known_hosts` file.

Verify the host key fingerprint through a trusted channel before accepting it.

### Important: Different SSH Clients Have Different `known_hosts` Files

For example:

- Ubuntu maintains its own SSH configuration and `known_hosts`.
- Windows OpenSSH maintains its own `known_hosts`.
- Git Bash may use a different home directory or SSH configuration.

Therefore, accepting a host key in Ubuntu does not automatically trust the same server in Windows or Git Bash.

The same principle applies to different operating-system accounts.

## Issue 6: WSL2 IP Address Changes

WSL2 virtual IP addresses can change after restarting the WSL environment.

Check the current Ubuntu IP:

```bash
hostname -I
```

If it changes, update the Windows port-forwarding destination.

Inspect existing rules:

```powershell
netsh interface portproxy show all
```

To remove the old rule:

```powershell
netsh interface portproxy delete v4tov4 `
  listenaddress=0.0.0.0 `
  listenport=2222
```

Then recreate it with the current WSL2 IP.

## Issue 7: `ss` or `ip route` Returns Permission Denied in Termux

Android applies application-level restrictions that can limit access to certain kernel networking interfaces.

In this experiment:

```text
Cannot open netlink socket: Permission denied
```

and:

```text
Cannot bind netlink socket: Permission denied
```

were observed.

Do not interpret these errors as proof that SSH is not running.

Use alternative checks where available:

```bash
pgrep -a sshd
```

And verify the service by making an actual SSH connection.

## Issue 8: SSH Connection Aborted or Broken Pipe

Observed error:

```text
Read from remote host 192.168.31.64:
Software caused connection abort

Connection to 192.168.31.64 closed.

client_loop: send disconnect: Broken pipe
```

This indicates that the underlying connection was interrupted.

Investigate:

1. Whether the SSH server is still running.
2. Whether the Windows port-forwarding rule still exists.
3. Whether the WSL2 IP address has changed.
4. Whether Windows Firewall permits the connection.
5. Whether the Wi-Fi connection is stable.

Then establish a new connection:

```bash
ssh -p 2222 user@192.168.31.64
```

A successful new connection confirms that the connection path is available again, but does not independently establish the cause of the earlier interruption.

---

# 15. Security Considerations

SSH is designed to protect remote access, but its configuration still matters.

Recommended practices:

1. Prefer Ed25519 public-key authentication over repeatedly entering passwords.
2. Protect private keys with appropriate file permissions and passphrases.
3. Verify SSH host fingerprints before trusting new servers.
4. Avoid exposing SSH ports directly to the public internet without appropriate security controls.
5. Restrict Windows Firewall rules to trusted network profiles and source addresses where practical.
6. Keep OpenSSH packages updated.
7. Disable password authentication only after verifying that key-based access works.
8. Never share private SSH keys or passwords.

### Lab-Specific Security Caution

The Windows forwarding rule uses:

```text
listenaddress=0.0.0.0
```

This makes the port proxy listen on all local IPv4 interfaces.

For a local lab, restrict access through Windows Firewall to trusted network profiles and, where practical, the expected LAN source address.

Do not treat this configuration as a secure public-server deployment.

---

# 16. Key Takeaways

After completing this experiment, I demonstrated the following:

- SSH provides encrypted remote terminal access.
- Ubuntu WSL2 can operate as both an SSH client and server.
- Windows PowerShell can connect to Ubuntu using OpenSSH.
- Git Bash can connect to the same Ubuntu SSH server.
- Android Termux can operate as an SSH client and server.
- Windows TCP port forwarding can expose a WSL2 SSH service to another device on the local network.
- Ubuntu can establish a reverse SSH connection to Android Termux.
- SSH supports remote file creation, inspection, and editing.
- Host-key verification helps identify the SSH server.
- Each SSH client maintains its own trusted host-key records.
- An interrupted SSH connection can be replaced with a new SSH session.
- SSH communication can be inspected at the TCP and packet level using Wireshark.
- SSH application data remains encrypted during network transmission.

---

# 17. Further Experiments

The following practical exercises can extend this lab:

- [ ] Configure SSH public-key authentication between Ubuntu and Termux.
- [ ] Generate Ed25519 SSH keys using `ssh-keygen`.
- [ ] Configure `authorized_keys`.
- [ ] Test passwordless authentication from PowerShell and Git Bash.
- [ ] Transfer files using SCP.
- [ ] Explore interactive and non-interactive SSH commands.
- [ ] Inspect SSH connections using `ssh -v`.
- [ ] Explore SFTP for secure file transfer.
- [ ] Examine SSH server configuration in `/etc/ssh/sshd_config`.
- [ ] Test Windows port forwarding after restarting WSL2.
- [ ] Investigate SSH connection recovery and keepalive settings.
- [ ] Compare Wireshark captures on the Wi-Fi and WSL virtual interfaces.

---

# 18. Knowledge Check

1. What is SSH, and why is it used?
2. What is the difference between an SSH client and an SSH server?
3. Why does SSH use TCP?
4. What is the default SSH port?
5. Why was port `8022` used by Termux?
6. How did Windows PowerShell connect to Ubuntu WSL2?
7. How did Git Bash connect to the same SSH server?
8. Why could Android not directly access the WSL2 virtual IP?
9. What is the purpose of Windows `netsh interface portproxy`?
10. Why does Windows port forwarding create two separate TCP connections?
11. How did Ubuntu establish an SSH connection to Android Termux?
12. What is the purpose of the `known_hosts` file?
13. What is the difference between server host-key verification and user authentication?
14. What happens during the TCP three-way handshake?
15. How can Wireshark identify SSH traffic?
16. Why can't Wireshark directly display commands transmitted through an encrypted SSH session?
17. What is the difference between password authentication and public-key authentication?
18. How can SCP and SFTP be used with SSH?
19. What does `Software caused connection abort` indicate?
20. Why might an SSH client display a host authenticity warning again?
21. Why did `ss -tln` return a permission error in Termux?
22. What is the difference between an SSH session and a TCP connection?
23. What happens when a WSL2 IP address changes after restarting WSL?
24. How can SSH be used to create and edit files on a remote machine?

---

## Developer Links

- Developer: ProCoderX
- GitHub: https://github.com/theprocoderx
- LinkedIn: https://www.linkedin.com/in/procoderx/
- Website: https://procoderx.com
- Additional Learning Resource: https://procodrr.com

---

**Lesson Status:** Practical experiments completed.

**Technologies:** SSH, OpenSSH, Ubuntu WSL2, Windows PowerShell, Git Bash, Android Termux, TCP/IP, Windows Port Forwarding, Windows Firewall, Wireshark.
