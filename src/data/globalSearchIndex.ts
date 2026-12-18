export interface SearchModuleEntry {
  title: string;
  module: string;
  path: string;
  keywords: string;
}

export const GLOBAL_MODULE_ENTRIES: SearchModuleEntry[] = [
  // Time Complexity
  { title: 'Time Complexity Mastery (O(1) to O(n!))', module: 'Complexity', path: '/time-complexity', keywords: 'big o omega theta asymptotic master theorem amortized 1-second rule' },
  { title: 'O(1), O(log n), O(√n), O(n), O(n log n), O(n²), O(2^n), O(n!)', module: 'Complexity', path: '/time-complexity#classes', keywords: 'complexity classes examples' },
  { title: 'Master Theorem & Recurrence Relations', module: 'Complexity', path: '/time-complexity#recurrence', keywords: 'recursion tree substitution master theorem' },
  { title: 'Amortized Time Complexity', module: 'Complexity', path: '/time-complexity#amortized', keywords: 'vector push_back dynamic array two stack queue' },

  // Trees
  { title: 'Tree Fundamentals & N-ary Trees', module: 'Trees', path: '/trees#fundamentals', keywords: 'root leaf depth height subtree' },
  { title: 'Binary Tree & Traversals (Morris O(1))', module: 'Trees', path: '/trees#traversals', keywords: 'preorder inorder postorder level order morris' },
  { title: 'Binary Search Tree (BST)', module: 'Trees', path: '/trees#bst', keywords: 'bst insert delete search successor' },
  { title: 'AVL Tree (LL, RR, LR, RL Rotations)', module: 'Trees', path: '/trees#avl', keywords: 'balance factor self balancing rotation' },
  { title: 'Red-Black Tree', module: 'Trees', path: '/trees#red-black', keywords: 'rbt invariants std::map treemap' },
  { title: 'Binary Heap (Min-Heap & Max-Heap)', module: 'Trees', path: '/trees#heap', keywords: 'priority queue heapify sift up down' },
  { title: 'Trie (Prefix Tree) & Bitwise Trie', module: 'Trees', path: '/trees#trie', keywords: 'autocomplete max xor prefix' },
  { title: 'Segment Tree & Lazy Propagation', module: 'Trees', path: '/trees#segment-tree', keywords: 'range query update lazy' },
  { title: 'Fenwick Tree (Binary Indexed Tree / BIT)', module: 'Trees', path: '/trees#fenwick', keywords: 'prefix sum bit lsb' },
  { title: 'B-Tree & B+ Tree', module: 'Trees', path: '/trees#b-tree', keywords: 'database index disk page' },
  { title: 'Splay Tree, Treap, Suffix Tree & KD-Tree', module: 'Trees', path: '/trees#splay-treap', keywords: 'zig split merge spatial quadtree' },

  // Stacks & Queues
  { title: 'Stack (LIFO), Circular Queue & Deque', module: 'Stack/Queue', path: '/stacks-queues#stack-core', keywords: 'ring buffer fifo lifo deque' },
  { title: 'Monotonic Stack & Sliding Window Maximum', module: 'Stack/Queue', path: '/stacks-queues#monotonic-pattern', keywords: 'next greater histogram trapping rain water' },
  { title: 'LRU Cache, Rotting Oranges & Valid Parentheses', module: 'Stack/Queue', path: '/stacks-queues#prob-lru-cache', keywords: 'famous stack queue problems' },

  // Graphs
  { title: 'BFS, DFS, 0-1 BFS & Topological Sort (Kahn’s)', module: 'Graphs', path: '/graphs#bfs-dfs', keywords: 'bipartite cycle detection dag' },
  { title: 'Dijkstra, Bellman-Ford & Floyd-Warshall', module: 'Graphs', path: '/graphs#dijkstra', keywords: 'shortest path negative weights all pairs' },
  { title: 'Kruskal’s MST, Prim’s MST & DSU (Union-Find)', module: 'Graphs', path: '/graphs#kruskal', keywords: 'minimum spanning tree path compression' },
  { title: 'Tarjan Bridges, Kosaraju SCC, Eulerian & Max Flow', module: 'Graphs', path: '/graphs#bridges-ap', keywords: 'articulation points edmonds karp hierholzer' },

  // Core CS: Database
  { title: 'Database Introduction & 3-Schema Architecture', module: 'DBMS', path: '/database#intro', keywords: 'dbms olap oltp data independence' },
  { title: 'ER Modeling, Keys & Relational Algebra', module: 'DBMS', path: '/database#er-model', keywords: 'super candidate primary foreign key cardinality' },
  { title: 'SQL Joins, CTEs & Window Functions', module: 'DBMS', path: '/database#sql-mastery', keywords: 'inner left rank dense_rank group by having' },
  { title: 'Normalization (1NF, 2NF, 3NF, BCNF, 4NF, 5NF)', module: 'DBMS', path: '/database#normalization', keywords: 'functional dependency closure anomaly' },
  { title: 'B+ Tree, LSM-Tree & Covering Indexes', module: 'DBMS', path: '/database#indexing', keywords: 'clustered non-clustered leftmost prefix' },
  { title: 'Transactions, ACID, MVCC & Isolation Levels', module: 'DBMS', path: '/database#transactions-acid', keywords: 'wal 2pl dirty phantom read snapshot' },
  { title: 'Distributed Databases, CAP Theorem & Sharding', module: 'DBMS', path: '/database#distributed-nosql', keywords: 'nosql consistent hashing 2pc saga quorum' },
  { title: 'SQL Injection, Materialized Views, PITR & Vector DBs', module: 'DBMS', path: '/database#security', keywords: 'rls pgvector pgbouncer star schema' },

  // Core CS: OS
  { title: 'OS Introduction, Dual-Mode, Interrupts & System Calls', module: 'OS', path: '/os#os-intro', keywords: 'ring 0 ring 3 fork exec monolithic microkernel' },
  { title: 'Processes, Threads & Context Switching', module: 'OS', path: '/os#processes-threads', keywords: 'pcb zombie orphan thread' },
  { title: 'CPU Scheduling (FCFS, SJF, SRTF, Round Robin, MLFQ)', module: 'OS', path: '/os#cpu-scheduling', keywords: 'convoy effect starvation aging cfs' },
  { title: 'Synchronization: Mutex, Semaphore, Spinlock & Classics', module: 'OS', path: '/os#synchronization', keywords: 'producer consumer readers writers dining philosophers' },
  { title: 'Deadlocks & Banker’s Algorithm', module: 'OS', path: '/os#deadlocks', keywords: 'coffman conditions safe state rag' },
  { title: 'Memory Management, Paging, TLB & Virtual Memory', module: 'OS', path: '/os#memory-paging', keywords: 'fragmentation page fault lru thrashing belady' },
  { title: 'File Systems (Inodes), RAID, IPC (epoll) & Linux CoW', module: 'OS', path: '/os#filesystems-raid', keywords: 'hard soft link scan mmap containers namespaces cgroups' },

  // Core CS: Computer Networks
  { title: 'OSI vs TCP/IP Model, Switching & Delays', module: 'CN', path: '/cn#osi-tcpip', keywords: 'pdu encapsulation packet circuit transmission propagation' },
  { title: 'Data Link Layer: MAC, ARP, CRC, Sliding Window & CSMA', module: 'CN', path: '/cn#data-link', keywords: 'go back n selective repeat csma cd ca' },
  { title: 'Network Layer: IPv4, CIDR Subnetting, NAT, IPv6 & Routing', module: 'CN', path: '/cn#subnetting-nat', keywords: 'ospf rip bgp icmp traceroute private ip' },
  { title: 'Transport Layer: TCP vs UDP, 3-Way Handshake & Congestion', module: 'CN', path: '/cn#tcp-udp', keywords: 'syn ack time_wait cwnd slow start aimd' },
  { title: 'DNS Resolution, DHCP (DORA) & Ports', module: 'CN', path: '/cn#dns-dhcp', keywords: 'cname mx txt root tld authoritative' },
  { title: 'HTTP/1.1 vs HTTP/2 vs HTTP/3 (QUIC), REST, gRPC & WebSockets', module: 'CN', path: '/cn#http-evolution', keywords: 'multiplexing hol idempotency status codes sse' },
  { title: 'TLS 1.3 Handshake, HTTPS, Forward Secrecy & Proxies', module: 'CN', path: '/cn#tls-security', keywords: 'ecdhe certificate firewall reverse proxy vpn' },
  { title: 'Load Balancing (L4/L7), CDN, Anycast & URL Browser Flow', module: 'CN', path: '/cn#url-flow', keywords: 'google.com what happens when you type url socket' },

  // Interview Prep & Visualizers
  { title: 'C++ STL, Java Collections & 16 DSA Patterns', module: 'Interview Prep', path: '/interview-prep', keywords: 'vector map set priority_queue arraydeque hashmap treeset' },
  { title: '2D Grid Pathfinding (BFS/A*) & Sorting Race Mode', module: 'Visualizer', path: '/visualizer', keywords: 'grid pathfinding race bubble merge quick sort' },
  { title: 'Code Studio (Breakpoints, Recursion & 2D DP Tracer)', module: 'Code Studio', path: '/code-visualizer', keywords: 'debugger call stack trace' },
];
