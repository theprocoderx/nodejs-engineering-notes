# 35. Transferring Files Using SCP

## Overview

Secure Copy Protocol (SCP) is a command-line utility used to securely transfer files between computers over an SSH connection.

SCP uses SSH for authentication, encryption, and secure communication. It supports transferring files in both directions:

- Local to remote: Upload files.
- Remote to local: Download files.
- Directory transfer: Transfer directories recursively.

In this practical, I used SCP to transfer files between an Android phone running Termux and a Windows laptop running Ubuntu through WSL2.

The objective was to understand how SCP works, configure an SSH server, transfer files in both directions, and inspect the underlying TCP/SSH traffic using Wireshark.

---

## Learning Objectives

By completing this practical, you will understand:

- What SCP is and why it uses SSH.
- How SCP differs from ordinary file-copy operations.
- How to configure an SSH server on Android using Termux.
- How to connect to a remote SSH server.
- How to upload files from Ubuntu to Android.
- How to download files from Android to Ubuntu.
- How to access Windows directories from WSL2.
- How SCP transfers data over TCP.
- How to inspect encrypted SSH traffic using Wireshark.
- How to interpret TCP acknowledgments, retransmissions, duplicate ACKs, and out-of-order packets.

---

## 1. Lab Environment

I used the following devices and software:

| Component          | Configuration  |
| ------------------ | -------------- |
| Client             | Windows laptop |
| Client environment | Ubuntu on WSL2 |
| Client terminal    | Ubuntu Bash    |
| Server             | Android phone  |
| Server environment | Termux         |
| SSH implementation | OpenSSH        |
| SSH server port    | 8022           |
| Transfer utility   | SCP            |
| Network            | Same Wi-Fi LAN |
| Packet analyzer    | Wireshark      |
| Network adapter    | WiFi 2         |

### Network Topology

```text
                  Wi-Fi Router
                   192.168.31.1
                        |
             -----------------------
             |                     |
             |                     |
       Windows Laptop         Android Phone
          Windows 10             Android
             |                   Termux
             |                     |
          WSL2 Ubuntu          OpenSSH Server
             |                     |
      192.168.31.64          192.168.31.155
             |                     |
             +---------------------+
                   TCP Port 8022
                       SSH
                       SCP
```

**Note:** These IP addresses were observed during different practical sessions. The phone initially used `192.168.31.38` and later used `192.168.31.155`. DHCP can assign different addresses, so always verify the current address before connecting.

---

## 2. Understanding SCP

SCP stands for Secure Copy Protocol.

It provides a way to copy files between local and remote systems through SSH.

Unlike ordinary file transfer over an unencrypted connection, SCP uses SSH to protect the communication.

### SCP Syntax

**Upload:**

```bash
scp [options] <local-file> <username>@<remote-host>:<remote-path>
```

**Download:**

```bash
scp [options] <username>@<remote-host>:<remote-path> <local-path>
```

### Important Options

| Option | Description                                       |
| ------ | ------------------------------------------------- |
| `-P`   | Specifies the SSH server port                     |
| `-r`   | Copies directories recursively                    |
| `-p`   | Preserves file modification times and permissions |
| `-v`   | Enables verbose output for troubleshooting        |

**Important:** SCP uses uppercase `-P` for the port option. SSH uses lowercase `-p`.

---

## 3. Configure the SSH Server on Android

I used Termux to run an SSH server on my Android phone.

### Step 1: Install OpenSSH

Open Termux and execute:

```bash
pkg update
pkg install openssh
```

### Step 2: Verify the Current User

```bash
whoami
```

Observed output:

```text
u0_a311
```

This is the username used when connecting from Ubuntu.

### Step 3: Start the SSH Server

```bash
sshd
```

Termux starts its SSH daemon in the background.

By default, the Termux OpenSSH server uses TCP port `8022`.

### Step 4: Check the Server Port

```bash
ss -tln
```

Look for a listening TCP socket on port `8022`.

### Step 5: Find the Phone's LAN IP Address

```bash
ip addr
```

Alternatively:

```bash
hostname -I
```

