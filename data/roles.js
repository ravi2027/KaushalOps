window.CAMPUS_ATLAS = window.CAMPUS_ATLAS || {};

window.CAMPUS_ATLAS.ROLES = [
  {
    id: "swe",
    name: "Software Engineer (SWE / SDE)",
    icon: "💻",
    category: "Core Engineering",
    collegeFriendly: "Very High (Top campus volume)",
    avgCompIndia: "Fresher: 6–45+ LPA · 0–3 YOE: 12–60+ LPA · 5–10 YOE: 35–1.2Cr+ LPA",
    analogy: "Software Engineers are the builders and architects of digital products—from the checkout button on Amazon to the backend servers delivering your Swiggy order.",
    skills: [
      { group: "Programming & Problem Solving (40%)", items: ["1 primary language (C++, Java, Python, or Go)", "Data Structures & Algorithms (Arrays, Trees, Graphs, DP)", "Time & Space complexity analysis"] },
      { group: "CS Core & Design (30%)", items: ["OOPs, SOLID principles, Design Patterns (LLD)", "OS (Processes, Threads, Deadlocks), DBMS (SQL, ACID, Indexing), CN (HTTP/TCP)"] },
      { group: "Development & Tooling (30%)", items: ["Git & GitHub workflows, Unit Testing", "REST/GraphQL APIs + SQL/NoSQL database", "Docker basics, Cloud deployment (AWS/Vercel/GCP)"] }
    ],
    rounds: [
      { round: "Round 1: Online Assessment (OA)", detail: "2–3 DSA problems (60–90 mins) + sometimes CS/Aptitude MCQs." },
      { round: "Round 2: DSA / Coding Interview", detail: "Live problem solving, dry-running edge cases, optimizing brute force to optimal." },
      { round: "Round 3: CS Core + Project / LLD", detail: "OS/DBMS/CN internals, Resume deep-dive, Machine Coding / Class design." },
      { round: "Round 4: Hiring Manager / Bar Raiser", detail: "Ownership stories, trade-offs, HLD basics (for strong freshers/experienced)." }
    ],
    experienceLevels: {
      fresher: {
        title: "Freshers / Campus Graduates (0 YOE)",
        focus: "Strong DSA fundamentals + 2 clean deployed projects + CS Core (OS/DBMS/CN/OOPs).",
        expectations: [
          "Write bug-free optimal code in interviews and explain Big-O clearly.",
          "Explain every architectural choice in your college/internship projects.",
          "Understand basic REST APIs, SQL joins, and Git collaboration."
        ],
        projects: ["Full-Stack Issue Tracker / Collaborative SaaS with Auth + Redis", "URL Shortener or Rate Limiter with metrics dashboard"]
      },
      mid: {
        title: "Early-Career Engineer (0–3 YOE)",
        focus: "Production ownership, LLD mastery, debugging live outages, and HLD foundations.",
        expectations: [
          "Own entire microservices/features end-to-end from design doc to monitoring.",
          "Write testable, maintainable code with clean LLD patterns & PR reviews.",
          "Optimize slow SQL queries, add caching, and handle concurrency/retries safely."
        ],
        projects: ["Distributed Job Queue / Idempotent Payment Ledger", "High-throughput API service with load testing benchmarks"]
      },
      senior: {
        title: "Senior / Staff Engineer (5–10 YOE)",
        focus: "High-Scale System Architecture (HLD), cross-team technical strategy, reliability & mentorship.",
        expectations: [
          "Architect multi-region distributed systems handling 100k+ RPS with clear SLAs.",
          "Lead migrations, resolve ambiguous business-vs-tech trade-offs, mentor junior SDEs.",
          "Drive cost optimization, observability, security, and zero-downtime deployments."
        ],
        projects: ["Multi-tenant architecture RFCs, Event-driven platform redesigns, Zero-downtime DB sharding"]
      }
    },
    practiceLinks: ["leetcode", "neetcode", "striver", "gfg-dsa", "refactoring-guru"]
  },

  {
    id: "devops",
    name: "DevOps / Cloud / SRE Engineer",
    icon: "⚙️",
    category: "Infrastructure & Reliability",
    collegeFriendly: "Medium-High (Growing campus & startup hiring)",
    avgCompIndia: "Fresher: 5–18 LPA · 0–3 YOE: 10–32 LPA · 5–10 YOE: 30–85+ LPA",
    analogy: "If Software Engineers are chefs cooking dishes (features), DevOps/SRE engineers build the automated conveyor belts, smart ovens, smoke alarms, and backup generators so 10,000 customers get hot food 24/7 with zero kitchen fires.",
    skills: [
      { group: "Linux, Networking & Scripting (35%)", items: ["Linux CLI, permissions, systemd, process troubleshooting", "DNS, HTTP/TLS, Firewalls, Load Balancers, VPNs", "Bash + Python or Go automation scripting"] },
      { group: "Containers, CI/CD & Cloud (40%)", items: ["Git, GitHub Actions / Jenkins / GitLab CI", "Docker (multi-stage builds) & Kubernetes (Pods, Services, Ingress)", "AWS / GCP / Azure core services (EC2/VMs, S3, IAM, VPC, RDS)"] },
      { group: "IaC & Observability (25%)", items: ["Terraform / Ansible (Infrastructure as Code)", "Prometheus, Grafana, ELK Stack / OpenTelemetry", "Incident response, SLIs/SLOs/SLAs, Chaos testing basics"] }
    ],
    rounds: [
      { round: "Round 1: Aptitude / Scripting + Linux MCQs", detail: "Easy-Medium Python/Bash coding + OS, Networking, and Linux command scenarios." },
      { round: "Round 2: Live Troubleshooting & Cloud/Docker", detail: "'Website is returning 502 Bad Gateway — how do you debug from DNS down to container logs?'" },
      { round: "Round 3: Architecture & CI/CD Pipeline Design", detail: "Design zero-downtime deployment (Blue-Green / Canary), auto-scaling, secrets management." },
      { round: "Round 4: Culture / On-Call Mindset", detail: "Blameless postmortems, automation mindset, security best practices." }
    ],
    experienceLevels: {
      fresher: {
        title: "Freshers / Campus Graduates (0 YOE)",
        focus: "Linux fluency, Computer Networks, Git, Dockerizing an app, and building 1 clean CI/CD pipeline.",
        expectations: [
          "Explain how DNS, TCP, TLS, and reverse proxies (Nginx) work end-to-end.",
          "Containerize a multi-tier app (Frontend + Backend + DB) using Docker Compose.",
          "Automate tests + deployment on push using GitHub Actions."
        ],
        projects: ["Auto-deployed Microservice with GitHub Actions + Docker + Nginx + Prometheus dashboard", "Terraform script provisioning VPC + EC2 + S3 on AWS Free Tier"]
      },
      mid: {
        title: "Early-Career DevOps / SRE (0–3 YOE)",
        focus: "Kubernetes in production, Terraform modules, security hardening (IAM), and incident metrics.",
        expectations: [
          "Manage Kubernetes deployments, Helm charts, HPA autoscaling, and rollbacks.",
          "Build reusable Terraform IaC and debug latency spikes using Grafana/traces.",
          "Reduce toil by automating manual release and backup workflows."
        ],
        projects: ["Zero-downtime Canary deployment pipeline on EKS/GKE", "Centralized logging & alerting stack cutting MTTR"]
      },
      senior: {
        title: "Senior / Principal SRE & Platform Lead (5–10 YOE)",
        focus: "Internal Developer Platforms (IDPs), multi-cloud resilience, FinOps, and org-wide reliability.",
        expectations: [
          "Design disaster recovery (RPO/RTO), multi-region active-active failover, and service meshes.",
          "Lead FinOps cloud cost optimization saving 30–50% infra spend.",
          "Establish org-wide SLO error budgets and security compliance (SOC2/DevSecOps)."
        ],
        projects: ["Self-service Internal Developer Platform", "Multi-region Disaster Recovery & Chaos Engineering framework"]
      }
    },
    practiceLinks: ["roadmap-devops", "killercoda", "learngit", "hackerrank", "bytebytego"]
  },

  {
    id: "ba",
    name: "Business Analyst (BA)",
    icon: "📊",
    category: "Analytics & Product Strategy",
    collegeFriendly: "Very High (Consulting, FinTech, E-commerce, Service & Product)",
    avgCompIndia: "Fresher: 5–16 LPA · 0–3 YOE: 9–24 LPA · 5–10 YOE: 22–55+ LPA",
    analogy: "A Business Analyst is the translator between money/customers and tech. When Zomato notices orders dropping on rainy Tuesdays, the BA investigates WHY, computes the revenue impact, and tells Product & Engineering exactly what to fix.",
    skills: [
      { group: "Quantitative & Structured Thinking (35%)", items: ["Guesstimates & Market Sizing (e.g., 'Daily Swiggy orders in Pune')", "Root Cause Analysis (RCA) & Business Case Studies", "A/B Testing intuition, Funnels, Retention & Unit Economics (CAC, LTV)"] },
      { group: "SQL, Excel & BI Dashboards (45%)", items: ["SQL (Joins, Group By, Window Functions, Cohort retention queries)", "Advanced Excel (Pivot tables, XLOOKUP, Power Query, Forecasting)", "Power BI or Tableau storytelling dashboards"] },
      { group: "Communication & Documentation (20%)", items: ["Writing PRDs / BRDs (Business Requirement Docs)", "Stakeholder alignment & crisp executive slide decks"] }
    ],
    rounds: [
      { round: "Round 1: Aptitude + Data Interpretation + SQL Test", detail: "Quant/DI speed test, logical puzzles, and 2–3 SQL query problems." },
      { round: "Round 2: Guesstimate & Root Cause Case", detail: "'Uber cancellations spiked 15% in Delhi yesterday — diagnose why step-by-step.'" },
      { round: "Round 3: SQL + Excel + Resume Walkthrough", detail: "Live SQL query on Orders/Users tables + explaining metrics from your projects." },
      { round: "Round 4: Stakeholder / Behavioral Round", detail: "Handling conflicting demands, prioritization frameworks (RICE, MoSCoW)." }
    ],
    experienceLevels: {
      fresher: {
        title: "Freshers / Campus Graduates (0 YOE)",
        focus: "Quant speed, crisp SQL, Excel mastery, and structured case/guesstimate thinking.",
        expectations: [
          "Solve multi-table SQL queries (retention, top products per category) cleanly.",
          "Break ambiguous problems into MECE trees (Mutually Exclusive, Collectively Exhaustive).",
          "Build 2 business-impact dashboards (e.g., Churn Analysis, E-commerce Funnel)."
        ],
        projects: ["Blinkit/Zomato Funnel & Revenue Leak Dashboard (SQL + Power BI)", "SaaS Churn Root-Cause & Pricing Case Study"]
      },
      mid: {
        title: "Business Analyst / Senior BA (0–3 YOE)",
        focus: "Experimentation (A/B testing), KPI ownership, financial modeling, and cross-functional PRDs.",
        expectations: [
          "Design KPI trees for product launches and evaluate statistical significance of A/B tests.",
          "Automate recurring executive reporting and partner directly with PMs & Engineering.",
          "Identify revenue/cost levers backed by clean SQL & Python/Excel analysis."
        ],
        projects: ["Checkout Conversion A/B Experiment Readout", "Automated Weekly Business Review (WBR) metric layer"]
      },
      senior: {
        title: "Lead BA / Analytics Manager (5–10 YOE)",
        focus: "Company-level strategy, pricing/marketplace optimization, and mentoring analyst pods.",
        expectations: [
          "Drive annual planning, unit-economics strategy, and marketplace supply-demand modeling.",
          "Align VP/CXO stakeholders on North Star metrics and multi-quarter roadmaps.",
          "Build and coach a team of Business & Product Analysts."
        ],
        projects: ["Dynamic Surge Pricing / Marketplace Margin Strategy", "Enterprise Metric Governance & Strategy Playbook"]
      }
    },
    practiceLinks: ["indiabix", "sqlbolt", "datalemur", "stratascratch", "gfg-aptitude"]
  },

  {
    id: "da",
    name: "Data Analyst (DA)",
    icon: "📈",
    category: "Data & Insights",
    collegeFriendly: "Very High (Product, Startups, Consulting & Banks)",
    avgCompIndia: "Fresher: 5–15 LPA · 0–3 YOE: 9–24 LPA · 5–10 YOE: 22–50+ LPA",
    analogy: "A Data Analyst is a detective with magnifying glasses made of SQL and Python. They clean messy spreadsheets of millions of clicks and transactions to uncover hidden trends, anomalies, and clear visual stories.",
    skills: [
      { group: "SQL & Databases (40%)", items: ["Complex JOINs, CTEs, Subqueries", "Window Functions (ROW_NUMBER, RANK, LAG/LEAD, Rolling Averages)", "Query optimization basics & Data Modeling (Star Schema)"] },
      { group: "Python / R & Statistics (35%)", items: ["Pandas, NumPy, Matplotlib/Seaborn for data cleaning & EDA", "Descriptive & Inferential Stats (Mean/Median, Variance, Hypothesis Testing, p-value)", "Confidence Intervals & A/B testing math"] },
      { group: "BI Visualization & Storytelling (25%)", items: ["Power BI (DAX), Tableau, or Looker Studio", "Excel automation & translating charts into business actions"] }
    ],
    rounds: [
      { round: "Round 1: SQL + Python + Quant/Stats Test", detail: "Timed SQL queries, Pandas/Python logic, and probability/statistics MCQs." },
      { round: "Round 2: Live SQL & Data Cleaning Round", detail: "Write Window Function queries live + handle NULLs, duplicates, and skew." },
      { round: "Round 3: Take-Home Dataset / Case Study", detail: "Analyze a messy CSV, build a dashboard, and present actionable insights." },
      { round: "Round 4: Product Sense & Stakeholder Fit", detail: "Choosing right metrics (mean vs median, vanity metrics vs actionable KPIs)." }
    ],
    experienceLevels: {
      fresher: {
        title: "Freshers / Campus Graduates (0 YOE)",
        focus: "Bulletproof SQL (Window functions + CTEs), Python Pandas EDA, basic stats, and 2 clean dashboards.",
        expectations: [
          "Solve Easy–Medium SQL challenges confidently without syntax guesswork.",
          "Clean messy datasets (missing values, outliers, date formatting) in Pandas.",
          "Explain WHY you picked a chart type and what business action it recommends."
        ],
        projects: ["Credit Card Fraud / E-Commerce Customer Cohort Analysis (SQL + Python + Tableau)", "IPL / Spotify Streaming Exploratory Data Story"]
      },
      mid: {
        title: "Data Analyst / Product Analyst (0–3 YOE)",
        focus: "Experimental design, telemetry tracking, automated dbt/SQL pipelines, and deep product analytics.",
        expectations: [
          "Design event tracking schemas and measure feature retention/monetization impact.",
          "Run rigorous A/B tests (power calculation, novelty effects, guardrail metrics).",
          "Build clean dbt data models so company dashboards show consistent numbers."
        ],
        projects: ["User Retention & Funnel Attribution Framework", "Self-serve Executive Analytics Layer using dbt + Looker/Power BI"]
      },
      senior: {
        title: "Lead / Principal Data Analyst (5–10 YOE)",
        focus: "Causal inference, experimentation platforms, org-wide data literacy & strategy.",
        expectations: [
          "Use quasi-experimental methods (Diff-in-Diff, Propensity Matching) when A/B tests aren't possible.",
          "Define company-wide metric definitions and partner with Data Engineering on governance.",
          "Influence product roadmaps at leadership level and mentor analyst teams."
        ],
        projects: ["Company-Wide Experimentation & Causal Impact Playbook", "Cross-Product LTV & Growth Forecasting Engine"]
      }
    },
    practiceLinks: ["datalemur", "stratascratch", "sqlbolt", "kaggle", "indiabix"]
  },

  {
    id: "de",
    name: "Data Engineer (DE)",
    icon: "🛠️",
    category: "Data Infrastructure & Pipelines",
    collegeFriendly: "Medium-High (Big Tech, Banks, FinTech & SaaS)",
    avgCompIndia: "Fresher: 6–20 LPA · 0–3 YOE: 14–38 LPA · 5–10 YOE: 35–90+ LPA",
    analogy: "Before Data Analysts or AI models can discover insights, Data Engineers build the underground water pipes, purification plants, and reservoirs that move terabytes of raw data cleanly and reliably every hour.",
    skills: [
      { group: "SQL, Data Modeling & Python/Scala (40%)", items: ["Advanced SQL + Query Tuning + Execution Plans", "Dimensional Modeling (Star/Snowflake Schema, Fact vs Dimension, SCD Type 1/2)", "Python + DSA fundamentals (Hashing, Sliding Window, Graphs for DAGs)"] },
      { group: "Big Data & Orchestration (40%)", items: ["Apache Spark (PySpark — partitioning, shuffles, joins)", "Apache Kafka (Streaming basics) & Apache Airflow (DAG orchestration)", "dbt (Data Build Tool) & Parquet/Iceberg/Delta Lake formats"] },
      { group: "Cloud Data Warehouses (20%)", items: ["Snowflake, BigQuery, Redshift, or Databricks", "AWS S3 / GCS storage, CI/CD, Data Quality checks"] }
    ],
    rounds: [
      { round: "Round 1: OA (DSA + Advanced SQL)", detail: "1–2 Medium DSA problems + 2–3 hard SQL queries (gaps & islands, deduplication)." },
      { round: "Round 2: Python + SQL + Data Modeling", detail: "Design a database schema for Uber rides or Netflix streaming analytics." },
      { round: "Round 3: Big Data & Pipeline Architecture", detail: "Spark optimization (fixing data skew/OOM), batch vs streaming, Airflow retries & idempotency." },
      { round: "Round 4: Hiring Manager", detail: "Data quality SLA guarantees, schema evolution, cost control." }
    ],
    experienceLevels: {
      fresher: {
        title: "Freshers / Campus Graduates (0 YOE)",
        focus: "Strong SQL + Python + Medium DSA + DBMS internals + 1 end-to-end ETL/ELT pipeline project.",
        expectations: [
          "Write clean Python ETL scripts ingesting APIs into PostgreSQL/BigQuery.",
          "Understand Star Schema (Facts vs Dimensions), Indexing, and Partitioning.",
          "Explain batch vs streaming processing conceptually."
        ],
        projects: ["End-to-End Weather/Crypto Pipeline: Kafka/API → PySpark → Parquet/Postgres → Airflow + Dashboard", "Automated GitHub Activity Warehouse with dbt"]
      },
      mid: {
        title: "Data Engineer (0–3 YOE)",
        focus: "PySpark performance tuning, streaming pipelines, CDC, and reliable Lakehouse architectures.",
        expectations: [
          "Diagnose Spark skew, broadcast joins, shuffle spills, and optimize cloud warehouse costs.",
          "Build idempotent, back-fillable Airflow DAGs with automated data quality alerts.",
          "Implement CDC (Debezium/Kafka) and SCD Type 2 historical tables."
        ],
        projects: ["Real-Time Clickstream Lakehouse (Kafka + Spark Streaming + Iceberg/Delta)", "Automated Data Quality & Lineage Platform"]
      },
      senior: {
        title: "Staff / Principal Data Engineer (5–10 YOE)",
        focus: "Petabyte-scale Lakehouse platforms, Data Mesh, governance, and multi-team data architecture.",
        expectations: [
          "Architect unified batch+streaming Lakehouse serving BI, ML Feature Stores, and GenAI RAG pipelines.",
          "Drive FinOps on Snowflake/Databricks saving hundreds of thousands in compute.",
          "Define data contracts, privacy/PII compliance, and platform SLAs."
        ],
        projects: ["Enterprise Data Mesh & Real-Time Feature Store", "Petabyte Lakehouse Migration (Hive/Legacy → Iceberg + Trino/Spark)"]
      }
    },
    practiceLinks: ["datalemur", "stratascratch", "leetcode", "kaggle", "roadmap-de"]
  },

  {
    id: "fde",
    name: "Forward Deployed Engineer (FDE)",
    icon: "🧭",
    category: "Client-Embedded Engineering",
    collegeFriendly: "Emerging / High-Impact (Palantir, Scale AI, enterprise AI & SaaS startups)",
    avgCompIndia: "Fresher: 12–35 LPA (or Global bands) · 0–3 YOE: 20–55 LPA · 5–10 YOE: 45–1.3Cr+ LPA",
    analogy: "Think of an FDE as a Special-Forces Software Engineer. Instead of sitting far away from customers, you parachute right into a hospital, bank, or factory with their messy real-world data, figure out their hardest problem in days, and ship custom working software/AI workflows fast.",
    skills: [
      { group: "Full-Stack + Data Rapid Prototyping (40%)", items: ["Python + TypeScript/React + FastAPI/Node", "SQL + messy data integration (CSV, APIs, legacy DBs, ETL)", "Strong practical DSA (Parsing, Graphs, Hashing, Scripting)"] },
      { group: "System Integration & AI/Cloud (35%)", items: ["APIs, Webhooks, Auth (SSO/OAuth), Docker", "Connecting LLMs/RAG/ML pipelines to real enterprise workflows", "Debugging across frontend, backend, network & data layers"] },
      { group: "Product Discovery & Client Empathy (25%)", items: ["Translating vague business pain into technical specs in 30 mins", "Clear executive demos, calm troubleshooting under pressure"] }
    ],
    rounds: [
      { round: "Round 1: Practical Coding / Data Parsing", detail: "Clean problem solving on real-world messy inputs (logs, JSON, time windows)." },
      { round: "Round 2: Decomposition / Open-Ended System Design", detail: "'A logistics client has 5 disconnected warehouses and spreadsheets—design & scope a working MVP in 2 weeks.'" },
      { round: "Round 3: Live Debugging / Integration Pairing", detail: "Jump into an unfamiliar codebase/API, fix bugs, and ship a feature live." },
      { round: "Round 4: Client Simulation & Ownership", detail: "Role-play presenting trade-offs to a skeptical non-technical VP/client." }
    ],
    experienceLevels: {
      fresher: {
        title: "Freshers / Campus Graduates (0 YOE)",
        focus: "Hackathon-speed full-stack building + practical DSA + strong communication & curiosity.",
        expectations: [
          "Ship clean working prototypes fast (Frontend + Backend + Data/AI) and demo them clearly.",
          "Write clean Python/JS to ingest and transform messy real-world datasets.",
          "Show ownership via hackathons, freelance/startup internships, or user-facing college tools."
        ],
        projects: ["Custom Workflow Automation / AI Copilot built for a real local business or college club", "Multi-source Data Integrator + Interactive Ops Dashboard"]
      },
      mid: {
        title: "Forward Deployed Engineer (0–3 YOE)",
        focus: "Enterprise integrations, rapid MVP-to-production hardening, and turning custom hacks into reusable platform features.",
        expectations: [
          "Lead technical deployments directly with enterprise customer engineers and executives.",
          "Diagnose tricky SSO, firewall, latency, and dirty-data edge cases on-site/remotely.",
          "Feed recurring customer patterns back to Core Product teams."
        ],
        projects: ["Enterprise ERP/CRM + LLM Workflow Integration deployed in 4 weeks", "Reusable Data Connector SDK adopted across multiple client accounts"]
      },
      senior: {
        title: "Lead FDE / Solutions Architect Lead (5–10 YOE)",
        focus: "Multi-million-dollar enterprise technical transformation, executive advisory, and FDE pod leadership.",
        expectations: [
          "Architect mission-critical deployments across regulated industries (Finance, Healthcare, Manufacturing).",
          "Co-own strategic customer outcomes with C-suite stakeholders and Product VPs.",
          "Build playbooks, reusable templates, and mentor a team of deployed engineers."
        ],
        projects: ["Enterprise-wide AI Operations Platform Rollout", "Multi-client Integration Architecture & Security Blueprint"]
      }
    },
    practiceLinks: ["leetcode", "neetcode", "huggingface-learn", "system-design-primer", "pramp"]
  },

  {
    id: "ai-eng",
    name: "AI / Machine Learning Engineer",
    icon: "🤖",
    category: "Artificial Intelligence & ML",
    collegeFriendly: "Medium-High (Product AI teams, Startups, Research labs)",
    avgCompIndia: "Fresher: 8–32+ LPA · 0–3 YOE: 16–55+ LPA · 5–10 YOE: 45–1.3Cr+ LPA",
    analogy: "If a Data Scientist discovers the recipe in a test kitchen, an AI Engineer builds the automated industrial bakery that serves millions of fresh predictions in under 50 milliseconds without ever breaking down.",
    skills: [
      { group: "Python, DSA & Math Foundations (35%)", items: ["Python mastery + DSA (Arrays, Trees, Graphs, DP — yes, AI roles still test DSA!)", "Linear Algebra, Probability, Calculus/Gradients, Statistics"] },
      { group: "ML / Deep Learning Core (40%)", items: ["Scikit-Learn (Trees, XGBoost, Regression, Evaluation metrics)", "PyTorch (Tensors, Training loops, CNNs, Transformers, Embeddings)", "Data preprocessing, Overfitting control, Precision/Recall/F1/ROC-AUC"] },
      { group: "MLOps & Production Serving (25%)", items: ["FastAPI / gRPC model serving, Docker, GPU batching", "MLflow / W&B experiment tracking, Data/Concept Drift monitoring", "Feature stores, Latency vs Accuracy trade-offs"] }
    ],
    rounds: [
      { round: "Round 1: Coding (DSA) + ML Fundamentals OA", detail: "Medium DSA coding + probability, bias-variance, gradient descent, loss functions." },
      { round: "Round 2: ML Theory & Project Deep-Dive", detail: "Why XGBoost vs Neural Net? Explain attention/backprop; defend metrics on your project." },
      { round: "Round 3: ML System Design", detail: "Design YouTube Recommendations, Uber ETA prediction, or Fraud Detection end-to-end." },
      { round: "Round 4: Engineering & Culture Fit", detail: "Code quality, reproducibility, handling noisy real-world labels." }
    ],
    experienceLevels: {
      fresher: {
        title: "Freshers / Campus Graduates (0 YOE)",
        focus: "Solid DSA + Python + Classical ML/PyTorch foundations + 2 deployed (non-notebook!) ML projects.",
        expectations: [
          "Pass standard SDE Medium DSA rounds alongside ML fundamentals.",
          "Explain precision-recall trade-offs, cross-validation, regularization, and transformer intuition clearly.",
          "Wrap your model behind a real FastAPI/Docker endpoint with evaluation numbers—not just a Jupyter notebook."
        ],
        projects: ["End-to-End Fraud/Churn Predictor served via FastAPI + Docker with drift checks", "Custom Image/Text Classifier fine-tuned in PyTorch with latency benchmark"]
      },
      mid: {
        title: "AI / ML Engineer (0–3 YOE)",
        focus: "Production training/inference pipelines, model optimization (quantization/ONNX), and online A/B metrics.",
        expectations: [
          "Own the full lifecycle: data curation → feature engineering → training → shadow deployment → A/B lift.",
          "Cut inference latency/GPU cost via batching, ONNX/TensorRT, or distillation.",
          "Debug silent model regressions when real-world data distributions shift."
        ],
        projects: ["Real-Time Two-Tower Recommendation Engine (<30ms p99)", "Automated Retraining & Shadow-Eval MLOps Pipeline"]
      },
      senior: {
        title: "Senior / Staff AI Engineer (5–10 YOE)",
        focus: "Org-wide ML platform architecture, custom model research-to-prod, GPU cluster efficiency & business ROI.",
        expectations: [
          "Architect multi-stage ranking/search/vision systems impacting top-line revenue.",
          "Lead build-vs-buy decisions (fine-tuned open-weights vs foundation APIs vs classical ML).",
          "Mentor ML engineers and align Scientists, Product, and Infra teams."
        ],
        projects: ["Multi-Modal Search & Ranking Architecture at 100M+ users", "Distributed Training & GPU Serving Infrastructure"]
      }
    },
    practiceLinks: ["kaggle", "fastai", "deeplearning", "huggingface-learn", "leetcode"]
  },

  {
    id: "genai-eng",
    name: "Generative AI (GenAI / LLM) Engineer",
    icon: "✨",
    category: "LLMs, Agents & Applied AI",
    collegeFriendly: "High & Fast-Growing (AI Startups, Product teams, Consulting)",
    avgCompIndia: "Fresher: 8–30+ LPA · 0–3 YOE: 18–60+ LPA · 5–10 YOE: 45–1.5Cr+ LPA",
    analogy: "Traditional software follows strict 'if-this-then-that' rules. A GenAI Engineer builds smart apps powered by Large Language Models (LLMs)—giving them company memory (RAG), hands to use tools/APIs (Agents), and strict safety guardrails & tests (Evals) so they don't hallucinate.",
    skills: [
      { group: "Software & API Engineering (35%)", items: ["Strong Python or TypeScript + Async programming + Streaming (SSE/WebSockets)", "DSA basics + clean backend APIs (FastAPI / Next.js) + Caching (Redis)"] },
      { group: "LLM Systems: RAG, Agents & Fine-Tuning (45%)", items: ["Prompt Engineering (Structured JSON outputs, Few-shot, Tool/Function Calling)", "RAG (Chunking, Embeddings, Hybrid Vector+BM25 Search, Reranking, Vector DBs)", "Agentic Workflows, MCP (Model Context Protocol), LoRA/PEFT Fine-tuning basics"] },
      { group: "Evals, Guardrails & Cost/Latency (20%)", items: ["LLM Evaluation frameworks (Faithfulness, Relevance, Golden datasets)", "Prompt Injection defense, PII redaction, Model routing (Small vs Frontier models)"] }
    ],
    rounds: [
      { round: "Round 1: Practical Coding + Python/API Screening", detail: "Clean Python/TS coding (parsing, async, caching, graphs/trees) + REST/streaming basics." },
      { round: "Round 2: RAG & LLM Architecture Deep-Dive", detail: "'Your RAG chatbot hallucinates or misses exact product IDs — how do you fix chunking, retrieval, and reranking?'" },
      { round: "Round 3: Live Build / Agentic System Design", detail: "Design a multi-tool Customer Support Agent with memory, human-in-the-loop, evals, and cost guardrails." },
      { round: "Round 4: Product Sense & Safety", detail: "Measuring ROI, preventing prompt injection, fallback strategies when an LLM API is slow/down." }
    ],
    experienceLevels: {
      fresher: {
        title: "Freshers / Campus Graduates (0 YOE)",
        focus: "Strong SWE/Python fundamentals + building RAG/Tool-calling apps WITH real evaluation benchmarks.",
        expectations: [
          "Go beyond basic 'OpenAI API wrapper' demos: implement Hybrid Search (BM25 + Vector), Citations, and Streaming.",
          "Measure your app on a 30–50 question test set (accuracy, latency, token cost) instead of eyeballing vibes.",
          "Know how Tokens, Context Windows, Temperature, Embeddings, and Vector Similarity work under the hood."
        ],
        projects: ["Hybrid-Search Docs Copilot with Citations + Automated Eval Suite", "Multi-Tool Research/Coding Agent with Human-Approval Safeguards"]
      },
      mid: {
        title: "GenAI Engineer (0–3 YOE)",
        focus: "Production RAG quality, deterministic agent orchestration, latency/cost optimization, and CI-integrated Evals.",
        expectations: [
          "Improve retrieval recall/precision using query rewriting, semantic chunking, and cross-encoder rerankers.",
          "Build reliable multi-step agents with state persistence, retries, structured outputs, and observability traces.",
          "Fine-tune small open-weights models (LoRA/DPO) when latency/privacy beats large APIs, and run CI/CD eval gates."
        ],
        projects: ["Enterprise Multimodal RAG Engine with RBAC ACL filtering & Sub-1.5s TTFT", "Automated LLM Eval + Guardrail Gateway cutting hallucination rate & token spend"]
      },
      senior: {
        title: "Senior / Staff GenAI Architect (5–10 YOE)",
        focus: "Enterprise AI platforms, model governance, post-training/RLHF strategy, and high-scale inference economics.",
        expectations: [
          "Architect multi-model routing gateways balancing frontier reasoning models with self-hosted vLLM/SGLang clusters.",
          "Define org-wide AI safety, PII compliance, red-teaming, and continuous human-feedback flywheels.",
          "Lead cross-functional transformation turning experimental AI pilots into reliable revenue-generating products."
        ],
        projects: ["Self-Hosted Multi-Tenant LLM Inference & Routing Platform (vLLM + Semantic Cache)", "Company-Wide Agentic Platform with Governance, Eval Flywheel & Auditability"]
      }
    },
    practiceLinks: ["huggingface-learn", "deeplearning", "openai-cookbook", "kaggle", "leetcode"]
  }
];
