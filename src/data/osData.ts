export type OsVisualKind =
  | 'dual-mode-syscall'
  | 'kernel-architectures'
  | 'process-states'
  | 'cpu-scheduling'
  | 'synchronization'
  | 'deadlocks'
  | 'paging-tlb'
  | 'page-replacement'
  | 'filesystems-raid'
  | 'ipc-epoll'
  | 'linux-cow';

export interface OsSectionItem {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  badge: string;
  visualKind: OsVisualKind;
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
  codeLanguage: 'cpp' | 'python';
  code: string;
  interviewNotes: string[];
  pitfalls: string[];
}

export const OS_ROADMAP_TOPICS = [
  { number: '01', title: 'OS Intro, Dual-Mode, Interrupts & System Calls', active: true, id: 'os-intro' },
  { number: '02', title: 'Processes, Threads & Context Switching', active: true, id: 'processes-threads' },
  { number: '03', title: 'CPU Scheduling Algorithms', active: true, id: 'cpu-scheduling' },
  { number: '04', title: 'Synchronization, Mutex, Semaphores & Classics', active: true, id: 'synchronization' },
  { number: '05', title: 'Deadlocks & Banker’s Algorithm', active: true, id: 'deadlocks' },
  { number: '06', title: 'Memory Management, Paging & TLB', active: true, id: 'memory-paging' },
  { number: '07', title: 'Virtual Memory & Page Replacement', active: true, id: 'virtual-memory' },
  { number: '08', title: 'File Systems, Disk Scheduling & RAID', active: true, id: 'filesystems-raid' },
  { number: '09', title: 'IPC, Signals & Non-Blocking I/O (epoll)', active: true, id: 'ipc-io' },
  { number: '10', title: 'Linux Internals (CoW, VFS, mmap, Containers)', active: true, id: 'linux-internals' },
];

