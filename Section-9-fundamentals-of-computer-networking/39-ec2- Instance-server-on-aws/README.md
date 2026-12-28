# 39. Creating an EC2 Instance (Virtual Server) on AWS

## Overview

Amazon Elastic Compute Cloud (Amazon EC2) is a cloud computing service that allows us to create and manage virtual servers called **EC2 instances**.

In this practical experiment, we explored how to create an EC2 instance, configure network access, connect to the virtual server using SSH, host a web server, and understand the behavior of public IP addresses and Elastic IP addresses.

We also explored resource cleanup to avoid unnecessary resource consumption and preserve our AWS Free Plan credits.

## Learning Objectives

- Understand Amazon EC2 and virtual server instances.
- Create an EC2 instance using eligible Free Plan resources.
- Understand AMIs and instance types.
- Generate and configure an SSH key pair.
- Configure security groups and inbound/outbound rules.
- Connect to an EC2 instance using SSH.
- Understand public IPv4 and IPv6 addresses.
- Run and access a web server on an EC2 instance.
- Understand how public IP addresses behave when an instance is stopped and restarted.
- Understand Elastic IP addresses and their billing implications.
- Safely release unused resources and terminate an EC2 instance.

## 1. What is Amazon EC2?

Amazon EC2 (Elastic Compute Cloud) is an AWS service that provides scalable virtual computing resources.

Instead of purchasing and maintaining a physical server, we can launch a virtual server in the AWS cloud and access it remotely.

An EC2 instance provides resources such as:

- Virtual CPU (vCPU)
- RAM
- Storage
- Operating system
- Network connectivity

### EC2 Instance Architecture

```text
              Developer / Client
                      |
                      |
                   Internet
                      |
                      |
               Public IP Address
                      |
                      |
              Security Group
                      |
                      |
                EC2 Instance
                      |
             -------------------
             |                 |
           SSH (22)          HTTP (80)
             |                 |
        Remote Access      Web Server
```

## 2. Creating an EC2 Instance

We explored the EC2 instance creation workflow through the AWS Management Console.

During instance configuration, we selected the following settings:

1. **Name:** Assigned a name to identify the instance.
2. **AMI (Amazon Machine Image):** Selected an operating system image.
3. **Instance Type:** Selected an instance type eligible for the applicable Free Plan.
4. **Key Pair:** Created an SSH key pair for secure remote authentication.
5. **Network Settings:** Configured security group rules.
6. **Storage:** Reviewed the root volume configuration.
7. **Launch Instance:** Created the virtual server.

**Important:** Free Plan eligibility depends on the current AWS plan, service limits, and selected configuration. Always review the estimated costs before launching resources.

## 3. Understanding SSH Key Pairs

An SSH key pair provides a secure authentication mechanism for connecting to an EC2 instance.

It consists of two keys:

| Key | Purpose |
|---|---|
| Private Key | Stored securely on the client machine and used for authentication. |
| Public Key | Associated with the EC2 instance for verifying the client. |

During instance creation, AWS allows us to create or select a key pair.

For Linux instances, the downloaded private key commonly uses the `.pem` extension.

**Security considerations:**

- Never share your private key.
- Do not upload private keys to GitHub.
- Restrict private key file permissions.
- Keep a secure backup of your private key.

## 4. Configuring Security Groups

A security group acts as a virtual firewall that controls network traffic associated with an EC2 instance.

It contains two types of rules:

### Inbound Rules

Inbound rules control incoming connections to the instance.

For our experiment, we considered:

| Type | Protocol | Port | Purpose |
|---|---|---:|---|
| SSH | TCP | 22 | Remote server access |
| HTTP | TCP | 80 | Web server access |

SSH access should ideally be restricted to the developer's trusted public IP address rather than allowing access from anywhere.

### Outbound Rules

Outbound rules control connections initiated by the instance toward external destinations.

For example, outbound traffic allows the instance to communicate with external services, download packages, and access other network resources.

**Important:** Security groups are stateful. Return traffic for permitted connections is automatically allowed.

## 5. Connecting to an EC2 Instance Using SSH

After launching the instance, we connected to it using SSH.

We first explored the browser-based terminal available through the AWS Console.

We also studied connecting from a local terminal using the downloaded private key.

Example SSH command:

```bash
ssh -i "path/to/private-key.pem" ec2-user@PUBLIC_IP_ADDRESS
```

The username depends on the selected AMI.

Common examples:

