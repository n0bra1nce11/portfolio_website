/* =========================================================
   PORTFOLIO SCRIPT
   Safe on both index.html and writeups.html (every init
   guards missing DOM nodes).
   ========================================================= */

const CASE_STUDIES = {
  localops: {
    meta: 'Case Study · v1.0.0 Release · Linux Tool',
    title: 'LocalOps - Local-First Linux Operations Dashboard',
    repo: 'https://github.com/n0bra1nce11/LocalOps',
    images: [
      {
        src: 'assets/projects/localops-overview.png',
        alt: 'LocalOps Overview dashboard showing CPU cores, memory, disk, and service status',
        caption: 'Overview - live CPU, memory, disk, alerts & status (sanitized lab capture)',
      },
      {
        src: 'assets/projects/localops-ports.png',
        alt: 'LocalOps Ports page showing listening port baseline and local socket inventory',
        caption: 'Ports - baseline change detection & loopback vs non-loopback sockets',
      },
      {
        src: 'assets/projects/localops-system.png',
        alt: 'LocalOps System page showing per-core CPU, memory, host metadata, and sensors',
        caption: 'System - per-core CPU, host metadata & hardware sensors',
      },
    ],
    sections: [
      {
        heading: 'Overview',
        body: 'Monitors ports, processes, systemd services, Docker containers, storage, and network activity for Kali and Debian-based machines from one browser tab on 127.0.0.1:9876 - with local history, change tracking, and zero cloud account or external telemetry.',
      },
      {
        heading: 'Observability & Security Design',
        bullets: [
          'Port baselines and new TCP/UDP binding detection (confirmed after two 15s observations).',
          'Opt-in disk (90%/85% hysteresis), failed-service, and unhealthy-container alerts plus a "What changed?" timeline.',
          'Runs unprivileged, refuses non-loopback bindings, and stores credentials in mode-protected local state.',
          'Management actions (SIGTERM via pidfd, Docker/systemd start/stop/restart) are off by default behind mode-0600 TOML allowlists and typed confirmation.',
        ],
      },
      {
        heading: 'Verification (v1.0.0)',
        bullets: [
          'Passed Go tests, Vitest (90/90), Playwright E2E (7/7), disposable install smoke tests, and hosted CI verify job.',
          'Recorded 0.300% of one core and 21.16 MiB sampled peak backend RSS in a 60s idle check (122 ms cold authenticated render).',
          'Published source-paired Linux amd64 release with SHA256 checksums, threat model, and GPL-3.0-only license.',
        ],
      },
    ],
  },
  wazuh: {
    meta: 'Featured Case Study · Blue Team / SIEM',
    title: 'Wazuh SIEM Deployment',
    repo: 'https://github.com/n0bra1nce11/customize_wazuh_siem',
    sections: [
      {
        heading: 'Goal',
        body: 'Build a hands-on SIEM deployment capable of monitoring mixed Linux and Windows endpoints, detecting unauthorized changes and vulnerabilities, and automating containment.',
      },
      {
        heading: 'What Was Configured',
        bullets: [
          'Enrolled Linux and Windows agents back to a centralized Wazuh Manager.',
          'Enabled File Integrity Monitoring (FIM) on sensitive system paths.',
          'Activated Vulnerability Detection and Security Configuration Assessment (SCA).',
          'Configured Active Response rules to move beyond passive alerting.',
        ],
      },
      {
        heading: 'Why It Matters',
        body: 'Directly informed SIEM/SOC proof-of-concept assessments and sharpens how offensive findings get translated into practical detections and response workflows.',
      },
    ],
  },
  c2: {
    meta: 'Case Study · Offense / Red Team',
    title: 'Command & Control Framework',
    repo: 'https://github.com/n0bra1nce11/discord_c2',
    sections: [
      {
        heading: 'Goal',
        body: 'Prototype a lightweight command-and-control channel in a controlled lab to understand how post-exploitation infrastructure operates and what defenders can detect.',
      },
      {
        heading: 'Approach',
        bullets: [
          'Built remote command execution workflows in Python inside an isolated environment.',
          'Studied beaconing cadence, payload handling, and session management.',
          'Demonstrated live during TechX Softwarica 2025 alongside a real-time CTF platform.',
        ],
      },
      {
        heading: 'Defensive Takeaway',
        body: 'Building the attacker side clarified outbound traffic anomalies, process-execution telemetry, and what logs matter most during incident triage.',
      },
    ],
  },
  ajax: {
    meta: 'Case Study · Adversary Emulation',
    title: 'Ajax Security Team (MITRE ATT&CK G0130)',
    repo: 'https://github.com/n0bra1nce11/Ajax-Security-Team---MITRE-ATT-CK-G0130',
    sections: [
      {
        heading: 'Goal',
        body: 'Emulate documented techniques attributed to Ajax Security Team (MITRE ATT&CK Group G0130) inside a fully isolated virtual lab.',
      },
      {
        heading: 'Execution',
        bullets: [
          'Executed TTP workflows against a simulated corporate endpoint with zero external exposure.',
          'Mapped each simulated action back to its corresponding MITRE ATT&CK tactic and technique.',
          'Documented artifacts and observations for repeatable purple-team study.',
        ],
      },
      {
        heading: 'Outcome',
        body: 'Creates a concrete bridge between threat intelligence profiles, hands-on simulation, and detection/audit planning.',
      },
    ],
  },
  'w-hackastra': {
    meta: 'Research Note Outline · Web · Draft',
    title: 'HackAstra 2026 - Web Exploitation Chain',
    repo: 'https://github.com/n0bra1nce11',
    repoLabel: 'GitHub Profile',
    sections: [
      {
        heading: 'Status',
        body: 'Full markdown writeup is currently being formatted. Outline of what will be published:',
      },
      {
        heading: 'Planned Sections',
        bullets: [
          'Reconnaissance and discovering the initial access control weakness.',
          'Chaining authentication bypass with an IDOR vulnerability.',
          'Root-cause analysis and remediation pattern for defenders.',
        ],
      },
    ],
  },
  'w-logpoint': {
    meta: 'Research Note Outline · SIEM · Draft',
    title: 'IEEE LogPoint CTF - SIEM Log Triage',
    repo: 'https://github.com/n0bra1nce11',
    repoLabel: 'GitHub Profile',
    sections: [
      {
        heading: 'Status',
        body: 'Full markdown writeup is currently being formatted. Outline of what will be published:',
      },
      {
        heading: 'Planned Sections',
        bullets: [
          'Filtering high-volume Wazuh alert queues under competition time limits.',
          'Separating background noise from genuine indicators of compromise.',
          'Timeline reconstruction checklist for blue-team CTFs.',
        ],
      },
    ],
  },
  'w-owasp': {
    meta: 'Research Note Outline · Crypto · Draft',
    title: 'OWASP Nepal Challenge - Crypto Puzzle',
    repo: 'https://github.com/n0bra1nce11',
    repoLabel: 'GitHub Profile',
    sections: [
      {
        heading: 'Status',
        body: 'Full markdown writeup is currently being formatted. Outline of what will be published:',
      },
      {
        heading: 'Planned Sections',
        bullets: [
          'Inspecting the custom cipher construction and spotting the weak KDF.',
          'Recovering key material programmatically.',
          'Lessons on using vetted primitives instead of rolling custom crypto.',
        ],
      },
    ],
  },
  'w-softwarica': {
    meta: 'Research Note Outline · Reversing · Draft',
    title: 'Softwarica CTF 2024 - Packed Binary',
    repo: 'https://github.com/n0bra1nce11',
    repoLabel: 'GitHub Profile',
    sections: [
      {
        heading: 'Status',
        body: 'Full markdown writeup is currently being formatted. Outline of what will be published:',
      },
      {
        heading: 'Planned Sections',
        bullets: [
          'Initial static triage and identifying packing on a stripped ELF.',
          'Unpacking and locating the win-condition branch.',
          'Extracting the expected input / flag cleanly.',
        ],
      },
    ],
  },
};