export const OS_SECTIONS: OsSectionItem[] = [
  {
    id: 'os-intro',
    number: '01',
    title: 'OS Introduction, Kernel Architecture & System Calls',
    subtitle: 'User vs Kernel Mode (Dual-Mode), Interrupts & Traps, System Calls (read, write, fork, exec) & Kernel Types',
    badge: 'OS Foundation',
    visualKind: 'dual-mode-syscall',
    overview:
      'An Operating System (OS) is the system software layer that sits between user applications and computer hardware. It acts as both a Resource Manager (fairly allocating CPU time, RAM, disk, and network I/O across competing programs) and an Extended Machine / Virtualizer (exposing clean abstractions like processes, files, and sockets instead of raw hardware registers).',
    keyConcepts: [
      {
        title: 'User Mode vs Kernel Mode (Dual-Mode Operation)',
        detail:
          'Modern CPUs enforce hardware privilege levels using a Mode Bit (0 = Kernel Mode / Ring 0, 1 = User Mode / Ring 3). In User Mode, programs cannot execute privileged instructions (like halting the CPU, modifying page tables, or directly writing to disk controllers). In Kernel Mode, the OS kernel has unrestricted access to all hardware and memory.',
      },
      {
        title: 'Interrupts, Traps & Exceptions',
        detail:
          '1) Hardware Interrupts (Asynchronous): triggered by external devices (timer tick, keyboard press, disk DMA completion) to alert the CPU. 2) Traps / Software Interrupts (Synchronous): intentionally triggered by a program via a `syscall` / `SVC` instruction to request an OS service. 3) Exceptions / Faults (Synchronous): CPU errors like Divide-by-Zero, Page Fault, or Segmentation Fault. All 3 jump through the Interrupt Vector Table (IVT / IDT) into Kernel Mode.',
      },
      {
        title: 'System Calls (read, write, fork, exec, wait, exit)',
        detail:
          'System calls are the official, controlled gateway from User Mode to Kernel Mode. Standard library functions like `printf()` or `malloc()` run in User Space first and invoke underlying syscalls (`write()`, `brk()`/`mmap()`) only when needed. Key POSIX syscalls: `open/read/write/close` (File & I/O), `fork()` (clones current process), `execve()` (replaces process image with a new program), `waitpid()` (reaps child), `exit()` (terminates process).',
      },
      {
        title: 'Monolithic vs Microkernel vs Hybrid Kernels',
        detail:
          'Monolithic Kernel (Linux, traditional Unix): File system, drivers, scheduler, and networking all run inside Ring 0—blazing fast (direct function calls, no IPC overhead), but a bug in one driver can crash the whole OS. Microkernel (Minix, QNX, seL4): Only minimal IPC, scheduling, and basic memory run in Ring 0; drivers & FS run as isolated User-Space servers—high fault isolation & security, but slower due to message-passing IPC. Hybrid Kernel (Windows NT, macOS XNU): Combines monolithic performance (drivers/FS in kernel) with microkernel modularity.',
      },
    ],
    comparisonTable: {
      headers: ['Kernel Type', 'What Runs in Kernel Space', 'Performance', 'Fault Isolation', 'Real-World Examples'],
      rows: [
        ['Monolithic Kernel', 'Scheduler, Memory, VFS, Network Stack, Device Drivers', 'Highest (direct function calls)', 'Lower (driver crash = kernel panic)', 'Linux, FreeBSD, MS-DOS'],
        ['Microkernel', 'Minimal IPC, Basic Scheduling, Low-level Memory', 'Lower (user↔kernel IPC overhead)', 'Highest (driver crash restarts server)', 'Minix 3, QNX, seL4, L4'],
        ['Hybrid Kernel', 'Core + Performance-critical Drivers/FS; modular subsystems', 'High', 'Moderate', 'Windows NT, macOS (XNU)'],
      ],
    },
    stepByStepFlow: {
      title: 'Exact Lifecycle of a System Call (e.g., `read(fd, buf, n)`)',
      steps: [
        '1. User program calls C wrapper `read(fd, buf, n)` in User Space (Ring 3).',
        '2. Wrapper places the syscall number (`SYS_read`) in a CPU register (e.g., `rax` on x86-64) and arguments in `rdi, rsi, rdx`, then executes `syscall` (Trap).',
        '3. CPU hardware switches Mode Bit from 1 (User) → 0 (Kernel), saves user registers/PC, and jumps to the Kernel’s Syscall Handler via the IDT/MSR.',
        '4. Kernel validates `fd` and `buf` pointer (ensuring user isn’t tricking kernel into reading kernel memory), performs the disk/buffer read, and copies bytes to `buf`.',
        '5. Kernel restores user registers, flips Mode Bit back from 0 → 1, and returns byte count to the user process (`sysret`).',
      ],
    },
    codeTitle: 'POSIX System Calls: fork(), execvp(), waitpid(), read() & write() in C/C++',
    codeLanguage: 'cpp',
    code: `#include <unistd.h>
#include <sys/wait.h>
#include <cstring>

int main() {
    const char* msg = "Parent spawning child via fork()...\\n";
    write(STDOUT_FILENO, msg, strlen(msg)); // Direct write() syscall (fd 1)

    pid_t pid = fork(); // Creates exact child clone (returns 0 in child, childPID in parent)
    if (pid == 0) {
        // Child process: replace memory image with "ls -l" using execvp()
        char* args[] = {(char*)"ls", (char*)"-l", nullptr};
        execvp("ls", args);
        _exit(1); // Only reached if execvp fails
    } else if (pid > 0) {
        int status = 0;
        waitpid(pid, &status, 0); // Parent waits to prevent Zombie process
    }
    return 0;
}`,
    interviewNotes: [
      'Why does `printf("hi")` not make a system call on every single character? Because `stdio` buffers output in User Space and flushes via a single `write()` syscall—reducing expensive User↔Kernel mode switches!',
      'In `fork()`, modern OSes do NOT copy all RAM immediately—they use **Copy-on-Write (CoW)**, marking pages read-only and copying only when either parent or child writes.',
      'Calling `fork()` followed by `exec()` is how every Unix shell runs commands.',
    ],
    pitfalls: [
      'Confusing a Context Switch (switching between two processes/threads) with a Mode Switch (switching Ring 3 ↔ Ring 0 within the SAME process during a syscall—much cheaper!).',
      'Forgetting `wait()` / `waitpid()` in the parent leaves terminated children in the process table as **Zombie processes**.',
    ],
  },
];
