# KaushalOps
A Platform dedicated to Upcoming Future ready IT Professional  

A static, zero-dependency career and engineering preparation web platform covering college semester roadmaps, DSA & Quant practice, CS fundamentals, System Design, off-campus opportunities, and job-switch playbooks (`0–10 YOE`).

## Portals & Pages

- **Dashboard (`index.html`)** — Quick stage redirector, pinned semester/subject shortcuts, daily problem spotlight, and progress tracker.
- **OfferYatra (`offeryatra.html`)** — College roadmap across Years `1–4` and Semesters `1–8` with track evolution, CGPA guidelines, and milestone checklists.
- **CodeDisha (`codedisha.html`)** — Filterable & paginated DSA practice table (`Product`, `Startup`, `Service`), Quant aptitude blueprint, and `25` curated external practice platforms.
- **Naukrineev (`naukrineev.html`)** — Off-campus channels, copyable referral/cold-email templates, and startup/hackathon portals.
- **PrayasMantra (`prayasmantra.html`)** — Job-switch playbooks and `8` role matrices (`SWE`, `DevOps`, `BA`, `DA`, `DE`, `FDE`, `AI Engineer`, `GenAI Engineer`) across `0`, `0–3`, and `5–10 YOE`.
- **CS & System Design (`subjects.html`)** — `OS`, `DBMS`, `CN`, `OOPs`, `LLD`, and `HLD` with diagrams, topic notes, interview Q&As, and self-check quizzes.
- **Placement Tree (`placements.html`)** — Company-tier weightage hierarchy (`Product`, `Startup`, `Service`) and specialty drill-downs.
- **Open Source (`opensource.html`)** — `7`-step Git Pull Request guide and mentorship programs (`GSoC`, `LFX`, `MLH`, `Hacktoberfest`).

## Tech Stack

- **Frontend**: Vanilla HTML5, CSS3 (Day & Night themes), and modular JavaScript (`shared.js` + `data/*.js`)
- **Storage**: Browser `localStorage` for theme preference and progress tracking
- **Build Tools**: None required

## Project Structure

```text
├── index.html
├── offeryatra.html
├── codedisha.html
├── naukrineev.html
├── prayasmantra.html
├── placements.html
├── subjects.html
├── opensource.html
├── shared.js
├── styles.css
└── data/
    ├── roadmap.js
    ├── placements.js
    ├── subjects.js
    ├── dsa.js
    ├── roles.js
    ├── resources.js
    ├── opensource.js
    └── offcampus_switch.js
```

## Run Locally

Open `index.html` directly in your browser, or serve locally:

```bash
# Python
python -m http.server 8765

# Or Node.js
npx serve .
```

Then open `https://ravi2027.github.io/KaushalOps/`.

## Deploy on GitHub Pages

1. Push this repository to GitHub.
2. Go to **Settings → Pages**.
3. Under **Build and deployment**, select **Deploy from a branch** (`main` / `/ (root)`).
4. Save and visit your published GitHub Pages URL.
