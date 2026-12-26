# Lesson 37 — Connecting to Multiple SSH Servers

## 1. Introduction

SSH (Secure Shell) allows us to securely connect to remote computers over a network.

In real-world development and system administration, we often need to connect to multiple remote servers, such as:

- Local development machines.
- Remote Linux servers.
- Cloud servers.
- Production servers.
- Virtual machines.

Instead of remembering the IP address, username, port number, and private-key path for every server, SSH provides a configuration file that allows us to define reusable host aliases.

In this lesson, we configure multiple SSH servers using a single SSH client configuration file.

We use Ubuntu running inside WSL2 as our SSH client and configure connections to:

1. Android Termux running an SSH server.
2. An AWS EC2 instance running an SSH server.

### Learning Objectives

By the end of this lesson, you will understand:

- How to connect to multiple SSH servers.
- What the SSH client configuration file is.
- How to configure multiple SSH host aliases.
- How to specify different usernames and port numbers.
- How to use different private keys for different servers.
- How to connect using SSH aliases.
- How to transfer files between multiple SSH systems using SCP.
- How SSH configuration simplifies remote server management.

---

## 2. What Is an SSH Client?

An SSH client is software that initiates a secure connection to a remote SSH server.

For example, Ubuntu WSL2 acts as our SSH client.

We use the following command to connect to a remote machine:

```bash
ssh username@hostname
```

Example:

```bash
ssh u0_a311@192.168.31.155
```

When connecting to a server with a non-default SSH port:

```bash
ssh -p 8022 u0_a311@192.168.31.155
```

### SSH Client vs SSH Server

| SSH Client                     | SSH Server                     |
| ------------------------------ | ------------------------------ |
| Initiates the connection       | Accepts incoming connections   |
| Runs the `ssh` command         | Runs an SSH server service     |
| Stores client private keys     | Stores authorized public keys  |
| Verifies the server's host key | Verifies client authentication |
| Example: Ubuntu WSL2           | Example: Android Termux        |

---

## 3. Why Connect to Multiple SSH Servers?

Suppose we regularly work with two remote systems:

**Server 1 — Android Termux**

```text
IP Address: 192.168.31.155
Username:   u0_a311
Port:       8022
Private Key: ~/.ssh/local_key
```

**Server 2 — AWS EC2**

```text
Public IP:  65.2.122.85
Username:   ubuntu
Port:       22
Private Key: ~/.ssh/aws-key
```

Without SSH configuration, we need to remember and enter the complete connection details every time.

For example:

```bash
ssh -i ~/.ssh/local_key -p 8022 u0_a311@192.168.31.155
```

For AWS:

```bash
ssh -i ~/.ssh/aws-key ubuntu@65.2.122.85
```

These commands work, but remembering all connection details becomes inconvenient when managing multiple servers.

SSH configuration solves this problem.

---

## 4. What Is the SSH Config File?

The SSH client configuration file allows us to define connection settings for different remote hosts.

Its default user-specific location on Linux is:

```text
~/.ssh/config
```

For our Ubuntu WSL2 environment:

```text
/home/user/.ssh/config
```

We can define multiple hosts in the same file.

Each host can have its own:

- Host alias.
- IP address or hostname.
- Username.
- SSH port.
- Private-key path.
- Other SSH client options.

### Basic SSH Configuration Structure

```sshconfig
Host server-alias
    HostName server-ip-or-domain
    User username
    Port port-number
    IdentityFile /path/to/private-key
```

### Understanding the Directives

| Directive      | Purpose                                           |
| -------------- | ------------------------------------------------- |
| `Host`         | Defines an alias or pattern for a host            |
| `HostName`     | Specifies the actual IP address or domain name    |
| `User`         | Specifies the remote username                     |
| `Port`         | Specifies the remote SSH server port              |
| `IdentityFile` | Specifies the private key used for authentication |

**Important:** `Host` is the alias used in your SSH command. `HostName` is the actual address of the remote server.

