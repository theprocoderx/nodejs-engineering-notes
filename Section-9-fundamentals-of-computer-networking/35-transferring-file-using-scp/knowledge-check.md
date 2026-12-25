# 17. Knowledge Check

### 1. What is SCP, and why is it used?

SCP (Secure Copy) is a command-line utility used to securely transfer files and directories between local and remote systems over a network.

It is used for:

- Uploading files to remote systems.
- Downloading files from remote systems.
- Transferring entire directories.
- Automating secure file transfers.

Modern OpenSSH versions use the SFTP protocol over SSH by default when executing the `scp` command. The legacy SCP protocol can be selected using the `-O` option.

### 2. Why does SCP use SSH?

SCP uses SSH to establish a secure communication channel between local and remote systems.

SSH provides:

- **Encryption:** Protects transferred data from unauthorized access.
- **Authentication:** Verifies the identity of the remote system and user.
- **Integrity:** Helps detect unauthorized modification of transmitted data.

### 3. What is the difference between SSH and SCP?

| SSH                                                    | SCP                                                |
| ------------------------------------------------------ | -------------------------------------------------- |
| Stands for Secure Shell.                               | Stands for Secure Copy.                            |
| Provides remote terminal access and command execution. | Provides file and directory transfer capabilities. |
| Allows users to execute commands on remote systems.    | Allows users to upload and download files.         |
| Uses SSH for secure communication.                     | Uses SSH as its secure transport.                  |

**SSH example:**

```bash
ssh -p 8022 u0_a311@192.168.31.38
```

**SCP example:**

```bash
scp -P 8022 test.txt u0_a311@192.168.31.38:~/
```

### 4. Which transport-layer protocol does SSH use?

SSH uses **TCP (Transmission Control Protocol)**.

TCP provides reliable, connection-oriented communication and ensures ordered data delivery. It also retransmits data when necessary.

### 5. What is the default SSH port?

The default SSH port is **TCP port 22**.

SSH servers normally listen on port `22`, although administrators can configure a different port.

### 6. Why does Termux OpenSSH commonly use port `8022`?

Termux commonly uses TCP port `8022` because its OpenSSH server runs under the unprivileged Android application environment.

Binding to privileged ports below `1024`, such as port `22`, generally requires elevated privileges. Using port `8022` avoids that requirement.

The SSH server can be started using:

```bash
sshd
```

Verify the listening port:

```bash
ss -tln
```

### 7. What is the difference between `-p` and `-P`?

The difference depends on whether we use SSH or SCP.

| Command | Option | Purpose                                                |
| ------- | ------ | ------------------------------------------------------ |
| SSH     | `-p`   | Specifies the SSH server port.                         |
| SCP     | `-P`   | Specifies the SSH server port used for file transfers. |

**SSH:**

```bash
ssh -p 8022 u0_a311@192.168.31.38
```

**SCP:**

```bash
scp -P 8022 test.txt u0_a311@192.168.31.38:~/
```

Command-line options are case-sensitive, so `-p` and `-P` are different options.

### 8. How do you upload a file from Ubuntu to Android?

Use the `scp` command from Ubuntu:

```bash
scp -P 8022 test.txt u0_a311@192.168.31.38:~/
```

Explanation:

- `-P 8022`: Specifies the remote SSH port.
- `test.txt`: Specifies the local file.
- `u0_a311`: Specifies the Android Termux username.
- `192.168.31.38`: Specifies the Android device's IP address.
- `~/`: Specifies the remote user's home directory.

This transfers `test.txt` from Ubuntu to Android.

### 9. How do you download a file from Android to Ubuntu?

Use the `scp` command from Ubuntu:

```bash
scp -P 8022 u0_a311@192.168.31.38:~/tcp-server.js ~/network-lab/
```

Explanation:

- `-P 8022`: Specifies the remote SSH port.
- `u0_a311@192.168.31.38`: Identifies the remote Android device.
- `~/tcp-server.js`: Specifies the remote file.
- `~/network-lab/`: Specifies the local destination directory.

This downloads `tcp-server.js` from Android to Ubuntu.

### 10. How can you transfer an entire directory using SCP?

Use the recursive option `-r` to transfer directories and their contents.

**Upload a directory from Ubuntu to Android:**

