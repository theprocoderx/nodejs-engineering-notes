// Experiment 1: Find the IP address of a domain
// Run: bash commond

// nslookup google.com
// user@DESKTOP-UVPBEK7 MINGW64 04-story-of-DNS  (main)➜ nslookup google.com
// Server:  XiaoQiang
// Address:  192.168.31.1

// Non-authoritative answer:
// Name:    google.com
// Addresses:  2404:6800:4002:82a::200e
//           142.250.29.102
//           142.250.29.139
//           142.250.29.101
//           142.250.29.113
//           142.250.29.138
//           142.250.29.100

// Experiment 2: Find your configured DNS servers

// user@DESKTOP-UVPBEK7 MINGW64 04-story-of-DNS  (main)➜ ipconfig //all

// Windows IP Configuration

//    Host Name . . . . . . . . . . . . : DESKTOP-UVPBEK7
//    Primary Dns Suffix  . . . . . . . :
//    Node Type . . . . . . . . . . . . : Mixed
//    IP Routing Enabled. . . . . . . . : No
//    WINS Proxy Enabled. . . . . . . . : No

// Ethernet adapter Ethernet:

//    Media State . . . . . . . . . . . : Media disconnected
//    Connection-specific DNS Suffix  . :
//    Description . . . . . . . . . . . : Realtek PCIe FE Family Controller
//    Physical Address. . . . . . . . . : F0-1F-AF-10-B1-69
//    DHCP Enabled. . . . . . . . . . . : Yes
//    Autoconfiguration Enabled . . . . : Yes

// Ethernet adapter vEthernet (WSL):

//    Connection-specific DNS Suffix  . :
//    Description . . . . . . . . . . . : Hyper-V Virtual Ethernet Adapter
//    Physical Address. . . . . . . . . : 00-15-5D-66-CD-91
//    DHCP Enabled. . . . . . . . . . . : No
//    Autoconfiguration Enabled . . . . : Yes
//    Link-local IPv6 Address . . . . . : fe80::bf4d:520d:f1ca:1b4a%52(Preferred)
//    IPv4 Address. . . . . . . . . . . : 172.22.48.1(Preferred)
//    Subnet Mask . . . . . . . . . . . : 255.255.240.0
//    Default Gateway . . . . . . . . . :
//    DHCPv6 IAID . . . . . . . . . . . : 872420701
//    DHCPv6 Client DUID. . . . . . . . : 00-01-00-01-2D-D5-AB-AD-F0-1F-AF-10-B1-69
//    DNS Servers . . . . . . . . . . . : fec0:0:0:ffff::1%1
//                                        fec0:0:0:ffff::2%1
//                                        fec0:0:0:ffff::3%1
//    NetBIOS over Tcpip. . . . . . . . : Enabled

// Wireless LAN adapter WiFi:

//    Media State . . . . . . . . . . . : Media disconnected
//    Connection-specific DNS Suffix  . :
//    Description . . . . . . . . . . . : Dell Wireless 1705 802.11b/g/n (2.4GHZ)
//    Physical Address. . . . . . . . . : 64-5A-04-74-C0-38
//    DHCP Enabled. . . . . . . . . . . : Yes
//    Autoconfiguration Enabled . . . . : Yes

// Wireless LAN adapter Local Area Connection* 12:

//    Media State . . . . . . . . . . . : Media disconnected
//    Connection-specific DNS Suffix  . :
//    Description . . . . . . . . . . . : Microsoft Wi-Fi Direct Virtual Adapter
//    Physical Address. . . . . . . . . : 92-DE-80-DC-0E-BF
//    DHCP Enabled. . . . . . . . . . . : Yes
//    Autoconfiguration Enabled . . . . : Yes

// Wireless LAN adapter Local Area Connection* 13:

//    Media State . . . . . . . . . . . : Media disconnected
//    Connection-specific DNS Suffix  . :
//    Description . . . . . . . . . . . : Microsoft Wi-Fi Direct Virtual Adapter #4
//    Physical Address. . . . . . . . . : 90-DE-80-DC-0E-BF
//    DHCP Enabled. . . . . . . . . . . : Yes
//    Autoconfiguration Enabled . . . . : Yes

// Wireless LAN adapter WiFi 2:

//    Connection-specific DNS Suffix  . :
//    Description . . . . . . . . . . . : Realtek 8821CU Wireless LAN 802.11ac USB NIC
//    Physical Address. . . . . . . . . : 90-DE-80-DC-0E-BF
//    DHCP Enabled. . . . . . . . . . . : Yes
//    Autoconfiguration Enabled . . . . : Yes
//    Link-local IPv6 Address . . . . . : fe80::1d04:69d5:8060:a3b5%13(Preferred)
//    IPv4 Address. . . . . . . . . . . : 192.168.31.64(Preferred)
//    Subnet Mask . . . . . . . . . . . : 255.255.255.0
//    Lease Obtained. . . . . . . . . . : 09 December 2026 08:43:00
//    Lease Expires . . . . . . . . . . : 09 December 2026 20:43:00
//    Default Gateway . . . . . . . . . : 192.168.31.1
//    DHCP Server . . . . . . . . . . . : 192.168.31.1
//    DHCPv6 IAID . . . . . . . . . . . : 663805568
//    DHCPv6 Client DUID. . . . . . . . : 00-01-00-01-2D-D5-AB-AD-F0-1F-AF-10-B1-69
//    DNS Servers . . . . . . . . . . . : 192.168.31.1
//    NetBIOS over Tcpip. . . . . . . . : Enabled

// Ethernet adapter Bluetooth Network Connection 2:

//    Media State . . . . . . . . . . . : Media disconnected
//    Connection-specific DNS Suffix  . :
//    Description . . . . . . . . . . . : Bluetooth Device (Personal Area Network) #2
//    Physical Address. . . . . . . . . : 90-DE-80-DC-0E-C0
//    DHCP Enabled. . . . . . . . . . . : Yes
//    Autoconfiguration Enabled . . . . : Yes

// user@DESKTOP-UVPBEK7 MINGW64 04-story-of-DNS  (main)➜ ipconfig //all

// Experiment 3: Find IPv4 records

// user@DESKTOP-UVPBEK7 MINGW64 04-story-of-DNS  (main)➜ nslookup -type=A google.com
// Server:  XiaoQiang
// Address:  192.168.31.1

// Non-authoritative answer:
// Name:    google.com
// Addresses:  142.250.29.139
//           142.250.29.101
//           142.250.29.102
//           142.250.29.100
//           142.250.29.138
//           142.250.29.113

// user@DESKTOP-UVPBEK7 MINGW64 04-story-of-DNS  (main)➜

// Experiment 4: Find IPv6 records

// user@DESKTOP-UVPBEK7 MINGW64 04-story-of-DNS  (main)➜ nslookup -type=AAAA google.com
// Server:  XiaoQiang
// Address:  192.168.31.1

// Non-authoritative answer:
// Name:    google.com
// Addresses:  2404:6800:4013:804::8a
//           2404:6800:4013:804::66
//           2404:6800:4013:804::8b
//           2404:6800:4013:804::64

// user@DESKTOP-UVPBEK7 MINGW64 04-story-of-DNS  (main)➜

// Experiment 5: Find authoritative nameservers
// user@DESKTOP-UVPBEK7 MINGW64 04-story-of-DNS  (main)➜ nslookup -type=NS example.com
// Server:  XiaoQiang
// Address:  192.168.31.1

// Non-authoritative answer:
// example.com     nameserver = elliott.ns.cloudflare.com
// example.com     nameserver = hera.ns.cloudflare.com

// user@DESKTOP-UVPBEK7 MINGW64 04-story-of-DNS  (main)➜

// Experiment 6: Find mail servers

// user@DESKTOP-UVPBEK7 MINGW64 04-story-of-DNS  (main)➜ nslookup -type=MX gmail.com
// Server:  XiaoQiang
// Address:  192.168.31.1

// Non-authoritative answer:
// gmail.com       MX preference = 30, mail exchanger = alt3.gmail-smtp-in.l.google.com
// gmail.com       MX preference = 20, mail exchanger = alt2.gmail-smtp-in.l.google.com
// gmail.com       MX preference = 40, mail exchanger = alt4.gmail-smtp-in.l.google.com
// gmail.com       MX preference = 5, mail exchanger = gmail-smtp-in.l.google.com
// gmail.com       MX preference = 10, mail exchanger = alt1.gmail-smtp-in.l.google.com

// user@DESKTOP-UVPBEK7 MINGW64 04-story-of-DNS  (main)➜

// Experiment 7: Inspect your local DNS cache

// user@DESKTOP-UVPBEK7 MINGW64 04-story-of-DNS  (main)➜ ipconfig //displaydns

// Windows IP Configuration

//     api.gitkraken.dev
//     ----------------------------------------
//     Record Name . . . . . : api.gitkraken.dev
//     Record Type . . . . . : 1
//     Time To Live  . . . . : 264
//     Data Length . . . . . : 4
//     Section . . . . . . . : Answer
//     A (Host) Record . . . : 172.67.68.156

//     Record Name . . . . . : api.gitkraken.dev
//     Record Type . . . . . : 1
//     Time To Live  . . . . : 264
//     Data Length . . . . . : 4
//     Section . . . . . . . : Answer
//     A (Host) Record . . . : 104.26.14.40

//     Record Name . . . . . : api.gitkraken.dev
//     Record Type . . . . . : 1
//     Time To Live  . . . . : 264
//     Data Length . . . . . : 4
//     Section . . . . . . . : Answer
//     A (Host) Record . . . : 104.26.15.40

//     1.48.22.172.in-addr.arpa
//     ----------------------------------------
//     Record Name . . . . . : 1.48.22.172.in-addr.arpa.
//     Record Type . . . . . : 12
//     Time To Live  . . . . : 430237
//     Data Length . . . . . : 8
//     Section . . . . . . . : Answer
//     PTR Record  . . . . . : DESKTOP-UVPBEK7.mshome.net

//     chatgpt.com
//     ----------------------------------------
//     Record Name . . . . . : chatgpt.com
//     Record Type . . . . . : 1
//     Time To Live  . . . . : 49
//     Data Length . . . . . : 4
//     Section . . . . . . . : Answer
//     A (Host) Record . . . : 104.18.32.47

//     Record Name . . . . . : chatgpt.com
//     Record Type . . . . . : 1
//     Time To Live  . . . . : 49
//     Data Length . . . . . : 4
//     Section . . . . . . . : Answer
//     A (Host) Record . . . : 172.64.155.209

//     desktop-uvpbek7.mshome.net
//     ----------------------------------------
//     No records of type AAAA

//     desktop-uvpbek7.mshome.net
//     ----------------------------------------
//     Record Name . . . . . : DESKTOP-UVPBEK7.mshome.net
//     Record Type . . . . . : 1
//     Time To Live  . . . . : 430236
//     Data Length . . . . . : 4
//     Section . . . . . . . : Answer
//     A (Host) Record . . . : 172.22.48.1

// user@DESKTOP-UVPBEK7 MINGW64 04-story-of-DNS  (main)➜
