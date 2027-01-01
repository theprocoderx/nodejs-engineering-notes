# Experiment 03 — Understanding curl with HTTP, HTTPS and Wireshark

## Objective

Understand how `curl` works as a command-line HTTP client and investigate how HTTP and HTTPS communication occurs at the network level.

This experiment covers:

- Using curl to send HTTP and HTTPS requests.
- Understanding DNS resolution and destination IP addresses.
- Inspecting HTTP request and response headers.
- Understanding TCP connection establishment and termination.
- Analyzing HTTP communication using Wireshark.
- Understanding TLS 1.2 handshake messages.
- Investigating Server Name Indication (SNI) and Application-Layer Protocol Negotiation (ALPN).
- Understanding how TLS protects HTTP application data.
- Comparing plaintext HTTP with encrypted HTTPS communication.

---

## 1. Environment

| Component          | Details                |
| ------------------ | ---------------------- |
| Operating System   | Windows 10             |
| Network Interface  | WiFi 2                 |
| Network Adapter    | Realtek 8821CU USB NIC |
| Local IPv4 Address | `192.168.31.64`        |
| Default Gateway    | `192.168.31.1`         |
| HTTP Client        | curl.exe               |
| Packet Analyzer    | Wireshark              |
| Test Domain        | `example.com`          |
| HTTP Port          | 80                     |
| HTTPS Port         | 443                    |
| Transport Protocol | TCP                    |

### curl versions observed

Two curl executions were recorded during the HTTP and HTTPS experiments.

| Experiment | curl Version |
| ---------- | ------------ |
| HTTP       | 8.13.0       |
| HTTPS      | 8.23.0       |

The HTTPS output identifies the Windows Schannel provider as the TLS implementation.

---

## 2. Understanding curl

`curl` is a command-line tool used to transfer data between a client and a server using different network protocols.

It supports protocols such as:

- HTTP
- HTTPS
- FTP
- SFTP
- SCP
- SMTP
- IMAP

For web development, curl is particularly useful for testing HTTP APIs, inspecting response headers, debugging server communication, and troubleshooting network requests.

### Why use `curl.exe` on Windows?

In Windows PowerShell, `curl` may be an alias for `Invoke-WebRequest`.

To execute the actual curl program, use:

```powershell
curl.exe
```

Check its version:

```powershell
curl.exe --version
```

Enable verbose output:

```powershell
curl.exe -v https://example.com
```

The `-v` option provides information about DNS resolution, connection establishment, TLS negotiation, and HTTP request-response communication.

---

# Part A — HTTP Experiment

## 3. Send an HTTP Request Using curl

Execute:

```powershell
curl.exe -v http://example.com
```

The verbose output from the experiment showed:

```text
* Host example.com:80 was resolved.
* IPv6: (none)
* IPv4: 172.66.147.243, 104.20.23.154
*   Trying 172.66.147.243:80...
* Connected to example.com (172.66.147.243) port 80
* using HTTP/1.x
```

### DNS resolution observations

- The hostname `example.com` was successfully resolved.
- DNS returned two IPv4 addresses.
- No IPv6 address was returned in this lookup.
- Curl selected `172.66.147.243` for this particular connection.
- The destination port was `80`.

### HTTP request

Curl sent the following request:

```http
GET / HTTP/1.1
Host: example.com
User-Agent: curl/8.13.0
Accept: */*
```

Explanation:

| Header       | Purpose                                                |
| ------------ | ------------------------------------------------------ |
| `GET`        | Requests a resource from the server.                   |
| `/`          | Requests the root resource.                            |
| `Host`       | Identifies the requested hostname.                     |
| `User-Agent` | Identifies the client software.                        |
| `Accept`     | Indicates the response media types the client accepts. |

### HTTP response

The server returned:

```http
HTTP/1.1 200 OK
Date: Mon, 28 Dec 2026 20:52:37 GMT
Content-Type: text/html; charset=utf-8
Transfer-Encoding: chunked
Connection: keep-alive
Server: cloudflare
Last-Modified: Thu, 24 Dec 2026 19:13:32 GMT
Allow: GET, HEAD
Accept-Ranges: bytes
Age: 11298
cf-cache-status: HIT
```

Important observations:

- `200 OK` indicates successful HTTP request processing.
- `Content-Type` identifies the response body as HTML.
- `Transfer-Encoding: chunked` indicates chunked HTTP message-body transfer.
- `Connection: keep-alive` indicates that the connection can remain available for reuse.
- `Server: cloudflare` identifies the server infrastructure reported by the response.
- `cf-cache-status: HIT` indicates that Cloudflare served the response from cache.

