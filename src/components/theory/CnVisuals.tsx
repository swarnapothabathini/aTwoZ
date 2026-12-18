import React from 'react';
import type { CnVisualKind } from '../../data/cnData';

export const CnDiagram: React.FC<{ kind: CnVisualKind }> = ({ kind }) => {
  switch (kind) {
    case 'osi-tcpip':
      return (
        <svg viewBox="0 0 360 140" className="w-full max-w-sm" role="img" aria-label="OSI Encapsulation Stack">
          {[
            [10, '7-5. Application (Data)', 'fill-indigo-600'],
            [36, '4. Transport (TCP/UDP Segment)', 'fill-sky-600'],
            [62, '3. Network (IP Packet)', 'fill-emerald-600'],
            [88, '2. Data Link (MAC Frame)', 'fill-amber-600'],
            [114, '1. Physical (Bits on Wire)', 'fill-slate-700'],
          ].map(([y, lbl, cls]) => (
            <g key={String(lbl)}>
              <rect x="24" y={Number(y)} width="312" height="22" rx="5" className={String(cls)} />
              <text x="180" y={Number(y) + 15} textAnchor="middle" className="fill-white text-[9.5px] font-bold">
                {lbl}
              </text>
            </g>
          ))}
        </svg>
      );

    case 'data-link':
      return (
        <svg viewBox="0 0 360 115" className="w-full max-w-sm" role="img" aria-label="ARP IP to MAC on LAN">
          <rect x="18" y="34" width="90" height="36" rx="6" className="fill-indigo-600" />
          <text x="63" y="56" textAnchor="middle" className="fill-white text-[9.5px] font-bold">Host A (LAN)</text>
          <line x1="108" y1="45" x2="250" y2="45" className="stroke-amber-500" strokeWidth="1.8" strokeDasharray="4 2" />
          <text x="179" y="38" textAnchor="middle" className="fill-amber-600 dark:fill-amber-400 text-[8.5px] font-bold">ARP Broadcast: Who has .5?</text>
          <line x1="250" y1="62" x2="108" y2="62" className="stroke-emerald-500" strokeWidth="1.8" />
          <text x="179" y="76" textAnchor="middle" className="fill-emerald-600 dark:fill-emerald-400 text-[8.5px] font-bold">Unicast Reply: MAC=00:1A...</text>
          <rect x="250" y="34" width="90" height="36" rx="6" className="fill-emerald-600" />
          <text x="295" y="56" textAnchor="middle" className="fill-white text-[9.5px] font-bold">Host B (.5)</text>
        </svg>
      );

    case 'subnetting-nat':
      return (
        <svg viewBox="0 0 360 115" className="w-full max-w-sm" role="img" aria-label="CIDR and NAT translation">
          <rect x="18" y="20" width="110" height="65" rx="6" className="fill-sky-500/15 stroke-sky-500" />
          <text x="73" y="38" textAnchor="middle" className="fill-sky-700 dark:fill-sky-300 text-[9px] font-bold">Private LAN</text>
          <text x="73" y="56" textAnchor="middle" className="fill-slate-700 dark:fill-slate-200 text-[8.5px] font-mono">192.168.1.10:5100</text>
          <text x="73" y="72" textAnchor="middle" className="fill-slate-700 dark:fill-slate-200 text-[8.5px] font-mono">192.168.1.11:5100</text>
          <rect x="148" y="32" width="66" height="42" rx="6" className="fill-amber-500/20 stroke-amber-500" />
          <text x="181" y="52" textAnchor="middle" className="fill-amber-700 dark:fill-amber-300 text-[9.5px] font-bold">NAT / PAT</text>
          <text x="181" y="65" textAnchor="middle" className="fill-slate-600 dark:fill-slate-300 text-[8px]">Router</text>
          <line x1="128" y1="53" x2="148" y2="53" className="stroke-slate-400" strokeWidth="1.6" />
          <line x1="214" y1="53" x2="236" y2="53" className="stroke-emerald-500" strokeWidth="1.6" />
          <rect x="236" y="26" width="108" height="54" rx="6" className="fill-emerald-500/15 stroke-emerald-500" />
          <text x="290" y="44" textAnchor="middle" className="fill-emerald-700 dark:fill-emerald-300 text-[9px] font-bold">Public IP</text>
          <text x="290" y="60" textAnchor="middle" className="fill-slate-700 dark:fill-slate-200 text-[8.5px] font-mono">203.0.113.5:4001</text>
          <text x="290" y="72" textAnchor="middle" className="fill-slate-700 dark:fill-slate-200 text-[8.5px] font-mono">203.0.113.5:4002</text>
        </svg>
      );

    case 'tcp-handshake':
      return (
        <svg viewBox="0 0 360 125" className="w-full max-w-sm" role="img" aria-label="TCP 3-Way Handshake">
          <rect x="28" y="12" width="64" height="22" rx="5" className="fill-indigo-600" />
          <text x="60" y="27" textAnchor="middle" className="fill-white text-[9.5px] font-bold">Client</text>
          <rect x="268" y="12" width="64" height="22" rx="5" className="fill-emerald-600" />
          <text x="300" y="27" textAnchor="middle" className="fill-white text-[9.5px] font-bold">Server</text>
          <line x1="60" y1="34" x2="60" y2="112" className="stroke-slate-300 dark:stroke-slate-700" strokeWidth="2" />
          <line x1="300" y1="34" x2="300" y2="112" className="stroke-slate-300 dark:stroke-slate-700" strokeWidth="2" />
          <line x1="60" y1="44" x2="300" y2="60" className="stroke-indigo-500" strokeWidth="2" />
          <text x="180" y="47" textAnchor="middle" className="fill-indigo-600 dark:fill-indigo-400 text-[9px] font-mono font-bold">1. SYN (seq=x)</text>
          <line x1="300" y1="68" x2="60" y2="84" className="stroke-emerald-500" strokeWidth="2" />
          <text x="180" y="72" textAnchor="middle" className="fill-emerald-600 dark:fill-emerald-400 text-[9px] font-mono font-bold">2. SYN-ACK (seq=y, ack=x+1)</text>
          <line x1="60" y1="92" x2="300" y2="108" className="stroke-indigo-500" strokeWidth="2" />
          <text x="180" y="96" textAnchor="middle" className="fill-indigo-600 dark:fill-indigo-400 text-[9px] font-mono font-bold">3. ACK (ack=y+1)</text>
        </svg>
      );

    case 'dns-hierarchy':
      return (
        <svg viewBox="0 0 360 120" className="w-full max-w-sm" role="img" aria-label="DNS Resolution Hierarchy">
          {[
            [14, 'Client', 'fill-sky-600'],
            [96, 'Resolver', 'fill-indigo-600'],
            [184, 'Root (.)', 'fill-amber-600'],
            [268, 'TLD (.com)', 'fill-emerald-600'],
          ].map(([x, lbl, cls], i) => (
            <g key={String(lbl)}>
              <rect x={Number(x)} y="38" width="72" height="32" rx="6" className={String(cls)} />
              <text x={Number(x) + 36} y="58" textAnchor="middle" className="fill-white text-[9.5px] font-bold">{lbl}</text>
              {i < 3 && <text x={Number(x) + 77} y="58" className="fill-slate-400 text-xs font-bold">→</text>}
            </g>
          ))}
          <text x="180" y="98" textAnchor="middle" className="fill-slate-500 text-[9px] font-semibold">
            Resolver queries Root → TLD → Authoritative NS → returns IP
          </text>
        </svg>
      );

    case 'http-evolution':
      return (
        <svg viewBox="0 0 360 115" className="w-full max-w-sm" role="img" aria-label="HTTP/1.1 vs HTTP/2 vs HTTP/3">
          <rect x="14" y="20" width="102" height="70" rx="6" className="fill-slate-100 stroke-slate-300 dark:fill-slate-800 dark:stroke-slate-700" />
          <text x="65" y="40" textAnchor="middle" className="fill-slate-800 dark:fill-slate-100 text-[10px] font-bold">HTTP/1.1</text>
          <text x="65" y="58" textAnchor="middle" className="fill-rose-500 text-[8.5px]">1 req / TCP conn</text>
          <text x="65" y="72" textAnchor="middle" className="fill-slate-500 text-[8px]">App + TCP HoL</text>

          <rect x="129" y="20" width="102" height="70" rx="6" className="fill-indigo-500/15 stroke-indigo-500" />
          <text x="180" y="40" textAnchor="middle" className="fill-indigo-600 dark:fill-indigo-400 text-[10px] font-bold">HTTP/2</text>
          <text x="180" y="58" textAnchor="middle" className="fill-emerald-600 dark:fill-emerald-400 text-[8.5px]">Multiplexed TCP</text>
          <text x="180" y="72" textAnchor="middle" className="fill-amber-600 dark:fill-amber-400 text-[8px]">TCP HoL on loss</text>

          <rect x="244" y="20" width="102" height="70" rx="6" className="fill-emerald-500/15 stroke-emerald-500" />
          <text x="295" y="40" textAnchor="middle" className="fill-emerald-600 dark:fill-emerald-400 text-[10px] font-bold">HTTP/3 (QUIC)</text>
          <text x="295" y="58" textAnchor="middle" className="fill-emerald-600 dark:fill-emerald-400 text-[8.5px]">UDP + TLS 1.3</text>
          <text x="295" y="72" textAnchor="middle" className="fill-emerald-600 dark:fill-emerald-400 text-[8px]">Zero HoL • 0-RTT</text>
        </svg>
      );

    case 'tls-handshake':
      return (
        <svg viewBox="0 0 360 120" className="w-full max-w-sm" role="img" aria-label="TLS 1.3 1-RTT Handshake">
          <rect x="24" y="12" width="70" height="22" rx="5" className="fill-indigo-600" />
          <text x="59" y="27" textAnchor="middle" className="fill-white text-[9.5px] font-bold">Client</text>
          <rect x="266" y="12" width="70" height="22" rx="5" className="fill-emerald-600" />
          <text x="301" y="27" textAnchor="middle" className="fill-white text-[9.5px] font-bold">Server</text>
          <line x1="59" y1="34" x2="59" y2="108" className="stroke-slate-300 dark:stroke-slate-700" strokeWidth="2" />
          <line x1="301" y1="34" x2="301" y2="108" className="stroke-slate-300 dark:stroke-slate-700" strokeWidth="2" />
          <line x1="59" y1="44" x2="301" y2="60" className="stroke-indigo-500" strokeWidth="2" />
          <text x="180" y="46" textAnchor="middle" className="fill-indigo-600 dark:fill-indigo-400 text-[8.5px] font-bold">ClientHello + ECDHE KeyShare</text>
          <line x1="301" y1="68" x2="59" y2="84" className="stroke-emerald-500" strokeWidth="2" />
          <text x="180" y="71" textAnchor="middle" className="fill-emerald-600 dark:fill-emerald-400 text-[8.5px] font-bold">ServerHello + Cert + Finished</text>
          <line x1="59" y1="92" x2="301" y2="106" className="stroke-amber-500" strokeWidth="2" />
          <text x="180" y="95" textAnchor="middle" className="fill-amber-600 dark:fill-amber-400 text-[8.5px] font-bold">Encrypted HTTP Data (AES-GCM)</text>
        </svg>
      );

    case 'lb-cdn':
      return (
        <svg viewBox="0 0 360 120" className="w-full max-w-sm" role="img" aria-label="CDN and L7 Load Balancer">
          <rect x="14" y="44" width="60" height="30" rx="5" className="fill-sky-600" />
          <text x="44" y="63" textAnchor="middle" className="fill-white text-[9.5px] font-bold">Users</text>
          <line x1="74" y1="59" x2="100" y2="59" className="stroke-slate-400" strokeWidth="1.6" />
          <rect x="100" y="40" width="76" height="38" rx="6" className="fill-amber-500/20 stroke-amber-500" />
          <text x="138" y="56" textAnchor="middle" className="fill-amber-700 dark:fill-amber-300 text-[9px] font-bold">CDN Edge</text>
          <text x="138" y="69" textAnchor="middle" className="fill-slate-600 dark:fill-slate-300 text-[8px]">Static Cache</text>
          <line x1="176" y1="59" x2="202" y2="59" className="stroke-slate-400" strokeWidth="1.6" />
          <rect x="202" y="40" width="66" height="38" rx="6" className="fill-indigo-600" />
          <text x="235" y="62" textAnchor="middle" className="fill-white text-[9px] font-bold">L7 LB</text>
          <line x1="268" y1="50" x2="294" y2="32" className="stroke-emerald-500" strokeWidth="1.6" />
          <line x1="268" y1="68" x2="294" y2="86" className="stroke-emerald-500" strokeWidth="1.6" />
          <rect x="294" y="18" width="52" height="24" rx="4" className="fill-emerald-600" />
          <text x="320" y="34" textAnchor="middle" className="fill-white text-[8.5px] font-bold">App 1</text>
          <rect x="294" y="74" width="52" height="24" rx="4" className="fill-emerald-600" />
          <text x="320" y="90" textAnchor="middle" className="fill-white text-[8.5px] font-bold">App 2</text>
        </svg>
      );

    case 'url-flow':
      return (
        <svg viewBox="0 0 360 115" className="w-full max-w-sm" role="img" aria-label="Browser URL flow">
          {[
            [10, 'DNS', 'fill-sky-600'],
            [78, 'TCP', 'fill-indigo-600'],
            [146, 'TLS', 'fill-emerald-600'],
            [214, 'HTTP', 'fill-amber-600'],
            [282, 'Render', 'fill-purple-600'],
          ].map(([x, lbl, cls], i) => (
            <g key={String(lbl)}>
              <rect x={Number(x)} y="36" width="56" height="32" rx="6" className={String(cls)} />
              <text x={Number(x) + 28} y="56" textAnchor="middle" className="fill-white text-[9.5px] font-bold">{lbl}</text>
              {i < 4 && <text x={Number(x) + 60} y="56" className="fill-slate-400 text-xs font-bold">→</text>}
            </g>
          ))}
          <text x="180" y="96" textAnchor="middle" className="fill-slate-500 text-[9px] font-semibold">
            End-to-End Request Lifecycle in ~50–150 ms
          </text>
        </svg>
      );

    case 'sockets':
    default:
      return (
        <svg viewBox="0 0 360 115" className="w-full max-w-sm" role="img" aria-label="TCP Socket Lifecycle">
          <rect x="20" y="20" width="320" height="28" rx="6" className="fill-indigo-500/15 stroke-indigo-500" />
          <text x="180" y="38" textAnchor="middle" className="fill-indigo-700 dark:fill-indigo-300 text-[9px] font-mono font-bold">
            Server: socket() → bind() → listen() → accept() → recv/send
          </text>
          <rect x="20" y="64" width="320" height="28" rx="6" className="fill-emerald-500/15 stroke-emerald-500" />
          <text x="180" y="82" textAnchor="middle" className="fill-emerald-700 dark:fill-emerald-300 text-[9px] font-mono font-bold">
            Client: socket() → connect() → send/recv → close()
          </text>
        </svg>
      );
  }
};
