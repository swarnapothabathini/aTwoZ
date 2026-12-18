export type CnVisualKind =
  | 'osi-tcpip'
  | 'data-link'
  | 'subnetting-nat'
  | 'tcp-handshake'
  | 'dns-hierarchy'
  | 'http-evolution'
  | 'tls-handshake'
  | 'lb-cdn'
  | 'url-flow'
  | 'sockets';

export interface CnSectionItem {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  badge: string;
  visualKind: CnVisualKind;
  overview: string;
  keyConcepts: Array<{ title: string; detail: string }>;
  comparisonTable?: {
    headers: string[];
    rows: string[][];
  };
  stepByStepFlow?: {
    title: string;
    steps: string[];
  };
  codeTitle: string;
  codeLanguage: 'cpp' | 'python' | 'javascript';
  code: string;
  interviewNotes: string[];
  pitfalls: string[];
}

export const CN_SECTIONS_PART_1: CnSectionItem[] = [
  {
    id: 'osi-tcpip',
    number: '01',
    title: 'CN Introduction, Switching & OSI vs TCP/IP Models',
    subtitle: '7-Layer OSI vs 4-Layer TCP/IP, Encapsulation, PDUs, Packet vs Circuit Switching & Delays',
    badge: 'CN Foundation',
    visualKind: 'osi-tcpip',
    overview:
      'Computer Networks connect autonomous devices to exchange data reliably. Modern networking uses layered architectures—the theoretical 7-layer OSI Model and the practical 4-layer TCP/IP Model—so each layer solves one concern and encapsulates data from the layer above with its own header.',
    keyConcepts: [
      {
        title: '7-Layer OSI Model & PDUs',
        detail:
          '7. Application (Data: HTTP, DNS) → 6. Presentation (Data: TLS encryption, compression) → 5. Session (Data: session sync) → 4. Transport (Segment/Datagram: TCP, UDP) → 3. Network (Packet: IP, ICMP) → 2. Data Link (Frame: Ethernet MAC) → 1. Physical (Bits: cables, Wi-Fi radio).',
      },
      {
        title: 'Circuit Switching vs Packet Switching',
        detail:
          'Circuit Switching (legacy telephone) reserves a dedicated physical path end-to-end (constant bandwidth, wasted when idle). Packet Switching (Internet) splits data into packets that share links dynamically (statistically multiplexed, resilient to node failures).',
      },
      {
        title: '4 Network Delays (D_total)',
        detail:
          '1) Processing Delay (header check). 2) Queueing Delay (waiting in router buffer — causes packet loss on overflow). 3) Transmission Delay = L / R (packet size / link bandwidth). 4) Propagation Delay = d / s (distance / speed of light in medium).',
      },
    ],
    comparisonTable: {
      headers: ['OSI Layer', 'TCP/IP Layer', 'PDU', 'Key Protocols / Devices'],
      rows: [
        ['7. Application, 6. Presentation, 5. Session', 'Application', 'Data', 'HTTP/S, DNS, DHCP, SMTP, SSH, TLS'],
        ['4. Transport', 'Transport', 'Segment / Datagram', 'TCP, UDP, QUIC'],
        ['3. Network', 'Internet', 'Packet', 'IPv4, IPv6, ICMP, OSPF, BGP, Router'],
        ['2. Data Link', 'Network Access', 'Frame', 'Ethernet (802.3), Wi-Fi (802.11), ARP, Switch'],
        ['1. Physical', 'Network Access', 'Bits', 'Fiber, Cat6, Radio waves, Hub, Repeater'],
      ],
    },
    codeTitle: 'Calculating Total Packet Delay in C++',
    codeLanguage: 'cpp',
    code: `// Total single-hop delay (ms) = (L/R + d/s + queueing + proc) * 1000
double totalDelayMs(double packetBits, double bandwidthBps,
                    double distMeters, double propSpeedMps, double queueMs) {
    double transmissionMs = (packetBits / bandwidthBps) * 1000.0;
    double propagationMs  = (distMeters / propSpeedMps) * 1000.0;
    return transmissionMs + propagationMs + queueMs;
}`,
    interviewNotes: [
      'A Switch operates at Layer 2 (forwards Frames using MAC addresses); a Router operates at Layer 3 (forwards Packets using IP addresses); an L7 Load Balancer operates at Layer 7 (inspects HTTP headers/URLs).',
    ],
    pitfalls: [
      'Confusing Transmission Delay (depends on packet size & bandwidth) with Propagation Delay (depends strictly on physical distance & medium speed).',
    ],
  },
  {
    id: 'data-link',
    number: '02',
    title: 'Data Link Layer: MAC, ARP, Error Control & CSMA',
    subtitle: '48-bit MAC, ARP Resolution, CRC, Go-Back-N vs Selective Repeat & CSMA/CD vs CSMA/CA',
    badge: 'Layer 2',
    visualKind: 'data-link',
    overview:
      'The Data Link Layer moves Frames across a single physical link (hop-to-hop). It handles framing, physical MAC addressing, error detection (CRC), reliable sliding-window protocols, and medium access control.',
    keyConcepts: [
      {
        title: 'MAC Address vs IP Address & ARP',
        detail:
          'MAC is a permanent 48-bit (6-byte, e.g., `00:1A:2B:3C:4D:5E`) hardware address burned into the NIC, used within the local LAN. IP is a logical Layer-3 address used end-to-end across networks. ARP (Address Resolution Protocol) broadcasts "Who has IP X?" to resolve IP → MAC on a LAN.',
      },
      {
        title: 'Error Detection: Parity, Checksum & CRC',
        detail:
          'Parity detects odd bit flips. Internet Checksum (16-bit one’s complement sum) is used in IP/TCP/UDP. CRC (Cyclic Redundancy Check, polynomial modulo-2 division) detects burst errors reliably in Ethernet.',
      },
      {
        title: 'Sliding Window ARQ: Stop-and-Wait, Go-Back-N & Selective Repeat',
        detail:
          'Stop-and-Wait: 1 frame in flight (low utilization). Go-Back-N (GBN): sender window N, receiver window 1—if frame k is lost, retransmits k and all subsequent frames. Selective Repeat (SR): both windows N—retransmits ONLY the lost frame.',
      },
      {
        title: 'CSMA/CD (Ethernet) vs CSMA/CA (Wi-Fi)',
        detail:
          'Wired Ethernet uses CSMA/CD (Collision Detection: listen, transmit, abort & exponential backoff on collision). Wireless Wi-Fi cannot detect collisions while transmitting, so it uses CSMA/CA (Collision Avoidance) with RTS/CTS & ACK.',
      },
    ],
    codeTitle: 'ARP Broadcast & Subnet Local Delivery Logic (Python)',
    codeLanguage: 'python',
    code: `def next_hop_mac(dest_ip: str, my_ip: str, mask: str, gateway_ip: str, arp_table: dict[str, str]) -> str:
    # If destination is in same subnet, ARP for dest_ip; else ARP for default gateway!
    same_subnet = (dest_ip.rsplit('.', 1)[0] == my_ip.rsplit('.', 1)[0])
    target_ip = dest_ip if same_subnet else gateway_ip
    return arp_table.get(target_ip, "BROADCAST FF:FF:FF:FF:FF:FF (ARP Request)")`,
    interviewNotes: [
      'As a packet travels across 5 routers, its Source/Dest **IP** stay the same (unless NATted), while its Source/Dest **MAC** change on EVERY single hop!',
    ],
    pitfalls: [
      'Broadcast ARP requests do NOT cross a Router—routers separate Broadcast Domains, whereas Switches separate Collision Domains.',
    ],
  },
  {
    id: 'subnetting-nat',
    number: '03',
    title: 'Network Layer: IPv4, CIDR Subnetting, NAT, IPv6 & Routing',
    subtitle: 'CIDR Masks, Private IPs, NAT/PAT, ICMP, OSPF (Dijkstra) vs RIP vs BGP',
    badge: 'Layer 3',
    visualKind: 'subnetting-nat',
    overview:
      'The Network Layer delivers Packets end-to-end across interconnected networks using IP addresses and routing tables. Understanding CIDR subnetting, NAT, and routing protocols is mandatory for backend and SRE interviews.',
    keyConcepts: [
      {
        title: 'CIDR Subnetting (`/p`)',
        detail:
          'A `/24` mask (`255.255.255.0`) reserves 24 bits for the Network ID and `32 - 24 = 8` bits for hosts, giving `2⁸ - 2 = 254` usable host IPs (excluding Network ID `.0` and Broadcast `.255`). Formula: usable hosts = `2^(32 - p) - 2`.',
      },
      {
        title: 'Private IPv4 Ranges (RFC 1918) & NAT / PAT',
        detail:
          'Private ranges (not routable on public internet): `10.0.0.0/8`, `172.16.0.0/12`, `192.168.0.0/16` (plus `127.0.0.0/8` loopback). NAT/PAT maps many private `(IP, Port)` pairs behind one public IP using a translation table.',
      },
      {
        title: 'IPv4 vs IPv6 & ICMP',
        detail:
          'IPv4 is 32-bit (~4.3B addresses); IPv6 is 128-bit (3.4 × 10³⁸ addresses, fixed 40-byte header, no NAT needed). ICMP (`ping`, `traceroute`) uses Echo Request/Reply and `TTL Exceeded` messages.',
      },
      {
        title: 'Routing Protocols: RIP vs OSPF vs BGP',
        detail:
          'RIP (Intra-AS, Distance Vector / Bellman-Ford, metric = hop count ≤ 15). OSPF (Intra-AS, Link State / Dijkstra, metric = bandwidth cost, fast convergence). BGP (Inter-AS, Path Vector over TCP 179—the routing glue of the global Internet!).',
      },
    ],
    comparisonTable: {
      headers: ['CIDR Prefix', 'Subnet Mask', 'Total IPs', 'Usable Hosts'],
      rows: [
        ['/24', '255.255.255.0', '256', '254'],
        ['/25', '255.255.255.128', '128', '126'],
        ['/26', '255.255.255.192', '64', '62'],
        ['/28', '255.255.255.240', '16', '14'],
        ['/30', '255.255.255.252', '4', '2 (Point-to-Point links)'],
      ],
    },
    codeTitle: 'CIDR Network, Broadcast & Usable Host Calculator (Python)',
    codeLanguage: 'python',
    code: `import ipaddress

net = ipaddress.ip_network("192.168.10.0/26", strict=False)
print("Network ID :", net.network_address)   # 192.168.10.0
print("Broadcast  :", net.broadcast_address) # 192.168.10.63
print("Usable     :", net.num_addresses - 2) # 62 hosts`,
    interviewNotes: [
      'How does `traceroute` work? It sends packets with `TTL = 1, 2, 3, ...`; each router decrements TTL and replies with `ICMP Time Exceeded` when TTL hits 0, revealing every hop along the path!',
    ],
    pitfalls: [
      'Forgetting to subtract 2 (Network address & Broadcast address) when computing usable host IPs in IPv4.',
    ],
  },
  {
    id: 'tcp-udp',
    number: '04',
    title: 'Transport Layer: TCP vs UDP, Handshake & Congestion Control',
    subtitle: '3-Way Handshake, 4-Way Teardown, TIME_WAIT, Sliding Window & Slow Start / AIMD',
    badge: 'Layer 4 Core',
    visualKind: 'tcp-handshake',
    overview:
      'The Transport Layer provides process-to-process communication using 16-bit Ports (0–65535). TCP offers reliable, ordered, congestion-controlled byte streams; UDP offers minimal, connectionless, low-latency datagrams.',
    keyConcepts: [
      {
        title: 'TCP 3-Way Handshake & 4-Way Teardown',
        detail:
          'Connect: Client sends `SYN(seq=x)` → Server replies `SYN-ACK(seq=y, ack=x+1)` → Client sends `ACK(ack=y+1)`. Close: `FIN → ACK`, `FIN → ACK`; active closer waits in `TIME_WAIT` (2 × MSL) so delayed packets don’t corrupt a new connection on the same port.',
      },
      {
        title: 'Flow Control vs Congestion Control',
        detail:
          'Flow Control protects the RECEIVER from buffer overflow via advertised `rwnd`. Congestion Control protects the NETWORK via `cwnd`: Slow Start (exponential 1, 2, 4... up to `ssthresh`), Congestion Avoidance (linear +1/RTT), Fast Retransmit (on 3 duplicate ACKs → halve `cwnd` instead of dropping to 1!).',
      },
      {
        title: 'When to Choose UDP over TCP',
        detail:
          'Real-time voice/video calls (WebRTC), online gaming, DNS queries, and QUIC/HTTP3—where retransmitting stale packets causes worse lag than dropping them.',
      },
    ],
    comparisonTable: {
      headers: ['Feature', 'TCP', 'UDP'],
      rows: [
        ['Connection', 'Connection-oriented (3-way handshake)', 'Connectionless (zero handshake)'],
        ['Reliability & Order', 'Guaranteed (ACKs, Seq #, Retransmit)', 'Best-effort (packets can drop/reorder)'],
        ['Header Size', '20–60 bytes', '8 bytes'],
        ['Flow / Congestion Ctrl', 'Yes (rwnd + cwnd AIMD)', 'No'],
        ['Use Cases', 'HTTP/1.1 & 2, SSH, SQL DBs, Email', 'DNS, VoIP, Gaming, Video, HTTP/3 (QUIC)'],
      ],
    },
    codeTitle: 'TCP Congestion Control AIMD Simulation (Python)',
    codeLanguage: 'python',
    code: `cwnd, ssthresh = 1, 16
for rtt in range(1, 10):
    if rtt == 6: # Simulate 3 Duplicate ACKs (Fast Recovery)
        ssthresh = max(2, cwnd // 2)
        cwnd = ssthresh
    elif cwnd < ssthresh:
        cwnd *= 2   # Slow Start (exponential)
    else:
        cwnd += 1   # Congestion Avoidance (linear)
    print(f"RTT {rtt}: cwnd={cwnd}, ssthresh={ssthresh}")`,
    interviewNotes: [
      'Why a 3-way handshake instead of 2-way? Both sides must synchronize initial sequence numbers (`ISN`) and confirm the other side can both send AND receive.',
    ],
    pitfalls: [
      'Confusing `TIME_WAIT` (active closer waiting 2·MSL for stray packets) with `CLOSE_WAIT` (passive closer’s app forgot to call `close()` — a classic socket leak bug!).',
    ],
  },
  {
    id: 'dns-dhcp',
    number: '05',
    title: 'Application Layer: DNS, DHCP, SMTP & SSH',
    subtitle: 'DNS Recursive vs Iterative Resolution, Record Types, DHCP DORA & Well-Known Ports',
    badge: 'Layer 7 Services',
    visualKind: 'dns-hierarchy',
    overview:
      'Application-layer infrastructure protocols make the Internet human-usable: DHCP automatically assigns IP addresses, and DNS translates human domain names (`api.example.com`) into IP addresses.',
    keyConcepts: [
      {
        title: 'DNS Resolution Hierarchy (Port 53)',
        detail:
          'Browser/OS Cache → Recursive Resolver (ISP / `8.8.8.8`) → Root Server (`.`) → TLD Server (`.com`) → Authoritative Nameserver (`example.com`). Resolver queries iteratively so the client only makes 1 recursive request! Uses UDP 53 for small queries and TCP 53 for responses >512 bytes / zone transfers.',
      },
      {
        title: 'Key DNS Record Types',
        detail:
          '`A` (IPv4), `AAAA` (IPv6), `CNAME` (alias to another domain), `MX` (mail server), `NS` (authoritative nameserver), `TXT` (SPF/DKIM verification).',
      },
      {
        title: 'DHCP DORA Process (UDP 67/68)',
        detail:
          '1) Discover (client broadcasts `0.0.0.0 → 255.255.255.255`). 2) Offer (server proposes IP + lease). 3) Request (client accepts offer). 4) Acknowledge (server confirms lease + subnet mask + gateway + DNS).',
      },
    ],
    comparisonTable: {
      headers: ['Protocol', 'Port', 'Transport', 'Purpose'],
      rows: [
        ['HTTP / HTTPS', '80 / 443', 'TCP (QUIC for H3)', 'Web & APIs'],
        ['DNS', '53', 'UDP (TCP fallback)', 'Domain → IP resolution'],
        ['DHCP', '67 / 68', 'UDP', 'Dynamic IP assignment (DORA)'],
        ['SSH / SFTP', '22', 'TCP', 'Encrypted remote shell & file transfer'],
        ['SMTP / IMAP', '25,587 / 143,993', 'TCP', 'Sending / Reading emails'],
      ],
    },
    codeTitle: 'DNS Lookup & Record Inspection (Python)',
    codeLanguage: 'python',
    code: `import socket

hostname = "www.google.com"
# Performs OS DNS resolution (getaddrinfo) returning IPv4/IPv6 addresses
infos = socket.getaddrinfo(hostname, 443, type=socket.SOCK_STREAM)
ips = sorted({info[4][0] for info in infos})
print(f"{hostname} -> {ips}")`,
    interviewNotes: [
      'Why can’t a root/apex domain (`example.com`) normally use a `CNAME`? Because RFC rules forbid `CNAME` alongside `NS`/`SOA` records at the zone apex (use `ALIAS`/`ANAME` flattening instead).',
    ],
    pitfalls: [
      'Setting DNS TTL too high before a server migration causes clients to hit the old IP for hours; lower TTL to 60s beforehand.',
    ],
  },
];