---

## 5. Understanding the Host Alias

A host alias is a convenient name that represents a remote SSH server configuration.

For example:

```sshconfig
Host local-server
    HostName 192.168.31.155
    User u0_a311
    Port 8022
    IdentityFile ~/.ssh/local_key
```

Here:

- `local-server` is the alias.
- `192.168.31.155` is the actual Android IP address.
- `u0_a311` is the Termux username.
- `8022` is the Termux SSH port.
- `~/.ssh/local_key` is the private-key path.

Instead of writing the complete SSH command:

```bash
ssh -i ~/.ssh/local_key -p 8022 u0_a311@192.168.31.155
```

We can simply execute:

```bash
ssh local-server
```

SSH reads the configuration file and automatically applies the specified settings.

---

## 6. Configuring Multiple SSH Servers

We can define multiple `Host` sections in the same configuration file.

Each section represents a different remote server.

For our practical, we configure two servers:

1. `local-server` — Android Termux.
2. `aws-server` — AWS EC2.

### Our SSH Configuration

Open the SSH configuration file in Ubuntu:

```bash
nano ~/.ssh/config
```

Add the following configuration:

```sshconfig
Host local-server
    HostName 192.168.31.155
    User u0_a311
    Port 8022
    IdentityFile ~/.ssh/local_key

Host aws-server
    HostName 65.2.122.85
    User ubuntu
    IdentityFile ~/.ssh/aws-key
```

Save the file.

### Explanation of the Configuration

**Local Termux server:**

```sshconfig
Host local-server
    HostName 192.168.31.155
    User u0_a311
    Port 8022
    IdentityFile ~/.ssh/local_key
```

This configuration tells SSH to:

- Use `local-server` as the connection alias.
- Connect to Android at `192.168.31.155`.
- Authenticate as `u0_a311`.
- Use port `8022`.
- Authenticate using `~/.ssh/local_key`.

**AWS EC2 server:**

```sshconfig
Host aws-server
    HostName 65.2.122.85
    User ubuntu
    IdentityFile ~/.ssh/aws-key
```

This configuration tells SSH to:

- Use `aws-server` as the connection alias.
- Connect to AWS at `65.2.122.85`.
- Authenticate as `ubuntu`.
- Use the default SSH port `22`.
- Authenticate using `~/.ssh/aws-key`.

Because no `Port` directive is specified, SSH uses its default port `22`.

**Important:** The AWS configuration assumes that the EC2 instance uses the Ubuntu account, accepts SSH connections on port 22, and has the corresponding public key authorized.

---

## 7. Understanding Different Private Keys

In our practical, each remote server uses a different private key.

```text
Ubuntu WSL2
|
+-- ~/.ssh/
    |
    +-- config
    |
    +-- local_key
    |
    +-- aws-key
```

### Why Use Different Private Keys?

Using separate private keys for different servers provides better access isolation.

For example:

| Server         | Private Key |
| -------------- | ----------- |
| Android Termux | `local_key` |
| AWS EC2        | `aws-key`   |

If one key is compromised, the other server's authentication credential does not automatically become compromised.

### Check Private-Key Permissions

Run:

```bash
ls -l ~/.ssh/
```

Private keys should have restrictive permissions.

Apply:

```bash
chmod 600 ~/.ssh/local_key
chmod 600 ~/.ssh/aws-key
```

The SSH configuration file should also be protected:

```bash
chmod 600 ~/.ssh/config
```

The `.ssh` directory should have:

```bash
chmod 700 ~/.ssh
```

Expected private-key permissions:

```text
-rw------- 1 user user ... local_key
-rw------- 1 user user ... aws-key
```

**Security note:** Never upload private keys to GitHub or share them publicly.

---

## 8. Connecting to the First SSH Server — Android Termux

Our first server is Android Termux.

### Server Configuration

