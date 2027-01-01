# Wget — Downloading Files over HTTP and HTTPS

## Objective

Understand how to download resources from remote servers using GNU Wget and observe the underlying HTTP, TCP, and TLS communication using Wireshark.

## 1. What is Wget?

**Wget** is a command-line utility used to retrieve files from remote servers over protocols such as HTTP, HTTPS, and FTP.

It supports:

- Downloading files from URLs.
- Saving downloaded content to a specified filename.
- Displaying HTTP response headers.
- Resuming interrupted downloads.
- Downloading files without a graphical browser.

### Wget vs. cURL

| Feature                  | Wget             | cURL          |
| ------------------------ | ---------------- | ------------- |
| Primary purpose          | File downloading | Data transfer |
| HTTP/HTTPS support       | Yes              | Yes           |
| Display response headers | Yes              | Yes           |
| Save response to a file  | Yes              | Yes           |
| Resume downloads         | Yes              | Yes           |
| API testing              | Possible         | Commonly used |

Both tools support HTTP and HTTPS. Wget is particularly convenient for downloading files, while cURL is widely used for testing APIs and inspecting HTTP communication.

## 2. Installation

Check whether Wget is installed:

```bash
wget --version
```

If Wget is unavailable on Windows, install it using WinGet:

```powershell
winget search wget
```

Install classic GNU Wget:

```powershell
winget install --id JernejSimoncic.Wget --exact
```

Restart Git Bash and verify:

```bash
wget --version
```

### Windows PowerShell Note

In Windows PowerShell, `wget` can resolve to the built-in `Invoke-WebRequest` alias instead of GNU Wget.

Therefore, `wget --version` may produce an unrelated error in PowerShell.

Use Git Bash or invoke the actual Wget executable when verifying the installation.

## 3. HTTP Download Experiment

### Command

Download the Example Domain homepage over HTTP:

```bash
wget -S -O example-http.html http://example.com
```

Explanation:

- `wget`: Executes GNU Wget.
- `-S`: Displays server response headers.
- `-O example-http.html`: Saves the downloaded content using the specified filename.
- `http://example.com`: Target URL.

### Observed Results

Wget successfully resolved the hostname and connected to one of the returned IPv4 addresses.

Important observations from the terminal:

| Property          | Observed value             |
| ----------------- | -------------------------- |
| URL               | `http://example.com`       |
| Server            | Cloudflare                 |
| HTTP status       | `200 OK`                   |
| Content-Type      | `text/html; charset=utf-8` |
| Transfer-Encoding | `chunked`                  |
| Connection        | `keep-alive`               |
| Cache status      | `HIT`                      |
| Downloaded size   | 577 bytes                  |

The response included:

```http
HTTP/1.1 200 OK
Content-Type: text/html; charset=utf-8
Transfer-Encoding: chunked
Connection: keep-alive
Server: cloudflare
```

### Verify the Download

Check the downloaded file size:

```bash
ls -lh example-http.html
```

Inspect its contents:

```bash
head -n 15 example-http.html
```

The downloaded file contained the Example Domain HTML document.

### Understanding Chunked Transfer Encoding

The response included:

```http
Transfer-Encoding: chunked
```

This means the response body is transmitted in chunks rather than being described by a predetermined `Content-Length` header.

Consequently, Wget reported:

```text
Length: unspecified [text/html]
```

This does not indicate a failed download. Wget successfully received and saved the 577-byte response.

The response also advertised:

```http
alt-svc: h3=":443"; ma=86400
```

This advertises HTTP/3 availability. It does not mean the current HTTP download used HTTP/3.

## 4. HTTP Traffic Analysis Using Wireshark

### Capture Configuration

Capture traffic on the active Windows Wi-Fi interface:

```text
WiFi 2
```

Useful display filter:

```text
http && tcp.port == 80
```

To narrow the results to Example Domain:

```text
http.host == "example.com"
```

### Observed HTTP Traffic

One captured HTTP request showed:

| Property     | Observed value   |
| ------------ | ---------------- |
| Client IP    | `192.168.31.64`  |
| Client port  | `53376`          |
| Server IP    | `172.66.147.243` |
| Server port  | `80`             |
| HTTP method  | `GET`            |
| Request path | `/`              |
| HTTP version | HTTP/1.1         |
| TCP payload  | 126 bytes        |
| Frame length | 180 bytes        |

A corresponding server response showed:

```http
HTTP/1.1 200 OK
Content-Type: text/html
```

The observed request-to-response interval was approximately:

```text
7.4242 ms
```

### Important Evidence Limitation

The capture showed HTTP traffic involving an IP address resolved for `example.com`, but the available packet details did not conclusively establish that the specific request was generated by Wget.

The User-Agent and complete TCP stream were not verified.

Therefore, this observation is documented as matching HTTP traffic rather than definitive attribution to the Wget process.

## 5. HTTPS Download Experiment

### Command

Download Example Domain over HTTPS:

```bash
wget -S -O example-https.html https://example.com
```

