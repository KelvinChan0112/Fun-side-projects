/* ==========================================================================
   瀏覽回顧 Wrapped — 高畫質年度總結海報 PNG 產生器 (Canvas API)
   100% 瀏覽器本地端繪製，支援防社死模式模糊遮罩
   ========================================================================== */

(function (global) {
  'use strict';

  function roundRect(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  }

  function wrapText(ctx, text, maxWidth) {
    const chars = Array.from(text);
    const lines = [];
    let current = '';
    for (const ch of chars) {
      const test = current + ch;
      if (ctx.measureText(test).width > maxWidth && current.length > 0) {
        lines.push(current);
        current = ch;
      } else {
        current = test;
      }
    }
    if (current) lines.push(current);
    return lines;
  }

  /**
   * 繪製並下載 1080×1920 限時動態風格年度回顧海報
   */
  function downloadPosterPng(stats, privacyMode) {
    const canvas = document.createElement('canvas');
    const W = 1080;
    const H = 1920;
    canvas.width = W;
    canvas.height = H;
    const ctx = canvas.getContext('2d');

    const sans = '"Noto Sans TC", "Plus Jakarta Sans", "PingFang TC", "Microsoft JhengHei", sans-serif';
    const mono = '"JetBrains Mono", "Consolas", monospace';

    // 乾淨白色外底
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 0, W, H);

    // 頂部品牌標籤
    ctx.fillStyle = '#111113';
    ctx.font = `700 30px ${sans}`;
    ctx.fillText(`瀏覽回顧 WRAPPED`, 72, 108);

    ctx.fillStyle = '#71717A';
    ctx.font = `600 28px ${mono}`;
    const yearText = stats.year === 'all' ? 'ALL TIME' : String(stats.year);
    const yw = ctx.measureText(yearText).width;
    ctx.fillText(yearText, W - 72 - yw, 108);

    // 主視覺黑色卡片
    roundRect(ctx, 56, 148, W - 112, 520, 44);
    ctx.fillStyle = '#111113';
    ctx.fill();

    // 電光萊姆裝飾標籤
    roundRect(ctx, 104, 198, 290, 56, 28);
    ctx.fillStyle = '#D7FF3E';
    ctx.fill();
    ctx.fillStyle = '#111113';
    ctx.font = `800 24px ${sans}`;
    ctx.fillText(`${stats.persona.emoji}  ${stats.persona.code}`, 128, 235);

    ctx.fillStyle = '#FFFFFF';
    ctx.font = `900 72px ${sans}`;
    const personaLines = wrapText(ctx, stats.persona.title, W - 210);
    personaLines.slice(0, 2).forEach((line, idx) => {
      ctx.fillText(line, 104, 348 + idx * 86);
    });

    const tagY = personaLines.length > 1 ? 520 : 445;
    ctx.fillStyle = '#D4D4D8';
    ctx.font = `500 32px ${sans}`;
    wrapText(ctx, stats.persona.tagline, W - 210).slice(0, 2).forEach((line, idx) => {
      ctx.fillText(line, 104, tagY + idx * 46);
    });

    // 總瀏覽數字大卡片 (兩欄)
    const cardY = 708;
    const cardH = 260;
    const colW = (W - 112 - 28) / 2;

    roundRect(ctx, 56, cardY, colW, cardH, 36);
    ctx.fillStyle = '#F4F4F5';
    ctx.fill();
    ctx.fillStyle = '#52525B';
    ctx.font = `700 26px ${sans}`;
    ctx.fillText('總瀏覽網頁次數', 96, cardY + 62);
    ctx.fillStyle = '#111113';
    ctx.font = `800 84px ${mono}`;
    ctx.fillText(stats.totalVisits.toLocaleString(), 96, cardY + 168);
    ctx.fillStyle = '#71717A';
    ctx.font = `500 24px ${sans}`;
    ctx.fillText(`不重複網站 ${stats.uniqueDomains.toLocaleString()} 個`, 96, cardY + 218);

    roundRect(ctx, 56 + colW + 28, cardY, colW, cardH, 36);
    ctx.fillStyle = '#2B3BFF';
    ctx.fill();
    ctx.fillStyle = '#C8D6FF';
    ctx.font = `700 26px ${sans}`;
    ctx.fillText('深夜瀏覽占比 (0–5 點)', 96 + colW + 28, cardY + 62);
    ctx.fillStyle = '#FFFFFF';
    ctx.font = `800 84px ${mono}`;
    ctx.fillText(`${stats.time.nightPercent.toFixed(1)}%`, 96 + colW + 28, cardY + 168);
    ctx.fillStyle = '#DCE4FF';
    ctx.font = `500 24px ${sans}`;
    ctx.fillText(`最常出沒：${stats.time.peakHourLabel}`, 96 + colW + 28, cardY + 218);

    // 六大核心主題網格 (音樂、犯罪、冷知識、疾病、社群、成人)
    const coreList = [
      ...stats.coreCategories,
      stats.categories.find((c) => c.id === 'social'),
      stats.categories.find((c) => c.id === 'adult')
    ].filter(Boolean);

    let gridY = 1008;
    const itemH = 198;
    const gapY = 24;
    const gapX = 24;
    const tileW = (W - 112 - gapX) / 2;

    coreList.forEach((cat, idx) => {
      const col = idx % 2;
      const row = Math.floor(idx / 2);
      const x = 56 + col * (tileW + gapX);
      const y = gridY + row * (itemH + gapY);

      roundRect(ctx, x, y, tileW, itemH, 32);
      ctx.fillStyle = cat.bg;
      ctx.fill();
      ctx.lineWidth = 2;
      ctx.strokeStyle = 'rgba(17,17,19,0.06)';
      ctx.stroke();

      ctx.fillStyle = cat.color;
      ctx.font = `700 26px ${sans}`;
      ctx.fillText(`${cat.emoji} ${cat.name}`, x + 32, y + 54);

      const isHidden = cat.isAdult && privacyMode;
      ctx.fillStyle = '#111113';
      ctx.font = `800 58px ${mono}`;
      ctx.fillText(isHidden ? '已隱藏' : cat.count.toLocaleString(), x + 32, y + 128);

      ctx.fillStyle = '#52525B';
      ctx.font = `500 22px ${sans}`;
      const subText = isHidden ? '防社死保護中 🔒' : `佔比 ${cat.percent.toFixed(1)}%`;
      ctx.fillText(subText, x + 32, y + 168);
    });

    // 底部毒舌精選框 (社群媒體一句話)
    const quoteY = gridY + 3 * (itemH + gapY) + 18;
    roundRect(ctx, 56, quoteY, W - 112, 165, 34);
    ctx.fillStyle = '#FFFBEB';
    ctx.fill();
    ctx.lineWidth = 2;
    ctx.strokeStyle = '#FDE68A';
    ctx.stroke();

    ctx.fillStyle = '#B45309';
    ctx.font = `800 24px ${sans}`;
    ctx.fillText('年度最毒舌短評', 96, quoteY + 52);

    ctx.fillStyle = '#18181B';
    ctx.font = `600 30px ${sans}`;
    const qLines = wrapText(ctx, `「${stats.social.roast}」`, W - 200);
    qLines.slice(0, 2).forEach((line, i) => {
      ctx.fillText(line, 96, quoteY + 102 + i * 42);
    });

    // 頁尾浮水印
    ctx.fillStyle = '#A1A1AA';
    ctx.font = `500 22px ${sans}`;
    const footer = '100% 瀏覽器本地端分析 · 無上傳任何隱私資料';
    ctx.fillText(footer, (W - ctx.measureText(footer).width) / 2, H - 36);

    const link = document.createElement('a');
    link.download = `browse-wrapped-${stats.year === 'all' ? 'all' : stats.year}.png`;
    link.href = canvas.toDataURL('image/png');
    link.click();
  }

  global.BrowseShareCard = {
    downloadPosterPng
  };
})(window);