/* ---------- Theme toggle (fixed + localStorage) ---------- */
function setTheme(mode) {
  const root = document.documentElement;
  const toggleBtn = document.getElementById('themeToggle');
  root.setAttribute('data-theme', mode);
  try { localStorage.setItem('portfolio-theme', mode); } catch (e) {}
  if (toggleBtn) toggleBtn.setAttribute('aria-pressed', String(mode === 'dark'));
}

function initThemeToggle() {
  const toggleBtn = document.getElementById('themeToggle');
  const root = document.documentElement;
  let stored = null;
  try { stored = localStorage.getItem('portfolio-theme'); } catch (e) {}
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  const initial = stored || root.getAttribute('data-theme') || (prefersDark ? 'dark' : 'light');
  setTheme(initial);

  if (!toggleBtn) return;
  toggleBtn.addEventListener('click', () => {
    const current = root.getAttribute('data-theme') || 'light';
    setTheme(current === 'dark' ? 'light' : 'dark');
  });
}

/* ---------- Mobile nav ---------- */
function initMobileNav() {
  const burger = document.getElementById('navBurger');
  const nav = document.getElementById('navMenu');
  if (!burger || !nav) return;

  burger.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('is-open');
    burger.classList.toggle('is-open', isOpen);
    burger.setAttribute('aria-expanded', String(isOpen));
    burger.setAttribute('aria-label', isOpen ? 'Close navigation menu' : 'Open navigation menu');
    document.body.classList.toggle('no-scroll', isOpen);
  });

  nav.querySelectorAll('.navbar__link').forEach((link) => {
    link.addEventListener('click', () => {
      nav.classList.remove('is-open');
      burger.classList.remove('is-open');
      burger.setAttribute('aria-expanded', 'false');
      document.body.classList.remove('no-scroll');
    });
  });
}