The command uses the same Wget options as the HTTP experiment, but the URL uses HTTPS.

### Observed Results

Wget successfully connected to the server over TCP port 443 and received an HTTP response.

| Property          | Observed value             |
| ----------------- | -------------------------- |
| URL               | `https://example.com`      |
| Server            | Cloudflare                 |
| Destination port  | `443`                      |
| HTTP status       | `200 OK`                   |
| Content-Type      | `text/html; charset=utf-8` |
| Transfer-Encoding | `chunked`                  |
| Connection        | `keep-alive`               |
| Cache status      | `HIT`                      |
| Downloaded size   | 577 bytes                  |

The response included:

```http
HTTP/1.1 200 OK
Content-Type: text/html; charset=utf-8
Transfer-Encoding: chunked
Connection: keep-alive
Server: cloudflare
```

### Verify the Download

```bash
ls -lh example-https.html
```

Inspect the contents:

```bash
head -n 15 example-https.html
```

The downloaded file was 577 bytes and contained the Example Domain HTML document.

Both HTTP and HTTPS downloads completed successfully.

## 6. HTTPS Traffic Analysis Using Wireshark

### Capture Configuration

Capture traffic on `WiFi 2` and use:

```text
tcp.port == 443
```

This filter displays TCP traffic using port 443, including potentially unrelated HTTPS connections.

To isolate the connection to the Example Domain server:

```text
ip.addr == 172.66.147.243 && tcp.port == 443
```

### Observed TCP/TLS Session

One focused capture showed a connection between:

```text
Client: 192.168.31.64:53488
Server: 172.66.147.243:443
```

The following lifecycle was observed.

#### A. TCP Three-Way Handshake

Frames 59–61:

| Frame | Direction       | TCP flag | Purpose                  |
| ----- | --------------- | -------- | ------------------------ |
| 59    | Client → Server | SYN      | Initiates TCP connection |
| 60    | Server → Client | SYN, ACK | Accepts connection       |
| 61    | Client → Server | ACK      | Completes handshake      |

Observed TCP options:

| Property       | Client | Server |
| -------------- | -----: | -----: |
| MSS            |   1460 |   1400 |
| Window Scale   |    256 |   8192 |
| SACK Permitted |    Yes |    Yes |

The SYN-to-SYN/ACK interval was approximately 6.76 ms.

#### B. TLS Handshake

Frames 64–67:

The client sent a TLS Client Hello containing:

```text
Server Name Indication: example.com
```

The server responded with a Server Hello, followed by TLS handshake traffic.

Wireshark identified the session as TLS 1.3.

SNI (Server Name Indication) allows the client to indicate the hostname it wants to reach during the TLS handshake.

This is useful when multiple HTTPS websites share the same server infrastructure or IP address.

#### C. Encrypted Application Data

Frames 69–78 showed TLS Application Data and TCP acknowledgements.

Important distinction:

- TCP headers remain visible in a normal packet capture.
- TLS handshake metadata may be visible.
- Encrypted HTTP request and response contents are not normally readable without the appropriate TLS session keys.

Wget can display HTTP response headers because it receives and decrypts the HTTPS response at the endpoint. A passive Wireshark capture does not automatically have access to that decrypted content.

#### D. Client-Initiated TCP Reset

Frame 84 showed:

```text
53488 → 443 [RST, ACK]
Seq=1866 Ack=6503 Win=0 Len=0
```

The reset occurred approximately 419.8 ms after the preceding client ACK.

This indicates an abrupt TCP reset rather than a visible four-way FIN/ACK teardown.

The packet alone does not establish why the connection was reset.

Importantly, Wget had already reported that the 577-byte file was saved successfully. Therefore, the reset must not be described as proof of a failed download.

## 7. Repeated HTTPS Capture

A second capture showed another connection to the same destination:

```text
Client: 192.168.31.64:53623
Server: 172.66.147.243:443
```

This capture included:

| Frame   | Event                                |
| ------- | ------------------------------------ |
| 275     | Client SYN                           |
| 276     | Server SYN, ACK                      |
| 277     | Client ACK                           |
| 279     | Client Hello, SNI `example.com`      |
| 281     | Server Hello, Change Cipher Spec     |
| 284     | TLS Application Data                 |
| 286     | Change Cipher Spec, Application Data |
| 288     | TLS Application Data                 |
| 290–291 | Server TLS Application Data          |
| 292     | Client ACK                           |
| 296     | Client RST, ACK                      |

The final reset was:

```text
53623 → 443 [RST, ACK]
Seq=1866 Ack=6503 Win=0 Len=0
```

The interval between Frame 292 and Frame 296 was approximately 193.0 ms.

### Comparison of the Two Connections