During my practical sessions, the phone's LAN addresses included:

```text
192.168.31.38
192.168.31.155
```

Use the current address rather than assuming the previous one is still valid.

---

## 4. Verify Network Connectivity

Before transferring files, I checked whether Ubuntu could communicate with the Android phone.

From Ubuntu:

```bash
ping 192.168.31.38
```

Observed result:

```text
4 packets transmitted, 4 received, 0% packet loss
```

Average round-trip time:

```text
94.099 ms
```

This confirmed IP connectivity between the two devices during that test.

**Note:** Successful ping verifies ICMP connectivity. It does not independently verify that the SSH service is listening or that TCP port `8022` is accessible.

---

## 5. Connect to Android Using SSH

Before using SCP, I tested the SSH connection.

From Ubuntu:

```bash
ssh -p 8022 u0_a311@192.168.31.38
```

The command connects to:

- Username: `u0_a311`
- Host: `192.168.31.38`
- TCP port: `8022`

After authentication, I verified the remote environment.

```bash
whoami
```

Output:

```text
u0_a311
```

Check the hostname:

```bash
hostname
```

Output:

```text
localhost
```

Check the current directory:

```bash
pwd
```

Output:

```text
/data/data/com.termux/files/home
```

This confirmed that the SSH session was running inside the Termux environment.

Exit the SSH session:

```bash
exit
```

---

## 6. Transfer Files from Ubuntu to Android

This operation is called an SCP upload.

### Step 1: Create a Test File

In Ubuntu:

```bash
echo "Hello from Ubuntu using SCP" > test.txt
```

### Step 2: Upload the File

```bash
scp -P 8022 test.txt u0_a311@192.168.31.38:~/
```

The command transfers `test.txt` from Ubuntu to the Termux home directory.

### Step 3: Verify the File on Android

Connect to Termux:

```bash
ssh -p 8022 u0_a311@192.168.31.38
```

List the file:

```bash
ls -l ~/test.txt
```

Read its contents:

```bash
cat ~/test.txt
```

Expected output:

```text
Hello from Ubuntu using SCP
```

The file has now been transferred from Ubuntu to Android.

---

## 7. Transfer Files from Android to Ubuntu

This operation is called an SCP download.

### Step 1: Create or Identify a File on Android

For this practical, I used an existing file:

```text
tcp-server.js
```

Its location was:

```text
~/tcp-server.js
```

### Step 2: Download the File

From Ubuntu:

```bash
scp -P 8022 u0_a311@192.168.31.38:~/tcp-server.js ~/network-lab/
```

This copies the remote file into the local `network-lab` directory.

### Step 3: Verify the Download

```bash
ls -l ~/network-lab/tcp-server.js
```

Read the file:

```bash
cat ~/network-lab/tcp-server.js
```

This confirms that the file is available locally.

---

## 8. Transfer Files Directly to the Windows Desktop

One important experiment was downloading a file from Android directly into the Windows Desktop directory.

Because I executed SCP from Ubuntu on WSL2, I initially attempted to use a Windows-style path:

```bash
scp -P 8022 u0_a311@192.168.31.38:~/tcp-server.js "C:\Users\user\Desktop\"
```

This caused a Bash continuation prompt:

```text
>
```

### Why Did This Happen?

The command contained an unmatched quotation mark.

The final backslash also escaped the closing quotation mark in the double-quoted string.

Bash therefore continued waiting for the rest of the command.

Press:

```text
Ctrl + C
```

to cancel the incomplete command.

### Correct Windows Path in WSL2

WSL2 exposes Windows drives under `/mnt`.

For example:

| Windows path             | WSL path                     |
| ------------------------ | ---------------------------- |
| `C:\`                    | `/mnt/c/`                    |
| `D:\`                    | `/mnt/d/`                    |
| `C:\Users\user\Desktop\` | `/mnt/c/Users/user/Desktop/` |

### Correct SCP Command

```bash
scp -P 8022 u0_a311@192.168.31.38:~/tcp-server.js /mnt/c/Users/user/Desktop/
```

This downloads the file directly into the Windows Desktop directory.

### Verify from Ubuntu

```bash
ls -l /mnt/c/Users/user/Desktop/tcp-server.js
```

The file should also be visible on the Windows Desktop.

**Key Learning:** When executing commands inside WSL2, use Linux filesystem paths to access Windows-mounted drives.

---

## 9. Transfer Directories Recursively

SCP also supports transferring complete directories.

Use the `-r` option.

### Upload a Directory

```bash
scp -P 8022 -r ./project u0_a311@192.168.31.38:~/
```

### Download a Directory

```bash
scp -P 8022 -r u0_a311@192.168.31.38:~/project ~/network-lab/
```

The `-r` option tells SCP to copy directories and their contents recursively.

---

## 10. Understanding How SCP Works Internally

SCP uses SSH to establish a secure communication channel.

At the transport layer, SSH operates over TCP.

The simplified process is:

```text
Ubuntu SCP Client
       |
       | 1. Initiates TCP connection
       v
Android SSH Server
       |
       | 2. SSH protocol negotiation
       v
Authentication
       |
       | 3. User authentication
       v
Secure SSH Session
       |
       | 4. SCP file transfer
       v
Remote File System
```

### Protocol Stack

```text
Application Layer
    SCP
    SSH
       |
Transport Layer
    TCP
       |
Internet Layer
    IPv4 / IPv6
       |
Network Access Layer
    Wi-Fi / Ethernet
```

### Why Does SCP Use TCP?

TCP provides:

- Reliable byte-stream delivery.
- Sequence numbering.
- Acknowledgments.
- Retransmission of missing data.
- Flow control.
- Congestion control.

These mechanisms help deliver file contents reliably.

### Why Is the Transferred Data Encrypted?

SSH establishes an encrypted session after negotiating cryptographic algorithms and authenticating the server.

SCP transfers file data through this secure SSH connection.

As a result, Wireshark can identify the TCP connection and SSH protocol traffic, but cannot normally read the transferred file contents as plaintext.

---

## 11. Wireshark Practical: Inspect SCP Traffic

I also inspected the SSH/SCP communication using Wireshark.

### Capture Configuration

| Property          | Value                                        |
| ----------------- | -------------------------------------------- |
| Capture interface | WiFi 2                                       |
| Network adapter   | Realtek 8821CU Wireless LAN 802.11ac USB NIC |
| Client IP         | `192.168.31.64`                              |
| Server IP         | `192.168.31.155`                             |
| Client port       | `50312` (example connection)                 |
| Server port       | `8022`                                       |
| Protocol          | SSHv2 over TCP                               |

The client source port is ephemeral and can change for each new SSH connection.

### Display Filter: Identify SSH Traffic

```wireshark
tcp.port == 8022
```

### Display Filter: Isolate the Two Devices

```wireshark
tcp && ip.addr == 192.168.31.64 && ip.addr == 192.168.31.155
```

### Display Filter: Inspect One TCP Connection

```wireshark
tcp.stream eq 60
```

The stream index is assigned by Wireshark for the current capture file. It is not the TCP source port and can differ in another capture.

### Display Filter: Inspect Client-to-Server Traffic

```wireshark
ip.src == 192.168.31.64 && tcp.dstport == 8022
```

### Display Filter: Inspect Server-to-Client Traffic

```wireshark
ip.src == 192.168.31.155 && tcp.srcport == 8022
```

---

## 12. Wireshark Observations

During my experiments, I observed the following characteristics.

### A. SSH Handshake and Key Exchange

The TCP connection began with the standard three-way handshake:

```text
Client                  Server
  |                        |
  |------ SYN ------------>|
  |                        |
  |<---- SYN, ACK ----------|
  |                        |
  |------ ACK ------------>|
  |                        |
  |   SSH negotiation      |
  |<---------------------->|
