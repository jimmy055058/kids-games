/* 小鎮首頁、換頁、家長區、搬家密碼 */
const GP={door:()=>`<span class="tw">${hut('ㄅ',{on:true,r:0,who:'fox'})}${hut('ㄆ',{on:true,r:1})}</span>`,
 drop:()=>svg('0 0 120 100','<path d="M22 44A38 34 0 0 1 98 44Q88 36 79 44Q70 36 60 44Q50 36 41 44Q32 36 22 44Z" fill="#e8432e"/><path d="M41 44Q42 20 60 10Q78 20 79 44Q70 36 60 44Q50 36 41 44Z" fill="#fff6e0"/><path d="M22 44L50 68M98 44L70 68" stroke="#fff" stroke-width="2"/>'+put(BEAST.rabbit[4],36,52,.48)),
 train:()=>svg('0 0 200 100',put(PIC.train,104,6,.92)+[['ㄇ',4,'#ffc845'],['ㄠ',54,'#ff8fb0']].map(([c,x,f])=>`<rect x="${x}" y="40" width="46" height="38" rx="8" fill="${f}"/><circle cx="${x+12}" cy="84" r="8" fill="${INK}"/><circle cx="${x+34}" cy="84" r="8" fill="${INK}"/><text x="${x+23}" y="69" text-anchor="middle" font-size="27" fill="${INK}">${c}</text>`).join('')),
 tag:()=>svg('0 0 120 100',put(BEAST.lion[4],28,-2,.66)+'<path d="M34 60L42 48M86 60L78 48" stroke="#fff6e0" stroke-width="3"/><rect x="14" y="60" width="92" height="36" rx="9" fill="#fff6e0"/><text x="60" y="87" text-anchor="middle" font-size="25" fill="#2a2148">ㄕ ˙ㄗ</text>'),
 twin:()=>svg('0 0 200 100',put(twin('ㄣ',0).replace(/^<svg[^>]*>|<\/svg>$/g,''),12,4,.74)+put(twin('ㄥ',1).replace(/^<svg[^>]*>|<\/svg>$/g,''),100,4,.74)),
 tone:()=>svg('0 0 200 100','<path d="M4 84C50 84 54 22 92 22S124 80 152 80S180 40 198 40" fill="none" stroke="#fff6e0" stroke-width="8" stroke-linecap="round"/><path d="M4 84C50 84 54 22 92 22S124 80 152 80S180 40 198 40" fill="none" stroke="#e8432e" stroke-width="3"/><g transform="translate(76 8) rotate(-8)"><path d="M-4 6H44L38 22H2Z" fill="#ffc845"/>'+put(BEAST.dog[4],0,-34,.42)+'</g>'),
 trace:()=>svg('0 0 120 100','<rect x="14" y="2" width="92" height="96" rx="14" fill="#2a2148" stroke="#ffc845" stroke-width="3"/>'+put(INKS['ㄅ'].map(s=>`<path d="${line(walk(s))}" fill="none" stroke="#ff8fb0" stroke-width="11" stroke-linecap="round" stroke-linejoin="round"/>`).join(''),22,10,.76)+'<circle cx="60" cy="86" r="9" fill="#fff"/>'),
 duo:()=>svg('0 0 200 100',put(BEAST.bear[4],8,2,.94)+put(BEAST.bear[4],104,34,.62)+'<g transform="translate(150 22)"><path d="M-22 -16H22V10H4L-6 22V10H-22Z" fill="#fff" stroke="#fff" stroke-width="6" stroke-linejoin="round"/><text x="0" y="7" text-anchor="middle" font-size="28" fill="#2a2148">?</text></g>')};
