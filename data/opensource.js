window.CAMPUS_ATLAS = window.CAMPUS_ATLAS || {};

window.CAMPUS_ATLAS.OPENSOURCE = {
  title: "Open Source Contribution Hub",
  subtitle: "Why contributing to public software is the ultimate cheat code for 1st–4th year students—and exactly how to merge your first Pull Request.",
  analogy: "Think of Open Source like Wikipedia for code. Anyone in the world can read the code, spot a spelling mistake or bug, fix it, and submit an edit (Pull Request). When top Startups or Product companies see your name inside real software used by thousands of developers, it proves you can work on real engineering teams!",
  whyItMatters: [
    { tier: "For Startups", point: "Startups love candidates who have navigated big existing codebases, written clean PRs, and handled code reviews." },
    { tier: "For Product Companies", point: "Google Summer of Code (GSoC) or LFX Mentorship acts as an international internship badge directly on your resume." },
    { tier: "For 1st & 2nd Years", point: "You don't need to be a genius! Fixing docs, writing unit tests, or solving 'good first issues' teaches Git, Linux, and collaboration fast." }
  ],
  gitWorkflow: [
    { step: 1, title: "Find & Fork the Repository", cmd: "Click 'Fork' on GitHub UI", detail: "Creates your personal safe copy of the project under your GitHub username so you can't break the main repo." },
    { step: 2, title: "Clone to Your Laptop", cmd: "git clone https://github.com/YOU/repo.git", detail: "Downloads the project onto your computer and sets `origin` to your fork." },
    { step: 3, title: "Add Upstream & Create a Feature Branch", cmd: "git checkout -b fix/typo-navbar", detail: "NEVER code directly on `main`! Create a clean branch named after the issue you're solving." },
    { step: 4, title: "Run Tests & Make Your Fix", cmd: "npm test  (or pytest / mvn test)", detail: "Reproduce the bug locally, write your minimal clean fix, and confirm all existing tests pass." },
    { step: 5, title: "Stage & Commit Clearly", cmd: "git add . && git commit -m \"fix: handle empty search query\"", detail: "Write a descriptive commit message referencing the issue number (e.g., `Fixes #142`)." },
    { step: 6, title: "Push & Open a Pull Request (PR)", cmd: "git push origin fix/typo-navbar", detail: "Go to GitHub, click 'Compare & Pull Request', explain WHAT you changed, WHY, and attach a screenshot if UI changed." },
    { step: 7, title: "Respond Kindly to Code Review", cmd: "git commit --amend / push updates", detail: "Maintainers review PRs for free—read feedback positively, push requested tweaks, and celebrate when it says Merged!" }
  ],
  programs: [
    {
      name: "Google Summer of Code (GSoC)",
      timeline: "Orgs announced Feb · Proposals Mar–Apr · Coding May–Aug",
      stipend: "Paid global stipend (~$1,500–$3,000+ depending on project size & country)",
      bestFor: "2nd & 3rd Year students",
      tip: "Start contributing in Jan–Feb BEFORE proposals open! Merging 2–3 real PRs makes your proposal 10x stronger than 50-page PDFs with zero code."
    },
    {
      name: "LFX Mentorship (Linux Foundation / CNCF)",
      timeline: "3 cohorts/year: Spring, Summer, Fall",
      stipend: "Paid stipend (~$3,000+)",
      bestFor: "Cloud, Go, Kubernetes, Rust, Backend enthusiasts (2nd–4th Year)",
      tip: "Great alternative to GSoC with less competition if you explore CNCF projects like Prometheus, Harbor, or Kyverno."
    },
    {
      name: "MLH Fellowship",
      timeline: "Spring, Summer, Fall (12 weeks)",
      stipend: "Educational stipend (need/region-based)",
      bestFor: "Web, Python, DevOps & Software Engineering students",
      tip: "Apply early with a clean, documented original GitHub project as your code sample."
    },
    {
      name: "Hacktoberfest & GSSoC (GirlScript Summer of Code)",
      timeline: "Hacktoberfest: Every October | GSSoC: Summer",
      stipend: "Swag / Digital badges / Beginner mentorship",
      bestFor: "1st & 2nd Year complete beginners",
      tip: "Never spam tiny README whitespace PRs — maintainers mark spam! Pick real bugs, accessibility fixes, or missing tests."
    }
  ],
  checklist: [
    "Learn to search GitHub with `is:issue is:open label:\"good first issue\" language:javascript` (or python/java/cpp).",
    "Read `CONTRIBUTING.md` and `README.md` before asking questions in Discord/Slack.",
    "Comment politely on an issue ('Hi, I reproduced this locally—may I work on a fix?') before coding.",
    "Resume Power Bullet Formula: \"Merged 4 PRs in [Org] (2k+ stars), fixing [bug/feature] and improving [speed/coverage by X%].\""
  ]
};
