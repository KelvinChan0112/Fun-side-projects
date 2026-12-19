/* ==========================================================================
   瀏覽回顧 Wrapped — 主應用程式控制器
   處理：檔案上傳、年份切換、故事模式投影片、總覽報告 Bento、防社死模糊與海報匯出
   ========================================================================== */

(function () {
  'use strict';

  const state = {
    rawParsed: null,      // parseHistoryJson 回傳物件
    sourceLabel: '',      // 檔名或「2026 示範資料」
    selectedYear: 'all',
    stats: null,          // analyzeHistory 結果
    viewMode: 'story',    // 'story' | 'overview'
    slideIndex: 0,
    slides: [],
    privacyMode: false,   // 防社死模式 (模糊成人網站數據)
    domainFilter: ''
  };

  // DOM 參考
  const el = {
    btnHome: document.getElementById('btnHome'),
    reportControls: document.getElementById('reportControls'),
    yearSelect: document.getElementById('yearSelect'),
    btnModeStory: document.getElementById('btnModeStory'),
    btnModeOverview: document.getElementById('btnModeOverview'),
    btnPrivacy: document.getElementById('btnPrivacy'),
    privacyIcon: document.getElementById('privacyIcon'),
    privacyLabel: document.getElementById('privacyLabel'),
    btnExportPoster: document.getElementById('btnExportPoster'),
    btnReupload: document.getElementById('btnReupload'),
    landingView: document.getElementById('landingView'),
    dropzone: document.getElementById('dropzone'),
    fileInput: document.getElementById('fileInput'),
    btnChooseFile: document.getElementById('btnChooseFile'),
    btnTrySample: document.getElementById('btnTrySample'),
    errorBanner: document.getElementById('errorBanner'),
    storyView: document.getElementById('storyView'),
    storyDataSource: document.getElementById('storyDataSource'),
    storyCounter: document.getElementById('storyCounter'),
    storyProgress: document.getElementById('storyProgress'),
    storySlideContainer: document.getElementById('storySlideContainer'),
    btnPrevSlide: document.getElementById('btnPrevSlide'),
    btnNextSlide: document.getElementById('btnNextSlide'),
    tapPrev: document.getElementById('tapPrev'),
    tapNext: document.getElementById('tapNext'),
    btnJumpOverview: document.getElementById('btnJumpOverview'),
    overviewView: document.getElementById('overviewView'),
    overviewContent: document.getElementById('overviewContent'),
    toast: document.getElementById('toast')
  };

  /**
   * 嚴格 HTML 跳脫，避免使用者歷史紀錄中的惡意標題/搜尋字串造成 XSS
   */
  function esc(str) {
    return String(str ?? '').replace(/[&<>"']/g, (c) => ({
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#39;'
    }[c]));
  }

  let toastTimer = null;
  function showToast(msg) {
    el.toast.textContent = msg;
    el.toast.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      el.toast.hidden = true;
    }, 2400);
  }

  function showError(msg) {
    el.errorBanner.textContent = msg;
    el.errorBanner.hidden = false;
  }

  function clearError() {
    el.errorBanner.textContent = '';
    el.errorBanner.hidden = true;
  }

  /**
   * 判斷某網域是否屬於成人網站 (用於防社死模式隱藏 Top Domains 項目)
   */
  function isAdultDomain(domain) {
    const adultCat = window.BrowseRules.CATEGORIES.find((c) => c.id === 'adult');
    if (!adultCat) return false;
    const d = domain.toLowerCase();
    return adultCat.domains.some((t) => {
      const host = t.split('/')[0];
      return d === host || d.endsWith('.' + host);
    });
  }

  /**
   * 數字跳動動畫 (Wrapped 儀式感)
   */
  function animateCountUps(container) {
    const nodes = container.querySelectorAll('[data-countup]');
    nodes.forEach((node) => {
      const target = Number(node.getAttribute('data-countup'));
      const suffix = node.getAttribute('data-suffix') || '';
      const decimals = Number(node.getAttribute('data-decimals') || 0);
      if (!Number.isFinite(target)) return;
      const start = performance.now();
      const duration = 680;
      function tick(now) {
        const t = Math.min(1, (now - start) / duration);
        const eased = 1 - Math.pow(1 - t, 3);
        const val = target * eased;
        node.textContent =
          (decimals > 0
            ? val.toFixed(decimals)
            : Math.round(val).toLocaleString()) + suffix;
        if (t < 1) requestAnimationFrame(tick);
      }
      requestAnimationFrame(tick);
    });
  }

  /**
   * 建立故事模式 12 張 Wrapped 投影片
   */
  function buildSlides(stats) {
    const catById = Object.fromEntries(stats.categories.map((c) => [c.id, c]));
    const music = catById.music;
    const crime = catById.crime;
    const facts = catById.random_facts;
    const diseases = catById.diseases;
    const social = stats.social;
    const adult = stats.adult;
    const isCensored = state.privacyMode;

    const categorySlide = (cat, indexLabel) => {
      const isLightBg = cat.id === 'random_facts';
      const roastCls = isLightBg ? 'slide-roast slide-roast--light' : 'slide-roast';
      const statCls = isLightBg ? 'slide-stat-box slide-stat-box--light' : 'slide-stat-box';
      const kwCls = isLightBg ? 'kw-pill kw-pill--dark' : 'kw-pill';

      const sampleChips = cat.topQueries.length > 0
        ? cat.topQueries.slice(0, 4).map((q) => `<span class="${kwCls}">「${esc(q.query)}」</span>`).join('')
        : cat.topDomains.slice(0, 4).map((d) => `<span class="${kwCls}">${esc(d.domain)}</span>`).join('');

      return {
        bg: cat.posterBg,
        text: cat.posterText,
        darkProgress: isLightBg,
        html: `
          <div class="slide" style="background:${cat.posterBg};color:${cat.posterText};">
            <div>
              <div class="slide-eyebrow">${esc(indexLabel)} · ${esc(cat.enName)}</div>
              <h2 class="slide-title">${cat.emoji} ${esc(cat.name)}</h2>
              <div class="slide-hero-num" data-countup="${cat.count}">0</div>
              <p class="slide-sub">次相關瀏覽／搜尋（佔你全年 ${cat.percent.toFixed(1)}%）</p>
            </div>

            <div class="slide-stats-row">
              <div class="${statCls}">
                <div class="slide-stat-label">搜尋查詢次數</div>
                <div class="slide-stat-val">${cat.searchCount.toLocaleString()}</div>
              </div>
              <div class="${statCls}">
                <div class="slide-stat-label">深夜出沒 (0–5 點)</div>
                <div class="slide-stat-val">${cat.nightPercent.toFixed(0)}%</div>
              </div>
            </div>

            ${sampleChips ? `
              <div>
                <div class="slide-stat-label" style="margin-bottom:8px;">你的代表關鍵字 / 網站</div>
                <div class="keyword-pills">${sampleChips}</div>
              </div>
            ` : ''}

            <div class="${roastCls}">
              「${esc(cat.roast)}」
            </div>
          </div>
        `
      };
    };

    const topDomainsHtml = stats.topDomains
      .slice(0, 5)
      .map((d, idx) => {
        const censorCls = isCensored && isAdultDomain(d.domain) ? 'is-censored' : '';
        return `
          <div class="slide-list-item slide-list-item--light">
            <div class="slide-list-left">
              <span class="rank-num rank-num--light">${idx + 1}</span>
              <span class="slide-list-name ${censorCls}">${esc(d.domain)}</span>
            </div>
            <span class="slide-list-count ${censorCls}">${d.count.toLocaleString()} 次 · ${d.percent.toFixed(1)}%</span>
          </div>
        `;
      })
      .join('');

    const socialTopListHtml = social.platforms
      .slice(0, 5)
      .map((p, idx) => `
        <div class="slide-list-item">
          <div class="slide-list-left">
            <span class="rank-num">${idx + 1}</span>
            <span class="slide-list-name">${esc(p.name)}</span>
          </div>
          <span class="slide-list-count">${p.count.toLocaleString()} 次 · ${p.shareOfSocial.toFixed(0)}%</span>
        </div>
      `)
      .join('');

    const bonusSummaryHtml = stats.bonusCategories
      .map((c) => `
        <div class="slide-stat-box slide-stat-box--light">
          <div class="slide-stat-label">${c.emoji} ${esc(c.name)}</div>
          <div class="slide-stat-val">${c.count.toLocaleString()}</div>
        </div>
      `)
      .join('');

    return [
      // 1. 封面 Cover
      {
        bg: '#111113',
        text: '#FFFFFF',
        darkProgress: false,
        html: `
          <div class="slide" style="background:#111113;color:#FFFFFF;">
            <div>
              <div class="slide-eyebrow" style="color:#D7FF3E;">${esc(stats.yearLabel)} · 瀏覽器年度回顧</div>
              <h2 class="slide-title" style="font-size:clamp(2.35rem,6vw,3.3rem);margin-top:20px;">
                我們翻遍了你的<br />
                <span style="color:#D7FF3E;">瀏覽紀錄</span>。
              </h2>
              <p class="slide-sub" style="margin-top:18px;">
                一共讀到了 <strong>${stats.rawEntriesCount.toLocaleString()}</strong> 筆歷史紀錄、橫跨 <strong>${stats.activeDays}</strong> 個活躍日。<br />
                你確定準備好面對今年的自己了嗎？
              </p>
            </div>

            <div class="slide-roast" style="background:rgba(215,255,62,0.12);border-color:rgba(215,255,62,0.3);color:#F4FFE0;">
              免責聲明：所有毒舌短評純屬事實陳述，且資料完全沒有離開過你的電腦。
            </div>

            <div class="slide-cta-row">
              <button type="button" class="slide-btn slide-btn--lime" data-action="next">開始面對現實 →</button>
              <button type="button" class="slide-btn slide-btn--ghost" data-action="overview">直接看總覽</button>
            </div>
          </div>
        `
      },
      // 2. 總瀏覽統計
      {
        bg: '#111113',
        text: '#FFFFFF',
        darkProgress: false,
        html: `
          <div class="slide" style="background:linear-gradient(155deg,#111113 0%,#1f2937 100%);color:#FFFFFF;">
            <div>
              <div class="slide-eyebrow" style="color:#D7FF3E;">01 · TOTAL VISITS</div>
              <h2 class="slide-title">你今年總共點開了</h2>
              <div class="slide-hero-num" style="color:#D7FF3E;" data-countup="${stats.totalVisits}">0</div>
              <p class="slide-sub">個網頁，橫跨 <strong>${stats.uniqueDomains.toLocaleString()}</strong> 個不重複網域</p>
            </div>

            <div class="slide-stats-row">
              <div class="slide-stat-box">
                <div class="slide-stat-label">活躍日平均</div>
                <div class="slide-stat-val">${stats.avgPerActiveDay.toLocaleString()} 頁/天</div>
              </div>
              <div class="slide-stat-box">
                <div class="slide-stat-label">最長連續上網</div>
                <div class="slide-stat-val">${stats.longestStreak} 天</div>
              </div>
              <div class="slide-stat-box">
                <div class="slide-stat-label">最瘋狂的一天</div>
                <div class="slide-stat-val" style="font-size:1.15rem;">${stats.time.peakDay ? esc(stats.time.peakDay.dateKey) : '—'}</div>
              </div>
              <div class="slide-stat-box">
                <div class="slide-stat-label">估計消耗時間</div>
                <div class="slide-stat-val">≈ ${stats.estimatedDays} 天</div>
              </div>
            </div>

            <div class="slide-roast">「${esc(stats.totalRoast)}」</div>
          </div>
        `
      },
      // 3. 時間與作息
      {
        bg: '#2B3BFF',
        text: '#FFFFFF',
        darkProgress: false,
        html: `
          <div class="slide" style="background:#2B3BFF;color:#FFFFFF;">
            <div>
              <div class="slide-eyebrow" style="color:#C8D6FF;">02 · CIRCADIAN RHYTHM</div>
              <h2 class="slide-title">你最活躍的時刻是<br /><span style="color:#D7FF3E;">${esc(stats.time.peakHourLabel)}</span></h2>
              <p class="slide-sub">最常上網日：<strong>${esc(stats.time.peakWeekdayLabel)}</strong> · 最熱鬧月份：<strong>${esc(stats.time.peakMonthLabel)}</strong></p>
            </div>

            <div style="background:rgba(255,255,255,0.1);border-radius:22px;padding:14px 12px 6px;">
              ${window.BrowseCharts.renderHourlyChart(stats.time.hourCounts, {
                accent: '#93C5FD',
                nightColor: '#FB7185',
                peakColor: '#D7FF3E',
                textColor: 'rgba(255,255,255,0.75)',
                trackColor: 'rgba(255,255,255,0.12)',
                height: 185
              })}
              <div style="display:flex;justify-content:space-between;font-size:0.74rem;opacity:0.8;padding:0 10px 6px;">
                <span>🌸 粉紅 = 凌晨 00–05 點</span>
                <span>🍋 萊姆 = 最巔峰時段</span>
              </div>
            </div>

            <div class="slide-roast">「${esc(stats.time.roast)}」</div>
          </div>
        `
      },
      // 4. Top 5 網域
      {
        bg: '#FFFFFF',
        text: '#111113',
        darkProgress: true,
        html: `
          <div class="slide" style="background:#FFFFFF;color:#111113;">
            <div>
              <div class="slide-eyebrow" style="color:#FF4D2D;">03 · TOP DOMAINS</div>
              <h2 class="slide-title">年度霸榜 Top 5 網站</h2>
              <p class="slide-sub">光這五個地方就吸走了你絕大多數的青春。</p>
            </div>

            <div class="slide-list">${topDomainsHtml}</div>

            <div class="slide-roast slide-roast--light">
              ${stats.topDomains[0]
                ? `「${esc(stats.topDomains[0].roast)}」`
                : '「資料太少了，我們還抓不到你的最愛。」'}
            </div>
          </div>
        `
      },
      // 5. 音樂
      categorySlide(music, '04'),
      // 6. 犯罪與社會案件
      categorySlide(crime, '05'),
      // 7. 冷知識
      categorySlide(facts, '06'),
      // 8. 疾病與健康焦慮
      categorySlide(diseases, '07'),
      // 9. 社群媒體深度剖析 (含 X 經典梗)
      {
        bg: '#6D28D9',
        text: '#FFFFFF',
        darkProgress: false,
        html: `
          <div class="slide" style="background:linear-gradient(155deg,#6D28D9 0%,#4C1D95 100%);color:#FFFFFF;">
            <div>
              <div class="slide-eyebrow" style="color:#F5D0FE;">08 · SOCIAL MEDIA</div>
              <h2 class="slide-title">📱 社群媒體</h2>
              <div class="slide-hero-num" data-countup="${social.count}">0</div>
              <p class="slide-sub">次滑動態紀錄，佔你全部瀏覽的 <strong>${social.percent.toFixed(1)}%</strong></p>
            </div>

            <div class="slide-list">
              ${socialTopListHtml || '<div class="slide-sub">今年居然幾乎沒碰社群，太不可思議了。</div>'}
            </div>

            <div class="slide-roast" style="background:rgba(245,208,254,0.16);border-color:rgba(245,208,254,0.32);">
              「${esc(social.roast)}」
            </div>
          </div>
        `
      },
      // 10. 成人專區 / 紳士時刻 (支援防社死模糊)
      {
        bg: '#18181B',
        text: '#FFFFFF',
        darkProgress: false,
        html: `
          <div class="slide" style="background:linear-gradient(160deg,#18181B 0%,#4C0519 100%);color:#FFFFFF;">
            <div>
              <div class="slide-eyebrow" style="color:#FB7185;">09 · ADULT / NSFW</div>
              <h2 class="slide-title">🫣 紳士專區<br /><span style="font-size:0.55em;opacity:0.75;font-weight:700;">（無痕視窗失敗紀錄）</span></h2>
              <div style="margin-top:10px;">
                <div class="slide-hero-num ${isCensored ? 'is-censored' : ''}" style="color:#FB7185;" data-countup="${adult.count}">0</div>
                <p class="slide-sub ${isCensored ? 'is-censored' : ''}">
                  次訪問 · 佔比 ${adult.percent.toFixed(1)}% · 其中 ${adult.nightPercent.toFixed(0)}% 發生在凌晨
                </p>
              </div>
            </div>

            <div style="display:flex;flex-direction:column;gap:12px;">
              <button type="button" class="slide-privacy-toggle" data-action="toggle-privacy">
                ${isCensored ? '🔒 防社死已開啟 — 點此顯示數字' : '👁 點此開啟防社死模糊模式'}
              </button>
              <div class="slide-stats-row ${isCensored ? 'is-censored' : ''}">
                <div class="slide-stat-box">
                  <div class="slide-stat-label">最誠實的一天</div>
                  <div class="slide-stat-val" style="font-size:1.1rem;">${adult.peakDay ? esc(adult.peakDay.dateKey) : '—'}</div>
                </div>
                <div class="slide-stat-box">
                  <div class="slide-stat-label">那一天造訪了</div>
                  <div class="slide-stat-val">${adult.peakDay ? `${adult.peakDay.count} 次` : '0 次'}</div>
                </div>
              </div>
            </div>

            <div class="slide-roast" style="background:rgba(251,113,133,0.14);border-color:rgba(251,113,133,0.3);">
              「${esc(adult.roast)}」
            </div>
          </div>
        `
      },
      // 11. 其他年度習慣
      {
        bg: '#FAFAFA',
        text: '#111113',
        darkProgress: true,
        html: `
          <div class="slide" style="background:#FAFAFA;color:#111113;">
            <div>
              <div class="slide-eyebrow" style="color:#52525B;">10 · EVERYTHING ELSE</div>
              <h2 class="slide-title">你順便還沉迷了這些</h2>
              <p class="slide-sub">工作、娛樂、剁手、吃宵夜——一樣都沒落下。</p>
            </div>

            <div class="slide-stats-row" style="grid-template-columns:repeat(2,1fr);">${bonusSummaryHtml}</div>

            <div class="slide-roast slide-roast--light">
              「這些加起來，就是你在網路世界度過的 ${esc(stats.year === 'all' ? '這些日子' : stats.year + ' 年')}——充實到有點令人擔憂。」
            </div>
          </div>
        `
      },
      // 12. 年度網路人格 & 總結海報
      {
        bg: stats.persona.color,
        text: '#FFFFFF',
        darkProgress: false,
        html: `
          <div class="slide" style="background:${stats.persona.color};color:#FFFFFF;">
            <div>
              <div class="slide-eyebrow" style="color:#D7FF3E;">FINAL · YOUR PERSONA</div>
              <div style="margin-top:14px;font-size:3rem;">${stats.persona.emoji}</div>
              <div style="font-family:var(--font-mono);font-size:0.78rem;letter-spacing:0.1em;opacity:0.8;margin-top:8px;">${esc(stats.persona.code)}</div>
              <h2 class="slide-title" style="margin-top:8px;">${esc(stats.persona.title)}</h2>
              <p class="slide-sub" style="margin-top:12px;">${esc(stats.persona.tagline)}</p>
            </div>

            <div class="slide-stats-row">
              <div class="slide-stat-box">
                <div class="slide-stat-label">總瀏覽網頁</div>
                <div class="slide-stat-val">${stats.totalVisits.toLocaleString()}</div>
              </div>
              <div class="slide-stat-box">
                <div class="slide-stat-label">不重複網域</div>
                <div class="slide-stat-val">${stats.uniqueDomains.toLocaleString()}</div>
              </div>
            </div>

            <div class="slide-cta-row">
              <button type="button" class="slide-btn slide-btn--lime" data-action="export-poster">下載 IG 限動海報 PNG</button>
              <button type="button" class="slide-btn slide-btn--white" data-action="overview">看完整總覽報告</button>
            </div>
          </div>
        `
      }
    ];
  }

  /**
   * 渲染目前投影片
   */
  function renderStorySlide() {
    if (!state.slides.length) return;
    const total = state.slides.length;
    if (state.slideIndex < 0) state.slideIndex = 0;
    if (state.slideIndex >= total) state.slideIndex = total - 1;
    const slide = state.slides[state.slideIndex];

    el.storyDataSource.textContent = `${state.sourceLabel} · ${state.stats.yearLabel}`;
    el.storyCounter.textContent = `${state.slideIndex + 1} / ${total}`;
    el.btnPrevSlide.disabled = state.slideIndex === 0;
    el.btnNextSlide.disabled = state.slideIndex === total - 1;

    // 進度條
    el.storyProgress.innerHTML = state.slides
      .map((_, i) => {
        const cls = [
          'progress-seg',
          slide.darkProgress ? 'progress-seg--dark' : '',
          i < state.slideIndex ? 'is-done' : '',
          i === state.slideIndex ? 'is-active' : ''
        ].filter(Boolean).join(' ');
        const fg = slide.darkProgress ? '#111113' : '#FFFFFF';
        return `<div class="${cls}" style="color:${fg}" data-slide-jump="${i}"><span></span></div>`;
      })
      .join('');

    el.storySlideContainer.innerHTML = slide.html;
    animateCountUps(el.storySlideContainer);

    // 綁定卡片內按鈕
    el.storySlideContainer.querySelectorAll('[data-action]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const action = btn.getAttribute('data-action');
        if (action === 'next') goToSlide(state.slideIndex + 1);
        else if (action === 'overview') switchViewMode('overview');
        else if (action === 'toggle-privacy') togglePrivacy();
        else if (action === 'export-poster') handleExportPoster();
      });
    });

    el.storyProgress.querySelectorAll('[data-slide-jump]').forEach((seg) => {
      seg.addEventListener('click', (e) => {
        e.stopPropagation();
        goToSlide(Number(seg.getAttribute('data-slide-jump')));
      });
    });
  }

  function goToSlide(idx) {
    state.slideIndex = Math.max(0, Math.min(state.slides.length - 1, idx));
    renderStorySlide();
  }

  /**
   * 渲染總覽報告 Bento 模式 (純白底 + 繽紛卡片)
   */
  function renderOverview() {
    const s = state.stats;
    if (!s) return;
    const isCensored = state.privacyMode;
    const filter = state.domainFilter.trim().toLowerCase();

    const filteredDomains = filter
      ? s.topDomains.filter((d) => d.domain.toLowerCase().includes(filter))
      : s.topDomains;

    const maxDomainCount = s.topDomains[0] ? s.topDomains[0].count : 1;

    const coreCardsHtml = s.coreCategories
      .map((cat) => {
        const chips = cat.topQueries.length > 0
          ? cat.topQueries.slice(0, 3).map((q) => `<span class="cat-chip">「${esc(q.query)}」</span>`).join('')
          : cat.topDomains.slice(0, 3).map((d) => `<span class="cat-chip">${esc(d.domain)}</span>`).join('');
        return `
          <article class="cat-card" style="background:${cat.bg};color:${cat.ink};">
            <div>
              <div class="cat-card-head">
                <div>
                  <div class="cat-label-row">
                    <span class="cat-emoji">${cat.emoji}</span>
                    <h3 class="cat-name">${esc(cat.name)}</h3>
                  </div>
                  <div class="cat-en">${esc(cat.enName)}</div>
                </div>
                <div style="text-align:right;">
                  <div class="cat-count" style="color:${cat.color};">${cat.count.toLocaleString()}</div>
                  <div class="cat-pct">佔比 ${cat.percent.toFixed(1)}%</div>
                </div>
              </div>
              <p style="margin:10px 0 0;font-size:0.84rem;opacity:0.78;">${esc(cat.description)}</p>
            </div>
            ${chips ? `<div class="cat-chips">${chips}</div>` : ''}
            <p class="cat-roast" style="color:#18181B;">「${esc(cat.roast)}」</p>
          </article>
        `;
      })
      .join('');

    const socialMax = s.social.platforms[0] ? s.social.platforms[0].count : 1;
    const socialPlatformsHtml = s.social.platforms.length > 0
      ? s.social.platforms.slice(0, 8).map((p) => {
          const pct = Math.max(4, (p.count / socialMax) * 100);
          return `
            <div class="platform-row">
              <div class="platform-name">
                <span class="platform-badge">${esc(p.badge)}</span>
                <span>${esc(p.name)}</span>
              </div>
              <div class="platform-track"><div class="platform-fill" style="width:${pct.toFixed(1)}%;"></div></div>
              <div class="platform-val">${p.count.toLocaleString()}</div>
            </div>
          `;
        }).join('')
      : '<p style="opacity:0.8;margin:0;">沒有偵測到社群平台瀏覽紀錄。</p>';

    const bonusCardsHtml = s.bonusCategories
      .map((cat) => `
        <article class="cat-card" style="background:${cat.bg};color:${cat.ink};padding:22px;">
          <div class="cat-card-head">
            <div>
              <div class="cat-label-row">
                <span class="cat-emoji">${cat.emoji}</span>
                <h3 class="cat-name" style="font-size:1.05rem;">${esc(cat.name)}</h3>
              </div>
              <div class="cat-en">${esc(cat.enName)}</div>
            </div>
            <div style="text-align:right;">
              <div class="cat-count" style="font-size:1.85rem;color:${cat.color};">${cat.count.toLocaleString()}</div>
              <div class="cat-pct">${cat.percent.toFixed(1)}%</div>
            </div>
          </div>
          <p class="cat-roast" style="font-size:0.85rem;color:#18181B;">「${esc(cat.roast)}」</p>
        </article>
      `)
      .join('');

    const adultDomainsHtml = s.adult.topDomains.length > 0
      ? s.adult.topDomains.map((d) => `<span class="kw-pill ${isCensored ? 'is-censored' : ''}">${esc(d.domain)} · ${d.count}</span>`).join('')
      : '<span class="kw-pill">完全乾淨 🎉</span>';

    const domainsRowsHtml = filteredDomains.length > 0
      ? filteredDomains.map((d, i) => {
          const adultRow = isAdultDomain(d.domain);
          const blurCls = isCensored && adultRow ? 'is-censored' : '';
          const barW = Math.max(3, (d.count / maxDomainCount) * 100);
          return `
            <div class="domain-row">
              <div class="domain-rank">#${i + 1}</div>
              <div class="domain-info">
                <div class="domain-name ${blurCls}">${esc(d.domain)}</div>
                <div class="domain-roast ${blurCls}">${esc(d.roast)}</div>
              </div>
              <div class="domain-bar-wrap"><div class="domain-bar-fill" style="width:${barW.toFixed(1)}%;"></div></div>
              <div class="domain-count ${blurCls}">${d.count.toLocaleString()} 次</div>
            </div>
          `;
        }).join('')
      : '<p style="color:var(--ink-faint);margin:8px 0;">找不到符合搜尋條件的網站。</p>';

    const searchesHtml = s.topSearches.length > 0
      ? s.topSearches.map((q) => `<span class="feat-chip">🔍 ${esc(q.query)} <strong style="font-family:var(--font-mono);margin-left:4px;">${q.count}</strong></span>`).join('')
      : '<span style="color:var(--ink-faint);font-size:0.9rem;">這份匯出檔沒有包含可解析的搜尋查詢參數。</span>';

    el.overviewContent.innerHTML = `
      <!-- Hero Persona + 關鍵數據 -->
      <section class="hero-bento">
        <div class="persona-card">
          <div>
            <span class="persona-badge">${s.persona.emoji} ${esc(s.persona.code)} · ${esc(s.yearLabel)}</span>
            <h1 class="persona-title">${esc(s.persona.title)}</h1>
            <p class="persona-tagline">${esc(s.persona.tagline)}</p>
          </div>
          <div style="display:flex;gap:10px;flex-wrap:wrap;">
            <button type="button" class="slide-btn slide-btn--lime" id="ovExportBtn">下載限動海報 PNG</button>
            <button type="button" class="slide-btn slide-btn--ghost" id="ovStoryBtn">切回故事模式播放</button>
          </div>
        </div>

        <div class="hero-stats-grid">
          <div class="mini-stat-card mini-stat-card--soft">
            <span class="mini-stat-label">總瀏覽網站次數</span>
            <span class="mini-stat-num">${s.totalVisits.toLocaleString()}</span>
            <span class="mini-stat-sub">活躍 ${s.activeDays} 天 · 平均 ${s.avgPerActiveDay}/天</span>
          </div>
          <div class="mini-stat-card">
            <span class="mini-stat-label">不重複網域</span>
            <span class="mini-stat-num">${s.uniqueDomains.toLocaleString()}</span>
            <span class="mini-stat-sub">最長連續 ${s.longestStreak} 天上網</span>
          </div>
          <div class="mini-stat-card mini-stat-card--blue">
            <span class="mini-stat-label">深夜瀏覽占比 (0–5 點)</span>
            <span class="mini-stat-num">${s.time.nightPercent.toFixed(1)}%</span>
            <span class="mini-stat-sub">巔峰時段 ${esc(s.time.peakHourLabel)}</span>
          </div>
          <div class="mini-stat-card">
            <span class="mini-stat-label">最瘋狂的一天</span>
            <span class="mini-stat-num" style="font-size:1.45rem;">${s.time.peakDay ? esc(s.time.peakDay.dateKey) : '—'}</span>
            <span class="mini-stat-sub">${s.time.peakDay ? `單日狂點 ${s.time.peakDay.count.toLocaleString()} 次` : '無時間紀錄'}</span>
          </div>
        </div>
      </section>

      <div class="roast-strip">
        <span style="font-size:1.3rem;">🧨</span>
        <span>${esc(s.totalRoast)}　${esc(s.time.roast)}</span>
      </div>

      <!-- 四大指定主題分類 -->
      <section>
        <div class="section-header" style="margin-bottom:14px;">
          <div>
            <div class="section-eyebrow">SEARCH & TOPIC BREAKDOWN</div>
            <h2 class="section-title">你最常搜尋的四大主題</h2>
          </div>
          <span class="story-source-pill">每個分類都附贈一句毒舌短評</span>
        </div>
        <div class="core-grid">${coreCardsHtml}</div>
      </section>

      <!-- 社群媒體 + 成人專區 -->
      <section class="spotlight-grid">
        <article class="social-card">
          <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:12px;">
            <div>
              <div class="slide-eyebrow" style="color:#F5D0FE;">SOCIAL MEDIA</div>
              <h2 class="section-title" style="color:#fff;margin-top:4px;">📱 社群媒體總結</h2>
            </div>
            <div style="text-align:right;">
              <div style="font-family:var(--font-mono);font-size:2.3rem;font-weight:800;line-height:1;">${s.social.count.toLocaleString()}</div>
              <div style="font-size:0.82rem;opacity:0.8;margin-top:4px;">佔比 ${s.social.percent.toFixed(1)}%</div>
            </div>
          </div>
          <div class="platform-list">${socialPlatformsHtml}</div>
          <div class="slide-roast" style="background:rgba(245,208,254,0.16);border-color:rgba(245,208,254,0.3);">
            「${esc(s.social.roast)}」
          </div>
        </article>

        <article class="adult-card">
          <div>
            <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:12px;">
              <div>
                <div class="slide-eyebrow" style="color:#FB7185;">ADULT / NSFW</div>
                <h2 class="section-title" style="color:#fff;margin-top:4px;">🫣 成人網站統計</h2>
              </div>
              <button type="button" class="slide-privacy-toggle" id="ovPrivacyBtn">
                ${isCensored ? '🔒 顯示' : '👁 遮罩'}
              </button>
            </div>
            <div style="margin-top:18px;" class="${isCensored ? 'is-censored' : ''}">
              <div style="font-family:var(--font-mono);font-size:3rem;font-weight:800;color:#FB7185;line-height:1;">${s.adult.count.toLocaleString()}</div>
              <div style="font-size:0.86rem;opacity:0.78;margin-top:8px;">
                佔全年 ${s.adult.percent.toFixed(1)}% · 深夜占比 ${s.adult.nightPercent.toFixed(0)}%
                ${s.adult.peakDay ? ` · 最狂一天 ${esc(s.adult.peakDay.dateKey)} (${s.adult.peakDay.count} 次)` : ''}
              </div>
              <div class="keyword-pills" style="margin-top:14px;">${adultDomainsHtml}</div>
            </div>
          </div>

          <div class="slide-roast" style="background:rgba(251,113,133,0.14);border-color:rgba(251,113,133,0.32);">
            「${esc(s.adult.roast)}」
          </div>
        </article>
      </section>

      <!-- 時間與趨勢圖表 -->
      <section class="charts-grid">
        <div class="chart-panel">
          <div>
            <h3>全年 12 個月瀏覽趨勢</h3>
            <p class="chart-sub">最忙碌的月份是 <strong>${esc(s.time.peakMonthLabel)}</strong>，橘色標記為全年高峰。</p>
          </div>
          ${window.BrowseCharts.renderMonthlyChart(s.time.monthCounts, s.time.monthLabels)}
        </div>
        <div class="chart-panel">
          <div>
            <h3>星期活躍分佈</h3>
            <p class="chart-sub"><strong>${esc(s.time.peakWeekdayLabel)}</strong> 是你最容易打開一堆分頁的日子。</p>
          </div>
          ${window.BrowseCharts.renderWeekdayChart(s.time.weekdayCounts, s.time.weekdayLabels)}
        </div>
      </section>

      <div class="chart-panel">
        <div style="display:flex;justify-content:space-between;align-items:baseline;flex-wrap:wrap;gap:8px;">
          <div>
            <h3>24 小時上網作息曲線</h3>
            <p class="chart-sub">估計全年總上網時長約 <strong>${s.estimatedHours.toLocaleString()} 小時</strong>（約 ${s.estimatedDays} 天）。</p>
          </div>
          <span style="font-size:0.78rem;color:var(--ink-faint);">粉紅：凌晨 00–05 · 萊姆：尖峰時段</span>
        </div>
        ${window.BrowseCharts.renderHourlyChart(s.time.hourCounts, {
          accent: '#2B3BFF',
          nightColor: '#FF4D2D',
          peakColor: '#D7FF3E',
          textColor: '#6B7280',
          height: 170
        })}
      </div>

      <!-- 額外生活習慣分類 -->
      <section>
        <div class="section-header" style="margin-bottom:14px;">
          <div>
            <div class="section-eyebrow">BONUS CATEGORIES</div>
            <h2 class="section-title">更多被抓包的上網習慣</h2>
          </div>
        </div>
        <div class="bonus-grid">${bonusCardsHtml}</div>
      </section>

      <!-- 熱門搜尋詞 -->
      <section class="chart-panel">
        <div>
          <h3>年度熱門搜尋關鍵字</h3>
          <p class="chart-sub">從 Google / Bing / YouTube / 維基百科 / 蝦皮等網址自動解析。</p>
        </div>
        <div class="feature-strip" style="justify-content:flex-start;margin:4px 0 0;">${searchesHtml}</div>
      </section>

      <!-- Top 網站排行 -->
      <section class="domains-panel">
        <div class="domains-head">
          <div>
            <div class="section-eyebrow">MOST VISITED</div>
            <h2 class="section-title">最常造訪網站 Top 15</h2>
          </div>
          <input type="search" id="domainSearchInput" class="search-input" placeholder="篩選網域…" value="${esc(state.domainFilter)}" />
        </div>
        <div class="domain-table" id="domainTable">${domainsRowsHtml}</div>
      </section>
    `;

    // 綁定總覽頁面內的事件
    document.getElementById('ovExportBtn')?.addEventListener('click', handleExportPoster);
    document.getElementById('ovStoryBtn')?.addEventListener('click', () => switchViewMode('story'));
    document.getElementById('ovPrivacyBtn')?.addEventListener('click', togglePrivacy);
    document.getElementById('domainSearchInput')?.addEventListener('input', (e) => {
      state.domainFilter = e.target.value;
      const table = document.getElementById('domainTable');
      if (!table) return;
      const q = state.domainFilter.trim().toLowerCase();
      const filtered = q
        ? s.topDomains.filter((d) => d.domain.toLowerCase().includes(q))
        : s.topDomains;
      table.innerHTML = filtered.length > 0
        ? filtered.map((d, i) => {
            const adultRow = isAdultDomain(d.domain);
            const blurCls = state.privacyMode && adultRow ? 'is-censored' : '';
            const barW = Math.max(3, (d.count / maxDomainCount) * 100);
            return `
              <div class="domain-row">
                <div class="domain-rank">#${i + 1}</div>
                <div class="domain-info">
                  <div class="domain-name ${blurCls}">${esc(d.domain)}</div>
                  <div class="domain-roast ${blurCls}">${esc(d.roast)}</div>
                </div>
                <div class="domain-bar-wrap"><div class="domain-bar-fill" style="width:${barW.toFixed(1)}%;"></div></div>
                <div class="domain-count ${blurCls}">${d.count.toLocaleString()} 次</div>
              </div>
            `;
          }).join('')
        : '<p style="color:var(--ink-faint);margin:8px 0;">找不到符合搜尋條件的網站。</p>';
    });
  }

  /**
   * 切換故事模式 / 總覽報告模式
   */
  function switchViewMode(mode) {
    state.viewMode = mode;
    el.btnModeStory.classList.toggle('is-active', mode === 'story');
    el.btnModeStory.setAttribute('aria-selected', String(mode === 'story'));
    el.btnModeOverview.classList.toggle('is-active', mode === 'overview');
    el.btnModeOverview.setAttribute('aria-selected', String(mode === 'overview'));

    el.storyView.hidden = mode !== 'story';
    el.overviewView.hidden = mode !== 'overview';
    if (mode === 'story') renderStorySlide();
    else renderOverview();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  /**
   * 切換防社死模糊模式
   */
  function togglePrivacy() {
    state.privacyMode = !state.privacyMode;
    el.btnPrivacy.setAttribute('aria-pressed', String(state.privacyMode));
    el.privacyIcon.textContent = state.privacyMode ? '🔒' : '👁';
    el.privacyLabel.textContent = state.privacyMode ? '防社死：開' : '防社死：關';
    state.slides = buildSlides(state.stats);
    if (state.viewMode === 'story') renderStorySlide();
    else renderOverview();
    showToast(state.privacyMode ? '已開啟防社死模式，敏感數據已模糊' : '已關閉防社死模式');
  }

  /**
   * 下載海報 PNG
   */
  function handleExportPoster() {
    if (!state.stats) return;
    try {
      window.BrowseShareCard.downloadPosterPng(state.stats, state.privacyMode);
      showToast('已下載 1080×1920 年度回顧海報 PNG');
    } catch (err) {
      showToast('海報產生失敗：' + err.message);
    }
  }

  /**
   * 重新分析並顯示報告
   */
  function computeAndShow(yearOverride) {
    if (yearOverride !== undefined) {
      state.selectedYear = yearOverride;
    }
    state.stats = window.BrowseAnalyzer.analyzeHistory(state.rawParsed.entries, state.selectedYear);
    state.slides = buildSlides(state.stats);
    state.slideIndex = 0;

    el.landingView.hidden = true;
    el.reportControls.hidden = false;
    switchViewMode('story');
  }

  /**
   * 載入解析完成的資料並建立年份下拉選單
   */
  function loadParsedData(parsed, sourceLabel) {
    clearError();
    state.rawParsed = parsed;
    state.sourceLabel = sourceLabel;
    state.domainFilter = '';

    // 填充年份下拉選單
    el.yearSelect.innerHTML = '';
    const years = parsed.years || [];
    if (years.length > 1) {
      years.forEach((y) => {
        const opt = document.createElement('option');
        opt.value = String(y);
        opt.textContent = `${y} 年`;
        el.yearSelect.appendChild(opt);
      });
      const allOpt = document.createElement('option');
      allOpt.value = 'all';
      allOpt.textContent = '全部年份';
      el.yearSelect.appendChild(allOpt);
      state.selectedYear = String(years[0]);
      el.yearSelect.value = state.selectedYear;
    } else if (years.length === 1) {
      const opt = document.createElement('option');
      opt.value = String(years[0]);
      opt.textContent = `${years[0]} 年`;
      el.yearSelect.appendChild(opt);
      state.selectedYear = String(years[0]);
    } else {
      const opt = document.createElement('option');
      opt.value = 'all';
      opt.textContent = '全部紀錄';
      el.yearSelect.appendChild(opt);
      state.selectedYear = 'all';
    }

    computeAndShow(state.selectedYear);
    showToast(`解析成功！共讀取 ${parsed.entries.length.toLocaleString()} 筆紀錄`);
  }

  /**
   * 處理使用者上傳的 JSON 檔案
   */
  function handleFile(file) {
    if (!file) return;
    clearError();
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = window.BrowseParser.parseHistoryJson(String(reader.result));
        loadParsedData(parsed, `${file.name} (${parsed.format})`);
      } catch (err) {
        showError('無法解析檔案：' + err.message);
      }
    };
    reader.onerror = () => {
      showError('讀取檔案時發生錯誤，請再試一次。');
    };
    reader.readAsText(file, 'utf-8');
  }

  /**
   * 返回首頁上傳畫面
   */
  function goHome() {
    el.reportControls.hidden = true;
    el.storyView.hidden = true;
    el.overviewView.hidden = true;
    el.landingView.hidden = false;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  // ==================== 事件綁定 ====================
  el.btnHome.addEventListener('click', goHome);
  el.btnReupload.addEventListener('click', () => {
    el.fileInput.value = '';
    el.fileInput.click();
  });
  el.btnChooseFile.addEventListener('click', (e) => {
    e.stopPropagation();
    el.fileInput.value = '';
    el.fileInput.click();
  });
  el.dropzone.addEventListener('click', (e) => {
    if (e.target.closest('button')) return;
    el.fileInput.value = '';
    el.fileInput.click();
  });
  el.dropzone.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      el.fileInput.click();
    }
  });
  el.fileInput.addEventListener('change', (e) => {
    const file = e.target.files && e.target.files[0];
    if (file) handleFile(file);
  });

  // 拖曳上傳
  ['dragenter', 'dragover'].forEach((evt) => {
    el.dropzone.addEventListener(evt, (e) => {
      e.preventDefault();
      el.dropzone.classList.add('is-dragover');
    });
  });
  ['dragleave', 'drop'].forEach((evt) => {
    el.dropzone.addEventListener(evt, (e) => {
      e.preventDefault();
      el.dropzone.classList.remove('is-dragover');
    });
  });
  el.dropzone.addEventListener('drop', (e) => {
    const file = e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files[0];
    if (file) handleFile(file);
  });

  // 一鍵示範資料
  el.btnTrySample.addEventListener('click', (e) => {
    e.stopPropagation();
    try {
      const sampleJson = window.BrowseSample.buildSampleHistoryJson();
      const parsed = window.BrowseParser.parseHistoryJson(sampleJson);
      loadParsedData(parsed, '2026 示範資料');
    } catch (err) {
      showError('載入示範資料失敗：' + err.message);
    }
  });

  // 導覽控制
  el.yearSelect.addEventListener('change', (e) => {
    computeAndShow(e.target.value);
  });
  el.btnModeStory.addEventListener('click', () => switchViewMode('story'));
  el.btnModeOverview.addEventListener('click', () => switchViewMode('overview'));
  el.btnPrivacy.addEventListener('click', togglePrivacy);
  el.btnExportPoster.addEventListener('click', handleExportPoster);
  el.btnJumpOverview.addEventListener('click', () => switchViewMode('overview'));

  // 故事翻頁控制
  el.btnPrevSlide.addEventListener('click', () => goToSlide(state.slideIndex - 1));
  el.btnNextSlide.addEventListener('click', () => goToSlide(state.slideIndex + 1));
  el.tapPrev.addEventListener('click', () => goToSlide(state.slideIndex - 1));
  el.tapNext.addEventListener('click', () => goToSlide(state.slideIndex + 1));

  // 鍵盤導覽
  document.addEventListener('keydown', (e) => {
    if (el.storyView.hidden) return;
    if (e.target && ['INPUT', 'TEXTAREA', 'SELECT'].includes(e.target.tagName)) return;
    if (e.key === 'ArrowRight' || e.key === ' ') {
      e.preventDefault();
      goToSlide(state.slideIndex + 1);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      goToSlide(state.slideIndex - 1);
    }
  });

  // 手機觸控滑動翻頁
  let touchStartX = 0;
  el.storySlideContainer.addEventListener('touchstart', (e) => {
    touchStartX = e.changedTouches[0].clientX;
  }, { passive: true });
  el.storySlideContainer.addEventListener('touchend', (e) => {
    const dx = e.changedTouches[0].clientX - touchStartX;
    if (Math.abs(dx) > 50) {
      if (dx < 0) goToSlide(state.slideIndex + 1);
      else goToSlide(state.slideIndex - 1);
    }
  }, { passive: true });
})();
