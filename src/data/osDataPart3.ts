import type { OsSectionItem } from './osData';

export const OS_SECTIONS_PART_3: OsSectionItem[] = [
  {
    id: 'virtual-memory',
    number: '07',
    title: 'Virtual Memory & Page Replacement Algorithms',
    subtitle: 'Demand Paging, Page Faults, Thrashing, Belady’s Anomaly, FIFO, Optimal, LRU & Clock',
    badge: 'Virtual Memory',
    visualKind: 'page-replacement',
    overview:
      'Virtual Memory lets programs use more address space than physical RAM by keeping only active pages in RAM (Demand Paging) and storing inactive pages in Swap space on disk. When a program accesses a valid page not currently in RAM, the CPU triggers a Page Fault.',
    keyConcepts: [
      {
        title: 'Page Fault Handling Steps',
        detail:
          '1) MMU sees Valid/Present bit = 0 → raises Page Fault trap to OS. 2) OS checks if address is legal (if not → SIGSEGV). 3) Finds a free RAM frame (or evicts a victim page; writes to disk if Dirty bit = 1). 4) Loads page from disk, updates Page Table (`valid = 1`), and restarts the faulting instruction.',
      },
      {
        title: 'Page Replacement Algorithms',
        detail:
          'FIFO: Evicts oldest page; suffers from Belady’s Anomaly (more frames can cause MORE page faults!). Optimal (Belady’s): Evicts page used farthest in future (theoretical benchmark). LRU: Evicts Least Recently Used (stack algorithm, no Belady’s anomaly). Clock / Second-Chance: Approximates LRU in O(1) using a circular pointer & 1 Reference Bit.',
      },
      {
        title: 'Thrashing & Working Set Model',
        detail:
          'When total active Working Sets exceed physical RAM, processes spend almost 100% of their time swapping pages in and out—CPU utilization plummets! Fixed by Working-Set allocation, Page-Fault Frequency (PFF) control, or suspending processes.',
      },
    ],
    comparisonTable: {
      headers: ['Algorithm', 'Belady’s Anomaly?', 'Overhead', 'Notes'],
      rows: [
        ['FIFO', 'Yes (can worsen with more frames)', 'Lowest (queue)', 'Poor hit rate on hot pages'],
        ['Optimal', 'No', 'Impossible online', 'Needs future knowledge; theoretical lower bound'],
        ['LRU', 'No (Stack property)', 'High without hardware', 'Implemented via DLL + HashMap in software'],
        ['Clock (2nd Chance)', 'No', 'Very Low (1 ref bit)', 'Used in real OSes (Linux/BSD page cache)'],
      ],
    },
    codeTitle: 'LRU Page Replacement Simulation (C++17)',
    codeLanguage: 'cpp',
    code: `int lruPageFaults(const vector<int>& pages, int frames) {
    list<int> lru; // Front = MRU, Back = LRU
    unordered_map<int, list<int>::iterator> pos;
    int faults = 0;

    for (int p : pages) {
        if (pos.count(p)) {
            lru.splice(lru.begin(), lru, pos[p]); // Hit: move to MRU
        } else {
            faults++;
            if ((int)lru.size() == frames) {
                pos.erase(lru.back());
                lru.pop_back();
            }
            lru.push_front(p);
            pos[p] = lru.begin();
        }
    }
    return faults;
}`,
    interviewNotes: [
      'Thrashing symptom in production: high disk I/O (`si`/`so` in `vmstat`), high load average, yet very low user CPU usage.',
    ],
    pitfalls: [
      'Confusing a Minor/Soft Page Fault (page is already in RAM page cache, just not mapped in this process’s PTE) with a Major/Hard Page Fault (requires slow disk read).',
    ],
  },
  {
    id: 'filesystems-raid',
    number: '08',
    title: 'File Systems, Disk Scheduling & RAID',
    subtitle: 'Inodes, Hard vs Soft Links, Journaling, SCAN/C-SCAN Disk Scheduling & RAID 0/1/5/10',
    badge: 'Storage & I/O',
    visualKind: 'filesystems-raid',
    overview:
      'A File System organizes raw disk blocks into named files and directories. Unix-like file systems (ext4, XFS) separate file metadata (stored in Inodes) from directory entries (`filename → inode_number`).',
    keyConcepts: [
      {
        title: 'Inodes & Hard Links vs Soft (Symbolic) Links',
        detail:
          'An Inode stores file size, permissions, timestamps, link count, and block pointers (direct + indirect), but NOT the filename! Hard Link: another directory entry pointing to the SAME inode (file data stays alive until link count == 0). Soft Link: a separate inode storing the target path string (breaks if target is deleted).',
      },
      {
        title: 'Journaling File Systems (ext4, NTFS)',
        detail:
          'Writes metadata changes to a sequential Journal (WAL) before updating in-place file system structures—preventing file system corruption after power loss without needing hours-long `fsck` scans.',
      },
      {
        title: 'Disk Scheduling Algorithms (HDD Seek Time)',
        detail:
          'FCFS (fair, high seek). SSTF (Shortest Seek Time First — risks starvation). SCAN (Elevator: sweeps back and forth). C-SCAN (Circular SCAN: sweeps one way, jumps back for uniform wait). LOOK / C-LOOK (reverses at last request instead of disk edge).',
      },
      {
        title: 'RAID Levels (0, 1, 5, 6, 10)',
        detail:
          'RAID 0: Striping (max speed, 0 fault tolerance). RAID 1: Mirroring (50% capacity, 1-disk fault tolerance). RAID 5: Striping + 1 distributed parity (min 3 disks, survives 1 failure). RAID 6: Dual parity (survives 2 failures). RAID 10: Mirrored Stripes (fast writes + high reliability, 50% capacity).',
      },
    ],
    codeTitle: 'Hard Link vs Symbolic Link & Inode Inspection (POSIX / C++)',
    codeLanguage: 'cpp',
    code: `#include <unistd.h>
#include <sys/stat.h>

// Hard link shares the exact same inode (st_ino)
// link("data.txt", "data_hard.txt");

// Symbolic link creates a new inode pointing to path "data.txt"
// symlink("data.txt", "data_sym.txt");

bool sameInode(const char* a, const char* b) {
    struct stat sa{}, sb{};
    if (stat(a, &sa) != 0 || stat(b, &sb) != 0) return false;
    return sa.st_ino == sb.st_ino; // True for hard links!
}`,
    interviewNotes: [
      'Why can’t a Hard Link span across two different partitions/filesystems? Because inode numbers are only unique within a single filesystem.',
    ],
    pitfalls: [
      'Assuming `rm` immediately frees disk space when a process still holds an open file descriptor to that deleted file—the inode & blocks are freed only when BOTH link count == 0 AND open FD count == 0!',
    ],
  },
  {
    id: 'ipc-io',
    number: '09',
    title: 'Inter-Process Communication (IPC), Signals & Non-Blocking I/O',
    subtitle: 'Pipes, FIFOs, Message Queues, Shared Memory, Sockets, Signals & epoll Multiplexing',
    badge: 'IPC & Networking',
    visualKind: 'ipc-epoll',
    overview:
      'Because processes have isolated virtual address spaces, they cannot read each other’s variables directly—they must use OS-provided IPC mechanisms. Meanwhile, high-concurrency servers (Nginx, Redis, Node.js) use Non-Blocking I/O + `epoll` to handle 100k+ connections on a single thread.',
    keyConcepts: [
      {
        title: 'IPC Mechanisms Ranked by Speed',
        detail:
          'Shared Memory (`shm_open` + `mmap`): FASTEST IPC—maps the same physical RAM frames into two processes (zero kernel copying after setup, requires Mutex/Semaphore sync). Pipes / FIFOs: Unidirectional byte stream via kernel buffer. Message Queues: Structured discrete messages. Unix Domain / TCP Sockets: Bidirectional, works across network.',
      },
      {
        title: 'POSIX Signals',
        detail:
          'Asynchronous software notifications sent to a process: `SIGINT` (Ctrl+C), `SIGTERM` (graceful shutdown, catchable), `SIGKILL` (9, immediate kernel kill, CANNOT be caught or ignored), `SIGSEGV` (invalid memory access), `SIGCHLD` (child exited).',
      },
      {
        title: 'I/O Multiplexing: select vs poll vs epoll',
        detail:
          '`select` / `poll` scan ALL N file descriptors in O(N) on every call (and `select` is capped at `FD_SETSIZE = 1024`). Linux `epoll` registers FDs in a kernel Red-Black Tree and returns ONLY ready FDs in a ready list → O(1) per ready event!',
      },
    ],
    codeTitle: 'Anonymous Pipe IPC Between Parent & Child (POSIX C++)',
    codeLanguage: 'cpp',
    code: `#include <unistd.h>
#include <cstring>

int main() {
    int fd[2]; // fd[0] = read end, fd[1] = write end
    pipe(fd);
    if (fork() == 0) {
        close(fd[0]); // Child closes unused read end
        const char* msg = "Hello from child via pipe!";
        write(fd[1], msg, strlen(msg));
        close(fd[1]);
    } else {
        close(fd[1]); // Parent closes unused write end
        char buf[64]{};
        read(fd[0], buf, sizeof(buf) - 1);
        close(fd[0]);
    }
    return 0;
}`,
    interviewNotes: [
      'Shared Memory is the fastest IPC because data is NOT copied twice (`Process A → Kernel → Process B`) like in pipes or sockets.',
    ],
    pitfalls: [
      'Forgetting to close the unused write end (`fd[1]`) of a pipe in the reader process causes `read()` to block forever instead of seeing EOF!',
    ],
  },
  {
    id: 'linux-internals',
    number: '10',
    title: 'Linux Internals & Modern OS Concepts',
    subtitle: 'Copy-on-Write (CoW), Virtual File System (VFS), mmap() & Containers (Namespaces/cgroups)',
    badge: 'Modern Linux',
    visualKind: 'linux-cow',
    overview:
      'Modern cloud infrastructure—Docker, Kubernetes, high-frequency databases, and web servers—relies directly on Linux kernel primitives like Copy-on-Write, `mmap`, VFS, Namespaces, and `cgroups`.',
    keyConcepts: [
      {
        title: 'Copy-on-Write (CoW)',
        detail:
          'Used by `fork()` and Redis `BGSAVE`: parent and child share the exact same physical RAM frames marked Read-Only. Only when either writes to a page does a page-fault copy that single 4KB page.',
      },
      {
        title: 'Virtual File System (VFS)',
        detail:
          'Linux’s abstraction layer ("Everything is a File"): exposes uniform `open/read/write/close` syscalls whether the target is an ext4 disk file, a socket, a pipe, or `/proc/cpuinfo`.',
      },
      {
        title: 'mmap() Memory-Mapped Files',
        detail:
          'Maps a file directly into a process’s Virtual Address Space, bypassing `read()`/`write()` kernel-to-user buffer copies (Zero-Copy I/O). Widely used by databases (LMDB, SQLite, RocksDB) and shared libraries (`.so`).',
      },
      {
        title: 'Containers: Namespaces + cgroups',
        detail:
          'Containers are NOT lightweight VMs—they are ordinary Linux processes sharing the host kernel! Namespaces isolate WHAT a process can see (PID, Network, Mount, UTS), while `cgroups` (Control Groups) limit HOW MUCH CPU, RAM, and I/O it can consume.',
      },
    ],
    codeTitle: 'Zero-Copy File Mapping with mmap() (POSIX C++)',
    codeLanguage: 'cpp',
    code: `#include <sys/mman.h>
#include <sys/stat.h>
#include <fcntl.h>
#include <unistd.h>

void inspectMappedFile(const char* path) {
    int fd = open(path, O_RDONLY);
    struct stat st{};
    fstat(fd, &st);
    // Maps file directly into virtual address space (no read() copy!)
    void* addr = mmap(nullptr, st.st_size, PROT_READ, MAP_PRIVATE, fd, 0);
    if (addr != MAP_FAILED) {
        // Access file bytes directly as a memory pointer: ((char*)addr)[0]
        munmap(addr, st.st_size);
    }
    close(fd);
}`,
    interviewNotes: [
      'Container vs VM: A VM virtualizes hardware via a Hypervisor and boots a full Guest OS kernel (seconds, GBs). A Container shares the Host OS kernel via Namespaces + `cgroups` (milliseconds, MBs).',
    ],
    pitfalls: [
      'Accessing past the end of an `mmap`-ed file triggers `SIGBUS` (not `SIGSEGV`), and modifying a `MAP_SHARED` mapping writes directly back to the underlying file.',
    ],
  },
];