The response body contained the Example Domain HTML document.

---

## 4. Inspect HTTP Traffic Using Wireshark

### Capture configuration

Interface:

```text
WiFi 2
```

Display filter:

```text
http && tcp.port == 80
```

This filter displays HTTP traffic using TCP port 80.

### HTTP request and response

One capture showed the following exchange:

| Frame | Source           | Destination      | Protocol | Information       |
| ----- | ---------------- | ---------------- | -------- | ----------------- |
| 280   | `192.168.31.64`  | `172.66.147.243` | HTTP     | `GET / HTTP/1.1`  |
| 283   | `172.66.147.243` | `192.168.31.64`  | HTTP     | `HTTP/1.1 200 OK` |

Frame 280 contained:

```http
GET / HTTP/1.1
Host: example.com
User-Agent: curl/8.13.0
Accept: */*
```

Frame 283 contained the successful HTTP response.

**Important:** Other HTTP requests appeared in the same capture because Windows and other applications were generating background network traffic. Those requests should not be confused with the `example.com` curl transaction.

### Useful observations

- HTTP request headers were directly readable in Wireshark.
- The HTTP response status code was identifiable.
- The source and destination IP addresses established the direction of communication.
- TCP port 80 identified the HTTP connection.

---

## 5. Complete TCP Stream Analysis of HTTP

A separate capture was examined using:

```text
tcp.stream eq 0
```

This isolated an HTTP/1.1 TCP session between:

```text
192.168.31.64:52444
        ↕
104.20.23.154:80
```

This is a separate observed HTTP connection from the earlier curl output that connected to `172.66.147.243`.

### TCP Stream 0 packet lifecycle

| Frame | Source          | Destination     | Protocol | Info              | Stage            |
| ----- | --------------- | --------------- | -------- | ----------------- | ---------------- |
| 6     | `192.168.31.64` | `104.20.23.154` | TCP      | `[SYN]`           | Handshake        |
| 7     | `104.20.23.154` | `192.168.31.64` | TCP      | `[SYN, ACK]`      | Handshake        |
| 8     | `192.168.31.64` | `104.20.23.154` | TCP      | `[ACK]`           | Handshake        |
| 9     | `192.168.31.64` | `104.20.23.154` | HTTP     | `GET / HTTP/1.1`  | Request          |
| 10    | `104.20.23.154` | `192.168.31.64` | TCP      | `[ACK]`           | Acknowledgment   |
| 11    | `104.20.23.154` | `192.168.31.64` | TCP      | `[PSH, ACK]`      | Response segment |
| 12    | `104.20.23.154` | `192.168.31.64` | HTTP     | `HTTP/1.1 200 OK` | Reassembled HTTP |
| 13    | `192.168.31.64` | `104.20.23.154` | TCP      | `[ACK]`           | Acknowledgment   |
| 14    | `192.168.31.64` | `104.20.23.154` | TCP      | `[FIN, ACK]`      | Teardown         |
| 15    | `104.20.23.154` | `192.168.31.64` | TCP      | `[FIN, ACK]`      | Teardown         |
| 16    | `192.168.31.64` | `104.20.23.154` | TCP      | `[ACK]`           | Teardown         |

### TCP three-way handshake

The connection begins with the standard TCP three-way handshake:

```text
Client                         Server
  |                              |
  | -------- SYN --------------> |
  |                              |
  | <------ SYN, ACK ----------- |
  |                              |
  | -------- ACK --------------> |
  |                              |
  |       Connection Ready       |
```

Observed timing:

- SYN to SYN-ACK: approximately `6.83 ms`.
- The client ACK completed the handshake.

### HTTP request and response

Frame 9:

```text
GET / HTTP/1.1
```

Frame 12:

```text
HTTP/1.1 200 OK
```

The measured interval between the request and response was:

```text
4.007128800 - 3.994099000
= 0.013029800 seconds
= approximately 13.03 ms
```

Frame 11 contained a TCP segment with 931 bytes of TCP payload, and Wireshark associated the reassembled HTTP PDU with Frame 12.

Frame 12 is a reassembled HTTP protocol view, not a second independent response.

### TCP connection termination

The connection closed using:

```text
Frame 14: Client → Server [FIN, ACK]
Frame 15: Server → Client [FIN, ACK]
Frame 16: Client → Server [ACK]
```

