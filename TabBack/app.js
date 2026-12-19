'use strict';
const $=id=>document.getElementById(id), now=new Date().getFullYear();
const paths={
 help:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0 M9 9a3 3 0 1 1 4 2.8q-1 .4-1 2 M12 17v.2',
 shield:'M12 2 21 6v5q0 7-9 11-9-4-9-11V6Z M8 12l3 3 5-6',
 upload:'M12 16V3m-6 6 6-6 6 6M3 15v4q0 2 2 2h14q2 0 2-2v-4',
 play:'M6 4q0-2 2-1l13 8q1 1 0 2L8 21q-2 1-2-1Z',
 lock:'M5 10h14v11H5Z M8 10V7a4 4 0 1 1 8 0v3 M12 15v2',
 spark:'M9 4Q10 13 17 14Q10 15 9 23Q8 15 1 14Q8 13 9 4ZM19 1v7m-3.5-3.5h7',
 rays:'M4 12 6 5M9 15l6-7M13 20l7-2',arrow:'M5 19 19 5M6 5h13v13'
};
function icon(key){return '<svg viewBox="0 0 24 24" aria-hidden="true" fill="'+(key==='spark'?'currentColor':'none')+'" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round" stroke-linecap="round"><path d="'+paths[key]+'"/></svg>'}
document.querySelectorAll('[data-i]').forEach(el=>el.innerHTML=icon(el.dataset.i));
$('year').textContent=now;
const cards=[
 ['年度足跡','你到底逛了多少網站？','#ece7ff','<circle cx="30" cy="31" r="25" fill="#a994ff"/><ellipse cx="30" cy="31" rx="11" ry="25"/><path d="M5 31h50M10 17q20 9 40 0M10 45q20-9 40 0"/><path fill="white" d="M35 34 62 46l-12 3-4 12Z"/>'],
 ['搜尋腦洞','今年又查了什麼怪東西？','#fff1c5','<path d="M38 37 56 55" stroke-width="12"/><path d="M38 37 56 55" stroke="#ff9935" stroke-width="6"/><circle cx="25" cy="25" r="21" fill="#ffcd35"/><circle cx="25" cy="25" r="15" fill="#fff"/><path d="M19 21a6 6 0 1 1 9 5l-3 2v1M25 34v.1" stroke-width="4"/>'],
 ['社群黏著度','在社交，還是在潛水？','#dcf5e9','<path fill="#59d5ad" d="M5 27Q4 5 32 5T59 27Q60 49 31 49L13 59l2-14Q5 39 5 27Z"/><path fill="#fff" d="M32 39Q10 24 21 18q6-3 11 3 6-6 11-3Q54 24 32 39Z"/>'],
 ['深夜祕密','這一頁，確定要打開？','#ffe3eb','<path fill="#ff8fb4" d="M3 32Q32-6 61 32Q32 70 3 32Z"/><circle cx="32" cy="32" r="14" fill="white"/><circle cx="32" cy="32" r="7" fill="#191819"/><path d="M32 10V3M14 15l-5-6M50 15l5-6"/><circle cx="35" cy="29" r="2" stroke="white" fill="white"/>']
];
function sticker(n){return '<svg aria-hidden="true" viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="3" stroke-linejoin="round" stroke-linecap="round">'+cards[n][3]+'</svg>'}
$('tiles').innerHTML=cards.map(([title,sub,color],i)=>'<button class="tile" style="--tone:'+color+'" aria-label="查看'+title+'範例">'+sticker(i)+'<i>'+icon('arrow')+'</i>'+title+'<span>'+sub+'</span></button>').join('');
const topics=[
 ['音樂',/音樂|音乐|歌詞|歌词|歌曲|演唱會|樂團|專輯|吉他|鋼琴|聽歌|新歌|music|lyrics?|songs?\b|spotify|k-?pop|concert|guitar|piano/i,'歌詞倒背如流，密碼卻要重設。'],
 ['犯罪案件',/犯罪|兇殺|凶殺|謀殺|谋杀|懸案|刑案|殺人|連環殺手|詐騙|綁架|crime|murder|killer|homicide|kidnap|unsolved case/i,'案子還沒破，你已經看完三套紀錄片。'],
 ['健康與疾病',/病|症|癌|感冒|頭痛|疼痛|發燒|咳嗽|失眠|過敏|皮膚|醫生|藥物|疾病|symptom|disease|cancer|illness|headache|fever|diabetes|covid|pain\b|flu\b|infection|migraine/i,'搜尋引擎又被你排了夜診。'],
 ['冷知識',/冷知識|冷知识|為什麼|为什么|為何|世界之最|有幾|有多|到底|百科|趣聞|trivia|facts?\b|^why\b|^how (many|far|big|long|old|does|do)|did you know/i,'恭喜，又學會一個聚會時沒人問的知識。'],
 ['科技與程式',/程式|編程|電腦|軟體|軟件|手機|python|javascript|typescript|github|iphone|chatgpt|\bai\b|css|linux|coding|programming/i,'你和錯誤訊息的感情，越來越穩定了。'],
 ['遊戲',/遊戲|游戏|攻略|電競|steam|game|minecraft|valorant|roblox|genshin/i,'只玩一局，原來是一種計時單位。'],
 ['美食',/食譜|餐廳|美食|宵夜|食物|料理|recipe|restaurant|pizza|food/i,'收藏了這麼多食譜，晚餐還是叫外賣。'],
 ['旅遊',/旅遊|旅行|景點|機票|酒店|住宿|行程|travel|hotel|flight|itinerary/i,'分頁已經環遊世界，行李箱還在床底。'],
 ['其他搜尋',null,'連分類都追不上你的思路。']
];
const networks=[
 ['X','x.com twitter.com','你上 X 是為了社交，還是為了別的事？ ;)'],
 ['Instagram','instagram.com','限時動態有時限，你滑起來倒是沒有。'],
 ['YouTube','youtube.com youtu.be','「最後一條影片」這句話，你自己信嗎？'],
 ['Facebook','facebook.com fb.com messenger.com','朋友的近況，還是廣告的近況？'],
 ['Threads','threads.net threads.com','今天又替哪位陌生人操心了？'],
 ['Reddit','reddit.com','本來只想找答案，結果看完一場罵戰。'],
 ['TikTok','tiktok.com','影片很短，消失的下午很長。'],
 ['Discord','discord.com discord.gg','顯示離線，也是一種在線。'],
 ['小紅書','xiaohongshu.com xhslink.com','筆記都存好了，實踐就留給明年。'],
 ['連登','lihkg.com','你只是路過，順便追完十頁留言。'],
 ['微博','weibo.com weibo.cn','熱搜比你的早餐還準時。'],
 ['Dcard','dcard.tw','別人的感情問題，你比當事人更投入。'],
 ['LinkedIn','linkedin.com','又有誰很榮幸地宣佈了一件事？'],
 ['Pinterest','pinterest.com','你的理想房間已經裝修了八次。'],
 ['Bluesky','bsky.app','換了片天空，還是同一根滑動的手指。']
];
const adult='pornhub.com pornhub.org xvideos.com xnxx.com xhamster.com redtube.com youporn.com tube8.com spankbang.com javlibrary.com javbus.com jable.tv missav.com missav.ws missav.ai rule34.xxx nhentai.net e-hentai.org hanime.tv hentaihaven.xxx chaturbate.com stripchat.com brazzers.com beeg.com tnaflix.com porntrex.com eporner.com motherless.com hclips.com hentaiera.com jav.guru javhd.com thisvid.com youjizz.com hqporner.com xhamsterlive.com'.split(' ');
const social=new Map(networks.flatMap(([name,domains])=>domains.split(' ').map(d=>[d,name])));
const sensitive=new Set(adult);
function classify(host){
 for(let h=host;h.includes('.');h=h.slice(h.indexOf('.')+1)){
  if(sensitive.has(h))return 'private';
  if(social.has(h))return social.get(h);
 }
 return '';
}
function queryOf(u,host,title){
 const params=u.searchParams;
 if(/(^|\.)google\.(?:com?|cat|[a-z]{2}|com?\.[a-z]{2})$/.test(host)&&['/search','/','/webhp'].includes(u.pathname)&&params.get('q'))return params.get('q');
 if(/(^|\.)(bing\.com|duckduckgo\.com|ecosia\.org|brave\.com|startpage\.com|yahoo\.com|baidu\.com|yandex\.ru|youtube\.com|search\.yahoo\.co\.jp)$/.test(host)){
  for(const k of ['q','p','wd','word','text','query','search_query'])if(params.get(k))return params.get(k);
 }
 return typeof title==='string'&&title.slice(0,1500).match(/^(.+) [-–] (?:Google (?:搜尋|搜索|Search)|Bing|Yahoo 搜尋)$/i)?.[1];
}
function dateOf(v){
 if(!['string','number'].includes(typeof v)||v==='')return null;
 const n=Number(v), d=new Date(Number.isFinite(n)?(n>1e17?n/1e6:n>1e14?n/1000:n<1e11?n*1000:n):v);
 return d.getFullYear()>=1990&&d.getFullYear()<=now+1?d:null;
}
const bump=(m,k)=>m.set(k,(m.get(k)||0)+1);
const empty=()=>({total:0,sites:new Map(),days:new Set(),months:Array(12).fill(0),hours:Array(24).fill(0),search:0,topics:new Map(),social:0,apps:new Map(),private:0});
function add(map,r){
 if(!r||typeof r.url!=='string')return false;
 const d=dateOf(r.time_usec??r.visitTime??r.lastVisitTime??r.visit_time??r.timestamp??r.time??r.date??r.last_visit_time??r.lastVisitDate);
 if(!d)return false;
 let u;try{u=new URL(r.url)}catch{return false}
 if(!['https:','http:'].includes(u.protocol))return false;
 const y=d.getFullYear(),host=u.hostname.toLowerCase().replace(/^www\./,'').replace(/\.$/,'');
 if(!map.has(y))map.set(y,empty());
 const s=map.get(y),category=classify(host);
 s.total++;s.days.add(d.toDateString());s.months[d.getMonth()]++;s.hours[d.getHours()]++;
 bump(s.sites,host);
 if(category==='private'){s.private++;return true}
 if(category){s.social++;bump(s.apps,category)}
 const q=queryOf(u,host,r.title);
 if(q&&q.trim()){s.search++;bump(s.topics,topics.find(([,rx])=>!rx||rx.test(q.slice(0,1000)))[0])}
 return true;
}
let data,year,page=0,sample=false,skipped=0,reveal=false,job=0;
const fmt=n=>n.toLocaleString('en-US'),rank=m=>[...m].sort((a,b)=>b[1]-a[1]);
function start(map,demo,index=0,miss=0){
 data=map;year=Math.max(...map.keys());page=index;sample=demo;skipped=miss;reveal=false;
 $('landing').hidden=true;$('report').hidden=false;draw();
}
function example(index){
 job++;resetInput();
 const m=new Map();
 let seed=42;
 const rnd=n=>{seed=seed*16807%2147483647;return Math.floor(seed/2147483647*n)};
 const sites=['google.com','youtube.com','x.com','instagram.com','github.com','reddit.com','threads.net','wikipedia.org','spotify.com','netflix.com','discord.com','pornhub.com'];
 const qs=['lyrics','音樂','歌曲','懸案','true crime','why cats','冷知識','頭痛','python','game','flight','weather'];
 for(let i=0;i<18642;i++){
  const month=rnd(12),hour=rnd(3)?12+rnd(12):rnd(24);
  const host=rnd(6)?sites[Math.floor((rnd(1000)/1000)**2*sites.length)]:'site'+rnd(721)+'.example';
  add(m,{url:'https://'+host+(host==='google.com'?'/search?q='+qs[rnd(qs.length)]:'/'),time:new Date(now,month,1+rnd(28),hour).getTime()});
 }
 start(m,true,index);
}
function resetInput(){$('upload').disabled=false;$('status').textContent='';$('file').value=''}
async function load(file){
 if(!file)return;
 const token=++job;
 resetInput();
 $('upload').disabled=true;
 const status=$('status');
 try{
  if(file.size>150*1024**2)throw Error('檔案超過 150 MB，請先按年份拆分。');
  status.textContent='正在讀取瀏覽紀錄…';
  const raw=JSON.parse((await file.text()).replace(/^\uFEFF/,''));
  const rows=Array.isArray(raw)?raw:[raw?.['Browser History'],raw?.history,raw?.items,raw?.visits,raw?.browser_history,raw?.data].find(Array.isArray);
  if(!rows?.length)throw Error('找不到瀏覽紀錄。請查看「如何匯出紀錄？」確認格式。');
  const m=new Map();let miss=0;
  for(let i=0;i<rows.length;i++){
   if(i%4000===0){
    if(token!==job)return;
    status.textContent='分析中 '+Math.floor(i*100/rows.length)+'%';
    await new Promise(ok=>setTimeout(ok,0));
   }
   if(!add(m,rows[i]))miss++;
  }
  if(token!==job)return;
  if(!m.size)throw Error('找不到有效的網址和日期。每筆紀錄需包含 url 和時間。');
  resetInput();start(m,false,0,miss);
 }catch(e){if(token===job){resetInput();status.textContent=e instanceof SyntaxError?'無法解析 JSON，請先解壓縮並選取正確的 .json 檔案。':e.message}}
}
const steps=['年度足跡','常訪網站','上網時刻','搜尋腦洞','社群黏著度','深夜祕密','年度稱號'];
const escapeText=t=>String(t).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
function row(label,value,comment=''){return '<div class="row"><div>'+escapeText(label)+(comment?'<small>'+comment+'</small>':'')+'</div><b>'+value+'</b></div>'}
const big=(n,unit)=>'<div class="big">'+fmt(n)+'<span>'+unit+'</span></div>';
const peak=a=>a.indexOf(Math.max(...a));
function content(s){
 const best=rank(s.sites).filter(([h])=>classify(h)!=='private'),month=peak(s.months),hour=peak(s.hours);
 const pct=n=>(100*n/s.total).toFixed(1)+'%';
 switch(page){
 case 0:return big(s.total,'次瀏覽')+'<p>每開一個分頁，你都以為自己會記得關掉。</p>'+row('不同網站',fmt(s.sites.size)+' 個')+row('有上網紀錄的日子',s.days.size+' 天')+row('活躍日平均',fmt(Math.round(s.total/s.days.size))+' 次')+row('最忙的月份',(month+1)+' 月');
 case 1:return '<p>有些網址，你的手指比你先想起來。</p>'+(best.slice(0,6).map(([host,n],i)=>row((i+1)+'　'+host,fmt(n)+' 次 · '+pct(n))).join('')||'沒有可顯示的網站。')+'<small>排行榜不顯示清單內的成人網站。</small>';
 case 2:return big(hour+':00','最常上網的時段')+'<p>'+(hour<6?'別人數羊，你數分頁。':hour<12?'早起的鳥兒有蟲吃，你有通知要看。':hour<18?'下午的工作效率，瀏覽器最清楚。':'今晚早點睡，就從明晚開始。')+'</p><div class="graph">'+s.months.map((n,i)=>'<button data-month="'+i+'" aria-label="'+(i+1)+' 月 '+n+' 次" class="'+(i===month?'chosen':'')+'"><i style="height:'+n/Math.max(...s.months)*78+'%"></i>'+(i+1)+'</button>').join('')+'</div><div id="month" aria-live="polite">'+row(month+1+' 月',fmt(s.months[month])+' 次')+'</div>';
 case 3:return big(s.search,'次可辨識搜尋')+'<p>'+(s.search?'你問過搜尋引擎的問題，敢拿去問朋友嗎？':'這份紀錄沒留下可辨識的搜尋詞。保密功夫不錯。')+'</p>'+rank(s.topics).map(([name,n])=>row(name,fmt(n)+' 次',topics.find(t=>t[0]===name)[2])).join('');
 case 4:return big(s.social,'次社群瀏覽')+'<p>'+(s.social?'佔全部瀏覽的 '+pct(s.social)+'。你的拇指今年辛苦了。':'沒有比對到社群網站。原來你還有線下生活。')+'</p>'+rank(s.apps).map(([name,n])=>row(name,fmt(n)+' 次',networks.find(t=>t[0]===name)[2])).join('');
 case 5:return '<div class="private">'+(reveal?big(s.private,'次成人網站瀏覽')+'<p>'+(s.private?'佔全年瀏覽的 '+pct(s.private)+'。這個數字，就留在我們之間。':'清單裡的網站一次都沒出現。紀錄很清白。')+'</p><button class="outline" id="reveal">隱藏次數</button>':'<p>成人網站瀏覽次數，已為你收好。<br>先看看背後有沒有人。</p><button class="solid" id="reveal">揭曉次數</button>')+'</div><small>統計全天紀錄，僅比對已知網域，不顯示網址。</small>';
 default:{
 const persona=hour<6?['深夜巡邏員','這座城市睡了，還好有你看守網路。']:s.social/s.total>.35?['社群巡迴大使','每天都在各大平台巡視，至今仍未領薪。']:s.search/s.total>.2?['人形問號','世界上沒有蠢問題，只有不夠多的分頁。']:s.sites.size>s.total/3?['網路探險家','每個連結看起來都很值得迷路。']:['分頁收藏家','你不是不關分頁，只是在保存可能性。'];
 return '<div class="big" style="font-size:clamp(32px,6vw,68px)">'+persona[0]+'</div><p>'+persona[1]+'</p>'+row('全年瀏覽',fmt(s.total)+' 次')+row('不同網站',fmt(s.sites.size)+' 個')+row('最常搜尋的主題',rank(s.topics)[0]?.[0]||'未辨識')+row('最常去的社群',rank(s.apps)[0]?.[0]||'未辨識');
 }}
}
function draw(){
 const s=data.get(year),k=[0,0,0,1,2,3,0][page];
 $('report').innerHTML='<div class="bar"><button id="reset">← 返回首頁</button><span>'+(sample?'範例資料':'我的回顧')+'</span><select id="choose" aria-label="回顧年份">'+[...data.keys()].sort((a,b)=>b-a).map(y=>'<option '+(y===year?'selected':'')+' value="'+y+'">'+y+' 年</option>').join('')+'</select></div><div class="steps">'+steps.map((name,i)=>'<button aria-label="'+name+'" title="'+name+'" data-page="'+i+'" class="'+(i<=page?'past':'')+'"></button>').join('')+'</div><article style="--tone:'+cards[k][2]+'">'+sticker(k)+'<h2 tabindex="-1">'+steps[page]+'</h2>'+content(s)+'</article><div class="controls"><button id="prev">'+(page?'← 上一頁':'返回首頁')+'</button><b>'+(page+1)+' / '+steps.length+'</b><button class="solid" id="next">'+(page===6?'再看一次':'下一頁 →')+'</button></div><details><summary>統計方式與限制'+(skipped?' · 已略過 '+fmt(skipped)+' 筆':'')+'</summary><p>依裝置當地時間分年。每筆附日期的 HTTP 或 HTTPS 紀錄算一次，包含重複載入，不代表停留時間。網站按主機名稱去除 www. 後計算。只有最後造訪時間的彙總資料，每筆只計一次，並非實際全年總數。缺少有效網址或時間的紀錄會略過。</p><p>搜尋以常見搜尋引擎的網址參數或搜尋頁標題辨識，依中英文關鍵字歸入第一個符合的主題。社群包含 YouTube；成人網站和社群均以內建網域清單估算，可能漏判或誤判。未列入清單的網站仍可能出現在常訪榜。年度稱號依尖峰時間、社群與搜尋比例等產生，純屬娛樂。</p></details>';
 $('choose').onchange=e=>{year=+e.target.value;go(page)};
 $('reset').onclick=home;
 $('prev').onclick=()=>page?go(page-1):home();
 $('next').onclick=()=>go((page+1)%steps.length);
 $('report').querySelectorAll('[data-page]').forEach(b=>b.onclick=()=>go(+b.dataset.page));
 $('report').querySelectorAll('[data-month]').forEach(b=>b.onclick=()=>{
  const i=+b.dataset.month;
  document.querySelector('.chosen').classList.remove('chosen');b.classList.add('chosen');
  $('month').innerHTML=row(i+1+' 月',fmt(s.months[i])+' 次');
 });
 if($('reveal'))$('reveal').onclick=()=>{reveal=!reveal;draw();$('reveal').focus({preventScroll:true})};
 document.querySelector('article h2').focus({preventScroll:true});window.scrollTo(0,0);
}
function go(n){reveal=false;page=n;draw()}
function home(){job++;data=null;reveal=false;resetInput();$('report').hidden=true;$('report').replaceChildren();$('landing').hidden=false;window.scrollTo(0,0)}
$('home').onclick=home;
$('upload').onclick=()=>$('file').click();
$('file').onchange=e=>load(e.target.files[0]);
$('demo').onclick=()=>example(0);
document.querySelectorAll('.tile').forEach((b,i)=>b.onclick=()=>example([0,3,4,5][i]));
const dialog=document.querySelector('dialog');
function info(html){$('info').innerHTML=html;dialog.showModal()}
$('help').onclick=()=>info('<h2>如何匯出紀錄？</h2><ol><li>前往 <a href="https://takeout.google.com/" target="_blank" rel="noopener noreferrer">Google Takeout ↗</a>，取消全選後，只勾選 Chrome。</li><li>在 Chrome 的資料選項中選擇瀏覽紀錄，然後建立匯出作業。</li><li>下載並解壓縮，找出 Chrome 資料夾裡的 History.json 或 BrowserHistory.json，回到這裡匯入。</li></ol><p>也支援 JSON 陣列，每筆需含 url 和 time_usec、visitTime、lastVisitTime 或 timestamp 其中一項。可使用 Unix 時間或 ISO 日期。每個檔案上限 150 MB。</p><p>只會統計檔案內的資料，未同步的紀錄可能不在匯出檔中。</p>');
$('privacy').onclick=()=>info('<h2>你的紀錄，留在這裡。</h2><p>檔案只在這個分頁內讀取。TabBack 不會上傳紀錄、連線到你瀏覽過的網站，或把分析結果寫入本機儲存空間。</p><p>返回首頁會清除本次回顧。原始檔案仍會保留在你的裝置上。</p><p>成人網站次數預設隱藏，但常訪網站榜可能包含未辨識的敏感網域。分享畫面前，請先檢查內容。</p>');
$('close').onclick=()=>dialog.close();
document.addEventListener('keydown',e=>{
 if(!data||dialog.open||e.target.tagName==='SELECT')return;
 if(e.key==='ArrowRight'&&page<6)go(page+1);
 if(e.key==='ArrowLeft'&&page)go(page-1);
});
