/* 小鎮首頁、裝扮店、包裹、搬家密碼 */
const IC=(k,x,y,s)=>put(BEAST[k][4],x,y,s),raw=s=>s.replace(/^<svg[^>]*>|<\/svg>$/g,'');
const cn=(v,x,y,s=.6)=>put(raw(coin(v)),x,y,s);
const GP={pay:()=>svg('0 0 140 100',IC('cat',0,14,.86)+cn(10,74,10)+cn(5,102,34)+cn(1,78,54)),
 change:()=>svg('0 0 140 100','<path d="M10 28H92V88H10Z" fill="#fff6e0"/><path d="M4 28L14 8H88L98 28Z" fill="#e8432e"/><rect x="20" y="38" width="62" height="20" rx="5" fill="#2a2148"/><path d="M34 48H68" stroke="#7fdc8a" stroke-width="5" stroke-dasharray="7 5"/><path d="M6 88H96" stroke="#2a2148" stroke-width="6"/>'+cn(50,92,16,.7)+cn(1,100,60,.55)),
 rain:()=>svg('0 0 140 100',cn(10,18,0,.55)+cn(5,62,12,.5)+cn(50,96,2,.55)+'<path d="M24 54H116L104 98H36Z" fill="#d99a55"/><path d="M24 54H116L113 65H27Z" fill="#b87738"/>'),
 wake:()=>svg('0 0 140 100','<circle cx="42" cy="18" r="13" fill="#ffc845"/><circle cx="98" cy="18" r="13" fill="#ffc845"/>'+put(raw(clock(420)),26,8,.44)+'<path d="M12 30l-8-6M10 50H0M128 30l8-6M130 50h10" stroke="#fff" stroke-width="4" stroke-linecap="round"/>'),
 rail:()=>svg('0 0 200 100',put(PIC.train,96,4,.95)+put(raw(clock(180)),8,8,.4)),
 wolf:()=>svg('0 0 200 100',IC('wolf',104,4,.94)+IC('rabbit',14,34,.62)+'<path d="M84 60h14M80 72h16" stroke="#fff" stroke-width="4" stroke-linecap="round"/>')};
const BK=svg('0 0 40 40','<path d="M24 8L12 20L24 32" fill="none" stroke="#2a2148" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>'),ln='fill="none" stroke="#2a2148" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"';
$('bBack').innerHTML=$('mBack').innerHTML=BK;
$('bHint').innerHTML=svg('0 0 40 40',`<path d="M14 27Q14 23 11 20A12 12 0 1 1 29 20Q26 23 26 27Z" fill="#ffc845" stroke="#2a2148" stroke-width="3" stroke-linejoin="round"/><path d="M15 33H25" ${ln}/>`);
$('bSay').innerHTML=svg('0 0 40 40',`<path d="M6 15H13L22 8V32L13 25H6Z" fill="#2a2148"/><path d="M27 14Q31 20 27 26M32 10Q39 20 32 30" ${ln}/>`);
$('bBack').onclick=()=>{tap();location.hash='home'};$('bHint').onclick=()=>{if(!busy){tap();G[cur].hint?.()}};$('bSay').onclick=()=>{if(!busy)say(last)};
const BOX='<path d="M12 36L50 22L88 36V80L50 96L12 80Z" fill="#d99a55"/><path d="M12 36L50 50L88 36M50 50V96" stroke="#a86a2c" stroke-width="4" fill="none"/><path d="M31 29L69 43V56L60 52V40L22 33Z" fill="#e8432e"/>';
let homeY=0;
function now(){if($('home').hidden)return;const d=new Date(),t=(d.getHours()%12)*60+d.getMinutes(),h=d.getHours(),[a,m]=hm(t);if(!$('ckN'))return;$('ckN').innerHTML=clock(t);$('now').textContent=`現在是${h<5?'半夜':h<11?'早上':h<13?'中午':h<18?'下午':'晚上'} ${a} 點${m?` ${m} 分`:'整'}`;$('sky').className='sky '+(h<5||h>18?'nt':h>16?'dk':'')}
setInterval(now,5000);
function home(){mail();const F=found(),D=Object.keys(S.wear).filter(k=>S.wear[k][0]||S.wear[k][1]).reverse(),P=[...new Set([...D,...F.slice(-4).reverse()])].slice(0,4);
  $('wal').innerHTML=coin(10);$('mny').textContent=S.money+' 元';
  $('plz').innerHTML=`<div class="tow">${svg('0 0 142 200','<path d="M22 60H120V200H22Z" fill="#fff0cf"/><path d="M8 62L71 4L134 62Z" fill="#e8432e" stroke="#e8432e" stroke-width="6" stroke-linejoin="round"/><path d="M52 200V168Q52 152 71 152T90 168V200Z" fill="#8a5636"/>')}<div class="ck4" id="ckN"></div></div>${P.map((k,i)=>`<div class="pt" style="${['left:2%','right:2%','left:20%;bottom:16px','right:20%;bottom:16px'][i]};animation-delay:-${i*.5}s">${draw(k)}</div>`).join('')}<b id="now"></b>`;now();
  $('boxes').innerHTML=S.box?`<button class="big box" id="opB">${svg('0 0 100 100',BOX)}有 ${S.box} 個包裹！</button>`:'<p>去森林、英文小島或注音小鎮，每拿 2 顆星星，就會寄來一個包裹。</p>';
  if($('opB'))$('opB').onclick=openBox;const c=ITEM.filter((x,i)=>!S.own.includes(i)&&x[2]<=S.money).length;
  $('goS').innerHTML=svg('-6 -4 112 112',thing(0))+(c?`裝扮店，可以買 ${c} 樣`:'裝扮店，幫動物打扮');
  const tl=k=>`<a class="tile" href="#${k}" style="--c:${G[k].bg}"><span class="pc">${GP[k]()}</span><b>${G[k].name}</b><i>${G[k].en}</i><small>第 ${(S.lv[k]||0)+1} 關</small></a>`;$('g1').innerHTML=['pay','change','rain'].map(tl).join('');$('g2').innerHTML=['wake','rail','wolf'].map(tl).join('');report()}
