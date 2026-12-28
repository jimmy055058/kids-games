/* 首頁、圖鑑、換頁 */
const DOOR=[['magic','#7a5bd0',()=>svg('0 0 200 150',put(paint('pig','blue'),0,40,1)+put(paint('frog','red'),92,6,1.12)+put(star,92,2,.8)+put(star,4,12,.55)+put(PIC.yellow,70,104,.36)+put(PIC.big,160,108,.36))],
 ['monster','#ff8a4c',()=>svg('0 0 200 150',put(monster({c:2,e:3,h:1,t:1}),46,-2,1.12)+'<ellipse cx="100" cy="132" rx="96" ry="18" fill="#fff"/>'+['banana','apple','cookie','strawberry'].map((f,i)=>put(PIC[f],16+i*42,98,.42)).join(''))],
 ['letters','#1fa39a',()=>svg('0 0 200 150',[['b',0,0,1],['c',62,1,2],['m',124,2,0]].map(([l,x,i,v])=>put(monster({c:v,e:i%2?3:2,h:0,t:0}).replace(mouth(0),`<circle cx="50" cy="82" r="17" fill="#fff"/><text x="50" y="90" text-anchor="middle" class="en" font-size="27" fill="${INK}">${l}</text>`),x,52-i%2*16,.82)).join('')+put(PIC.ball,16,0,.4)+put(PIC.moon,142,0,.4))]];
$('isle').outerHTML=svg('0 0 720 300','<circle cx="560" cy="110" r="62" fill="#ff7d5a"/><rect y="150" width="720" height="150" fill="#19a9b8"/><path d="M0 150H720V162Q660 154 600 162T480 162T360 162T240 162T120 162T0 162Z" fill="#5fd0d8"/><path d="M500 178H620M520 192H600M540 206H580" stroke="#ff9d7a" stroke-width="5" stroke-linecap="round"/><ellipse cx="360" cy="268" rx="330" ry="82" fill="#ffe2a0"/><ellipse cx="360" cy="288" rx="380" ry="66" fill="#f7cd7d"/><g transform="translate(62 0)"><path d="M196 236Q204 150 176 92" stroke="#8a5636" stroke-width="15" fill="none" stroke-linecap="round"/><path d="M176 92Q120 60 84 104Q134 88 176 92Q130 104 118 150Q154 112 176 92Q190 130 226 144Q218 104 176 92Q226 74 262 104Q240 54 176 92Q176 44 134 34Q138 70 176 92Q196 46 236 40Q212 36 176 92" fill="#2f9a56" stroke="#238048" stroke-width="3" stroke-linejoin="round"/><circle cx="170" cy="102" r="9" fill="#8a5636"/><circle cx="186" cy="104" r="9" fill="#a9643a"/></g>','preserveAspectRatio="xMidYMax slice"');
$('starIc').innerHTML=svg('0 0 40 40',star);
const GP={hide:()=>svg('-10 -12 130 120',place('behind tree',A.lion)),pizza:()=>svg('0 0 100 100','<circle cx="50" cy="50" r="48" fill="#e09a4a"/><circle cx="50" cy="50" r="40" fill="#ffd98a"/>'+[['tomato',28,22],['fish',52,20],['mushroom',22,52],['banana',54,52]].map(([f,x,y])=>put(PIC[f],x-4,y-4,.32)).join('')),
 spell:()=>svg('0 0 200 100',put(PIC.train,0,6,.9)+['c','a','t'].map((c,i)=>`<rect x="${90+i*37}" y="34" width="33" height="38" rx="8" fill="${['#ffc845','#ff8fb0','#8fd05c'][i]}"/><circle cx="${106+i*37}" cy="78" r="8" fill="${INK}"/><text x="${106.500+i*37}" y="63" text-anchor="middle" class="en" font-size="28" fill="${INK}">${c}</text>`).join('')),
 simon:()=>svg('-6 -6 122 112',act('monkey','dance')),ship:()=>svg('0 0 110 100',put(boat,55,50,1.15)+put(PIC.right,74,0,.34)),story:()=>svg('-6 -22 116 130',place('on house',act('pig','jump'),.56)),duo:()=>svg('0 0 130 100',put(A.bear,-4,18,.8)+put(A.frog,66,36,.62)+'<path d="M74 4H118Q126 4 126 12V24Q126 32 118 32H92L82 40V32H74Q66 32 66 24V12Q66 4 74 4Z" fill="#fff"/><path d="M78 18H114" stroke="#e8432e" stroke-width="6" stroke-linecap="round"/>')};
