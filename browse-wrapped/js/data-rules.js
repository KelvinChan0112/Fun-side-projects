/* ==========================================================================
   瀏覽回顧 Wrapped — 分類規則、網域字典、關鍵字與毒舌短評庫
   100% 繁體中文，支援智慧分級毒舌短評與特定平台彩蛋
   ========================================================================== */

(function (global) {
  'use strict';

  /**
   * 明確必須包含的四大搜尋/主題分類 + 社群媒體 + 成人專區 + 額外有趣分類
   */
  const CATEGORIES = [
    {
      id: 'music',
      name: '音樂',
      enName: 'MUSIC',
      icon: '♪',
      emoji: '🎧',
      color: '#059669',
      bg: '#ECFDF5',
      ink: '#064E3B',
      posterBg: '#047857',
      posterText: '#FFFFFF',
      posterAccent: '#A7F3D0',
      description: '串流平台、歌詞搜尋、樂理、演唱會與你半夜單曲循環的證明。',
      domains: [
        'open.spotify.com', 'spotify.com', 'music.apple.com', 'music.youtube.com',
        'soundcloud.com', 'kkbox.com', 'bandcamp.com', 'last.fm', 'genius.com',
        'shazam.com', 'streetvoice.com', 'indievox.com', 'utaten.com', 'j-lyric.net',
        'lyrics.com', 'azlyrics.com', 'mojim.com', 'tidal.com', 'deezer.com',
        'bilibili.com/audio', 'niconico.jp', 'ultimate-guitar.com', 'songsterr.com',
        'musescore.com', 'pitchfork.com', 'rateyourmusic.com', 'discogs.com',
        'ticketplus.com.tw', 'tixcraft.com', 'kktix.com', 'musicbrainz.org',
        'chordify.net', 'tabs.ultimate-guitar.com', 'audiomack.com'
      ],
      keywords: [
        '音樂', '歌曲', '歌詞', '專輯', '歌手', '樂團', '演唱會', '搶票', '吉他譜', '鋼琴譜',
        '和弦', '歌單', 'mv', 'bpm', '音樂節', '聽歌', '單曲', '翻唱', '混音', '編曲',
        'music', 'song', 'lyrics', 'album', 'playlist', 'spotify', 'concert', 'chord',
        'guitar tab', 'soundtrack', 'ost', 'lo-fi', 'lofi', 'podcast', 'karaoke',
        'vinyl', 'acoustic', 'remix', 'instrumental', 'symphony', 'jazz', 'hip hop',
        'k-pop', 'kpop', 'j-pop', 'jpop', 'city pop', 'rock band', 'live session'
      ],
      roasts: {
        zero: '連一首歌詞都沒查，你的腦袋裡該不會全年靜音吧？',
        low: '偶爾聽點歌裝一下文青，這份音樂品味大概跟電梯背景音差不多。',
        medium: '你聽的歌不算少，但真的確定不是每天都在循環那同一首嗎？',
        high: '耳機根本長在你耳朵上了，別人靠咖啡續命，你靠副歌假裝自己很正常。',
        extreme: '年度重度聽歌成癮者——你查的歌詞比你今年讀完的書還多。'
      }
    },
    {
      id: 'crime',
      name: '犯罪與社會案件',
      enName: 'TRUE CRIME',
      icon: '§',
      emoji: '🕵️',
      color: '#DC2626',
      bg: '#FEF2F2',
      ink: '#7F1D1D',
      posterBg: '#B91C1C',
      posterText: '#FFFFFF',
      posterAccent: '#FECACA',
      description: '懸案、謀殺紀錄片、刑法百科、連環殺手與奇怪到令人不安的搜尋紀錄。',
      domains: [
        'murderpedia.org', 'truecrime.com', 'crimejunkiepodcast.com',
        'judicial.gov.tw', 'law.moj.gov.tw', 'moj.gov.tw', 'npa.gov.tw',
        'fbi.gov', 'interpol.int', 'namus.gov', 'websleuths.com',
        'reddit.com/r/unresolvedmysteries', 'reddit.com/r/truecrime',
        'reddit.com/r/serialkillers', 'oxygen.com', 'crimemuseum.org'
      ],
      keywords: [
        '犯罪', '兇殺', '殺人', '命案', '懸案', '連環殺手', '詐欺', '詐騙', '通緝', '刑法',
        '判決書', '法院', '監獄', '分屍', '失蹤', '綁架', '搶劫', '黑幫', '毒品', '槍擊',
        '洗錢', '刑事', '偵探', '驗屍', '法醫', '屍體', '毀屍', '無罪', '死刑', '案件',
        'crime', 'murder', 'serial killer', 'true crime', 'homicide', 'heist', 'cold case',
        'unsolved', 'kidnapping', 'missing person', 'forensic', 'autopsy', 'scam', 'fraud',
        'mafia', 'cartel', 'trial', 'conviction', 'prison', 'how to hide', 'arrested',
        'manslaughter', 'arson', 'robbery', 'detective', 'criminal', 'zodiac killer', 'ted bundy'
      ],
      roasts: {
        zero: '查無犯罪相關瀏覽，你不是超級守法公民，就是早就懂得只用無痕了。',
        low: '偶爾關心一下社會案件，勉強算正常人的八卦好奇心。',
        medium: '你查的命案多到讓人懷疑你是想當名偵探，還是單純覺得真實世界比八點檔刺激。',
        high: '如果警察哪天借你的電腦看看，你可能得先解釋半小時你只是愛看懸案解析。',
        extreme: 'FBI 與內政部警政署可能已經替你的瀏覽紀錄建了一個獨立資料夾。'
      }
    },
    {
      id: 'random_facts',
      name: '冷知識與隨機事實',
      enName: 'RANDOM FACTS',
      icon: '?',
      emoji: '🤯',
      color: '#D97706',
      bg: '#FFFBEB',
      ink: '#78350F',
      posterBg: '#FACC15',
      posterText: '#111113',
      posterAccent: '#111113',
      description: '「為什麼…？」、「如果…會怎樣？」、維基百科黑洞與凌晨兩點的奇妙大腦。',
      domains: [
        'wikipedia.org', 'zh.wikipedia.org', 'en.wikipedia.org', 'ja.wikipedia.org',
        'wikihow.com', 'zh.wikihow.com', 'quora.com', 'zhihu.com',
        'mentalfloss.com', 'snopes.com', 'factmonster.com', 'britannica.com',
        'howstuffworks.com', 'todayifoundout.com', 'atlasobscura.com', 'uselessfacts.jsph.pl',
        'tvtropes.org', 'knowyourmeme.com', 'wordreference.com', 'etymonline.com',
        'reddit.com/r/todayilearned', 'reddit.com/r/explainlikeimfive',
        'reddit.com/r/showerthoughts', 'reddit.com/r/nostupidquestions',
        'pansci.asia', 'case.ntu.edu.tw', 'natgeomedia.com', 'sciencefocus.com',
        'livescience.com', 'smithsonianmag.com'
      ],
      keywords: [
        '為什麼', '冷知識', '真的嗎', '是什麼', '由來', '歷史', '起源', '世界紀錄', '真的假的',
        '迷思', '科學', '宇宙', '黑洞', '恐龍', '量子', '心理學', '科普', '趣聞', '奇怪',
        '動物', '章魚', '企鵝', '多高', '多長', '多久', '差異', '怎麼形成', '怎麼運作',
        '維基', 'wiki', 'why do', 'why is', 'why does', 'fun fact', 'random fact', 'trivia',
        'how does', 'what happens if', 'is it true', 'did you know', 'history of', 'origin of',
        'meaning of', 'eli5', 'til ', 'world record', 'myth', 'paradox', 'evolution',
        'space', 'black hole', 'dinosaur', 'weird facts', 'fun facts', 'useless facts',
        'vs ', 'difference between'
      ],
      roasts: {
        zero: '一點好奇心都沒有，你大概連「企鵝有沒有膝蓋」都不曾想過。',
        low: '偶爾不小心掉進維基百科一次，還算勉強保留了人類的求知慾。',
        medium: '你腦袋裡裝滿了在面試完全用不到、但喝酒聊天超好用的廢知識。',
        high: '「我只查一下就睡」——結果三小時後你精通了羅馬帝國下水道構造。',
        extreme: '恭喜，你的大腦是座 24 小時營業的無用百科全書，正事一問三不知，冷知識倒背如流。'
      }
    },
    {
      id: 'diseases',
      name: '疾病與健康焦慮',
      enName: 'HEALTH & SYMPTOMS',
      icon: '+',
      emoji: '🩺',
      color: '#0891B2',
      bg: '#ECFEFF',
      ink: '#164E63',
      posterBg: '#0E7490',
      posterText: '#FFFFFF',
      posterAccent: '#A5F3FC',
      description: '上網查「喉嚨痛」五分鐘後，你已經在心理準備寫遺囑了。',
      domains: [
        'webmd.com', 'mayoclinic.org', 'healthline.com', 'medicalnewstoday.com',
        'medlineplus.gov', 'who.int', 'cdc.gov', 'cdc.gov.tw', 'nhs.uk',
        'clevelandclinic.org', 'hopkinsmedicine.org', 'drugs.com', 'rxlist.com',
        'helloyishi.com.tw', 'commonhealth.com.tw', 'heho.com.tw', 'edh.tw',
        'health.tvbs.com.tw', 'health.udn.com', 'careonline.com.tw', 'kingnet.com.tw',
        'pubmed.ncbi.nlm.nih.gov', 'goodrx.com', 'msdmanuals.com', 'everydayhealth.com'
      ],
      keywords: [
        '症狀', '疾病', '發燒', '咳嗽', '頭痛', '喉嚨痛', '肚子痛', '拉肚子', '過敏', '皮膚癢',
        '紅疹', '感冒', '流感', '確診', '癌症', '腫瘤', '發炎', '感染', '病毒', '細菌',
        '憂鬱症', '焦慮症', '失眠', '血壓', '血糖', '糖尿病', '心悸', '頭暈', '胃痛', '胃食道逆流',
        '副作用', '吃什麼藥', '止痛藥', '抗生素', '掛哪一科', '看醫生', '檢查', '維他命', '健康',
        'symptom', 'symptoms', 'disease', 'illness', 'infection', 'fever', 'cough', 'headache',
        'rash', 'pain in', 'chest pain', 'stomach ache', 'cancer', 'tumor', 'virus', 'flu',
        'covid', 'allergy', 'diabetes', 'anxiety', 'depression', 'insomnia', 'medication',
        'side effect', 'diagnosis', 'syndrome', 'deficiency', 'migraine', 'vertigo', 'nausea',
        'is it cancer', 'why does my', 'webmd', 'mayo clinic'
      ],
      roasts: {
        zero: '鐵打的身體還是極度樂觀？你今年竟然一次都沒靠 Google 給自己開過絕症診斷書。',
        low: '小病小痛稍微查一下，尚在理智範圍內，沒把自己嚇哭。',
        medium: '每次只是肩膀痠，你卻已經把罕見疾病百科翻到第三章了。',
        high: 'Google 醫生今年給你的診斷大概是：至少得了 14 種罕見疾病，但你竟然還活著。',
        extreme: '建議直接把健保卡綁在滑鼠上，反正你每週都能靠搜尋結果替自己宣布一次末期。'
      }
    },
    {
      id: 'social',
      name: '社群媒體',
      enName: 'SOCIAL MEDIA',
      icon: '@',
      emoji: '📱',
      color: '#7C3AED',
      bg: '#F5F3FF',
      ink: '#4C1D95',
      posterBg: '#6D28D9',
      posterText: '#FFFFFF',
      posterAccent: '#F5D0FE',
      description: 'X、Instagram、Threads、Reddit、PTT、Dcard…你所謂的「滑一下就放手機」。',
      isSocial: true,
      domains: [
        'x.com', 'twitter.com', 't.co', 'instagram.com', 'threads.net', 'threads.com',
        'facebook.com', 'fb.com', 'messenger.com', 'reddit.com', 'old.reddit.com',
        'tiktok.com', 'douyin.com', 'discord.com', 'discordapp.com',
        'ptt.cc', 'dcard.tw', 'plurk.com', 'disp.cc', 'mobile01.com', 'bahamut.com.tw',
        'linkedin.com', 'snapchat.com', 'pinterest.com', 'tumblr.com', 'bsky.app',
        'mastodon.social', 'weibo.com', 'xiaohongshu.com', 'line.me', 'telegram.org',
        'web.telegram.org', 'whatsapp.com', 'web.whatsapp.com', 'kagi.com/social',
        'gamer.com.tw', 'forum.gamer.com.tw', 'lihkg.com'
      ],
      keywords: [
        '社群', '貼文', '限動', '炎上', '八卦', '網友', '迷因', 'meme',
        'twitter', 'instagram', 'threads', 'tiktok', 'reddit', 'discord', 'dcard', 'ptt', '脆'
      ],
      roasts: {
        zero: '社群絕緣體！你是住在深山裡，還是真的把所有時間都拿去幹正事了？',
        low: '你對社群的依賴意外地克制，簡直像網際網路裡的稀有保護動物。',
        medium: '滑動態說是「跟朋友保持聯絡」，其實有一半時間你都在看陌生人吵架。',
        high: '你的拇指肌耐力已經達到奧運選手等級，一天重整動態的次數比眨眼還多。',
        extreme: '如果滑手機算有氧運動，你今年早就拿到鐵人三項金牌了。'
      }
    },
    {
      id: 'adult',
      name: '成人專區 / 紳士時刻',
      enName: 'ADULT CONTENT',
      icon: '18',
      emoji: '🫣',
      color: '#E11D48',
      bg: '#FFF1F2',
      ink: '#881337',
      posterBg: '#18181B',
      posterText: '#FFFFFF',
      posterAccent: '#FB7185',
      description: '你以為沒人看得到，結果你自己匯出了 JSON 交到我們手上。',
      isAdult: true,
      domains: [
        'pornhub.com', 'xvideos.com', 'xnxx.com', 'xhamster.com', 'redtube.com',
        'youporn.com', 'spankbang.com', 'eporner.com', 'tnaflix.com', 'tube8.com',
        'onlyfans.com', 'fansly.com', 'chaturbate.com', 'stripchat.com', 'cam4.com',
        'bongacams.com', 'livejasmin.com', 'manyvids.com', 'porntrex.com', 'hqporner.com',
        'javdb.com', 'javbus.com', 'javlibrary.com', 'missav.com', 'missav.ws', 'missav.ai',
        'jable.tv', 'supjav.com', 'avgle.com', 'nhentai.net', 'e-hentai.org', 'exhentai.org',
        'hanime1.me', 'hanime.tv', 'rule34.xxx', 'gelbooru.com', 'danbooru.donmai.us',
        'hitomi.la', 'pixiv.net/r18', 'fanza.co.jp', 'dmm.co.jp/digital', 'dlsite.com',
        'fc2.com/adult', 'porn.com', 'beeg.com', 'motherless.com', 'brazzers.com',
        'bangbros.com', 'naughtyamerica.com', 'realitykings.com', 'hentaihaven.xxx',
        'wnacg.com', '18comic.vip', 'jmcomic.me', '85st.com', '52av.one', 'netflav.com'
      ],
      keywords: [
        'porn', 'hentai', 'nsfw', 'xxx', 'nude', 'jav', 'fc2-ppv', 'av女優', '番號',
        '無碼', '裡番', '紳士本', '成人影片', 'a片', '色情', '18禁', 'r18'
      ],
      roasts: {
        zero: '乾乾淨淨！要嘛你是聖人，要嘛你才是真正精通 Ctrl+Shift+N 的大師。',
        low: '相當克制，甚至讓人忍不住替你的自制力拍個手（不過也可能是忘記切無痕的那幾次）。',
        medium: '你今年有幾次徹底忘記開無痕視窗，現在全被 JSON 誠實記錄下來了。',
        high: '無痕模式對你來說大概是個都市傳說——「反正只有我自己看」對吧？',
        extreme: '衛生紙品牌應該頒發年度 VIP 感謝狀給你，順便教你怎麼按 Ctrl+Shift+N。'
      }
    },
    // 額外加分分類 (豐富年度回顧體驗)
    {
      id: 'tech',
      name: '科技與 AI 開發',
      enName: 'TECH & AI',
      icon: '</>',
      emoji: '💻',
      color: '#2563EB',
      bg: '#EFF6FF',
      ink: '#1E3A8A',
      posterBg: '#1D4ED8',
      posterText: '#FFFFFF',
      posterAccent: '#BFDBFE',
      description: '寫程式、問 AI、查報錯，把人生大小事都外包給演算法。',
      domains: [
        'github.com', 'gitlab.com', 'stackoverflow.com', 'developer.mozilla.org',
        'chatgpt.com', 'chat.openai.com', 'openai.com', 'claude.ai', 'anthropic.com',
        'gemini.google.com', 'perplexity.ai', 'huggingface.co', 'npmjs.com', 'pypi.org',
        'vercel.com', 'netlify.com', 'cloudflare.com', 'aws.amazon.com', 'cloud.google.com',
        'medium.com', 'dev.to', 'news.ycombinator.com', 'arxiv.org', 'leetcode.com',
        'codepen.io', 'figma.com', 'linear.app', 'notion.so', 'v2ex.com', 'ithome.com.tw',
        'technews.tw', 'theverge.com', 'techcrunch.com', 'wired.com', 'arstechnica.com',
        'docs.python.org', 'react.dev', 'tailwindcss.com', 'docker.com', 'kubernetes.io'
      ],
      keywords: [
        'ai', 'chatgpt', 'claude', 'gemini', 'llm', 'python', 'javascript', 'typescript',
        'react', 'css', 'html', 'api', 'git', 'docker', 'linux', 'sql', 'bug', 'error',
        '程式碼', '教學', '框架', '部署', '提示詞', 'prompt', '演算法', '開源', '工程師'
      ],
      roasts: {
        zero: '對 AI 和程式碼免疫？你大概還是用手寫記事本跟計算機的純粹人類。',
        low: '偶爾跟 AI 打個招呼，維持一下與 2026 年科技圈的最低限度連線。',
        medium: '遇到問題先問 AI、再查 Stack Overflow，人類思考能力正在緩慢省電中。',
        high: '如果哪天 ChatGPT 跟 GitHub 同時當機，你的生產力大概會直接歸零。',
        extreme: '你跟 AI 對話的字數比跟真人說話還多，恭喜，你的賽博靈魂伴侶正在算力中心等你。'
      }
    },
    {
      id: 'video',
      name: '影音與追劇',
      enName: 'STREAMING',
      icon: '▶',
      emoji: '🎬',
      color: '#C026D3',
      bg: '#FDF4FF',
      ink: '#701A75',
      posterBg: '#A21CAF',
      posterText: '#FFFFFF',
      posterAccent: '#F5D0FE',
      description: 'YouTube、Netflix、動畫瘋…說是「吃飯配一下」，結果看到天亮。',
      domains: [
        'youtube.com', 'youtu.be', 'netflix.com', 'disneyplus.com', 'twitch.tv',
        'bilibili.com', 'ani.gamer.com.tw', 'iq.com', 'friday.tw', 'hamivideo.hinet.net',
        'myvideo.net.tw', 'catchplay.com', 'primevideo.com', 'tv.apple.com', 'max.com',
        'crunchyroll.com', 'vimeo.com', 'dailymotion.com', 'imdb.com', 'douban.com',
        'rottentomatoes.com', 'letterboxd.com', 'kick.com'
      ],
      keywords: [
        '電影', '影評', '動畫', '番劇', '影集', '預告片', '直播', '實況', '劇情', '結局',
        'movie', 'trailer', 'anime', 'episode', 'stream', 'netflix', 'youtube', 'review'
      ],
      roasts: {
        zero: '居然完全不看片？你的人生一定非常自律，或者你全用手機 App 解決了。',
        low: '偶爾配飯看一集，還算是有在控制螢幕時間的好寶寶。',
        medium: '「這集看完就去睡」——這句話是你今年講過最沒信用的一句謊話。',
        high: '你的待看清單比你的年度工作目標長十倍，而且演算法比你媽更懂你。',
        extreme: 'YouTube 跟串流平台真的該考慮分你一點廣告費，你的眼睛全年無休幫他們刷流量。'
      }
    },
    {
      id: 'shopping',
      name: '購物與剁手',
      enName: 'SHOPPING',
      icon: '$',
      emoji: '🛒',
      color: '#EA580C',
      bg: '#FFF7ED',
      ink: '#7C2D12',
      posterBg: '#EA580C',
      posterText: '#FFFFFF',
      posterAccent: '#FED7AA',
      description: '加入購物車、比價、看開箱，然後告訴自己「買這個很划算」。',
      domains: [
        'shopee.tw', 'momoshop.com.tw', 'pchome.com.tw', '24h.pchome.com.tw',
        'books.com.tw', 'ruten.com.tw', 'tw.buy.yahoo.com', 'coupang.com',
        'amazon.com', 'amazon.co.jp', 'ebay.com', 'aliexpress.com', 'taobao.com',
        'tmall.com', 'jd.com', 'uniqlo.com', 'ikea.com', 'nike.com', 'adidas.com',
        'apple.com/tw', 'apple.com/shop', 'costco.com.tw', 'pinkoi.com', 'etsy.com',
        'biggo.com.tw', 'feebee.com.tw', 'findprice.com.tw', 'mercari.com', 'rakuten.com.tw'
      ],
      keywords: [
        '比價', '開箱', '評價', '折扣', '優惠券', '免運', '團購', '代購', '雙11', '哪裡買',
        '推薦', '價格', '多少錢', 'price', 'buy', 'review', 'discount', 'coupon', 'deal', 'sale'
      ],
      roasts: {
        zero: '購物車乾乾淨淨，你是佛系極簡主義者，還是錢包已經空到沒資格逛街？',
        low: '理性消費者代表！逛得克制，至少沒有每天幫快遞員製造 KPI。',
        medium: '說好「只是隨便看看」，但超商取貨簡訊應該已經是你最常收到的關懷問候了。',
        high: '你的錢沒有不見，只是變成了「可能以後會用到」的各種紙箱堆在門邊。',
        extreme: '年度經濟奇蹟貢獻者，快遞大哥大概比你家人更清楚你家門鈴的位置。'
      }
    },
    {
      id: 'gaming',
      name: '遊戲',
      enName: 'GAMING',
      icon: '◆',
      emoji: '🎮',
      color: '#4F46E5',
      bg: '#EEF2FF',
      ink: '#312E81',
      posterBg: '#4338CA',
      posterText: '#FFFFFF',
      posterAccent: '#C7D2FE',
      description: 'Steam 特價、攻略百科、電競賽事，以及永遠打不完的收藏庫。',
      domains: [
        'store.steampowered.com', 'steampowered.com', 'steamcommunity.com',
        'epicgames.com', 'op.gg', 'tracker.gg', 'ign.com', 'gamespot.com',
        'kotaku.com', 'polygon.com', 'pcgamer.com', 'twitch.tv', 'nexusmods.com',
        'curseforge.com', 'fandom.com', 'ign.com', 'liquipedia.net', 'hltv.org',
        'nintendo.com', 'playstation.com', 'xbox.com', 'hoyolab.com', 'prydwen.gg',
        'gamewith.jp', 'appmedia.jp', 'minecraft.wiki', 'terraria.wiki.gg', '4gamers.com.tw'
      ],
      keywords: [
        '攻略', '配裝', '遊戲', 'steam', '特價', 'dlc', '實況', '電競', '寶可夢', '薩爾達',
        '艾爾登', '原神', '英雄聯盟', '特戰英豪', 'game', 'walkthrough', 'build', 'tier list',
        'guide', 'patch notes', 'steam sale', 'fps', 'rpg', 'minecraft', 'valorant', 'elden ring'
      ],
      roasts: {
        zero: '沒有遊戲紀錄？你的休閒生活未免太健康到有點讓人嫉妒了。',
        low: '偶爾查個攻略或看一眼特價，勉強還算維持在休閒玩家水平。',
        medium: '查攻略的時間已經快跟實際玩遊戲的時間差不多了。',
        high: 'Steam 收藏庫裡那些「特價買的總有一天會玩」，明年大概還是躺在原地積灰塵。',
        extreme: '人生最大的成就就是：現實任務一直延後，但遊戲主線支線全成就解鎖。'
      }
    },
    {
      id: 'food',
      name: '美食與吃喝',
      enName: 'FOOD & DRINK',
      icon: '☕',
      emoji: '🍜',
      color: '#65A30D',
      bg: '#F7FEE7',
      ink: '#365314',
      posterBg: '#4D7C0F',
      posterText: '#FFFFFF',
      posterAccent: '#D9F99D',
      description: '「附近有什麼好吃的？」、「宵夜吃什麼？」與永遠不會做第二次的食譜。',
      domains: [
        'ubereats.com', 'foodpanda.com.tw', 'ifoodie.tw', 'icook.tw', 'cookpad.com',
        'seriouseats.com', 'allrecipes.com', 'bonappetit.com', 'tripadvisor.com',
        'tabelog.com', 'yelp.com', 'openrice.com', 'dcard.tw/f/food', 'michelin.com',
        'inline.app', 'eztable.com'
      ],
      keywords: [
        '美食', '餐廳', '咖啡廳', '食譜', '拉麵', '火鍋', '宵夜', '早午餐', '好吃', '推薦',
        '訂位', '菜單', '外送', '熱量', 'recipe', 'restaurant', 'ramen', 'coffee', 'cafe',
        'menu', 'food near me', 'delivery', 'dessert', 'steak', 'sushi', 'brunch'
      ],
      roasts: {
        zero: '沒查過吃的，你是天天固定吃一樣的，還是靠光合作用維生？',
        low: '三餐隨緣型人類，對吃的執念低於平均水準。',
        medium: '收藏了一堆看起來超神的手作食譜，結果晚上還是默默叫了外送。',
        high: '你瀏覽食物的時間多到胃液都快抗議了，人生哲學就兩個字：再吃一口。',
        extreme: '如果熱量可以用瀏覽次數計算，你今年已經把體重機踩爆三次了。'
      }
    },
    {
      id: 'news',
      name: '新聞與時事',
      enName: 'NEWS',
      icon: '≡',
      emoji: '📰',
      color: '#334155',
      bg: '#F8FAFC',
      ink: '#0F172A',
      posterBg: '#1E293B',
      posterText: '#FFFFFF',
      posterAccent: '#CBD5E1',
      description: '追蹤世界大事、財經新聞，以及每週一次「這世界到底怎麼了」。',
      domains: [
        'udn.com', 'ltn.com.tw', 'ettoday.net', 'cna.com.tw', 'storm.mg', 'thenewslens.com',
        'twreporter.org', 'cw.com.tw', 'bnext.com.tw', 'chinatimes.com', 'tvbs.com.tw',
        'setn.com', 'nownews.com', 'bbc.com', 'bbc.co.uk', 'cnn.com', 'nytimes.com',
        'theguardian.com', 'reuters.com', 'apnews.com', 'bloomberg.com', 'wsj.com',
        'economist.com', 'ft.com', 'nikkei.com', 'nhk.or.jp', 'news.google.com', 'cnyes.com'
      ],
      keywords: [
        '新聞', '快訊', '財經', '股市', '台積電', '匯率', '選舉', '地震', '颱風', '天氣',
        'news', 'breaking', 'stock', 'economy', 'election', 'weather', 'forecast'
      ],
      roasts: {
        zero: '世界發生了什麼你好像完全不在乎，某種意義上也是一種幸福。',
        low: '偶爾看個頭條確認地球還在轉，精神健康維持得不錯。',
        medium: '關心時事是好事，但刷新聞刷到血壓升高就未必划算了。',
        high: '你大概每天早上都邊刷新聞邊嘆氣，彷彿看完十篇社論就能拯救世界。',
        extreme: '建議改去報社當總編輯，反正你比大部分記者還早知道發生什麼事。'
      }
    }
  ];

  /**
   * 社群平台細分識別 (含平台專屬毒舌短評)
   * 注意：X/Twitter 的毒舌短評完全呼應使用者指定的「是真的在社交，還是為了別的用途 😉？」
   */
  const SOCIAL_PLATFORMS = [
    {
      id: 'x',
      name: 'X (Twitter)',
      domains: ['x.com', 'twitter.com', 't.co'],
      color: '#111113',
      badge: '𝕏',
      roasts: {
        top: '你開 X 這麼勤，是真的在社交，還是為了別的用途 😉？',
        high: '你的 X 瀏覽次數有點可疑喔…你真的是去看即時新聞的，還是去看「其他內容」 😉？',
        medium: '偶爾上 X 看看世界動態（或偷偷存了幾張不能在捷運上打開的圖 😉）。'
      }
    },
    {
      id: 'instagram',
      name: 'Instagram',
      domains: ['instagram.com'],
      color: '#E1306C',
      badge: 'IG',
      roasts: {
        top: '每天在 IG 上欣賞別人精修後的人生，再回頭看看自己剛泡好的泡麵。',
        high: '限時動態滑到手軟，你的眼睛一年到頭都在參加免費的攝影展與容貌焦慮大會。',
        medium: '維持著偶爾偷窺朋友近況、但絕不主動按讚的都市冷漠感。'
      }
    },
    {
      id: 'threads',
      name: 'Threads (脆)',
      domains: ['threads.net', 'threads.com'],
      color: '#18181B',
      badge: '@',
      roasts: {
        top: '恭喜榮獲「脆上資深海巡員」榮譽勳章，全台吵架現場幾乎都有你的瀏覽足跡。',
        high: '脆一打開就是兩小時起跳，你對陌生人的戀愛煩惱簡直比自己的還上心。',
        medium: '偶爾上去海巡一下，看看今天台灣又在為哪件小事集體崩潰。'
      }
    },
    {
      id: 'reddit',
      name: 'Reddit',
      domains: ['reddit.com', 'old.reddit.com'],
      color: '#FF4500',
      badge: 'R',
      roasts: {
        top: '你的搜尋習慣大概是：問題後面永遠要加一個 `reddit`，因為官方文件都是裝飾。',
        high: '比起官方解答，你顯然更信任五年前某個匿名網友留下的兩行神回覆。',
        medium: '偶爾逛逛 Reddit，一半查資料，一半看各種令人困惑的版面。'
      }
    },
    {
      id: 'facebook',
      name: 'Facebook',
      domains: ['facebook.com', 'fb.com', 'messenger.com'],
      color: '#1877F2',
      badge: 'f',
      roasts: {
        top: '還把 Facebook 當主力社群？暴露年齡囉，你大概也順便看了不少長輩圖跟社團吵架。',
        high: '每天上臉書只為了三件事：社團、抽獎，還有看看哪個遠房親戚又發奇怪文章了。',
        medium: '標準用法：查社團二手價、確認店家有沒有公休，然後立刻關掉。'
      }
    },
    {
      id: 'ptt',
      name: 'PTT 批踢踢',
      domains: ['ptt.cc', 'disp.cc'],
      color: '#2E7D32',
      badge: 'P',
      roasts: {
        top: '資深鄉民認證！你大概還在習慣「推」跟「噓」，並隨時準備好鍵盤分析時事。',
        high: '八卦板跟各種看板根本是你的第二個家，吃瓜永遠衝在第一線。',
        medium: '偶爾進站看個懶人包，確認自己還沒徹底跟台灣網路文化脫節。'
      }
    },
    {
      id: 'dcard',
      name: 'Dcard',
      domains: ['dcard.tw'],
      color: '#006AA6',
      badge: 'D',
      roasts: {
        top: 'Dcard 看這麼多，你的人生煩惱大概有一半是看別人的感情文看得太入戲。',
        high: '別人的創作文你都能看得津津有味，這份耐心拿去讀書早就上榜了。',
        medium: '偶爾滑滑 Dcard，提醒自己「原來世界上比我戲劇化的人還有這麼多」。'
      }
    },
    {
      id: 'tiktok',
      name: 'TikTok / 抖音',
      domains: ['tiktok.com', 'douyin.com'],
      color: '#010101',
      badge: '♪',
      roasts: {
        top: '你的專注力現在還剩下 8 秒嗎？看完這句話沒滑走已經算奇蹟了。',
        high: '短影音演算法成功把你的多巴胺改造成了按讚就能觸發的自動販賣機。',
        medium: '偶爾吸兩口短影音，勉強維持著沒被徹底腦腐的安全線。'
      }
    },
    {
      id: 'discord',
      name: 'Discord',
      domains: ['discord.com', 'discordapp.com'],
      color: '#5865F2',
      badge: 'Dc',
      roasts: {
        top: '你今年說「晚點打字回覆」然後直接開語音掛到凌晨三點，對吧？',
        high: '伺服器加了 40 個，真正會說話的永遠只有那兩間。',
        medium: '偶爾開網頁版確認一下群組是不是又在刷一堆無意義迷因。'
      }
    },
    {
      id: 'linkedin',
      name: 'LinkedIn',
      domains: ['linkedin.com'],
      color: '#0A66C2',
      badge: 'in',
      roasts: {
        top: '看這麼多 LinkedIn，你是真想轉職，還是只是愛欣賞別人用十段話吹捧自己換了一張名片？',
        high: '「我很榮幸地宣布……」——這些職場雞湯你今年應該喝到快膩了吧。',
        medium: '偶爾更新一下履歷，證明自己還有點想跟職場接軌的求生慾。'
      }
    },
    {
      id: 'bahamut',
      name: '巴哈姆特',
      domains: ['bahamut.com.tw', 'gamer.com.tw', 'forum.gamer.com.tw'],
      color: '#117E96',
      badge: '巴',
      roasts: {
        top: '巴哈哈啦區跟場外就是你的精神糧倉，查攻略順便吃瓜兩不誤。',
        high: '每天打開巴哈的頻率，比打開銀行 App 關心自己存款還高。',
        medium: '有問題找巴哈，標準台灣玩家的本能反射。'
      }
    },
    {
      id: 'plurk',
      name: 'Plurk 噗浪',
      domains: ['plurk.com'],
      color: '#FF574D',
      badge: 'P',
      roasts: {
        top: '還在堅守噗浪的河道！你根本是台灣網路史上的珍貴活化石。',
        high: '河道滑不完、偷偷說看不完，小圈圈舒適度直接拉滿。',
        medium: '偶爾回去巡一下河道，享受一下沒有演算法騷擾的清靜。'
      }
    },
    {
      id: 'bluesky',
      name: 'Bluesky / Mastodon',
      domains: ['bsky.app', 'mastodon.social'],
      color: '#0085FF',
      badge: '☁',
      roasts: {
        top: '標準的社群難民代表，口頭禪大概是「這裡比原本那邊安靜多了」。',
        high: '對舊平台感到絕望後的新家，雖然人少，但至少你覺得自己比較酷。',
        medium: '保留一個備用避風港，萬一哪天想逃離主戰場就能直接搬家。'
      }
    },
    {
      id: 'xiaohongshu',
      name: '小紅書',
      domains: ['xiaohongshu.com'],
      color: '#FF2442',
      badge: '紅',
      roasts: {
        top: '每週都覺得自己快變成精緻女孩/男孩了，但最後買的都是「絕絕子避雷清單」。',
        high: '你的穿搭、旅遊跟咖啡廳攻略大概有一半都是從「姐妹們聽我說」學來的。',
        medium: '偶爾拿來查美食跟化妝避雷，實用性確實比廣告多一點。'
      }
    },
    {
      id: 'telegram',
      name: 'Telegram / WhatsApp / LINE',
      domains: ['telegram.org', 'web.telegram.org', 'whatsapp.com', 'web.whatsapp.com', 'line.me'],
      color: '#06C755',
      badge: '💬',
      roasts: {
        top: '訊息回得這麼勤，你的「已讀不回」額度大概都拿去用來社交了。',
        high: '網頁版開整天，看起來像在工作，其實一半都在回廢話群組。',
        medium: '正經聯絡管道，沒有太多花招。'
      }
    },
    {
      id: 'pinterest',
      name: 'Pinterest / Tumblr',
      domains: ['pinterest.com', 'tumblr.com'],
      color: '#BD081C',
      badge: 'P',
      roasts: {
        top: '存了 300 張裝潢與穿搭靈感，實際上家裡還是那張 IKEA 椅子。',
        high: '美感夢想家，收藏夾永遠比現實生活高級十個等級。',
        medium: '偶爾找點靈感，證明自己還有點藝術氣息。'
      }
    }
  ];

  /**
   * 常用搜尋引擎參數，用來從 URL 抽出真正的搜尋關鍵字
   */
  const SEARCH_ENGINE_PARAMS = [
    { hosts: ['google.', 'bing.com', 'duckduckgo.com', 'ecosia.org', 'brave.com', 'search.brave.com', 'kagi.com', 'perplexity.ai'], params: ['q', 'query'] },
    { hosts: ['yahoo.com', 'tw.search.yahoo.com'], params: ['p', 'q'] },
    { hosts: ['baidu.com'], params: ['wd', 'word'] },
    { hosts: ['youtube.com'], params: ['search_query'] },
    { hosts: ['wikipedia.org'], params: ['search'] },
    { hosts: ['reddit.com', 'x.com', 'twitter.com', 'github.com', 'stackoverflow.com', 'open.spotify.com'], params: ['q', 'query'] },
    { hosts: ['shopee.tw'], params: ['keyword'] },
    { hosts: ['pchome.com.tw', 'momoshop.com.tw'], params: ['q', 'searchValue'] },
    { hosts: ['books.com.tw'], params: ['key'] },
    { hosts: ['pornhub.com', 'xvideos.com', 'xnxx.com', 'missav.'], params: ['search', 'k', 'q'] }
  ];

  /**
   * 根據數量與比例選擇毒舌短評等級
   */
  function pickTier(count, sharePct) {
    if (count === 0) return 'zero';
    if (count < 25 && sharePct < 1.5) return 'low';
    if (count < 120 && sharePct < 7) return 'medium';
    if (count < 450 && sharePct < 18) return 'high';
    return 'extreme';
  }

  /**
   * 產生社群媒體專屬毒舌短評（若 X/Twitter 是第一名或占比很高，必出 wink 經典梗！）
   */
  function getSocialRoast(socialStats, totalVisits) {
    if (!socialStats || socialStats.count === 0) {
      return CATEGORIES.find((c) => c.id === 'social').roasts.zero;
    }
    const top = socialStats.platforms[0];
    const xItem = socialStats.platforms.find((p) => p.id === 'x');
    const xShareOfSocial = xItem ? (xItem.count / socialStats.count) * 100 : 0;

    if (top && top.id === 'x') {
      return '你開 X 這麼勤，是真的在社交，還是為了別的用途 😉？';
    }
    if (xItem && xItem.count >= 40 && xShareOfSocial >= 22) {
      return `除了滑 ${top.name}，你還開了 ${xItem.count.toLocaleString()} 次 X——是真的在社交，還是為了別的用途 😉？`;
    }
    if (top) {
      const def = SOCIAL_PLATFORMS.find((p) => p.id === top.id);
      if (def) {
        if (top.count >= socialStats.count * 0.35) return def.roasts.top;
        return def.roasts.high;
      }
    }
    const pct = totalVisits > 0 ? (socialStats.count / totalVisits) * 100 : 0;
    return CATEGORIES.find((c) => c.id === 'social').roasts[pickTier(socialStats.count, pct)];
  }

  /**
   * 針對單一熱門網站產生毒舌短評
   */
  function getDomainRoast(domain, count, totalVisits) {
    const pct = totalVisits > 0 ? ((count / totalVisits) * 100).toFixed(1) : '0';
    const d = domain.toLowerCase();
    if (d === 'x.com' || d === 'twitter.com') {
      return `點開了 ${count.toLocaleString()} 次——你用 X 真的是為了社交，還是為了別的用途 😉？`;
    }
    if (d.includes('youtube.com')) {
      return `佔了你 ${pct}% 的瀏覽紀錄，說好配飯看一集，結果又看到半夜三點。`;
    }
    if (d.includes('google.com')) {
      return `今年問了 Google 這麼多次，它已經比你的家人還懂你昨晚在焦慮什麼。`;
    }
    if (d.includes('instagram.com')) {
      return `刷了 ${count.toLocaleString()} 次，裡面大概有 90% 都在偷看別人的限動但死不回訊息。`;
    }
    if (d.includes('threads.net') || d.includes('threads.com')) {
      return `脆上忠實海巡員，每天都在驗證「台灣人的網路戰鬥力到底有多強」。`;
    }
    if (d.includes('reddit.com')) {
      return `官方說明書什麼的太慢了，你顯然比較信五年前的匿名網友。`;
    }
    if (d.includes('github.com')) {
      return `開了 ${count.toLocaleString()} 次 GitHub，但真正合併進去的 PR 真的有這麼多嗎？`;
    }
    if (d.includes('chatgpt.com') || d.includes('claude.ai') || d.includes('gemini.google.com')) {
      return `遇到什麼都先丟給 AI，你的大腦今年成功達成「全年半休眠」。`;
    }
    if (d.includes('ptt.cc')) {
      return `資深鄉民日常，吃瓜與查情報永遠比上班認真。`;
    }
    if (d.includes('dcard.tw')) {
      return `對陌生人感情創作文的熱愛，已經到了令人佩服的地步。`;
    }
    if (d.includes('spotify.com')) {
      return `今年的心情大概都交給歌單處理了，只是重複播放的都是那三首。`;
    }
    if (d.includes('wikipedia.org')) {
      return `每次說「我只查一個名詞」，兩小時後你已經讀完三個王朝的興衰了。`;
    }
    if (d.includes('shopee.tw') || d.includes('momoshop') || d.includes('pchome')) {
      return `又在逛網拍了？免運門檻根本是你人生中執行最徹底的 KPI。`;
    }
    if (d.includes('netflix.com') || d.includes('disneyplus.com')) {
      return `挑片 45 分鐘、看 10 分鐘睡著，完美的年度娛樂效率。`;
    }
    if (d.includes('pornhub') || d.includes('missav') || d.includes('xvideos') || d.includes('jable')) {
      return `…我們什麼都沒看到，只是溫馨提醒你無痕視窗的快捷鍵是 Ctrl+Shift+N。`;
    }
    return `光是這個網站就佔了你 ${pct}% 的年度流量，網站工程師應該頒一面匾額給你。`;
  }

  /**
   * 根據整體習慣計算「年度網路人格」
   */
  function computePersona(stats) {
    const nightPct = stats.time.nightPercent;
    const catMap = Object.fromEntries(stats.categories.map((c) => [c.id, c]));
    const socialPct = stats.social.percent;
    const adultCount = stats.adult.count;
    const crimeCount = catMap.crime ? catMap.crime.count : 0;
    const diseaseCount = catMap.diseases ? catMap.diseases.count : 0;
    const factsCount = catMap.random_facts ? catMap.random_facts.count : 0;
    const musicCount = catMap.music ? catMap.music.count : 0;
    const techCount = catMap.tech ? catMap.tech.count : 0;
    const topSocial = stats.social.platforms[0];

    const candidates = [
      {
        score: (topSocial && topSocial.id === 'x' ? 40 : 0) + socialPct * 1.4,
        title: '深夜 X 重度潛水員',
        code: 'NOCTURNAL SCROLLER',
        tagline: '嘴巴說上線看看新聞，實際上你的書籤與按讚根本不敢給任何人看 😉。',
        color: '#6D28D9',
        emoji: '🕶️'
      },
      {
        score: diseaseCount >= 80 ? 35 + diseaseCount * 0.12 : 0,
        title: 'Google 診間常駐病患',
        code: 'CYBER HYPOCHONDRIAC',
        tagline: '每個小頭痛都能被你查成末期絕症，但你還是精神抖擻地活到了年底。',
        color: '#0E7490',
        emoji: '🩺'
      },
      {
        score: crimeCount >= 70 ? 35 + crimeCount * 0.14 : 0,
        title: '冷氣房裡的 FBI 實習探員',
        code: 'ARMCHAIR DETECTIVE',
        tagline: '對真實命案瞭若指掌，建議警察需要破案靈感時直接翻你的紀錄。',
        color: '#B91C1C',
        emoji: '🕵️'
      },
      {
        score: factsCount >= 140 ? 30 + factsCount * 0.1 : 0,
        title: '無用冷知識大百科',
        code: 'WIKIPEDIA GOBLIN',
        tagline: '正事拖延大師，但凌晨兩點你會突然想知道「章魚到底有幾顆心臟」。',
        color: '#CA8A04',
        emoji: '🧠'
      },
      {
        score: adultCount >= 150 ? 38 + Math.min(adultCount * 0.08, 45) : 0,
        title: '無痕視窗失憶大師',
        code: 'INCOGNITO FORGETTER',
        tagline: '恭喜，這份 JSON 完美記錄了你今年忘記按 Ctrl+Shift+N 的每一次衝動。',
        color: '#E11D48',
        emoji: '🫣'
      },
      {
        score: musicCount >= 220 ? 28 + musicCount * 0.08 : 0,
        title: '全天候耳機寄生蟲',
        code: 'AUDIO DEPENDENT',
        tagline: '世界太吵、現實太煩，你選擇把人生的背景音樂開到最大聲。',
        color: '#047857',
        emoji: '🎧'
      },
      {
        score: techCount >= 350 ? 30 + techCount * 0.07 : 0,
        title: 'AI 外包工程師',
        code: 'PROMPT ARCHITECT',
        tagline: '遇到任何事都先問 AI，你今年的腦容量成功省下了 80% 的電費。',
        color: '#1D4ED8',
        emoji: '🤖'
      },
      {
        score: nightPct >= 26 ? 32 + nightPct : 18,
        title: '凌晨三點衝浪冠軍',
        code: 'MIDNIGHT OWL',
        tagline: '別人睡覺靠褪黑激素，你入睡靠滑到手機砸臉。',
        color: '#2B3BFF',
        emoji: '🦉'
      }
    ];

    candidates.sort((a, b) => b.score - a.score);
    return candidates[0];
  }

  /**
   * 深夜時間毒舌評語
   */
  function getTimeRoast(nightPct, peakHour) {
    const hourStr = String(peakHour).padStart(2, '0') + ':00';
    if (nightPct >= 30) {
      return `你有 ${nightPct.toFixed(1)}% 的瀏覽發生在凌晨 00:00–05:00，褪黑激素看了你都直接遞辭呈。`;
    }
    if (nightPct >= 18) {
      return `深夜占比 ${nightPct.toFixed(1)}%，最愛在 ${hourStr} 活動。說好早睡，結果手機每天都比你晚休息。`;
    }
    if (peakHour >= 9 && peakHour <= 17) {
      return `最活躍時段竟然在上班/上課的 ${hourStr}…老闆/老師應該很欣慰你「網路連線非常穩定」。`;
    }
    return `最常在 ${hourStr} 出沒，作息勉強像個正常人類，但偶爾還是會被演算法留到半夜。`;
  }

  global.BrowseRules = {
    CATEGORIES,
    SOCIAL_PLATFORMS,
    SEARCH_ENGINE_PARAMS,
    pickTier,
    getSocialRoast,
    getDomainRoast,
    computePersona,
    getTimeRoast
  };
})(window);
