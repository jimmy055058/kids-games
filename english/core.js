/* 存檔、聲音、過關流程 */
const $=i=>document.getElementById(i),R=n=>Math.floor(Math.random()*n),pick=a=>a[R(a.length)];
const mix=a=>{a=[...a];for(let i=a.length;i>1;){const j=R(i--);[a[i],a[j]]=[a[j],a[i]]}return a};
/* me：這台裝置賺到的；ot：其他裝置加起來的。w[單字]=[答對次數,答錯次數,會說了嗎] */
const KEY='english-island',blank=()=>({stars:0,w:{}});
let S={me:blank(),ot:blank(),lv:{},voice:'a',sound:true,ep:0};
try{S={...S,...JSON.parse(localStorage.getItem(KEY)||'{}')}}catch(e){}
const keep=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}};
let saved=()=>{};const save=()=>{keep();saved()};
const stars=()=>S.me.stars+S.ot.stars;
const wc=(w,i=0)=>{const a=S.me.w[w]?.[i]||0,b=S.ot.w[w]?.[i]||0;return i===2?Math.max(a,b):a+b};
const NEED=3,got=w=>wc(w)>=NEED;
const add=(w,i)=>{const x=S.me.w[w]||=[0,0,0];x[i]=i===2?1:x[i]+1};
let fresh=[];
const know=(...a)=>a.forEach(w=>{const was=got(w);add(w,0);if(!was&&got(w))fresh.push(w)});
const dunno=(...a)=>a.forEach(w=>add(w,1));
/* 出題：常錯的、還沒變成貼紙的比較容易抽到 */
const choose=(pool,n)=>pool.map(w=>{const c=wc(w),m=wc(w,1);return[w,Math.random()**(1/(1+(c<NEED?1:0)+Math.min(3,3*m/(c+1))))]}).sort((a,b)=>b[1]-a[1]).slice(0,n).map(x=>x[0]);

let ac;
function tone(notes,type='triangle',gap=.1){if(!S.sound)return;
  try{ac=ac||new(window.AudioContext||window.webkitAudioContext)();if(ac.state==='suspended')ac.resume();
    notes.forEach((f,i)=>{const o=ac.createOscillator(),g=ac.createGain(),t=ac.currentTime+i*gap;o.type=type;o.frequency.value=f;g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(.1,t+.02);g.gain.exponentialRampToValueAtTime(.0001,t+.24);o.connect(g).connect(ac.destination);o.start(t);o.stop(t+.26)})}catch(e){}}
const tap=()=>tone([520]),good=()=>tone([660,880]),oops=()=>tone([330,290],'sine'),yay=()=>tone([523,659,784,1047,1319]);

/* 預錄語音：lines.js 的 LINES 第 i 句，是 voice-<代號>.mp3 的 CUT[代號][i] 到 [i+1] */
const VO=[['a','Maple 姐姐（美式）'],['b','Sol 姐姐（美式）'],['c','Vale 姐姐（英式）']];
/* 三包語音：基本、第二批遊戲、動物園 */
const LPK={'':[LINES,CUT],2:[LINES2,CUT2],3:[LINES3,CUT3]};
const au=new Audio(),packs={};let turn=0,open=false;
const pack=(v,k='')=>packs[v+k]??=fetch(`voice-${v}${k}-tw.mp3`).then(r=>{if(!r.ok)throw r.status;return r.arrayBuffer()}).then(b=>LPK[k][0].map((_,i)=>URL.createObjectURL(new Blob([b.slice(LPK[k][1][v][i],LPK[k][1][v][i+1])],{type:'audio/mpeg'})))).catch(e=>{delete packs[v+k];throw e});
function hush(){turn++;au.onended=au.onerror=null;au.pause();try{speechSynthesis.cancel()}catch(e){}}
const robot=t=>new Promise(r=>{try{const u=new SpeechSynthesisUtterance(t);u.lang=/[\u4e00-\u9fff]/.test(t)?'zh-TW':'en-US';u.rate=.8;u.onend=u.onerror=r;speechSynthesis.speak(u);setTimeout(r,4000)}catch(e){r()}});
/* 一句接一句唸完才 resolve；被下一次 say 打斷也會 resolve */
async function say(list){
  hush();const me=turn;
  for(const t of list.filter(Boolean)){if(me!==turn)return;const k0=['','2','3'].find(k=>LPK[k][0].includes(t));let u;
    if(k0!==undefined)try{u=(await pack(S.voice,k0))[LPK[k0][0].indexOf(t)]}catch(e){}
    if(me!==turn)return;
    if(!u){await robot(t);continue}
    await new Promise(r=>{const end=()=>{clearTimeout(k);r()},k=setTimeout(end,7000);au.onended=au.onerror=end;au.onpause=()=>{if(me!==turn)end()};au.src=u;au.play().catch(end)})}
}
/* iPhone 要先在手指點擊時播過一次，之後才能自動播放 */
document.addEventListener('click',()=>{if(open)return;open=true;au.src='data:audio/wav;base64,UklGRiYAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQIAAACAgA==';au.play().catch(()=>{open=false})},true);

