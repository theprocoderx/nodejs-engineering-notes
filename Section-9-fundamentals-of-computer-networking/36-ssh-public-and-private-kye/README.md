# Lesson 36 — Public and Private Keys

## 1. Introduction

Public-key cryptography is an essential part of modern network security. It enables secure authentication and communication without requiring users to transmit their account passwords every time they connect to a remote system.

In this lesson, we explore how public and private keys work and how SSH uses them for passwordless authentication.

We also perform a practical experiment by connecting Ubuntu running inside WSL2 to an Android device running Termux through SSH using an Ed25519 key pair.

### Learning Objectives

By the end of this lesson, you will understand:

- What public-key cryptography is.
- What public and private keys are.
- How asymmetric cryptography works.
- How SSH public-key authentication works.
- What Ed25519 is.
- How to configure SSH key-based authentication.
- How Linux file permissions protect private keys.
- How WSL2 handles permissions on Windows-mounted drives.
- How to connect Ubuntu WSL2 to Android Termux without entering the account password.
- How to use SSH keys with SCP.

---

## 2. What Is Public-Key Cryptography?

Public-key cryptography, also known as asymmetric cryptography, is a cryptographic system that uses two mathematically related keys:

1. **Public Key:** Can be shared with other people or systems.
2. **Private Key:** Must remain secret and under the owner's control.

These keys are mathematically related, but knowing the public key does not make it practically possible to derive the corresponding private key using currently known computational methods.

Unlike symmetric cryptography, which uses the same secret key for encryption and decryption, asymmetric cryptography uses a pair of related keys for different cryptographic operations.

### How It Works

```text
             ASYMMETRIC KEY PAIR

                  Key Generation
                         |
              +----------+----------+
              |                     |
              v                     v
        +-----------+         +-----------+
        | PUBLIC    |         | PRIVATE   |
        | KEY       |         | KEY       |
        +-----------+         +-----------+
              |                     |
              |                     |
        Share with others       Keep secret
              |                     |
              v                     v
       Remote Systems          Key Owner
```

### Public Key vs Private Key

| Feature                       | Public Key                      | Private Key                     |
| ----------------------------- | ------------------------------- | ------------------------------- |
| Visibility                    | Public                          | Secret                          |
| Sharing                       | Can be shared                   | Must never be shared            |
| Storage                       | Remote systems can store it     | Stored securely by its owner    |
| Purpose in SSH authentication | Helps verify the client's proof | Creates the cryptographic proof |
| Security                      | Not confidential                | Must remain confidential        |

**Important:** A public key is not a password. It is safe to distribute, whereas exposing a private key can compromise every system that trusts its corresponding public key.

---

## 3. What Is a Cryptographic Key Pair?

A cryptographic key pair consists of a public key and its corresponding private key.

The two keys are generated together using a cryptographic algorithm.

For SSH, the key pair is commonly generated using Ed25519.

Example filenames:

```text
id_ed25519       # Private key
id_ed25519.pub   # Public key
```

These are conventional OpenSSH filenames.

### Private Key

The private key is stored on the client machine.

It is used to produce cryptographic signatures that demonstrate possession of the corresponding private key.

For our practical:

```text
Ubuntu WSL2 / Windows Desktop

id_ed25519
```

### Public Key

The public key is copied to the remote system.

The remote SSH server uses it to verify the client's cryptographic signature.

For our practical:

```text
Android Termux

~/.ssh/authorized_keys
```

The `authorized_keys` file contains public keys permitted to authenticate to the account.

### Key Pair Relationship

```text
          CLIENT MACHINE
          Ubuntu WSL2
          +-------------------+
          |                   |
          |   Private Key     |
          |   id_ed25519      |
          |                   |
          +---------+---------+
                    |
                    | SSH authentication
                    |
                    v
          +-------------------+
          |                   |
          |  Cryptographic    |
          |  signature        |
          |                   |
          +---------+---------+
                    |
                    | Sent through SSH
                    |
                    v
          REMOTE MACHINE
          Android Termux
          +-------------------+
          |                   |
          |   Public Key      |
          |   authorized_keys |
          |                   |
          +-------------------+
                    |
                    v
             Verify signature
                    |
                    v
             Authentication
                successful
```

