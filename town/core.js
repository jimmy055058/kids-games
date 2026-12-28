/* 注音小鎮：存檔、聲音、共用小工具。圖沿用英文小島的 art.js 和 friends.js */
const $=i=>document.getElementById(i),R=n=>Math.floor(Math.random()*n),pick=a=>a[R(a.length)];
const mix=a=>{a=[...a];for(let i=a.length;i>1;){const j=R(i--);[a[i],a[j]]=[a[j],a[i]]}return a};
/* 街道（順序不能改，搬家密碼會用到）。每條街一個禮物 */
const STREET=['ㄅㄆㄇㄈ','ㄉㄊㄋㄌ','ㄍㄎㄏ','ㄐㄑㄒ','ㄓㄔㄕㄖ','ㄗㄘㄙ','ㄧㄨㄩ','ㄚㄛㄜㄝ','ㄞㄟㄠㄡ','ㄢㄣㄤㄥㄦ'],SYM=[...STREET.join('')];
const TONE='ˊˇˋ˙',LIKE=['ㄅㄆ','ㄉㄊㄌ','ㄋㄌ','ㄍㄎ','ㄈㄏ','ㄐㄑㄒ','ㄓㄗㄐ','ㄔㄘㄑ','ㄕㄙㄒ','ㄖㄌ','ㄢㄤ','ㄣㄥ','ㄛㄡ','ㄝㄟ','ㄞㄟ','ㄜㄦ','ㄧㄩ','ㄨㄩ','ㄇㄈ'];
const KEY='bopomo-town',FULL=2,FUEL=3;   // 答對 2 次亮燈；玩 3 關遇到一次烏雲怪
/* w[注音]=[答對,答錯]、mx[兩個搞混的]=次數、lv 關卡、en 能量、boss 打贏幾次、tags{動物:注音} */
const blank=()=>({stars:0,w:{},mx:{},lv:{},en:0,boss:0,tags:{},met:0});
let S={...blank(),sound:true};
try{S={...S,...JSON.parse(localStorage.getItem(KEY)||'{}')}}catch(e){}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}};
const ok=c=>S.w[c]?.[0]||0,bad=c=>S.w[c]?.[1]||0,lit=c=>ok(c)>=FULL,litN=()=>SYM.filter(lit).length;
let fresh=[];
const know=c=>{if(!SYM.includes(c))return;const was=lit(c);(S.w[c]||=[0,0])[0]++;if(!was&&lit(c))fresh.push(c)};
const mixup=(a,b)=>{if(SYM.includes(a))(S.w[a]||=[0,0])[1]++;if(SYM.includes(a)&&SYM.includes(b)){const k=[a,b].sort().join('');S.mx[k]=(S.mx[k]||0)+1}};
/* 已經開放的街：一開始 3 條，每拿 1 顆星多 1 條 */
const pool=()=>[...STREET.slice(0,Math.min(10,3+S.stars)).join('')];
const choose=(L,n,f=x=>x)=>L.map(x=>{const c=f(x);return[x,Math.random()**(1/(1+(lit(c)?0:2)+Math.min(3,3*bad(c)/(ok(c)+1))))]}).sort((a,b)=>b[1]-a[1]).slice(0,n).map(x=>x[0]);
/* 陪考的注音：關卡越後面，越常出現容易搞混的 */
function others(c,n,lv,no=''){
  const near=mix([...new Set(LIKE.filter(g=>g.includes(c)).join(''))].filter(x=>x!==c&&!no.includes(x))),far=mix((lv>2?SYM:pool()).filter(x=>x!==c&&!no.includes(x)&&!near.includes(x)));
  return[...near.slice(0,lv<2?0:lv<5?1:2),...far].slice(0,n)}
/* 森林已經找到的動物（只讀，不改森林的存檔） */
const BEAST=Object.fromEntries(PARK.flatMap(g=>g.L.map(a=>[a[0],a])));
const forest=()=>{try{return Math.max(0,+JSON.parse(localStorage.getItem('brain-forest')||'{}').stars||0)}catch(e){return 0}};
const found=()=>{const f=forest();return Object.values(BEAST).filter(a=>a[3]<=f).sort((a,b)=>a[3]-b[3]).map(a=>a[0])};
const PIX={...PIC,boat:put(boat,50,52,1.1)};
const draw=(k,x='')=>svg('-6 -4 112 112',BEAST[k]?BEAST[k][4]:PIX[k],x);
const art=k=>BEAST[k]?BEAST[k][4]:PIX[k];