/* ---------- Navbar scroll state ---------- */
function initNavbarScrollState() {
  const navbar = document.getElementById('navbar');
  if (!navbar) return;
  const onScroll = () => navbar.classList.toggle('is-scrolled', window.scrollY > 36);
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
}

/* ---------- Scroll spy ---------- */
function initScrollSpy() {
  const links = Array.from(document.querySelectorAll('[data-nav]'));
  const sections = links
    .map((link) => document.querySelector(link.getAttribute('href')))
    .filter(Boolean);
  if (!sections.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const id = '#' + entry.target.id;
        links.forEach((link) => {
          link.classList.toggle('is-active', link.getAttribute('href') === id);
        });
      });
    },
    { rootMargin: '-40% 0px -55% 0px', threshold: 0 }
  );
  sections.forEach((section) => observer.observe(section));
}

/* ---------- Smooth scrolling with navbar offset ---------- */
function initSmoothScroll() {
  const navbar = document.getElementById('navbar');
  const offset = navbar ? navbar.offsetHeight : 0;

  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', (e) => {
      const targetId = anchor.getAttribute('href');
      if (targetId.length < 2) return;
      const target = document.querySelector(targetId);
      if (!target) return;
      e.preventDefault();
      const top = target.getBoundingClientRect().top + window.scrollY - offset + 1;
      window.scrollTo({ top, behavior: 'smooth' });
    });
  });
}

/* ---------- Reveal-on-scroll ---------- */
function initRevealAnimations() {
  const items = document.querySelectorAll('.reveal');
  if (!items.length) return;
  if (!('IntersectionObserver' in window)) {
    items.forEach((el) => el.classList.add('is-visible'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
          setTimeout(() => entry.target.classList.add('is-visible'), (index % 5) * 45);
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.08, rootMargin: '0px 0px -24px 0px' }
  );
  items.forEach((item) => observer.observe(item));
}

/* ---------- Dossier live clock (Kathmandu NPT) ---------- */
function initDossierClock() {
  const clock = document.getElementById('dossierClock');
  if (!clock) return;

  function tick() {
    try {
      clock.textContent = new Intl.DateTimeFormat('en-GB', {
        timeZone: 'Asia/Kathmandu',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: false,
      }).format(new Date());
    } catch (e) {
      clock.textContent = new Date().toLocaleTimeString('en-GB', { hour12: false });
    }
  }
  tick();
  setInterval(tick, 1000);
}

/* ---------- Dossier photo ASCII / Sigil swap ---------- */
function initPhotoToggle() {
  const photo = document.getElementById('dossierPhoto');
  const btn = document.getElementById('photoToggle');
  const label = document.getElementById('photoLabel');
  if (!photo || !btn) return;

  const swap = () => {
    const isSigil = photo.classList.toggle('is-sigil');
    if (label) label.textContent = isSigil ? 'PHOTO ID · SIGIL' : 'PHOTO ID · ASCII';
  };
  btn.addEventListener('click', swap);
  photo.addEventListener('click', swap);
  photo.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      swap();
    }
  });
}