The private key never needs to leave the client machine.

---

## 4. What Is Ed25519?

Ed25519 is a public-key signature algorithm based on Edwards-curve Digital Signature Algorithm (EdDSA).

It uses Curve25519-related elliptic-curve cryptography and is supported by modern OpenSSH implementations.

### Why Use Ed25519?

- Strong cryptographic security.
- Small public and private key representations.
- Fast key generation and signature verification.
- Efficient authentication.
- Supported by modern OpenSSH implementations.

### Common SSH Key Algorithms

| Algorithm | Description                                              |
| --------- | -------------------------------------------------------- |
| Ed25519   | Modern elliptic-curve signature algorithm                |
| RSA       | Widely supported public-key algorithm                    |
| ECDSA     | Elliptic-curve digital signature algorithm               |
| DSA       | Legacy algorithm; should not be used for new deployments |

For new SSH key pairs, Ed25519 is generally a good default when both systems support it.

---

## 5. How SSH Public-Key Authentication Works

SSH supports multiple authentication methods, including password authentication and public-key authentication.

With public-key authentication, the client proves possession of its private key without transmitting the private key to the server.

### Authentication Process

1. The client initiates an SSH connection.
2. The client requests authentication using a particular public key.
3. The SSH server checks whether that public key is authorized for the requested account.
4. The client proves possession of the corresponding private key by signing authentication data.
5. The server verifies the signature using the public key.
6. If verification succeeds and the server's other authentication policies are satisfied, the client is authenticated.

### Authentication Flow

```text
       SSH CLIENT                         SSH SERVER
      Ubuntu WSL2                       Android Termux
           |                                  |
           |                                  |
           |-------- SSH Connection -------->|
           |                                  |
           |                                  |
           |------ Authentication Request -->|
           |                                  |
           |                                  |
           |<----- Public Key Accepted -------|
           |                                  |
           |                                  |
           | Sign authentication data         |
           | using private key                |
           |                                  |
           |------ Signature ---------------->|
           |                                  |
           |                                  |
           |                      Verify using public key
           |                                  |
           |                                  |
           |<----- Authentication Success ---|
           |                                  |
           |                                  |
           |========== SSH Session ===========|
```

**Important:** The private key is not sent to the SSH server. The client sends a signature, and the server verifies it using the authorized public key.

SSH also performs a separate key exchange to establish encrypted session keys. Public-key authentication and session encryption are related parts of SSH security, but they are not the same operation.

---

## 6. What Is Passwordless SSH Authentication?

Passwordless SSH authentication means connecting to a remote SSH account without entering that account's login password.

Instead, SSH uses the client's private key and the corresponding public key authorized by the remote server.

For example:

**Password authentication:**

```bash
ssh -p 8022 u0_a311@192.168.31.155
```

The server asks for the account password if password authentication is enabled and required.

**Public-key authentication:**

```bash
ssh -i /path/to/id_ed25519 -p 8022 u0_a311@192.168.31.155
```

SSH uses the specified private key to authenticate.

If the private key is encrypted with a passphrase, SSH may still ask for that passphrase. This is different from the remote account password.

---

## 7. Understanding SSH Key Files and Permissions

SSH private keys must be protected against unauthorized access.

OpenSSH checks private-key file permissions and may refuse to load a key if other users can access it.

### Common SSH Files

| File              | Purpose                                      |
| ----------------- | -------------------------------------------- |
| `id_ed25519`      | Private key                                  |
| `id_ed25519.pub`  | Public key                                   |
| `authorized_keys` | Public keys authorized by the remote account |
| `known_hosts`     | Previously trusted SSH server host keys      |
| `config`          | Optional SSH client configuration            |

