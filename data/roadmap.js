window.CAMPUS_ATLAS = window.CAMPUS_ATLAS || {};

window.CAMPUS_ATLAS.ROADMAP = {
  years: [
    {
      id: "year1",
      label: "1st Year",
      semesters: "Semesters 1 & 2",
      tagline: "Zero-to-One Curiosity, Logic Building & Exploring Tracks",
      goal: "Go from Class 12 math/curiosity to writing clean code in one language, learning Git, and tasting 2–3 tech domains before locking in.",
      cgpaTip: "Keep CGPA 8.0+ from Sem 1! It's way easier to build a cushion now than rescue it in 3rd year.",
      mistakesToAvoid: [
        "Jumping straight into 5 frameworks without understanding loops, functions, and arrays.",
        "Thinking 'I have 3 years left' and doing zero coding until 3rd year.",
        "Blindly copying tutorials without building small projects on your own."
      ],
      checklist: [
        { id: "y1-lang", text: "Master 1 core language (C++, Java, or Python) — variables, loops, functions, recursion" },
        { id: "y1-git", text: "Create a GitHub account & push your first 3 mini-projects via Git" },
        { id: "y1-web", text: "Build a static responsive webpage (HTML + CSS + basic JS) to understand how the web works" },
        { id: "y1-dsa0", text: "Solve 50–75 basic logic, array, and string problems" }
      ]
    },
    {
      id: "year2",
      label: "2nd Year",
      semesters: "Semesters 3 & 4",
      tagline: "DSA Engine + Core Development + First Open Source PR",
      goal: "Build unstoppable DSA problem-solving muscles, master OOPs + DBMS, build 1 solid full-stack/domain project, and make your first Open Source contribution.",
      cgpaTip: "College starts teaching OS, DBMS, OOPs, and DSA around Sem 3–4—align your placement prep with these exact exams!",
      mistakesToAvoid: [
        "Only doing Web Dev and skipping DSA completely (blocks OA rounds later).",
        "Only grinding DSA without building any real project on GitHub.",
        "Missing Hacktoberfest or GSoC exploration windows in Sem 3–4."
      ],
      checklist: [
        { id: "y2-dsa", text: "Complete core DSA (Arrays, Hashing, Linked Lists, Stacks, Queues, Trees, Recursion)" },
        { id: "y2-oops", text: "Master OOPs + DBMS basics + SQL queries" },
        { id: "y2-proj", text: "Build & deploy 1 full project in your chosen interest track (Web / Mobile / AI / Systems)" },
        { id: "y2-oss", text: "Merge at least 1–2 Open Source PRs (Hacktoberfest / Good First Issues)" }
      ]
    },
    {
      id: "year3",
      label: "3rd Year",
      semesters: "Semesters 5 & 6",
      tagline: "CS Fundamentals Mastery + System Design + Summer Internship Hunt",
      goal: "Crack a Summer Internship! Master Graphs & DP, learn OS/CN/DBMS deeply, practice LLD + HLD basics, and polish a 1-page ATS resume.",
      cgpaTip: "Maintain 7.5–8.5+ CGPA because many on-campus internship drives enforce strict CGPA cutoffs.",
      mistakesToAvoid: [
        "Waiting until 4th year to study Operating Systems, DBMS, and Computer Networks.",
        "Having generic clone projects (Netflix clone) instead of one original, well-explained project.",
        "Not giving timed mock tests or skipping company-specific OA practice."
      ],
      checklist: [
        { id: "y3-advdsa", text: "Master Graphs, Dynamic Programming, Heaps, and Tries (250–350 total problems)" },
        { id: "y3-cs", text: "Complete OS, DBMS, Computer Networks & OOPs interview prep" },
        { id: "y3-sd", text: "Practice 6+ LLD Machine Coding problems & 5+ HLD blueprints" },
        { id: "y3-intern", text: "Apply to on-campus & off-campus internships (and GSoC / LFX / MLH)" }
      ]
    },
    {
      id: "year4",
      label: "4th Year",
      semesters: "Semesters 7 & 8",
      tagline: "Company-Tier Sprints, Mock Interviews & Offer Conversion",
      goal: "Convert OAs into full-time offers across Product, Startup, or Service tracks with sharp revision, mock interviews, and calm confidence.",
      cgpaTip: "Finish backlogs/credits cleanly and focus 80% on revision, mocks, and interview storytelling.",
      mistakesToAvoid: [
        "Learning brand-new flashy frameworks in August instead of revising DSA + CS Core.",
        "Ignoring aptitude & SQL if targeting Service-based or Analyst roles.",
        "Getting discouraged by 1–2 rejections — placement season is a marathon of probabilities."
      ],
      checklist: [
        { id: "y4-revise", text: "Revise Top 100–150 curated DSA patterns (no random new topics before interviews)" },
        { id: "y4-mocks", text: "Complete 5+ peer/AI mock interviews covering DSA + OS/DBMS/CN + LLD" },
        { id: "y4-resume", text: "Be 100% fluent in every line, metric, and architecture decision on your resume" },
        { id: "y4-apt", text: "Practice timed OA + Aptitude + SQL sprints for all eligible campus drives" }
      ]
    }
  ],
  tracks: [
    {
      id: "sde",
      name: "Software Development (SDE)",
      icon: "💻",
      shortDesc: "Classic all-rounder track for Product companies (Google, Amazon, Microsoft) & top Startups.",
      whoFor: "Great if you enjoy problem solving, algorithms, building backend/full-stack systems, and keeping all placement doors open.",
      semesterEvolution: [
        { sem: "Sem 1", title: "Programming Foundations", focus: "Learn C++ or Java from scratch. Loops, arrays, functions, basic math, and Git/GitHub setup." },
        { sem: "Sem 2", title: "OOPs & Basic Data Structures", focus: "Classes & Objects, Strings, Recursion, Time Complexity (Big-O), plus a small CLI or web project." },
        { sem: "Sem 3", title: "Core DSA + First Dev Stack", focus: "Linked Lists, Stacks, Queues, Trees, Hashing + build 1 backend or full-stack project with a database." },
        { sem: "Sem 4", title: "Graphs, DBMS & Open Source", focus: "BFS/DFS, Shortest Paths, SQL + Normalization, make first Open Source PRs." },
        { sem: "Sem 5", title: "DP, OS, CN & Internship Prep", focus: "Dynamic Programming, OS (Threads/Deadlocks/Memory), CN (TCP/HTTP), and timed OAs." },
        { sem: "Sem 6", title: "LLD, HLD & Summer Internship", focus: "SOLID principles, Design Patterns (Parking Lot, Splitwise), HLD (Caching, Sharding), Internship execution." },
        { sem: "Sem 7", title: "Placement Blitz & Mock Rounds", focus: "Company-wise DSA revision, CS Core rapid-fire Q&A, HLD/LLD mocks, and campus drives." },
        { sem: "Sem 8", title: "PPO / Off-Campus / Production Polish", focus: "Upgrade offers, learn Docker/CI-CD/Testing, prepare for day-1 engineering onboarding." }
      ]
    },
    {
      id: "web",
      name: "Full-Stack Web Development",
      icon: "🌐",
      shortDesc: "Build interactive websites, APIs, and SaaS products — huge favorite of Startups & Product teams.",
      whoFor: "Great if you love seeing visual results immediately in a browser and want to build startups, freelancing apps, or SaaS tools.",
      semesterEvolution: [
        { sem: "Sem 1", title: "Web Trio + Programming Logic", focus: "HTML5, CSS3 (Flexbox/Grid), JavaScript basics + basic DSA logic in JS/C++/Python." },
        { sem: "Sem 2", title: "Interactive JS + Git Workflow", focus: "DOM manipulation, Fetch API, Async/Await, build 3 interactive mini-apps (Weather, Quiz, Tracker)." },
        { sem: "Sem 3", title: "Modern Frontend + Core DSA", focus: "React/Next.js + Tailwind, component state, AND keep doing Arrays/Strings/Trees DSA daily." },
        { sem: "Sem 4", title: "Backend, Auth & Databases", focus: "Node.js/Express or Django/Spring, PostgreSQL/MongoDB, JWT Auth, REST APIs + 1st Open Source PR." },
        { sem: "Sem 5", title: "Real-Time Web + CS Core", focus: "WebSockets, Redis caching, Docker basics + OS, DBMS indexing, Computer Networks (HTTP/CORS/TLS)." },
        { sem: "Sem 6", title: "Full-Stack Capstone & Internships", focus: "Ship 1 production-grade app (e.g., SaaS/Collab tool) with CI/CD, tests, and land a dev internship." },
        { sem: "Sem 7", title: "Machine Coding + Placement Rounds", focus: "Startup Machine Coding rounds + Frontend/Backend system design + DSA revision." },
        { sem: "Sem 8", title: "Performance, Security & Scale", focus: "Web vitals, SSR/Edge caching, accessibility, and full-time transition." }
      ]
    },
    {
      id: "backend",
      name: "Backend & Distributed Systems",
      icon: "⚙️",
      shortDesc: "Power the engines behind millions of users — APIs, Databases, Caching, Cloud & System Design.",
      whoFor: "Great if you're curious how WhatsApp delivers billions of messages or how Razorpay processes payments safely.",
      semesterEvolution: [
        { sem: "Sem 1", title: "Systems Language & Linux Basics", focus: "Start with Java, Go, C++, or Python + learn basic Linux terminal commands." },
        { sem: "Sem 2", title: "OOPs, Memory & Basic Networking", focus: "Understand how memory works, HTTP basics, and build a simple JSON API or CLI tool." },
        { sem: "Sem 3", title: "Databases & Core DSA", focus: "Deep SQL (Joins, Subqueries), ER modeling, plus Trees, Hashing & Priority Queues." },
        { sem: "Sem 4", title: "Production APIs & Caching", focus: "Build REST APIs with Spring Boot/Go/FastAPI/Node, add Redis cache + rate limiting." },
        { sem: "Sem 5", title: "OS, DBMS Internals & Concurrency", focus: "Threads, Locks, ACID isolation levels, B+ Trees, TCP/IP internals, Message Queues (Kafka)." },
        { sem: "Sem 6", title: "LLD + HLD + Cloud Deployment", focus: "Design Splitwise/Rate Limiter (LLD) and URL Shortener/Chat (HLD); deploy with Docker on Cloud." },
        { sem: "Sem 7", title: "High-Scale Interview Prep", focus: "Graphs/DP + Sharding, Consistent Hashing, Microservices patterns for Product & Fintech interviews." },
        { sem: "Sem 8", title: "Observability & Reliability", focus: "Logging, Metrics, Load testing, Kubernetes basics for strong backend Day-1 readiness." }
      ]
    },
    {
      id: "aiml",
      name: "AI, Machine Learning & Data Science",
      icon: "🤖",
      shortDesc: "Combine Python, Math, ML models, and LLM apps with core SDE skills for Data/ML Engineer roles.",
      whoFor: "Great if you enjoy probability, statistics, patterns in data, and building smart AI-powered products.",
      semesterEvolution: [
        { sem: "Sem 1", title: "Python & Linear Algebra/Probability", focus: "Python fundamentals, NumPy intuition, matrices, probability basics + Git." },
        { sem: "Sem 2", title: "Data Wrangling & Exploratory Analysis", focus: "Pandas, Matplotlib, clean real Kaggle datasets + basic DSA in Python/C++." },
        { sem: "Sem 3", title: "Classical ML + SQL Mastery", focus: "Regression, Classification, Decision Trees, Scikit-learn + strong SQL & Core DSA." },
        { sem: "Sem 4", title: "Deep Learning & Applied Projects", focus: "PyTorch/TensorFlow, CNNs/Transformers intuition, build & deploy 1 end-to-end ML app." },
        { sem: "Sem 5", title: "LLMs, RAG & CS Core", focus: "Embeddings, Vector DBs, Evaluation + don't skip OS/DBMS/DSA (companies still test DSA!)." },
        { sem: "Sem 6", title: "MLOps & Research/Industry Internship", focus: "Model serving via FastAPI, Docker, experiment tracking + ML/Data internship." },
        { sem: "Sem 7", title: "ML System Design + DSA + SQL", focus: "Recommendation/Search system design, SQL window functions, Medium DSA for Data/ML roles." },
        { sem: "Sem 8", title: "Paper Implementation & Production AI", focus: "Latency/cost optimization of AI systems, portfolio polish." }
      ]
    },
    {
      id: "oss",
      name: "Open Source, DevOps & Cloud",
      icon: "🌍",
      shortDesc: "Stand out globally via GSoC, LFX, CNCF, Linux, Docker/Kubernetes & real-world collaborative engineering.",
      whoFor: "Great if you want global mentorship, remote-friendly opportunities, and real engineering credibility before graduating.",
      semesterEvolution: [
        { sem: "Sem 1", title: "Git, GitHub & Markdown", focus: "Learn branches, commits, pull requests, Linux CLI, and fix your first typo/docs issue." },
        { sem: "Sem 2", title: "Reading Other People's Code", focus: "Pick 1 beginner-friendly repo in JS/Python/Go, run it locally, solve 2 'good first issues'." },
        { sem: "Sem 3", title: "Testing, CI/CD & Hacktoberfest", focus: "Write unit tests, understand GitHub Actions, participate in Hacktoberfest/GSSoC." },
        { sem: "Sem 4", title: "GSoC / LFX Target Org Hunt", focus: "Pick 1–2 GSoC/LFX organizations early (Jan–Feb), fix real bugs, talk to maintainers." },
        { sem: "Sem 5", title: "Containers, Cloud & CS Core", focus: "Docker, Kubernetes basics, AWS/GCP free tier + OS, Computer Networks & DSA." },
        { sem: "Sem 6", title: "Mentorship Fellowship / DevOps Intern", focus: "Execute GSoC / MLH / LFX or cloud engineering internship; ship measurable PRs." },
        { sem: "Sem 7", title: "Resume Storytelling & SDE/SRE Drives", focus: "Pair your Open Source impact with DSA + System Design for top Product & Startup offers." },
        { sem: "Sem 8", title: "Maintainership & Architecture", focus: "Review others' PRs, speak at meetups, transition into SRE/Platform/SDE roles." }
      ]
    }
  ]
};