$('goS').onclick=()=>{tap();location.hash='shop'};for(const i of['g1','g2'])$(i).onclick=e=>{const a=e.target.closest('a');if(a){e.preventDefault();tap();location.hash=a.hash}};
/* 每按一下打開一個 */
function openBox(){if(!S.box)return;S.box--;S.money+=10;save();const X=$('over');yay();X.innerHTML=confetti(18)+`<div class="card">${svg('0 0 100 100',BOX)}<h2 id="oT">收到 10 元！</h2><div class="pour"><i>${coin(10)}</i></div><p>錢包有 <b class="wd">${S.money} 元</b></p><div class="col">${S.box?`<button class="big" id="oN">再開一個，還有 ${S.box} 個</button>`:'<button class="big" id="oS">去裝扮店</button>'}<button class="big soft" id="oX">先收起來</button></div></div>`;X.hidden=false;say([SAY.earn]);
  const cl=()=>{X.hidden=true;home()};$('oX').onclick=()=>{tap();cl()};if($('oN'))$('oN').onclick=openBox;if($('oS'))$('oS').onclick=()=>{cl();location.hash='shop'};X.querySelector('.big').focus({preventScroll:true})}

/* 裝扮店：選動物、選東西，沒買過的要自己付錢 */
let who=null;
const shop={name:'裝扮店',bg:'#7a4fa8',start(){const F=found();if(!F.includes(who))who=Object.keys(S.wear).at(-1)||F.at(-1);if(!F.includes(who))who=F[0];busy=false;tray.innerHTML='';$('steps').innerHTML='';
  $('ask').innerHTML=`錢包有 <b class="wd">${S.money} 元</b>`;last=[NAME[who]];
  stage.innerHTML=`<div class="wr"><div class="who2" id="w2"></div><div class="pk" id="pk">${F.map(k=>`<button data-k="${k}" aria-label="${NAME[k]}">${draw(k)}</button>`).join('')}</div><div class="sh" id="sh"></div></div>`;
  const slot=i=>i<12?0:1,no=i=>i<12?i+1:i-11,paint=()=>{const w=S.wear[who]||[0,0];$('w2').innerHTML=draw(who);$('pk').querySelectorAll('button').forEach(b=>{b.classList.toggle('on',b.dataset.k===who);if(b.dataset.k===who)b.innerHTML=draw(who)});
    $('sh').innerHTML=ITEM.map((x,i)=>[x,i]).sort((a,b)=>a[0][2]-b[0][2]).map(([x,i])=>{const o=S.own.includes(i);return`<button data-i="${i}" class="${o?'own':x[2]>S.money?'far':''} ${w[slot(i)]===no(i)?'on':''}">${wares(i)}<span>${x[1]}</span>${o?'':`<em>${x[2]} 元</em>`}</button>`}).join('')};paint();
  requestAnimationFrame(()=>{const b=$('pk')?.querySelector('.on');if(b)$('pk').scrollLeft=b.offsetLeft-stage.clientWidth/2+30});
  $('pk').onclick=e=>{const b=e.target.closest('button');if(!b)return;who=b.dataset.k;tap();last=[NAME[who]];say(last);paint();again($('w2').firstChild,'pop')};
  this.hint=()=>{const b=[...$('sh').children].find(b=>!b.matches('.own,.far'));if(b){b.scrollIntoView({block:'nearest'});again(b,'glow')}};
  $('sh').onclick=e=>{const b=e.target.closest('button');if(!b)return;const i=+b.dataset.i,x=ITEM[i];last=[x[1],pay(x[2])];
    if(!S.own.includes(i)){if(S.money<x[2]){again(b,'shake');oops();$('ask').innerHTML=`${x[1]}要 ${x[2]} 元，還差 <b class="wd">${x[2]-S.money} 元</b>`;return say([x[1],SAY.poor])}return buy(i)}
    const w=S.wear[who]||[0,0],s=slot(i);w[s]=w[s]===no(i)?0:no(i);delete S.wear[who];if(w[0]||w[1])S.wear[who]=w;save();good();const y=$('sh').scrollTop;paint();$('sh').scrollTop=y;again($('w2').firstChild,'pop');say([x[1]])}}};