const BK=svg('0 0 40 40',`<path d="M24 8L12 20L24 32" fill="none" stroke="#2a2148" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>`);
const ln='fill="none" stroke="#2a2148" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"';
$('bBack').innerHTML=$('mBack').innerHTML=BK;
$('bHint').innerHTML=svg('0 0 40 40',`<path d="M14 27Q14 23 11 20A12 12 0 1 1 29 20Q26 23 26 27Z" fill="#ffc845" stroke="#2a2148" stroke-width="3" stroke-linejoin="round"/><path d="M15 33H25" ${ln}/>`);
$('bSay').innerHTML=svg('0 0 40 40',`<path d="M6 15H13L22 8V32L13 25H6Z" fill="#2a2148"/><path d="M27 14Q31 20 27 26M32 10Q39 20 32 30" ${ln}/>`);
$('bBack').onclick=()=>{tap();location.hash='home'};$('bHint').onclick=()=>{if(!busy){tap();G[cur].hint()}};$('bSay').onclick=()=>{if(!busy)say(last)};
$('starIc').innerHTML=svg('0 0 40 40',star);
let homeY=0;const NEW=['twin','tone','trace','duo'];
function home(){
  const L=litN(),F=found(),wait1=S.en>=FUEL,on=SYM.filter(lit);document.documentElement.style.setProperty('--glow',L/37);
  $('stars').textContent=S.stars;$('lamps').textContent=`${L} / 37 間亮燈`;
  $('foe0').innerHTML=svg('0 0 108 84',cloud(wait1?1:0));$('foe0').className=wait1?'near':'';
  $('call').innerHTML=wait1?`<button class="big hot" id="goB">烏雲怪來了！快去打敗牠</button>`:`<div class="fu"><span>${range(FUEL).map(i=>`<i class="${i<(S.en||0)?'on':''}">${svg('0 0 24 24','<path d="M14 1L4 14H11L9 23L20 9H13Z"/>')}</i>`).join('')}</span><b>再 ${FUEL-(S.en||0)} 格能量，打烏雲怪</b></div>`;
  if($('goB'))$('goB').onclick=()=>{tap();location.hash='boss'};
  $('games').innerHTML=Object.keys(GP).map(k=>`<a class="tile" href="#${k}" style="--c:${G[k].bg}"><span class="pc">${GP[k]()}</span><b>${G[k].name}</b><i>${G[k].en}</i><small>第 ${(S.lv[k]||0)+1} 關</small>${NEW.includes(k)&&!S.lv[k]&&S.stars?'<span class="new">新</span>':''}</a>`).join('');
  /* 亮燈的房子依序住進森林找到的動物 */
  $('streets').innerHTML=STREET.map((s,i)=>`<div class="st" style="--h:${['#40376f','#4a3f80'][i%2]}">${[...s].map((c,j)=>{const n=on.indexOf(c);return`<button data-c="${c}" class="${n>=0?'on':ok(c)?'half':''}" aria-label="${c}${n>=0?'，亮燈了':''}">${hut(c,{on:n>=0,r:i+j,who:n>=0?F[n]:null})}</button>`}).join('')}${i<S.boss?`<button data-g="${i}" class="gf" aria-label="${GIFT[i][0]}">${svg('0 0 100 100',GIFT[i][1])}</button>`:`<span class="gx" aria-hidden="true">${svg('0 0 100 100','<rect x="18" y="44" width="64" height="50" rx="8" fill="#2a2148" opacity=".55"/><rect x="12" y="32" width="76" height="18" rx="6" fill="#2a2148" opacity=".7"/><path d="M50 32V94" stroke="#6d62a5" stroke-width="8"/><path d="M50 32Q26 8 26 26Q28 34 50 32Q74 8 74 26Q72 34 50 32" fill="none" stroke="#6d62a5" stroke-width="6"/>')}</span>`}</div>`).join('');
  report();
  if(show1){const s=show1;show1=null;const e=s.g!==undefined?document.querySelector(`[data-g="${s.g}"]`):document.querySelector(`[data-c="${s.c[0]}"]`);if(e){homeY=null;requestAnimationFrame(()=>{e.scrollIntoView({block:'center'});if(s.g!==undefined){play(e);say([SAY.gift])}else s.c.forEach((c,i)=>setTimeout(()=>{again(document.querySelector(`[data-c="${c}"]`),'pop');tone([660+i*90])},400+i*350))})}}
}
const play=e=>{e.classList.remove('play');void e.offsetWidth;e.classList.add('play');tone([523,659,784,659,784,1047],'triangle',.13);setTimeout(()=>e.classList.remove('play'),4200)};
$('games').onclick=e=>{const a=e.target.closest('a');if(a){e.preventDefault();tap();location.hash=a.hash}};
$('streets').onclick=e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.g)return play(b);const c=b.dataset.c;again(b,'pop');tap();const n=SYM.filter(lit).indexOf(c),w=n>=0?found()[n]:null;say([c,w&&ANI[w][0]])};
function report(){
  const line=t=>{const p=document.createElement('p');p.textContent=t;return p},no=SYM.filter(c=>!lit(c)&&bad(c)).slice(0,8),mx=Object.entries(S.mx||{}).filter(x=>x[1]>1).sort((a,b)=>b[1]-a[1]).slice(0,4),n=Object.keys(S.tags||{}).length;
  $('report').replaceChildren(...[litN()&&line(`已經亮燈：${SYM.filter(lit).join(' ')}`),no.length&&line(`還在練習：${no.join(' ')}`),mx.length&&line(`容易搞混：${mx.map(x=>[...x[0]].join('和')).join('、')}`),n&&line(`做好 ${n} 塊動物名牌。`)].filter(Boolean));
  if(!$('report').firstChild)$('report').append(line('玩過之後，這裡會列出學會的和容易搞混的注音。'));
  $('oSound').textContent='音效：'+(S.sound?'開':'關');$('oSound').setAttribute('aria-pressed',S.sound);$('oReset').textContent='從頭開始'}
$('oSound').onclick=()=>{S.sound=!S.sound;save();report();tap()};
$('oReset').onclick=()=>{const b=$('oReset');if(b.textContent==='從頭開始'){b.textContent='再按一次，小鎮會全部清空';return}S={...blank(),sound:S.sound};save();home()};

