/* 生活小鎮：存檔、聲音、錢幣、時鐘。圖沿用英文小島的 art.js 和 friends.js */
const $=i=>document.getElementById(i),R=n=>Math.floor(Math.random()*n),pick=a=>a[R(a.length)],int=(a,b)=>a+R(b-a+1);
const mix=a=>{a=[...a];for(let i=a.length;i>1;){const j=R(i--);[a[i],a[j]]=[a[j],a[i]]}return a};
const KEY='life-town',ROOF=['#e8432e','#3f8fd6','#7a5bd0','#e0803a','#2fa98c'];
/* money 錢、lv 關卡、own 買過的裝扮、wear{動物:[帽子,手拿]}、base 上次數到的別處星星、box 還沒打開的包裹、w{題型:[對,錯]} */
const blank=()=>({stars:0,money:0,lv:{},own:[],wear:{},base:null,box:0,w:{},seen:{}});
let S={...blank(),sound:true};
try{S={...S,...JSON.parse(localStorage.getItem(KEY)||'{}')}}catch(e){}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}};
const note=(k,ok)=>(S.w[k]||=[0,0])[ok?0:1]++;
/* 別的遊戲的進度：只讀，不改 */
const peek=k=>{try{return JSON.parse(localStorage.getItem(k)||'{}')||{}}catch(e){return{}}},num=x=>Math.max(0,+x||0);
const forest=()=>num(peek('brain-forest').stars),elsewhere=()=>forest()+num(peek('english-island').me?.stars)+num(peek('bopomo-town').stars);
/* 別處每 2 顆新星星，就有 1 個包裹；第一次來先送 3 個 */
function mail(){const t=elsewhere();if(S.base===null){S.base=t;S.box=3}else if(t<S.base)S.base=t;else{const n=(t-S.base)>>1;S.box+=n;S.base+=n*2}save()}
const BEAST=Object.fromEntries(PARK.flatMap(g=>g.L.map(a=>[a[0],a])));
const found=()=>{const f=forest(),L=Object.values(BEAST).filter(a=>a[3]<=f).sort((a,b)=>a[3]-b[3]).map(a=>a[0]);return L.length?L:['fox']};
const art=k=>BEAST[k][4]+WEAR.dress(k,S.wear[k]||null),draw=(k,x='')=>svg('-6 -4 112 112',BEAST[k]?art(k):PICS[k],x);
const PICS={...PIC,boat:put(boat,50,52,1.1)};
const thing=i=>i<12?`<g transform="translate(50 74) scale(1.9)">${WEAR.HAT[ITEM[i][0]]}</g>`:`<g transform="translate(-76 -44) scale(1.4)">${WEAR.HAND[ITEM[i][0]]}</g>`,wares=i=>svg('-6 -4 112 112',thing(i));

/* 錢幣：1 元銅色、5 和 10 元銀色、50 元金色，越大越有分量 */
const CO={1:['#c9875a','#a4643a',40],5:['#d3d9e2','#9aa3b3',46],10:['#d3d9e2','#9aa3b3',54],50:['#ffcf4d','#d69a1c',62]};
const coin=v=>v===100?svg('0 0 120 62',`<rect x="2" y="2" width="116" height="58" rx="8" fill="#e8737a"/><rect x="8" y="8" width="104" height="46" rx="5" fill="none" stroke="#fff" stroke-width="2.500"/><text x="60" y="42" text-anchor="middle" font-size="32" fill="#2a2148">100</text>`,'class="coin" style="width:104px"')
 :svg('0 0 60 60',`<circle cx="30" cy="30" r="28" fill="${CO[v][1]}"/><circle cx="30" cy="30" r="23" fill="${CO[v][0]}"/><path d="M13 24A19 19 0 0 1 27 11" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round" opacity=".7"/><text x="30" y="${v>9?39:40}" text-anchor="middle" font-size="${v>9?25:28}" fill="#2a2148">${v}</text>`,`class="coin" style="width:${CO[v][2]}px"`);
const split=n=>{const o=[];for(const v of[50,10,5,1])while(n>=v){o.push(v);n-=v}return o};