TCP uses FIN and ACK flags to close a connection gracefully.

The final ACK acknowledges the server's FIN. An ACK can be combined with a FIN, so a graceful close does not always require four separate packets.

### Connection metrics

| Metric                            |              Observed Value |
| --------------------------------- | --------------------------: |
| SYN-to-SYN/ACK time               |                     6.83 ms |
| HTTP request-to-response interval |                    13.03 ms |
| Total stream duration             | Approximately 0.347 seconds |

---

## 6. TCP Teardown, Reset and Retransmission Analysis

A broader Wireshark capture was examined using:

```text
tcp.flags.fin == 1 || tcp.flags.reset == 1
```

Capture details:

| Property               | Value                           |
| ---------------------- | ------------------------------- |
| Capture File           | `wireshark_WiFi_2SG4903.pcapng` |
| Total Captured Packets | 14,370                          |
| Displayed Packets      | 284                             |
| Selected Frame         | 14                              |

The filter exposed connection termination events across HTTP, HTTPS, DNS and other service traffic.

### Notable observations

| Observed Event             | Interpretation                                                                               |
| -------------------------- | -------------------------------------------------------------------------------------------- |
| HTTP FIN/ACK exchange      | Graceful termination of the HTTP Stream 0 connection.                                        |
| RST/ACK on a TLS flow      | Connection was reset rather than closed through the normal FIN sequence.                     |
| FIN/ACK retransmission     | TCP retransmitted a FIN segment that had not been acknowledged within the expected interval. |
| Other HTTPS FIN/ACK events | Additional connections were closing.                                                         |

A separate retransmission analysis used:

```text
tcp.analysis.retransmission
```

The capture showed standard and spurious retransmission classifications.

Important distinctions:

- A standard retransmission indicates that Wireshark identified a TCP segment as retransmitted.
- A spurious retransmission means Wireshark determined that the segment had already been acknowledged or was otherwise not needed as a retransmission.
- A small advertised receive window can indicate limited available receive-buffer space, but it does not independently prove application-level buffer exhaustion.
- Retransmissions alone do not establish the exact cause of packet loss.

These observations demonstrate how TCP handles delayed acknowledgments, retransmissions and connection termination.

---

# Part B — HTTPS Experiment

## 7. Send an HTTPS Request Using curl

Execute:

```powershell
curl.exe -v https://example.com
```

The observed output included:

```text
* !!! WARNING !!!
* This is a debug build of libcurl, do not use in production.
* Host example.com:443 was resolved.
* IPv6: (none)
* IPv4: 104.20.23.154, 172.66.147.243
*   Trying 104.20.23.154:443...
```

### DNS resolution observations

- DNS resolved `example.com` to two IPv4 addresses.
- No IPv6 address was returned in this lookup.
- Curl selected `104.20.23.154`.
- The connection targeted TCP port `443`.

### TLS provider

The output identified:

```text
schannel: SSL/TLS connection with example.com port 443
```

Schannel is Microsoft's TLS/SSL security provider used by Windows applications.

Curl used Schannel to perform the TLS handshake and handle certificate validation.

### TLS handshake output

```text
schannel: checking server certificate revocation
schannel: disabled automatic use of client certificate
ALPN: curl offers http/1.1
schannel: sending initial handshake data: sending 197 bytes.
```

Observations:

- Schannel performed certificate revocation checking.
- Automatic use of a client certificate was disabled.
- Curl advertised HTTP/1.1 through ALPN.
- The client initiated the TLS handshake.

The handshake subsequently completed:

```text
schannel: SSL/TLS handshake complete
ALPN: server accepted http/1.1
```

The negotiated application protocol was HTTP/1.1.

**Note:** Schannel's `step 1/3`, `step 2/3` and `step 3/3` messages are internal progress indicators, not a count of exactly three TLS handshake packets.

### Established connection

```text
Established connection to example.com (104.20.23.154 port 443)
from 192.168.31.64 port 53017
```

Connection details:

| Property             | Value           |
| -------------------- | --------------- |
| Client IP            | `192.168.31.64` |
| Client Port          | `53017`         |
| Server IP            | `104.20.23.154` |
| Server Port          | `443`           |
| Transport Protocol   | TCP             |
| TLS Version          | TLS 1.2         |
| Application Protocol | HTTP/1.1        |

### HTTP request over HTTPS

Curl sent:

```http
GET / HTTP/1.1
Host: example.com
User-Agent: curl/8.23.0
Accept: */*
```

The HTTP request is still an HTTP request, but it is transmitted inside TLS-protected application data.

### HTTP response over HTTPS

The server returned:

```http
HTTP/1.1 200 OK
Date: Tue, 29 Dec 2026 17:29:16 GMT
Content-Type: text/html; charset=utf-8
Transfer-Encoding: chunked
Connection: keep-alive
Server: cloudflare
last-modified: Wed, 23 Dec 2026 16:49:07 GMT
allow: GET, HEAD
Accept-Ranges: bytes
Age: 13451
cf-cache-status: HIT
```

Observations:

- `200 OK` indicates a successful HTTP request.
- `Content-Type` identifies the response as HTML.
- `Transfer-Encoding: chunked` indicates chunked HTTP transfer encoding.
- `cf-cache-status: HIT` indicates that Cloudflare served the response from cache.
- The HTML body was successfully received and displayed by curl.

The response also advertised HTTP/3:

```http
alt-svc: h3=":443"; ma=86400
```

However, the current connection negotiated HTTP/1.1 through ALPN. Advertising HTTP/3 does not mean this connection used HTTP/3.

---

## 8. Inspect HTTPS Traffic Using Wireshark

### Capture configuration

Interface:

```text
WiFi 2
```

Capture filter:

```text
tcp port 443 and host 104.20.23.154
```

Display filter:

```text
ip.addr == 104.20.23.154 && tcp.port == 443
```

### Capture details

| Property               | Value                    |
| ---------------------- | ------------------------ |
| Capture File           | `wireshark_WiFi_2SG4903` |
| Interface              | `WiFi 2`                 |
| Total Captured Packets | 114,350                  |
| Displayed Packets      | 20                       |
| Selected Frame         | 112522                   |
| Selected Frame Length  | 66 bytes                 |
| Client IP              | `192.168.31.64`          |
| Server IP              | `104.20.23.154`          |
| Client Port            | `53017`                  |
| Server Port            | `443`                    |

The selected Frame 112522 contained the initial TCP SYN packet for this HTTPS connection.

### TCP three-way handshake

The first three packets established the TCP connection:

| Packet  | Direction       | TCP Flags |
| ------- | --------------- | --------- |
| SYN     | Client → Server | SYN       |
| SYN-ACK | Server → Client | SYN, ACK  |
| ACK     | Client → Server | ACK       |

Observed client SYN:

```text
53017 -> 443 [SYN]
Seq=0
Win=64240
Len=0
MSS=1460
WS=256
SACK_PERM
```

Observed server SYN-ACK:

```text
443 -> 53017 [SYN, ACK]
Seq=0
Ack=1
Win=65535
Len=0
MSS=1400
SACK_PERM
WS=8192
```

The TCP connection was established before TLS handshake messages were exchanged.

---

## 9. TLS 1.2 Handshake Analysis

The Wireshark capture identified the connection as TLS 1.2.

Server Name Indication:

```text
SNI = example.com
```

The observed TLS handshake messages included:

| Message                     | Direction       | Purpose                                                                           |
| --------------------------- | --------------- | --------------------------------------------------------------------------------- |
| Client Hello                | Client → Server | Client proposes TLS parameters and identifies the requested hostname through SNI. |
| Server Hello                | Server → Client | Server selects TLS parameters.                                                    |
| Certificate                 | Server → Client | Server provides its certificate.                                                  |
| Certificate Status          | Server → Client | Certificate status information is exchanged.                                      |
| Server Key Exchange         | Server → Client | Server provides key-exchange parameters.                                          |
| Server Hello Done           | Server → Client | Server indicates completion of its initial handshake messages.                    |
| Client Key Exchange         | Client → Server | Client participates in establishing shared session secrets.                       |
| Change Cipher Spec          | Client → Server | Client switches to the negotiated cryptographic state.                            |
| Encrypted Handshake Message | Client → Server | Client sends an encrypted handshake message.                                      |

### Client Hello and SNI

Wireshark identified:

```text
Client Hello (SNI=example.com)
```

Server Name Indication allows the client to identify the hostname it wants to access during the TLS handshake.

This is useful when multiple HTTPS websites share the same server infrastructure or IP address.

### ALPN negotiation

Curl reported:

```text
ALPN: curl offers http/1.1
ALPN: server accepted http/1.1
```