```bash
scp -P 8022 -r ./project u0_a311@192.168.31.38:~/
```

**Download a directory from Android to Ubuntu:**

```bash
scp -P 8022 -r u0_a311@192.168.31.38:~/project ~/network-lab/
```

The `-r` option tells SCP to recursively copy the directory and its contents.

### 11. Why must you use `/mnt/c/` when accessing a Windows C drive from WSL2?

WSL2 automatically mounts Windows drives under the `/mnt/` directory by default.

Therefore, the Windows C drive is accessible through:

```bash
/mnt/c/
```

For example, to access the Windows Desktop:

```bash
cd /mnt/c/Users/user/Desktop/
```

To download a file directly to the Windows Desktop:

```bash
scp -P 8022 u0_a311@192.168.31.38:~/tcp-server.js /mnt/c/Users/user/Desktop/
```

This allows Linux commands running inside WSL2 to access files stored on the Windows filesystem.

### 12. Why can Wireshark identify SSH traffic but not normally read transferred file contents?

Wireshark can identify SSH traffic by examining network metadata, including:

- Source and destination IP addresses.
- Source and destination TCP ports.
- TCP connection information.
- SSH protocol identification.
- Packet sizes and timing.

However, SSH encrypts application data after establishing the encrypted session.

Therefore, Wireshark can inspect connection metadata and encrypted packet payloads, but it cannot normally read transferred file contents without the necessary decryption secrets.

### 13. What does a TCP acknowledgment number represent?

A TCP acknowledgment number represents the sequence number of the next byte the receiver expects to receive.

TCP uses cumulative acknowledgments.

For example:

```text
ACK = 1001
```

This means the receiver has successfully received all bytes up to sequence number `1000` and expects byte `1001` next.

### 14. What is a TCP retransmission?

A TCP retransmission occurs when a sender transmits previously sent data again because the expected acknowledgment has not arrived under the required conditions.

Retransmissions help TCP provide reliable data delivery.

Common retransmission mechanisms include:

- **Timeout-based retransmission:** Occurs when the retransmission timer expires.
- **Fast retransmission:** Can be triggered by receiving multiple duplicate acknowledgments.

A retransmission does not automatically prove physical packet loss.

### 15. What can cause duplicate ACKs?

Duplicate ACKs occur when a TCP receiver repeatedly acknowledges the same sequence number because it is still waiting for an earlier missing segment.

Possible causes include:

- Packet loss.
- Packet reordering.
- Delayed delivery of an earlier TCP segment.
- Network congestion.

Duplicate ACKs can help TCP detect a possible missing segment and trigger fast retransmission.

However, duplicate ACKs alone do not prove packet loss.

### 16. What is the difference between packet loss and packet reordering?

**Packet loss:**

Packet loss occurs when a packet fails to reach its intended destination.

Possible causes include:

- Network congestion.
- Wireless interference.
- Hardware or driver problems.
- Network failures.

**Packet reordering:**

Packet reordering occurs when packets arrive at their destination in a different order from the order in which they were transmitted.

For example:

```text
Transmission order:  1 → 2 → 3 → 4
Arrival order:       1 → 3 → 2 → 4
```

Packet `2` arrived after packet `3`, even though it was transmitted earlier.

Unlike packet loss, packet reordering does not necessarily mean that any packet was lost.

### 17. Why should retransmission events be correlated with the actual file-transfer interval?

A TCP connection can remain active before, during, and after a file transfer.

Retransmission events occurring outside the actual transfer interval may belong to:

- SSH connection establishment.
- Authentication.
- SSH key exchange.
- Idle communication.
- Other network activity.

Therefore, retransmission analysis should be restricted to the actual file-transfer interval.

This helps us:

- Avoid incorrectly attributing unrelated retransmissions to the file transfer.
- Identify retransmissions that occurred while file data was being transferred.
- Analyze network reliability more accurately.
- Distinguish connection-establishment traffic from file-transfer traffic.

A useful Wireshark display filter is:

```text
tcp.stream eq 60 && tcp.analysis.retransmission
```

However, the TCP stream must also be examined within the relevant transfer time interval.

**Important:** A retransmission observed in the same TCP stream is not necessarily associated with the file transfer. Its timestamp must be compared with the actual transfer start and end times.