function buy(i){const x=ITEM[i],top=S.money;tap();$('ask').innerHTML=`${x[1]} <b class="wd">${x[2]} 元</b>，自己付錢`;
  stage.innerHTML=`<div class="shop"><div class="awn"></div><div class="gst"><div class="ga">${draw(who)}</div><div class="bub2"><span class="gd">${wares(i)}<b>${x[2]} 元</b></span></div></div><div class="tbl"><div class="desk" id="dk"></div><b id="sm">0 元</b></div></div>`;
  const c=collect(x[2],x[2]<10?[1,5]:x[2]<50?[1,5,10]:[1,5,10,50],async()=>{S.money=top-x[2];S.own.push(i);const w=S.wear[who]||[0,0];w[i<12?0:1]=i<12?i+1:i-11;delete S.wear[who];S.wear[who]=w;save();stage.querySelector('.ga').innerHTML=draw(who);again(stage.querySelector('.ga'),'hop');yay();await party([SAY.got],4000);begin()});
  $('act').innerHTML='<button class="big soft" id="nb">先不買</button>';$('nb').onclick=()=>{if(!busy){tap();begin()}};shop.hint=()=>c.hint();last=[x[1],pay(x[2])];tell([S.seen.buy!==1&&(S.seen.buy=1)&&SAY.buy,x[1],pay(x[2])])}
G.shop=shop;

function report(){const line=t=>{const p=document.createElement('p');p.textContent=t;return p},L=Object.entries(S.w).map(([k,[a,b]])=>line(`${k}：答對 ${a} 次，試錯 ${b} 次`));$('report').replaceChildren(...(L.length?L:[line('玩過之後，這裡會列出湊錢、找錢和看時間的情形。')]));
  $('oSound').textContent='音效：'+(S.sound?'開':'關');$('oSound').setAttribute('aria-pressed',S.sound);$('oReset').textContent='從頭開始'}
$('oSound').onclick=()=>{S.sound=!S.sound;save();report();tap()};
$('oReset').onclick=()=>{const b=$('oReset');if(b.textContent==='從頭開始'){b.textContent='再按一次，錢和裝扮會全部清空';return}const n=elsewhere();S={...blank(),sound:S.sound,base:n};save();home()};