/* 時鐘：t 是 0～719 分。短針紅、長針藍 */
const clock=(t,x='')=>svg('0 0 200 200',`<circle cx="100" cy="100" r="96" fill="#2a2148"/><circle cx="100" cy="100" r="87" fill="#fff6e0"/>${range(60).map(i=>`<path d="M100 ${i%5?19:17}V${i%5?22:26}" stroke="#2a2148" stroke-width="${i%5?1.500:4}" transform="rotate(${i*6} 100 100)" opacity="${i%5?.5:1}"/>`).join('')}${range(12).map(i=>{const a=(i+1)*Math.PI/6;return`<text x="${(100+Math.sin(a)*62).toFixed(1)}" y="${(108-Math.cos(a)*62).toFixed(1)}" text-anchor="middle" font-size="23" fill="#2a2148">${i+1}</text>`}).join('')}<g class="hh" transform="rotate(${t/2} 100 100)"><path d="M100 108V58" stroke="#e8432e" stroke-width="12" stroke-linecap="round"/><path d="M87 63L100 46L113 63Z" fill="#e8432e"/></g><g class="mh" transform="rotate(${t%60*6} 100 100)"><path d="M100 112V32" stroke="#3f8fd6" stroke-width="7" stroke-linecap="round"/><path d="M91 37L100 22L109 37Z" fill="#3f8fd6"/></g><circle cx="100" cy="100" r="9" fill="#2a2148"/>`,x);
const hm=t=>[Math.floor(t/60)||12,t%60],told=t=>TIME[hm(t).join(':')],digi=t=>{const[h,m]=hm(t);return`${h}:${String(m).padStart(2,'0')}`};

let ac;
const ctx=()=>{ac=ac||new(window.AudioContext||window.webkitAudioContext)();if(ac.state==='suspended')ac.resume();return ac};
function tone(notes,type='triangle',gap=.1,v=.1){if(!S.sound)return;
  try{ctx();notes.forEach((f,i)=>{if(!f)return;const o=ac.createOscillator(),g=ac.createGain(),t=ac.currentTime+i*gap;o.type=type;o.frequency.value=f;g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(v,t+.02);g.gain.exponentialRampToValueAtTime(.0001,t+.24);o.connect(g).connect(ac.destination);o.start(t);o.stop(t+.26)})}catch(e){}}
/* 咻、轟：滑音 */
function slide(a,b,d=.4,type='sine',v=.12){if(!S.sound)return;try{ctx();const o=ac.createOscillator(),g=ac.createGain(),t=ac.currentTime;o.type=type;o.frequency.setValueAtTime(a,t);o.frequency.exponentialRampToValueAtTime(b,t+d);g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(g).connect(ac.destination);o.start(t);o.stop(t+d)}catch(e){}}
const tap=()=>tone([520]),good=()=>tone([660,880]),oops=()=>tone([330,290],'sine'),yay=()=>tone([523,659,784,1047,1319]),knock=()=>tone([150,0,150],'square',.09,.07);

/* 預錄語音：data.js 後面的 LINES 第 i 句，是 voice-l.mp3 的 CUT[i] 到 CUT[i+1] */
const au=new Audio();let pk=null,turn=0,unlocked=false,talking=false;
const pack=()=>pk??=fetch('voice-l.mp3').then(r=>{if(!r.ok)throw r.status;return r.arrayBuffer()}).then(b=>LINES.map((_,i)=>URL.createObjectURL(new Blob([b.slice(CUT[i],CUT[i+1])],{type:'audio/mpeg'})))).catch(e=>{pk=null;throw e});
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
document.addEventListener('click',()=>{if(unlocked)return;unlocked=true;au.src='data:audio/wav;base64,UklGRiYAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQIAAACAgA==';au.play().catch(()=>{unlocked=false})},true);
const again=(el,c)=>{if(!el)return;el.classList.remove(c);void el.getBoundingClientRect();el.classList.add(c)};
const confetti=(n=22)=>range(n).map(i=>`<i class="bit" style="left:${R(100)}%;background:${['#ffc845','#ff7d6e','#46d3d6','#fff6e0'][i%4]};animation-delay:-${Math.random()*2.6}s"></i>`).join('');