/* ---------- Stat counters ---------- */
function initStatCounters() {
  const counters = document.querySelectorAll('[data-count]');
  if (!counters.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        animateCounter(entry.target);
        observer.unobserve(entry.target);
      });
    },
    { threshold: 0.4 }
  );
  counters.forEach((counter) => observer.observe(counter));

  function animateCounter(el) {
    const target = parseInt(el.getAttribute('data-count'), 10);
    const suffix = el.getAttribute('data-suffix') || '';
    const duration = 900;
    const start = performance.now();

    function frame(now) {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = Math.floor(eased * target) + suffix;
      if (progress < 1) requestAnimationFrame(frame);
      else el.textContent = target + suffix;
    }
    requestAnimationFrame(frame);
  }
}

/* ---------- Offense / Defense / GRC triad tabs ---------- */
function initTriadTabs() {
  const widget = document.getElementById('triadWidget');
  if (!widget) return;
  const tabs = widget.querySelectorAll('[data-triad]');
  const panels = widget.querySelectorAll('[data-triad-panel]');

  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const key = tab.getAttribute('data-triad');
      tabs.forEach((t) => {
        const active = t === tab;
        t.classList.toggle('is-active', active);
        t.setAttribute('aria-selected', String(active));
      });
      panels.forEach((p) => {
        p.classList.toggle('is-active', p.getAttribute('data-triad-panel') === key);
      });
    });
  });
}

/* ---------- Project / Writeup filtering (counts + URL sync) ---------- */
function initProjectFilter() {
  const buttons = Array.from(document.querySelectorAll('.filter-btn'));
  const cards = Array.from(document.querySelectorAll('.project-card'));
  if (!buttons.length || !cards.length) return;

  // Add live count badges to every filter button
  buttons.forEach((btn) => {
    const filter = btn.getAttribute('data-filter');
    const count = filter === 'all'
      ? cards.length
      : cards.filter((c) => c.getAttribute('data-category') === filter).length;
    if (!btn.querySelector('.filter-count')) {
      const span = document.createElement('span');
      span.className = 'filter-count';
      span.textContent = `(${count})`;
      btn.appendChild(span);
    }
  });

  function applyFilter(filter, syncUrl) {
    const valid = buttons.some((b) => b.getAttribute('data-filter') === filter) ? filter : 'all';
    buttons.forEach((b) => b.classList.toggle('is-active', b.getAttribute('data-filter') === valid));
    cards.forEach((card) => {
      const matches = valid === 'all' || card.getAttribute('data-category') === valid;
      card.classList.toggle('is-hidden', !matches);
      if (card.classList.contains('project-card--featured')) {
        card.classList.toggle('is-filtered', valid !== 'all');
      }
    });

    if (syncUrl && window.history && window.history.replaceState) {
      const url = new URL(window.location.href);
      if (valid === 'all') url.searchParams.delete('filter');
      else url.searchParams.set('filter', valid);
      window.history.replaceState(null, '', url.pathname + url.search + url.hash);
    }
  }

  buttons.forEach((btn) => {
    btn.addEventListener('click', () => {
      applyFilter(btn.getAttribute('data-filter'), true);
    });
  });

  // Restore initial filter from ?filter=... (if present)
  try {
    const params = new URLSearchParams(window.location.search);
    const initial = params.get('filter');
    if (initial) applyFilter(initial, false);
  } catch (e) {}
}

/* ---------- Case study / outline modal ---------- */
let openCaseStudyFn = null;

