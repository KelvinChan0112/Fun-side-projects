import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import assert from 'node:assert/strict';

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1')), '..');

// 在乾淨的 sandbox window 環境載入所有瀏覽器腳本
const sandbox = {
  console,
  URL,
  Date,
  Math,
  Number,
  String,
  Array,
  Object,
  Map,
  Set,
  RegExp,
  JSON,
  encodeURIComponent,
  decodeURIComponent
};
sandbox.window = sandbox;
vm.createContext(sandbox);

for (const file of ['js/data-rules.js', 'js/parser.js', 'js/analyzer.js', 'js/sample-data.js', 'js/charts.js']) {
  const code = fs.readFileSync(path.join(root, file), 'utf8');
  vm.runInContext(code, sandbox, { filename: file });
}

const { BrowseParser, BrowseAnalyzer, BrowseSample, BrowseCharts } = sandbox;

// 1. 測試時間戳記自動辨識
const knownMs = Date.UTC(2026, 5, 15, 14, 30, 0);
const webkitUsec = (knownMs + 11644473600000) * 1000;
assert.equal(BrowseParser.parseTimestamp(webkitUsec), knownMs, 'WebKit 1601 微秒解析失敗');
assert.equal(BrowseParser.parseTimestamp(knownMs * 1000), knownMs, 'Unix 微秒解析失敗');
assert.equal(BrowseParser.parseTimestamp(knownMs), knownMs, 'Unix 毫秒解析失敗');
assert.equal(BrowseParser.parseTimestamp(Math.floor(knownMs / 1000)), knownMs, 'Unix 秒解析失敗');
assert.equal(BrowseParser.parseTimestamp('2026-06-15T14:30:00.000Z'), knownMs, 'ISO 字串解析失敗');
assert.equal(BrowseParser.parseTimestamp('invalid'), null, '無效時間應回傳 null');

// 2. 測試多格式 JSON 解析
const takeout = BrowseParser.parseHistoryJson(JSON.stringify({
  'Browser History': [
    { url: 'https://www.google.com/search?q=' + encodeURIComponent('企鵝有沒有膝蓋'), title: '企鵝有沒有膝蓋 - Google', time_usec: knownMs * 1000 },
    { url: 'chrome://settings', title: '設定', time_usec: knownMs * 1000 }
  ]
}));
assert.equal(takeout.entries.length, 1, 'Google Takeout 應過濾 chrome://');
assert.equal(takeout.entries[0].searchQuery, '企鵝有沒有膝蓋', '搜尋字串解析錯誤');

const chromeExt = BrowseParser.parseHistoryJson([
  { url: 'https://x.com/home', title: 'Home / X', lastVisitTime: knownMs, visitCount: 50 },
  { url: 'https://www.pornhub.com/', title: 'Test', lastVisitTime: knownMs, visitCount: 3 }
]);
assert.equal(chromeExt.entries[0].weight, 50, '應正確讀取 visitCount');
assert.equal(chromeExt.hasVisitCounts, true);

const firefoxPlaces = BrowseParser.parseHistoryJson({
  children: [
    {
      title: 'Folder',
      children: [
        { uri: 'https://zh.wikipedia.org/wiki/章魚', title: '章魚 - 維基百科', dateAdded: knownMs * 1000 }
      ]
    }
  ]
});
assert.equal(firefoxPlaces.entries.length, 1, 'Firefox Places 樹狀結構應正確展開');

assert.throws(() => BrowseParser.parseHistoryJson('{bad json'), '毀損 JSON 必須拋出錯誤');

// 3. 測試完整 2026 示範資料分析
const sampleJson = BrowseSample.buildSampleHistoryJson();
const parsedSample = BrowseParser.parseHistoryJson(sampleJson);
const stats = BrowseAnalyzer.analyzeHistory(parsedSample.entries, '2026');

assert.ok(stats.totalVisits > 4000, `示範資料筆數過少: ${stats.totalVisits}`);
assert.ok(stats.uniqueDomains >= 30, `不重複網域過少: ${stats.uniqueDomains}`);

const catMap = Object.fromEntries(stats.categories.map((c) => [c.id, c]));
for (const requiredId of ['music', 'crime', 'random_facts', 'diseases', 'social', 'adult']) {
  const c = catMap[requiredId];
  assert.ok(c, `缺少必要分類: ${requiredId}`);
  assert.ok(c.count > 0, `分類 ${requiredId} 次數應大於 0`);
  assert.ok(typeof c.roast === 'string' && c.roast.length > 5, `分類 ${requiredId} 缺少毒舌短評`);
}

// 驗證所有分類（含額外分類）都有毒舌短評
for (const c of stats.categories) {
  assert.ok(c.roast && c.roast.trim().length > 5, `分類 ${c.id} 沒有毒舌短評`);
}

// 驗證 X/Twitter 居冠時觸發 wink 梗
assert.equal(stats.social.topPlatform.id, 'x', '示範資料社群第一名應為 X');
assert.ok(stats.social.roast.includes('X') && stats.social.roast.includes('😉'), `X 毒舌梗未觸發: ${stats.social.roast}`);

// 4. 驗證零資料 / 無時間戳邊緣情況
const minimalParsed = BrowseParser.parseHistoryJson([
  { url: 'https://example.com', title: 'Example' }
]);
const minimalStats = BrowseAnalyzer.analyzeHistory(minimalParsed.entries, 'all');
assert.equal(minimalStats.totalVisits, 1);
assert.equal(minimalStats.adult.count, 0);
assert.equal(minimalStats.social.count, 0);
assert.ok(minimalStats.adult.roast.length > 5);
assert.ok(minimalStats.social.roast.length > 5);

// 5. 驗證 SVG 圖表輸出
const hourlySvg = BrowseCharts.renderHourlyChart(stats.time.hourCounts);
const monthlySvg = BrowseCharts.renderMonthlyChart(stats.time.monthCounts, stats.time.monthLabels);
const weekdayHtml = BrowseCharts.renderWeekdayChart(stats.time.weekdayCounts, stats.time.weekdayLabels);
assert.ok(hourlySvg.startsWith('<svg') && hourlySvg.endsWith('</svg>'));
assert.ok(monthlySvg.startsWith('<svg') && monthlySvg.endsWith('</svg>'));
assert.ok(weekdayHtml.includes('weekday-row'));

console.log('✅ 所有單元與整合測試通過！');
console.log('📊 示範資料摘要:', {
  year: stats.yearLabel,
  totalVisits: stats.totalVisits,
  uniqueDomains: stats.uniqueDomains,
  activeDays: stats.activeDays,
  peakDay: stats.time.peakDay,
  peakHour: stats.time.peakHourLabel,
  nightPercent: stats.time.nightPercent.toFixed(1) + '%',
  persona: stats.persona.title,
  music: catMap.music.count,
  crime: catMap.crime.count,
  random_facts: catMap.random_facts.count,
  diseases: catMap.diseases.count,
  social: stats.social.count,
  topSocial: stats.social.topPlatform.name,
  socialRoast: stats.social.roast,
  adult: stats.adult.count
});
