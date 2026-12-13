(function () {
  "use strict";

  var THEME_KEY = "kaushalops_theme";
  var STATE_KEY = "kaushalops_state_v1";

  var defaultState = {
    profile: { year: "year2", track: "sde", tier: "all" },
    completedItems: {},
    revealedQA: {},
    quizAnswers: {},
    openTopicMap: { "os-0": true },
    expandedDsa: {}
  };

  function loadState() {
    try {
      var raw = localStorage.getItem(STATE_KEY);
      if (!raw) return JSON.parse(JSON.stringify(defaultState));
      var p = JSON.parse(raw);
      return Object.assign(JSON.parse(JSON.stringify(defaultState)), p, {
        profile: Object.assign({}, defaultState.profile, p.profile || {})
      });
    } catch (e) {
      return JSON.parse(JSON.stringify(defaultState));
    }
  }

  var state = loadState();

  function saveState() {
    try { localStorage.setItem(STATE_KEY, JSON.stringify(state)); } catch (e) {}
    updateFooterStats();
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function getQueryParam(key) {
    try {
      return new URLSearchParams(window.location.search).get(key);
    } catch (e) {
      return null;
    }
  }

  function getTheme() {
    return document.documentElement.getAttribute("data-theme") === "day" ? "day" : "night";
  }

  function setTheme(next) {
    document.documentElement.setAttribute("data-theme", next);
    try { localStorage.setItem(THEME_KEY, next); } catch (e) {}
    var lbl = document.getElementById("themeLabel");
    if (lbl) lbl.textContent = next === "night" ? "Night" : "Day";
    var sideLbl = document.getElementById("sideThemeLabel");
    if (sideLbl) sideLbl.textContent = next === "night" ? "Switch to Day Mode" : "Switch to Night Mode";
  }

  function getYearObj(yearId) {
    var CA = window.CAMPUS_ATLAS || {};
    if (!CA.ROADMAP) return { id: "year2", label: "2nd Year", semesters: "Semesters 3 & 4" };
    return CA.ROADMAP.years.find(function (y) { return y.id === yearId; }) || CA.ROADMAP.years[0];
  }

  function getTrackObj(trackId) {
    var CA = window.CAMPUS_ATLAS || {};
    if (!CA.ROADMAP) return { id: "sde", name: "Software Development (SDE)", semesterEvolution: [] };
    return CA.ROADMAP.tracks.find(function (t) { return t.id === trackId; }) || CA.ROADMAP.tracks[0];
  }

  function getTotalChecklistCount() {
    var CA = window.CAMPUS_ATLAS || {};
    var count = 0;
    if (CA.DSA_QUESTIONS) count += CA.DSA_QUESTIONS.length;
    if (CA.SUBJECTS) count += CA.SUBJECTS.reduce(function (a, s) { return a + s.topics.length; }, 0);
    if (CA.ROADMAP) count += CA.ROADMAP.years.reduce(function (a, y) { return a + y.checklist.length; }, 0);
    return count;
  }

  function getCompletedCount() {
    return Object.keys(state.completedItems).filter(function (k) { return state.completedItems[k]; }).length;
  }

  function toggleCompleted(id) {
    if (state.completedItems[id]) delete state.completedItems[id];
    else state.completedItems[id] = true;
    saveState();
  }

  function updateFooterStats() {
    var done = getCompletedCount();
    var total = getTotalChecklistCount();
    var pct = total ? Math.round((done / total) * 100) : 0;
    var footer = document.getElementById("footerProgressStats");
    if (footer) {
      footer.innerHTML = total
        ? "<span>Completed: <strong>" + done + " / " + total + "</strong> (" + pct + "%)</span>"
        : "<span>KaushalOps Workspace</span>";
    }
    var topBadge = document.getElementById("topbarProgressBadge");
    if (topBadge && total) {
      topBadge.textContent = done + "/" + total + " Done";
    }
  }

  function renderPaginationBar(totalItems, pageSize, currentPage, scope, pageLabels) {
    var totalPages = Math.max(1, Math.ceil(totalItems / pageSize));
    var safePage = Math.min(Math.max(1, currentPage), totalPages);
    var startIdx = totalItems === 0 ? 0 : (safePage - 1) * pageSize + 1;
    var endIdx = Math.min(totalItems, safePage * pageSize);

    var buttons = "";
    for (var p = 1; p <= totalPages; p++) {
      var lbl = pageLabels && pageLabels[p - 1] ? p + ". " + pageLabels[p - 1] : String(p);
      buttons += '<button class="page-btn ' + (p === safePage ? "active" : "") + '" data-page-scope="' + scope + '" data-page-num="' + p + '">' + escapeHtml(lbl) + "</button>";
    }

    var summary = pageLabels
      ? "Section <strong>" + safePage + "</strong> of <strong>" + totalPages + "</strong>"
      : "Showing <strong>" + startIdx + "\u2013" + endIdx + "</strong> of <strong>" + totalItems + "</strong>";

    return (
      '<div class="pagination-bar" role="navigation" aria-label="Pagination">' +
        '<div class="small muted">' + summary + "</div>" +
        '<div class="page-buttons">' +
          '<button class="page-btn" data-page-scope="' + scope + '" data-page-num="' + (safePage - 1) + '"' + (safePage <= 1 ? " disabled" : "") + ">&larr; Prev</button>" +
          buttons +
          '<button class="page-btn" data-page-scope="' + scope + '" data-page-num="' + (safePage + 1) + '"' + (safePage >= totalPages ? " disabled" : "") + ">Next &rarr;</button>" +
        "</div>" +
      "</div>"
    );
  }

  // Exact Hexagon Circuit-K Logo Mark matching uploaded KaushalOps brand mark
  var LOGO_SVG =
    '<svg viewBox="0 0 36 36" width="28" height="28" fill="none" aria-hidden="true">' +
      '<defs><linearGradient id="kLogoGrad" x1="4" y1="3" x2="32" y2="33" gradientUnits="userSpaceOnUse"><stop stop-color="#2563EB"/><stop offset="1" stop-color="#06B6D4"/></linearGradient></defs>' +
      '<path d="M18 2.5L31 10V26L18 33.5L5 26V10L18 2.5Z" stroke="url(#kLogoGrad)" stroke-width="2.6" stroke-linejoin="round"/>' +
      '<path d="M13 10.5V25.5M23.5 11.5L15.5 18L23.5 24.5" stroke="url(#kLogoGrad)" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>' +
      '<circle cx="13" cy="12" r="2" fill="#2563EB"/>' +
      '<circle cx="13" cy="24" r="2" fill="#2563EB"/>' +
      '<circle cx="15.5" cy="18" r="2.1" fill="#06B6D4"/>' +
      '<circle cx="23.5" cy="11.5" r="2" fill="#22D3EE"/>' +
      '<circle cx="23.5" cy="24.5" r="2" fill="#06B6D4"/>' +
    "</svg>";

  var ICONS = {
    home: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/></svg>',
    offeryatra: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>',
    codedisha: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>',
    naukrineev: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="9"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/></svg>',
    prayasmantra: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8"><polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/><polyline points="17 6 23 6 23 12"/></svg>',
    subjects: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="4" y="4" width="16" height="16" rx="2"/><line x1="9" y1="9" x2="15" y2="9"/><line x1="9" y1="13" x2="15" y2="13"/><line x1="9" y1="17" x2="12" y2="17"/></svg>',
    placements: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 3v6m0 0l-6 4m6-4l6 4M6 13v4m12-4v4"/><circle cx="12" cy="3" r="1.5"/><circle cx="6" cy="19" r="1.5"/><circle cx="18" cy="19" r="1.5"/></svg>',
    opensource: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="6" cy="6" r="3"/><circle cx="18" cy="18" r="3"/><path d="M8.5 8.5L15.5 15.5M6 9v9a3 3 0 0 0 3 3h6"/></svg>'
  };

  var CRUMB_LABELS = {
    home: "Dashboard",
    offeryatra: "OfferYatra / College Roadmap",
    codedisha: "CodeDisha / DSA & Quant Practice",
    naukrineev: "Naukrineev / Off-Campus Opportunities",
    prayasmantra: "PrayasMantra / Job Switch & 0\u201310 YOE",
    subjects: "CS Core & System Design",
    placements: "Placement Hierarchy & Weights",
    opensource: "Open Source Contribution Hub"
  };

  function mountChrome(activePageId) {
    var headerHost = document.getElementById("siteChromeTop");
    var footerHost = document.getElementById("siteChromeFooter");
    var mainEl = document.querySelector("main.main-container");
    if (!headerHost || !mainEl) return;

    var tabParam = getQueryParam("tab");
    var isLinksTab = activePageId === "codedisha" && tabParam === "links";
    var crumbText = CRUMB_LABELS[activePageId] || "Workspace";

    var sidebarHtml =
      '<aside class="sidebar" id="appSidebar" aria-label="Workspace Navigation">' +
        '<div class="sidebar-brand">' +
          '<a href="index.html" class="brand-link">' + LOGO_SVG + '<span class="brand-wordmark">Kaushal<span>Ops</span></span></a>' +
          '<button class="mobile-menu-btn" id="closeSidebarBtn" aria-label="Close menu" style="width:28px;height:28px;">&times;</button>' +
        "</div>" +
        '<div class="sidebar-scroll">' +
          '<div class="sidebar-group-label">Prep</div>' +
          '<a class="side-link ' + (activePageId === "home" ? "active" : "") + '" href="index.html"><span class="side-link-main">' + ICONS.home + '<span>Dashboard</span></span></a>' +
          '<a class="side-link ' + (activePageId === "offeryatra" ? "active" : "") + '" href="offeryatra.html"><span class="side-link-main">' + ICONS.offeryatra + '<span>OfferYatra</span></span><span class="side-count">Sem 1\u20138</span></a>' +
          '<a class="side-link ' + (activePageId === "codedisha" && !isLinksTab ? "active" : "") + '" href="codedisha.html"><span class="side-link-main">' + ICONS.codedisha + '<span>CodeDisha</span></span><span class="side-count">20 DSA</span></a>' +
          '<a class="side-link side-sublink ' + (isLinksTab ? "active" : "") + '" href="codedisha.html?tab=links"><span>Quant &amp; 25 Links</span></a>' +
          '<div class="sidebar-group-label">Career</div>' +
          '<a class="side-link ' + (activePageId === "naukrineev" ? "active" : "") + '" href="naukrineev.html"><span class="side-link-main">' + ICONS.naukrineev + '<span>Naukrineev</span></span><span class="side-count">Off-Campus</span></a>' +
          '<a class="side-link ' + (activePageId === "prayasmantra" ? "active" : "") + '" href="prayasmantra.html"><span class="side-link-main">' + ICONS.prayasmantra + '<span>PrayasMantra</span></span><span class="side-count">0\u201310 YOE</span></a>' +
          '<div class="sidebar-group-label">Fundamentals</div>' +
          '<a class="side-link ' + (activePageId === "subjects" ? "active" : "") + '" href="subjects.html?id=os"><span class="side-link-main">' + ICONS.subjects + '<span>CS &amp; System Design</span></span><span class="side-count">6</span></a>' +
          '<a class="side-link ' + (activePageId === "placements" ? "active" : "") + '" href="placements.html"><span class="side-link-main">' + ICONS.placements + '<span>Placement Tree</span></span></a>' +
          '<a class="side-link ' + (activePageId === "opensource" ? "active" : "") + '" href="opensource.html"><span class="side-link-main">' + ICONS.opensource + '<span>Open Source</span></span></a>' +
        "</div>" +
        '<div class="sidebar-footer">' +
          '<button class="side-link" id="sidebarThemeBtn" style="width:100%;border:1px solid var(--border-subtle);background:var(--bg-surface);"><span class="side-link-main"><span id="sideThemeLabel">Switch to Day Mode</span></span></button>' +
          '<div class="small muted" style="padding:2px 6px;font-size:0.72rem;">December Winter &middot; Local Build</div>' +
        "</div>" +
      "</aside>" +
      '<div class="sidebar-backdrop" id="sidebarBackdrop"></div>';

    var topbarHtml =
      '<header class="topbar" id="topbar">' +
        '<div class="topbar-left">' +
          '<button class="mobile-menu-btn" id="mobileMenuBtn" aria-label="Open menu">' +
            '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 7h16M4 12h16M4 17h16" stroke-linecap="round"/></svg>' +
          "</button>" +
          '<div class="breadcrumb-trail"><span>KaushalOps</span><span>/</span><strong>' + escapeHtml(crumbText) + "</strong></div>" +
        "</div>" +
        '<div class="topbar-actions">' +
          '<button class="icon-pill" id="openSearchBtn" title="Search (Ctrl + K)">' +
            '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5" stroke-linecap="round"/></svg>' +
            '<span class="hide-sm">Search</span><kbd class="hide-md">Ctrl K</kbd>' +
          "</button>" +
          '<span class="icon-pill hide-sm" id="topbarProgressBadge">0 Done</span>' +
          '<button class="theme-toggle" id="themeToggleBtn" aria-label="Toggle Day and Night mode">' +
            '<span class="theme-icon-day" aria-hidden="true">&#9728;</span>' +
            '<span class="theme-icon-night" aria-hidden="true">&#9790;</span>' +
            '<span class="theme-label hide-sm" id="themeLabel">Night</span>' +
          "</button>" +
          '<a class="btn btn-primary btn-sm hide-sm" href="offeryatra.html?year=year2&sem=3">Sem 3 Plan &rarr;</a>' +
        "</div>" +
      "</header>";

    var searchModalHtml =
      '<div class="modal-backdrop" id="searchModal" hidden role="dialog" aria-modal="true" aria-labelledby="searchInput">' +
        '<div class="modal-card">' +
          '<div class="search-bar-wrap">' +
            '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5" stroke-linecap="round"/></svg>' +
            '<input type="text" id="searchInput" placeholder="Search Sem 3, OfferYatra, CodeDisha, Naukrineev, PrayasMantra, OS, GenAI..." autocomplete="off" />' +
            '<button class="close-btn" id="closeSearchBtn" aria-label="Close search">&times;</button>' +
          "</div>" +
          '<div class="search-results" id="searchResults"></div>' +
        "</div>" +
      "</div>";

    var shell = document.createElement("div");
    shell.className = "app-shell";
    shell.innerHTML = sidebarHtml + '<div class="shell-main" id="shellMainMount">' + topbarHtml + "</div>";

    headerHost.innerHTML = searchModalHtml;
    mainEl.parentNode.insertBefore(shell, mainEl);

    var shellMain = document.getElementById("shellMainMount");
    shellMain.appendChild(mainEl);

    if (footerHost) {
      footerHost.innerHTML =
        '<footer class="site-footer"><div class="footer-inner"><div><strong>KaushalOps</strong> &middot; OfferYatra &middot; CodeDisha &middot; Naukrineev &middot; PrayasMantra</div><div class="footer-stats" id="footerProgressStats"></div></div></footer>';
      shellMain.appendChild(footerHost);
    }

    setTheme(getTheme());
    updateFooterStats();
    bindChromeEvents();
  }

  function renderSearchHits(query) {
    var box = document.getElementById("searchResults");
    if (!box) return;
    var q = query.trim().toLowerCase();
    var CA = window.CAMPUS_ATLAS || {};
    var hits = [];

    if (!q) {
      hits = [
        { type: "OfferYatra", title: "3rd Semester Roadmap (Year 2 Start)", href: "offeryatra.html?year=year2&sem=3" },
        { type: "CodeDisha", title: "DSA Practice Table & Ready-to-Visit Links", href: "codedisha.html" },
        { type: "Naukrineev", title: "Off-Campus Referrals, Hackathons & Startup Portals", href: "naukrineev.html" },
        { type: "PrayasMantra", title: "Job Switch & 0\u201310 YOE Role Matrix (SWE, AI, GenAI, FDE)", href: "prayasmantra.html" },
        { type: "CS & Design", title: "Operating Systems, DBMS, CN, OOPs, LLD & HLD", href: "subjects.html?id=os" },
        { type: "Placements", title: "Product vs Startup vs Service Weightage Tree", href: "placements.html" }
      ];
    } else {
      [
        { type: "Page", title: "OfferYatra \u2014 College Student Year 1\u20134 & Semester 1\u20138", href: "offeryatra.html", keys: "offeryatra college semester 1st 2nd 3rd 4th year sem" },
        { type: "Page", title: "CodeDisha \u2014 Coding Practice, DSA Bank & Quant Links", href: "codedisha.html", keys: "codedisha dsa quant aptitude leetcode striver practice" },
        { type: "Page", title: "Naukrineev \u2014 Off-Campus Opportunities & Referrals", href: "naukrineev.html", keys: "naukrineev offcampus off campus referral cold email hackathon startup" },
        { type: "Page", title: "PrayasMantra \u2014 Job Switch & Career Growth (0\u201310 YOE)", href: "prayasmantra.html", keys: "prayasmantra switch job hike notice period 0-3 5-10 yoe" }
      ].forEach(function (p) {
        if ((p.title + " " + p.keys).toLowerCase().indexOf(q) !== -1) hits.push(p);
      });

      for (var s = 1; s <= 8; s++) {
        var yr = s <= 2 ? "year1" : s <= 4 ? "year2" : s <= 6 ? "year3" : "year4";
        if (("sem " + s + " semester " + s).indexOf(q) !== -1) {
          hits.push({ type: "OfferYatra", title: "Semester " + s + " Study Plan", href: "offeryatra.html?year=" + yr + "&sem=" + s });
        }
      }

      if (CA.SUBJECTS) {
        CA.SUBJECTS.forEach(function (subj) {
          if ((subj.name + " " + subj.tagline).toLowerCase().indexOf(q) !== -1) {
            hits.push({ type: "CS & Design", title: subj.name, href: "subjects.html?id=" + subj.id });
          }
          subj.topics.forEach(function (tp) {
            if ((tp.title + " " + tp.summary).toLowerCase().indexOf(q) !== -1) {
              hits.push({ type: subj.shortName, title: tp.title, href: "subjects.html?id=" + subj.id + "&page=2" });
            }
          });
        });
      }

      if (CA.ROLES) {
        CA.ROLES.forEach(function (r) {
          if ((r.name + " " + r.category + " " + r.analogy).toLowerCase().indexOf(q) !== -1) {
            hits.push({ type: "PrayasMantra Role", title: r.name + " (0\u201310 YOE)", href: "prayasmantra.html?role=" + r.id });
          }
        });
      }

      if (CA.DSA_QUESTIONS) {
        CA.DSA_QUESTIONS.forEach(function (d) {
          if ((d.title + " " + d.topic + " " + d.companies.join(" ")).toLowerCase().indexOf(q) !== -1) {
            hits.push({ type: "CodeDisha DSA", title: d.title + " (" + d.difficulty + ")", href: "codedisha.html?q=" + encodeURIComponent(d.title) });
          }
        });
      }

      if (CA.RESOURCES && CA.RESOURCES.links) {
        CA.RESOURCES.links.forEach(function (l) {
          if ((l.name + " " + l.category + " " + l.desc).toLowerCase().indexOf(q) !== -1) {
            hits.push({ type: "Practice Link", title: l.name + " \u2014 " + l.category, href: "codedisha.html?tab=links&cat=" + encodeURIComponent(l.category) });
          }
        });
      }
    }

    if (hits.length === 0) {
      box.innerHTML = '<div class="small muted">No matches for "' + escapeHtml(query) + '". Try "Sem 3", "OfferYatra", "CodeDisha", "Naukrineev", "PrayasMantra", or "GenAI".</div>';
      return;
    }

    box.innerHTML = hits.slice(0, 12).map(function (h) {
      return '<a class="search-hit" href="' + h.href + '"><span class="badge badge-accent">' + escapeHtml(h.type) + '</span><div class="small" style="font-weight:600;margin-top:4px;color:var(--text-primary);">' + escapeHtml(h.title) + "</div></a>";
    }).join("");
  }

  function bindChromeEvents() {
    function toggleTheme() { setTheme(getTheme() === "night" ? "day" : "night"); }
    var themeBtn = document.getElementById("themeToggleBtn");
    var sideThemeBtn = document.getElementById("sidebarThemeBtn");
    if (themeBtn) themeBtn.addEventListener("click", toggleTheme);
    if (sideThemeBtn) sideThemeBtn.addEventListener("click", toggleTheme);

    var sidebar = document.getElementById("appSidebar");
    var backdrop = document.getElementById("sidebarBackdrop");
    var menuBtn = document.getElementById("mobileMenuBtn");
    var closeSideBtn = document.getElementById("closeSidebarBtn");
    function setSidebar(open) {
      if (sidebar) sidebar.classList.toggle("open", open);
      if (backdrop) backdrop.classList.toggle("open", open);
    }
    if (menuBtn) menuBtn.addEventListener("click", function () { setSidebar(true); });
    if (closeSideBtn) closeSideBtn.addEventListener("click", function () { setSidebar(false); });
    if (backdrop) backdrop.addEventListener("click", function () { setSidebar(false); });

    var openSearch = document.getElementById("openSearchBtn");
    var closeSearch = document.getElementById("closeSearchBtn");
    var modal = document.getElementById("searchModal");
    var input = document.getElementById("searchInput");

    function showSearch() {
      if (!modal || !input) return;
      modal.hidden = false;
      input.value = "";
      renderSearchHits("");
      setTimeout(function () { input.focus(); }, 25);
    }

    if (openSearch) openSearch.addEventListener("click", showSearch);
    if (closeSearch) closeSearch.addEventListener("click", function () { if (modal) modal.hidden = true; });
    if (modal) modal.addEventListener("click", function (e) { if (e.target === modal) modal.hidden = true; });
    if (input) input.addEventListener("input", function (e) { renderSearchHits(e.target.value); });

    document.addEventListener("keydown", function (e) {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        showSearch();
      } else if (e.key === "Escape" && modal && !modal.hidden) {
        modal.hidden = true;
      }
    });
  }

  window.KaushalShell = {
    state: state,
    saveState: saveState,
    escapeHtml: escapeHtml,
    getQueryParam: getQueryParam,
    getYearObj: getYearObj,
    getTrackObj: getTrackObj,
    toggleCompleted: toggleCompleted,
    renderPaginationBar: renderPaginationBar,
    mountChrome: mountChrome
  };
})();
