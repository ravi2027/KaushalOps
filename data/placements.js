window.CAMPUS_ATLAS = window.CAMPUS_ATLAS || {};

window.CAMPUS_ATLAS.PLACEMENTS = {
  title: "Campus Placement Hierarchy & Subject Weightage",
  subtitle: "Click any placement company tier on the left, then click any subject branch to drill down into the exact specialties, rounds, and topics you must master.",
  tiers: [
    {
      id: "product",
      name: "Product-Based Companies (Tier-1 / FAANG+)",
      shortName: "Product-Based",
      badge: "High DSA + System Design",
      badgeClass: "badge-accent",
      examples: ["Google", "Microsoft", "Amazon", "Atlassian", "Adobe", "Goldman Sachs", "Flipkart", "Uber"],
      packageRange: "15 – 55+ LPA (India Campus)",
      class12Analogy: "Think of Product companies like Formula-1 car manufacturers. They don't just want someone who can drive; they want engineers who can design the engine so it runs fast even with 10 million passengers (users) at once.",
      hiringRounds: [
        { round: "Round 1: Online Assessment (OA)", detail: "2–3 Medium/Hard DSA coding problems (70–90 mins) + sometimes CS MCQs." },
        { round: "Round 2: Technical Interview 1", detail: "Live DSA problem solving (Trees, Graphs, DP, Sliding Window) + time/space optimization." },
        { round: "Round 3: Technical Interview 2", detail: "Harder DSA + CS Fundamentals deep-dive (OS threads, DBMS indexing, CN TCP/HTTP, OOPs)." },
        { round: "Round 4: System Design / LLD", detail: "Freshers get OOPs + LLD (Parking Lot, Splitwise) & basic HLD (URL Shortener, Caching)." },
        { round: "Round 5: Bar Raiser / Hiring Manager", detail: "Deep dive into your best project, leadership principles, trade-offs, and culture fit." }
      ],
      subjects: [
        {
          id: "prod-dsa",
          name: "Data Structures & Algorithms (DSA)",
          weight: 45,
          targetView: "dsa",
          targetFilter: "product",
          summary: "The #1 gatekeeper. You must write bug-free, optimal code under time pressure and explain Big-O complexity clearly.",
          specialties: [
            { title: "Trees, BST & Tries", priority: "Must Master", weightNote: "25% of DSA rounds", detail: "DFS/BFS traversals, LCA, Diameter, Top/Bottom views, Prefix Tries." },
            { title: "Graphs (BFS, DFS, Shortest Path, DSU)", priority: "Must Master", weightNote: "22% of DSA rounds", detail: "Topological sort, Dijkstra, Union-Find, Cycle detection, Grid islands." },
            { title: "Dynamic Programming (1D, 2D, Knapsack, LIS)", priority: "Must Master", weightNote: "20% of DSA rounds", detail: "Memoization to tabulation, DP on strings, stocks, and subarrays." },
            { title: "Sliding Window, Two Pointers & Binary Search on Answer", priority: "High ROI", weightNote: "18% of DSA rounds", detail: "Koko Eating Bananas, Allocate Books, Longest Substring without Repeating." },
            { title: "Heaps, Stacks & Monotonic Queues", priority: "High ROI", weightNote: "15% of DSA rounds", detail: "Top-K elements, Merge K sorted lists, Next Greater Element, LRU Cache." }
          ]
        },
        {
          id: "prod-sd",
          name: "System Design (LLD + HLD Basics)",
          weight: 20,
          targetView: "subjects",
          targetSubject: "lld",
          summary: "Shows you can turn messy real-world requirements into clean classes (LLD) and scalable servers (HLD).",
          specialties: [
            { title: "OOPs + SOLID + Design Patterns (LLD)", priority: "Must Master", weightNote: "55% of Design round", detail: "Strategy, Factory, Observer, Singleton applied to Parking Lot, Elevator, Splitwise." },
            { title: "Caching, Load Balancing & Database Scaling (HLD)", priority: "High ROI", weightNote: "30% of Design round", detail: "Redis cache-aside, Consistent Hashing, Sharding vs Replication, CAP Theorem." },
            { title: "Classic HLD Blueprints", priority: "High ROI", weightNote: "15% of Design round", detail: "URL Shortener, Notification Service, Rate Limiter, Chat System architecture." }
          ]
        },
        {
          id: "prod-cs",
          name: "CS Fundamentals (OS, DBMS, CN, OOPs)",
          weight: 20,
          targetView: "subjects",
          targetSubject: "os",
          summary: "Product interviewers test 'why' things work under the hood—not textbook definitions, but real scenarios.",
          specialties: [
            { title: "Operating Systems (Processes, Threads, Deadlocks, Virtual Memory)", priority: "Must Master", weightNote: "35% of CS Core", detail: "Mutex vs Semaphore, Paging & TLB, Thrashing, CPU scheduling." },
            { title: "DBMS & SQL (Indexing, ACID, Isolation Levels, B+ Trees)", priority: "Must Master", weightNote: "35% of CS Core", detail: "Why B+ Trees beat Hash indexes for range queries, Dirty/Phantom reads, Joins." },
            { title: "Computer Networks (TCP/UDP, HTTPS/TLS, DNS)", priority: "High ROI", weightNote: "15% of CS Core", detail: "What happens when you type google.com, 3-way handshake, Congestion control." },
            { title: "OOPs Internals (Polymorphism, Memory, Composition)", priority: "High ROI", weightNote: "15% of CS Core", detail: "Runtime vtable dispatch, Interface vs Abstract class, Deep vs Shallow copy." }
          ]
        },
        {
          id: "prod-proj",
          name: "Projects, Internships & Open Source",
          weight: 15,
          targetView: "opensource",
          summary: "Differentiates two candidates with identical DSA scores. Shows real engineering ownership.",
          specialties: [
            { title: "1–2 Deployed Full-Stack / Systems Projects", priority: "Must Master", weightNote: "50% of Resume", detail: "Know every architectural choice, bottleneck, and metric on your resume." },
            { title: "Open Source PRs / Hackathons / Internships", priority: "High ROI", weightNote: "30% of Resume", detail: "Merged PRs or real users prove you can read large codebases." },
            { title: "Behavioral & Leadership Stories (STAR Method)", priority: "High ROI", weightNote: "20% of Resume", detail: "Prepare conflict resolution, failure recovery, and tight-deadline examples." }
          ]
        }
      ]
    },
    {
      id: "startup",
      name: "High-Growth Startups & Unicorns",
      shortName: "Startups",
      badge: "Build + Ship + Practical Coding",
      badgeClass: "badge-info",
      examples: ["Razorpay", "CRED", "Zerodha", "Swiggy", "Zomato", "Zepto", "Postman", "Groww", "Early-stage YC Startups"],
      packageRange: "10 – 35 LPA + ESOPs",
      class12Analogy: "Startups are like a nimble speedboat crew. Every engineer wears multiple hats—they love students who can build a working product quickly, debug live APIs, and write clean, maintainable code.",
      hiringRounds: [
        { round: "Round 1: Practical Assignment or Coding Test", detail: "Either build a mini API/UI app in 48 hours OR solve 2 practical Medium DSA problems." },
        { round: "Round 2: Machine Coding / Live Pairing (LLD)", detail: "Write working, clean modular code (e.g., Splitwise, In-memory Cache, Snake & Ladder) in 60–90 mins." },
        { round: "Round 3: Project & Architecture Deep-Dive", detail: "Grilling on your GitHub projects, database schema choices, auth, caching, and deployment." },
        { round: "Round 4: Founder / CTO Culture Round", detail: "Ownership mindset, speed vs quality trade-offs, curiosity about the startup's product." }
      ],
      subjects: [
        {
          id: "start-dev",
          name: "Development, Projects & Open Source Proof",
          weight: 35,
          targetView: "opensource",
          summary: "Your GitHub and live deployed demos speak louder than GPA. Startups want builders who ship.",
          specialties: [
            { title: "Full-Stack Web / Mobile / Backend Mastery", priority: "Must Master", weightNote: "45% of Dev check", detail: "REST/GraphQL APIs, Auth (JWT/OAuth), State management, Deployment (Docker/Vercel/AWS)." },
            { title: "Git, Clean Code & Open Source PRs", priority: "Must Master", weightNote: "30% of Dev check", detail: "Readable PRs, writing tests, debugging real-world issues in existing repositories." },
            { title: "Database & Query Optimization in Practice", priority: "High ROI", weightNote: "25% of Dev check", detail: "Designing real schemas, fixing N+1 queries, adding Redis caching." }
          ]
        },
        {
          id: "start-dsa",
          name: "Practical DSA & Problem Solving",
          weight: 30,
          targetView: "dsa",
          targetFilter: "startup",
          summary: "Focuses heavily on Arrays, Hashing, Trees, Graphs, Intervals, and String parsing rather than esoteric math.",
          specialties: [
            { title: "Hashing, Intervals & Custom Sorting", priority: "Must Master", weightNote: "30% of Startup DSA", detail: "Merge Intervals, Group Anagrams, Subarray Sum Equals K, Rate Limiter logs." },
            { title: "Data Structure Design (LRU, LFU, Trie, Hit Counter)", priority: "Must Master", weightNote: "25% of Startup DSA", detail: "Combining HashMap + Doubly Linked List cleanly in one working class." },
            { title: "Trees, BFS/DFS & Shortest Paths", priority: "High ROI", weightNote: "25% of Startup DSA", detail: "Org chart hierarchies, dependency resolution (Topological Sort), File systems." },
            { title: "Heaps, Queues & Concurrency-Friendly Patterns", priority: "High ROI", weightNote: "20% of Startup DSA", detail: "Task schedulers, Meeting Rooms II, Sliding Window maximum." }
          ]
        },
        {
          id: "start-lld",
          name: "Machine Coding (LLD) & Practical HLD",
          weight: 20,
          targetView: "subjects",
          targetSubject: "lld",
          summary: "Startups famously run 90-minute Machine Coding rounds where your code must compile, run, and be extensible.",
          specialties: [
            { title: "Clean OOPs & Modular Services (Controller/Service/Repo)", priority: "Must Master", weightNote: "50% of Machine Coding", detail: "Separate models from business logic, handle exceptions gracefully." },
            { title: "Strategy, Factory & Observer Patterns", priority: "Must Master", weightNote: "30% of Machine Coding", detail: "Extensible pricing rules, notification channels, payment gateways." },
            { title: "APIs, Webhooks, Rate Limiting & Queues (HLD)", priority: "High ROI", weightNote: "20% of Machine Coding", detail: "How Razorpay/Swiggy handles retries, idempotency keys, and burst traffic." }
          ]
        },
        {
          id: "start-cs",
          name: "Applied CS Fundamentals (DBMS, CN, OS)",
          weight: 15,
          targetView: "subjects",
          targetSubject: "dbms",
          summary: "Tested through practical scenarios: 'Why is this API slow?' or 'How do we stop double-charging a user?'",
          specialties: [
            { title: "DBMS Transactions, Locks & Indexing", priority: "Must Master", weightNote: "45% of Applied CS", detail: "Preventing race conditions during payments/seat booking using Isolation & Locks." },
            { title: "Computer Networks (HTTP Status Codes, REST, TLS, CORS)", priority: "Must Master", weightNote: "35% of Applied CS", detail: "Debugging CORS, cookies vs JWT, webhooks, WebSockets vs SSE." },
            { title: "OS Concurrency & Async I/O", priority: "High ROI", weightNote: "20% of Applied CS", detail: "Event loops vs multithreading, deadlocks, memory leaks." }
          ]
        }
      ]
    },
    {
      id: "service",
      name: "Service-Based & Mass Recruiters",
      shortName: "Service-Based",
      badge: "Aptitude + Core Basics + SQL/OOPs",
      badgeClass: "badge-success",
      examples: ["TCS (Ninja / Digital / Prime)", "Infosys (SE / DSE / SP)", "Wipro", "Cognizant", "Accenture", "Capgemini", "Tech Mahindra"],
      packageRange: "3.5 – 12 LPA (Higher for Prime/SP/Digital)",
      class12Analogy: "Service companies are like giant international airlines—they hire thousands of dependable pilots and engineers every year who have solid fundamentals, clean communication, and accuracy under pressure.",
      hiringRounds: [
        { round: "Round 1: Aptitude, Logical Reasoning & Verbal", detail: "Speed + accuracy test on Percentages, Time & Work, Probability, Syllogisms, Reading." },
        { round: "Round 2: Foundation Coding Test", detail: "1–2 Easy to Medium coding problems (Strings, Arrays, Loops, Number theory, Sorting)." },
        { round: "Round 3: Technical Interview", detail: "OOPs concepts, SQL queries (Joins, 2nd Highest Salary), OS/CN basics, and resume walkthrough." },
        { round: "Round 4: HR / Managerial Interview", detail: "Confidence, willingness to relocate/learn, teamwork stories, basic puzzles." }
      ],
      subjects: [
        {
          id: "serv-apt",
          name: "Quantitative Aptitude, Reasoning & Verbal",
          weight: 30,
          targetView: "roadmap",
          summary: "The biggest elimination stage for mass hiring; clearing cutoffs here unlocks the coding & interview rounds.",
          specialties: [
            { title: "Quantitative Arithmetic", priority: "Must Master", weightNote: "45% of Aptitude", detail: "Percentages, Profit & Loss, Time-Speed-Distance, Time & Work, Permutations & Probability." },
            { title: "Logical & Data Interpretation", priority: "Must Master", weightNote: "30% of Aptitude", detail: "Seating arrangements, Blood relations, Number series, Pie/Bar chart analysis." },
            { title: "Verbal Ability & Pseudocode MCQs", priority: "High ROI", weightNote: "25% of Aptitude", detail: "Output prediction in C/Java/Python, Grammar correction, Reading comprehension." }
          ]
        },
        {
          id: "serv-dsa",
          name: "Foundation Coding & Easy-Medium DSA",
          weight: 30,
          targetView: "dsa",
          targetFilter: "service",
          summary: "Clean logic on Arrays, Strings, HashMaps, Recursion, and basic Sorting clears almost all Ninja/SE/Digital tests.",
          specialties: [
            { title: "Arrays, Frequency Maps & Basic Two Pointers", priority: "Must Master", weightNote: "40% of Coding", detail: "Second largest element, Rotate array, Two Sum, Remove duplicates, Kadane's." },
            { title: "String Manipulation & Pattern Logic", priority: "Must Master", weightNote: "35% of Coding", detail: "Palindrome, Anagram, Reverse words, Character frequency, String compression." },
            { title: "Number Theory, Searching & Sorting", priority: "High ROI", weightNote: "25% of Coding", detail: "Primes/Sieve, GCD/LCM, Binary Search, Merge/Quick Sort intuition." }
          ]
        },
        {
          id: "serv-cs",
          name: "Core CS Basics (OOPs, DBMS/SQL, OS, CN)",
          weight: 25,
          targetView: "subjects",
          targetSubject: "oops",
          summary: "Interviewers ask crisp, direct questions on 4 pillars of OOPs, SQL queries, and basic OS/CN terms.",
          specialties: [
            { title: "OOPs in Java / C++ / Python", priority: "Must Master", weightNote: "40% of Tech Interview", detail: "Class vs Object, Overloading vs Overriding, Inheritance, Abstract class vs Interface." },
            { title: "SQL Queries & Normalization", priority: "Must Master", weightNote: "35% of Tech Interview", detail: "INNER vs LEFT JOIN, GROUP BY + HAVING, 2nd Highest Salary, 1NF/2NF/3NF, ACID." },
            { title: "OS & CN Essentials", priority: "High ROI", weightNote: "25% of Tech Interview", detail: "Process vs Thread, Deadlock, OSI 7 layers, TCP vs UDP, HTTP vs HTTPS." }
          ]
        },
        {
          id: "serv-hr",
          name: "Resume Projects, SDLC & Communication",
          weight: 15,
          targetView: "roadmap",
          summary: "Be able to explain your college mini-project clearly in 2 minutes and answer HR questions with clarity.",
          specialties: [
            { title: "2-Minute Project Pitch", priority: "Must Master", weightNote: "50% of HR/TR", detail: "Problem solved, tech stack used, your exact contribution, and one challenge you fixed." },
            { title: "SDLC & Agile Basics", priority: "High ROI", weightNote: "25% of HR/TR", detail: "Waterfall vs Agile, Git basics, Unit testing vs Integration testing." },
            { title: "HR Confidence & Situational Answers", priority: "High ROI", weightNote: "25% of HR/TR", detail: "Tell me about yourself, Strengths/Weaknesses, Why this company?" }
          ]
        }
      ]
    }
  ]
};