/* 搬家密碼：星星 3 碼、四款關卡各 1、能量 1、打贏 2、37 個注音各 0～2（每 3 個 1 碼）、120 塊名牌（每 5 個 1 碼）、後四款關卡各 1、檢查 2 碼 */
const GO=['door','drop','train','tag'],GO2=['twin','tone','trace','duo'],IDS=Object.keys(ANI),n36=(n,w,m=36**w-1)=>Math.min(m,n||0).toString(36).padStart(w,'0');
const sum=t=>{let n=11;for(const c of t)n=(n*31+c.charCodeAt(0))%1296;return n.toString(36).padStart(2,'0')};
const makeCode=()=>{const t=(n36(S.stars,3)+GO.map(k=>n36(S.lv[k],1)).join('')+n36(S.en,1)+n36(S.boss,2)+range(13).map(i=>range(3).reduce((a,j)=>a*3+Math.min(2,ok(SYM[i*3+j])),0).toString(36)).join('')+range(24).map(i=>range(5).reduce((a,j)=>a|(S.tags[IDS[i*5+j]]?1<<j:0),0).toString(32)).join('')+GO2.map(k=>n36(S.lv[k],1)).join('')).replace(/0+$/,'');return('z'+t+sum(t)).toUpperCase().replace(/.{4}(?=.)/g,'$&-')};
function readCode(x){x=x.normalize('NFKC').toLowerCase().replace(/[^0-9a-z]/g,'');const t=x.slice(1,-2);if(x[0]!=='z'||x.length<4||sum(t)!==x.slice(-2))return null;const p=t.padEnd(51,'0'),n=(a,b)=>parseInt(p.slice(a,b),36)||0;
  const w={};SYM.forEach((c,i)=>{const v=Math.floor(n(10+(i/3|0),11+(i/3|0))/3**(2-i%3))%3;if(v)w[c]=v});return{stars:n(0,3),lv:Object.fromEntries([...GO.map((k,i)=>[k,n(3+i,4+i)]),...GO2.map((k,i)=>[k,n(47+i,48+i)])]),en:Math.min(FUEL,n(7,8)),boss:n(8,10),w,tags:IDS.filter((_,i)=>parseInt(p[23+(i/5|0)],32)>>i%5&1)}}
$('mvOut').onclick=()=>{tap();$('mvIn').hidden=true;$('mvBox').hidden=false;$('mvCode').value=makeCode();$('mvMsg').textContent='把這串密碼存起來，或傳到另一台，在那邊按「輸入搬家密碼」。之後又玩了新的，要再拿一次。'};
$('mvCopy').onclick=async()=>{const e=$('mvCode');e.focus();e.select();let k=false;try{await navigator.clipboard.writeText(e.value);k=true}catch(_){try{k=document.execCommand('copy')}catch(_){}}$('mvMsg').textContent=k?'複製好了。':'請長按密碼，自己選「拷貝」。'};
$('mvGo').onclick=()=>{tap();$('mvBox').hidden=true;$('mvIn').hidden=false;$('mvMsg').textContent='';$('mvText').focus()};
$('mvIn').onsubmit=e=>{e.preventDefault();const c=readCode($('mvText').value);if(!c){$('mvMsg').textContent='密碼好像少了幾個字、有打錯，或是別的遊戲的密碼，再看一次。';return}
  S.stars=Math.max(S.stars,c.stars);for(const k of[...GO,...GO2])S.lv[k]=Math.max(S.lv[k]||0,c.lv[k]);S.en=Math.max(S.en||0,c.en);S.boss=Math.max(S.boss,c.boss);for(const k in c.w)S.w[k]=[Math.max(ok(k),c.w[k]),bad(k)];c.tags.forEach(k=>S.tags[k]=ANI[k][1]);save();home();$('mvText').value='';$('mvIn').hidden=true;$('mvMsg').textContent=`搬好了！現在有 ${S.stars} 顆星，${litN()} 間房子亮燈。`};

function route(){let h=location.hash.slice(1);if(h==='boss'&&(S.en||0)<FUEL)h='home';const p=!!G[h];if(!$('home').hidden&&p)homeY=scrollY;tok++;hush();beatStop();$('over').hidden=true;$('fx').innerHTML='';fresh=[];cur=null;$('home').hidden=p;$('play').hidden=!p;
  if(p){cur=h;$('play').style.setProperty('--c',G[h].bg);pack().catch(()=>{});begin()}else{stage.innerHTML='';home();if(homeY!==null)scrollTo(0,homeY);homeY=homeY??0}}
document.addEventListener('visibilitychange',()=>{if(document.hidden)hush()});
addEventListener('hashchange',route);addEventListener('pageshow',e=>{if(e.persisted)location.reload()});route();
$('hi').onclick=()=>{again($('foe0'),'hurt');say([SAY.hi])};
keepOffline($('off'),['voice-t.mp3']);
