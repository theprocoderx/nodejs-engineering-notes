# 18. Knowledge Check — Answers

### 1. What is SSH, and why is it used?

SSH (Secure Shell) is a cryptographic network protocol used to securely access and manage remote computers over an unsecured network.

It provides:

- Encrypted communication.
- Server authentication.
- Client authentication.
- Remote command execution.
- Secure file transfer through SCP and SFTP.

### 2. What is the difference between an SSH client and an SSH server?

| SSH Client                             | SSH Server                        |
| -------------------------------------- | --------------------------------- |
| Initiates the connection.              | Listens for incoming connections. |
| Connects to a remote host.             | Authenticates connecting clients. |
| Sends commands and receives responses. | Provides remote shell access.     |
| Example: `ssh user@host`               | Example: `sshd`                   |

A machine can run both an SSH client and an SSH server.

### 3. Why does SSH use TCP?

SSH uses TCP because it requires a reliable, ordered, bidirectional byte stream.

TCP provides:

- Reliable data delivery.
- Packet sequencing and reassembly.
- Error detection.
- Retransmission of lost segments.
- Flow and congestion control.

SSH builds its encrypted communication session on top of this TCP connection.

### 4. What is the default SSH port?

The default SSH server port is **TCP 22**.

However, SSH servers can be configured to listen on custom ports.

Examples from this experiment:

- Ubuntu WSL2: TCP 22.
- Android Termux: TCP 8022.
- Windows port forwarding: TCP 2222.

### 5. Why was port `8022` used by Termux?

Termux's OpenSSH server commonly uses TCP port `8022` by default instead of the standard SSH port 22.

This avoids requiring an Android application to bind to a privileged port.

The SSH server was started using:

```bash
sshd
```

The process was verified using:

```bash
pgrep -a sshd
```

### 6. How did Windows PowerShell connect to Ubuntu WSL2?

I used the Windows OpenSSH client from PowerShell:

```powershell
ssh user@172.22.51.192
```

The connection details were:

| Property         | Value              |
| ---------------- | ------------------ |
| Client           | Windows PowerShell |
| Server           | Ubuntu WSL2        |
| Destination IP   | `172.22.51.192`    |
| Destination port | `22`               |
| Transport        | TCP                |

After successful authentication, PowerShell provided access to the Ubuntu remote shell.

### 7. How did Git Bash connect to the same SSH server?

I executed the same SSH command from Git Bash:

```bash
ssh user@172.22.51.192
```

Git Bash used an SSH client to connect to the Ubuntu SSH server.

This demonstrated that different terminal environments can connect to the same SSH server.

### 8. Why could Android not directly access the WSL2 virtual IP?

The Ubuntu WSL2 address `172.22.51.192` belongs to WSL2's virtual network.

It is not directly reachable from another device on the home Wi-Fi LAN in the default WSL2 NAT configuration.

The Android phone was on the LAN:

```text
Android: 192.168.31.38
Windows: 192.168.31.64
Ubuntu:  172.22.51.192
```

Windows TCP port forwarding provided a path from the LAN to the Ubuntu SSH server.

### 9. What is the purpose of Windows `netsh interface portproxy`?

`netsh interface portproxy` configures Windows TCP port forwarding.

I used:

```powershell
netsh interface portproxy add v4tov4 listenaddress=0.0.0.0 listenport=2222 connectaddress=172.22.51.192 connectport=22
```

It forwards incoming TCP connections received on Windows port `2222` to Ubuntu WSL2 port `22`.

The connection path is:

```text
Android Termux
192.168.31.38
       |
       | TCP 2222
       v
Windows Laptop
192.168.31.64
       |
       | TCP Port Proxy
       v
Ubuntu WSL2
172.22.51.192:22
```

### 10. Why does Windows port forwarding create two separate TCP connections?

Windows portproxy acts as an intermediary between the client and the destination server.

It accepts one TCP connection from the Android device and establishes another TCP connection to Ubuntu.

Therefore, there are two TCP connections:

1. Android → Windows: destination port `2222`.
2. Windows → Ubuntu: destination port `22`.

These connections have independent TCP handshakes, sequence numbers, acknowledgements, and connection states.

Portproxy forwards the TCP data between them; it does not simply rewrite the destination port of one existing TCP connection.

### 11. How did Ubuntu establish an SSH connection to Android Termux?

I executed this command inside Ubuntu:

```bash
ssh -p 8022 u0_a311@192.168.31.38
```