DOOR.forEach(([k,,p])=>GP[k]=p);
const ZONE=[['動物海灘','聽懂動物、顏色和位置','#7a5bd0',['magic','hide']],['美食市場','聽懂食物、數量和順序','#ff8a4c',['monster','pizza']],['聲音洞穴','字母的聲音和拼字','#1fa39a',['letters','spell']],['動作叢林','動作和方向','#f2b01e',['simon','ship'],1],['故事山','聽句子，開口說','#e0558a',['story','duo']]];
$('doors').innerHTML=ZONE.map(([n,t,c,g,d])=>`<section class="door" style="--c:${c}${d?';--t:var(--ink)':''}"><div><h2>${n}</h2><p>${t}</p><div class="two">${g.map(k=>`<a class="tile" href="#${k}">${GP[k]()}<b>${G[k].name}</b><i class="en">${G[k].en}</i><small data-g="${k}"></small></a>`).join('')}</div></div></section>`).join('')+`<a class="door" href="#book" style="--c:#ffe08a;--t:var(--ink)"><span>${svg('0 0 200 150',`<rect x="22" y="14" width="156" height="124" rx="14" fill="#e8432e"/><rect x="32" y="20" width="136" height="112" rx="8" fill="#fff6e0"/><path d="M100 20V132" stroke="#e2cfa0" stroke-width="4"/>`+put(A.lion,36,26,.54)+put(PIC.apple,108,26,.5)+put(PIC.rocket,38,82,.46)+put(PIC.cake,108,80,.48))}<span><b>貼紙圖鑑</b><i class="en">My Stickers</i><small id="bn"></small></span></span></a><a class="door" href="../forest/" style="--c:#8fd05c;--t:var(--ink)"><span>${svg('0 0 200 150',put(tree,0,30,1.1)+put(house,96,34,1)+put(A.fox,62,70,.7))}<span><b>去小腦袋森林</b><i>動腦筋和拇指遊戲</i></span></span></a>`;
$('doors').onclick=e=>{const a=e.target.closest('a');if(a&&a.hash&&a.getAttribute('href')[0]==='#'){e.preventDefault();tap();location.hash=a.hash}};
function home(){
  $('pkDoor')?.remove();$('doors').insertAdjacentHTML('afterbegin',Park.entry());
  $('stars').textContent=stars();document.querySelectorAll('[data-g]').forEach(e=>e.textContent=`第 ${(S.lv[e.dataset.g]||0)+1} 關`);$('bn').textContent=`${WL.filter(got).length} / ${WL.length} 張`;
  const an=WL.filter(w=>W[w].g==='animals'&&got(w));$('beach').innerHTML=(an.length?an:['monkey','penguin']).map(w=>`<button data-w="${w}" aria-label="${w}">${pic(w)}</button>`).join('');
  $('beach').onclick=e=>{const b=e.target.closest('button');if(b){again(b.firstChild,'pop');say([T.w(b.dataset.w)])}};
  const ok=WL.filter(got),no=WL.filter(w=>!got(w)&&wc(w,1)>0).sort((a,b)=>wc(b,1)-wc(a,1)).slice(0,8),r=$('report'),line=(t,a)=>{const p=document.createElement('p');p.textContent=t+a.map(w=>`${w} ${W[w].z}`).join('、');return p};
  r.replaceChildren(...(ok.length||no.length?[ok.length&&line(`學會 ${ok.length} 個${ok.length>12?'，例如':''}：`,ok.slice(-12)),no.length&&line('還不太熟，吃飯時可以順口問：',no)].filter(Boolean):[line('玩過之後，這裡會列出學會的和還不熟的單字。',[])]));
  opts();
}
function opts(){$('who').innerHTML=VO.map(v=>`<button data-v="${v[0]}" aria-pressed="${v[0]===S.voice}">${v[1]}</button>`).join('');$('who').querySelectorAll('button').forEach(b=>b.onclick=()=>{S.voice=b.dataset.v;save();opts();ready();say([SAY.hi,T.make('frog','big'),T.want(2,'apple')])});
  $('oSound').textContent='音效：'+(S.sound?'開':'關');$('oSound').setAttribute('aria-pressed',S.sound);$('oReset').textContent='從頭開始'}
