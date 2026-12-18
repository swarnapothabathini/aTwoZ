import type { CnSectionItem } from './cnData';

export const CN_SECTIONS_PART_2: CnSectionItem[] = [
  {
    id: 'http-evolution',
    number: '06',
    title: 'Web & APIs: HTTP/1.1 vs HTTP/2 vs HTTP/3, REST, WebSockets & gRPC',
    subtitle: 'Multiplexing, Head-of-Line Blocking, QUIC, Idempotency, Status Codes & Real-Time Protocols',
    badge: 'Web Protocols',
    visualKind: 'http-evolution',
    overview:
      'Modern backend systems communicate primarily over HTTP. Knowing how HTTP evolved from text-based HTTP/1.1 to multiplexed HTTP/2 and UDP-based HTTP/3 (QUIC)—plus when to pick REST, GraphQL, gRPC, WebSockets, or SSE—is a staple of SDE & System Design interviews.',
    keyConcepts: [
      {
        title: 'HTTP/1.1 vs HTTP/2 vs HTTP/3 (QUIC)',
        detail:
          'HTTP/1.1: Text headers, 1 request/response at a time per TCP connection (Application-level Head-of-Line blocking → browsers open 6 connections). HTTP/2: Binary framing + **Multiplexing** many streams over ONE TCP connection + HPACK header compression (still suffers TCP-level HoL blocking on packet loss!). HTTP/3 (QUIC over UDP): Independent streams over UDP + built-in TLS 1.3 + 0-RTT/1-RTT + Connection Migration (survives Wi-Fi ↔ 5G switch!).',
      },
      {
        title: 'HTTP Methods & Idempotency',
        detail:
          'Safe & Idempotent: `GET`, `HEAD`, `OPTIONS`. Idempotent (repeating N times has same server state as once): `PUT` (full replace), `DELETE`. NOT Idempotent: `POST` (creates new resource each call), `PATCH` (usually non-idempotent).',
      },
      {
        title: 'REST vs GraphQL vs gRPC vs WebSockets vs SSE',
        detail:
          'REST: JSON over HTTP, cacheable, standard CRUD. GraphQL: Client specifies exact fields (avoids over/under-fetching). gRPC: Protobuf binary over HTTP/2 (ultra-fast microservices). WebSockets: Full-duplex bidirectional persistent connection (chat, live trading). SSE: Unidirectional server→client push over HTTP (AI streaming tokens!).',
      },
    ],
    comparisonTable: {
      headers: ['Version', 'Transport', 'Multiplexing', 'HoL Blocking?', 'Handshake'],
      rows: [
        ['HTTP/1.1', 'TCP', 'No (pipelining broken)', 'App + TCP HoL', 'TCP + TLS (2–3 RTT)'],
        ['HTTP/2', 'TCP', 'Yes (1 TCP conn)', 'TCP-level HoL only', 'TCP + TLS'],
        ['HTTP/3 (QUIC)', 'UDP', 'Yes (independent streams)', 'None!', '0–1 RTT (QUIC+TLS 1.3)'],
      ],
    },
    codeTitle: 'Idempotency Key Pattern for Safe POST Payments (JavaScript / Fetch)',
    codeLanguage: 'javascript',
    code: `// Making a non-idempotent POST payment safe against network retries:
async function chargePayment(orderId, amount, idempotencyKey) {
  const res = await fetch('https://api.example.com/v1/charges', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Idempotency-Key': idempotencyKey, // Server caches result by this key!
    },
    body: JSON.stringify({ orderId, amount }),
  });
  return res.json();
}`,
    interviewNotes: [
      'Key HTTP Status Codes: `200 OK`, `201 Created`, `204 No Content`, `301/302 Redirect`, `304 Not Modified`, `400 Bad Request`, `401 Unauthorized` (unauthenticated), `403 Forbidden` (no permission), `404 Not Found`, `409 Conflict`, `429 Too Many Requests`, `500 Internal Error`, `502 Bad Gateway`, `503 Service Unavailable`, `504 Gateway Timeout`.',
    ],
    pitfalls: [
      'Confusing `401 Unauthorized` (who are you? missing/invalid token) with `403 Forbidden` (I know who you are, but you lack permission).',
    ],
  },
  {
    id: 'tls-security',
    number: '07',
    title: 'Network Security: TLS 1.3 Handshake, HTTPS, Firewalls & VPNs',
    subtitle: 'Symmetric vs Asymmetric Crypto, ECDHE Forward Secrecy, X.509 CA Chain & Reverse Proxies',
    badge: 'Security',
    visualKind: 'tls-handshake',
    overview:
      'HTTPS = HTTP over TLS (Transport Layer Security). TLS uses slow Asymmetric cryptography (RSA/ECDSA + ECDHE) ONLY during the handshake to authenticate the server and agree on a shared secret, then switches to fast Symmetric cryptography (AES-GCM / ChaCha20) for all bulk traffic.',
    keyConcepts: [
      {
        title: 'TLS 1.3 Handshake (1-RTT, Faster & Safer)',
        detail:
          '1) ClientHello: sends supported cipher suites + ECDHE public key share. 2) ServerHello: picks cipher, sends its ECDHE key share + X.509 Certificate + Signature + Finished (all encrypted after ServerHello!). 3) Client verifies CA certificate chain, derives identical symmetric session key via ECDHE, sends Finished + encrypted HTTP request immediately!',
      },
      {
        title: 'Perfect Forward Secrecy (PFS)',
        detail:
          'Using ephemeral Diffie-Hellman (ECDHE) generates a fresh session key per connection—even if a hacker steals the server’s long-term private key years later, they CANNOT decrypt past recorded traffic!',
      },
      {
        title: 'Forward Proxy vs Reverse Proxy & Firewalls',
        detail:
          'Forward Proxy sits in front of CLIENTS (hides client IP, content filtering). Reverse Proxy (Nginx, Cloudflare) sits in front of SERVERS (TLS termination, caching, DDoS protection, load balancing). Stateful Firewalls track active TCP connection tables.',
      },
    ],
    codeTitle: 'Verifying TLS Certificate & Cipher Info (Python ssl)',
    codeLanguage: 'python',
    code: `import ssl, socket

ctx = ssl.create_default_context()
with ctx.wrap_socket(socket.socket(), server_hostname="example.com") as s:
    s.connect(("example.com", 443))
    print("Protocol:", s.version())   # e.g., TLSv1.3
    print("Cipher  :", s.cipher())    # e.g., ('TLS_AES_256_GCM_SHA384', ...)`,
    interviewNotes: [
      'Why doesn’t HTTPS use Asymmetric (RSA) encryption for the entire HTTP response? Asymmetric math is ~1000× slower than Symmetric AES-GCM hardware instructions (`AES-NI`).',
    ],
    pitfalls: [
      'Assuming HTTPS encrypts the domain name in DNS—standard DNS is plaintext unless using DoH (DNS over HTTPS) or ECH (Encrypted Client Hello).',
    ],
  },
  {
    id: 'lb-cdn',
    number: '08',
    title: 'Load Balancing (L4 vs L7), CDN & Anycast',
    subtitle: 'Round Robin, Least Connections, Consistent Hashing, Edge PoPs & TLS Termination',
    badge: 'Scalability',
    visualKind: 'lb-cdn',
    overview:
      'Load Balancers distribute incoming traffic across healthy backend servers, eliminating single points of failure. CDNs (Content Delivery Networks) cache static and edge-computed assets geographically close to users.',
    keyConcepts: [
      {
        title: 'L4 (Transport) vs L7 (Application) Load Balancers',
        detail:
          'L4 LB routes packets based on IP + TCP/UDP Port (no TLS decryption needed, ultra-high throughput, e.g., AWS NLB). L7 LB terminates TLS and inspects HTTP URLs, headers, and cookies to route `/api/*` vs `/static/*` (e.g., Nginx, Envoy, AWS ALB).',
      },
      {
        title: 'Load Balancing Algorithms',
        detail:
          'Round Robin (equal servers), Weighted Round Robin (varying capacity), Least Connections (varying request duration), IP/Consistent Hashing (session stickiness or cache affinity).',
      },
      {
        title: 'CDN & Anycast',
        detail:
          'Push CDN (you upload assets) vs Pull CDN (edge fetches from origin on cache miss and caches by `Cache-Control` TTL). Anycast announces the SAME IP from dozens of global PoPs via BGP so users automatically hit the nearest edge.',
      },
    ],
    codeTitle: 'Consistent Hashing Ring Concept (Python)',
    codeLanguage: 'python',
    code: `import bisect, hashlib

class ConsistentHashRing:
    def __init__(self, nodes: list[str], vnodes: int = 50):
        self.ring, self.keys = {}, []
        for node in nodes:
            for i in range(vnodes):
                h = int(hashlib.md5(f"{node}#{i}".encode()).hexdigest(), 16)
                self.ring[h] = node
                self.keys.append(h)
        self.keys.sort()

    def get_node(self, req_key: str) -> str:
        h = int(hashlib.md5(req_key.encode()).hexdigest(), 16)
        idx = bisect.bisect_left(self.keys, h) % len(self.keys)
        return self.ring[self.keys[idx]]`,
    interviewNotes: [
      'Use `Cache-Control: public, max-age=31536000, immutable` with content-hashed filenames (`app.8a3f2.js`) for instant CDN caching with zero stale-cache bugs.',
    ],
    pitfalls: [
      'Storing user sessions in local server RAM forces Sticky Sessions on the LB; store sessions in Redis instead so any server can handle any request.',
    ],
  },
  {
    id: 'url-flow',
    number: '09',
    title: 'What Happens When You Type a URL in the Browser?',
    subtitle: 'End-to-End Flow: URL Parse → HSTS → DNS → TCP → TLS → HTTP → LB/CDN → Render',
    badge: '#1 Interview Question',
    visualKind: 'url-flow',
    overview:
      'This classic FAANG question tests whether you can connect Application, Security, Transport, Network, and Data Link layers into one cohesive end-to-end story.',
    keyConcepts: [
      {
        title: 'Phase 1: URL Parse, HSTS & DNS Lookup',
        detail:
          'Browser parses scheme/host/path, checks HSTS preload list (upgrades `http://` → `https://` locally), then resolves IP via Browser Cache → OS Cache → `/etc/hosts` → Recursive DNS Resolver → Root → TLD → Authoritative.',
      },
      {
        title: 'Phase 2: ARP, TCP 3-Way Handshake & TLS 1.3',
        detail:
          'OS ARPs default gateway MAC, completes TCP `SYN → SYN-ACK → ACK` on port 443, and runs TLS 1.3 `ClientHello ↔ ServerHello` to verify the CA certificate and derive symmetric session keys.',
      },
      {
        title: 'Phase 3: HTTP Request, CDN/LB & Browser Render',
        detail:
          'Browser sends encrypted `GET / HTTP/2`. CDN Edge or L7 Load Balancer routes to backend service. Server returns `200 OK` HTML; browser parses HTML → DOM + CSS → CSSOM → Render Tree → Layout → Paint.',
      },
    ],
    stepByStepFlow: {
      title: '8-Step End-to-End Checklist',
      steps: [
        '1. Parse URL & check HSTS cache (force HTTPS).',
        '2. DNS Resolution: Browser → OS → Resolver → Root → TLD → Auth → IP.',
        '3. TCP 3-Way Handshake (SYN, SYN-ACK, ACK) to IP:443.',
        '4. TLS 1.3 Handshake (1-RTT ECDHE key exchange + Certificate verification).',
        '5. Send encrypted HTTP/2 GET request.',
        '6. Edge CDN / L7 Load Balancer routes request to healthy origin server.',
        '7. Origin queries DB/Cache and streams back HTTP 200 HTML.',
        '8. Browser builds DOM + CSSOM → Layout → Paint pixels on screen.',
      ],
    },
    codeTitle: 'Inspecting DNS + TCP + TLS + HTTP Timing with curl',
    codeLanguage: 'javascript',
    code: `// Run in terminal to see every phase's exact latency in milliseconds:
// curl -w "dns:%{time_namelookup} tcp:%{time_connect} tls:%{time_appconnect} ttfb:%{time_starttransfer} total:%{time_total}\\n" -o /dev/null -s https://example.com`,
    interviewNotes: [
      'Always tailor the depth to your interviewer: mention HSTS, ARP for gateway MAC, TCP congestion window, TLS Forward Secrecy, and CDN/Reverse Proxy.',
    ],
    pitfalls: [
      'Skipping the TLS handshake or jumping straight from DNS to "server sends HTML" without mentioning TCP.',
    ],
  },
  {
    id: 'sockets',
    number: '10',
    title: 'Socket Programming, Diagnostics & Troubleshooting',
    subtitle: 'TCP Server/Client Socket Lifecycle, ping, dig, ss, tcpdump & 502 vs 504 Errors',
    badge: 'Practical & SRE',
    visualKind: 'sockets',
    overview:
      'Every networked server—from Nginx to PostgreSQL—uses OS Socket syscalls under the hood. Knowing the socket lifecycle and production CLI tools lets you diagnose latency, dropped packets, and gateway errors.',
    keyConcepts: [
      {
        title: 'TCP Server vs Client Socket Lifecycle',
        detail:
          'Server: `socket()` → `bind(IP, Port)` → `listen(backlog)` → `accept()` (blocks until client connects, returns new client FD) → `recv()/send()` → `close()`. Client: `socket()` → `connect(serverIP, Port)` → `send()/recv()` → `close()`.',
      },
      {
        title: 'Essential CLI Diagnostic Toolkit',
        detail:
          '`ping` (ICMP reachability & RTT), `traceroute` / `mtr` (hop-by-hop latency), `dig` / `nslookup` (DNS records), `ss -tulnp` / `netstat` (listening ports & socket states like `TIME_WAIT`/`CLOSE_WAIT`), `curl -v` (HTTP + TLS headers), `tcpdump` / Wireshark (packet capture).',
      },
      {
        title: '502 Bad Gateway vs 503 vs 504 Gateway Timeout',
        detail:
          '`502 Bad Gateway`: Upstream server crashed, returned invalid HTTP, or refused connection (`ECONNREFUSED`). `503 Service Unavailable`: Server/LB overloaded or in maintenance. `504 Gateway Timeout`: Upstream accepted connection but took too long to respond.',
      },
    ],
    codeTitle: 'Minimal TCP Echo Server Lifecycle (Python socket)',
    codeLanguage: 'python',
    code: `import socket

with socket.socket(socket.AF_INET, socket.SOCK_STREAM) as srv:
    srv.setsockopt(socket.SOL_SOCKET, socket.SO_REUSEADDR, 1) # Avoid TIME_WAIT bind error
    srv.bind(("127.0.0.1", 8080))
    srv.listen(128)
    conn, addr = srv.accept() # Blocks until TCP 3-way handshake completes
    with conn:
        data = conn.recv(1024)
        conn.sendall(data)`,
    interviewNotes: [
      'Why set `SO_REUSEADDR` on servers? So restarting a server doesn’t fail with `Address already in use` while old sockets are still in `TIME_WAIT`.',
    ],
    pitfalls: [
      'Confusing `Connection Refused` (server reachable, no process listening on that port → immediate TCP `RST`) with `Connection Timed Out` (firewall dropping packets silently or host unreachable).',
    ],
  },
];
