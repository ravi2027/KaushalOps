window.CAMPUS_ATLAS = window.CAMPUS_ATLAS || {};

window.CAMPUS_ATLAS.SUBJECTS = [
  {
    id: "os",
    name: "Operating Systems (OS)",
    shortName: "Operating Systems",
    icon: "🖥️",
    tagline: "How your computer juggles 100 apps, shares RAM safely, and prevents freezes.",
    weightages: { product: "High (35% of CS Core)", startup: "Medium (20% of CS Core)", service: "Medium (25% of Tech)" },
    analogy: "Imagine a busy restaurant kitchen. The CPU is the head chef, RAM is the kitchen counter (fast, small), the Hard Disk is the big storeroom (slow, huge), and each app you open is a customer order (Process). The Operating System is the kitchen manager making sure chefs don't fight over the same pan (Deadlock) and orders finish fairly (Scheduling).",
    diagramCaption: "Process Lifecycle & CPU State Transitions",
    diagramSvg: `<svg viewBox="0 0 680 175" width="680" height="175" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="OS Process States">
      <defs>
        <marker id="arrOs" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
      </defs>
      <rect x="14" y="55" width="95" height="44" rx="10" fill="var(--bg-surface)" stroke="var(--accent)" stroke-width="2"/>
      <text x="61" y="81" text-anchor="middle" fill="var(--text-primary)" font-size="13" font-weight="700">New</text>

      <rect x="155" y="55" width="110" height="44" rx="10" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="2"/>
      <text x="210" y="81" text-anchor="middle" fill="var(--text-primary)" font-size="13" font-weight="700">Ready</text>

      <rect x="320" y="55" width="115" height="44" rx="10" fill="var(--success-soft)" stroke="var(--success)" stroke-width="2"/>
      <text x="377" y="81" text-anchor="middle" fill="var(--text-primary)" font-size="13" font-weight="700">Running</text>

      <rect x="505" y="55" width="140" height="44" rx="10" fill="var(--bg-surface)" stroke="var(--border-strong)" stroke-width="2"/>
      <text x="575" y="81" text-anchor="middle" fill="var(--text-primary)" font-size="13" font-weight="700">Terminated</text>

      <rect x="240" y="122" width="155" height="40" rx="10" fill="var(--warning-soft)" stroke="var(--warning)" stroke-width="2"/>
      <text x="317" y="147" text-anchor="middle" fill="var(--text-primary)" font-size="12" font-weight="700">Waiting / Blocked (I/O)</text>

      <line x1="109" y1="77" x2="152" y2="77" stroke="var(--accent)" stroke-width="2" marker-end="url(#arrOs)"/>
      <line x1="265" y1="70" x2="317" y2="70" stroke="var(--accent)" stroke-width="2" marker-end="url(#arrOs)"/>
      <line x1="320" y1="88" x2="268" y2="88" stroke="var(--accent)" stroke-width="2" marker-end="url(#arrOs)"/>
      <text x="292" y="103" text-anchor="middle" fill="var(--text-muted)" font-size="10">Time slice</text>
      <line x1="435" y1="77" x2="502" y2="77" stroke="var(--accent)" stroke-width="2" marker-end="url(#arrOs)"/>

      <path d="M 377 99 L 377 120" stroke="var(--accent)" stroke-width="2" marker-end="url(#arrOs)"/>
      <path d="M 240 142 L 210 142 L 210 102" fill="none" stroke="var(--accent)" stroke-width="2" marker-end="url(#arrOs)"/>
      <text x="430" y="114" fill="var(--text-muted)" font-size="10">Wait I/O</text>
      <text x="172" y="146" fill="var(--text-muted)" font-size="10">I/O Done</text>
    </svg>`,
    topics: [
      {
        title: "1. Process vs Thread & Context Switching",
        summary: "A Process is an independent program in execution (its own memory). A Thread is a lightweight worker inside that process sharing the same memory.",
        bullets: [
          "<strong>Process isolation:</strong> Each process has its own Code, Data, Heap, and Stack. If Chrome's tab process crashes, your Music player stays alive.",
          "<strong>Threads share:</strong> Code, Data, Heap, and open files—making communication super fast, while each thread keeps its own Stack and Registers.",
          "<strong>Context Switch:</strong> Saving CPU state (PCB) of Process A and loading Process B. Switching threads is ~10x faster than switching processes because memory maps (TLB) stay intact."
        ]
      },
      {
        title: "2. CPU Scheduling Algorithms",
        summary: "How the OS decides which Ready process gets the CPU next.",
        bullets: [
          "<strong>FCFS (First Come First Serve):</strong> Simple queue, but suffers from <em>Convoy Effect</em> (short tasks stuck behind one giant task).",
          "<strong>SJF / SRTF (Shortest Job / Remaining Time First):</strong> Gives minimum average waiting time mathematically, but can cause <em>Starvation</em> of long jobs.",
          "<strong>Round Robin (RR):</strong> Gives every process a fixed time quantum (e.g., 10–100 ms). Fair and great for interactive systems (responsive UI).",
          "<strong>MLFQ (Multi-Level Feedback Queue):</strong> Used by real OSes (Windows/Linux) — rewards I/O-bound interactive apps with high priority, demotes CPU hogs."
        ]
      },
      {
        title: "3. Synchronization: Mutex, Semaphores & Classic Problems",
        summary: "When two threads edit the same bank balance at once, data gets corrupted (Race Condition). Synchronization locks prevent this.",
        bullets: [
          "<strong>Critical Section:</strong> Code accessing shared data. Any solution must satisfy <em>Mutual Exclusion</em>, <em>Progress</em>, and <em>Bounded Waiting</em>.",
          "<strong>Mutex (Lock):</strong> Binary ownership—only the thread that locked it can unlock it. Like a restroom key: one person holds it at a time.",
          "<strong>Semaphore:</strong> A signaling counter (`wait()/P` decrements, `signal()/V` increments). Counting semaphore allows up to N resources (e.g., 5 DB connections).",
          "<strong>Classic Problems:</strong> Producer-Consumer (bounded buffer), Readers-Writers, Dining Philosophers (avoiding circular lock wait)."
        ]
      },
      {
        title: "4. Deadlocks & Banker's Algorithm",
        summary: "Thread A holds Lock 1 waiting for Lock 2, while Thread B holds Lock 2 waiting for Lock 1 — frozen forever.",
        bullets: [
          "<strong>4 Coffman Conditions (ALL 4 must hold):</strong> 1) Mutual Exclusion, 2) Hold & Wait, 3) No Preemption, 4) Circular Wait.",
          "<strong>Prevention trick:</strong> Break Circular Wait by ordering locks globally (always acquire Lock 1 before Lock 2).",
          "<strong>Avoidance:</strong> Banker's Algorithm checks if granting a request keeps the system in a <em>Safe State</em> where every process can finish."
        ]
      },
      {
        title: "5. Virtual Memory, Paging & Page Replacement",
        summary: "Lets a 16 GB game run smoothly on an 8 GB RAM laptop by splitting memory into fixed-size chunks called Pages.",
        bullets: [
          "<strong>Paging:</strong> Logical memory → <em>Pages</em>; Physical RAM → <em>Frames</em> (typically 4 KB). Eliminates external fragmentation.",
          "<strong>TLB (Translation Lookaside Buffer):</strong> Tiny ultra-fast hardware cache storing recent Page → Frame translations.",
          "<strong>Page Fault:</strong> Requested page isn't in RAM yet → OS loads it from disk (slow!).",
          "<strong>Replacement Policies:</strong> FIFO (can suffer Belady's Anomaly), Optimal (theoretical best), <strong>LRU (Least Recently Used)</strong> — standard in real systems.",
          "<strong>Thrashing:</strong> System spends more time swapping pages between disk & RAM than executing code. Fixed by reducing multiprogramming or increasing RAM."
        ]
      }
    ],
    interviewQA: [
      { q: "What is the exact difference between a Process and a Thread?", a: "A process is a heavy independent execution unit with its own virtual address space (Code, Data, Heap, Stack). A thread is a lightweight unit inside a process that shares Code, Data, and Heap with sibling threads, keeping only its own Stack, Program Counter, and Registers. Inter-thread communication is fast via shared memory but needs locks; inter-process communication (IPC) requires pipes, sockets, or shared memory segments." },
      { q: "Mutex vs Binary Semaphore — aren't they the same?", a: "No! A Mutex has ownership: only the thread that acquires the lock can release it, and it often supports priority inheritance to prevent priority inversion. A Binary Semaphore is a signaling mechanism (no ownership): Thread A can wait() on it and Thread B can signal() it (like Producer waking Consumer)." },
      { q: "What happens during Thrashing and how does the OS detect it?", a: "Thrashing occurs when active processes need more frames than available RAM, causing constant page faults and disk swapping so CPU utilization plunges. The OS detects skyrocketing page-fault frequency and swaps out (suspends) a few processes using the Working Set Model." },
      { q: "Explain Virtual Memory to a beginner.", a: "Virtual memory gives every app the illusion that it owns a giant, clean, private RAM block starting at address 0. Behind the scenes, the CPU's MMU + OS Page Table translates virtual addresses to actual scattered physical RAM frames or disk swap space, protecting apps from overwriting each other." },
      { q: "What is a Zombie vs an Orphan process in Linux?", a: "A Zombie process has finished executing, but its entry stays in the process table because its parent hasn't called wait() to read its exit status. An Orphan process is still running after its parent died, so init/systemd (PID 1) adopts it." }
    ],
    quiz: [
      {
        question: "Which of the following is NOT shared among threads of the same process?",
        options: ["Heap memory", "Global variables", "Call Stack & CPU Registers", "Open file descriptors"],
        correctIndex: 2,
        explanation: "Each thread needs its own Call Stack (for local variables and function returns) and CPU Registers so it can execute independently."
      },
      {
        question: "Which condition is easiest to break in real software to prevent Deadlocks?",
        options: ["Mutual Exclusion", "Circular Wait (by enforcing lock ordering)", "Removing all locks", "Increasing CPU speed"],
        correctIndex: 1,
        explanation: "Enforcing a strict global lock acquisition order (e.g., always lock smaller ID before larger ID) guarantees Circular Wait can never happen."
      },
      {
        question: "Belady's Anomaly (more frames causing MORE page faults) can occur in which algorithm?",
        options: ["LRU", "Optimal", "FIFO", "Clock"],
        correctIndex: 2,
        explanation: "FIFO is not a stack algorithm, so increasing RAM frames can occasionally increase page faults. LRU and Optimal are immune."
      }
    ]
  },

  {
    id: "dbms",
    name: "Database Management Systems (DBMS)",
    shortName: "DBMS & SQL",
    icon: "🗄️",
    tagline: "How apps store millions of records reliably, query them in milliseconds, and never lose payments.",
    weightages: { product: "High (35% of CS Core)", startup: "Very High (45% of CS)", service: "High (35% of Tech)" },
    analogy: "Think of a Database as a giant smart library. A simple Excel sheet works for 500 books, but with 50 million books and 10,000 readers grabbing books at the exact same second, you need an Index catalog (B+ Tree), strict rules so two people don't borrow the exact same copy (Transactions/ACID), and clean shelves with no duplicate info (Normalization).",
    diagramCaption: "ACID Transactions & B+ Tree Fast Index Lookup",
    diagramSvg: `<svg viewBox="0 0 680 165" width="680" height="165" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="DBMS ACID and Indexing">
      <rect x="16" y="18" width="148" height="128" rx="12" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="2"/>
      <text x="90" y="42" text-anchor="middle" fill="var(--accent)" font-size="13" font-weight="800">A · C · I · D</text>
      <text x="28" y="66" fill="var(--text-primary)" font-size="11.5" font-weight="600">A: All or Nothing</text>
      <text x="28" y="88" fill="var(--text-primary)" font-size="11.5" font-weight="600">C: Rules Stay Valid</text>
      <text x="28" y="110" fill="var(--text-primary)" font-size="11.5" font-weight="600">I: Safe Concurrency</text>
      <text x="28" y="132" fill="var(--text-primary)" font-size="11.5" font-weight="600">D: Saved Forever</text>

      <rect x="200" y="18" width="464" height="128" rx="12" fill="var(--bg-surface)" stroke="var(--border-strong)" stroke-width="2"/>
      <text x="432" y="40" text-anchor="middle" fill="var(--text-primary)" font-size="13" font-weight="700">B+ Tree Index: O(log N) lookup (100M rows in ~4 disk hops!)</text>
      <rect x="372" y="52" width="120" height="26" rx="6" fill="var(--accent-2-soft)" stroke="var(--accent-2)" stroke-width="1.5"/>
      <text x="432" y="69" text-anchor="middle" fill="var(--text-primary)" font-size="11" font-weight="700">Root: [ 50 ]</text>

      <rect x="235" y="102" width="115" height="28" rx="6" fill="var(--success-soft)" stroke="var(--success)" stroke-width="1.5"/>
      <text x="292" y="120" text-anchor="middle" fill="var(--text-primary)" font-size="11" font-weight="600">Leaf: 10, 22, 38</text>

      <rect x="375" y="102" width="115" height="28" rx="6" fill="var(--success-soft)" stroke="var(--success)" stroke-width="1.5"/>
      <text x="432" y="120" text-anchor="middle" fill="var(--text-primary)" font-size="11" font-weight="600">Leaf: 50, 64, 79</text>

      <rect x="515" y="102" width="115" height="28" rx="6" fill="var(--success-soft)" stroke="var(--success)" stroke-width="1.5"/>
      <text x="572" y="120" text-anchor="middle" fill="var(--text-primary)" font-size="11" font-weight="600">Leaf: 82, 91, 99</text>

      <line x1="402" y1="78" x2="292" y2="102" stroke="var(--accent-2)" stroke-width="1.5"/>
      <line x1="432" y1="78" x2="432" y2="102" stroke="var(--accent-2)" stroke-width="1.5"/>
      <line x1="462" y1="78" x2="572" y2="102" stroke="var(--accent-2)" stroke-width="1.5"/>
      <line x1="350" y1="116" x2="375" y2="116" stroke="var(--success)" stroke-width="2" stroke-dasharray="3,2"/>
      <line x1="490" y1="116" x2="515" y2="116" stroke="var(--success)" stroke-width="2" stroke-dasharray="3,2"/>
    </svg>`,
    topics: [
      {
        title: "1. Keys & Normalization (1NF → 2NF → 3NF → BCNF)",
        summary: "Organizing tables to eliminate duplicate data and update/insert/delete anomalies.",
        bullets: [
          "<strong>Keys:</strong> <em>Super Key</em> (any unique identifier set) → <em>Candidate Key</em> (minimal Super Key) → <em>Primary Key</em> (chosen Candidate Key) → <em>Foreign Key</em> (links to another table).",
          "<strong>1NF:</strong> Every cell has atomic (single) values — no comma-separated lists inside one cell.",
          "<strong>2NF:</strong> In 1NF + No <em>Partial Dependency</em> (non-key column must depend on the WHOLE composite primary key, not part of it).",
          "<strong>3NF:</strong> In 2NF + No <em>Transitive Dependency</em> (A → B → C where B is non-key; e.g., StudentID → ZipCode → City).",
          "<strong>BCNF:</strong> Stronger 3NF — for every dependency X → Y, X must be a Super Key."
        ]
      },
      {
        title: "2. SQL Mastery (Joins, Aggregations & Window Functions)",
        summary: "90% of Service & Startup interviews test practical SQL queries live on a whiteboard.",
        bullets: [
          "<strong>Joins:</strong> <code>INNER JOIN</code> (matches in both), <code>LEFT JOIN</code> (all left + matching right or NULL), <code>FULL OUTER</code>, <code>SELF JOIN</code> (Employee–Manager table!).",
          "<strong>WHERE vs HAVING:</strong> <code>WHERE</code> filters individual rows BEFORE grouping; <code>HAVING</code> filters groups AFTER <code>GROUP BY</code>.",
          "<strong>Classic 2nd Highest Salary:</strong> <code>SELECT MAX(salary) FROM Emp WHERE salary &lt; (SELECT MAX(salary) FROM Emp);</code> or using <code>DENSE_RANK() OVER (ORDER BY salary DESC)</code>."
        ]
      },
      {
        title: "3. Transactions, ACID & Isolation Levels",
        summary: "How UPI/banks ensure ₹500 isn't deducted from your account without reaching your friend's account.",
        bullets: [
          "<strong>Atomicity:</strong> Either all steps commit or all roll back (via Undo/WAL logs).",
          "<strong>Consistency:</strong> Database constraints (balance &ge; 0) remain valid before and after.",
          "<strong>Isolation Levels (weakest → strongest):</strong> Read Uncommitted (Dirty Read possible) → Read Committed → Repeatable Read (MySQL default) → Serializable (slowest, zero anomalies).",
          "<strong>Concurrency Bugs:</strong> <em>Dirty Read</em> (reading uncommitted rollback data), <em>Non-Repeatable Read</em> (row value changes mid-txn), <em>Phantom Read</em> (new matching rows appear mid-txn)."
        ]
      },
      {
        title: "4. Indexing (B-Tree vs B+ Tree vs Hash)",
        summary: "Turns a full table scan O(N) into a tree lookup O(log N) without reading every row on disk.",
        bullets: [
          "<strong>Why B+ Tree is the DB King:</strong> Internal nodes store ONLY keys (more fanout, shallower tree = 3–4 disk reads for 100M rows!), and all Leaf nodes are linked in a doubly linked list for blazing-fast <code>BETWEEN</code> / range queries.",
          "<strong>Hash Index:</strong> O(1) for exact <code>=</code> matches, but useless for <code>&gt;</code>, <code>&lt;</code>, or <code>ORDER BY</code>.",
          "<strong>Clustered vs Non-Clustered:</strong> Clustered physically sorts table rows on disk (only 1 per table, usually Primary Key). Non-clustered is a separate lookup pointer structure."
        ]
      },
      {
        title: "5. SQL vs NoSQL, Replication & Sharding",
        summary: "Choosing the right database and scaling it beyond a single machine.",
        bullets: [
          "<strong>SQL (PostgreSQL, MySQL):</strong> Fixed schema, complex JOINs, strong ACID. Best for banking, orders, inventory.",
          "<strong>NoSQL (MongoDB, Redis, Cassandra):</strong> Flexible schema, horizontal scaling, ultra-fast key-value or document reads. Best for catalogs, feeds, sessions.",
          "<strong>Replication (Leader-Follower):</strong> Copies data to read replicas to scale read traffic and survive crashes.",
          "<strong>Sharding:</strong> Splits rows horizontally across multiple DB servers by a Shard Key (e.g., UserID % 4) when writes/storage exceed 1 machine."
        ]
      }
    ],
    interviewQA: [
      { q: "Why do databases use B+ Trees instead of Binary Search Trees (AVL/Red-Black) or Hash Tables?", a: "1) Disk reads happen in 4KB–16KB blocks. A BST has only 2 children per node (very tall tree → ~27 disk hops for 100M rows), whereas a B+ Tree has hundreds of keys per node (only 3–4 disk hops). 2) Unlike Hash tables, B+ Tree leaves are sorted and linked, making range queries (`WHERE age BETWEEN 18 AND 25`) super fast." },
      { q: "What is the difference between DELETE, TRUNCATE, and DROP?", a: "DELETE is DML: removes specific rows (with WHERE), fires triggers, logs every row, and can be rolled back. TRUNCATE is DDL: wipes all rows instantly by deallocating data pages (keeps table structure), cannot filter with WHERE. DROP removes both data and the entire table schema." },
      { q: "What is an N+1 Query Problem and how do you fix it?", a: "Fetching 100 users in 1 query, then running 100 separate queries inside a loop to get each user's orders (101 DB round trips!). Fix it with a single SQL `JOIN` or `WHERE user_id IN (...)` batch query." },
      { q: "When would you intentionally DENORMALIZE a database?", a: "In read-heavy systems (like a social media feed or e-commerce order snapshot) where joining 5 normalized tables on every request is too slow, or when historical invoices must keep the price at purchase time even if the product's price changes later." }
    ],
    quiz: [
      {
        question: "Which SQL clause filters groups created by GROUP BY?",
        options: ["WHERE", "HAVING", "ORDER BY", "DISTINCT"],
        correctIndex: 1,
        explanation: "WHERE filters individual rows before grouping; HAVING filters aggregated groups after GROUP BY."
      },
      {
        question: "Why are B+ Trees preferred over B-Trees in relational DB indexes?",
        options: ["B+ Trees store data pointers in internal nodes", "B+ Trees keep all data/pointers in linked leaf nodes, giving higher branching factor and fast range scans", "B+ Trees don't need balancing", "B+ Trees only work for strings"],
        correctIndex: 1,
        explanation: "Because internal nodes in B+ Trees hold only routing keys (no row payloads), more keys fit per disk page, reducing tree height, and linked leaves make range scans sequential."
      },
      {
        question: "Reading data that another transaction updated but later ROLLED BACK is called:",
        options: ["Phantom Read", "Dirty Read", "Deadlock", "Lost Update"],
        correctIndex: 1,
        explanation: "A Dirty Read happens when a transaction reads uncommitted changes from another transaction that may roll back."
      }
    ]
  },

  {
    id: "cn",
    name: "Computer Networks (CN)",
    shortName: "Computer Networks",
    icon: "🌐",
    tagline: "What actually happens in the 100 milliseconds between pressing Enter and seeing a webpage.",
    weightages: { product: "Medium-High (15–20% CS Core)", startup: "High (APIs/HTTP/CORS)", service: "Medium (20% Tech)" },
    analogy: "Sending data on the Internet is just like mailing a 500-page book by post! You chop the book into numbered envelopes (Packets), write the city/house address on each (IP Address), use a trusted courier that asks for a signature and re-sends lost envelopes (TCP), or a fast postcard service with no receipt for live video calls (UDP).",
    diagramCaption: "TCP 3-Way Handshake & What Happens When You Type a URL",
    diagramSvg: `<svg viewBox="0 0 680 175" width="680" height="175" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="TCP 3-Way Handshake and URL journey">
      <rect x="20" y="16" width="290" height="145" rx="12" fill="var(--bg-surface)" stroke="var(--border-strong)" stroke-width="2"/>
      <text x="165" y="38" text-anchor="middle" fill="var(--accent)" font-size="13" font-weight="800">TCP 3-Way Handshake</text>
      <text x="65" y="60" text-anchor="middle" fill="var(--text-primary)" font-size="12" font-weight="700">Client</text>
      <text x="265" y="60" text-anchor="middle" fill="var(--text-primary)" font-size="12" font-weight="700">Server</text>
      <line x1="65" y1="68" x2="65" y2="148" stroke="var(--border-strong)" stroke-width="2"/>
      <line x1="265" y1="68" x2="265" y2="148" stroke="var(--border-strong)" stroke-width="2"/>
      <line x1="65" y1="78" x2="260" y2="96" stroke="var(--accent)" stroke-width="2"/>
      <text x="165" y="81" text-anchor="middle" fill="var(--text-primary)" font-size="11" font-weight="700">1. SYN (seq=x)</text>
      <line x1="265" y1="104" x2="70" y2="122" stroke="var(--accent-2)" stroke-width="2"/>
      <text x="165" y="108" text-anchor="middle" fill="var(--text-primary)" font-size="11" font-weight="700">2. SYN-ACK (ack=x+1)</text>
      <line x1="65" y1="128" x2="260" y2="144" stroke="var(--success)" stroke-width="2"/>
      <text x="165" y="132" text-anchor="middle" fill="var(--text-primary)" font-size="11" font-weight="700">3. ACK (Connected!)</text>

      <rect x="332" y="16" width="330" height="145" rx="12" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="2"/>
      <text x="497" y="38" text-anchor="middle" fill="var(--accent)" font-size="13" font-weight="800">Typing "google.com" in 6 Steps</text>
      <text x="348" y="62" fill="var(--text-primary)" font-size="11.5">1. <strong>DNS Lookup:</strong> Domain → IP (142.250.x.x)</text>
      <text x="348" y="82" fill="var(--text-primary)" font-size="11.5">2. <strong>TCP Handshake:</strong> Reliable connection (Port 443)</text>
      <text x="348" y="102" fill="var(--text-primary)" font-size="11.5">3. <strong>TLS Handshake:</strong> Verify SSL cert + encryption key</text>
      <text x="348" y="122" fill="var(--text-primary)" font-size="11.5">4. <strong>HTTP GET:</strong> Browser sends request</text>
      <text x="348" y="142" fill="var(--text-primary)" font-size="11.5">5. <strong>Server 200 OK → Browser renders HTML/CSS/JS</strong></text>
    </svg>`,
    topics: [
      {
        title: "1. OSI 7-Layer vs TCP/IP 4-Layer Model",
        summary: "A neat stack of responsibilities so hardware engineers and web developers don't have to worry about each other's layers.",
        bullets: [
          "<strong>7. Application (HTTP, DNS, SMTP):</strong> Apps talking directly (browsers, emails).",
          "<strong>6. Presentation & 5. Session:</strong> Encryption/TLS, compression, session state (merged into Application in TCP/IP).",
          "<strong>4. Transport (TCP, UDP):</strong> Port numbers & end-to-end delivery (process-to-process).",
          "<strong>3. Network (IP, ICMP):</strong> Logical IP addressing and routing across the globe (Router works here).",
          "<strong>2. Data Link (MAC, ARP, Ethernet):</strong> Hop-to-hop delivery on local Wi-Fi/LAN (Switch works here).",
          "<strong>1. Physical:</strong> Raw bits (0s & 1s) over fiber optic cables, copper wires, or Wi-Fi radio waves."
        ]
      },
      {
        title: "2. TCP vs UDP (and Flow/Congestion Control)",
        summary: "The classic trade-off between 100% reliability (TCP) and ultra-low latency (UDP).",
        bullets: [
          "<strong>TCP (Transmission Control Protocol):</strong> Connection-oriented (3-way handshake), guarantees order, retransmits lost packets. Used in Web (HTTP/HTTPS), Email, File Downloads.",
          "<strong>UDP (User Datagram Protocol):</strong> Connectionless, fire-and-forget, tiny 8-byte header. Used in Live Video Calls (Zoom), Online Gaming, DNS lookups, QUIC/HTTP3.",
          "<strong>Flow Control vs Congestion Control:</strong> Flow Control (Sliding Window) stops a fast sender from overwhelming a slow <em>receiver</em>. Congestion Control (Slow Start, AIMD) prevents overwhelming the <em>network routers</em>."
        ]
      },
      {
        title: "3. IP Addressing, Subnetting, NAT & DHCP",
        summary: "How billions of devices share IPv4 addresses without running out.",
        bullets: [
          "<strong>IPv4 vs IPv6:</strong> IPv4 is 32-bit (~4.3 billion addresses, e.g., 192.168.1.1). IPv6 is 128-bit (virtually infinite).",
          "<strong>CIDR (e.g., 192.168.1.0/24):</strong> First 24 bits = Network ID; remaining 8 bits = Host ID (2⁸ − 2 = 254 usable devices).",
          "<strong>DHCP:</strong> Automatically assigns your laptop a temporary private IP when you join college Wi-Fi (DORA: Discover, Offer, Request, Ack).",
          "<strong>NAT (Network Address Translation):</strong> Your home/college router maps 50 private devices (192.168.x.x) behind ONE public IP."
        ]
      },
      {
        title: "4. HTTP, HTTPS, TLS, REST & WebSockets",
        summary: "The language of all modern websites, mobile apps, and backend APIs.",
        bullets: [
          "<strong>Status Codes to Know:</strong> <code>200</code> OK, <code>201</code> Created, <code>301/302</code> Redirect, <code>400</code> Bad Request, <code>401</code> Unauthorized, <code>403</code> Forbidden, <code>404</code> Not Found, <code>429</code> Too Many Requests, <code>500/502/503</code> Server Errors.",
          "<strong>HTTPS = HTTP + TLS:</strong> Uses Asymmetric encryption (Public/Private keys) during handshake to safely exchange a fast Symmetric session key.",
          "<strong>HTTP Polling vs WebSockets:</strong> HTTP is request-response (client asks). WebSockets keep a persistent two-way pipe open for real-time chat or stock tickers."
        ]
      }
    ],
    interviewQA: [
      { q: "Walk me through EVERYTHING that happens when you type 'https://google.com' and press Enter.", a: "1) Browser checks DNS cache (browser → OS → router → ISP recursive resolver → Root/TLD/Authoritative DNS) to get Google's IP. 2) TCP 3-way handshake (SYN, SYN-ACK, ACK) opens connection on port 443. 3) TLS handshake verifies Google's SSL certificate and negotiates an encrypted session key. 4) Browser sends an HTTP GET request. 5) Server returns HTML (200 OK), browser parses DOM, fetches CSS/JS/images, and paints the screen." },
      { q: "Why does TCP use a 3-way handshake instead of a 2-way handshake?", a: "To ensure BOTH sides confirm they can both send AND receive, and to synchronize initial sequence numbers. With only 2 messages, the server wouldn't know if the client actually received the server's SYN-ACK (or if a delayed old SYN packet arrived by mistake)." },
      { q: "What is the difference between HTTP 401 and 403?", a: "401 Unauthorized means 'Who are you?' (unauthenticated — missing or invalid login/token). 403 Forbidden means 'I know who you are, but you don't have permission to touch this admin resource.'" },
      { q: "How does ARP work?", a: "Address Resolution Protocol translates a known local IP address into a hardware MAC address by broadcasting 'Who has 192.168.1.5?' on the local LAN; the matching device replies with its MAC address." }
    ],
    quiz: [
      {
        question: "Which protocol converts a human domain name like 'amazon.in' into an IP address?",
        options: ["ARP", "DHCP", "DNS", "ICMP"],
        correctIndex: 2,
        explanation: "DNS (Domain Name System) acts like the Internet's phonebook, mapping domain names to IP addresses."
      },
      {
        question: "Which transport protocol is preferred for live Zoom video calls and why?",
        options: ["TCP, because every frame is retransmitted", "UDP, because low latency matters more than re-sending an old dropped video frame", "HTTP, because it uses port 80", "ARP, because it is local"],
        correctIndex: 1,
        explanation: "In live video/audio, waiting to retransmit a dropped packet stalls the whole stream; UDP keeps real-time flow smooth."
      },
      {
        question: "In a /24 IPv4 subnet (subnet mask 255.255.255.0), how many usable host IPs exist?",
        options: ["256", "254", "128", "512"],
        correctIndex: 1,
        explanation: "8 host bits give 2^8 = 256 addresses, minus 2 (network address and broadcast address) = 254 usable host IPs."
      }
    ]
  },

  {
    id: "oops",
    name: "Object-Oriented Programming (OOPs)",
    shortName: "OOPs",
    icon: "🧱",
    tagline: "Organizing giant codebases into clean, reusable real-world building blocks.",
    weightages: { product: "Medium (15% + LLD base)", startup: "High (Machine Coding base)", service: "Very High (40% of Tech)" },
    analogy: "Think of a Class as a car blueprint on paper (it weighs 0 kg and you can't drive it). An Object is a real car built from that blueprint (Swift #1 in Red, Swift #2 in Blue). OOPs lets you hide messy engine wiring under a hood (Abstraction), lock the fuel tank (Encapsulation), reuse the basic car blueprint to make an ElectricCar (Inheritance), and press the same 'Drive' pedal even though petrol and electric engines behave differently inside (Polymorphism).",
    diagramCaption: "The 4 Pillars of OOPs + SOLID Foundation",
    diagramSvg: `<svg viewBox="0 0 680 150" width="680" height="150" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="4 Pillars of OOPs">
      <rect x="14" y="20" width="152" height="110" rx="12" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="2"/>
      <text x="90" y="48" text-anchor="middle" fill="var(--accent)" font-size="13" font-weight="800">Encapsulation</text>
      <text x="90" y="72" text-anchor="middle" fill="var(--text-primary)" font-size="11">Bundle data + methods</text>
      <text x="90" y="90" text-anchor="middle" fill="var(--text-secondary)" font-size="11">Private fields +</text>
      <text x="90" y="106" text-anchor="middle" fill="var(--text-secondary)" font-size="11">controlled getters</text>

      <rect x="180" y="20" width="152" height="110" rx="12" fill="var(--accent-2-soft)" stroke="var(--accent-2)" stroke-width="2"/>
      <text x="256" y="48" text-anchor="middle" fill="var(--accent-2)" font-size="13" font-weight="800">Abstraction</text>
      <text x="256" y="72" text-anchor="middle" fill="var(--text-primary)" font-size="11">Show WHAT it does,</text>
      <text x="256" y="90" text-anchor="middle" fill="var(--text-secondary)" font-size="11">hide HOW it works</text>
      <text x="256" y="106" text-anchor="middle" fill="var(--text-secondary)" font-size="11">(Interfaces/Abstract)</text>

      <rect x="346" y="20" width="152" height="110" rx="12" fill="var(--success-soft)" stroke="var(--success)" stroke-width="2"/>
      <text x="422" y="48" text-anchor="middle" fill="var(--success)" font-size="13" font-weight="800">Inheritance</text>
      <text x="422" y="72" text-anchor="middle" fill="var(--text-primary)" font-size="11">IS-A relationship</text>
      <text x="422" y="90" text-anchor="middle" fill="var(--text-secondary)" font-size="11">Reuse parent traits</text>
      <text x="422" y="106" text-anchor="middle" fill="var(--text-secondary)" font-size="11">(Avoid deep chains!)</text>

      <rect x="512" y="20" width="154" height="110" rx="12" fill="var(--purple-soft)" stroke="var(--purple)" stroke-width="2"/>
      <text x="589" y="48" text-anchor="middle" fill="var(--purple)" font-size="13" font-weight="800">Polymorphism</text>
      <text x="589" y="72" text-anchor="middle" fill="var(--text-primary)" font-size="11">Many forms, 1 name</text>
      <text x="589" y="90" text-anchor="middle" fill="var(--text-secondary)" font-size="11">Overloading (Compile)</text>
      <text x="589" y="106" text-anchor="middle" fill="var(--text-secondary)" font-size="11">Overriding (Runtime)</text>
    </svg>`,
    topics: [
      {
        title: "1. Encapsulation vs Abstraction (Stop Confusing Them!)",
        summary: "Both hide complexity, but for totally different reasons.",
        bullets: [
          "<strong>Encapsulation (Data Hiding / Safety):</strong> Wrapping variables and methods together and making fields <code>private</code> so nobody sets <code>bankAccount.balance = -9999</code> directly. You enforce rules inside <code>deposit()</code>.",
          "<strong>Abstraction (Complexity Hiding / Simplicity):</strong> Exposing only a clean contract (like <code>pay(amount)</code>) while hiding Razorpay/Stripe HTTP calls inside. Achieved via <em>Interfaces</em> and <em>Abstract Classes</em>."
        ]
      },
      {
        title: "2. Polymorphism: Overloading vs Overriding & Runtime Dispatch",
        summary: "The single most asked OOPs interview topic across C++, Java, and Python.",
        bullets: [
          "<strong>Compile-Time (Method Overloading):</strong> Same method name, different parameter list (e.g., <code>add(int, int)</code> vs <code>add(double, double)</code>). Compiler picks it before running.",
          "<strong>Run-Time (Method Overriding):</strong> Child class redefines Parent's method (<code>Payment.pay()</code> overridden by <code>UpiPayment.pay()</code>). JVM / C++ <code>vtable</code> decides at runtime based on the actual object type.",
          "<strong>Virtual Destructor (C++ favorite):</strong> Always make a base class destructor <code>virtual</code> so deleting a child object via a base pointer doesn't leak memory!"
        ]
      },
      {
        title: "3. Abstract Class vs Interface & Composition over Inheritance",
        summary: "Choosing the cleanest design for real-world software.",
        bullets: [
          "<strong>Abstract Class (IS-A partial blueprint):</strong> Can have constructors, instance state/fields, and both implemented + abstract methods. Single inheritance in Java.",
          "<strong>Interface (CAN-DO capability contract):</strong> Pure contract (<code>Flyable</code>, <code>Payable</code>); a class can implement MULTIPLE interfaces cleanly without the Diamond Problem.",
          "<strong>Composition (HAS-A) beats Inheritance:</strong> Instead of making <code>FlyingCar extends Car, Plane</code>, give <code>Car</code> a <code>PaymentStrategy</code> or <code>Engine</code> field — much easier to swap at runtime!"
        ]
      },
      {
        title: "4. Deep vs Shallow Copy & Constructors",
        summary: "Memory traps that cause subtle bugs when copying objects.",
        bullets: [
          "<strong>Shallow Copy:</strong> Copies primitive values, but copies only the memory <em>reference</em> for nested objects/arrays — changing the copy mutates the original!",
          "<strong>Deep Copy:</strong> Recursively allocates fresh copies of nested objects so original and copy are 100% independent."
        ]
      }
    ],
    interviewQA: [
      { q: "What is the Diamond Problem in Inheritance and how do C++ and Java solve it?", a: "When Class D inherits from B and C, and both B and C inherit from A (which has a method foo()), D has an ambiguity: which A copy/method does it get? C++ solves it using `virtual` inheritance so only one shared A instance exists. Java prevents multiple class inheritance altogether and allows multiple Interfaces (if two interfaces share a default method, the class must explicitly override and resolve it)." },
      { q: "How does Runtime Polymorphism work under the hood (vtable)?", a: "When a class has virtual/overridable methods, the compiler creates a Virtual Method Table (vtable) storing function pointers for that class, and each object holds a hidden pointer (vptr) to its class's vtable. At runtime, calling `obj->speak()` looks up the vptr → vtable → actual child implementation." },
      { q: "Why do senior engineers say 'Favor Composition over Inheritance'?", a: "Inheritance creates tight coupling—if the parent class changes, dozens of subclasses can break, and you can't swap behavior at runtime. Composition lets you plug in interchangeable components (e.g., Strategy pattern) dynamically." },
      { q: "Can we override static or private methods in Java/C++?", a: "No. Private methods aren't visible to subclasses, and static methods belong to the class (resolved at compile time via Method Hiding), not to an object instance." }
    ],
    quiz: [
      {
        question: "Which OOP mechanism resolves which method to run at RUNTIME using the actual object type?",
        options: ["Method Overloading", "Method Overriding (Dynamic Dispatch)", "Operator Overloading", "Static Binding"],
        correctIndex: 1,
        explanation: "Method Overriding uses dynamic dispatch (vtable/JVM lookup) at runtime based on the actual object instance."
      },
      {
        question: "If Student A and Student B share the same nested 'Address' reference after copying, what copy occurred?",
        options: ["Deep Copy", "Shallow Copy", "Move Copy", "Encapsulated Copy"],
        correctIndex: 1,
        explanation: "A Shallow Copy copies nested object references instead of cloning the nested objects themselves."
      },
      {
        question: "Which keyword/concept gives 'CAN-DO' capability across unrelated classes without Diamond Problem?",
        options: ["Interface", "Global Variables", "Friend Function", "Goto"],
        correctIndex: 0,
        explanation: "Interfaces define contracts that any unrelated class can implement safely."
      }
    ]
  },

  {
    id: "lld",
    name: "System Design: Low-Level Design (LLD)",
    shortName: "System Design (LLD)",
    icon: "🧩",
    tagline: "Turning 'Build a Parking Lot or Splitwise' into clean, extensible classes & design patterns.",
    weightages: { product: "High (LLD Round)", startup: "Very High (Machine Coding)", service: "Bonus (Prime/SP)" },
    analogy: "If High-Level Design (HLD) is drawing the city map (highways, airports, power stations), Low-Level Design (LLD) is designing the exact blueprint of one building: where the rooms, doors, wiring, and plumbing connect so you can add a new floor later without breaking the walls.",
    diagramCaption: "SOLID Principles + Classic Parking Lot Class Hierarchy",
    diagramSvg: `<svg viewBox="0 0 680 160" width="680" height="160" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="LLD Parking Lot Diagram">
      <rect x="20" y="16" width="190" height="54" rx="10" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="2"/>
      <text x="115" y="39" text-anchor="middle" fill="var(--accent)" font-size="12" font-weight="800">ParkingLot (Singleton)</text>
      <text x="115" y="57" text-anchor="middle" fill="var(--text-primary)" font-size="10.5">List&lt;Floor&gt;, Gates</text>

      <rect x="255" y="16" width="175" height="54" rx="10" fill="var(--bg-surface)" stroke="var(--border-strong)" stroke-width="2"/>
      <text x="342" y="39" text-anchor="middle" fill="var(--text-primary)" font-size="12" font-weight="700">ParkingSpot</text>
      <text x="342" y="57" text-anchor="middle" fill="var(--text-secondary)" font-size="10.5">Compact | Bike | Large</text>

      <rect x="475" y="16" width="185" height="54" rx="10" fill="var(--success-soft)" stroke="var(--success)" stroke-width="2"/>
      <text x="567" y="39" text-anchor="middle" fill="var(--success)" font-size="12" font-weight="800">PricingStrategy &lt;&lt;I&gt;&gt;</text>
      <text x="567" y="57" text-anchor="middle" fill="var(--text-primary)" font-size="10.5">Hourly | Weekend | EV</text>

      <rect x="20" y="96" width="640" height="48" rx="10" fill="var(--bg-surface-2)" stroke="var(--border-subtle)" stroke-width="1.5"/>
      <text x="340" y="116" text-anchor="middle" fill="var(--text-primary)" font-size="11.5" font-weight="700">S·O·L·I·D Checklist: Single Responsibility · Open/Closed · Liskov · Interface Segregation · Dependency Inversion</text>
      <text x="340" y="134" text-anchor="middle" fill="var(--text-muted)" font-size="10.5">Machine Coding Rule: Entities (Models) → Services (Logic) → Strategy Interfaces → Main Driver Demo</text>

      <line x1="210" y1="43" x2="255" y2="43" stroke="var(--accent)" stroke-width="2"/>
      <line x1="430" y1="43" x2="475" y2="43" stroke="var(--success)" stroke-width="2" stroke-dasharray="4,3"/>
    </svg>`,
    topics: [
      {
        title: "1. The 5 SOLID Principles (Explained Simply)",
        summary: "The golden rules that stop your code from turning into unmaintainable spaghetti.",
        bullets: [
          "<strong>S — Single Responsibility:</strong> One class = one job. Don't put SQL queries, PDF printing, and tax calculation inside `Invoice`.",
          "<strong>O — Open/Closed:</strong> Open for extension, closed for modification. Adding a new `CryptoPayment` shouldn't require editing `if/else` chains in `CheckoutService`.",
          "<strong>L — Liskov Substitution:</strong> A subclass must safely replace its parent without breaking expectations (don't make `Ostrich extends Bird` throw an error on `fly()`).",
          "<strong>I — Interface Segregation:</strong> Small focused interfaces (`Printable`, `Scannable`) instead of one fat `AllInOneMachine` interface.",
          "<strong>D — Dependency Inversion:</strong> High-level logic depends on Abstractions (`PaymentGateway` interface), not concrete `RazorpaySDK`."
        ]
      },
      {
        title: "2. Must-Know Design Patterns (With Real Examples)",
        summary: "You only need 7–8 patterns to crush 95% of campus LLD & Machine Coding interviews.",
        bullets: [
          "<strong>Strategy (Behavioral):</strong> Swap algorithms at runtime — e.g., Parking pricing (Hourly vs Weekend), Payment methods (UPI vs Card), Route finder (Fastest vs Tolls-free).",
          "<strong>Factory / Abstract Factory (Creational):</strong> Centralizes object creation — `NotificationFactory.create('SMS')` hides constructor details.",
          "<strong>Observer (Behavioral):</strong> Pub-Sub notifications — when iPhone stock hits &gt;0, notify all subscribed users automatically.",
          "<strong>Singleton (Creational):</strong> Guarantees only 1 instance exists globally (Logger, Config, DB Pool) — use double-checked locking or enum for thread safety.",
          "<strong>Decorator (Structural):</strong> Wrap objects to add features dynamically — `Milk(Espresso(Coffee))` or Pizza toppings.",
          "<strong>State (Behavioral):</strong> Cleanly model state machines like Vending Machine (Idle → HasMoney → Dispensing) or Elevator."
        ]
      },
      {
        title: "3. Classic LLD Blueprint 1: Parking Lot System",
        summary: "The #1 most asked campus LLD question.",
        bullets: [
          "<strong>Core Entities:</strong> `Vehicle` (Bike, Car, Truck), `ParkingSpot` (2W, Compact, Large), `ParkingFloor`, `Ticket`, `EntryGate`, `ExitGate`, `ParkingLot`.",
          "<strong>Patterns Used:</strong> <em>Strategy</em> for spot assignment (Nearest-to-Gate vs Floor-Balanced) & Fee calculation; <em>Factory</em> for Vehicle/Spot; <em>Singleton</em> for ParkingLot.",
          "<strong>Concurrency Trap (Bonus!):</strong> Two cars entering two gates at the exact same millisecond trying to grab the last spot → use spot-level Locks / atomic compare-and-set!"
        ]
      },
      {
        title: "4. Classic LLD Blueprint 2: Splitwise & BookMyShow",
        summary: "Two huge Startup & Product favorites testing relationships and concurrency.",
        bullets: [
          "<strong>Splitwise:</strong> `User`, `Group`, `Expense`, `Split` (Equal, Exact, Percentage via <em>Strategy</em>). Store balances in a `Map<User, Map<User, Double>>` or simplify debts via greedy min-cash-flow heap.",
          "<strong>BookMyShow:</strong> `City → Theatre → Screen → Show → ShowSeat`. Crucial concurrency point: lock `ShowSeat` with status `LOCKED` + TTL timer (10 mins) during payment so two users can't book seat A12 simultaneously!"
        ]
      },
      {
        title: "5. How to Crush a 90-Minute Machine Coding Round",
        summary: "Step-by-step execution playbook for Startups (Flipkart, Razorpay, Cred, Swiggy).",
        bullets: [
          "<strong>Mins 0–10:</strong> Clarify requirements & edge cases (don't code yet!). Identify 4–6 core Entities.",
          "<strong>Mins 10–25:</strong> Write clean Models & Enums first (`models/`).",
          "<strong>Mins 25–65:</strong> Implement Repository (in-memory HashMaps) + Service classes + Strategy interfaces.",
          "<strong>Mins 65–85:</strong> Write a crisp `Main` driver testing happy paths + error cases (full parking, invalid split sum).",
          "<strong>Mins 85–90:</strong> Ensure code compiles and runs cleanly with zero crashes!"
        ]
      }
    ],
    interviewQA: [
      { q: "How do you implement a Thread-Safe Singleton and why is double-checked locking used?", a: "Make the constructor private, keep a `volatile` static instance, and inside `getInstance()` check if `instance == null` BEFORE acquiring the synchronized lock, then check again INSIDE the lock. This avoids lock overhead on every read after initialization." },
      { q: "In BookMyShow LLD, how do you prevent two people from booking the same seat at the exact same second?", a: "Keep a `ShowSeat` status (`AVAILABLE`, `LOCKED`, `BOOKED`) with a `lockedUntil` timestamp. When User A selects seat A12, use an atomic DB transaction / optimistic locking (`version` column) or Redis distributed lock to transition `AVAILABLE → LOCKED` for 10 minutes. Only the lock holder can complete payment → `BOOKED`." },
      { q: "Difference between Strategy Pattern and State Pattern?", a: "Both look similar in UML (delegating to an interface), but in Strategy, the CLIENT chooses which algorithm to inject (e.g., UPI vs Card), while in State, the OBJECT transitions itself between states automatically (e.g., VendingMachine moves Idle → Dispensing)." }
    ],
    quiz: [
      {
        question: "Adding a new 'ApplePay' option without modifying existing CheckoutService code follows which SOLID principle?",
        options: ["Single Responsibility", "Open/Closed Principle", "Liskov Substitution", "Interface Segregation"],
        correctIndex: 1,
        explanation: "Open for extension (new ApplePay class), closed for modification (CheckoutService stays untouched)."
      },
      {
        question: "Which Design Pattern best models a Pizza where customers can dynamically stack Cheese, Olives, and Jalapenos?",
        options: ["Singleton", "Decorator", "Observer", "Flyweight"],
        correctIndex: 1,
        explanation: "Decorator wraps an object in layers of additional behavior/cost without creating an explosion of subclasses."
      },
      {
        question: "During a Machine Coding round, where should you store data unless a database is explicitly required?",
        options: ["Hardcoded text files", "In-memory Repositories using Maps/Lists so the code compiles and runs fast", "Deploy AWS RDS", "Global arrays only"],
        correctIndex: 1,
        explanation: "Clean in-memory Repository classes backed by HashMaps let you focus on clean OOP/LLD and swap in a real DB later."
      }
    ]
  },

  {
    id: "hld",
    name: "System Design: High-Level Design (HLD)",
    shortName: "System Design (HLD)",
    icon: "🏗️",
    tagline: "Scaling an app from 100 college friends to 100 million global users without crashing.",
    weightages: { product: "Medium-High (HLD Basics)", startup: "High (APIs + Scaling)", service: "Low-Medium (Architecture)" },
    analogy: "Imagine your mom's homemade samosa stall becomes famous across India. One kitchen (1 Server) can't fry 1 million samosas a day! So you put a receptionist at the door to split customers across 50 kitchens (Load Balancer), pre-pack the top 10 bestseller combos at the counter so nobody waits (Cache / CDN), open regional branches in Delhi/Mumbai/Bangalore (Sharding & Replication), and use a token-slip counter for big bulk catering orders (Message Queue).",
    diagramCaption: "Standard Scalable Web Architecture Blueprint",
    diagramSvg: `<svg viewBox="0 0 680 185" width="680" height="185" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="HLD Architecture Blueprint">
      <defs>
        <marker id="arrHld" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
      </defs>
      <rect x="14" y="65" width="84" height="50" rx="10" fill="var(--bg-surface)" stroke="var(--border-strong)" stroke-width="2"/>
      <text x="56" y="88" text-anchor="middle" fill="var(--text-primary)" font-size="11.5" font-weight="700">Users</text>
      <text x="56" y="104" text-anchor="middle" fill="var(--text-muted)" font-size="10">Web / App</text>

      <rect x="128" y="14" width="95" height="38" rx="8" fill="var(--accent-2-soft)" stroke="var(--accent-2)" stroke-width="1.5"/>
      <text x="175" y="37" text-anchor="middle" fill="var(--text-primary)" font-size="11" font-weight="700">CDN (Static)</text>

      <rect x="128" y="65" width="102" height="50" rx="10" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="2"/>
      <text x="179" y="88" text-anchor="middle" fill="var(--accent)" font-size="11.5" font-weight="800">Load Balancer</text>
      <text x="179" y="104" text-anchor="middle" fill="var(--text-secondary)" font-size="10">+ Rate Limiter</text>

      <rect x="268" y="42" width="115" height="36" rx="8" fill="var(--bg-surface)" stroke="var(--accent)" stroke-width="1.5"/>
      <text x="325" y="64" text-anchor="middle" fill="var(--text-primary)" font-size="11" font-weight="700">App Server 1..N</text>

      <rect x="268" y="96" width="115" height="36" rx="8" fill="var(--warning-soft)" stroke="var(--warning)" stroke-width="1.5"/>
      <text x="325" y="118" text-anchor="middle" fill="var(--text-primary)" font-size="11" font-weight="700">Redis Cache</text>

      <rect x="424" y="22" width="116" height="44" rx="8" fill="var(--success-soft)" stroke="var(--success)" stroke-width="1.5"/>
      <text x="482" y="42" text-anchor="middle" fill="var(--text-primary)" font-size="11" font-weight="700">DB Primary</text>
      <text x="482" y="57" text-anchor="middle" fill="var(--text-muted)" font-size="9.5">(Writes + Shards)</text>

      <rect x="424" y="80" width="116" height="44" rx="8" fill="var(--bg-surface)" stroke="var(--success)" stroke-width="1.5" stroke-dasharray="4,2"/>
      <text x="482" y="100" text-anchor="middle" fill="var(--text-primary)" font-size="11" font-weight="700">Read Replicas</text>
      <text x="482" y="115" text-anchor="middle" fill="var(--text-muted)" font-size="9.5">(Fast Reads)</text>

      <rect x="424" y="136" width="236" height="36" rx="8" fill="var(--purple-soft)" stroke="var(--purple)" stroke-width="1.5"/>
      <text x="542" y="158" text-anchor="middle" fill="var(--text-primary)" font-size="11" font-weight="700">Kafka Queue → Async Workers (Emails/Feed)</text>

      <rect x="562" y="22" width="98" height="102" rx="8" fill="var(--bg-surface-2)" stroke="var(--border-strong)" stroke-width="1.5"/>
      <text x="611" y="55" text-anchor="middle" fill="var(--text-primary)" font-size="11" font-weight="700">Object Store</text>
      <text x="611" y="74" text-anchor="middle" fill="var(--text-muted)" font-size="10">S3 / Blob</text>
      <text x="611" y="92" text-anchor="middle" fill="var(--text-muted)" font-size="10">Images/Video</text>

      <line x1="98" y1="90" x2="125" y2="90" stroke="var(--accent)" stroke-width="2" marker-end="url(#arrHld)"/>
      <line x1="98" y1="75" x2="128" y2="36" stroke="var(--accent-2)" stroke-width="1.5"/>
      <line x1="230" y1="84" x2="265" y2="62" stroke="var(--accent)" stroke-width="2" marker-end="url(#arrHld)"/>
      <line x1="325" y1="78" x2="325" y2="94" stroke="var(--warning)" stroke-width="1.5"/>
      <line x1="383" y1="54" x2="421" y2="44" stroke="var(--accent)" stroke-width="2" marker-end="url(#arrHld)"/>
      <line x1="383" y1="64" x2="421" y2="98" stroke="var(--accent)" stroke-width="1.5"/>
      <line x1="383" y1="72" x2="421" y2="148" stroke="var(--purple)" stroke-width="1.5"/>
    </svg>`,
    topics: [
      {
        title: "1. Core Building Blocks: Load Balancers, Caching & CDN",
        summary: "The 3 fastest ways to speed up any system and survive traffic spikes.",
        bullets: [
          "<strong>Vertical vs Horizontal Scaling:</strong> Vertical = buy a bigger server (hits hardware ceiling). Horizontal = add 50 cheap servers behind a Load Balancer (infinite scale!).",
          "<strong>Load Balancing Algorithms:</strong> Round Robin, Least Connections, IP Hash, Consistent Hashing (crucial for distributed caches so adding 1 node doesn't reshuffle 90% of keys!).",
          "<strong>Caching (Redis/Memcached):</strong> Stores hot data in RAM (~1 ms vs 20–100 ms DB). <em>Cache-Aside</em> (app checks cache, misses → reads DB → populates cache), <em>Write-Through</em>, <em>Eviction: LRU/LFU</em>.",
          "<strong>CDN (Cloudflare/CloudFront):</strong> Stores static images, videos, and JS bundles on edge servers physically close to the user."
        ]
      },
      {
        title: "2. CAP Theorem, Consistency & Message Queues",
        summary: "Understanding distributed trade-offs when servers are in different cities.",
        bullets: [
          "<strong>CAP Theorem:</strong> During a Network Partition (P — inevitable!), a distributed DB must choose either <strong>CP</strong> (Consistency: refuse stale reads — Banking/UPI) or <strong>AP</strong> (Availability: always respond even if slightly stale — Instagram likes/counts).",
          "<strong>Message Queues (Kafka / RabbitMQ):</strong> Decouple slow work from fast user clicks. E.g. Order Placed → instantly return 200 OK → Queue triggers Email, Invoice PDF, and Warehouse alert asynchronously."
        ]
      },
      {
        title: "3. HLD Blueprint 1: URL Shortener (TinyURL / bit.ly)",
        summary: "Every fresher's #1 HLD interview question — teaches hashing, Base62, caching & scale math.",
        bullets: [
          "<strong>Scale Math:</strong> 100M new URLs/month (~40 writes/sec), 100:1 read-to-write ratio (~4,000 reads/sec).",
          "<strong>Short Code Generation:</strong> 7 characters in Base62 (<code>[a-z, A-Z, 0-9]</code>) = 62⁷ = <strong>3.5 Trillion</strong> unique URLs! Generate via distributed counter (Snowflake/Zookeeper) or MD5 slice + collision check.",
          "<strong>Read Flow:</strong> User hits <code>short.ly/aB3x9</code> → Check Redis Cache (80/20 rule!) → If miss, read DB → Return HTTP <code>302</code> (if tracking click analytics) or <code>301</code> (browser caches redirect)."
        ]
      },
      {
        title: "4. HLD Blueprint 2: WhatsApp / Real-Time Chat & Rate Limiter",
        summary: "Shows how persistent connections and abuse protection work.",
        bullets: [
          "<strong>WhatsApp Chat:</strong> Uses persistent <strong>WebSockets</strong> mapped to Chat Servers via a Session Service (Redis). Offline messages wait in a queue and push via APNs/FCM; media files go straight to S3 + CDN, NOT through chat DB!",
          "<strong>API Rate Limiter:</strong> Protects servers from bots/DDoS using <em>Token Bucket</em> or <em>Sliding Window Log</em> stored atomically in Redis at the API Gateway, returning HTTP <code>429 Too Many Requests</code>."
        ]
      },
      {
        title: "5. HLD Blueprint 3: Instagram Feed & Uber Nearby Drivers",
        summary: "How giant consumer apps handle celebrities and moving GPS dots.",
        bullets: [
          "<strong>Instagram Feed (Fan-out Hybrid):</strong> Normal users push post IDs to followers' Redis feed lists on write (Fan-out on Write). Celebrities with 50M followers use Fan-out on Read so one post doesn't trigger 50M writes!",
          "<strong>Uber Location Tracking:</strong> Drivers ping GPS every 4 seconds; indexed via <strong>QuadTree / Geohash / Google S2</strong> spatial cells in memory so finding drivers within 3 km is instant."
        ]
      }
    ],
    interviewQA: [
      { q: "Why is Consistent Hashing used in distributed caching instead of `hash(key) % N`?", a: "With `hash(key) % N`, if 1 cache server crashes or is added (`N` changes to `N+1`), nearly 100% of keys map to new servers, causing a massive Cache Stampede onto the database. Consistent Hashing maps both servers and keys onto a 0–360° hash ring, so adding/removing a server only moves ~`1/N` of the keys." },
      { q: "In URL Shortener, should you return HTTP 301 or 302 redirect?", a: "301 (Permanent Redirect) tells the browser to cache the destination locally—great for reducing server load, but you lose click analytics. 302 (Temporary Redirect) forces the browser to hit your server every time—essential if you need accurate click counts and location analytics." },
      { q: "How do you solve the 'Thundering Herd / Cache Stampede' problem?", a: "When a super hot cache key expires and 10,000 requests hit the DB at once: 1) Use a mutex/single-flight lock so only ONE request queries the DB and refills Redis, 2) Refresh popular keys slightly before TTL expires, or 3) Add random jitter to TTLs." }
    ],
    quiz: [
      {
        question: "In the CAP Theorem, when a network partition happens, a banking ledger should prioritize:",
        options: ["Availability over Consistency (AP)", "Consistency over Availability (CP)", "Neither C nor A", "Using only CDN"],
        correctIndex: 1,
        explanation: "A bank cannot allow two ATMs to withdraw the same ₹10,000 with stale balances; Consistency (CP) is mandatory."
      },
      {
        question: "How many unique short URLs can a 7-character Base62 code (`0-9, a-z, A-Z`) generate?",
        options: ["About 62 million", "About 3.5 trillion", "About 100 thousand", "About 1 billion"],
        correctIndex: 1,
        explanation: "62^7 ≈ 3.52 × 10^12 (3.5 trillion) unique strings — enough for decades of URLs!"
      },
      {
        question: "Which HTTP status code should an API Rate Limiter return when a user exceeds their quota?",
        options: ["200 OK", "404 Not Found", "429 Too Many Requests", "301 Moved Permanently"],
        correctIndex: 2,
        explanation: "HTTP 429 Too Many Requests is the standard status code for rate-limited clients."
      }
    ]
  }
];
