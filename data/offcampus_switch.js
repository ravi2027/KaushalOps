window.KAUSHAL_OPS = window.KAUSHAL_OPS || {};
window.CAMPUS_ATLAS = window.CAMPUS_ATLAS || {};

window.KAUSHAL_OPS.NAUKRINEEV = {
  title: "Naukrineev — Off-Campus Opportunity Guide",
  subtitle: "A practical, step-by-step playbook for freshers and college students to land off-campus interviews without relying solely on campus placement cells.",
  overview: "Campus placements depend on which companies visit your college. Off-campus hiring opens the entire industry—startups, remote teams, global fellowships, and product companies—if you pair proof-of-work with structured outreach.",
  channels: [
    {
      id: "hackathons",
      name: "Hiring Challenges & Hackathons",
      weight: "High Conversion",
      summary: "Companies directly shortlist finalists and top leaderboard scorers for OA/interviews.",
      examples: [
        "Flipkart GRiD, Amazon ML Challenge, Walmart CodeHers, Myntra HackerRamp",
        "Smart India Hackathon (SIH), Google Solution Challenge, ETHIndia",
        "TCS CodeVita & Infosys HackWithInfy (direct Prime / SP interview invites!)"
      ]
    },
    {
      id: "referrals",
      name: "Structured Referrals & Cold Outreach",
      weight: "3x Higher Reply Rate",
      summary: "Applying on a career portal alone puts you in a 5,000-applicant queue. A concise referral message gets human eyes on your resume.",
      examples: [
        "Find alumni or 1–3 YOE engineers at the target company on LinkedIn",
        "Share: 1) Exact Job ID/Link, 2) 2-line proof of match (project/internship/DSA rating), 3) Clean 1-page PDF resume link",
        "Message 5–8 people politely per role—never just say 'Hi, refer me'"
      ]
    },
    {
      id: "startups",
      name: "Early-Stage & YC Startups",
      weight: "Fastest Response",
      summary: "Seed to Series-B startups rarely visit colleges—they hire builders who email founders with a working demo or thoughtful bug report.",
      examples: [
        "Apply on Wellfound (AngelList), Y Combinator Work at a Startup, Cutshort, Instahyre",
        "Read the startup's product, build a 2-minute Loom video or mini integration, and email the CTO/Hiring Lead"
      ]
    },
    {
      id: "opensource-intern",
      name: "Open Source & Remote Internships",
      weight: "Global Credibility",
      summary: "Paid remote fellowships replace 'tier-3 college' labels with globally recognized engineering proof.",
      examples: [
        "Google Summer of Code (GSoC), LFX Mentorship (Linux Foundation), MLH Fellowship, Outreachy",
        "Merged PRs in active GitHub repos often turn directly into freelance or full-time startup offers"
      ]
    }
  ],
  templates: [
    {
      title: "Referral Request Message (LinkedIn / Email)",
      context: "Use after finding the exact Job ID on the company's careers page.",
      body: "Hi [Name],\n\nI saw you work on the [Team/Backend] team at [Company]. I'm a [2026 Grad / 3rd-year CS student] applying for [Role Name - Job ID: #12345].\n\nI recently built [1-line project with real metric/live link] and solved [300+ DSA problems / merged PRs in XYZ]. Could you consider referring me if my profile looks relevant?\n\nResume: [Google Drive / Portfolio link]\nJob Link: [URL]\n\nThank you for your time!\n[Your Name]"
    },
    {
      title: "Cold Email to a Startup Founder / Engineering Lead",
      context: "Use for 10–100 person startups hiring SDE, Full-Stack, FDE, or GenAI interns/freshers.",
      body: "Subject: Built a quick [feature/fix] for [Startup Name] — [Your Name] (Full-Stack / AI)\n\nHi [Founder/CTO Name],\n\nI've been following [Startup]'s work on [specific product]. While testing [flow], I noticed [small UX/API improvement] and built a quick working prototype here: [Demo / GitHub Link].\n\nI'm graduating in [Year] with experience in [React/Python/FastAPI/RAG] and would love to contribute as an intern or entry-level engineer.\n\nHappy to jump on a 10-min call anytime.\n[Your Name] | [GitHub] | [Resume]"
    }
  ],
  portals: [
    { name: "Wellfound (AngelList Talent)", category: "Startups & Remote", url: "https://wellfound.com/jobs", desc: "Direct applications to funded global & Indian startups with transparent salary/equity bands." },
    { name: "Y Combinator — Work at a Startup", category: "YC Startups", url: "https://www.workatastartup.com/", desc: "Apply directly to Y Combinator-backed engineering, data, FDE, and GenAI teams." },
    { name: "Unstop (Dare2Compete)", category: "Hiring Hackathons", url: "https://unstop.com/hackathons", desc: "India's main hub for corporate hiring challenges (Flipkart GRiD, Walmart, Tata, Goldman Sachs)." },
    { name: "LinkedIn Jobs", category: "All Tiers", url: "https://www.linkedin.com/jobs/", desc: "Track new fresher/intern openings within 24 hours of posting and reach out to hiring managers." },
    { name: "Instahyre", category: "Product & Startups", url: "https://www.instahyre.com/", desc: "Curated matching for Product and high-growth Indian tech companies." },
    { name: "Naukri.com", category: "Enterprise & IT", url: "https://www.naukri.com/", desc: "High-volume off-campus drives across MNCs, enterprise IT, analytics, and FinTech." }
  ]
};