### Understanding Linux Permissions

Linux permissions determine who can read, write, or execute a file.

The `chmod` command changes these permissions.

For private keys, a common permission setting is:

```bash
chmod 600 id_ed25519
```

Permission `600` means:

| Owner      | Group      | Others     |
| ---------- | ---------- | ---------- |
| Read       | No access  | No access  |
| Write      | No access  | No access  |
| No execute | No execute | No execute |

Expected output:

```text
-rw------- 1 user user ... id_ed25519
```

### Why Are Private-Key Permissions Important?

If other users can read a private key, they may be able to use it to authenticate to systems that trust the corresponding public key.

Therefore, OpenSSH enforces restrictive permissions to reduce this risk.

---

## 8. Understanding WSL2 and Windows File Permissions

Windows Subsystem for Linux (WSL2) allows Linux applications to access Windows files through mounted Windows drives.

For example:

```text
Windows C: Drive
       |
       v
    /mnt/c/
       |
       v
Windows Desktop
       |
       v
/mnt/c/Users/user/Desktop/
```

However, Linux permission handling on Windows-mounted drives is different from permission handling on a native Linux filesystem.

### What Is DrvFs?

DrvFs is the filesystem interface WSL uses to access Windows drives.

Without WSL metadata support, Linux permission information may not be stored as normal Linux permission metadata on Windows files.

For example:

```bash
ls -l /mnt/c/Users/user/Desktop/id_ed25519
```

The file may appear with permissions:

```text
-rwxrwxrwx
```

OpenSSH considers these permissions too permissive for a private key.

### What Is WSL Metadata?

WSL metadata allows Linux file permissions and other metadata to be stored for files on Windows-mounted drives.

It allows Linux commands such as `chmod` to manage Linux permission bits on those files.

The metadata option can be enabled in `/etc/wsl.conf`.

---

## 9. Practical Exercise: SSH Key-Based Authentication

### Practical Environment

In this experiment, we connect Ubuntu WSL2 to Android Termux using SSH public-key authentication.

The private key is stored directly on the Windows Desktop and accessed from Ubuntu through `/mnt/c/`.

### System Configuration

| Component               | Configuration    |
| ----------------------- | ---------------- |
| Client operating system | Ubuntu on WSL2   |
| Client hostname         | `procoderx`      |
| Remote operating system | Android          |
| Remote SSH application  | Termux OpenSSH   |
| Remote username         | `u0_a311`        |
| Remote IP address       | `192.168.31.155` |
| Remote SSH port         | `8022`           |
| Key algorithm           | Ed25519          |
| Private key location    | Windows Desktop  |
| Private key filename    | `id_ed25519`     |

### Experiment 1 — Verify SSH Password Authentication

Before configuring key-based authentication, we verified that the client could connect to the Termux SSH server using the account password.

Run this command in Ubuntu WSL2:

```bash
ssh -p 8022 u0_a311@192.168.31.155
```

Expected result:

```text
Welcome to Termux

Docs:       https://doc.termux.com
Community:  https://community.termux.com

Working with packages:
 - Search:  pkg search <query>
 - Install: pkg install <package>
 - Upgrade: pkg upgrade
```

**Observe:**

- Ubuntu successfully connected to Android.
- The SSH server was reachable.
- The remote account was `u0_a311`.
- The SSH service was listening on port `8022`.
- Password authentication worked.

Exit the remote session:

```bash
exit
```

### Experiment 2 — Understand the Key Pair Locations

For this experiment, the private key was stored on the Windows Desktop.

Its WSL path was:

```text
/mnt/c/Users/user/Desktop/id_ed25519
```

The corresponding public key must be installed on the Android Termux account in:

```text
~/.ssh/authorized_keys
```

The public key must correspond to the private key used by the client.

**Security rule:**

- Private key: Keep it on the client.
- Public key: Install it on the remote server.
- Never copy or share the private key unnecessarily.