Connection details:

| Property         | Value           |
| ---------------- | --------------- |
| SSH Client       | Ubuntu WSL2     |
| SSH Server       | Android Termux  |
| Android IP       | `192.168.31.38` |
| Destination port | `8022`          |
| Username         | `u0_a311`       |
| Transport        | TCP             |

After accepting the host key and entering the Termux password, the Ubuntu terminal opened a remote Termux shell.

### 12. What is the purpose of the `known_hosts` file?

The SSH `known_hosts` file stores the public host keys of SSH servers that a client has previously trusted.

It helps SSH identify servers and detect unexpected host-key changes.

For example, during the first connection:

```text
The authenticity of host '[192.168.31.38]:8022' can't be established.
```

After accepting the host key, SSH displayed:

```text
Warning: Permanently added '[192.168.31.38]:8022'
(ED25519) to the list of known hosts.
```

The host key is associated with the server identity, not the user's password.

### 13. What is the difference between server host-key verification and user authentication?

These are two different security operations.

| Host-key verification                  | User authentication                                      |
| -------------------------------------- | -------------------------------------------------------- |
| Verifies the SSH server's identity.    | Verifies the client's user identity.                     |
| Helps prevent server impersonation.    | Determines whether the user can log in.                  |
| Uses the server's host key.            | Uses a password or client public-key authentication.     |
| Usually checked against `known_hosts`. | Configured through the server's authentication settings. |

In my experiment:

1. SSH displayed the server's ED25519 fingerprint.
2. I accepted the host key.
3. SSH requested the Termux account password.
4. Authentication succeeded and the remote shell opened.

### 14. What happens during the TCP three-way handshake?

TCP establishes a connection using three main steps:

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
```

| Step | Flag    | Purpose                                    |
| ---- | ------- | ------------------------------------------ |
| 1    | SYN     | Client requests a TCP connection.          |
| 2    | SYN-ACK | Server acknowledges and responds.          |
| 3    | ACK     | Client acknowledges the server's response. |

After the handshake, SSH can exchange protocol negotiation messages and establish its encrypted session.

### 15. How can Wireshark identify SSH traffic?

Wireshark can identify SSH traffic using TCP port filters.

For Ubuntu SSH:

```wireshark
tcp.port == 22
```

For Windows port forwarding:

```wireshark
tcp.port == 2222
```

For Termux SSH:

```wireshark
tcp.port == 8022
```

A combined filter:

```wireshark
tcp.port == 22 ||
tcp.port == 2222 ||
tcp.port == 8022
```

Wireshark can display:

- Source and destination IP addresses.
- Source and destination ports.
- TCP flags such as SYN, ACK, PSH, and FIN.
- Packet lengths and timestamps.
- SSH protocol negotiation and encrypted traffic.

The capture interface must also be appropriate for the traffic being inspected.

### 16. Why can't Wireshark directly display commands transmitted through an encrypted SSH session?

SSH encrypts application data after the encrypted session is established.

Wireshark can still inspect packet metadata, TCP headers, timing, and encrypted payload lengths, but it cannot normally display the actual terminal commands or passwords as readable plaintext.

This is one of the main security benefits of SSH.

### 17. What is the difference between password authentication and public-key authentication?

| Password Authentication                                        | Public-Key Authentication                                                               |
| -------------------------------------------------------------- | --------------------------------------------------------------------------------------- |
| User provides an account password.                             | User proves possession of a private key.                                                |
| Server validates the password.                                 | Server checks against an authorized public key.                                         |
| Requires entering a password unless another mechanism is used. | Can support passwordless login.                                                         |
| Password must be protected from disclosure.                    | Private key must be protected with appropriate permissions and preferably a passphrase. |

Public-key authentication is commonly preferred for automated and regular SSH access.

### 18. How can SCP and SFTP be used with SSH?

Both SCP and SFTP provide secure file-transfer capabilities through SSH.

**SCP — Copy a file to Ubuntu:**

```bash
scp app.js user@192.168.31.64:/home/user/Desktop/
```

**SCP — Download a file from Ubuntu:**

```bash
scp user@192.168.31.64:/home/user/Desktop/app.js .
```

**SFTP — Start an interactive file-transfer session:**

```bash
sftp -P 2222 user@192.168.31.64
```

Common SFTP commands:

```text
ls
pwd
get app.js
put app.js
mkdir project
exit
```

Note: SFTP uses uppercase `-P` for its port option, whereas the SSH command uses lowercase `-p`.

### 19. What does `Software caused connection abort` indicate?

This message indicates that the operating system aborted an existing network connection.

In my experiment, Termux displayed:

```text
Read from remote host 192.168.31.64:
Software caused connection abort