$('oSound').onclick=()=>{S.sound=!S.sound;save();opts();tap()};
$('oReset').onclick=()=>{const b=$('oReset');if(b.textContent==='從頭開始'){b.textContent='再按一次，星星、貼紙和動物園都會清空';return}S.me=blank();S.ot=blank();S.lv={};S.zoo=[];S.met=[];S.ep=Date.now();save();home()};

function book(){
  $('book').innerHTML=`<div class="bar"><button class="ic" id="kBack" aria-label="回小島">${$('bBack').innerHTML}</button><h2>貼紙圖鑑<small>${WL.filter(got).length} / ${WL.length} 張</small></h2><span style="width:48px"></span></div>`+GROUP.map(([g,z])=>`<section><h3>${z}</h3><div class="grid">${WL.filter(w=>W[w].g===g).map(stk).join('')}</div></section>`).join('');
  $('kBack').onclick=()=>{tap();location.hash='home'};$('book').onclick=e=>{const b=e.target.closest('.stk');if(b)card(b.dataset.w)};
}
function card(w){const ok=got(w),done=wc(w,2),X=$('over');
  X.innerHTML=`<div class="card">${pic(w)}<h2 class="en word" id="oT"><b>${w[0]}</b>${w.slice(1)}</h2><p>${W[w].z}</p>${ok?(done?'<p>已經會說了，好棒！</p>':'<p>聽一次，再大聲說說看。爸媽覺得說對了，就按「我會說了」。</p>'):`<p>再答對 ${NEED-wc(w)} 次就能收集</p><div class="pips">${range(NEED).map(i=>`<i class="${i<wc(w)?'on':''}"></i>`).join('')}</div>`}<div class="col"><button class="big" id="cS">聽聽看</button>${ok&&!done?'<button class="big soft" id="cY">我會說了</button>':''}<button class="big soft" id="cX">關閉</button></div></div>`;
  X.hidden=false;const sp=()=>{again(X.querySelector('.card>svg'),'pop');say([T.w(w)])};sp();$('cS').onclick=sp;$('cX').onclick=()=>{hush();X.hidden=true;tap()};$('cX').focus({preventScroll:true});
  if($('cY'))$('cY').onclick=()=>{add(w,2);save();yay();const y=scrollY;book();scrollTo(0,y);card(w)}}
const ln='fill="none" stroke="#2a2148" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"';
$('bBack').innerHTML=svg('0 0 40 40',`<path d="M24 8L12 20L24 32" ${ln}/>`);
$('bHint').innerHTML=svg('0 0 40 40',`<path d="M14 27Q14 23 11 20A12 12 0 1 1 29 20Q26 23 26 27Z" fill="#ffc845" stroke="#2a2148" stroke-width="3" stroke-linejoin="round"/><path d="M15 33H25" ${ln}/>`);
$('bSay').innerHTML=svg('0 0 40 40',`<path d="M6 15H13L22 8V32L13 25H6Z" fill="#2a2148"/><path d="M27 14Q31 20 27 26M32 10Q39 20 32 30" ${ln}/>`);
$('bBack').onclick=()=>{tap();location.hash='home'};$('bHint').onclick=()=>{if(busy)return;tap();G[cur].hint()};$('bSay').onclick=()=>{if(!busy)say(last)};
function route(){const h=location.hash.slice(1),v=G[h]?'play':h==='book'?'book':/^zoo(-\d+)?$/.test(h)?'park':'home';if(!$('home').hidden&&v!=='home')homeY=scrollY;tok++;hush();$('over').hidden=true;fresh=[];
  for(const i of['home','book','park','play'])$(i).hidden=i!==v;cur=null;
  if(v==='play'){cur=h;$('play').style.setProperty('--c',G[h].bg);pack(S.voice).catch(()=>{});begin()}else if(v==='book'){book();scrollTo(0,0)}else if(v==='park'){Park.open(h)}else{home();scrollTo(0,homeY)}}
/* 兩包聲音都下載好，就可以離線玩（畫面不能關掉） */
const ready=()=>keepOffline($('off'),['','2','3'].map(k=>`voice-${S.voice}${k}-tw.mp3`));
addEventListener('hashchange',route);route();ready();
