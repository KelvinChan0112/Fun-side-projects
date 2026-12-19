/* ==========================================================================
   瀏覽回顧 Wrapped — 內建示範資料產生器 (2026 年模擬真實瀏覽紀錄)
   使用固定種子亂數，確保每次開啟示範結果一致且生動好笑
   ========================================================================== */

(function (global) {
  'use strict';

  function createRng(seed) {
    let s = seed >>> 0;
    return function () {
      s = (s * 1664525 + 1013904223) >>> 0;
      return s / 4294967296;
    };
  }

  function pick(rng, arr) {
    return arr[Math.floor(rng() * arr.length)];
  }

  function buildSampleHistoryJson() {
    const rng = createRng(20261219);
    const records = [];

    const musicItems = [
      ['https://open.spotify.com/playlist/37i9dQZF1DX0XUsuxWHRQd', 'Spotify – RapCaviar'],
      ['https://open.spotify.com/track/4uLU6hMCjMI75M1A2tKUQC', 'Spotify – 深夜單曲循環'],
      ['https://music.youtube.com/watch?v=jfKfPfyJRdk', 'lofi hip hop radio – beats to relax/study to'],
      ['https://genius.com/lyrics/yoasobi-idol', 'YOASOBI – Idol 歌詞 | Genius'],
      ['https://mojim.com/twy100001.htm', '草東沒有派對 大風吹 歌詞 - 魔鏡歌詞網'],
      ['https://www.kkbox.com/tw/tc/playlist', 'KKBOX 華語新歌即時榜'],
      ['https://tixcraft.com/activity', '拓元售票 演唱會搶票'],
      ['https://www.google.com/search?q=' + encodeURIComponent('五月天 演唱會 歌詞'), '五月天 演唱會 歌詞 - Google 搜尋'],
      ['https://www.google.com/search?q=' + encodeURIComponent('告五人 披星戴月的想你 吉他譜'), '告五人 披星戴月的想你 吉他譜 - Google 搜尋'],
      ['https://www.google.com/search?q=' + encodeURIComponent('日本 city pop 歌單 推薦'), '日本 city pop 歌單 推薦 - Google 搜尋'],
      ['https://www.google.com/search?q=' + encodeURIComponent('深夜適合聽的獨立樂團'), '深夜適合聽的獨立樂團 - Google 搜尋'],
      ['https://streetvoice.com/discover', 'StreetVoice 街聲 – 獨立音樂']
    ];

    const crimeItems = [
      ['https://www.youtube.com/watch?v=crime01', '【懸案解析】震驚日本的世田谷一家殺害事件 - YouTube'],
      ['https://www.youtube.com/watch?v=crime02', '真實犯罪紀錄片：史上最完美銀行搶劫案 - YouTube'],
      ['https://www.reddit.com/r/UnresolvedMysteries/', 'r/UnresolvedMysteries – Reddit'],
      ['https://www.reddit.com/r/TrueCrime/', 'r/TrueCrime – Reddit'],
      ['https://murderpedia.org/male.Z/z/zodiac.htm', 'Zodiac Killer | Murderpedia'],
      ['https://judgment.judicial.gov.tw/', '司法院裁判書系統 判決書查詢'],
      ['https://www.google.com/search?q=' + encodeURIComponent('黃道十二宮殺手 懸案 最新進展'), '黃道十二宮殺手 懸案 最新進展 - Google 搜尋'],
      ['https://www.google.com/search?q=' + encodeURIComponent('台灣 十大未解命案'), '台灣 十大未解命案 - Google 搜尋'],
      ['https://www.google.com/search?q=' + encodeURIComponent('法醫 驗屍 時間 判斷'), '法醫 驗屍 時間 判斷 - Google 搜尋'],
      ['https://www.google.com/search?q=' + encodeURIComponent('連環殺手 心理側寫 紀錄片'), '連環殺手 心理側寫 紀錄片 - Google 搜尋'],
      ['https://www.google.com/search?q=' + encodeURIComponent('虛擬貨幣 洗錢 詐欺 案例'), '虛擬貨幣 洗錢 詐欺 案例 - Google 搜尋']
    ];

    const factsItems = [
      ['https://zh.wikipedia.org/wiki/%E7%AB%A0%E9%AD%9A', '章魚 - 維基百科，自由的百科全書'],
      ['https://zh.wikipedia.org/wiki/%E7%BE%85%E9%A6%AC%E5%B8%9D%E5%9C%8B', '羅馬帝國下水道與歷史 - 維基百科'],
      ['https://en.wikipedia.org/wiki/List_of_common_misconceptions', 'List of common misconceptions - Wikipedia'],
      ['https://www.reddit.com/r/todayilearned/', 'r/todayilearned – Reddit'],
      ['https://www.reddit.com/r/explainlikeimfive/', 'r/explainlikeimfive – Reddit'],
      ['https://pansci.asia/archives/360123', '為什麼貓咪總是把東西推下桌子？ – 泛科學'],
      ['https://www.google.com/search?q=' + encodeURIComponent('為什麼天空是藍色的 冷知識'), '為什麼天空是藍色的 冷知識 - Google 搜尋'],
      ['https://www.google.com/search?q=' + encodeURIComponent('企鵝有沒有膝蓋 真的嗎'), '企鵝有沒有膝蓋 真的嗎 - Google 搜尋'],
      ['https://www.google.com/search?q=' + encodeURIComponent('如果掉進黑洞會怎樣'), '如果掉進黑洞會怎樣 - Google 搜尋'],
      ['https://www.google.com/search?q=' + encodeURIComponent('睡前突然抽動 為什麼'), '睡前突然抽動 為什麼 - Google 搜尋'],
      ['https://www.google.com/search?q=' + encodeURIComponent('古埃及人真的會喝啤酒發薪水嗎'), '古埃及人真的會喝啤酒發薪水嗎 - Google 搜尋'],
      ['https://www.google.com/search?q=' + encodeURIComponent('海豚睡覺只閉一隻眼睛'), '海豚睡覺只閉一隻眼睛 - Google 搜尋'],
      ['https://www.wikihow.com/Fold-an-Origami-Crane', 'How to Fold an Origami Crane - wikiHow']
    ];

    const diseaseItems = [
      ['https://www.webmd.com/symptoms/default.htm', 'Symptom Checker – WebMD'],
      ['https://www.mayoclinic.org/diseases-conditions', 'Diseases & Conditions – Mayo Clinic'],
      ['https://helloyishi.com.tw/health-knowledge/', 'Hello 醫師 – 症狀與疾病百科'],
      ['https://www.commonhealth.com.tw/', '康健雜誌 – 健康焦慮與保養'],
      ['https://heho.com.tw/', 'Heho 健康'],
      ['https://www.google.com/search?q=' + encodeURIComponent('左邊頭痛 症狀 癌症'), '左邊頭痛 症狀 癌症 - Google 搜尋'],
      ['https://www.google.com/search?q=' + encodeURIComponent('喉嚨痛 發燒 掛哪一科'), '喉嚨痛 發燒 掛哪一科 - Google 搜尋'],
      ['https://www.google.com/search?q=' + encodeURIComponent('胃食道逆流 症狀 吃什麼藥'), '胃食道逆流 症狀 吃什麼藥 - Google 搜尋'],
      ['https://www.google.com/search?q=' + encodeURIComponent('半夜心悸 失眠 原因'), '半夜心悸 失眠 原因 - Google 搜尋'],
      ['https://www.google.com/search?q=' + encodeURIComponent('皮膚起紅疹 過敏 還是濕疹'), '皮膚起紅疹 過敏 還是濕疹 - Google 搜尋'],
      ['https://www.google.com/search?q=' + encodeURIComponent('手指突然麻掉 危險嗎'), '手指突然麻掉 危險嗎 - Google 搜尋'],
      ['https://www.google.com/search?q=' + encodeURIComponent('維他命 D 缺乏 症狀'), '維他命 D 缺乏 症狀 - Google 搜尋']
    ];

    // 社群媒體 — 故意讓 X 居冠，觸發經典 wink 毒舌短評
    const socialWeighted = [
      { weight: 38, url: 'https://x.com/home', title: '首頁 / X' },
      { weight: 18, url: 'https://x.com/explore', title: '探索 / X' },
      { weight: 14, url: 'https://x.com/notifications', title: '通知 / X' },
      { weight: 28, url: 'https://www.instagram.com/', title: 'Instagram' },
      { weight: 22, url: 'https://www.threads.net/', title: 'Threads – 看看大家在脆上聊什麼' },
      { weight: 16, url: 'https://www.reddit.com/', title: 'Reddit - Dive into anything' },
      { weight: 12, url: 'https://www.ptt.cc/bbs/Gossiping/index.html', title: '看板 Gossiping - 批踢踢實業坊' },
      { weight: 10, url: 'https://www.dcard.tw/f', title: 'Dcard – 熱門文章' },
      { weight: 7, url: 'https://discord.com/channels/@me', title: 'Discord' },
      { weight: 6, url: 'https://www.facebook.com/', title: 'Facebook' },
      { weight: 5, url: 'https://www.tiktok.com/foryou', title: 'TikTok - Make Your Day' },
      { weight: 4, url: 'https://www.linkedin.com/feed/', title: 'Feed | LinkedIn' },
      { weight: 4, url: 'https://forum.gamer.com.tw/', title: '巴哈姆特電玩資訊站' }
    ];

    const adultItems = [
      ['https://www.pornhub.com/', 'Free Porn Videos & XXX Movies'],
      ['https://missav.ai/dm18/new', 'MissAV – 熱門精選'],
      ['https://jable.tv/latest-updates/', 'Jable.tv'],
      ['https://nhentai.net/', 'nhentai: hentai doujinshi'],
      ['https://www.xvideos.com/', 'XVIDEOS.COM'],
      ['https://hanime1.me/', 'Hanime1.me']
    ];

    const techItems = [
      ['https://github.com/trending', 'Trending repositories on GitHub'],
      ['https://chatgpt.com/', 'ChatGPT'],
      ['https://claude.ai/new', 'Claude'],
      ['https://gemini.google.com/app', 'Gemini'],
      ['https://stackoverflow.com/questions', 'Stack Overflow'],
      ['https://developer.mozilla.org/zh-TW/', 'MDN Web Docs'],
      ['https://news.ycombinator.com/', 'Hacker News'],
      ['https://www.google.com/search?q=' + encodeURIComponent('css grid 置中 error bug'), 'css grid 置中 error bug - Google 搜尋'],
      ['https://www.google.com/search?q=' + encodeURIComponent('typescript generic 教學'), 'typescript generic 教學 - Google 搜尋'],
      ['https://www.ithome.com.tw/', 'iThome 新聞']
    ];

    const videoItems = [
      ['https://www.youtube.com/', 'YouTube'],
      ['https://www.youtube.com/watch?v=dQw4w9WgXcQ', '今天又不小心滑到的推薦影片 - YouTube'],
      ['https://www.netflix.com/browse', '首頁 – Netflix'],
      ['https://ani.gamer.com.tw/', '巴哈姆特動畫瘋'],
      ['https://www.twitch.tv/directory', 'Twitch – 瀏覽實況']
    ];

    const shoppingItems = [
      ['https://shopee.tw/', '蝦皮購物 | 花得更少買得更好'],
      ['https://24h.pchome.com.tw/', 'PChome 24h購物'],
      ['https://www.momoshop.com.tw/', 'momo購物網'],
      ['https://www.amazon.co.jp/', 'Amazon.co.jp'],
      ['https://biggo.com.tw/', 'BigGo 比價網'],
      ['https://www.google.com/search?q=' + encodeURIComponent('機械式鍵盤 開箱 推薦 比價'), '機械式鍵盤 開箱 推薦 比價 - Google 搜尋']
    ];

    const gamingItems = [
      ['https://store.steampowered.com/', 'Welcome to Steam'],
      ['https://op.gg/', 'OP.GG 戰績查詢'],
      ['https://www.4gamers.com.tw/', '4Gamers 電競新聞'],
      ['https://www.ign.com/', 'IGN'],
      ['https://www.google.com/search?q=' + encodeURIComponent('艾爾登法環 配裝 攻略'), '艾爾登法環 配裝 攻略 - Google 搜尋']
    ];

    const foodItems = [
      ['https://www.ubereats.com/tw', 'Uber Eats 優食'],
      ['https://ifoodie.tw/', '愛食記 – 美食地圖'],
      ['https://icook.tw/', '愛料理 – 食譜社群'],
      ['https://www.google.com/search?q=' + encodeURIComponent('台北 深夜拉麵 推薦'), '台北 深夜拉麵 推薦 - Google 搜尋'],
      ['https://www.google.com/search?q=' + encodeURIComponent('簡單 宵夜 食譜 10分鐘'), '簡單 宵夜 食譜 10分鐘 - Google 搜尋']
    ];

    const newsItems = [
      ['https://udn.com/news/index', '聯合新聞網'],
      ['https://www.cna.com.tw/', '中央社 CNA'],
      ['https://www.twreporter.org/', '報導者 The Reporter'],
      ['https://www.bbc.com/zhongwen/trad', 'BBC News 中文'],
      ['https://www.google.com/search?q=' + encodeURIComponent('台積電 股價 新聞'), '台積電 股價 新聞 - Google 搜尋']
    ];

    // 展開加權社群清單
    const socialPool = [];
    for (const s of socialWeighted) {
      for (let i = 0; i < s.weight; i++) socialPool.push([s.url, s.title]);
    }

    // 產生 2026 年 1 月 ~ 12 月共 ~4,620 筆造訪紀錄（含深夜偏高與 8 月/11 月小高峰）
    const monthWeights = [310, 290, 340, 360, 380, 410, 450, 490, 370, 400, 460, 360];
    const hourWeights = [
      180, 145, 95, 55, 30, 18, // 00-05 深夜貓頭鷹
      25, 65, 110, 165, 200, 225, // 06-11
      260, 230, 215, 220, 210, 235, // 12-17
      265, 305, 340, 365, 345, 285  // 18-23
    ];
    const hourCumulative = [];
    let sumH = 0;
    for (const hw of hourWeights) { sumH += hw; hourCumulative.push(sumH); }

    function sampleHour(preferNight) {
      if (preferNight && rng() < 0.72) {
        return pick(rng, [0, 1, 2, 22, 23]);
      }
      const r = rng() * sumH;
      for (let h = 0; h < 24; h++) {
        if (r <= hourCumulative[h]) return h;
      }
      return 22;
    }

    const daysInMonth = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 19]; // 到 2026-12-19

    for (let m = 0; m < 12; m++) {
      const target = monthWeights[m];
      for (let i = 0; i < target; i++) {
        const day = 1 + Math.floor(rng() * daysInMonth[m]);
        const roll = rng();
        let entry;
        let preferNight = false;

        if (roll < 0.24) {
          entry = pick(rng, socialPool);
          preferNight = entry[0].includes('x.com') || entry[0].includes('threads');
        } else if (roll < 0.37) {
          entry = pick(rng, techItems);
        } else if (roll < 0.49) {
          entry = pick(rng, videoItems);
        } else if (roll < 0.58) {
          entry = pick(rng, musicItems);
        } else if (roll < 0.65) {
          entry = pick(rng, factsItems);
          preferNight = rng() < 0.5;
        } else if (roll < 0.71) {
          entry = pick(rng, shoppingItems);
        } else if (roll < 0.76) {
          entry = pick(rng, newsItems);
        } else if (roll < 0.81) {
          entry = pick(rng, gamingItems);
        } else if (roll < 0.86) {
          entry = pick(rng, foodItems);
        } else if (roll < 0.90) {
          entry = pick(rng, crimeItems);
          preferNight = true;
        } else if (roll < 0.94) {
          entry = pick(rng, diseaseItems);
          preferNight = true;
        } else {
          entry = pick(rng, adultItems);
          preferNight = true;
        }

        const hour = sampleHour(preferNight);
        const minute = Math.floor(rng() * 60);
        const second = Math.floor(rng() * 60);
        const tsMs = new Date(2026, m, day, hour, minute, second).getTime();

        records.push({
          title: entry[1],
          url: entry[0],
          time_usec: tsMs * 1000
        });
      }
    }

    // 再加上一個超誇張的「失眠暴走日」2026-08-14，讓峰值數據更有戲劇性
    for (let k = 0; k < 68; k++) {
      const pool = k % 3 === 0 ? socialPool : k % 3 === 1 ? factsItems : diseaseItems;
      const entry = pick(rng, pool);
      const hour = k < 25 ? pick(rng, [0, 1, 2, 3]) : Math.floor(rng() * 24);
      const tsMs = new Date(2026, 7, 14, hour, Math.floor(rng() * 60), Math.floor(rng() * 60)).getTime();
      records.push({ title: entry[1], url: entry[0], time_usec: tsMs * 1000 });
    }

    // 依時間排序（新到舊）
    records.sort((a, b) => b.time_usec - a.time_usec);
    return { 'Browser History': records };
  }

  global.BrowseSample = {
    buildSampleHistoryJson
  };
})(window);