Connection to 192.168.31.64 closed.
client_loop: send disconnect: Broken pipe
```

It means the SSH client could no longer continue communicating through that TCP connection.

Possible causes include:

- Network interruption.
- The remote endpoint or an intermediary closing the connection.
- Windows port forwarding or the WSL2 network becoming unavailable.
- The SSH server or related process terminating.
- A local socket error.

The message alone does not identify the exact root cause.

I subsequently reconnected successfully using:

```bash
ssh -p 2222 user@192.168.31.64
```

### 20. Why might an SSH client display a host authenticity warning again?

For the same host, port, and client account, SSH normally reuses the saved host key from `known_hosts`.

If the warning appears again, possible reasons include:

- The `known_hosts` entry was removed or the file was not persisted.
- The connection was initiated from a different user account or environment.
- The SSH client is using a different known-hosts file.
- The server's host key changed.
- The host or port is different from the previously trusted destination.

For example, SSH treats these as different endpoints:

```bash
ssh user@192.168.31.38
```

```bash
ssh -p 8022 user@192.168.31.38
```

To inspect the saved entry in Termux:

```bash
ls -l ~/.ssh/known_hosts
```

To inspect SSH's known-hosts configuration:

```bash
ssh -G -p 8022 u0_a311@192.168.31.38 | grep -i userknownhostsfile
```

Do not blindly accept a changed host key. Verify its fingerprint first.

### 21. Why did `ss -tln` return a permission error in Termux?

The command:

```bash
ss -tln
```

uses Linux networking information exposed through kernel interfaces such as netlink.

Android applies application sandboxing and permission restrictions. Termux may therefore be unable to access some networking information, even though its SSH server is running.

My observed output was:

```text
Cannot open netlink socket: Permission denied
```

However, I verified that the SSH server process was running:

```bash
pgrep -a sshd
```

Observed:

```text
32108 sshd /data/data/com.termux/files/usr/bin/sshd
```

I also verified the Android LAN address:

```text
192.168.31.38
```

**Key takeaway:** A permission error from `ss` does not necessarily mean that the SSH server failed to start.

### 22. What is the difference between an SSH session and a TCP connection?

A TCP connection provides the underlying reliable transport channel.

An SSH session is the secure remote communication environment established using the SSH protocol over that TCP connection.

| TCP Connection                                 | SSH Session                                                        |
| ---------------------------------------------- | ------------------------------------------------------------------ |
| Operates at the transport layer.               | Operates as an application-level secure protocol.                  |
| Provides reliable byte-stream delivery.        | Provides encryption, authentication, and remote access.            |
| Handles sequence numbers and acknowledgements. | Handles SSH negotiation, channels, and remote shell communication. |
| Does not inherently encrypt application data.  | Encrypts SSH session traffic.                                      |

An SSH session normally uses a TCP connection, although SSH can multiplex multiple logical channels over the same connection.

### 23. What happens when a WSL2 IP address changes after restarting WSL?

The Windows portproxy rule may continue pointing to the old WSL2 IP address.

For example, the original rule forwarded traffic to:

```text
172.22.51.192:22
```

If WSL2 receives a different IP address after restarting, the old forwarding destination may no longer work.

Check the current WSL2 address:

```bash
hostname -I
```

Inspect existing Windows portproxy rules:

```powershell
netsh interface portproxy show all
```

If the address has changed, update the forwarding rule to use the current destination.

### 24. How can SSH be used to create and edit files on a remote machine?

SSH provides an interactive remote shell. Commands executed after login run on the remote machine.

In my experiment, Ubuntu connected to Termux:

```bash
ssh -p 8022 u0_a311@192.168.31.38
```

After login, I navigated to a directory and created a file:

```bash
cd Deaktop
nano app.js
```

I inspected the file using:

```bash
cat app.js
```

I also connected from Termux to Ubuntu through Windows port forwarding:

```bash
ssh -p 2222 user@192.168.31.64
```

Inside Ubuntu, I created a directory and file:

```bash
cd Desktop
mkdir react
cd react
touch index.js
```

This demonstrated bidirectional remote terminal access and remote file-system operations between Ubuntu WSL2 and Android Termux.