/* 聲調自己畫，字型裡的太小 */
const TS={'ˊ':'<path d="M7 17L17 7"/>','ˇ':'<path d="M5 8L12 17L19 8"/>','ˋ':'<path d="M7 7L17 17"/>','˙':'<circle cx="12" cy="12" r="2.500"/>'};
const zc=c=>TS[c]?`<svg class="tn" viewBox="0 0 24 24" aria-hidden="true">${TS[c]}</svg>`:c;
/* 直式注音：聲調在右邊，輕聲在上面 */
const zy=b=>{const t=[...b].find(c=>TONE.includes(c))||'';return`<span class="zy${t==='˙'?' z5':''}"><span>${[...b].filter(c=>!TONE.includes(c)).map(c=>`<i>${c}</i>`).join('')}</span>${t?`<em>${zc(t)}</em>`:''}</span>`};
const ruby=(z,b)=>{b=b.split(' ');return[...z].map((c,i)=>`<span class="rb"><b>${c}</b>${zy(b[i])}</span>`).join('')};
/* 一個字拆成要放的格子，輕聲放最前面 */
const parts=b=>b.includes('˙')?['˙',...b.replace('˙','')]:[...b];

let ac;
const ctx=()=>{ac=ac||new(window.AudioContext||window.webkitAudioContext)();if(ac.state==='suspended')ac.resume();return ac};
function tone(notes,type='triangle',gap=.1,v=.1){if(!S.sound)return;
  try{ctx();notes.forEach((f,i)=>{if(!f)return;const o=ac.createOscillator(),g=ac.createGain(),t=ac.currentTime+i*gap;o.type=type;o.frequency.value=f;g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(v,t+.02);g.gain.exponentialRampToValueAtTime(.0001,t+.24);o.connect(g).connect(ac.destination);o.start(t);o.stop(t+.26)})}catch(e){}}
/* 咻、轟：滑音 */
function slide(a,b,d=.4,type='sine',v=.12){if(!S.sound)return;try{ctx();const o=ac.createOscillator(),g=ac.createGain(),t=ac.currentTime;o.type=type;o.frequency.setValueAtTime(a,t);o.frequency.exponentialRampToValueAtTime(b,t+d);g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(g).connect(ac.destination);o.start(t);o.stop(t+d)}catch(e){}}
const tap=()=>tone([520]),good=()=>tone([660,880]),oops=()=>tone([330,290],'sine'),yay=()=>tone([523,659,784,1047,1319]),knock=()=>tone([150,0,150],'square',.09,.07);

