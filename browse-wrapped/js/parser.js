/* ==========================================================================
   瀏覽回顧 Wrapped — 多格式瀏覽紀錄 JSON 解析器
   支援：
   - Google Takeout (Chrome/History.json): { "Browser History": [{ url, title, time_usec }] }
   - Chrome / Edge / Brave / Arc 匯出外掛 JSON: [{ url, title, lastVisitTime, visitCount }]
   - Firefox JSON / Places 匯出: { uri/url, title, dateAdded/lastVisitDate }
   - 泛用 JSON 陣列或包裝物件: { history / items / data / visits / records }
   - 自動辨識 WebKit 1601 微秒、Unix 微秒、Unix 毫秒、Unix 秒、ISO 字串
   ========================================================================== */

(function (global) {
  'use strict';

  const WEBKIT_EPOCH_OFFSET_MS = 11644473600000; // 1601-01-01 -> 1970-01-01 (ms)
  const MIN_VALID_MS = Date.UTC(2000, 0, 1);
  const MAX_VALID_MS = Date.UTC(2035, 11, 31);

  /**
   * 智慧轉換各種時間格式為 Unix 毫秒時間戳
   */
  function parseTimestamp(raw) {
    if (raw === null || raw === undefined || raw === '') return null;

    if (typeof raw === 'string') {
      const trimmed = raw.trim();
      if (/^\d+(\.\d+)?$/.test(trimmed)) {
        return parseTimestamp(Number(trimmed));
      }
      const parsed = Date.parse(trimmed);
      if (!Number.isNaN(parsed) && parsed >= MIN_VALID_MS && parsed <= MAX_VALID_MS) {
        return parsed;
      }
      return null;
    }

    if (typeof raw !== 'number' || !Number.isFinite(raw) || raw <= 0) {
      return null;
    }

    // Chrome/Edge SQLite WebKit epoch (microseconds since 1601-01-01) ~ 1.3e16
    if (raw >= 1e16) {
      const ms = raw / 1000 - WEBKIT_EPOCH_OFFSET_MS;
      if (ms >= MIN_VALID_MS && ms <= MAX_VALID_MS) return Math.round(ms);
    }

    // Unix microseconds (e.g., Google Takeout time_usec, Firefox PRTime) ~ 1.7e15
    if (raw >= 1e14 && raw < 1e16) {
      const ms = raw / 1000;
      if (ms >= MIN_VALID_MS && ms <= MAX_VALID_MS) return Math.round(ms);
    }

    // Unix milliseconds ~ 1.7e12
    if (raw >= 1e11 && raw < 1e14) {
      if (raw >= MIN_VALID_MS && raw <= MAX_VALID_MS) return Math.round(raw);
    }

    // Unix seconds ~ 1.7e9
    if (raw >= 9e8 && raw < 1e11) {
      const ms = raw * 1000;
      if (ms >= MIN_VALID_MS && ms <= MAX_VALID_MS) return Math.round(ms);
    }

    // macOS Cocoa / Safari Core Data epoch (seconds since 2001-01-01)
    if (raw >= 1e7 && raw < 9e8) {
      const ms = (raw + 978307200) * 1000;
      if (ms >= MIN_VALID_MS && ms <= MAX_VALID_MS) return Math.round(ms);
    }

    return null;
  }

  /**
   * 遞迴尋找 JSON 中最可能是瀏覽紀錄陣列的欄位
   */
  function extractRawArray(data) {
    if (Array.isArray(data)) return { items: data, format: 'JSON 陣列格式' };
    if (!data || typeof data !== 'object') {
      throw new Error('JSON 內容既不是陣列也不是物件，無法辨識為瀏覽紀錄。');
    }

    const knownKeys = [
      { key: 'Browser History', label: 'Google Takeout (Chrome 瀏覽紀錄)' },
      { key: 'browser_history', label: 'Chrome 瀏覽紀錄' },
      { key: 'history', label: 'History JSON 匯出檔' },
      { key: 'History', label: 'History JSON 匯出檔' },
      { key: 'items', label: '外掛匯出 JSON (items)' },
      { key: 'visits', label: 'Visits JSON 匯出檔' },
      { key: 'records', label: 'Records JSON 匯出檔' },
      { key: 'entries', label: 'Entries JSON 匯出檔' },
      { key: 'data', label: 'Data JSON 匯出檔' },
      { key: 'urls', label: 'URLs JSON 匯出檔' }
    ];

    for (const candidate of knownKeys) {
      if (Array.isArray(data[candidate.key])) {
        return { items: data[candidate.key], format: candidate.label };
      }
    }

    // 支援 Firefox Places JSON (樹狀 children 遞迴展開)
    if (Array.isArray(data.children)) {
      const flat = [];
      const stack = [...data.children];
      while (stack.length > 0 && flat.length < 500000) {
        const node = stack.pop();
        if (!node || typeof node !== 'object') continue;
        if (node.uri || node.url) flat.push(node);
        if (Array.isArray(node.children)) {
          for (const child of node.children) stack.push(child);
        }
      }
      if (flat.length > 0) return { items: flat, format: 'Firefox Places JSON' };
    }

    // 最後嘗試找物件底下最大的陣列
    let bestArr = null;
    let bestKey = '';
    for (const [k, v] of Object.entries(data)) {
      if (Array.isArray(v) && (!bestArr || v.length > bestArr.length)) {
        bestArr = v;
        bestKey = k;
      }
    }
    if (bestArr && bestArr.length > 0) {
      return { items: bestArr, format: `自訂 JSON (${bestKey})` };
    }

    throw new Error('在這個 JSON 檔案中找不到任何瀏覽紀錄陣列。');
  }

  /**
   * 簡化網域名稱（移除 www. 與 m. 前綴，保留重要子網域如 music.youtube.com / open.spotify.com）
   */
  function normalizeDomain(hostname) {
    if (!hostname) return '';
    let h = hostname.toLowerCase().trim();
    if (h.startsWith('www.')) h = h.slice(4);
    else if (h.startsWith('mobile.')) h = h.slice(7);
    else if (h.startsWith('m.')) h = h.slice(2);
    return h;
  }

  /**
   * 從 URL 提取搜尋關鍵字（支援 Google / Bing / YouTube / DuckDuckGo / Wikipedia / 蝦皮等）
   */
  function extractSearchQuery(urlObj, domain) {
    const rules = global.BrowseRules ? global.BrowseRules.SEARCH_ENGINE_PARAMS : [];
    const params = urlObj.searchParams;
    const path = urlObj.pathname.toLowerCase();

    for (const rule of rules) {
      if (rule.hosts.some((h) => domain.includes(h))) {
        for (const p of rule.params) {
          const val = params.get(p);
          if (val && val.trim().length > 0) {
            return {
              query: val.trim().replace(/\+/g, ' '),
              engine: domain
            };
          }
        }
      }
    }

    // Google / Bing / Yahoo 以外的常見搜尋路徑 fallback
    if (path.includes('/search') || path.includes('/results')) {
      for (const p of ['q', 'query', 'search_query', 'keyword', 'k', 's', 'term', 'p']) {
        const val = params.get(p);
        if (val && val.trim().length > 1) {
          return {
            query: val.trim().replace(/\+/g, ' '),
            engine: domain
          };
        }
      }
    }
    return null;
  }

  /**
   * 判斷是否為應該忽略的內部協定 URL
   */
  function isIgnorableUrl(urlStr) {
    return /^(chrome|edge|about|brave|opera|arc|file|chrome-extension|moz-extension|devtools|data|blob|javascript):/i.test(urlStr);
  }

  /**
   * 主解析函式
   * @param {string|object|array} input - JSON 字串或已解析物件
   * @returns {{ entries: Array, format: string, skippedCount: number, years: number[] }}
   */
  function parseHistoryJson(input) {
    let parsedData = input;
    if (typeof input === 'string') {
      const cleaned = input.replace(/^\uFEFF/, '').trim();
      if (!cleaned) throw new Error('檔案內容是空的。');
      try {
        parsedData = JSON.parse(cleaned);
      } catch (err) {
        throw new Error('JSON 格式錯誤，請確認匯出檔完整且未損壞：' + err.message);
      }
    }

    const { items, format } = extractRawArray(parsedData);
    const entries = [];
    const yearSet = new Set();
    let skippedCount = 0;

    for (let i = 0; i < items.length; i++) {
      const item = items[i];
      if (!item || typeof item !== 'object') {
        skippedCount++;
        continue;
      }

      const rawUrl = item.url || item.uri || item.href || item.link || '';
      if (typeof rawUrl !== 'string' || !rawUrl.trim() || isIgnorableUrl(rawUrl.trim())) {
        skippedCount++;
        continue;
      }

      let urlObj;
      try {
        const normalizedInput = /^https?:\/\//i.test(rawUrl.trim())
          ? rawUrl.trim()
          : 'https://' + rawUrl.trim();
        urlObj = new URL(normalizedInput);
      } catch {
        skippedCount++;
        continue;
      }

      const domain = normalizeDomain(urlObj.hostname);
      if (!domain || !domain.includes('.')) {
        skippedCount++;
        continue;
      }

      const rawTime =
        item.time_usec ??
        item.lastVisitTime ??
        item.last_visit_time ??
        item.visitTime ??
        item.visit_time ??
        item.visitedAt ??
        item.visited_at ??
        item.lastVisitDate ??
        item.dateAdded ??
        item.date_added ??
        item.timestamp ??
        item.time ??
        item.date ??
        item.created_at;

      const timestamp = parseTimestamp(rawTime);
      const date = timestamp ? new Date(timestamp) : null;
      const year = date ? date.getFullYear() : null;
      if (year) yearSet.add(year);

      const title = typeof item.title === 'string' ? item.title.trim() : '';
      // 注意：Google Takeout 每筆就是一次造訪；部分外掛會帶 visitCount 欄位
      const rawCount = Number(item.visitCount ?? item.visit_count ?? item.count ?? 1);
      const weight = Number.isFinite(rawCount) && rawCount >= 1 && rawCount <= 50000 ? Math.round(rawCount) : 1;

      const searchInfo = extractSearchQuery(urlObj, domain);

      entries.push({
        url: urlObj.href,
        domain,
        path: (urlObj.pathname + urlObj.search).toLowerCase(),
        title,
        timestamp,
        year,
        month: date ? date.getMonth() : null,
        day: date ? date.getDate() : null,
        weekday: date ? date.getDay() : null, // 0=日..6=六
        hour: date ? date.getHours() : null,
        dateKey: date
          ? `${year}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`
          : null,
        weight,
        searchQuery: searchInfo ? searchInfo.query : null,
        searchEngine: searchInfo ? searchInfo.engine : null
      });
    }

    if (entries.length === 0) {
      throw new Error('雖然成功讀取 JSON，但沒有找到任何有效的網頁瀏覽紀錄。請確認檔案內包含 url 欄位。');
    }

    // 偵測是否為含 visitCount 的彙總格式（避免 Google Takeout 重複計算）
    const hasVisitCounts = entries.some((e) => e.weight > 1);
    const years = Array.from(yearSet).sort((a, b) => b - a);

    return {
      entries,
      format,
      rawCount: items.length,
      skippedCount,
      years,
      hasVisitCounts
    };
  }

  global.BrowseParser = {
    parseHistoryJson,
    parseTimestamp,
    normalizeDomain,
    extractSearchQuery
  };
})(window);