ALPN allows the client and server to negotiate the application protocol used over the TLS connection.

In this experiment, HTTP/1.1 was selected.

### Certificate exchange

Wireshark identified:

```text
Certificate,
Certificate Status,
Server Key Exchange,
Server Hello Done
```

The server certificate provides information that the client uses to authenticate the server's identity.

The key-exchange messages participate in establishing the cryptographic secrets used to protect subsequent communication.

### Client Key Exchange and Change Cipher Spec

The capture identified:

```text
Client Key Exchange,
Change Cipher Spec,
Encrypted Handshake Message
```

These messages form part of the TLS 1.2 handshake and transition to the negotiated cryptographic state.

---

## 10. Understanding Encrypted HTTPS Communication

The main difference between HTTP and HTTPS is the protection of application data.

### HTTP

In the HTTP experiment, Wireshark directly displayed:

```http
GET / HTTP/1.1
Host: example.com
User-Agent: curl/8.13.0
Accept: */*
```

The request was transmitted without TLS encryption.

### HTTPS

In the HTTPS experiment, the HTTP request and response are carried inside TLS-protected application data.

The TLS encryption process protects the HTTP application data during network transmission.

Therefore, a normal Wireshark capture without TLS decryption cannot directly display the HTTP request headers and response body as plaintext after encryption begins.

Curl can still display the HTTP request and response because the TLS provider decrypts the received data before delivering it to curl.

### Important distinction

TLS does not encrypt every packet or every field of the connection.

For example, the TLS 1.2 ClientHello and its SNI extension were visible in the supplied Wireshark capture.

---

## 11. HTTP Chunked Transfer Encoding over HTTPS

The HTTPS response contained:

```http
Transfer-Encoding: chunked
```

Chunked transfer encoding is an HTTP/1.1 mechanism that allows a response body to be transferred in a sequence of chunks without requiring the sender to specify the complete body length in advance.

In the HTTP experiment, Wireshark could directly inspect the HTTP response and its content.

In the HTTPS experiment, the HTTP message is protected by TLS.

Consequently:

- Curl displays the decrypted HTTP response.
- Wireshark normally displays encrypted TLS application data.
- HTTP chunk boundaries cannot be interpreted directly from encrypted TLS records without decrypting the TLS session.

This demonstrates that TLS protects the HTTP communication without changing the HTTP request-response model.

---

## 12. Useful Wireshark Display Filters

### HTTP filters

Display HTTP traffic:

```text
http
```

Display HTTP GET requests:

```text
http.request.method == "GET"
```

Display successful HTTP responses:

```text
http.response.code == 200
```

Display HTTP traffic involving the server:

```text
http && ip.addr == 104.20.23.154
```

Display the HTTP TCP stream:

```text
tcp.stream eq 0 && http
```

### TCP filters

Display all traffic involving the HTTPS server:

```text
ip.addr == 104.20.23.154 && tcp.port == 443
```

Display initial SYN packets:

```text
tcp.flags.syn == 1 && tcp.flags.ack == 0
```

Display SYN-ACK packets:

```text
tcp.flags.syn == 1 && tcp.flags.ack == 1
```

Display FIN and RST packets:

```text
tcp.flags.fin == 1 || tcp.flags.reset == 1
```

Display retransmissions:

```text
tcp.analysis.retransmission
```

Display spurious retransmissions:

```text
tcp.analysis.spurious_retransmission
```

### TLS filters

Display TLS handshake messages:

```text
tls.handshake
```

Display ClientHello messages:

```text
tls.handshake.type == 1
```

Display ServerHello messages:

```text
tls.handshake.type == 2
```

Display certificate messages:

```text
tls.handshake.type == 11
```

Display TLS application data:

```text
tls.app_data
```

**Note:** TLS filters depend on Wireshark successfully identifying and decoding the TLS records.

---

## 13. HTTP vs HTTPS Comparison

| Property                 | HTTP                 | HTTPS                       |
| ------------------------ | -------------------- | --------------------------- |
| URL Scheme               | `http://`            | `https://`                  |
| Default TCP Port         | 80                   | 443                         |
| Transport                | TCP                  | TCP                         |
| Application Protocol     | HTTP/1.1             | HTTP/1.1                    |
| TLS Handshake            | Not required         | Required                    |
| Certificate Exchange     | Not required         | Part of TLS handshake       |
| Encryption               | None at HTTP layer   | TLS protection              |
| HTTP Request Visibility  | Plaintext in capture | Encrypted in normal capture |
| HTTP Response Visibility | Plaintext in capture | Encrypted in normal capture |