window.KAUSHAL_OPS.PRAYASMANTRA = {
  title: "PrayasMantra — Job Switch & Career Growth Playbook",
  subtitle: "Structured preparation for working professionals (0–3 YOE & 5–10 YOE) aiming to switch roles, upgrade from Service to Product/Startups, or move into AI & GenAI.",
  tracks: [
    {
      id: "service-to-product",
      name: "Service-Based to Product / High-Growth Startup (0–3 YOE)",
      timeline: "12–16 Weeks Structured Plan",
      summary: "If your current role involves maintenance, legacy support, or manual QA/ops, you can switch into strong SDE/Backend/Data roles by pairing daily DSA with 1 production-grade system project.",
      phases: [
        { phase: "Weeks 1–5: DSA Pattern Rebuild", detail: "Focus on 100–120 core Medium problems (Sliding Window, Hashing, Trees, Graphs, Binary Search on Answer, Basic DP). Skip obscure competitive tricks." },
        { phase: "Weeks 6–9: LLD & Machine Coding", detail: "Master SOLID principles and 6–7 Design Patterns (Strategy, Factory, Observer, Decorator). Build Parking Lot, Splitwise, and Rate Limiter cleanly." },
        { phase: "Weeks 10–12: HLD + Resume Reframing", detail: "Learn Caching, Load Balancing, DB Indexing, Sharding, and Kafka. Rewrite your current job bullets using impact metrics (latency, automation, reliability) rather than tool lists." },
        { phase: "Weeks 13–16: Notice Period & Referral Pipeline", detail: "Line up 15–20 referrals, do 4–6 peer mock interviews (Pramp/peers), and handle notice-period negotiation cleanly (buyout or early release)." }
      ]
    },
    {
      id: "mid-to-senior",
      name: "Mid-Level to Senior / Staff Switch (5–10 YOE)",
      timeline: "8–12 Weeks Architecture Sprint",
      summary: "At 5–10 YOE, DSA is just a sanity check—you are hired or rejected on System Design (HLD), production trade-offs, ambiguity handling, and cross-team leadership.",
      phases: [
        { phase: "Weeks 1–3: High-Scale HLD & Trade-Offs", detail: "Prepare deep architectures (Payment Ledger with Idempotency, Multi-region Chat, Distributed Rate Limiter, Search & Ranking). Always justify DB, consistency, and cost choices." },
        { phase: "Weeks 4–6: Leadership & Behavioral Stories", detail: "Prepare 6 crisp STAR stories: major outage resolution, disagree-and-commit with PM/VP, mentoring juniors, and killing tech debt safely." },
        { phase: "Weeks 7–9: Crisp DSA & Concurrency Review", detail: "Review 50 high-frequency Medium problems + multithreading/concurrency patterns (Locks, ThreadPools, Deadlocks, Async queues)." },
        { phase: "Weeks 10–12: Comp Benchmarking & Offer Negotiation", detail: "Benchmark base + bonus + RSUs/ESOPs across competing offers; evaluate team scope, engineering culture, and growth runway." }
      ]
    },
    {
      id: "into-ai-genai",
      name: "Transitioning into AI / GenAI Engineering (0–10 YOE)",
      timeline: "10–14 Weeks Applied AI Bridge",
      summary: "Software Engineers, Data Engineers, and Analysts are in prime position to transition into AI/GenAI Engineering by adding retrieval, evaluations, and production LLM serving.",
      phases: [
        { phase: "Weeks 1–3: Embeddings, Vector Search & RAG", detail: "Build a Hybrid Search (BM25 + Dense Vector) RAG pipeline with metadata filtering, semantic chunking, and cross-encoder reranking." },
        { phase: "Weeks 4–7: Tool-Calling Agents & Guardrails", detail: "Implement structured JSON outputs, deterministic state workflows, retries, prompt-injection defense, and streaming (SSE)." },
        { phase: "Weeks 8–10: Automated Evals & Cost/Latency Tuning", detail: "Build a golden dataset (50–100 test cases) measuring faithfulness, recall, p95 latency, and token cost—then benchmark small fine-tuned models vs frontier APIs." },
        { phase: "Weeks 11–14: Production Portfolio & Target Switch", detail: "Deploy with Docker + FastAPI + tracing; target AI-first startups, FDE teams, and internal AI platform groups." }
      ]
    }
  ],
  switchChecklist: [
    "Resume rule: Replace 'Worked on Spring Boot APIs' with 'Redesigned order-sync API using Redis + async Kafka queue, cutting p95 latency from 850ms to 140ms.'",
    "Never wait until your resignation to start studying—build a steady 90-minute daily habit before resigning.",
    "Always target 2–3 competing interviews in the same 2-week window so you have real leverage during HR negotiation.",
    "For 60–90 day notice periods, target companies that accept buyouts OR use an early backup offer to trigger your countdown safely."
  ]
};
