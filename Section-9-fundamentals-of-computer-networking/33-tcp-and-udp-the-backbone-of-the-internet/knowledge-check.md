# Lesson 33 — Knowledge Check Answers

## 1. What is TCP, and what is UDP?

**TCP (Transmission Control Protocol)** is a connection-oriented transport-layer protocol that provides reliable, ordered delivery of data using acknowledgements, retransmissions, flow control, and congestion control.

**UDP (User Datagram Protocol)** is a connectionless transport-layer protocol that sends independent datagrams without guaranteeing delivery, ordering, or automatic retransmission.

## 2. At which layer of the TCP/IP model do TCP and UDP operate?

Both TCP and UDP operate at **Layer 3 — Transport Layer** of the four-layer TCP/IP model.

Their responsibilities include:

- Process-to-process communication.
- Source and destination port identification.
- Transport-level data delivery mechanisms.

## 3. What is the difference between connection-oriented and connectionless communication?

**Connection-oriented communication (TCP):**

- Establishes a connection before normal data transmission.
- Maintains connection state.
- Provides reliable and ordered byte-stream delivery.
- Uses connection termination mechanisms.

**Connectionless communication (UDP):**

- Does not establish a transport connection before sending data.
- Sends independent datagrams.
- Does not maintain a transport connection state.
- Does not guarantee delivery or ordering.

## 4. Explain the TCP three-way handshake.

TCP uses a three-way handshake to establish a connection between a client and server.

1. **SYN:** The client sends a SYN packet to initiate the connection.
2. **SYN-ACK:** The server acknowledges the client's SYN and sends its own SYN.
3. **ACK:** The client acknowledges the server's SYN.

After these three steps, the TCP connection is established.

```text
Client                         Server

   SYN ------------------------>

       <---------------- SYN-ACK

   ACK ------------------------>

       Connection Established
```

## 5. What are SYN, SYN-ACK, and ACK?

- **SYN (Synchronize):** Initiates a TCP connection and synchronizes sequence numbers.
- **SYN-ACK:** Acknowledges the client's SYN and sends the server's SYN.
- **ACK (Acknowledgement):** Acknowledges received data or TCP control information.

These flags are important during TCP connection establishment.

## 6. What is the purpose of TCP sequence numbers?

TCP sequence numbers identify the position of bytes in a TCP byte stream.

They help TCP:

- Track transmitted bytes.
- Maintain the correct data order.
- Detect missing data.
- Support retransmission.
- Reassemble received data into the correct byte stream.

For example, if a TCP segment starts at sequence number `1` and contains 22 bytes, the next expected byte is `23`.

## 7. What does a TCP acknowledgement number represent?

A TCP acknowledgement number identifies the **next byte expected** by the receiver.

For example:

```text
Sequence Number: 1
Payload Length:  22

Acknowledgement Number: 1 + 22 = 23
```

An acknowledgement number of `23` means that bytes through sequence number `22` have been acknowledged and the receiver expects byte `23` next.

## 8. Why does TCP use retransmission?

TCP uses retransmission to recover data that appears to have been lost during transmission.

If TCP does not receive the expected acknowledgement within the required time, it can retransmit the missing data.

Retransmission helps TCP provide reliable and ordered byte-stream delivery.

## 9. What is the difference between flow control and congestion control?

| Flow Control                                  | Congestion Control                                                    |
| --------------------------------------------- | --------------------------------------------------------------------- |
| Protects the receiver from being overwhelmed. | Helps prevent excessive network congestion.                           |
| Uses the receiver's advertised window.        | Uses congestion-control algorithms and congestion-window information. |
| Focuses on receiver capacity.                 | Focuses on network capacity.                                          |

Both mechanisms help TCP manage data transmission efficiently.

## 10. How does TCP normally terminate a connection?

TCP normally terminates a connection through an exchange of FIN and ACK flags.

A typical four-segment termination is:

1. Client sends FIN, ACK.
2. Server sends ACK.
3. Server sends FIN, ACK.
4. Client sends ACK.

The two communication directions are closed independently.

In some circumstances, an ACK and FIN can be combined into one packet.

## 11. What is the purpose of the FIN flag?

FIN means Finish.

It indicates that the sender has finished sending data in that direction of the TCP connection.

FIN is used during orderly TCP connection termination.

A FIN consumes one sequence number even though it carries no application payload.

## 12. What is the purpose of the RST flag?

RST means Reset.

It is used to reset or abort a TCP connection.

For example:

- A connection attempt reaches a port where no service is listening.
- An application or operating system rejects a connection.
- An existing connection needs to be reset.

Unlike FIN, RST represents an abrupt reset rather than an orderly shutdown.

## 13. Why is TCP called a byte-stream protocol?

TCP is called a byte-stream protocol because it delivers data as an ordered stream of bytes rather than preserving application message boundaries.

For example, if an application sends:

```javascript
socket.write("Hello");
socket.write("World");
```

The receiving application is not guaranteed to receive two separate `data` events.

It might receive:

```text
HelloWorld
```

or receive the bytes in multiple chunks.

Therefore, applications must implement message framing when they need to distinguish individual messages.

## 14. What is a UDP datagram?

A UDP datagram is an independent unit of data transmitted using UDP.

It contains:

- Source port.
- Destination port.
- Length.
- Checksum.
- Application payload.

Unlike TCP, UDP preserves datagram boundaries at the receiving application.

## 15. Does UDP provide automatic acknowledgement and retransmission?

No.

UDP does not provide built-in acknowledgement or automatic retransmission mechanisms.

If an application requires reliable communication, it must implement its own mechanisms or use a higher-level protocol such as QUIC.

## 16. What is the size of the minimum TCP header?

The minimum TCP header size is **20 bytes**.

It can be larger when TCP options are included.

## 17. What is the size of the UDP header?

The UDP header has a fixed size of **8 bytes**.

It contains four fields:

| Field            |        Size |
| ---------------- | ----------: |
| Source Port      |     2 bytes |
| Destination Port |     2 bytes |
| Length           |     2 bytes |
| Checksum         |     2 bytes |
| **Total**        | **8 bytes** |

## 18. What is an ephemeral port?

An ephemeral port is a temporary source port generally selected dynamically by the operating system for client-side communication.

For example, in our TCP experiment:

```text
Laptop Client: 192.168.31.64:49692
Mobile Server: 192.168.31.38:4000
```

The laptop used ephemeral port `49692`, while the mobile server listened on port `4000`.

In our UDP experiment, the laptop used ephemeral port `61350` to communicate with the mobile server on UDP port `5000`.

## 19. Why can TCP and UDP use the same numerical port?

TCP and UDP maintain separate transport-layer port spaces.

Therefore, TCP port `4000` and UDP port `4000` represent different transport endpoints.

For example:

```text
TCP: 192.168.31.38:4000
UDP: 192.168.31.38:4000
```

A TCP service does not automatically receive UDP datagrams sent to the same numerical port.

## 20. Which transport protocol does HTTP/1.1 commonly use?

HTTP/1.1 commonly uses **TCP**.

The standard HTTP port is `80`, while HTTPS commonly uses port `443`.

## 21. Which transport protocol does HTTP/2 commonly use?

HTTP/2 commonly uses **TCP**.

For HTTPS connections, it commonly uses TCP port `443`.

## 22. Why does HTTP/3 use QUIC over UDP?

HTTP/3 uses QUIC, a modern transport protocol built on UDP.

QUIC provides transport capabilities including:

- Reliable delivery.
- Ordered delivery within individual streams.
- Stream multiplexing.
- Congestion control.
- Connection migration.
- Encryption integrated with TLS 1.3.

UDP provides the underlying datagram transport, while QUIC implements the additional transport mechanisms.