| Property    | Value              |
| ----------- | ------------------ |
| Host alias  | `local-server`     |
| HostName    | `192.168.31.155`   |
| Username    | `u0_a311`          |
| SSH port    | `8022`             |
| Private key | `~/.ssh/local_key` |

### Connect Using the Alias

Run in Ubuntu:

```bash
ssh local-server
```

Expected output:

```text
Welcome to Termux

Docs:       https://doc.termux.com
Community:  https://community.termux.com

Working with packages:
 - Search:  pkg search <query>
 - Install: pkg install <package>
 - Upgrade: pkg upgrade
```

This confirms that Ubuntu successfully connected to the Termux SSH server.

Exit the remote session:

```bash
exit
```

---

## 9. Connecting to the Second SSH Server — AWS EC2

Our second configured server is an AWS EC2 instance.

### Server Configuration

| Property    | Value            |
| ----------- | ---------------- |
| Host alias  | `aws-server`     |
| HostName    | `65.2.122.85`    |
| Username    | `ubuntu`         |
| SSH port    | `22`             |
| Private key | `~/.ssh/aws-key` |

### Connect Using the Alias

Run:

```bash
ssh aws-server
```

SSH automatically reads the AWS configuration and uses the specified private key.

**Prerequisites for a successful connection:**

1. The EC2 instance must be running.
2. The public IP address must be correct and reachable.
3. The SSH security group rule must permit inbound TCP traffic on port `22` from your client IP.
4. The `aws-key` private key must correspond to the public key associated with the EC2 instance.
5. The `ubuntu` account must exist and permit SSH authentication.

If these conditions are satisfied, SSH should establish the connection.

---

## 10. Connecting to Multiple Servers

Once both host entries are configured, we can connect to either server using its alias.

### Connect to Android Termux

```bash
ssh local-server
```

### Connect to AWS EC2

```bash
ssh aws-server
```

### Comparison

| Feature            | Local Server       | AWS Server       |
| ------------------ | ------------------ | ---------------- |
| Alias              | `local-server`     | `aws-server`     |
| Address            | `192.168.31.155`   | `65.2.122.85`    |
| Username           | `u0_a311`          | `ubuntu`         |
| Port               | `8022`             | `22`             |
| Private key        | `local_key`        | `aws-key`        |
| Connection command | `ssh local-server` | `ssh aws-server` |

The SSH client automatically selects the appropriate connection settings based on the alias.

---

## 11. Understanding the Default SSH Port

SSH uses TCP port `22` by default.

However, an SSH server can listen on a different port.

In our practical:

- Termux uses port `8022`.
- AWS EC2 uses port `22`.

That is why we explicitly configured the Termux port:

```sshconfig
Port 8022
```

We did not need to specify the AWS port because it uses the default:

```text
22
```

If the AWS SSH server uses a custom port, we can add:

```sshconfig
Port 2222
```

The configured port must match the port on which the remote SSH server is listening.

---

## 12. Using SCP with Multiple SSH Servers

SCP (Secure Copy Protocol/command) allows us to transfer files between local and remote systems using SSH-based secure transport.

One advantage of SSH configuration is that SCP can also use the host aliases.

We do not need to repeatedly specify the IP address, username, port, and private-key path.

### A. Ubuntu to Termux

Upload a file:

```bash
scp app.js local-server:~/
```

Source:

```text
Ubuntu WSL2: app.js
```

Destination:

```text
Android Termux: ~/
```

### B. Termux to Ubuntu

Download a file:

```bash
scp local-server:~/app.js ~/
```

Source:

```text
Android Termux: ~/app.js
```

Destination:

```text
Ubuntu WSL2: ~/
```

### C. Windows Desktop to Termux

Upload a Windows Desktop file through WSL:

```bash
scp /mnt/c/Users/user/Desktop/app.js local-server:~/
```

### D. Termux to Windows Desktop

Download a Termux file directly to Windows:

```bash
scp local-server:~/app.js /mnt/c/Users/user/Desktop/
```

### E. Ubuntu to AWS EC2

Upload a file to AWS:

```bash
scp app.js aws-server:~/
```

### F. AWS EC2 to Ubuntu

Download a file from AWS:

```bash
scp aws-server:~/app.js ~/
```

### SCP Command Reference

| Direction        | Command                                                |
| ---------------- | ------------------------------------------------------ |
| Ubuntu → Termux  | `scp app.js local-server:~/`                           |
| Termux → Ubuntu  | `scp local-server:~/app.js ~/`                         |
| Windows → Termux | `scp /mnt/c/Users/user/Desktop/app.js local-server:~/` |
| Termux → Windows | `scp local-server:~/app.js /mnt/c/Users/user/Desktop/` |
| Ubuntu → AWS     | `scp app.js aws-server:~/`                             |
| AWS → Ubuntu     | `scp aws-server:~/app.js ~/`                           |

**Important:** Execute these commands from Ubuntu because the host aliases and private keys are configured in Ubuntu's SSH client configuration.

The first path is always the source, and the second path is always the destination.

---

## 13. Understanding Where SSH Configuration Is Stored

SSH configuration belongs to the SSH client user account.

In our practical:

```text
Ubuntu WSL2
|
+-- /home/user/
    |
    +-- .ssh/
        |
        +-- config
        |
        +-- local_key
        |
        +-- aws-key
```

The SSH configuration file is:

```bash
~/.ssh/config
```

When we execute:

```bash
ssh local-server
```

Ubuntu reads its own SSH configuration file.

It does not automatically read the SSH configuration file from Android Termux or AWS.

### Important Concept

If we execute the following command inside Android Termux:

```bash
scp app.js local-server:~/
```

It may fail with:

```text
ssh: Could not resolve hostname local-server:
No address associated with hostname
```

**Why?**

Because `local-server` is an alias configured in Ubuntu's SSH configuration file, not in Termux.

The machine initiating the SSH or SCP connection must have the appropriate client configuration and access to the required private key.

---

## 14. Inspecting the Effective SSH Configuration

SSH provides the `-G` option to display the configuration after applying its settings.

For example:

```bash
ssh -G local-server
```

This displays the effective SSH configuration for the alias.

To display only important connection properties:

```bash
ssh -G local-server | grep -E '^(hostname|user|port|identityfile) '
```

Expected values:

```text
hostname 192.168.31.155
user u0_a311
port 8022
identityfile ~/.ssh/local_key
```

For AWS:

```bash
ssh -G aws-server | grep -E '^(hostname|user|port|identityfile) '
```

Expected values:

```text
hostname 65.2.122.85
user ubuntu
port 22
identityfile ~/.ssh/aws-key
```

This helps verify that SSH is using the intended settings.

---

## 15. Troubleshooting

### Problem 1 — Could Not Resolve Hostname

Example:

```text
ssh: Could not resolve hostname local-server:
No address associated with hostname
```

**Possible cause:**

The host alias is not defined in the SSH configuration file used by the current SSH client.

**Solution:**

Check the configuration:

```bash
cat ~/.ssh/config
```

Make sure the alias is correctly defined:

```sshconfig
Host local-server
    HostName 192.168.31.155
    User u0_a311
    Port 8022
    IdentityFile ~/.ssh/local_key
```

Also make sure you are executing the command from Ubuntu.

### Problem 2 — Unprotected Private Key File

Example:

```text
WARNING: UNPROTECTED PRIVATE KEY FILE!
Permissions 0644 are too open.
```

**Cause:**

The private key has permissions that are too permissive.

**Solution:**

```bash
chmod 600 ~/.ssh/local_key
chmod 600 ~/.ssh/aws-key
```

### Problem 3 — Permission Denied (Publickey)

Example:

```text
Permission denied (publickey).
```

**Possible causes:**

- Incorrect private key.
- Corresponding public key is not authorized.
- Incorrect remote username.
- Wrong SSH server configuration.
- Incorrect private-key path.

**Solution:**