| Property            | First connection | Second connection |
| ------------------- | ---------------: | ----------------: |
| Client port         |            53488 |             53623 |
| Server IP           |   172.66.147.243 |    172.66.147.243 |
| Server port         |              443 |               443 |
| SNI                 |      example.com |       example.com |
| TLS identification  |          TLS 1.3 |           TLS 1.3 |
| Final client ACK    |         Frame 78 |         Frame 292 |
| Client RST          |         Frame 84 |         Frame 296 |
| ACK-to-RST interval |         419.8 ms |          193.0 ms |

### Interpretation

Both captures demonstrate a similar packet-level pattern:

1. A TCP connection is established.
2. A TLS 1.3 handshake is observed.
3. Encrypted application data is exchanged.
4. The client sends a TCP RST, ACK.

The matching sequence and acknowledgement progression is consistent with similar communication patterns across the two connections.

However, these observations do not establish that Wget generated both connections or explain why the resets occurred.

The different reset intervals also do not prove an application timeout.

## 8. TLSv1.2 Teardown — Separate Observation

A separate Wireshark stream showed a TLSv1.2 connection:

```text
Client: 192.168.31.64:53025
Server: 172.64.148.235:443
```

This is a different destination and TCP connection from the focused Wget-related `example.com` capture.

The displayed teardown sequence was:

| Frame | Direction       | TCP flag | Meaning                        |
| ----- | --------------- | -------- | ------------------------------ |
| 31    | Server → Client | FIN, ACK | Server initiates closure       |
| 32    | Client → Server | ACK      | Client acknowledges FIN        |
| 33    | Client → Server | FIN, ACK | Client initiates its closure   |
| 34    | Server → Client | ACK      | Server acknowledges client FIN |

This is the normal four-way TCP teardown sequence.

No RST or retransmission was visible in the supplied eight-packet stream.

Frame 30 also contained TLSv1.2 Application Data immediately before the server initiated TCP teardown.

No TLS `close_notify` alert was visible in the supplied slice. This does not establish that one was never exchanged.

This experiment is documented separately because the connection was not the same as the `example.com` TLS 1.3 session.

## 9. Useful Wireshark Display Filters

| Purpose                          | Display filter                                                                     |
| -------------------------------- | ---------------------------------------------------------------------------------- |
| HTTP traffic                     | `http`                                                                             |
| HTTP over TCP port 80            | `http && tcp.port == 80`                                                           |
| Example Domain HTTP requests     | `http.host == "example.com"`                                                       |
| HTTPS TCP traffic                | `tcp.port == 443`                                                                  |
| Traffic to Example Domain server | `ip.addr == 172.66.147.243 && tcp.port == 443`                                     |
| TLS handshake packets            | `tls.handshake`                                                                    |
| TLS Client Hello                 | `tls.handshake.type == 1`                                                          |
| Client Hello for Example Domain  | `tls.handshake.type == 1 && tls.handshake.extensions_server_name == "example.com"` |
| TCP reset packets                | `tcp.flags.reset == 1`                                                             |
| TCP FIN packets                  | `tcp.flags.fin == 1`                                                               |
| TCP retransmissions              | `tcp.analysis.retransmission`                                                      |
| TCP zero-window advertisements   | `tcp.analysis.zero_window`                                                         |

To inspect an individual connection:

```text
tcp.stream eq <stream_number>
```

Find the stream number using:

**Right-click a packet → Follow → TCP Stream**

Do not assume the stream number is always `0`; Wireshark assigns stream indexes within a capture.

## 10. Key Concepts Learned

- GNU Wget is a command-line utility for downloading remote resources.
- HTTP commonly uses TCP port 80.
- HTTPS commonly uses TCP port 443.
- HTTP response headers provide metadata about the server response.
- Chunked Transfer Encoding allows response bodies to be transferred in chunks without a predetermined Content-Length.
- TCP establishes connections using a three-way handshake.
- TCP uses sequence numbers and acknowledgements to track transmitted data.
- TLS protects application data exchanged over HTTPS.
- TLS Client Hello can expose SNI in ordinary captures.
- TLS Application Data is encrypted and cannot normally be inspected as HTTP content without decryption.
- TCP FIN and RST have different connection-termination semantics.
- A successful application-level download and a later TCP reset are not necessarily contradictory.
- Wireshark display filters help isolate relevant traffic from unrelated background connections.
- A matching destination IP and hostname do not, by themselves, prove which local process generated a connection.

## 11. Experiment Conclusion

Successfully installed and used GNU Wget on Windows through Git Bash to download the Example Domain homepage over both HTTP and HTTPS.

Both downloads completed successfully and produced 577-byte HTML files.

Wireshark was used to study HTTP traffic and the TCP/TLS lifecycle of HTTPS connections. The HTTPS captures showed TCP connection establishment, TLS 1.3 handshake activity, encrypted Application Data, and client-originated TCP resets.

A separate TLSv1.2 connection demonstrated a normal four-way TCP teardown.

The experiments provided practical experience with file downloading, HTTP response headers, TCP connection management, TLS encryption, SNI, packet filtering, and the limitations of passive network inspection.

**Result:** HTTP and HTTPS downloads completed successfully, and their underlying networking concepts were examined using Wireshark.