/* 預錄語音：data.js 後面的 LINES 第 i 句，是 voice-t.mp3 的 CUT[i] 到 CUT[i+1] */
const au=new Audio();let pk=null,turn=0,unlocked=false,talking=false;
const pack=()=>pk??=fetch('voice-t.mp3').then(r=>{if(!r.ok)throw r.status;return r.arrayBuffer()}).then(b=>LINES.map((_,i)=>URL.createObjectURL(new Blob([b.slice(CUT[i],CUT[i+1])],{type:'audio/mpeg'})))).catch(e=>{pk=null;throw e});
function hush(){turn++;talking=false;au.onended=au.onerror=null;au.pause();try{speechSynthesis.cancel()}catch(e){}}
const robot=t=>new Promise(r=>{try{const u=new SpeechSynthesisUtterance(t);u.lang='zh-TW';u.rate=.8;u.onend=u.onerror=r;speechSynthesis.speak(u);setTimeout(r,4000)}catch(e){r()}});
async function say(list){
  hush();const me=turn;talking=true;
  for(const t of list.filter(Boolean)){if(me!==turn)return;const i=LINES.indexOf(t);let u;
    if(i>=0)try{u=(await pack())[i]}catch(e){}
    if(me!==turn)return;
    if(!u){await robot(t);continue}
    await new Promise(r=>{const end=()=>{clearTimeout(k);r()},k=setTimeout(end,7000);au.onended=au.onerror=end;au.onpause=()=>{if(me!==turn)end()};au.src=u;au.play().catch(end)})}
  if(me===turn)talking=false;
}
const TN={'ˊ':SAY.t2,'ˇ':SAY.t3,'ˋ':SAY.t4,'˙':SAY.t5},voice=c=>TN[c]||c;
document.addEventListener('click',()=>{if(unlocked)return;unlocked=true;au.src='data:audio/wav;base64,UklGRiYAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQIAAACAgA==';au.play().catch(()=>{unlocked=false})},true);
const again=(el,c)=>{if(!el)return;el.classList.remove(c);void el.getBoundingClientRect();el.classList.add(c)};
const confetti=(n=22)=>range(n).map(i=>`<i class="bit" style="left:${R(100)}%;background:${['#ffc845','#ff7d6e','#46d3d6','#fff6e0'][i%4]};animation-delay:-${Math.random()*2.6}s"></i>`).join('');
/* 烏雲怪：m 0 得意、1 生氣、2 頭暈 */
const cloud=(m=0)=>`<g class="cl"><path d="M22 78Q2 78 4 60Q4 46 18 44Q18 22 40 22Q50 6 68 16Q88 12 90 34Q106 38 102 58Q100 78 82 78Z" fill="${['#6b6a8f','#7a4a78','#a9a2cc'][m]}"/><path d="M102 58Q100 78 82 78H22Q8 78 5 66Q30 74 60 70T102 50Z" fill="#2a2148" opacity=".22"/>${m===2?'<path d="M30 40l12 12M42 40l-12 12M64 40l12 12M76 40l-12 12" stroke="#2a2148" stroke-width="4" stroke-linecap="round"/><circle cx="54" cy="64" r="5" fill="#2a2148"/>'
 :`<circle cx="37" cy="47" r="9" fill="#fff"/><circle cx="70" cy="47" r="9" fill="#fff"/><circle cx="39" cy="49" r="4.500" fill="#2a2148"/><circle cx="68" cy="49" r="4.500" fill="#2a2148"/><path d="${m?'M25 33L47 42M82 33L60 42':'M27 36L46 38M80 36L61 38'}" stroke="#2a2148" stroke-width="5" stroke-linecap="round"/><path d="${m?'M40 68Q54 56 67 68':'M40 62Q54 74 68 62'}" stroke="#2a2148" stroke-width="4" fill="none" stroke-linecap="round"/>`}</g>`;
