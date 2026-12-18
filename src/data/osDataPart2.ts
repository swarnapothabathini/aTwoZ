import type { OsSectionItem } from './osData';

export const OS_SECTIONS_PART_2: OsSectionItem[] = [
  {
    id: 'processes-threads',
    number: '02',
    title: 'Processes, Threads & Context Switching',
    subtitle: 'Process States, PCB, Context Switch, Process vs Thread, User/Kernel Threads & Zombie/Orphan',
    badge: 'Execution Units',
    visualKind: 'process-states',
    overview:
      'A Process is a program in execution with its own isolated virtual address space (Code, Data, Heap, Stack) and OS resources. A Thread is the smallest unit of CPU execution inside a process: threads of the same process share Code, Data, Heap, and open file descriptors, while each thread keeps its own private Stack, Program Counter (PC), and Registers.',
    keyConcepts: [
      {
        title: 'Process States & PCB (Process Control Block)',
        detail:
          '5-State Model: New → Ready → Running ↔ Waiting/Blocked → Terminated (plus Suspended Ready/Blocked when swapped to disk). The PCB (`task_struct` in Linux) stores PID, State, Program Counter, CPU Registers, Memory Page Tables, and Open File Descriptors.',
      },
      {
        title: 'Context Switching',
        detail:
          'Saving the CPU state (registers, PC, stack pointer) of the current process/thread into its PCB/TCB and loading the saved state of the next one. Switching Processes is expensive because it also flushes/switches memory address spaces (TLB flush); switching Threads within the same process shares the address space and is much faster.',
      },
      {
        title: 'User-Level vs Kernel-Level Threads',
        detail:
          'User-Level (N:1): Managed in user space without kernel awareness—fast switching, but if one thread blocks on I/O, the whole process blocks and cannot use multiple CPU cores. Kernel-Level (1:1, e.g., Linux pthreads): Scheduled directly by kernel across multiple cores. Hybrid (M:N): Go goroutines multiplex M user tasks onto N OS threads.',
      },
      {
        title: 'Zombie vs Orphan Processes',
        detail:
          'Zombie: Child finishes `exit()`, but its PCB remains in the process table because parent hasn’t called `wait()` to read its exit status. Orphan: Parent dies before child; OS immediately re-parents the child to `init` / `systemd` (PID 1), which reaps it.',
      },
    ],
    comparisonTable: {
      headers: ['Dimension', 'Process', 'Thread'],
      rows: [
        ['Address Space', 'Isolated virtual memory per process', 'Shared Code, Data, Heap & Open Files'],
        ['Private State', 'Everything (own PCB, Heap, Stack, FDs)', 'Own Stack, Program Counter & Registers (TCB)'],
        ['Context Switch', 'Heavy (TLB / CR3 page-table switch)', 'Light (same address space, no TLB flush)'],
        ['Communication', 'Requires IPC (Pipes, Shared Mem, Sockets)', 'Direct via shared Heap/Globals (needs Mutex!)'],
        ['Fault Isolation', 'Crash in one process does not kill others', 'Unhandled crash/segfault kills the entire process'],
      ],
    },
    codeTitle: 'Multithreading with std::thread & std::mutex in C++17',
    codeLanguage: 'cpp',
    code: `#include <iostream>
#include <thread>
#include <mutex>

int sharedCounter = 0;
std::mutex mtx;

void increment(int times) {
    for (int i = 0; i < times; i++) {
        std::lock_guard<std::mutex> lock(mtx); // Prevents data race on shared heap/global
        sharedCounter++;
    }
}

int main() {
    std::thread t1(increment, 10000);
    std::thread t2(increment, 10000);
    t1.join();
    t2.join();
    std::cout << "Final Counter: " << sharedCounter << "\\n"; // Always 20000
    return 0;
}`,
    interviewNotes: [
      'Why do threads still have their own Stack? Because each thread executes its own sequence of function calls and local variables independently.',
      'In Linux, processes and threads are both represented as `task_struct` created via `clone()`—threads simply pass flags like `CLONE_VM | CLONE_FILES` to share memory and file tables.',
    ],
    pitfalls: [
      'Sharing stack pointers or local references from a thread that exits before the child thread finishes (use-after-free).',
    ],
  },
  {
    id: 'cpu-scheduling',
    number: '03',
    title: 'CPU Scheduling Algorithms',
    subtitle: 'FCFS, SJF, SRTF, Round Robin, Priority Scheduling, Aging & MLFQ',
    badge: 'CPU Scheduler',
    visualKind: 'cpu-scheduling',
    overview:
      'When multiple processes/threads are in the Ready Queue, the Short-Term CPU Scheduler decides which one runs next. Scheduling goals include maximizing CPU Utilization & Throughput while minimizing Turnaround Time, Waiting Time, and Response Time.',
    keyConcepts: [
      {
        title: 'Key Scheduling Metrics',
        detail:
          'Turnaround Time (TAT) = Completion Time − Arrival Time. Waiting Time (WT) = Turnaround Time − Burst Time. Response Time (RT) = First CPU Run − Arrival Time.',
      },
      {
        title: 'FCFS & SJF / SRTF',
        detail:
          'FCFS (Non-preemptive): Simple FIFO, suffers from the Convoy Effect (short jobs stuck behind one long CPU-bound job). SJF (Non-preemptive) & SRTF (Preemptive SJF): Provably minimize average Waiting Time, but can cause Starvation for long jobs and require knowing future burst times.',
      },
      {
        title: 'Round Robin (RR) & Time Quantum',
        detail:
          'Preemptive time-slicing with quantum `q` (typically 10–100 ms). Gives great Response Time for interactive systems. Too large `q` → degrades to FCFS; too small `q` → excessive context-switch overhead.',
      },
      {
        title: 'Priority Scheduling, Aging & MLFQ',
        detail:
          'Priority scheduling risks Starvation of low-priority tasks—solved by Aging (gradually boosting priority of waiting tasks). Multilevel Feedback Queue (MLFQ) dynamically demotes CPU-bound tasks and promotes I/O-bound interactive tasks.',
      },
    ],
    comparisonTable: {
      headers: ['Algorithm', 'Preemptive?', 'Starvation?', 'Best Strength'],
      rows: [
        ['FCFS', 'No', 'No', 'Zero starvation, simple; suffers from Convoy Effect'],
        ['SJF', 'No', 'Yes (long jobs)', 'Optimal avg waiting time (non-preemptive)'],
        ['SRTF', 'Yes', 'Yes (long jobs)', 'Optimal avg waiting time overall'],
        ['Round Robin', 'Yes (Quantum q)', 'No', 'Fairness & fast Response Time'],
        ['Priority + Aging', 'Optional', 'Prevented by Aging', 'Differentiates critical vs background tasks'],
        ['MLFQ', 'Yes', 'Prevented by boost', 'Used in real OSes (balances throughput & latency)'],
      ],
    },
    codeTitle: 'Round Robin CPU Scheduling Simulator (C++17)',
    codeLanguage: 'cpp',
    code: `// Computes Turnaround & Waiting Time for Round Robin with Arrival = 0
vector<int> roundRobinWT(vector<int> burst, int q) {
    int n = (int)burst.size(), t = 0;
    vector<int> rem = burst, wt(n, 0);
    queue<int> ready;
    for (int i = 0; i < n; i++) ready.push(i);

    while (!ready.empty()) {
        int i = ready.front(); ready.pop();
        int run = min(rem[i], q);
        t += run;
        rem[i] -= run;
        if (rem[i] > 0) ready.push(i);
        else wt[i] = t - burst[i]; // TAT (= t - 0) - Burst
    }
    return wt;
}`,
    interviewNotes: [
      'Linux uses CFS (Completely Fair Scheduler) / EEVDF, which tracks Virtual Runtime (`vruntime`) in a Red-Black Tree so every runnable task gets a fair share in O(log N).',
    ],
    pitfalls: [
      'Priority Inversion: A high-priority task waits for a lock held by a low-priority task that keeps getting preempted by medium-priority tasks. Fixed by Priority Inheritance!',
    ],
  },
  {
    id: 'synchronization',
    number: '04',
    title: 'Process Synchronization & Classic Concurrency Problems',
    subtitle: 'Critical Section, Mutex vs Semaphore vs Spinlock, Producer-Consumer, Readers-Writers & Dining Philosophers',
    badge: 'Concurrency',
    visualKind: 'synchronization',
    overview:
      'When concurrent threads read and modify shared data without coordination, Race Conditions occur (final output depends on interleaving order). Synchronization primitives enforce Mutual Exclusion around Critical Sections.',
    keyConcepts: [
      {
        title: 'Critical Section 3 Requirements',
        detail:
          '1) Mutual Exclusion: at most one thread inside the critical section. 2) Progress: if no thread is inside, a waiting thread cannot be indefinitely postponed. 3) Bounded Waiting: a limit exists on how many times others enter before a waiting thread gets its turn.',
      },
      {
        title: 'Mutex vs Semaphore vs Spinlock',
        detail:
          'Mutex: Locking mechanism with Ownership (only the thread that locked it can unlock it). Binary/Counting Semaphore: Signaling mechanism with `wait(P)` / `signal(V)` and no ownership—allows N threads concurrently. Spinlock: Busy-waits in a tight loop using atomic CAS (`test_and_set`); ideal only for ultra-short kernel locks on multi-core CPUs.',
      },
      {
        title: 'Producer-Consumer (Bounded Buffer)',
        detail:
          'Uses 3 primitives: `mutex` (1) for buffer exclusion, `empty` counting semaphore (init = N) for free slots, and `full` counting semaphore (init = 0) for filled items.',
      },
      {
        title: 'Readers-Writers & Dining Philosophers',
        detail:
          'Readers-Writers: Multiple readers can read concurrently, but a writer needs exclusive access (use `rw_mutex` + `readCount`). Dining Philosophers: 5 philosophers, 5 forks—break circular wait by having one philosopher pick up the right fork before the left (resource ordering).',
      },
    ],
    comparisonTable: {
      headers: ['Primitive', 'Mechanism', 'Ownership?', 'Sleep vs Busy-Wait'],
      rows: [
        ['Mutex', 'Lock / Unlock (1 thread)', 'Yes (owner unlocks)', 'Sleeps (blocks in OS queue)'],
        ['Counting Semaphore', 'wait() / signal() (N slots)', 'No (any thread can signal)', 'Sleeps'],
        ['Spinlock', 'Atomic CAS loop', 'Usually Yes', 'Busy-waits (burns CPU, zero ctx switch)'],
        ['Condition Variable', 'wait() / notify_one()', 'Paired with Mutex', 'Sleeps until predicate is true'],
      ],
    },
    codeTitle: 'Producer-Consumer with Mutex & Condition Variable (C++17)',
    codeLanguage: 'cpp',
    code: `queue<int> buffer;
const size_t MAX_CAP = 5;
mutex mtx;
condition_variable cvNotFull, cvNotEmpty;

void producer(int item) {
    unique_lock<mutex> lk(mtx);
    cvNotFull.wait(lk, [] { return buffer.size() < MAX_CAP; }); // Loop guards spurious wakeup
    buffer.push(item);
    cvNotEmpty.notify_one();
}

int consumer() {
    unique_lock<mutex> lk(mtx);
    cvNotEmpty.wait(lk, [] { return !buffer.empty(); });
    int item = buffer.front(); buffer.pop();
    cvNotFull.notify_one();
    return item;
}`,
    interviewNotes: [
      'Always use a `while` loop (or predicate lambda in C++ `cv.wait(lk, pred)`) instead of `if` when waiting on a condition variable—to guard against Spurious Wakeups!',
    ],
    pitfalls: [
      'In Producer-Consumer with Semaphores, acquiring `mutex` BEFORE `wait(empty)` causes Deadlock when the buffer is full! Always acquire `wait(empty)` first, then `wait(mutex)`.',
    ],
  },
  {
    id: 'deadlocks',
    number: '05',
    title: 'Deadlocks & Banker’s Algorithm',
    subtitle: '4 Coffman Conditions, Resource Allocation Graph, Prevention, Avoidance & Detection',
    badge: 'Deadlocks',
    visualKind: 'deadlocks',
    overview:
      'A Deadlock is a permanent standstill where a set of processes are each waiting for a resource held by another process in the set. Unlike Livelock (threads keep changing state without progress) or Starvation (one thread is perpetually skipped), deadlocked threads are completely blocked.',
    keyConcepts: [
      {
        title: '4 Necessary Coffman Conditions (ALL 4 must hold!)',
        detail:
          '1) Mutual Exclusion (non-shareable resources). 2) Hold and Wait (holding ≥1 resource while waiting for another). 3) No Preemption (resources cannot be forcibly taken). 4) Circular Wait (P1 → P2 → ... → Pn → P1).',
      },
      {
        title: 'Deadlock Prevention',
        detail:
          'Break any ONE Coffman condition: e.g., break Circular Wait by enforcing a strict global Lock Ordering (always acquire Lock A before Lock B, or `std::scoped_lock(m1, m2)`).',
      },
      {
        title: 'Deadlock Avoidance (Banker’s Algorithm)',
        detail:
          'Before granting a resource request, the OS checks if the resulting state is Safe (exists a Safe Sequence `<P1, P2, ..., Pn>` where every process can finish using `Available + sum(Allocated)`). If unsafe, the request waits.',
      },
      {
        title: 'Deadlock Detection & Recovery',
        detail:
          'Maintain a Wait-For Graph (cycle = deadlock for single-instance resources) and recover via process termination or resource preemption + rollback.',
      },
    ],
    codeTitle: 'Banker’s Algorithm Safety Check (C++17)',
    codeLanguage: 'cpp',
    code: `bool isSafeState(int P, int R, vector<int> avail,
                 const vector<vector<int>>& maxNeed,
                 const vector<vector<int>>& alloc) {
    vector<vector<int>> need(P, vector<int>(R));
    for (int i = 0; i < P; i++)
        for (int j = 0; j < R; j++) need[i][j] = maxNeed[i][j] - alloc[i][j];

    vector<bool> done(P, false);
    int finished = 0;
    while (finished < P) {
        bool progressed = false;
        for (int i = 0; i < P; i++) {
            if (done[i]) continue;
            bool ok = true;
            for (int j = 0; j < R; j++) if (need[i][j] > avail[j]) { ok = false; break; }
            if (ok) {
                for (int j = 0; j < R; j++) avail[j] += alloc[i][j];
                done[i] = true; finished++; progressed = true;
            }
        }
        if (!progressed) return false; // Unsafe state!
    }
    return true;
}`,
    interviewNotes: [
      'An Unsafe State does NOT guarantee a deadlock will occur—it means the OS cannot guarantee a deadlock won’t occur if processes request their maximum declared needs.',
    ],
    pitfalls: [
      'Acquiring `mtxA` then `mtxB` in Thread 1, and `mtxB` then `mtxA` in Thread 2 is the #1 real-world deadlock bug. Fix with `std::scoped_lock(mtxA, mtxB)` or consistent lock ordering.',
    ],
  },
  {
    id: 'memory-paging',
    number: '06',
    title: 'Memory Management, Paging & TLB',
    subtitle: 'Contiguous Allocation, Fragmentation, Paging, Multi-Level Page Tables & TLB EAT',
    badge: 'Memory',
    visualKind: 'paging-tlb',
    overview:
      'Every process sees a clean, contiguous Logical (Virtual) Address Space starting at 0, while the Memory Management Unit (MMU) translates virtual addresses into scattered Physical RAM Frames at runtime.',
    keyConcepts: [
      {
        title: 'Internal vs External Fragmentation',
        detail:
          'Internal Fragmentation: wasted unused space INSIDE an allocated fixed block/page (e.g., allocating a 4KB page for 100 bytes). External Fragmentation: enough total free RAM exists, but it is split into tiny non-contiguous holes (suffered by First/Best/Worst Fit contiguous allocation).',
      },
      {
        title: 'Paging (Eliminates External Fragmentation)',
        detail:
          'Divides Virtual Memory into fixed-size Pages (typically 4 KB) and Physical RAM into matching Frames. Virtual Address = `(Page Number p, Offset d)`. The Page Table maps `p → Frame f`, giving Physical Address = `(f, d)`.',
      },
      {
        title: 'TLB (Translation Lookaside Buffer) & EAT',
        detail:
          'A fast hardware associative cache inside the MMU storing recent `Page → Frame` translations. With hit ratio `h`, TLB time `t`, and RAM access `m`: Effective Access Time `EAT = h(t + m) + (1 - h)(t + 2m)`.',
      },
      {
        title: 'Multi-Level Page Tables & Segmentation',
        detail:
          'A flat page table for 64-bit address spaces would take terabytes! Multi-Level Page Tables (e.g., 4-level `PGD → PUD → PMD → PTE` in x86-64) allocate page-table entries only for actually used virtual regions.',
      },
    ],
    codeTitle: 'Calculating Virtual-to-Physical Address & TLB Effective Access Time (C++)',
    codeLanguage: 'cpp',
    code: `// Page size = 4096 bytes (12-bit offset)
pair<uint32_t, uint32_t> splitVirtualAddress(uint32_t vaddr) {
    uint32_t pageNumber = vaddr >> 12;          // Upper 20 bits
    uint32_t offset     = vaddr & 0xFFF;        // Lower 12 bits
    return {pageNumber, offset};
}

// Effective Access Time (ns)
double effectiveAccessTime(double hitRatio, double tlbNs, double memNs) {
    return hitRatio * (tlbNs + memNs) + (1.0 - hitRatio) * (tlbNs + 2.0 * memNs);
}`,
    interviewNotes: [
      'Why is Page Size always a power of 2 (e.g., 4 KB = 2¹²)? So the MMU can split `vaddr` into Page Number and Offset via simple bit-masking/shifting instead of slow integer division!',
    ],
    pitfalls: [
      'Forgetting that a single memory reference without a TLB requires TWO RAM accesses (1 for the Page Table Entry, 1 for the actual data)—or 5 RAM accesses in 4-level paging!',
    ],
  },
];
