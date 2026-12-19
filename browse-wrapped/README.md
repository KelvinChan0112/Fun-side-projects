# 瀏覽回顧 Wrapped (Browse History Wrapped)

一個以**繁體中文**打造的**純靜態網站**，匯入瀏覽器匯出的 JSON 瀏覽紀錄後，在你的瀏覽器本地端分析並生成像 Spotify Wrapped / Discord Checkpoint / Steam Year in Review 一樣的年度上網毒舌回顧。

> 🔒 **100% 隱私優先**：沒有任何後端伺服器、不連網傳送資料、不寫入追蹤碼。所有解析與海報繪製都在你的瀏覽器記憶體裡完成。

## 功能特色

- **多格式 JSON 自動解析**
  - Google Takeout `Chrome/History.json` (`{ "Browser History": [...] }`)
  - Chrome / Edge / Brave / Arc 擴充套件匯出 JSON (`lastVisitTime` / `visitCount`)
  - Firefox Places / 泛用 JSON 陣列格式
  - 自動辨識 WebKit 1601 微秒、Unix 微秒 / 毫秒 / 秒與 ISO 8601 時間格式
- **雙檢視模式**
  - **互動故事模式 (Story Slides)**：12 張 Wrapped 風格卡片，支援鍵盤 (`←` / `→` / `Space`)、點擊左右側與手機滑動翻頁
  - **總覽報告模式 (Overview Bento)**：極簡純白背景搭配繽紛重點卡片、SVG 圖表與網站搜尋篩選
- **完整分類與專屬毒舌短評**
  - 總瀏覽網站數、不重複網域、平均每日、最長連續天數、24 小時作息、月份趨勢與星期分佈
  - 四大指定主題：**音樂**、**犯罪與社會案件**、**冷知識與隨機事實**、**疾病與健康焦慮**
  - **社群媒體深度剖析**（含 X/Twitter、IG、Threads、Reddit、PTT、Dcard、TikTok、Discord、Facebook、LinkedIn 等；重度 X 使用者會觸發專屬彩蛋毒舌梗 😉）
  - **成人網站 / 紳士專區統計**，附 **防社死模糊模式**（同時保護故事模式、總覽報告、Top 15 網站與匯出的 PNG 海報）
  - 額外加分分類：科技與 AI 開發、影音與追劇、購物與剁手、遊戲、美食與吃喝、新聞與時事
- **高畫質海報匯出**：一鍵下載 `1080×1920` IG 限時動態比例 PNG 海報
- **內建 2026 示範資料**：不用先準備檔案也能立即體驗

## 本機執行

純靜態網站，直接雙擊 `index.html` 即可開啟，或使用任何靜態伺服器預覽：

```bash
npx serve .
# 或
python -m http.server 8000
```

## 部署到靜態網站

不需要任何建置指令（Build Step），直接上傳整個資料夾即可：

- **GitHub Pages**：推送到 repo 後於 Settings → Pages 選擇 `/` (root)
- **Cloudflare Pages / Netlify Drop**：直接拖曳整個 `browse-wrapped` 資料夾部署
- **Vercel**：匯入 repo，Framework Preset 選 `Other`

## 驗證腳本

```bash
node scripts/verify.mjs
```