/* 房子：亮燈後有動物住 */
const ROOF=['#e8432e','#3f8fd6','#7a5bd0','#e0803a','#2fa98c'];
const hut=(c,o={})=>{const on=o.on;return`<svg viewBox="0 0 100 118" aria-hidden="true"><path d="M14 50H86V114H14Z" fill="${on?'#fff0cf':'#4d4478'}"/><path d="M4 54L50 10L96 54Z" fill="${on?ROOF[o.r%5]:'#3b3362'}" stroke="${on?ROOF[o.r%5]:'#3b3362'}" stroke-width="6" stroke-linejoin="round"/><rect x="24" y="57" width="52" height="55" rx="10" fill="${on?'#ffc845':'#2a2148'}"/>${o.who?put(art(o.who),26,64,.48):''}<g class="hs"><circle cx="50" cy="36" r="17" fill="${on?'#fff':'#8d84b8'}"/><text x="50" y="45" text-anchor="middle" font-size="26" fill="#2a2148">${c}</text></g></svg>`};
/* 十個禮物，點一下會動 */
const GIFT=[['摩天輪','<path d="M50 48L30 98M50 48L70 98" stroke="#fff6e0" stroke-width="5" stroke-linecap="round"/><g class="g-spin" style="transform-origin:50px 46px"><circle cx="50" cy="46" r="34" fill="none" stroke="#ff7d6e" stroke-width="5"/>'+range(6).map(i=>`<g transform="rotate(${i*60} 50 46)"><path d="M50 46V12" stroke="#ff7d6e" stroke-width="3"/><circle cx="50" cy="12" r="8" fill="${ROOF[i%5]}"/></g>`).join('')+'</g><circle cx="50" cy="46" r="7" fill="#ffc845"/>'],
 ['熱氣球','<g class="g-fly"><path d="M50 4C76 4 84 26 78 42Q72 58 60 70H40Q28 58 22 42C16 26 24 4 50 4Z" fill="#ffc845"/><path d="M50 4C62 4 66 26 63 42Q60 60 55 70H45Q40 60 37 42C34 26 38 4 50 4Z" fill="#e8432e"/><path d="M41 70L43 82M59 70L57 82" stroke="#fff6e0" stroke-width="2.500"/><path d="M40 82H60V96H40Z" fill="#b87738"/></g>'],
 ['噴水池','<g class="g-jet" style="transform-origin:50px 60px"><path d="M50 58Q50 18 26 40M50 58Q50 18 74 40M50 58V16" stroke="#7fd8f2" stroke-width="7" fill="none" stroke-linecap="round"/></g><path d="M8 66H92Q88 96 50 96Q12 96 8 66Z" fill="#c9c3e6"/><ellipse cx="50" cy="66" rx="42" ry="10" fill="#35a9e6"/>'],
 ['冰淇淋車','<g class="g-hop"><rect x="6" y="38" width="64" height="44" rx="8" fill="#ffabb7"/><path d="M70 50H86L95 66V82H70Z" fill="#fff6e0"/><path d="M75 55H84L89 66H75Z" fill="#7fd8f2"/><rect x="14" y="48" width="34" height="18" rx="4" fill="#fff6e0"/><path d="M24 38L34 14L44 38Z" fill="#d99a55"/><circle cx="34" cy="14" r="11" fill="#fff"/><circle cx="26" cy="86" r="10" fill="#2a2148"/><circle cx="78" cy="86" r="10" fill="#2a2148"/><circle cx="26" cy="86" r="4" fill="#fff"/><circle cx="78" cy="86" r="4" fill="#fff"/></g>'],
 ['旋轉木馬','<path d="M8 34L50 6L92 34Z" fill="#e8432e"/><path d="M50 6L36 34H64Z" fill="#fff6e0"/><rect x="10" y="88" width="80" height="9" rx="4" fill="#7a5bd0"/>'+[24,50,76].map((x,i)=>`<path d="M${x} 34V88" stroke="#ffc845" stroke-width="3"/><g class="g-bob" style="animation-delay:-${i*.4}s">${put(['horse','zebra','horse'].map(k=>BEAST[k][4])[i],x-15,46,.3)}</g>`).join('')],
 ['大火箭','<g class="g-launch">'+PIC.rocket+'</g>'],
 ['城堡','<path d="M12 40H30V96H12ZM70 40H88V96H70Z" fill="#b8a6f0"/><path d="M28 54H72V96H28Z" fill="#d6caff"/><path d="M8 42L21 14L34 42ZM66 42L79 14L92 42Z" fill="#7a5bd0"/><path d="M28 54V46H36V54H46V46H54V54H64V46H72V54Z" fill="#d6caff"/><path d="M42 96V80Q42 70 50 70T58 80V96Z" fill="#5b3f8f"/><g class="g-flag"><path d="M50 46V20" stroke="#fff6e0" stroke-width="3"/><path d="M50 20L70 27L50 34Z" fill="#ff7d6e"/></g>'],
 ['風車','<path d="M36 98L42 40H58L64 98Z" fill="#fff6e0"/><path d="M38 42L50 26L62 42Z" fill="#e8432e"/><path d="M44 98V84H56V98Z" fill="#8a5636"/><g class="g-spin" style="transform-origin:50px 42px">'+range(4).map(i=>`<path d="M50 42L46 8H62Z" fill="#46d3d6" transform="rotate(${i*90} 50 42)"/>`).join('')+'</g><circle cx="50" cy="42" r="5" fill="#ffc845"/>'],
 ['恐龍溜滑梯','<path d="M20 96V44Q20 16 44 16Q62 16 62 32Q62 42 48 42H42V50Q58 78 96 84V96H60Q40 92 34 78V96Z" fill="#58b947"/><path d="M20 40l-9 7 9 6-9 7 9 6-9 7 9 6z" fill="#f5a623"/><circle cx="46" cy="27" r="4.500" fill="#2a2148"/><path d="M42 52Q56 80 94 86" stroke="#ffc845" stroke-width="6" fill="none"/><g class="g-slide">'+put(BEAST.chick[4],36,38,.22)+'</g>'],
 ['彩虹塔','<g class="g-glow"><path d="M6 62A44 44 0 0 1 94 62" stroke="#ff7d6e" stroke-width="8" fill="none"/><path d="M14 62A36 36 0 0 1 86 62" stroke="#ffc845" stroke-width="8" fill="none"/><path d="M22 62A28 28 0 0 1 78 62" stroke="#46d3d6" stroke-width="8" fill="none"/></g><path d="M38 98L43 46H57L62 98Z" fill="#fff6e0"/><path d="M41 66H59L60 78H40Z" fill="#e8432e"/><path d="M40 46L50 30L60 46Z" fill="#7a5bd0"/>']];