/* 搬家密碼：y、星星 3、錢 3、包裹 1、六款關卡各 1、買過的 4、每隻打扮過的動物 3、檢查 2 */
const GO=['pay','change','rain','wake','rail','wolf'],IDS=Object.keys(NAME),n36=(n,w,m=36**w-1)=>Math.min(m,n||0).toString(36).padStart(w,'0');
const sum=t=>{let n=17;for(const c of t)n=(n*31+c.charCodeAt(0))%1296;return n.toString(36).padStart(2,'0')};
const makeCode=()=>{const t=n36(S.stars,3)+n36(S.money,3)+n36(S.box,1)+GO.map(k=>n36(S.lv[k],1)).join('')+n36(S.own.reduce((a,i)=>a|1<<i,0),4)+Object.entries(S.wear).map(([k,w])=>n36(IDS.indexOf(k)*117+w[0]*9+w[1],3)).join('');return('y'+t+sum(t)).toUpperCase().replace(/.{4}(?=.)/g,'$&-')};
function readCode(x){x=x.normalize('NFKC').toLowerCase().replace(/[^0-9a-z]/g,'');const t=x.slice(1,-2);if(x[0]!=='y'||t.length<17||(t.length-17)%3||sum(t)!==x.slice(-2))return null;const n=(a,b)=>parseInt(t.slice(a,b),36)||0,o=n(13,17),wear={};
  for(let i=17;i<t.length;i+=3){const v=n(i,i+3),k=IDS[v/117|0];if(k)wear[k]=[v%117/9|0,v%9]}return{stars:n(0,3),money:n(3,6),box:n(6,7),lv:Object.fromEntries(GO.map((k,i)=>[k,n(7+i,8+i)])),own:range(20).filter(i=>o>>i&1),wear}}
$('mvOut').onclick=()=>{tap();$('mvIn').hidden=true;$('mvBox').hidden=false;$('mvCode').value=makeCode();$('mvMsg').textContent='把這串密碼存起來，或傳到另一台，在那邊按「輸入搬家密碼」。之後又玩了新的，要再拿一次。'};
$('mvCopy').onclick=async()=>{const e=$('mvCode');e.focus();e.select();let k=false;try{await navigator.clipboard.writeText(e.value);k=true}catch(_){try{k=document.execCommand('copy')}catch(_){}}$('mvMsg').textContent=k?'複製好了。':'請長按密碼，自己選「拷貝」。'};
$('mvGo').onclick=()=>{tap();$('mvBox').hidden=true;$('mvIn').hidden=false;$('mvMsg').textContent='';$('mvText').focus()};
$('mvIn').onsubmit=e=>{e.preventDefault();const c=readCode($('mvText').value);if(!c){$('mvMsg').textContent='密碼好像少了幾個字、有打錯，或是別的遊戲的密碼，再看一次。';return}
  S.stars=Math.max(S.stars,c.stars);S.money=Math.max(S.money,c.money);S.box=Math.max(S.box,c.box);for(const k of GO)S.lv[k]=Math.max(S.lv[k]||0,c.lv[k]);S.own=[...new Set([...S.own,...c.own])];S.wear={...S.wear,...c.wear};save();home();$('mvText').value='';$('mvIn').hidden=true;$('mvMsg').textContent=`搬好了！錢包有 ${S.money} 元，買過 ${S.own.length} 樣裝扮。`};

function route(){const h=location.hash.slice(1),p=!!G[h];if(!$('home').hidden&&p)homeY=scrollY;tok++;hush();$('over').hidden=true;$('fx').innerHTML='';cur=null;$('home').hidden=p;$('play').hidden=!p;$('play').dataset.g=h;
  if(p){cur=h;$('play').style.setProperty('--c',G[h].bg);pack().catch(()=>{});begin()}else{stage.innerHTML='';home();scrollTo(0,homeY)}}
document.addEventListener('visibilitychange',()=>{if(document.hidden)hush();else now()});
addEventListener('hashchange',route);addEventListener('pageshow',e=>{if(e.persisted)location.reload()});route();
keepOffline($('off'),['voice-l.mp3']);