### Experiment 3 — Configure WSL Metadata

When we first attempted SSH authentication using the Windows Desktop private key, OpenSSH rejected it because the file permissions were too permissive.

To understand the issue, we inspected the WSL configuration:

```bash
cat /etc/wsl.conf
```

Initial configuration:

```ini
[boot]
systemd=true

[user]
default=user
```

We edited the file:

```bash
sudo nano /etc/wsl.conf
```

Updated configuration:

```ini
[boot]
systemd=true

[user]
default=user

[automount]
options = "metadata"
```

**Explanation:**

The `[automount]` section configures how WSL mounts Windows drives.

The `metadata` option enables Linux metadata support on Windows-mounted filesystems.

We preserved the existing systemd and default-user settings.

### Experiment 4 — Restart WSL

The updated mount configuration requires WSL to restart.

Open Windows PowerShell and execute:

```powershell
wsl --shutdown
```

This command shuts down running WSL distributions.

Reopen Ubuntu after the shutdown.

### Experiment 5 — Verify Metadata Support

After reopening Ubuntu, we checked how the Windows C: drive was mounted.

```bash
mount | grep ' /mnt/c '
```

Observed output:

```text
C:\ on /mnt/c type 9p (rw,noatime,aname=drvfs;path=C:\;uid=1000;gid=1000;metadata;symlinkroot=/mnt/,cache=0x5,access=client,msize=65536,trans=fd,rfd=6,wfd=6)
```

**Observe:**

The mount output contains:

```text
metadata
```

This confirms that WSL metadata support is enabled for the mounted C: drive.

### Experiment 6 — Inspect Private-Key Permissions

We checked the private-key file permissions:

```bash
ls -l /mnt/c/Users/user/Desktop/id_ed25519
```

Observed output:

```text
-rwxrwxrwx 1 user user 411 Dec 26 11:53 /mnt/c/Users/user/Desktop/id_ed25519
```

The permission value was:

```text
777
```

This means the file was accessible to the owner, group, and others.

OpenSSH rejected the private key because its permissions were too permissive.

### Experiment 7 — Understand the SSH Permission Error

We attempted to connect using the Windows Desktop private key:

```bash
ssh -i /mnt/c/Users/user/Desktop/id_ed25519 -p 8022 u0_a311@192.168.31.155
```

Observed error:

```text
@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@
@         WARNING: UNPROTECTED PRIVATE KEY FILE!          @
@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@
Permissions 0777 for '/mnt/c/Users/user/Desktop/id_ed25519' are too open.
It is required that your private key files are NOT accessible by others.
This private key will be ignored.
Load key "/mnt/c/Users/user/Desktop/id_ed25519": bad permissions
u0_a311@192.168.31.155's password:
```

**Explanation:**

The error did not establish that the key was invalid.

OpenSSH refused to load it because the permissions allowed excessive access.

The important part of the error was:

```text
This private key will be ignored.
```

Therefore, SSH fell back to another available authentication method and requested the remote account password.

### Experiment 8 — Fix Private-Key Permissions

We used `chmod` to restrict access to the private key.

Run:

```bash
chmod 600 /mnt/c/Users/user/Desktop/id_ed25519
```

Now verify:

```bash
ls -l /mnt/c/Users/user/Desktop/id_ed25519
```

Observed output:

```text
-rw------- 1 user user 411 Dec 26 11:53 /mnt/c/Users/user/Desktop/id_ed25519
```

**Observe:**

The permission value changed from:

```text
777
```

to:

```text
600
```

The private key is now readable and writable only by its owner through the Linux permission model.

### Experiment 9 — Connect Using the Private Key

After correcting the permissions, we retried the SSH connection.

Command:

```bash
ssh -i /mnt/c/Users/user/Desktop/id_ed25519 -p 8022 u0_a311@192.168.31.155
```

Observed successful output:

```text
Welcome to Termux

Docs:       https://doc.termux.com
Community:  https://community.termux.com

Working with packages:
 - Search:  pkg search <query>
 - Install: pkg install <package>
 - Upgrade: pkg upgrade

Report issues at https://bugs.termux.com
~ $
```

**Result:**

SSH successfully authenticated the Ubuntu WSL2 client to Android Termux using the private key.

The remote account password was not requested.

This confirmed that:

1. The private key was accessible to OpenSSH.
2. Its file permissions were acceptable.
3. The corresponding public key was authorized on the Termux account.
4. The SSH server successfully verified the client's authentication proof.
5. Public-key authentication was working.

<details>
<summary>Note about the public-key installation</summary>

For public-key authentication to succeed, the matching public key must already be present in the remote account's `~/.ssh/authorized_keys` file.

The successful connection confirms that the remote server accepted the key. The key installation itself is a prerequisite, not something performed by the final SSH command.

</details>

---

## 10. Using SSH Keys with SCP

The same SSH key can also authenticate SCP transfers.

SCP uses SSH for secure remote authentication and transport.

### Upload a File from Windows Desktop to Termux

Run this command in Ubuntu WSL2:

```bash
scp -i /mnt/c/Users/user/Desktop/id_ed25519 \
    -P 8022 \
    /mnt/c/Users/user/Desktop/a.mp4 \
    u0_a311@192.168.31.155:~/
```

**Explanation:**

| Argument         | Purpose                                       |
| ---------------- | --------------------------------------------- |
| `-i`             | Specifies the private key                     |
| Private-key path | Identifies the key used for authentication    |
| `-P 8022`        | Specifies the remote SSH port                 |
| Source path      | File on Windows Desktop, accessed through WSL |
| Destination      | Termux home directory                         |

### Download a File from Termux to Windows Desktop

```bash
scp -i /mnt/c/Users/user/Desktop/id_ed25519 \
    -P 8022 \
    u0_a311@192.168.31.155:~/a.mp4 \
    /mnt/c/Users/user/Desktop/
```

### Important: SSH vs SCP Port Options

| Command | Port Option |
| ------- | ----------- |
| `ssh`   | `-p`        |
| `scp`   | `-P`        |

Linux commands are case-sensitive. Using the wrong option can produce an error.

---

## 11. SSH Key Authentication vs Password Authentication

| Feature                           | Password Authentication                         | Public-Key Authentication                |
| --------------------------------- | ----------------------------------------------- | ---------------------------------------- |
| Authentication method             | Account password                                | Cryptographic signature                  |
| Client credential                 | Password                                        | Private key                              |
| Server requirement                | Password verification                           | Authorized public key                    |
| Password transmitted as plaintext | No, SSH encrypts the session                    | Not required for account authentication  |
| Key management                    | No SSH key pair required                        | Requires a key pair                      |
| Security considerations           | Password strength and reuse                     | Private-key protection and authorization |
| Automation                        | Requires password handling or another mechanism | Suitable for controlled automation       |

### Why Prefer Public-Key Authentication?

Public-key authentication provides several advantages:

- Avoids repeatedly entering the remote account password.
- Supports strong cryptographic authentication.
- Works well with automation and deployment workflows.
- Allows administrators to authorize and revoke individual public keys.
- Reduces dependence on password-based authentication.

However, key-based authentication is only as secure as the protection of the private key and the systems where it is stored.

---

## 12. Troubleshooting

### Problem 1 — Permission Denied or Unprotected Private Key

**Error:**

```text
WARNING: UNPROTECTED PRIVATE KEY FILE!
Permissions 0777 are too open.
```

**Cause:**

The private key has permissions that are too permissive.

**Solution:**

```bash
chmod 600 /path/to/id_ed25519
```

Verify:

```bash
ls -l /path/to/id_ed25519
```

### Problem 2 — WSL Metadata Is Not Enabled

**Cause:**

The Windows-mounted filesystem may not be storing Linux permission metadata.

**Solution:**

Check:

