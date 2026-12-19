/* ==========================================================================
   瀏覽回顧 Wrapped — 年度統計分析引擎
   負責分類比對、社群細分、成人網站統計、時間作息、關鍵字排行與毒舌短評生成
   ========================================================================== */

(function (global) {
  'use strict';

  const WEEKDAY_LABELS = ['週日', '週一', '週二', '週三', '週四', '週五', '週六'];
  const MONTH_LABELS = ['1月', '2月', '3月', '4月', '5月', '6月', '7月', '8月', '9月', '10月', '11月', '12月'];

  /**
   * 檢查 URL/domain/path 是否符合規則中的任一網域或路徑
   */
  function matchesDomainRule(domain, path, ruleDomains) {
    for (let i = 0; i < ruleDomains.length; i++) {
      const target = ruleDomains[i];
      if (target.includes('/')) {
        const slashIdx = target.indexOf('/');
        const tHost = target.slice(0, slashIdx);
        const tPath = target.slice(slashIdx);
        if ((domain === tHost || domain.endsWith('.' + tHost)) && path.startsWith(tPath)) {
          return true;
        }
      } else {
        if (domain === target || domain.endsWith('.' + target)) {
          return true;
        }
      }
    }
    return false;
  }

  /**
   * 檢查文字是否包含分類關鍵字
   * 英文短字 (<4 字元) 使用邊界比對，避免誤判 (例如 'av' 誤判 'have')
   */
  function matchesKeyword(haystackLower, keywords) {
    if (!haystackLower || !keywords || keywords.length === 0) return null;
    for (let i = 0; i < keywords.length; i++) {
      const kw = keywords[i].toLowerCase();
      if (/^[a-z0-9\s\-+]+$/.test(kw) && kw.length <= 4) {
        const escaped = kw.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
        const re = new RegExp(`(?:^|[^a-z0-9])${escaped}(?:$|[^a-z0-9])`);
        if (re.test(haystackLower)) return keywords[i];
      } else {
        if (haystackLower.includes(kw)) return keywords[i];
      }
    }
    return null;
  }

  /**
   * 識別屬於哪個社群平台
   */
  function detectSocialPlatform(domain) {
    const platforms = global.BrowseRules.SOCIAL_PLATFORMS;
    for (let i = 0; i < platforms.length; i++) {
      const p = platforms[i];
      for (let j = 0; j < p.domains.length; j++) {
        const target = p.domains[j];
        if (domain === target || domain.endsWith('.' + target)) {
          return p;
        }
      }
    }
    return null;
  }

  /**
   * 計算連續瀏覽天數
   */
  function computeLongestStreak(sortedDateKeys) {
    if (sortedDateKeys.length === 0) return 0;
    let longest = 1;
    let current = 1;
    for (let i = 1; i < sortedDateKeys.length; i++) {
      const prev = new Date(sortedDateKeys[i - 1] + 'T00:00:00Z').getTime();
      const curr = new Date(sortedDateKeys[i] + 'T00:00:00Z').getTime();
      const diffDays = Math.round((curr - prev) / 86400000);
      if (diffDays === 1) {
        current++;
        if (current > longest) longest = current;
      } else if (diffDays > 1) {
        current = 1;
      }
    }
    return longest;
  }

  /**
   * 乾淨化搜尋字串，去掉重複雜訊
   */
  function cleanQueryText(q) {
    return q.replace(/\s+/g, ' ').trim();
  }

  /**
   * 判斷是否為「搜尋/問句型」頁面，避免普通網站首頁亂中關鍵字
   */
  function isSearchOrWikiLike(entry) {
    if (entry.searchQuery) return true;
    const d = entry.domain;
    return (
      d.includes('wikipedia.org') ||
      d.includes('wikihow.com') ||
      d.includes('reddit.com') ||
      d.includes('quora.com') ||
      d.includes('zhihu.com') ||
      d.includes('youtube.com') ||
      d.includes('ptt.cc') ||
      d.includes('dcard.tw') ||
      d.includes('google.') ||
      d.includes('bing.com')
    );
  }

  /**
   * 執行完整年度統計分析
   * @param {Array} allEntries - parseHistoryJson 回傳的 entries
   * @param {number|'all'} targetYear - 欲分析的年份或 'all'
   */
  function analyzeHistory(allEntries, targetYear = 'all') {
    const Rules = global.BrowseRules;
    const entries =
      targetYear === 'all'
        ? allEntries
        : allEntries.filter((e) => e.year === Number(targetYear));

    const safeEntries = entries.length > 0 ? entries : allEntries;
    const effectiveYear = entries.length > 0 ? targetYear : 'all';

    let totalVisits = 0;
    let totalSearches = 0;
    let withTimeCount = 0;

    const domainMap = new Map();
    const dayMap = new Map();
    const hourCounts = new Array(24).fill(0);
    const weekdayCounts = new Array(7).fill(0);
    const monthCounts = new Array(12).fill(0);
    const searchQueryMap = new Map();

    // 分類容器
    const catBuckets = new Map();
    for (const def of Rules.CATEGORIES) {
      catBuckets.set(def.id, {
        def,
        count: 0,
        searchCount: 0,
        nightCount: 0,
        domainMap: new Map(),
        keywordMap: new Map(),
        querySamples: new Map()
      });
    }

    // 社群平台細分
    const socialPlatformMap = new Map();
    let adultNightCount = 0;
    let adultDayMap = new Map();
    let nightVisits = 0;
    let morningVisits = 0;
    let afternoonVisits = 0;
    let eveningVisits = 0;

    // 處理每一筆造訪紀錄
    for (let i = 0; i < safeEntries.length; i++) {
      const e = safeEntries[i];
      const w = e.weight || 1;
      totalVisits += w;

      domainMap.set(e.domain, (domainMap.get(e.domain) || 0) + w);

      const isNight = e.hour !== null && e.hour >= 0 && e.hour < 5;
      if (e.timestamp !== null) {
        withTimeCount += w;
        if (e.dateKey) dayMap.set(e.dateKey, (dayMap.get(e.dateKey) || 0) + w);
        if (e.hour !== null) {
          hourCounts[e.hour] += w;
          if (e.hour >= 0 && e.hour < 5) nightVisits += w;
          else if (e.hour >= 5 && e.hour < 12) morningVisits += w;
          else if (e.hour >= 12 && e.hour < 18) afternoonVisits += w;
          else eveningVisits += w;
        }
        if (e.weekday !== null) weekdayCounts[e.weekday] += w;
        if (e.month !== null) monthCounts[e.month] += w;
      }

      // 搜尋關鍵字統計
      if (e.searchQuery) {
        totalSearches += w;
        const cleaned = cleanQueryText(e.searchQuery);
        if (cleaned.length >= 2 && cleaned.length <= 80) {
          searchQueryMap.set(cleaned, (searchQueryMap.get(cleaned) || 0) + w);
        }
      }

      // 優先檢查社群與成人（避免例如 Reddit r/TrueCrime 漏算社群）
      const socialPlat = detectSocialPlatform(e.domain);
      if (socialPlat) {
        if (!socialPlatformMap.has(socialPlat.id)) {
          socialPlatformMap.set(socialPlat.id, {
            id: socialPlat.id,
            name: socialPlat.name,
            color: socialPlat.color,
            badge: socialPlat.badge,
            count: 0,
            nightCount: 0
          });
        }
        const sp = socialPlatformMap.get(socialPlat.id);
        sp.count += w;
        if (isNight) sp.nightCount += w;
      }

      // 組合搜尋/標題比對字串
      const textLower = `${e.searchQuery || ''} ${e.title || ''}`.toLowerCase();
      const canUseKeyword = isSearchOrWikiLike(e) || (e.title && e.title.length > 0);
      let matchedAdult = false;
      let matchedSocial = Boolean(socialPlat);

      for (const def of Rules.CATEGORIES) {
        let hit = false;
        let hitKeyword = null;

        if (matchesDomainRule(e.domain, e.path, def.domains)) {
          hit = true;
        }

        // 特定子版例外避免誤判（例如成人網站關鍵字只在搜尋或標題明確出現時觸發）
        if (!hit && canUseKeyword) {
          if (def.id === 'adult') {
            hitKeyword = matchesKeyword(textLower, def.keywords);
            if (hitKeyword) hit = true;
          } else if (def.id === 'social') {
            hitKeyword = e.searchQuery ? matchesKeyword(e.searchQuery.toLowerCase(), def.keywords) : null;
            if (hitKeyword) hit = true;
          } else if (def.id === 'crime' || def.id === 'diseases' || def.id === 'random_facts' || def.id === 'music') {
            // 四大核心主題：同時比對搜尋字串與標題
            hitKeyword = matchesKeyword(textLower, def.keywords);
            if (hitKeyword) hit = true;
          } else {
            // 額外分類主要比對搜尋關鍵字或標題
            hitKeyword = matchesKeyword(e.searchQuery ? e.searchQuery.toLowerCase() : textLower, def.keywords);
            if (hitKeyword && e.searchQuery) hit = true;
          }
        }

        if (hit) {
          const bucket = catBuckets.get(def.id);
          bucket.count += w;
          if (e.searchQuery) bucket.searchCount += w;
          if (isNight) bucket.nightCount += w;
          bucket.domainMap.set(e.domain, (bucket.domainMap.get(e.domain) || 0) + w);

          if (hitKeyword) {
            bucket.keywordMap.set(hitKeyword, (bucket.keywordMap.get(hitKeyword) || 0) + w);
          }
          if (e.searchQuery) {
            const q = cleanQueryText(e.searchQuery);
            if (q.length >= 2 && q.length <= 60) {
              bucket.querySamples.set(q, (bucket.querySamples.get(q) || 0) + w);
            }
          } else if (e.title && bucket.querySamples.size < 40 && def.id !== 'adult') {
            const shortTitle = e.title.replace(/\s*[-|·—]\s*(YouTube|Wikipedia|維基百科|Google 搜尋|Spotify|X|Twitter).*$/i, '').trim();
            if (shortTitle.length >= 3 && shortTitle.length <= 42) {
              bucket.querySamples.set(shortTitle, (bucket.querySamples.get(shortTitle) || 0) + w);
            }
          }

          if (def.id === 'adult') matchedAdult = true;
          if (def.id === 'social') matchedSocial = true;
        }
      }

      if (matchedAdult) {
        if (isNight) adultNightCount += w;
        if (e.dateKey) adultDayMap.set(e.dateKey, (adultDayMap.get(e.dateKey) || 0) + w);
      }

      if (matchedSocial && !catBuckets.get('social').domainMap.has(e.domain)) {
        // 已由 socialPlat 計算，保持一致
      }
    }

    // 確保 Top 網域排行
    const topDomains = Array.from(domainMap.entries())
      .sort((a, b) => b[1] - a[1])
      .slice(0, 15)
      .map(([domain, count]) => ({
        domain,
        count,
        percent: totalVisits > 0 ? (count / totalVisits) * 100 : 0,
        roast: Rules.getDomainRoast(domain, count, totalVisits)
      }));

    // 時間與活躍統計
    const sortedDateKeys = Array.from(dayMap.keys()).sort();
    const activeDays = sortedDateKeys.length;
    let peakDay = null;
    for (const [dateKey, count] of dayMap.entries()) {
      if (!peakDay || count > peakDay.count) {
        peakDay = { dateKey, count };
      }
    }

    let peakHour = 0;
    for (let h = 1; h < 24; h++) {
      if (hourCounts[h] > hourCounts[peakHour]) peakHour = h;
    }

    let peakWeekday = 0;
    for (let d = 1; d < 7; d++) {
      if (weekdayCounts[d] > weekdayCounts[peakWeekday]) peakWeekday = d;
    }

    let peakMonth = 0;
    for (let m = 1; m < 12; m++) {
      if (monthCounts[m] > monthCounts[peakMonth]) peakMonth = m;
    }

    const nightPercent = withTimeCount > 0 ? (nightVisits / withTimeCount) * 100 : 0;
    const avgPerActiveDay = activeDays > 0 ? Math.round(totalVisits / activeDays) : totalVisits;
    const longestStreak = computeLongestStreak(sortedDateKeys);

    // 估算網頁瀏覽總時長（保守估計：每次瀏覽約 1.4 分鐘，上限合理顯示）
    const estimatedHours = Math.round((totalVisits * 1.35) / 60);
    const estimatedDays = (estimatedHours / 24).toFixed(1);

    // 整理社群媒體細項
    const socialPlatforms = Array.from(socialPlatformMap.values())
      .sort((a, b) => b.count - a.count)
      .map((p) => {
        const socialBucketCount = catBuckets.get('social').count || p.count;
        return {
          ...p,
          shareOfSocial: socialBucketCount > 0 ? (p.count / socialBucketCount) * 100 : 0,
          shareOfTotal: totalVisits > 0 ? (p.count / totalVisits) * 100 : 0
        };
      });

    const socialBucket = catBuckets.get('social');
    const socialStats = {
      count: socialBucket.count,
      percent: totalVisits > 0 ? (socialBucket.count / totalVisits) * 100 : 0,
      nightCount: socialBucket.nightCount,
      nightPercent: socialBucket.count > 0 ? (socialBucket.nightCount / socialBucket.count) * 100 : 0,
      platforms: socialPlatforms,
      topPlatform: socialPlatforms[0] || null
    };
    socialStats.roast = Rules.getSocialRoast(socialStats, totalVisits);

    // 整理成人專區細項
    const adultBucket = catBuckets.get('adult');
    let adultPeakDay = null;
    for (const [dateKey, count] of adultDayMap.entries()) {
      if (!adultPeakDay || count > adultPeakDay.count) adultPeakDay = { dateKey, count };
    }
    const adultPercent = totalVisits > 0 ? (adultBucket.count / totalVisits) * 100 : 0;
    const adultTopDomains = Array.from(adultBucket.domainMap.entries())
      .sort((a, b) => b[1] - a[1])
      .slice(0, 5)
      .map(([domain, count]) => ({ domain, count }));

    const adultStats = {
      count: adultBucket.count,
      percent: adultPercent,
      nightCount: adultNightCount,
      nightPercent: adultBucket.count > 0 ? (adultNightCount / adultBucket.count) * 100 : 0,
      peakDay: adultPeakDay,
      topDomains: adultTopDomains,
      roast: Rules.CATEGORIES.find((c) => c.id === 'adult').roasts[Rules.pickTier(adultBucket.count, adultPercent)]
    };

    // 整理所有分類卡片資料
    const categories = Rules.CATEGORIES.map((def) => {
      const bucket = catBuckets.get(def.id);
      const percent = totalVisits > 0 ? (bucket.count / totalVisits) * 100 : 0;
      const tier = Rules.pickTier(bucket.count, percent);
      let roast = def.roasts[tier];

      if (def.id === 'social') {
        roast = socialStats.roast;
      } else if (def.id === 'adult') {
        roast = adultStats.roast;
      }

      const topCategoryDomains = Array.from(bucket.domainMap.entries())
        .sort((a, b) => b[1] - a[1])
        .slice(0, 4)
        .map(([domain, count]) => ({ domain, count }));

      const topKeywords = Array.from(bucket.keywordMap.entries())
        .sort((a, b) => b[1] - a[1])
        .slice(0, 5)
        .map(([keyword, count]) => ({ keyword, count }));

      const topQueries = Array.from(bucket.querySamples.entries())
        .sort((a, b) => b[1] - a[1])
        .slice(0, 5)
        .map(([query, count]) => ({ query, count }));

      return {
        id: def.id,
        name: def.name,
        enName: def.enName,
        icon: def.icon,
        emoji: def.emoji,
        color: def.color,
        bg: def.bg,
        ink: def.ink,
        posterBg: def.posterBg,
        posterText: def.posterText,
        posterAccent: def.posterAccent,
        description: def.description,
        isAdult: Boolean(def.isAdult),
        isSocial: Boolean(def.isSocial),
        count: bucket.count,
        searchCount: bucket.searchCount,
        percent,
        nightCount: bucket.nightCount,
        nightPercent: bucket.count > 0 ? (bucket.nightCount / bucket.count) * 100 : 0,
        tier,
        roast,
        topDomains: topCategoryDomains,
        topKeywords,
        topQueries
      };
    });

    // 全站熱門搜尋詞
    const topSearches = Array.from(searchQueryMap.entries())
      .sort((a, b) => b[1] - a[1])
      .slice(0, 15)
      .map(([query, count]) => ({ query, count }));

    // 總體網站數毒舌短評
    let totalRoast = '';
    if (totalVisits >= 20000) {
      totalRoast = `一年 ${totalVisits.toLocaleString()} 次造訪，你的滑鼠微動開關已經替你擋下了好幾輩子的孤單。`;
    } else if (totalVisits >= 8000) {
      totalRoast = `${totalVisits.toLocaleString()} 個網頁、估計耗掉 ${estimatedDays} 天——你說自己很忙，到底是在忙哪一頁？`;
    } else if (totalVisits >= 2500) {
      totalRoast = `${totalVisits.toLocaleString()} 次點擊，平均每天 ${avgPerActiveDay} 個網頁。恭喜，你與網路的感情比跟現實生活穩定多了。`;
    } else {
      totalRoast = `才 ${totalVisits.toLocaleString()} 次瀏覽？你不是超級自律的現代仙人，就是把 90% 的時間都藏在手機 App 裡了。`;
    }

    const result = {
      year: effectiveYear,
      yearLabel: effectiveYear === 'all' ? '全年度總計' : `${effectiveYear}`,
      totalVisits,
      uniqueDomains: domainMap.size,
      totalSearches,
      rawEntriesCount: safeEntries.length,
      activeDays,
      avgPerActiveDay,
      longestStreak,
      estimatedHours,
      estimatedDays,
      totalRoast,
      time: {
        withTimeCount,
        hourCounts,
        weekdayCounts,
        weekdayLabels: WEEKDAY_LABELS,
        monthCounts,
        monthLabels: MONTH_LABELS,
        peakHour,
        peakHourLabel: `${String(peakHour).padStart(2, '0')}:00`,
        peakWeekday,
        peakWeekdayLabel: WEEKDAY_LABELS[peakWeekday],
        peakMonth,
        peakMonthLabel: MONTH_LABELS[peakMonth],
        peakDay,
        nightVisits,
        morningVisits,
        afternoonVisits,
        eveningVisits,
        nightPercent,
        roast: Rules.getTimeRoast(nightPercent, peakHour)
      },
      topDomains,
      categories,
      coreCategories: categories.filter((c) => ['music', 'crime', 'random_facts', 'diseases'].includes(c.id)),
      bonusCategories: categories.filter((c) => ['tech', 'video', 'shopping', 'gaming', 'food', 'news'].includes(c.id)),
      social: socialStats,
      adult: adultStats,
      topSearches
    };

    result.persona = Rules.computePersona(result);
    return result;
  }

  global.BrowseAnalyzer = {
    analyzeHistory,
    WEEKDAY_LABELS,
    MONTH_LABELS
  };
})(window);