| Operating System | Default Username |
|---|---|
| Amazon Linux | `ec2-user` |
| Ubuntu | `ubuntu` |
| Debian | `admin` (commonly) |

### Understanding the SSH Command

| Option | Description |
|---|---|
| `ssh` | Starts an SSH connection. |
| `-i` | Specifies the identity/private key file. |
| Private Key Path | Location of the private key. |
| Username | Operating-system account on the instance. |
| Public IP | Public IPv4 address of the EC2 instance. |

## 6. Running a Web Server on EC2

After connecting to the instance, we explored running a web server.

The server listens on a configured port and accepts incoming HTTP requests.

For example, a Node.js application can listen on port `3000`:

```javascript
const http = require('node:http');

const server = http.createServer((req, res) => {
  res.writeHead(200, {
    'Content-Type': 'text/plain',
  });

  res.end('Hello from AWS EC2!');
});

server.listen(3000, '0.0.0.0', () => {
  console.log('Server running on port 3000');
});
```

To access this application externally, the EC2 security group's inbound rules must allow TCP traffic on port `3000`.

The application can then be accessed through:

```text
http://PUBLIC_IP_ADDRESS:3000
```

**Note:** The application must be running, and the instance must have the necessary network configuration for external access.

## 7. Understanding Public IPv4 and IPv6 Addresses

During the experiment, we observed that an EC2 instance can have public IPv4 and IPv6 addresses, depending on its network configuration.

### Public IPv4 Address

A public IPv4 address allows external clients to communicate with an instance over the internet, provided that routing and security rules permit the connection.

By default, an automatically assigned public IPv4 address is generally released when an instance is stopped or terminated.

When the instance is started again, it can receive a different public IPv4 address.

### Public IPv6 Address

An IPv6 address can be assigned to an instance when its subnet and network interface are configured for IPv6.

Unlike automatically assigned public IPv4 addresses, an IPv6 address is generally associated with the instance's network interface and can remain unchanged across stop/start operations.

Actual address behavior depends on the network configuration.

## 8. Configuring SSH Client Settings

We also explored the SSH client configuration file.

The SSH configuration file allows us to define reusable connection settings instead of repeatedly entering the complete SSH command.

The configuration file is commonly located at:

```text
~/.ssh/config
```

Example:

```sshconfig
Host aws-server
    HostName PUBLIC_IP_ADDRESS
    User ec2-user
    IdentityFile ~/.ssh/aws-server.pem
    IdentitiesOnly yes
```

After configuring the host, we can connect using:

```bash
ssh aws-server
```

This makes repeated SSH connections easier to manage.

**Note:** If the automatically assigned public IPv4 address changes, the `HostName` value must be updated.

## 9. Understanding the Public IP Address Problem

During our experiment, we observed the following behavior:

1. We launched an EC2 instance.
2. AWS automatically assigned a public IPv4 address.
3. We connected to the instance using SSH.
4. We stopped the instance.
5. We started the instance again.
6. The automatically assigned public IPv4 address changed.

This creates a problem when an SSH configuration file or application configuration depends on the previous public IP address.

For example:

```sshconfig
Host aws-server
    HostName OLD_PUBLIC_IP_ADDRESS
    User ec2-user
    IdentityFile ~/.ssh/aws-server.pem
```

After restarting the instance, the old IP address may no longer work.

We therefore explored Elastic IP addresses.

## 10. Understanding Elastic IP Addresses

An Elastic IP address is a static public IPv4 address provided by AWS.

It can be associated with an EC2 instance or network interface.

Unlike an automatically assigned public IPv4 address, an Elastic IP address remains allocated to your AWS account until it is released.

### Why Use an Elastic IP?

- Provides a static public IPv4 address.
- Avoids updating SSH configuration whenever an instance is restarted.
- Provides a consistent endpoint for applications.
- Can be reassociated with another supported resource when required.

### Elastic IP Workflow

```text
Allocate Elastic IP
        |
        |
Associate with EC2 Instance
        |
        |
Use Static Public IPv4
        |
        |
Disassociate When No Longer Needed
        |
        |
Release Elastic IP
```

### Important Billing Consideration

Elastic IP addresses are not automatically free simply because an EC2 instance is stopped.

AWS charges for public IPv4 addresses under its applicable public IPv4 pricing policy. Charges can depend on allocation and usage conditions.

Therefore, an unused Elastic IP should be released.

**Important distinction:**

- **Disassociate:** Removes the association between the Elastic IP and the resource.
- **Release:** Returns the Elastic IP to AWS and stops future charges associated with that allocation.