function initCaseModal() {
  const backdrop = document.getElementById('caseBackdrop');
  const metaEl = document.getElementById('caseMeta');
  const bodyEl = document.getElementById('caseBody');
  const repoEl = document.getElementById('caseRepoLink');
  const closeBtn = document.getElementById('caseClose');
  const doneBtn = document.getElementById('caseDoneBtn');
  if (!backdrop || !bodyEl) return;

  const close = () => {
    backdrop.classList.remove('is-open');
    backdrop.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('no-scroll');
  };

  const open = (id) => {
    const data = CASE_STUDIES[id];
    if (!data) return;
    metaEl.textContent = data.meta;
    repoEl.href = data.repo;
    repoEl.innerHTML = (data.repoLabel || 'View on GitHub') + ' &#8599;';

    const galleryHtml = Array.isArray(data.images) && data.images.length
      ? `<div class="case-gallery"><h4 style="font-family:var(--font-mono);font-size:0.72rem;font-weight:700;text-transform:uppercase;letter-spacing:0.09em;color:var(--accent-text);margin:0;">Screenshots (click to enlarge)</h4><div class="case-gallery__grid">${data.images.map((img) =>
          `<figure class="case-gallery__item"><a href="${img.src}" target="_blank" rel="noopener noreferrer"><img src="${img.src}" alt="${img.alt}" loading="lazy"></a><figcaption class="case-gallery__caption">${img.caption}</figcaption></figure>`
        ).join('')}</div></div>`
      : '';

    const html = [
      `<h3 class="case-modal__title" id="caseTitle">${data.title}</h3>`,
      galleryHtml,
      ...data.sections.map((s) => {
        if (s.bullets) {
          const li = s.bullets.map((b) => `<li>${b}</li>`).join('');
          return `<div class="case-modal__section"><h4>${s.heading}</h4><ul>${li}</ul></div>`;
        }
        return `<div class="case-modal__section"><h4>${s.heading}</h4><p>${s.body}</p></div>`;
      }),
    ].join('');

    bodyEl.innerHTML = html;
    backdrop.classList.add('is-open');
    backdrop.setAttribute('aria-hidden', 'false');
    document.body.classList.add('no-scroll');
    if (closeBtn) closeBtn.focus();
  };

  openCaseStudyFn = open;

  document.querySelectorAll('[data-case]').forEach((trigger) => {
    trigger.addEventListener('click', () => open(trigger.getAttribute('data-case')));
  });

  if (closeBtn) closeBtn.addEventListener('click', close);
  if (doneBtn) doneBtn.addEventListener('click', close);
  backdrop.addEventListener('click', (e) => {
    if (e.target === backdrop) close();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && backdrop.classList.contains('is-open')) close();
  });
}

/* ---------- Copy email ---------- */
function initCopyEmail() {
  const btn = document.getElementById('copyEmailBtn');
  if (!btn) return;
  btn.addEventListener('click', () => copyText(btn.getAttribute('data-copy'), 'Email copied to clipboard'));
}

function copyText(value, successMsg) {
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(value).then(
      () => showToast(successMsg),
      () => showToast(value)
    );
  } else {
    showToast(value);
  }
}