## 23. Does DNS use only UDP?

No.

DNS commonly uses UDP port `53` for ordinary queries, but it also uses TCP port `53` for situations such as:

- DNS zone transfers.
- TCP fallback when a response is truncated.
- Other operations requiring or selecting TCP.

Therefore, DNS supports both UDP and TCP.

## 24. What is the difference between TCP and UDP in terms of delivery guarantees?

**TCP:**

- Provides reliable delivery mechanisms.
- Uses acknowledgements.
- Retransmits lost data.
- Delivers bytes in order to the receiving application.

**UDP:**

- Does not guarantee delivery.
- Does not guarantee ordering.
- Does not automatically retransmit lost datagrams.
- Does not provide built-in transport acknowledgements.

TCP provides stronger transport-level delivery guarantees than UDP.

## 25. Why did the TCP experiment produce more packets than the UDP experiment?

Our TCP experiment included three communication phases:

1. Three-way handshake: 3 packets.
2. Application data and acknowledgements: 4 packets.
3. Connection termination: 3 packets.

Total:

```text
3 + 4 + 3 = 10 TCP packets
```

TCP needs connection establishment, acknowledgement mechanisms, and connection termination.

UDP does not require these transport-level connection-management operations.

Therefore, our simple UDP experiment required fewer datagrams.

The exact number of TCP packets can vary depending on the application and network behaviour.

## 26. Why did the UDP experiment show two datagrams?

Our UDP experiment performed two application-level transmissions:

1. The laptop UDP client sent one request datagram to the mobile UDP server.
2. The mobile UDP server explicitly sent one response datagram to the laptop.

Therefore, Wireshark captured two UDP datagrams.

```text
Laptop Client                  Mobile Server

    UDP Request -------------------->

        <---------------- UDP Response
```

These were two independent UDP datagrams.

## 27. Why is the server's UDP response not an automatic UDP acknowledgement?

UDP does not have a built-in acknowledgement mechanism.

In our Node.js UDP server, the application explicitly created and sent a response using `server.send()`.

Therefore, the response is a separate application-generated UDP datagram, not an automatic transport-layer acknowledgement.

The distinction is:

- **TCP ACK:** Generated by the TCP implementation to acknowledge received bytes.
- **UDP response:** Generated by the application when its code explicitly sends a datagram.

## 28. What is the difference between a TCP acknowledgement and application-level processing of data?

A TCP acknowledgement confirms that the receiving TCP implementation has accepted the acknowledged bytes into its receive stream.

It does not guarantee that the receiving application has:

- Read the data.
- Validated the data.
- Processed the request.
- Completed the requested operation.
- Stored the data permanently.

For example, a server can acknowledge a client's TCP data even if its application later rejects the request.

Therefore:

**TCP acknowledgement confirms transport-level receipt, not successful application-level processing.**

If an application needs confirmation that an operation was successfully completed, it must implement an application-level response or acknowledgement.

---

## Final Revision Summary

| Concept                  | Key Point                                 |
| ------------------------ | ----------------------------------------- |
| TCP                      | Reliable, connection-oriented byte stream |
| UDP                      | Connectionless, datagram-based transport  |
| TCP handshake            | SYN → SYN-ACK → ACK                       |
| TCP termination          | FIN and ACK exchange                      |
| Sequence number          | Tracks byte positions                     |
| Acknowledgement number   | Identifies the next expected byte         |
| TCP header               | Minimum 20 bytes                          |
| UDP header               | Fixed 8 bytes                             |
| Ephemeral port           | Temporary client-side port                |
| HTTP/1.1                 | TCP                                       |
| HTTP/2                   | TCP                                       |
| HTTP/3                   | QUIC over UDP                             |
| DNS                      | Uses both UDP and TCP                     |
| TCP Wireshark experiment | 10 observed packets                       |
| UDP Wireshark experiment | 2 observed datagrams                      |

**Lesson 33 — Knowledge Check Complete.**