Verify the host configuration and confirm that the corresponding public key is authorized on the remote server.

### Problem 4 — Connection Timed Out

**Possible causes:**

- Remote server is offline.
- Incorrect IP address.
- Incorrect port.
- Firewall restrictions.
- AWS security group does not allow inbound SSH traffic.

**Solution:**

Check network connectivity and confirm that the remote SSH port is reachable.

For AWS, verify the security group and network configuration.

### Problem 5 — Termux IP Address Changes

**Cause:**

The Android device may receive a different private IP address from the router after reconnecting to Wi-Fi or renewing its DHCP lease.

**Solution:**

Update the `HostName` value in:

```bash
nano ~/.ssh/config
```

Example:

```sshconfig
Host local-server
    HostName NEW_ANDROID_IP
    User u0_a311
    Port 8022
    IdentityFile ~/.ssh/local_key
```

Save the configuration and reconnect.

---

## 16. Security Best Practices

1. Use separate SSH keys for different servers when practical.
2. Never share private keys.
3. Protect private keys with restrictive permissions.
4. Use a strong passphrase for sensitive private keys.
5. Keep the SSH configuration file readable and organized.
6. Verify server host keys before trusting new servers.
7. Use firewall rules to restrict SSH access.
8. For cloud servers, restrict inbound SSH access to trusted IP addresses where practical.
9. Remove obsolete public keys from `authorized_keys`.
10. Never commit private keys to Git repositories.
11. Avoid disabling host-key verification to bypass connection warnings.
12. Use descriptive aliases such as `local-server`, `aws-server`, and `production-server`.

---

## 17. Key Takeaways

1. SSH allows secure remote access to multiple computers and servers.
2. An SSH client initiates a connection to an SSH server.
3. The SSH client configuration file is normally located at `~/.ssh/config`.
4. The `Host` directive defines a reusable alias.
5. The `HostName` directive specifies the actual server IP address or domain.
6. The `User` directive specifies the remote account.
7. The `Port` directive specifies the remote SSH server port.
8. The `IdentityFile` directive specifies the private key used for authentication.
9. Multiple SSH server configurations can be stored in one file.
10. Different servers can use different private keys and ports.
11. SSH aliases simplify connection commands.
12. SCP can also use SSH host aliases.
13. SSH configuration belongs to the SSH client user account.
14. The client initiating the SCP connection determines which SSH configuration is used.
15. `ssh -G` helps inspect the effective SSH configuration.
16. SSH normally uses TCP port `22`, but servers can use custom ports.

---

## 18. Knowledge Check

1. What is an SSH client, and what is its responsibility?

   **Answer:** An SSH client is software that initiates a secure connection to a remote SSH server. It handles connection establishment, server host-key verification, and client authentication.

2. Why might a developer need to connect to multiple SSH servers?

   **Answer:** Developers and system administrators often work with multiple remote systems, such as local machines, cloud servers, development environments, and production servers. SSH allows secure remote access to these systems.

3. What is the SSH client configuration file?

   **Answer:** The SSH client configuration file stores reusable connection settings for remote SSH servers, including aliases, IP addresses, usernames, ports, and private-key paths.

4. Where is the user-specific SSH configuration file located in Ubuntu?

   **Answer:** It is located at:

   ```text
   ~/.ssh/config
   ```

5. What is the purpose of the `Host` directive?

   **Answer:** The `Host` directive defines an alias or pattern that identifies a particular SSH connection configuration.

6. What is the difference between `Host` and `HostName`?

   **Answer:** `Host` defines the alias used in SSH commands, whereas `HostName` specifies the actual IP address or domain name of the remote server.

7. What is the purpose of the `User` directive?

   **Answer:** The `User` directive specifies the username used to authenticate to the remote SSH server.

8. What is the purpose of the `Port` directive?

   **Answer:** The `Port` directive specifies the TCP port on which the remote SSH server is listening.

9. What is the default SSH port?

   **Answer:** The default SSH port is TCP port `22`.

