/**
 * Side projects registry for fun.kelvinchan.dev
 *
 * To add a new project:
 * 1. Drop your project folder in ./projects/<slug>/ (or use an external URL).
 * 2. Append an object to window.SIDE_PROJECTS below.
 *    - status: "live" | "wip" | "new"
 *    - category: "minigame" | "toy" | "tool" | "experiment"
 *    - artwork: one of the built-in SVG banner keys in app.js, or provide `image: "./path/to/banner.png"`
 */
window.SIDE_PROJECTS = [
  /*{
    id: "cube-scramble-duel",
    title: {
      en: "3×3 Scramble Lab",
      zh: "三階扭計骰練習室"
    },
    tagline: {
      en: "WCA-style scramble generator with an inspection beep & spacebar stackmat timer.",
      zh: "WCA 規格打亂生成器，配備 15 秒觀察倒數與空白鍵計時器。"
    },
    category: "tool",
    status: "wip",
    badge: { en: "COMING SOON", zh: "製作中" },
    year: "2026",
    url: "",
    accent: "#8b0000",
    artwork: "cube",
    tags: ["CANVAS", "WEB AUDIO"]
  },
  {
    id: "blunder-roulette",
    title: {
      en: "Blunder Roulette",
      zh: "盲棋輪盤"
    },
    tagline: {
      en: "Spot whether a chaotic chess position was played by a Grandmaster or a 400 Elo bot.",
      zh: "猜猜眼前這盤混亂棋局是出自特級大師，還是 400 分機械人。"
    },
    category: "minigame",
    status: "wip",
    badge: { en: "COMING SOON", zh: "製作中" },
    year: "2026",
    url: "",
    accent: "#4a5d4e",
    artwork: "chess",
    tags: ["CHESS", "QUIZ"]
  },
  {
    id: "pixel-stationery",
    title: {
      en: "Tiny Stamp Press",
      zh: "迷你印章工坊"
    },
    tagline: {
      en: "Carve a 16×16 hanko-style pixel stamp and stamp it across a shared paper sheet.",
      zh: "親手雕刻 16×16 像素印章，在和紙畫布上蓋出專屬印記。"
    },
    category: "toy",
    status: "wip",
    badge: { en: "CONCEPT", zh: "構思中" },
    year: "2026",
    url: "",
    accent: "#9c4221",
    artwork: "stamp",
    tags: ["SVG", "DRAWING"]
  },
  {
    id: "kendo-reflex",
    title: {
      en: "Men! Reflex Test",
      zh: "劍道「面」反應測試"
    },
    tagline: {
      en: "Wait for the opening — strike the exact millisecond your opponent drops their guard.",
      zh: "屏息等待破綻出現，在對手露出一瞬空隙的毫秒間出擊。"
    },
    category: "minigame",
    status: "wip",
    badge: { en: "PROTOTYPE", zh: "原型中" },
    year: "2026",
    url: "",
    accent: "#2e4057",
    artwork: "kendo",
    tags: ["TIMING", "GAME"]
  },
  {
    id: "film-grain-booth",
    title: {
      en: "35mm Contact Sheet",
      zh: "35mm 底片印樣"
    },
    tagline: {
      en: "Drop photos onto a warm lightbox and mark up picks with a grease pencil.",
      zh: "把照片放上暖光燈箱，用油性筆圈選你最喜歡的底片格。"
    },
    category: "toy",
    status: "wip",
    badge: { en: "COMING SOON", zh: "製作中" },
    year: "2026",
    url: "",
    accent: "#7c5c38",
    artwork: "film",
    tags: ["PHOTO", "CANVAS"]
  },
  {
    id: "overthinker-meter",
    title: {
      en: "Overthinker's Decision Coin",
      zh: "過度思考決策硬幣"
    },
    tagline: {
      en: "Flip a coin, then answer 7 increasingly unhinged follow-up questions before trusting it.",
      zh: "拋完硬幣還不夠？先回答 7 條越來越離譜的追問才算決定。"
    },
    category: "experiment",
    status: "wip",
    badge: { en: "CONCEPT", zh: "構思中" },
    year: "2026",
    url: "",
    accent: "#6b3e26",
    artwork: "coin",
    tags: ["INTERACTIVE", "FUN"]
  }*/
];