Disassociation alone does not release the address.

## 11. Cleaning Up AWS Resources

After completing the experiment, we focused on resource cleanup.

This is important because AWS resources can continue generating costs even when we are not actively using them.

Our cleanup workflow was:

### Step 1: Disassociate Elastic IP

If an Elastic IP is associated with an EC2 instance, disassociate it first.

### Step 2: Release Elastic IP

Release the Elastic IP so that it is no longer allocated to the AWS account.

### Step 3: Terminate EC2 Instance

Terminate the EC2 instance when it is no longer required.

Termination permanently deletes the instance's compute environment.

**Note:** EBS volumes, snapshots, and other separately retained resources may remain after instance termination, depending on their configuration. Review them separately.

### Step 4: Verify Resource Cleanup

Check the following:

- EC2 instances
- Elastic IP addresses
- EBS volumes
- EBS snapshots
- Security groups
- Other resources created during the experiment

Not every resource necessarily incurs a charge, but unused resources should be reviewed.

## 12. Key Observations

| Observation | Explanation |
|---|---|
| EC2 provides a virtual server. | It provides cloud-based computing resources. |
| SSH uses key-based authentication. | The private key authenticates the client. |
| Security groups control network traffic. | Inbound and outbound rules define permitted traffic. |
| Public IPv4 can change after stop/start. | Automatically assigned public IPv4 addresses are not permanent. |
| SSH configuration simplifies connections. | Host aliases store reusable connection settings. |
| Elastic IP provides a static IPv4 address. | It remains allocated until released. |
| Stopping an instance does not release an Elastic IP. | The address remains allocated independently. |
| Terminating an instance removes its compute environment. | Separately retained resources may still exist. |
| Resource cleanup matters. | Unused resources can generate ongoing costs. |

## 13. Important AWS Concepts

| Concept | Description |
|---|---|
| EC2 | AWS virtual computing service. |
| Instance | A virtual server running in AWS. |
| AMI | A template used to launch EC2 instances. |
| Instance Type | Defines the compute resources available to an instance. |
| Key Pair | Public/private key combination used for SSH authentication. |
| Security Group | Stateful virtual firewall for network traffic. |
| Inbound Rule | Controls incoming traffic. |
| Outbound Rule | Controls outgoing traffic. |
| Public IPv4 | Internet-routable IPv4 address. |
| IPv6 | Internet Protocol version 6 address. |
| SSH | Secure remote administration protocol. |
| Elastic IP | Static public IPv4 address allocated to an AWS account. |
| EBS | Persistent block storage for EC2 instances. |
| Terminate | Permanently remove an EC2 instance. |

## 14. Knowledge Check

1. What is Amazon EC2?
2. What is an EC2 instance?
3. What is the purpose of an AMI?
4. What is an instance type?
5. What is an SSH key pair?
6. What is the difference between a public key and a private key?
7. Why should we never share a private SSH key?
8. What is the purpose of an EC2 security group?
9. What is the difference between inbound and outbound rules?
10. Which port is commonly used by SSH?
11. Which port is commonly used by HTTP?
12. Why must an application's port be allowed in the security group?
13. What is the purpose of a public IPv4 address?
14. Why can an automatically assigned public IPv4 address change after stopping and starting an instance?
15. What is the purpose of the SSH configuration file?
16. What is an Elastic IP address?
17. How does an Elastic IP differ from an automatically assigned public IPv4 address?
18. What is the difference between disassociating and releasing an Elastic IP?
19. Why can an Elastic IP generate charges?
20. What is the difference between stopping and terminating an EC2 instance?
21. Why should we check EBS volumes and snapshots after terminating an instance?
22. Why is resource cleanup important when using AWS Free Plan credits?

## Conclusion

In this experiment, we explored how Amazon EC2 provides virtual servers in the cloud and how to access them remotely using SSH.

We learned how to configure SSH key pairs, security groups, and web server connectivity. We also observed the behavior of automatically assigned public IP addresses and explored Elastic IP addresses as a solution for maintaining a static public IPv4 address.

Finally, we studied the importance of releasing unused Elastic IP addresses and cleaning up EC2-related resources to avoid unnecessary AWS costs.

This experiment connected our existing networking knowledge, including TCP, IP addressing, SSH, ports, and firewall rules, with practical cloud infrastructure management.

**Key Takeaway:** Creating a cloud server is only one part of working with AWS. Understanding networking, access control, IP address management, billing, and resource cleanup is equally important.