10. Why did we configure port `8022` for Android Termux?

    **Answer:** Our Termux SSH server listens on port `8022`, so we must specify that port instead of the default SSH port `22`.

11. What is the purpose of the `IdentityFile` directive?

    **Answer:** It specifies the private-key file that the SSH client should use for authentication.

12. Can we configure multiple SSH servers in a single SSH configuration file?

    **Answer:** Yes. We can define multiple `Host` sections in `~/.ssh/config`, with each section containing its own connection settings.

13. What is the difference between the `local-server` and `aws-server` aliases in our practical?

    **Answer:** `local-server` represents the Android Termux SSH server, while `aws-server` represents the AWS EC2 instance. They have different IP addresses, usernames, and private keys.

14. Why did we use different private keys for Android Termux and AWS EC2?

    **Answer:** Separate private keys provide better access isolation. If one key is compromised, the other server's authentication credential is not automatically compromised.

15. How can we connect to Android Termux using the SSH alias?

    **Answer:** Execute:

    ```bash
    ssh local-server
    ```

16. How can we connect to AWS EC2 using the SSH alias?

    **Answer:** Execute:

    ```bash
    ssh aws-server
    ```

17. Why don't we need to specify the IP address, username, and private-key path every time?

    **Answer:** SSH reads the corresponding host configuration from `~/.ssh/config` and automatically applies the configured connection settings.

18. Can SCP use the host aliases defined in the SSH configuration file?

    **Answer:** Yes. SCP can use SSH aliases and automatically apply their configured host address, username, port, and identity file.

19. How can we transfer a file from Ubuntu to Android Termux?

    **Answer:** Execute this command from Ubuntu:

    ```bash
    scp app.js local-server:~/
    ```

20. How can we download a file from Android Termux to Ubuntu?

    **Answer:** Execute this command from Ubuntu:

    ```bash
    scp local-server:~/app.js ~/
    ```

21. How can we upload a file from Ubuntu to AWS EC2?

    **Answer:** Execute:

    ```bash
    scp app.js aws-server:~/
    ```

22. How can we download a file from AWS EC2 to Ubuntu?

    **Answer:** Execute:

    ```bash
    scp aws-server:~/app.js ~/
    ```

23. Why did the `local-server` alias fail when we executed SCP inside Android Termux?

    **Answer:** The alias was configured in Ubuntu's `~/.ssh/config`, not in Termux's SSH client configuration. SSH aliases are local to the client configuration that defines them.

24. From which machine should we execute SCP commands in our practical?

    **Answer:** We execute them from Ubuntu WSL2 because Ubuntu contains the SSH configuration file and private keys for both remote server connections.

25. What is the purpose of the `ssh -G` command?

    **Answer:** The `ssh -G` command displays the effective SSH configuration after applying the configured options for a particular host.

26. Why should private-key permissions be restricted?

    **Answer:** Restrictive permissions prevent unauthorized local users from reading private keys. OpenSSH may reject private keys that have excessively permissive permissions.

27. What does the command `chmod 600 ~/.ssh/local_key` do?

    **Answer:** It gives the file owner read and write permissions and removes all permissions from the group and others.

28. What happens if the Android device receives a different IP address?

    **Answer:** The `HostName` value for `local-server` must be updated in the SSH configuration file to reflect the device's new IP address.

29. Does configuring an SSH alias guarantee that the remote server is reachable?

    **Answer:** No. The alias only stores connection settings. The remote server must still be online, reachable, listening on the configured port, and correctly configured for authentication.

30. What is the difference between SSH client authentication and SSH server authentication?

    **Answer:** Client authentication verifies the identity of the user connecting to the server, whereas server authentication allows the client to verify the identity of the remote SSH server using its host key.

---

## 19. Next Lesson

Continue with the next topic in the networking curriculum.

**Learning direction:**

- Explore advanced SSH configuration.
- Understand SSH authentication and secure remote access.
- Perform additional practical experiments with remote servers.
