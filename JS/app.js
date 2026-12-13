(function () {
  'use strict';

  const STORAGE_THEME = 'fun-kc-theme';
  const STORAGE_SIZE = 'fun-kc-text-large';
  const STORAGE_LANG = 'fun-kc-lang';

  const I18N = {
    en: {
      headerSub: 'Side Projects',
      navPortfolio: 'Portfolio',
      pageTitle: 'Side projects, <em>made just for fun.</em>',
      heroTagline: 'Minigames, web toys, and small browser experiments.',
      sectionIndex: '01 — PLAYGROUND',
      filterAll: 'ALL',
      filterMinigame: 'MINIGAMES',
      filterToy: 'WEB TOYS',
      filterTool: 'TOOLS',
      filterExperiment: 'EXPERIMENTS',
      randomBtn: '🎲 Surprise me',
      emptyMsg: 'Nothing in this shelf yet — check another category or try a random pick.',
      modalWipNote: 'This experiment is still on the workbench — check back soon.',
      modalCloseBtn: 'Back to Playground',
      ctaPlay: 'Play',
      ctaPreview: 'Preview',
      countLabel: (shown, total) => `${shown} of ${total}`,
      turnsLabel: (n) => `turns: ${n}`
    },
    zh: {
      headerSub: '實驗室',
      navPortfolio: '個人主頁',
      pageTitle: 'Side projects，<em>純粹為了好玩。</em>',
      heroTagline: '小遊戲、網頁玩具，以及各種在瀏覽器裡跑的小實驗。',
      sectionIndex: '01 — 遊樂場',
      filterAll: '全部',
      filterMinigame: '小遊戲',
      filterToy: '互動玩具',
      filterTool: '小工具',
      filterExperiment: '實驗品',
      randomBtn: '🎲 隨機挑一個',
      emptyMsg: '這個分類暫時還未有作品，試試其他分類吧。',
      modalWipNote: '這個小點子仍在工作台上打磨中，敬請期待。',
      modalCloseBtn: '返回遊樂場',
      ctaPlay: '開始玩',
      ctaPreview: '預覽',
      countLabel: (shown, total) => `${shown} / ${total}`,
      turnsLabel: (n) => `轉動: ${n}`
    }
  };

  /* Bespoke SVG Banner Artworks in Kelvin's Editorial Palette */
  /*const ARTWORKS = {
    cube: () => `
      <svg viewBox="0 0 285 122" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <defs>
          <pattern id="grid-cube" width="16" height="16" patternUnits="userSpaceOnUse">
            <path d="M 16 0 L 0 0 0 16" fill="none" stroke="currentColor" stroke-opacity="0.07" stroke-width="1"/>
          </pattern>
        </defs>
        <rect width="285" height="122" fill="url(#grid-cube)"/>
        <text x="18" y="28" font-family="JetBrains Mono, monospace" font-size="9.5" fill="var(--text-muted)" letter-spacing="0.06em">R U R' U' F2 D' L2</text>
        <text x="18" y="99" font-family="JetBrains Mono, monospace" font-size="16" font-weight="500" fill="var(--accent)">00:08.42</text>
        <g class="anim-tilt" transform="translate(182, 22)">
          <rect x="0" y="0" width="76" height="76" rx="3" fill="#2e2e2e"/>
          <rect x="5" y="5" width="20" height="20" rx="1.5" fill="#8b0000"/>
          <rect x="28" y="5" width="20" height="20" rx="1.5" fill="#fafad2"/>
          <rect x="51" y="5" width="20" height="20" rx="1.5" fill="#d49a3a"/>
          <rect x="5" y="28" width="20" height="20" rx="1.5" fill="#fafad2"/>
          <rect x="28" y="28" width="20" height="20" rx="1.5" fill="#8b0000"/>
          <rect x="51" y="28" width="20" height="20" rx="1.5" fill="#4a5d4e"/>
          <rect x="5" y="51" width="20" height="20" rx="1.5" fill="#cdb79e"/>
          <rect x="28" y="51" width="20" height="20" rx="1.5" fill="#d49a3a"/>
          <rect x="51" y="51" width="20" height="20" rx="1.5" fill="#fafad2"/>
        </g>
      </svg>
    `,
    chess: () => `
      <svg viewBox="0 0 285 122" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <g transform="translate(22, 16)">
          <rect x="0" y="0" width="120" height="90" fill="none" stroke="var(--border)" stroke-width="1"/>
          <rect x="0" y="0" width="30" height="30" fill="var(--bg)" fill-opacity="0.7"/>
          <rect x="30" y="0" width="30" height="30" fill="#cdb79e" fill-opacity="0.55"/>
          <rect x="60" y="0" width="30" height="30" fill="var(--bg)" fill-opacity="0.7"/>
          <rect x="90" y="0" width="30" height="30" fill="#cdb79e" fill-opacity="0.55"/>
          <rect x="0" y="30" width="30" height="30" fill="#cdb79e" fill-opacity="0.55"/>
          <rect x="30" y="30" width="30" height="30" fill="var(--bg)" fill-opacity="0.7"/>
          <rect x="60" y="30" width="30" height="30" fill="#8b0000" fill-opacity="0.18"/>
          <rect x="90" y="30" width="30" height="30" fill="var(--bg)" fill-opacity="0.7"/>
          <rect x="0" y="60" width="30" height="30" fill="var(--bg)" fill-opacity="0.7"/>
          <rect x="30" y="60" width="30" height="30" fill="#cdb79e" fill-opacity="0.55"/>
          <rect x="60" y="60" width="30" height="30" fill="var(--bg)" fill-opacity="0.7"/>
          <rect x="90" y="60" width="30" height="30" fill="#cdb79e" fill-opacity="0.55"/>
          <g class="anim-float">
            <text x="75" y="54" text-anchor="middle" font-size="25" fill="var(--text)">♞</text>
          </g>
        </g>
        <g transform="translate(166, 36)">
          <rect x="0" y="0" width="94" height="50" rx="2" fill="var(--bg)" stroke="var(--border)" stroke-width="1"/>
          <text x="47" y="25" text-anchor="middle" font-family="Lora, serif" font-weight="600" font-size="18" fill="var(--accent)">??!</text>
          <text x="47" y="40" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8.5" fill="var(--text-muted)">GM OR 400 ELO</text>
        </g>
      </svg>
    `,
    stamp: () => `
      <svg viewBox="0 0 285 122" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <defs>
          <pattern id="dots-stamp" width="12" height="12" patternUnits="userSpaceOnUse">
            <circle cx="6" cy="6" r="0.9" fill="var(--text-muted)" fill-opacity="0.28"/>
          </pattern>
        </defs>
        <rect width="285" height="122" fill="url(#dots-stamp)"/>
        <g class="anim-float" transform="translate(46, 22)">
          <rect x="0" y="0" width="76" height="76" rx="3" fill="#8b0000"/>
          <rect x="5" y="5" width="66" height="66" rx="1.5" fill="none" stroke="#fafad2" stroke-width="1.5" stroke-opacity="0.7"/>
          <rect x="16" y="20" width="6" height="36" fill="#fafad2"/>
          <rect x="22" y="34" width="6" height="8" fill="#fafad2"/>
          <rect x="28" y="26" width="6" height="8" fill="#fafad2"/>
          <rect x="34" y="20" width="6" height="6" fill="#fafad2"/>
          <rect x="28" y="42" width="6" height="8" fill="#fafad2"/>
          <rect x="34" y="50" width="6" height="6" fill="#fafad2"/>
          <rect x="46" y="20" width="16" height="6" fill="#fafad2"/>
          <rect x="44" y="26" width="6" height="24" fill="#fafad2"/>
          <rect x="46" y="50" width="16" height="6" fill="#fafad2"/>
        </g>
        <g transform="translate(148, 32)">
          <text x="0" y="18" font-family="Lora, serif" font-style="italic" font-size="14" fill="var(--text)">16×16 ink press</text>
          <rect x="0" y="28" width="94" height="1" fill="var(--border)"/>
          <text x="0" y="46" font-family="JetBrains Mono, monospace" font-size="9" fill="var(--text-muted)">CLICK TO STAMP</text>
        </g>
      </svg>
    `,
    kendo: () => `
      <svg viewBox="0 0 285 122" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <line x1="20" y1="96" x2="265" y2="96" stroke="var(--border)" stroke-width="1"/>
        <g class="anim-tilt" transform="translate(65, 22)">
          <line x1="0" y1="68" x2="96" y2="10" stroke="var(--text)" stroke-width="5" stroke-linecap="round"/>
          <line x1="-12" y1="75" x2="10" y2="62" stroke="var(--accent)" stroke-width="7" stroke-linecap="round"/>
          <line x1="8" y1="54" x2="18" y2="70" stroke="var(--text-muted)" stroke-width="3" stroke-linecap="round"/>
        </g>
        <g transform="translate(182, 24)">
          <circle cx="40" cy="36" r="28" fill="none" stroke="var(--accent)" stroke-width="1.5" stroke-dasharray="4 3"/>
          <text x="40" y="44" text-anchor="middle" font-family="Lora, Georgia, serif" font-size="24" font-weight="600" fill="var(--accent)">面!</text>
        </g>
      </svg>
    `,
    film: () => `
      <svg viewBox="0 0 285 122" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <g class="anim-slide" transform="translate(18, 21)">
          <rect x="0" y="0" width="248" height="80" rx="2" fill="#2e2e2e"/>
          ${[10, 30, 50, 70, 90, 110, 130, 150, 170, 190, 210, 230].map(x =>
            `<rect x="${x}" y="5" width="8" height="6" rx="1" fill="#fafad2" fill-opacity="0.85"/>
             <rect x="${x}" y="69" width="8" height="6" rx="1" fill="#fafad2" fill-opacity="0.85"/>`
          ).join('')}
          <rect x="14" y="16" width="66" height="48" fill="#6b5c4c"/>
          <rect x="91" y="16" width="66" height="48" fill="#ede1b1"/>
          <rect x="168" y="16" width="66" height="48" fill="#6b5c4c"/>
          <circle cx="140" cy="29" r="6" fill="#8b0000"/>
          <path d="M96 58 L114 36 L128 50 L138 42 L152 58 Z" fill="#2e2e2e" fill-opacity="0.65"/>
          <ellipse cx="124" cy="40" rx="39" ry="28" fill="none" stroke="#8b0000" stroke-width="2.4" transform="rotate(-4 124 40)"/>
        </g>
      </svg>
    `,
    coin: () => `
      <svg viewBox="0 0 285 122" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <g class="anim-flip" transform="translate(52, 23)">
          <circle cx="38" cy="38" r="34" fill="var(--bg)" stroke="var(--accent)" stroke-width="2.5"/>
          <circle cx="38" cy="38" r="28" fill="none" stroke="var(--border)" stroke-width="1" stroke-dasharray="3 2"/>
          <text x="38" y="45" text-anchor="middle" font-family="Lora, serif" font-weight="600" font-size="22" fill="var(--accent)">?</text>
        </g>
        <g transform="translate(142, 30)" font-family="JetBrains Mono, monospace" font-size="9" fill="var(--text-muted)">
          <rect x="0" y="0" width="112" height="21" rx="2" fill="var(--bg)" stroke="var(--border)"/>
          <text x="56" y="13.5" text-anchor="middle">HEADS: DO IT</text>
          <rect x="0" y="29" width="112" height="21" rx="2" fill="var(--bg)" stroke="var(--border)"/>
          <text x="56" y="42.5" text-anchor="middle">TAILS: FLIP AGAIN</text>
        </g>
      </svg>
    `,
    default: () => `
      <svg viewBox="0 0 285 122" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <rect x="24" y="20" width="237" height="82" fill="none" stroke="var(--border)" stroke-dasharray="4 4"/>
        <text x="142.5" y="66" text-anchor="middle" font-family="Lora, serif" font-style="italic" font-size="18" fill="var(--text-muted)">experiment</text>
      </svg>
    `
  };*/

  /* State */
  const state = {
    lang: localStorage.getItem(STORAGE_LANG) === 'zh' ? 'zh' : 'en',
    filter: 'all',
    cubeTurns: 0,
    lastTriggerEl: null
  };

  /* Elements */
  const htmlEl = document.documentElement;
  const themeBtn = document.getElementById('theme-btn');
  const textSizeToggle = document.getElementById('textSizeToggle');
  const langEnBtn = document.getElementById('langEn');
  const langZhBtn = document.getElementById('langZh');
  const gridEl = document.getElementById('projectsGrid');
  const emptyStateEl = document.getElementById('emptyState');
  const countEl = document.getElementById('projectCount');
  const filterButtons = Array.from(document.querySelectorAll('.filter-btn'));
  const randomBtn = document.getElementById('randomBtn');

  const cubeToy = document.getElementById('cubeToy');
  const cubeTiles = document.getElementById('cubeTiles');
  const cubeMoves = document.getElementById('cubeMoves');

  const modalBackdrop = document.getElementById('projectModal');
  const modalBadge = document.getElementById('modalBadge');
  const modalArtwork = document.getElementById('modalArtwork');
  const modalTitle = document.getElementById('modalTitle');
  const modalDesc = document.getElementById('modalDesc');
  const modalTags = document.getElementById('modalTags');
  const modalClose = document.getElementById('modalClose');
  const modalBackBtn = document.getElementById('modalBackBtn');

  /* ========================================================================
     1. Theme (Light mode default!), Text Size & Language
     ======================================================================== */
  function applyTheme(theme) {
    const isDark = theme === 'dark';
    htmlEl.classList.toggle('dark', isDark);
    themeBtn.classList.toggle('night', isDark);
    themeBtn.classList.toggle('day', !isDark);
    themeBtn.setAttribute('aria-label', isDark ? 'Switch to day mode' : 'Switch to night mode');
    themeBtn.setAttribute('title', isDark ? 'Day mode' : 'Night mode');
  }

  function initDisplaySettings() {
    const savedTheme = localStorage.getItem(STORAGE_THEME);
    applyTheme(savedTheme === 'dark' ? 'dark' : 'light');

    const isLarge = localStorage.getItem(STORAGE_SIZE) === 'true';
    htmlEl.classList.toggle('text-large', isLarge);
    textSizeToggle.setAttribute('aria-pressed', String(isLarge));

    applyLanguage(state.lang);
  }

  themeBtn.addEventListener('click', () => {
    const nextTheme = htmlEl.classList.contains('dark') ? 'light' : 'dark';
    localStorage.setItem(STORAGE_THEME, nextTheme);
    applyTheme(nextTheme);
  });

  textSizeToggle.addEventListener('click', () => {
    const nextLarge = !htmlEl.classList.contains('text-large');
    htmlEl.classList.toggle('text-large', nextLarge);
    textSizeToggle.setAttribute('aria-pressed', String(nextLarge));
    localStorage.setItem(STORAGE_SIZE, String(nextLarge));
  });

  function applyLanguage(lang) {
    state.lang = lang;
    localStorage.setItem(STORAGE_LANG, lang);
    htmlEl.lang = lang === 'zh' ? 'zh-Hant' : 'en';

    langEnBtn.classList.toggle('active', lang === 'en');
    langZhBtn.classList.toggle('active', lang === 'zh');

    const dict = I18N[lang];
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (typeof dict[key] === 'string') {
        if (key === 'navPortfolio') {
          el.innerHTML = `${dict[key]} <span class="arrow-up" aria-hidden="true">↗</span>`;
        } else if (key === 'pageTitle') {
          el.innerHTML = dict[key];
        } else {
          el.textContent = dict[key];
        }
      }
    });

    cubeMoves.textContent = dict.turnsLabel(state.cubeTurns);
    renderGrid();
  }

  langEnBtn.addEventListener('click', () => applyLanguage('en'));
  langZhBtn.addEventListener('click', () => applyLanguage('zh'));

  /* ========================================================================
     2. Mini Speedcube Corner Desk Toy
     ======================================================================== */
     /*
  const CUBE_PALETTE = ['#8b0000', '#fafad2', '#cdb79e', '#4a5d4e', '#d49a3a', '#6b5c4c'];

  function drawMiniCube(scramble) {
    const tiles = [];
    for (let row = 0; row < 3; row += 1) {
      for (let col = 0; col < 3; col += 1) {
        const x = 6 + col * 12.5;
        const y = 6 + row * 12.5;
        const color = scramble
          ? CUBE_PALETTE[Math.floor(Math.random() * CUBE_PALETTE.length)]
          : CUBE_PALETTE[(row + col) % 2 === 0 ? 0 : 1];
        tiles.push(`<rect x="${x}" y="${y}" width="10.5" height="10.5" rx="1" fill="${color}" />`);
      }
    }
    cubeTiles.innerHTML = tiles.join('');
  }

  drawMiniCube(false);

  cubeToy.addEventListener('click', () => {
    state.cubeTurns += 1;
    drawMiniCube(true);
    cubeMoves.textContent = I18N[state.lang].turnsLabel(state.cubeTurns);
  });
*/
  /* ========================================================================
     3. Project Grid Rendering, Filtering & Random Spotlight
     ======================================================================== */
  function getLocalized(value) {
    if (value && typeof value === 'object') {
      return value[state.lang] || value.en || '';
    }
    return value || '';
  }

  function renderArtworkHtml(project) {
    if (project.image) {
      return `<img src="${project.image}" alt="${getLocalized(project.title)}" loading="lazy" />`;
    }
    const artFn = ARTWORKS[project.artwork] || ARTWORKS.default;
    return artFn();
  }

  function renderGrid() {
    const projects = Array.isArray(window.SIDE_PROJECTS) ? window.SIDE_PROJECTS : [];
    const filtered = state.filter === 'all'
      ? projects
      : projects.filter((p) => p.category === state.filter);

    const dict = I18N[state.lang];
    countEl.textContent = dict.countLabel(filtered.length, projects.length);

    if (filtered.length === 0) {
      gridEl.innerHTML = '';
      emptyStateEl.hidden = false;
      return;
    }

    emptyStateEl.hidden = true;
    gridEl.innerHTML = filtered.map((project) => {
      const title = getLocalized(project.title);
      const tagline = getLocalized(project.tagline);
      const badge = getLocalized(project.badge) || project.category.toUpperCase();
      const isLive = project.status === 'live' && Boolean(project.url);
      const ctaText = isLive ? dict.ctaPlay : dict.ctaPreview;
      const tagsHtml = (project.tags || [])
        .map((tag) => `<span class="tag">${tag}</span>`)
        .join('');

      const commonInner = `
        <div class="card-banner">
          ${renderArtworkHtml(project)}
        </div>
        <div class="card-body">
          <div class="card-top-meta">
            <span class="card-badge ${isLive ? 'is-live' : ''}">${badge}</span>
            <span class="card-year">${project.year || ''}</span>
          </div>
          <h2 class="card-title">${title}</h2>
          <p class="card-desc">${tagline}</p>
          <div class="card-bottom">
            <div class="card-tags">${tagsHtml}</div>
            <span class="card-cta">${ctaText} <span aria-hidden="true">→</span></span>
          </div>
        </div>
      `;

      if (isLive) {
        return `<a class="project-card" data-id="${project.id}" href="${project.url}">${commonInner}</a>`;
      }
      return `<button type="button" class="project-card" data-id="${project.id}">${commonInner}</button>`;
    }).join('');

    gridEl.querySelectorAll('button.project-card').forEach((cardBtn) => {
      cardBtn.addEventListener('click', () => {
        const id = cardBtn.getAttribute('data-id');
        const project = projects.find((p) => p.id === id);
        if (project) openModal(project, cardBtn);
      });
    });
  }

  filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      state.filter = btn.getAttribute('data-filter');
      filterButtons.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('active', active);
        b.setAttribute('aria-selected', String(active));
      });
      renderGrid();
    });
  });

  randomBtn.addEventListener('click', () => {
    const cards = Array.from(gridEl.querySelectorAll('.project-card'));
    if (cards.length === 0) return;
    const pick = cards[Math.floor(Math.random() * cards.length)];
    cards.forEach((c) => c.classList.remove('spotlight'));
    void pick.offsetWidth;
    pick.classList.add('spotlight');
    pick.scrollIntoView({ behavior: 'smooth', block: 'center' });
    setTimeout(() => pick.focus({ preventScroll: true }), 250);
  });

  /* ========================================================================
     4. WIP Preview Modal
     ======================================================================== */
  function openModal(project, triggerEl) {
    state.lastTriggerEl = triggerEl || document.activeElement;
    modalBadge.textContent = getLocalized(project.badge) || 'COMING SOON';
    modalArtwork.innerHTML = renderArtworkHtml(project);
    modalTitle.textContent = getLocalized(project.title);
    modalDesc.textContent = getLocalized(project.tagline);
    modalTags.innerHTML = (project.tags || [])
      .map((tag) => `<span class="tag">${tag}</span>`)
      .join('');

    modalBackdrop.hidden = false;
    modalClose.focus();
  }

  function closeModal() {
    modalBackdrop.hidden = true;
    if (state.lastTriggerEl && typeof state.lastTriggerEl.focus === 'function') {
      state.lastTriggerEl.focus();
    }
  }

  modalClose.addEventListener('click', closeModal);
  modalBackBtn.addEventListener('click', closeModal);
  modalBackdrop.addEventListener('click', (e) => {
    if (e.target === modalBackdrop) closeModal();
  });
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !modalBackdrop.hidden) {
      closeModal();
    }
  });

  /* Boot */
  initDisplaySettings();
})();