/* ---------- Command Palette (Ctrl+K) ---------- */
function initCommandPalette() {
  const backdrop = document.getElementById('cmdBackdrop');
  const input = document.getElementById('cmdInput');
  const list = document.getElementById('cmdList');
  const output = document.getElementById('cmdOutput');
  const openBtn = document.getElementById('cmdOpenBtn');
  if (!backdrop || !input || !list) return;

  const isWriteups = window.location.pathname.endsWith('writeups.html');
  const isErrorPage = Boolean(document.getElementById('missingPath'));
  const navPrefix = (isWriteups || isErrorPage) ? '/index.html' : '';

  const commands = [
    { group: 'Navigate', label: 'About', hint: '#about', run: () => go(`${navPrefix}#about`) },
    { group: 'Navigate', label: 'Security Domains & Triad', hint: '#domains', run: () => go(`${navPrefix}#domains`) },
    { group: 'Navigate', label: 'Experience & Speaking', hint: '#experience', run: () => go(`${navPrefix}#experience`) },
    { group: 'Navigate', label: 'Projects & Case Studies', hint: '#projects', run: () => go(`${navPrefix}#projects`) },
    { group: 'Navigate', label: 'Achievements', hint: '#achievements', run: () => go(`${navPrefix}#achievements`) },
    { group: 'Navigate', label: 'Certifications & Labs', hint: '#certifications', run: () => go(`${navPrefix}#certifications`) },
    { group: 'Navigate', label: 'Writeups Page', hint: 'writeups.html', run: () => go('/writeups.html') },
    { group: 'Navigate', label: 'Contact', hint: '#contact', run: () => go(`${navPrefix}#contact`) },

    { group: 'Actions', label: 'Download CV (PDF)', hint: 'assets/', run: () => { go('/assets/Aayush_Shrestha_CV.pdf'); close(); } },
    { group: 'Actions', label: 'Copy Email Address', hint: 'clipboard', run: () => { copyText('www.aayushng@gmail.com', 'Email copied: www.aayushng@gmail.com'); close(); } },
    { group: 'Actions', label: 'Open LocalOps v1.0.0 Case Study', hint: 'modal', run: () => { close(); if (!isWriteups && !isErrorPage && openCaseStudyFn) openCaseStudyFn('localops'); else go('/index.html#projects'); } },
    { group: 'Actions', label: 'Open Wazuh SIEM Case Study', hint: 'modal', run: () => { close(); if (!isWriteups && !isErrorPage && openCaseStudyFn) openCaseStudyFn('wazuh'); else go('/index.html#projects'); } },
    { group: 'Actions', label: 'Toggle Light / Dark Theme', hint: 'theme', run: () => { const cur = document.documentElement.getAttribute('data-theme') || 'light'; setTheme(cur === 'dark' ? 'light' : 'dark'); showToast(`Switched to ${cur === 'dark' ? 'light' : 'dark'} mode`); close(); } },
    { group: 'Actions', label: 'Open GitHub Profile', hint: 'external', run: () => { window.open('https://github.com/n0bra1nce11', '_blank', 'noopener,noreferrer'); close(); } },
    { group: 'Actions', label: 'View security.txt', hint: '.well-known', run: () => { go('/.well-known/security.txt'); close(); } },
  ];

  const shellOutputs = {
    help: 'Available commands:\n  <strong>whoami</strong>            print operator profile\n  <strong>ls</strong>                list interesting paths\n  <strong>cat /secret/falg</strong>  check the decoy\n  <strong>cat /secret/flag</strong>  if you know, you know\n  <strong>clear</strong>             clear output',
    whoami: 'potat0 - Aayush Shrestha\nSecurity Analyst | VAPT · Wazuh SIEM · ISO/IEC 27001:2022\nKathmandu, Nepal',
    ls: 'index.html   writeups.html   robots.txt\n.well-known/security.txt     secret/falg.txt   secret/???',
    'cat /secret/falg': 'no falg here  (nice try - check the spelling)',
    'cat /secret/falg.txt': 'no falg here  (nice try - check the spelling)',
    'cat /secret/flag': '<strong>aayush{r3c0n_b34ts_gu3ss1ng}</strong>\nWell played. Reach out: www.aayushng@gmail.com',
    'cat /secret/flag.txt': '<strong>aayush{r3c0n_b34ts_gu3ss1ng}</strong>\nWell played. Reach out: www.aayushng@gmail.com',
  };

  let filtered = commands.slice();
  let activeIndex = 0;

  function go(url) {
    close();
    if (url.startsWith('#')) {
      const target = document.querySelector(url);
      if (target) {
        const nav = document.getElementById('navbar');
        const offset = nav ? nav.offsetHeight : 0;
        window.scrollTo({ top: target.getBoundingClientRect().top + window.scrollY - offset + 1, behavior: 'smooth' });
        return;
      }
    }
    window.location.href = url;
  }

  function showOutput(html) {
    if (!output) return;
    if (!html) {
      output.classList.remove('is-visible');
      output.innerHTML = '';
      return;
    }
    output.innerHTML = html;
    output.classList.add('is-visible');
  }

  function escapeHtml(str) {
    return str.replace(/[&<>"']/g, (ch) => ({
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#39;',
    }[ch]));
  }

  function render() {
    const q = input.value.trim().toLowerCase();
    filtered = q
      ? commands.filter((c) => `${c.label} ${c.group} ${c.hint}`.toLowerCase().includes(q))
      : commands.slice();

    if (activeIndex >= filtered.length) activeIndex = 0;
    if (!filtered.length) {
      const hasShell = Object.prototype.hasOwnProperty.call(shellOutputs, q) || q === 'clear';
      list.innerHTML = hasShell
        ? `<div class="palette__empty">Press Enter to run "${escapeHtml(q)}"</div>`
        : `<div class="palette__empty">No matches. Press Enter to check recon commands, or type "help".</div>`;
      return;
    }

    let lastGroup = '';
    const html = [];
    filtered.forEach((cmd, idx) => {
      if (cmd.group !== lastGroup) {
        lastGroup = cmd.group;
        html.push(`<div class="palette__group">${lastGroup}</div>`);
      }
      html.push(
        `<button type="button" role="option" class="palette__item${idx === activeIndex ? ' is-active' : ''}" data-cmd-idx="${idx}">` +
        `<span>${cmd.label}</span>` +
        `<span class="palette__item-hint">${cmd.hint}</span>` +
        `</button>`
      );
    });
    list.innerHTML = html.join('');

    list.querySelectorAll('[data-cmd-idx]').forEach((el) => {
      el.addEventListener('click', () => {
        const idx = parseInt(el.getAttribute('data-cmd-idx'), 10);
        if (filtered[idx]) filtered[idx].run();
      });
    });
  }

  function open() {
    backdrop.classList.add('is-open');
    backdrop.setAttribute('aria-hidden', 'false');
    document.body.classList.add('no-scroll');
    input.value = '';
    activeIndex = 0;
    showOutput('');
    render();
    setTimeout(() => input.focus(), 10);
  }

  function close() {
    backdrop.classList.remove('is-open');
    backdrop.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('no-scroll');
  }

  if (openBtn) openBtn.addEventListener('click', open);
  document.querySelectorAll('[data-open-cmd]').forEach((el) => el.addEventListener('click', open));

  input.addEventListener('input', () => {
    activeIndex = 0;
    render();
  });

  input.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (filtered.length) activeIndex = (activeIndex + 1) % filtered.length;
      render();
      const activeEl = list.querySelector('.palette__item.is-active');
      if (activeEl) activeEl.scrollIntoView({ block: 'nearest' });
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (filtered.length) activeIndex = (activeIndex - 1 + filtered.length) % filtered.length;
      render();
      const activeEl = list.querySelector('.palette__item.is-active');
      if (activeEl) activeEl.scrollIntoView({ block: 'nearest' });
    } else if (e.key === 'Enter') {
      e.preventDefault();
      const raw = input.value.trim().toLowerCase();
      if (raw === 'clear') {
        showOutput('');
        input.value = '';
        render();
        return;
      }
      if (Object.prototype.hasOwnProperty.call(shellOutputs, raw)) {
        showOutput(shellOutputs[raw]);
        if (raw === 'cat /secret/flag' || raw === 'cat /secret/flag.txt') {
          showToast('Flag captured: aayush{r3c0n_b34ts_gu3ss1ng}');
        }
        return;
      }
      if (filtered[activeIndex]) {
        filtered[activeIndex].run();
      } else {
        showOutput(`command not found: ${escapeHtml(raw) || '(empty)'} - try <strong>help</strong>`);
      }
    }
  });

  backdrop.addEventListener('click', (e) => {
    if (e.target === backdrop) close();
  });

  document.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      if (backdrop.classList.contains('is-open')) close();
      else open();
    } else if (e.key === 'Escape' && backdrop.classList.contains('is-open')) {
      close();
    }
  });
}