### Communication flow

**HTTP**

```text
Application: HTTP
       |
       v
      TCP
       |
       v
      IP
       |
       v
    Network
```

**HTTPS**

```text
Application: HTTP
       |
       v
      TLS
       |
       v
      TCP
       |
       v
      IP
       |
       v
    Network
```

TLS provides confidentiality, integrity protection and server authentication through certificate validation.

---

## 14. Key Findings

The experiments established the following:

1. Curl can send HTTP and HTTPS requests directly from the command line.
2. DNS resolution translates the hostname into IP addresses.
3. Curl uses an ephemeral client port when establishing a TCP connection.
4. HTTP communication uses TCP port 80 in the observed experiment.
5. HTTPS communication uses TCP port 443 in the observed experiment.
6. TCP establishes the connection before application communication begins.
7. HTTP requests and responses can be inspected directly in Wireshark when transmitted without TLS.
8. The HTTP TCP stream demonstrated the three-way handshake, request, response and graceful connection termination.
9. TCP retransmissions and resets can be investigated using Wireshark analysis filters.
10. HTTPS uses TLS to protect HTTP application data.
11. The HTTPS capture identified TLS 1.2 and SNI `example.com`.
12. ALPN negotiation selected HTTP/1.1.
13. The server supplied certificate and key-exchange messages during the TLS handshake.
14. Curl displayed the decrypted HTTP response after TLS processing.
15. The HTTP response used chunked transfer encoding in both experiments.

---

## 15. Conclusion

This experiment demonstrated how curl can be used to inspect HTTP and HTTPS communication and how Wireshark helps investigate the underlying network activity.

The HTTP experiment showed how a client establishes a TCP connection, sends an HTTP GET request, receives an HTTP response and closes the connection. Because the communication was not protected by TLS, Wireshark could directly inspect the HTTP request and response.

The HTTPS experiment demonstrated the additional TLS layer. TCP first established the connection, followed by the TLS 1.2 handshake. The handshake included ClientHello, ServerHello, certificate and key-exchange messages. ALPN selected HTTP/1.1, and SNI identified `example.com`.

The most important distinction is that HTTP and HTTPS can use the same HTTP application protocol, but HTTPS protects the application data through TLS encryption.

Understanding these processes is useful when developing APIs, debugging HTTP requests, investigating connection problems and analyzing secure client-server communication in real-world applications.

---

## Commands Reference

### curl

```powershell
# Inspect HTTP communication
curl.exe -v http://example.com

# Inspect HTTPS communication
curl.exe -v https://example.com

# Check curl version and supported protocols
curl.exe --version
```

### Wireshark capture filters

```text
# Capture HTTP traffic
tcp port 80

# Capture HTTPS traffic to the observed server
tcp port 443 and host 104.20.23.154
```

### Wireshark display filters

```text
# HTTP traffic
http

# HTTPS TCP connection
ip.addr == 104.20.23.154 && tcp.port == 443

# TCP stream
tcp.stream eq 0

# TLS handshake
tls.handshake

# TLS application data
tls.app_data

# TCP retransmissions
tcp.analysis.retransmission

# TCP connection termination
tcp.flags.fin == 1 || tcp.flags.reset == 1
```

---

## Further Reading

- [curl Documentation](https://curl.se/docs/)
- [curl Manual](https://curl.se/docs/manpage.html)
- [Wireshark Official Website](https://www.wireshark.org/)
- [Wireshark User's Guide](https://www.wireshark.org/docs/wsug_html_chunked/)
- [Wireshark Display Filter Reference](https://www.wireshark.org/docs/dfref/)
- [RFC 9112 — HTTP/1.1](https://www.rfc-editor.org/rfc/rfc9112)
- [RFC 8446 — TLS 1.3](https://www.rfc-editor.org/rfc/rfc8446)
- [RFC 5246 — TLS 1.2](https://www.rfc-editor.org/rfc/rfc5246)
- [RFC 7301 — TLS Application-Layer Protocol Negotiation](https://www.rfc-editor.org/rfc/rfc7301)
- [RFC 6066 — TLS Extensions, including SNI](https://www.rfc-editor.org/rfc/rfc6066)

---

**Lesson:** 41 — Networking Topics and Commands

**Experiment:** 03 — Understanding curl with HTTP, HTTPS and Wireshark

**Status:** Completed