```

The SSH key exchange included algorithm names such as:

```text
mlkem768x25519-sha256
sntrup761x25519-sha512
curve25519-sha256
```

These are cryptographic key-exchange algorithms negotiated during SSH setup.

Their presence in the initial key-exchange messages does not mean the subsequent file contents are transmitted in plaintext.

### B. Encrypted SSH Data

During the file-transfer experiment, I observed SSH encrypted packets with TCP payload lengths such as:

```text
TCP Len = 1448
Frame Length = 1514 bytes
```

These are observations from the Wireshark capture, not fixed packet sizes required by SCP.

The SSH application data is encrypted, while TCP sequence numbers, acknowledgment numbers, flags, and other transport metadata remain visible.

### C. TCP Acknowledgments

I observed server-to-client TCP ACK packets.

The acknowledgment number advanced as data was acknowledged.

This demonstrates TCP's acknowledgment mechanism.

A TCP ACK acknowledges received sequence space; it does not indicate that the receiving application has already written the file to disk.

### D. TCP Retransmissions

I used:

```wireshark
tcp.stream eq 60 && tcp.analysis.retransmission
```

One capture showed:

```text
145 packets
```

flagged by Wireshark as retransmissions.

These packets belonged to different phases of the SSH connection.

**Important:** The 145 retransmission flags must not be attributed automatically to the SCP file-transfer period. The timing of each event must be compared with the actual transfer start and completion times.

Wireshark's retransmission flag is an analysis result, not direct proof of physical Wi-Fi packet loss.

### E. TCP Duplicate ACKs

Filter:

```wireshark
tcp.stream eq 60 && tcp.analysis.duplicate_ack
```

One analysis showed:

```text
22 displayed duplicate ACK rows
```

The duplicate ACKs were sent from the laptop toward the phone.

They indicated that the client was still waiting for an earlier sequence range in the server-to-client TCP stream.

Duplicate ACKs can be associated with packet loss or packet reordering. They do not independently prove either cause.

### F. TCP Out-of-Order Packets

Filter:

```wireshark
tcp.stream eq 60 && tcp.analysis.out_of_order
```

One capture showed:

```text
4 packets
```

flagged as out of order.

**Important experimental observation:**

These four packets were observed before the SCP file transfer started.

After the SCP copy command was executed, I did not find out-of-order packets during the observed transfer period.

Therefore, these four pre-transfer packets should not be reported as out-of-order events caused by the file transfer.

### G. TCP ACK RTT

Filter:

```wireshark
tcp.stream eq 60 && tcp.analysis.ack_rtt
```

One capture displayed:

```text
35,615 packets
```

with an ACK RTT value calculated by Wireshark.

ACK RTT is calculated by correlating transmitted TCP data with its acknowledgment. It is not equivalent to a continuous ICMP ping measurement.

A large gap between captured frames also does not automatically represent a large TCP RTT.

---

## 13. Important Wireshark Filters Reference

| Purpose                                   | Display Filter                                         |
| ----------------------------------------- | ------------------------------------------------------ | --- | ---------------------------- |
| SSH traffic                               | `tcp.port == 8022`                                     |
| Specific TCP stream                       | `tcp.stream eq 60`                                     |
| Client to server                          | `ip.src == 192.168.31.64 && tcp.dstport == 8022`       |
| Server to client                          | `ip.src == 192.168.31.155 && tcp.srcport == 8022`      |
| TCP retransmissions                       | `tcp.stream eq 60 && tcp.analysis.retransmission`      |
| Fast retransmissions                      | `tcp.stream eq 60 && tcp.analysis.fast_retransmission` |
| Duplicate ACKs                            | `tcp.stream eq 60 && tcp.analysis.duplicate_ack`       |
| Out-of-order packets                      | `tcp.stream eq 60 && tcp.analysis.out_of_order`        |
| ACK RTT                                   | `tcp.stream eq 60 && tcp.analysis.ack_rtt`             |
| Zero-window events                        | `tcp.stream eq 60 && tcp.analysis.zero_window`         |
| Combined retransmission and duplicate ACK | `tcp.stream eq 60 && (tcp.analysis.retransmission      |     | tcp.analysis.duplicate_ack)` |

**Capture analysis reminder:** Always compare packet timestamps with the actual file-transfer interval. Also, use the same capture file when comparing stream indexes and packet counts.

---

## 14. Troubleshooting

### Problem 1: SSH Connection Refused

Possible causes:

- SSH daemon is not running.
- Incorrect server IP.
- Incorrect SSH port.
- Server is not reachable.

On Termux:

```bash
sshd
```

Verify the listening port:

```bash
ss -tln
```

### Problem 2: Connection Timed Out

Check connectivity:

```bash
ping 192.168.31.38
```

Verify that both devices are connected to the intended network and that the SSH server is listening.

### Problem 3: Permission Denied

Verify the username:

```bash
whoami
```

Check that you are using the correct Termux username and SSH credentials.

### Problem 4: Incorrect Port

Termux OpenSSH normally listens on port `8022`.

For SCP, use uppercase `-P`:

```bash
scp -P 8022 file.txt u0_a311@192.168.31.38:~/
```

### Problem 5: Windows Path Does Not Work in WSL

Do not directly use Windows-style paths in Ubuntu commands.

Incorrect:

```text
C:\Users\user\Desktop\
```

Correct:

```text
/mnt/c/Users/user/Desktop/
```

### Problem 6: Phone IP Address Changes

Check the current address in Termux:

```bash
hostname -I
```

Update the IP address in your SSH and SCP commands.

---

## 15. Security Considerations

When using SCP and SSH:

- Use trusted networks when possible.
- Verify the SSH server host key when connecting for the first time.
- Do not blindly accept changed host keys.
- Use strong authentication credentials.
- Avoid exposing SSH services publicly without appropriate security controls.
- Restrict network access to the SSH service when practical.
- Keep OpenSSH updated.

SCP encrypts the transfer through SSH, but encryption does not eliminate the need to verify the server's identity.

---

## 16. Key Learnings

Through this practical, I learned:

1. SCP provides secure file transfer using SSH.
2. SSH authentication and encryption protect the communication.
3. The Termux SSH server can be accessed from Ubuntu over a local network.
4. The `-P` option specifies a non-default SSH port for SCP.
5. SCP supports both upload and download operations.
6. The `-r` option allows recursive directory transfers.
7. WSL2 provides access to Windows drives through `/mnt`.
8. SCP traffic is carried over TCP.
9. Wireshark can inspect TCP metadata even when SSH application data is encrypted.
10. TCP retransmissions, duplicate ACKs, and out-of-order packets require careful interpretation.
11. Packet timestamps must be correlated with the actual file-transfer interval before drawing conclusions about transfer performance.

---

## 17. Knowledge Check

1. What is SCP, and why is it used?
2. Why does SCP use SSH?
3. What is the difference between SSH and SCP?
4. Which transport-layer protocol does SSH use?
5. What is the default SSH port?
6. Why does Termux OpenSSH commonly use port `8022`?
7. What is the difference between `-p` and `-P`?
8. How do you upload a file from Ubuntu to Android?
9. How do you download a file from Android to Ubuntu?
10. How can you transfer an entire directory using SCP?
11. Why must you use `/mnt/c/` when accessing a Windows C drive from WSL2?
12. Why can Wireshark identify SSH traffic but not normally read transferred file contents?
13. What does a TCP acknowledgment number represent?
14. What is a TCP retransmission?
15. What can cause duplicate ACKs?
16. What is the difference between packet loss and packet reordering?
17. Why should retransmission events be correlated with the actual file-transfer interval?

---

## 18. Conclusion

In this practical, I configured an SSH server on Android using Termux and connected to it from Ubuntu running inside WSL2.

I successfully explored the SCP workflow for transferring files between the two environments, including downloading a remote file directly into the Windows Desktop directory.

I also used Wireshark to investigate the underlying TCP and SSH communication, including the TCP handshake, SSH key exchange, encrypted data packets, acknowledgments, retransmissions, duplicate ACKs, and out-of-order analysis.

This practical demonstrated how a command-line file-transfer utility relies on multiple networking layers to provide secure and reliable communication.

---

## Developer / Website Links

- Website: https://procoderx.com
- Website: https://procodrr.com
- GitHub: https://github.com/theprocoderx