/* 題目：英文句子、中文、要不要先說中文規則、句首招呼、顯示用的 html（字母怪獸） */
let last=[];
function bubble(t,html){$('askE')[html?'innerHTML':'textContent']=html||t;$('askZ').hidden=true}
function ask(en,zh,rule,hi,html){bubble(en.join(' '),html);$('askZ').textContent=rule&&!busy&&rule!==true?`${rule}（${zh}）`:zh;$('askZ').hidden=!rule;last=en;return say([rule!==true&&rule,hi,...en])}

let cur=null,tok=0,miss=0,busy=false,homeY=0,began=Date.now(),rested=false;
const stage=$('stage'),tray=$('tray'),lv=()=>S.lv[cur]||0;
const wait=ms=>new Promise(r=>{const t=tok;setTimeout(()=>{if(t===tok)r()},ms)});
const again=(el,c)=>{if(!el)return;el.classList.remove(c);void el.getBoundingClientRect();el.classList.add(c)};
const stk=w=>`<button class="stk ${got(w)?'':'off'} ${W[w].g==='magic'?'m':''}" data-w="${w}" aria-label="${got(w)?w:'還沒收集到'}">${pic(w)}${wc(w,2)?svg('0 0 40 40',star,'class="st"'):''}<span class="en">${got(w)?w:'?'}</span></button>`;
const confetti=()=>range(22).map(i=>`<i class="bit" style="left:${R(100)}%;background:${['#ffc845','#ff7d6e','#46d3d6','#fff6e0'][i%4]};animation-delay:-${Math.random()*2.6}s"></i>`).join('');
async function win(){
  busy=true;yay();const kl=Park.keysLeft();S.me.stars++;if(miss<=G[cur].q-1)S.lv[cur]=lv()+1;const nw=[...new Set(fresh)];fresh=[];save();await wait(900);
  const h=pick([SAY.g1,SAY.g2,SAY.g3,SAY.g4]);let foot=`你有 ${stars()} 顆星`;if(!rested&&Date.now()-began>12e5){rested=true;foot='玩了 20 分鐘囉，站起來看看遠遠的地方吧'}
  $('over').innerHTML=confetti()+`<div class="card">${nw.length?'':pic(pick(['monkey','frog','lion','rabbit','fox']))}<h2 class="en" id="oT">${h}</h2>${nw.length?`<p>收集到新貼紙！點一下聽聽看</p><div class="new">${nw.map(stk).join('')}</div>`:''}<p>${foot}</p>${Park.gift()}<div class="col"><button class="big" id="wN">再玩一次</button><button class="big soft" id="wH">回小島</button></div></div>`;
  $('over').hidden=false;$('over').querySelectorAll('.stk').forEach(b=>b.onclick=()=>{again(b,'pop');say([T.w(b.dataset.w)])});
  $('wN').onclick=()=>{tap();begin()};$('wH').onclick=()=>{tap();location.hash='home'};$('wN').focus({preventScroll:true});
  say([h,nw.length&&SAY.stick,...nw.map(T.w),Park.keysLeft()>kl&&Park.key]);
}
function begin(){tok++;busy=false;miss=0;$('over').hidden=true;tray.innerHTML='';stage.onclick=stage.onkeydown=null;$('ttl').innerHTML=`${G[cur].name}<small>第 ${lv()+1} 關</small>`;G[cur].start()}
