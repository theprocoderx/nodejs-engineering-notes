## 14. Knowledge Check

### 1. What is Amazon EC2?

Amazon EC2 (Elastic Compute Cloud) is an AWS service that provides scalable virtual computing resources in the cloud. It allows users to create and manage virtual servers without purchasing or maintaining physical hardware.

### 2. What is an EC2 instance?

An EC2 instance is a virtual server running in Amazon EC2. It provides computing resources such as CPU, RAM, storage, and networking to run applications and services.

### 3. What is the purpose of an AMI?

An AMI (Amazon Machine Image) is a template used to launch EC2 instances. It contains the information required to configure an instance, including an operating system and potentially preinstalled software and configuration.

### 4. What is an instance type?

An instance type defines the hardware resources available to an EC2 instance, including virtual CPUs, memory, storage capabilities, and network performance.

### 5. What is an SSH key pair?

An SSH key pair is a combination of two cryptographic keys used for secure authentication when connecting to an EC2 instance:

- **Public Key:** Associated with the EC2 instance.
- **Private Key:** Stored securely on the client machine and used to authenticate the connection.

### 6. What is the difference between a public key and a private key?

- **Public Key:** Can be shared and is used by the server to verify the client's authentication.
- **Private Key:** Must remain secret and is used by the client to prove its identity.

The two keys are mathematically related and work together for public-key authentication.

### 7. Why should we never share a private SSH key?

A private SSH key is a sensitive authentication credential. If someone obtains it and the corresponding public key is authorized on a server, they may be able to access that server as the associated user.

Therefore, private keys must be stored securely and never shared or uploaded to public repositories.

### 8. What is the purpose of an EC2 security group?

An EC2 security group acts as a virtual firewall that controls network traffic associated with an EC2 instance.

It defines which inbound and outbound connections are allowed based on rules such as protocol, port number, and IP address.

### 9. What is the difference between inbound and outbound rules?

- **Inbound Rules:** Control incoming network traffic from external sources to an EC2 instance.
- **Outbound Rules:** Control outgoing network traffic initiated by an EC2 instance toward external destinations.

Security groups are stateful, so response traffic for permitted connections is automatically allowed.

### 10. Which port is commonly used by SSH?

SSH commonly uses TCP port **22** for secure remote access to servers.

### 11. Which port is commonly used by HTTP?

HTTP commonly uses TCP port **80** for unencrypted web communication.

### 12. Why must an application's port be allowed in the security group?

An application's port must be allowed in the security group's inbound rules so that external clients can establish connections to the application.

For example, if a Node.js application listens on port `3000`, TCP port `3000` must be allowed in the inbound rules for external access.

The application must also be running and listening on an appropriate network interface.

### 13. What is the purpose of a public IPv4 address?

A public IPv4 address allows an EC2 instance to communicate with external devices over the internet, provided that the network configuration, routing, and security rules permit the connection.

It can be used to access services hosted on the instance, such as a web server or SSH service.

### 14. Why can an automatically assigned public IPv4 address change after stopping and starting an instance?

When an EC2 instance is stopped, its automatically assigned public IPv4 address is generally released.

When the instance starts again, AWS may assign a different public IPv4 address.

This can break existing SSH configurations or application configurations that depend on the previous IP address.

### 15. What is the purpose of the SSH configuration file?

The SSH configuration file stores reusable connection settings for remote servers.

It allows users to define details such as:

- Host alias
- HostName (IP address or hostname)
- Username
- Private key path
- Authentication options

For example:

```sshconfig
Host aws-server
    HostName PUBLIC_IP_ADDRESS
    User ec2-user
    IdentityFile ~/.ssh/aws-server.pem
    IdentitiesOnly yes
```