```bash
mount | grep ' /mnt/c '
```

If metadata support is missing, configure `/etc/wsl.conf`:

```ini
[automount]
options = "metadata"
```

Restart WSL from PowerShell:

```powershell
wsl --shutdown
```

Reopen Ubuntu and verify again.

### Problem 3 — SSH Still Requests the Account Password

**Possible causes:**

- The corresponding public key is missing from `authorized_keys`.
- The public key does not match the private key.
- The SSH server cannot access the authorized-keys file.
- The SSH server rejects the key because of file or directory permissions.
- The client is not using the intended private key.

**Check the remote Termux account:**

```bash
ls -la ~/.ssh/
```

Check the authorized keys file:

```bash
cat ~/.ssh/authorized_keys
```

Only inspect or share public keys. Never display or share private-key contents.

### Problem 4 — SSH Cannot Connect to the Remote Host

**Possible causes:**

- The Termux SSH server is not running.
- The remote IP address has changed.
- The SSH port is incorrect.
- The devices are not reachable over the network.
- A firewall is blocking the connection.

Check the SSH server in Termux:

```bash
ss -tln | grep 8022
```

Check connectivity from Ubuntu:

```bash
ping 192.168.31.155
```

A successful ping does not guarantee that the SSH port is reachable. It only tests ICMP connectivity.

---

## 13. Security Best Practices

1. Never share your private key.
2. Keep private-key permissions restrictive.
3. Use a strong passphrase to protect private keys when appropriate.
4. Store private keys in a secure location.
5. Use separate keys for different users, devices, or environments when practical.
6. Remove public keys from `authorized_keys` when access is no longer required.
7. Verify remote server host keys before trusting a new SSH server.
8. Do not disable SSH host-key verification merely to avoid warnings.
9. Never upload private keys to GitHub or other public repositories.
10. Use modern SSH key algorithms such as Ed25519 when supported.

### Important Security Distinction

A private key authenticates the client, while the SSH server's host key helps the client verify the identity of the remote server.

These are different key pairs serving different purposes.

---

## 14. Key Takeaways

1. Public-key cryptography uses a mathematically related public and private key pair.
2. The public key can be shared, but the private key must remain secret.
3. Ed25519 is a modern SSH public-key signature algorithm.
4. SSH supports public-key authentication to establish a user's identity.
5. The client uses its private key to create a signature, and the server verifies it using the authorized public key.
6. The private key is never sent to the SSH server.
7. The remote server stores authorized public keys in `~/.ssh/authorized_keys`.
8. OpenSSH requires restrictive private-key file permissions.
9. Linux permission `600` allows only the file owner to read and write the private key.
10. WSL metadata support allows Linux permission metadata to be maintained on Windows-mounted drives.
11. The `wsl --shutdown` command restarts WSL instances so mount configuration changes can take effect.
12. The `ssh -i` option specifies which private key to use.
13. The same private key can be used for SSH and SCP authentication.
14. Public-key authentication improves convenience and supports secure automation when keys are managed properly.

---

## 15. Further Reading

- [OpenSSH Manual Pages](https://www.openssh.com/manual.html)
- [OpenSSH — ssh-keygen](https://man.openbsd.org/ssh-keygen)
- [OpenSSH — ssh](https://man.openbsd.org/ssh)
- [OpenSSH — authorized_keys](https://man.openbsd.org/sshd)
- [Microsoft Learn — Advanced Settings Configuration in WSL](https://learn.microsoft.com/en-us/windows/wsl/wsl-config)
- [Microsoft Learn — WSL File Permissions](https://learn.microsoft.com/en-us/windows/wsl/file-permissions)
- [RFC 8032 — Edwards-Curve Digital Signature Algorithm (EdDSA)](https://www.rfc-editor.org/rfc/rfc8032)

---

## Developer / Website Links

- Website: https://procoderx.com
- Website: https://procodrr.com
- GitHub: https://github.com/theprocoderx