/* ---------- Toast ---------- */
function showToast(message) {
  const toast = document.getElementById('toast');
  const toastMessage = document.getElementById('toastMessage');
  if (!toast || !toastMessage) return;
  toastMessage.textContent = message;
  toast.classList.add('is-visible');

  clearTimeout(showToast._timer);
  showToast._timer = setTimeout(() => toast.classList.remove('is-visible'), 4200);
}

function initToastClose() {
  const toast = document.getElementById('toast');
  const closeBtn = document.getElementById('toastClose');
  if (!toast || !closeBtn) return;
  closeBtn.addEventListener('click', () => toast.classList.remove('is-visible'));
}

/* ---------- Back to top ---------- */
function initBackToTop() {
  const btn = document.getElementById('backToTop');
  if (!btn) return;
  const onScroll = () => btn.classList.toggle('is-visible', window.scrollY > 360);
  window.addEventListener('scroll', onScroll, { passive: true });
  btn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
  onScroll();
}

/* ---------- Footer year ---------- */
function initFooterYear() {
  const el = document.getElementById('footerYear');
  if (el) el.textContent = new Date().getFullYear();
}

/* ---------- Scroll progress bar (2px Signal Crimson) ---------- */
function initScrollProgress() {
  const bar = document.getElementById('scrollProgress');
  if (!bar) return;
  const update = () => {
    const doc = document.documentElement;
    const max = doc.scrollHeight - window.innerHeight;
    const pct = max > 0 ? Math.min(100, Math.max(0, (window.scrollY / max) * 100)) : 0;
    bar.style.width = pct.toFixed(2) + '%';
  };
  window.addEventListener('scroll', update, { passive: true });
  window.addEventListener('resize', update, { passive: true });
  update();
}

/* ---------- Entry point ---------- */
document.addEventListener('DOMContentLoaded', () => {
  initThemeToggle();
  initMobileNav();
  initNavbarScrollState();
  initScrollProgress();
  initScrollSpy();
  initSmoothScroll();
  initRevealAnimations();
  initDossierClock();
  initPhotoToggle();
  initStatCounters();
  initTriadTabs();
  initProjectFilter();
  initCaseModal();
  initCopyEmail();
  initCommandPalette();
  initToastClose();
  initBackToTop();
  initFooterYear();
});
