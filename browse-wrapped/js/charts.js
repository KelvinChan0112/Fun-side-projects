/* ==========================================================================
   瀏覽回顧 Wrapped — 簡約高顏值 SVG 圖表繪製模組
   支援：24 小時作息柱狀圖、12 個月趨勢圖、星期活躍條狀圖
   ========================================================================== */

(function (global) {
  'use strict';

  function escapeAttr(str) {
    return String(str).replace(/[&<>"']/g, (c) => ({
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#39;'
    }[c]));
  }

  /**
   * 24 小時瀏覽分佈 SVG 柱狀圖
   */
  function renderHourlyChart(hourCounts, options = {}) {
    const accent = options.accent || '#2B3BFF';
    const nightColor = options.nightColor || '#FF4D2D';
    const textColor = options.textColor || '#6B7280';
    const trackColor = options.trackColor || 'rgba(17, 17, 19, 0.06)';
    const height = options.height || 170;
    const width = 640;
    const padX = 12;
    const padTop = 18;
    const padBottom = 28;
    const innerH = height - padTop - padBottom;
    const maxVal = Math.max(1, ...hourCounts);
    const barGap = 5;
    const barW = (width - padX * 2 - barGap * 23) / 24;

    let bars = '';
    let labels = '';
    for (let h = 0; h < 24; h++) {
      const val = hourCounts[h] || 0;
      const barH = Math.max(val > 0 ? 5 : 2, (val / maxVal) * innerH);
      const x = padX + h * (barW + barGap);
      const y = padTop + innerH - barH;
      const isNight = h >= 0 && h < 5;
      const isPeak = val === maxVal && val > 0;
      const fill = isPeak ? (options.peakColor || '#D7FF3E') : isNight ? nightColor : accent;
      const title = `${String(h).padStart(2, '0')}:00 — ${val.toLocaleString()} 次`;

      bars += `<rect x="${x.toFixed(1)}" y="${padTop}" width="${barW.toFixed(1)}" height="${innerH}" rx="4" fill="${trackColor}" />`;
      bars += `<rect class="chart-bar" x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${barW.toFixed(1)}" height="${barH.toFixed(1)}" rx="4" fill="${fill}"><title>${escapeAttr(title)}</title></rect>`;

      if (h % 3 === 0 || h === 23) {
        labels += `<text x="${(x + barW / 2).toFixed(1)}" y="${height - 8}" text-anchor="middle" font-size="11" font-family="JetBrains Mono, monospace" fill="${textColor}">${String(h).padStart(2, '0')}</text>`;
      }
    }

    return `<svg viewBox="0 0 ${width} ${height}" class="wrapped-svg-chart" role="img" aria-label="24小時瀏覽時段分佈圖">${bars}${labels}</svg>`;
  }

  /**
   * 12 個月趨勢柱狀圖
   */
  function renderMonthlyChart(monthCounts, monthLabels, options = {}) {
    const accent = options.accent || '#111113';
    const peakColor = options.peakColor || '#FF4D2D';
    const textColor = options.textColor || '#6B7280';
    const height = options.height || 185;
    const width = 640;
    const padX = 12;
    const padTop = 24;
    const padBottom = 28;
    const innerH = height - padTop - padBottom;
    const maxVal = Math.max(1, ...monthCounts);
    const barGap = 12;
    const barW = (width - padX * 2 - barGap * 11) / 12;

    let bars = '';
    let labels = '';
    for (let m = 0; m < 12; m++) {
      const val = monthCounts[m] || 0;
      const barH = Math.max(val > 0 ? 6 : 2, (val / maxVal) * innerH);
      const x = padX + m * (barW + barGap);
      const y = padTop + innerH - barH;
      const isPeak = val === maxVal && val > 0;
      const fill = isPeak ? peakColor : accent;
      const title = `${monthLabels[m]} — ${val.toLocaleString()} 次`;

      bars += `<rect x="${x.toFixed(1)}" y="${padTop}" width="${barW.toFixed(1)}" height="${innerH}" rx="8" fill="rgba(17,17,19,0.045)" />`;
      bars += `<rect class="chart-bar" x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${barW.toFixed(1)}" height="${barH.toFixed(1)}" rx="8" fill="${fill}"><title>${escapeAttr(title)}</title></rect>`;

      if (isPeak) {
        bars += `<text x="${(x + barW / 2).toFixed(1)}" y="${Math.max(13, y - 6).toFixed(1)}" text-anchor="middle" font-size="11" font-weight="700" font-family="JetBrains Mono, monospace" fill="${peakColor}">${val.toLocaleString()}</text>`;
      }

      labels += `<text x="${(x + barW / 2).toFixed(1)}" y="${height - 8}" text-anchor="middle" font-size="11" fill="${textColor}">${monthLabels[m]}</text>`;
    }

    return `<svg viewBox="0 0 ${width} ${height}" class="wrapped-svg-chart" role="img" aria-label="12個月瀏覽趨勢圖">${bars}${labels}</svg>`;
  }

  /**
   * 星期一到日活躍長條圖
   */
  function renderWeekdayChart(weekdayCounts, weekdayLabels, options = {}) {
    // 調整顯示順序：週一 ~ 週日
    const order = [1, 2, 3, 4, 5, 6, 0];
    const maxVal = Math.max(1, ...weekdayCounts);
    const accent = options.accent || '#6D28D9';
    const peakColor = options.peakColor || '#D7FF3E';

    return `<div class="weekday-bars">${order
      .map((idx) => {
        const val = weekdayCounts[idx] || 0;
        const pct = Math.max(val > 0 ? 4 : 0, (val / maxVal) * 100);
        const isPeak = val === maxVal && val > 0;
        return `
          <div class="weekday-row">
            <span class="weekday-label">${weekdayLabels[idx]}</span>
            <div class="weekday-track">
              <div class="weekday-fill" style="width:${pct.toFixed(1)}%;background:${isPeak ? peakColor : accent};"></div>
            </div>
            <span class="weekday-val">${val.toLocaleString()}</span>
          </div>
        `;
      })
      .join('')}</div>`;
  }

  global.BrowseCharts = {
    renderHourlyChart,
    renderMonthlyChart,
    renderWeekdayChart
  };
})(window);
