window.CAMPUS_ATLAS = window.CAMPUS_ATLAS || {};

window.CAMPUS_ATLAS.RESOURCES = {
  quantTopics: [
    {
      name: "Percentages, Profit & Loss, Ratios",
      weight: "Very High (Service + BA/DA)",
      tip: "Memorize fraction equivalents (1/6 = 16.67%, 1/8 = 12.5%) to solve in 20 seconds."
    },
    {
      name: "Time, Speed & Distance + Time & Work",
      weight: "Very High (TCS / Infosys / Accenture)",
      tip: "Use LCM method for Time & Work instead of fractions — cuts mistakes in half."
    },
    {
      name: "Permutations, Combinations & Probability",
      weight: "High (Product OAs + Quant + AI/DA)",
      tip: "Focus on conditional probability & Bayes theorem — heavily tested in Data/AI roles too!"
    },
    {
      name: "Data Interpretation (Bar/Pie/Tables) & Puzzles",
      weight: "High (BA / DA / Consulting / Service)",
      tip: "Practice approximation (round to 2 digits) before multiplying big percentages."
    }
  ],

  links: [
    // DSA & Competitive Programming
    {
      id: "leetcode",
      name: "LeetCode",
      category: "DSA Practice",
      url: "https://leetcode.com/problemset/",
      badge: "Product & Startup Must",
      desc: "The #1 coding platform for Product & Startup interviews. Focus on Blind 75 / Top Interview 150 & SQL 50."
    },
    {
      id: "neetcode",
      name: "NeetCode 150 Roadmap",
      category: "DSA Practice",
      url: "https://neetcode.io/roadmap",
      badge: "Pattern-Based",
      desc: "Visual pattern tree (Arrays → Two Pointers → Trees → Graphs → DP) with clean video explanations."
    },
    {
      id: "striver",
      name: "Striver's A2Z DSA Sheet (TakeUForward)",
      category: "DSA Practice",
      url: "https://takeuforward.org/strivers-a2z-dsa-course/strivers-a2z-dsa-course-sheet-2/",
      badge: "1st–4th Year Favorite",
      desc: "Step-by-step zero-to-hero DSA curriculum from basic loops to hard Graphs & Dynamic Programming."
    },
    {
      id: "gfg-dsa",
      name: "GeeksforGeeks Practice",
      category: "DSA Practice",
      url: "https://www.geeksforgeeks.org/explore",
      badge: "Company-Tagged",
      desc: "Huge collection of company-specific DSA questions (TCS, Amazon, Flipkart, Infosys) and CS Core articles."
    },
    {
      id: "hackerrank",
      name: "HackerRank (DSA, SQL & Problem Solving)",
      category: "DSA Practice",
      url: "https://www.hackerrank.com/dashboard",
      badge: "Campus OA Format",
      desc: "Many campus OAs use HackerRank's exact IDE—practice input/output handling and SQL badges here."
    },
    {
      id: "codeforces",
      name: "Codeforces",
      category: "DSA Practice",
      url: "https://codeforces.com/problemset",
      badge: "Speed & OA Contests",
      desc: "Best for building fast logic under timer pressure (Div 3 / Div 4 contests for beginners)."
    },

    // Quant, Aptitude & Interview Prep
    {
      id: "indiabix",
      name: "IndiaBIX Aptitude & Reasoning",
      category: "Quant & Aptitude",
      url: "https://www.indiabix.com/aptitude/questions-and-answers/",
      badge: "Service & BA Essential",
      desc: "Classic free practice bank for Quantitative Aptitude, Logical Reasoning, Verbal, and Data Interpretation."
    },
    {
      id: "gfg-aptitude",
      name: "GeeksforGeeks Aptitude & Puzzles",
      category: "Quant & Aptitude",
      url: "https://www.geeksforgeeks.org/aptitude-questions-and-answers/",
      badge: "Placement OAs + Puzzles",
      desc: "Topic-wise quant formulas, placement puzzles, and company-specific OA mock sets."
    },
    {
      id: "pramp",
      name: "Pramp (Free Peer Mock Interviews)",
      category: "Interview Rounds",
      url: "https://www.pramp.com/",
      badge: "Live Mock Rounds",
      desc: "Practice live 1-on-1 DSA, System Design, Behavioral, and Data interviews with real peers."
    },
    {
      id: "interviewbit",
      name: "InterviewBit",
      category: "Interview Rounds",
      url: "https://www.interviewbit.com/practice/",
      badge: "Timed Interview Prep",
      desc: "Curated company tracks, CS Core MCQs (OS/DBMS/CN), and timed coding interview simulations."
    },

    // SQL, Data Analytics & Data Engineering
    {
      id: "sqlbolt",
      name: "SQLBolt Interactive Lessons",
      category: "SQL & Data",
      url: "https://sqlbolt.com/",
      badge: "Class-12 Beginner Friendly",
      desc: "Learn SQL SELECT, JOINs, and Aggregations right in your browser in 1 evening with instant checks."
    },
    {
      id: "datalemur",
      name: "DataLemur (Real DA / DE / BA SQL)",
      category: "SQL & Data",
      url: "https://datalemur.com/questions",
      badge: "FAANG & Startup SQL",
      desc: "Real SQL & Python interview questions from Amazon, Google, Uber, and FinTech data teams."
    },
    {
      id: "stratascratch",
      name: "StrataScratch",
      category: "SQL & Data",
      url: "https://www.stratascratch.com/",
      badge: "DA / DE / DS Interviews",
      desc: "Practice real-world SQL, PySpark, and Pandas coding interview challenges with real datasets."
    },
    {
      id: "roadmap-de",
      name: "Roadmap.sh — Data Engineer",
      category: "SQL & Data",
      url: "https://roadmap.sh/data-engineer",
      badge: "Visual Skill Map",
      desc: "Interactive step-by-step checklist for SQL, Spark, Kafka, Airflow, and Cloud Data Warehouses."
    },

    // System Design (LLD & HLD)
    {
      id: "refactoring-guru",
      name: "Refactoring.Guru — Design Patterns",
      category: "System Design",
      url: "https://refactoring.guru/design-patterns",
      badge: "Best for LLD",
      desc: "Crystal-clear illustrated guides to Singleton, Factory, Strategy, Observer, and Decorator in Java/Python/C++."
    },
    {
      id: "system-design-primer",
      name: "System Design Primer (GitHub)",
      category: "System Design",
      url: "https://github.com/donnemartin/system-design-primer",
      badge: "HLD Classic",
      desc: "The gold-standard open-source guide to Caching, Sharding, Load Balancers, and classic HLD problems."
    },
    {
      id: "bytebytego",
      name: "ByteByteGo",
      category: "System Design",
      url: "https://bytebytego.com/",
      badge: "Visual Architecture",
      desc: "High-clarity diagrams explaining how YouTube, WhatsApp, Payment Gateways, and Rate Limiters scale."
    },

    // DevOps & Cloud
    {
      id: "roadmap-devops",
      name: "Roadmap.sh — DevOps & SRE",
      category: "DevOps & Cloud",
      url: "https://roadmap.sh/devops",
      badge: "Visual Skill Map",
      desc: "Complete guided path covering Linux, Networking, Docker, Kubernetes, Terraform, and CI/CD."
    },
    {
      id: "killercoda",
      name: "Killercoda Interactive Labs",
      category: "DevOps & Cloud",
      url: "https://killercoda.com/",
      badge: "Free Browser Labs",
      desc: "Practice real Linux, Docker, and Kubernetes troubleshooting directly in your browser—no cloud bill needed."
    },
    {
      id: "learngit",
      name: "Learn Git Branching",
      category: "DevOps & Cloud",
      url: "https://learngitbranching.js.org/",
      badge: "Visual Git Game",
      desc: "Interactive visual game to master branches, merges, rebasing, and Git workflows for Open Source."
    },

    // AI & GenAI Engineering
    {
      id: "kaggle",
      name: "Kaggle Learn & Competitions",
      category: "AI & GenAI",
      url: "https://www.kaggle.com/learn",
      badge: "Free Micro-Courses",
      desc: "Hands-on Pandas, SQL, Machine Learning, and Deep Learning exercises with free GPU notebooks."
    },
    {
      id: "fastai",
      name: "Fast.ai Practical Deep Learning",
      category: "AI & GenAI",
      url: "https://course.fast.ai/",
      badge: "Top-Down PyTorch",
      desc: "Build real vision, tabular, and NLP models from day 1 using PyTorch before diving into dense theory."
    },
    {
      id: "deeplearning",
      name: "DeepLearning.AI Short Courses",
      category: "AI & GenAI",
      url: "https://www.deeplearning.ai/short-courses/",
      badge: "GenAI & Agents",
      desc: "Short hands-on courses on Prompt Engineering, RAG, Vector DBs, LLM Evals, and Agentic Workflows."
    },
    {
      id: "huggingface-learn",
      name: "Hugging Face Learn (NLP, Agents, LLMs)",
      category: "AI & GenAI",
      url: "https://huggingface.co/learn",
      badge: "Open-Source AI",
      desc: "Free interactive courses on Transformers, Fine-tuning (LoRA), Diffusion, and Building AI Agents."
    },
    {
      id: "openai-cookbook",
      name: "OpenAI Cookbook (RAG, Evals & Patterns)",
      category: "AI & GenAI",
      url: "https://cookbook.openai.com/",
      badge: "Production Recipes",
      desc: "Practical code recipes for embeddings, structured outputs, evaluation harnesses, and agent patterns."
    }
  ]
};
