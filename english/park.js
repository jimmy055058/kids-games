/* 我的動物園：英文小島每 5 顆星可以開一扇門，住進來的是森林已經找到的動物。
   S.zoo 開過的區（照順序）、S.met 已經搬進來的動物。只讀森林的存檔，不會改它。星星只看累積，不會花掉。 */
const Park=(()=>{
const GATE=5,EN=['Forest','Farm','Savanna','Rainforest','Ice World','Ocean','Pond','Mountain and Desert','Bug Garden','Taiwan and Sky'];
const ID=Object.fromEntries(PARK.flatMap((g,z)=>g.L.map(a=>[a[0],a])));
const zoo=()=>Array.isArray(S.zoo)?S.zoo:S.zoo=[],met=()=>Array.isArray(S.met)?S.met:S.met=[];
const forest=()=>{try{return Math.max(0,+JSON.parse(localStorage.getItem('brain-forest')||'{}').stars||0)}catch(e){return 0}};
/* 注音小鎮做好的名牌（只讀） */
const tags=()=>{try{return JSON.parse(localStorage.getItem('bopomo-town')||'{}').tags||{}}catch(e){return{}}};
const lives=(a,f=forest())=>a[3]<=f||met().includes(a[0]);
const home4=(z,f=forest())=>PARK[z].L.filter(a=>lives(a,f));
const keysLeft=()=>Math.max(0,Math.min(PARK.length,Math.floor(stars()/GATE))-zoo().length);
const more=()=>GATE-stars()%GATE,full=()=>zoo().length>=PARK.length;
const beast=(a,x='')=>svg('-6 -4 112 112',a[4]+WEAR.dress(a[0]),x);
const isa=a=>`It's ${/^[aeio]/.test(a[1])?'an':'a'} ${a[1]}!`,where=a=>`Where is the ${a[1]}?`;
const ZH={key:'可以開一扇新的大門了，快去動物園！',pick:'選一扇門，打開看看！',come:'哇，有新朋友搬進來了！',far:'牠還在森林裡，去把牠找出來吧！',quiz:'聽聽看，是哪一隻動物？點點看！',need:'再多拿幾顆星星，就能打開下一扇大門！',open:z=>`開門囉！這裡是${PARK[z].n}！`};
const back=(to,t)=>`<button class="ic" data-go="${to}" aria-label="${t}">${$('bBack').innerHTML}</button>`;
const pips=()=>`<span class="pkp">${range(GATE).map(i=>svg('0 0 40 40',i<stars()%GATE?star:star.replaceAll('#ffc845','#2a214833'))).join('')}</span>`;
/* 大門：左右兩片門板，開門時往兩邊收 */
const door=(c,i=0)=>`<svg viewBox="0 0 120 140" aria-hidden="true"><path d="M8 140V58Q8 8 60 8T112 58V140Z" fill="#fff0cf"/><path d="M20 140V62Q20 20 60 20V140Z" fill="${c}" class="pkL"/><path d="M100 140V62Q100 20 60 20V140Z" fill="${c}" class="pkR"/><path d="M8 140V58Q8 8 60 8T112 58V140H100V62Q100 20 60 20T20 62V140Z" fill="#8a5636"/><g class="pkK"><path d="M60 24V140" stroke="#2a2148" stroke-opacity=".25" stroke-width="3"/><circle cx="50" cy="92" r="4.500" fill="#ffc845"/><circle cx="70" cy="92" r="4.500" fill="#ffc845"/><g transform="translate(42 ${44}) scale(.9)">${put('<path d="M50 8L61 36L92 38L68 57L76 88L50 71L24 88L32 57L8 38L39 36Z" fill="#fff6e0"/>',0,0,.4)}</g></g></svg>`;
let quiz=null,lock=false;
const P=()=>$('park');

function map(){
  const f=forest(),k=keysLeft(),n=PARK.reduce((s,g,z)=>s+(zoo().includes(z)?home4(z,f).length:0),0);
  P().style.setProperty('--c','#8fd05c');
  P().innerHTML=`<div class="bar">${back('home','回小島')}<h2>我的動物園<small>${n} 隻動物住在這裡</small></h2><span style="width:48px"></span></div>
  <section class="pkg">${k?`<h3>選一扇門，打開看看！</h3><div class="pkd">${range(3).map(i=>`<button data-door="${i}" aria-label="第 ${i+1} 扇門">${door(['#e8432e','#3f8fd6','#7a5bd0'][i])}</button>`).join('')}</div>${k>1?`<p>你還可以開 ${k} 扇門</p>`:''}`
   :full()?'<h3>十個園區全部打開了！</h3><p>繼續在森林找動物，讓牠們都住進來。</p>':`<h3>再 ${more()} 顆星，開下一扇門</h3>${pips()}<p><button class="big" data-go="home">去拿星星</button></p>`}</section>
  <div class="pkz">${zoo().map(z=>{const L=home4(z,f),nw=L.filter(a=>!met().includes(a[0])).length;return`<a href="#zoo-${z}" style="--c:${PARK[z].c}"><span class="pkf">${(L.length?L.slice(-4):PARK[z].L.slice(0,3)).map(a=>beast(a,L.length?'':'class="pkx"')).join('')}</span><b>${PARK[z].n}</b><i class="en">${EN[z]}</i><small>${nw?`有 ${nw} 位新朋友要搬進來`:`${L.length} / ${PARK[z].L.length} 隻`}</small></a>`}).join('')}</div>
  ${full()?'':`<div class="pkr" role="img" aria-label="還有 ${PARK.length-zoo().length} 扇門沒打開">${range(PARK.length-zoo().length).map(i=>door(['#e8432e','#3f8fd6','#7a5bd0','#e0803a','#2fa98c'][i%5])).join('')}</div>`}
  ${zoo().length?'':'<p class="pkn">開門以後，你在森林找到的動物會搬進來住。</p>'}`;
  say([k?ZH.pick:!full()&&ZH.need]);
}
/* 開門：優先選森林裡已經有動物的區，才不會開到空的 */
function chooseZone(){const L=range(PARK.length).filter(z=>!zoo().includes(z)),f=forest(),ok=L.filter(z=>home4(z,f).length);return pick(ok.length?ok:L)}
async function unlock(b){
  if(lock||!keysLeft())return;lock=true;const z=chooseZone();zoo().push(z);save();
  P().querySelectorAll('[data-door]').forEach(x=>{if(x!==b)x.classList.add('pko')});b.classList.add('open');b.style.setProperty('--z',PARK[z].c);yay();
  const t=tok;await new Promise(r=>setTimeout(r,1300));lock=false;if(t===tok)location.hash='zoo-'+z;
}
let hello=null;
function area(z){
  const g=PARK[z],f=forest(),tg=tags(),L=home4(z,f),nw=L.filter(a=>!met().includes(a[0])),first=hello===z;hello=null;
  P().style.setProperty('--c',g.c);
  P().innerHTML=`<div class="bar" style="color:#fff">${back('zoo','回動物園')}<h2>${g.n}<small class="en">${EN[z]}</small></h2><button class="ic" id="pkS" aria-label="再聽一次">${$('bSay').innerHTML}</button></div>
  <div class="ask" aria-live="polite"><p class="en" id="pkE">${EN[z]}</p><p id="pkT">${L.length?'點一下，聽牠的英文名字':'動物還在森林裡，去把牠們找出來'}</p></div>
  <div class="pkb">${L.length>2?'<button class="big" id="pkQ">玩找動物</button>':''}${L.length<g.L.length?'<a class="big soft" href="../forest/">去森林找</a>':''}</div>
  <div class="pka">${[...L,...g.L.filter(a=>!L.includes(a))].map(a=>{const on=lives(a,f),i=nw.indexOf(a);return`<button data-b="${a[0]}" class="${on?'':'no'} ${i>=0?'in':''}" style="--d:${.3+i*.35}s" ${on?'':'aria-label="還沒找到的動物"'}>${beast(a)}<span class="en">${on?a[1]:'?'}</span>${on&&typeof tg[a[0]]==='string'?`<small class="pkt">${tg[a[0]].replace(/(\S+)˙/g,'˙$1')}</small>`:''}</button>`}).join('')}</div>`;
  quiz=null;let last=[];const talk=(l,again)=>{last=l;return say(l)};
  $('pkS').onclick=()=>say(quiz?[where(quiz.L[quiz.i])]:last.length?last:L.slice(0,1).map(isa));
  nw.forEach(a=>met().push(a[0]));if(nw.length)save();
  talk([first&&ZH.open(z),nw.length&&ZH.come,...nw.slice(0,3).map(isa)].filter(Boolean));
  if($('pkQ'))$('pkQ').onclick=()=>{tap();quiz={L:mix(L).slice(0,5),i:0,miss:0,z};while(quiz.L.length<5)quiz.L.push(pick(L.filter(a=>a!==quiz.L.at(-1))));P().classList.add('quiz');$('pkQ').parentNode.style.visibility='hidden';put1(true);scrollTo(0,0)};
}
function put1(rule){const a=quiz.L[quiz.i];quiz.miss=0;quiz.busy=false;$('pkE').textContent=where(a);$('pkT').textContent=`第 ${quiz.i+1} 題，共 5 題`;say([rule&&ZH.quiz,where(a)])}
async function touch(b){
  const a=ID[b.dataset.b],on=!b.classList.contains('no'),t=tok;
  if(!quiz){
    if(!on){again(b,'shake');$('pkE').textContent='?';$('pkT').textContent=`森林再 ${Math.max(1,a[3]-forest())} 顆星，就會找到牠`;return say([ZH.far])}
    tap();again(b,'pop');$('pkE').textContent=isa(a);$('pkT').textContent=a[2]+(typeof tags()[a[0]]==='string'?'　'+tags()[a[0]].replace(/(\S+)˙/g,'˙$1'):'');return say([isa(a)])}
  if(quiz.busy||!on)return;const q=quiz.L[quiz.i];
  if(a!==q){oops();again(b,'shake');if(++quiz.miss>1)again(P().querySelector(`[data-b="${q[0]}"]`),'glow');return say([isa(a),where(q)])}
  quiz.busy=true;good();again(b,'pop');$('pkE').textContent=isa(a);await Promise.race([say([SAY.yes,isa(a)]),new Promise(r=>setTimeout(r,4500))]);if(t!==tok||!quiz)return;
  if(++quiz.i<5)return put1();
  const z=quiz.z,had=keysLeft();quiz=null;P().classList.remove('quiz');S.me.stars++;save();yay();const h=pick([SAY.g1,SAY.g2,SAY.g3,SAY.g4]);
  $('over').innerHTML=confetti()+`<div class="card">${beast(q)}<h2 class="en" id="oT">${h}</h2><p>你有 ${stars()} 顆星</p>${gift()}<div class="col"><button class="big" id="wN">再玩一次</button><button class="big soft" id="wH">回動物園</button></div></div>`;
  $('over').hidden=false;const shut=f=>()=>{tap();$('over').hidden=true;f()};$('wN').onclick=shut(()=>{area(z);$('pkQ').click()});$('wH').onclick=shut(()=>{location.hash='zoo'});$('wN').focus({preventScroll:true});say([h,keysLeft()>had&&ZH.key]);
}
/* 過關卡片上的進度 */
function gift(){if(full())return'';const k=keysLeft();return`<a class="pkw" href="#zoo">${k?`${door('#e8432e')}<b>可以開新的大門了！</b>`:`<span>${pips()}<b>再 ${more()} 顆星，開動物園的門</b></span>`}</a>`}
function entry(){const k=keysLeft(),n=zoo().length,f=forest(),nw=zoo().reduce((s,z)=>s+home4(z,f).filter(a=>!met().includes(a[0])).length,0),L=zoo().flatMap(z=>home4(z,f)).slice(-1);
  return`<a class="door" id="pkDoor" href="#zoo" style="--c:#8fd05c;--t:var(--ink)"><span>${svg('0 0 200 150',`<path d="M10 150V62Q100 20 190 62V150H172V74Q100 40 28 74V150Z" fill="#8a5636"/><rect x="56" y="14" width="88" height="38" rx="12" fill="#e8432e"/><text x="100" y="42" text-anchor="middle" class="en" font-weight="700" font-size="28" fill="#fff">ZOO</text>`+(L[0]?put(L[0][4],52,60,.92):put(A.lion,52,58,.92)))}<span><b>我的動物園</b><i class="en">My Zoo</i><small>${k?'有新的大門可以開！':nw?`${nw} 位新朋友要搬進來`:n?`開了 ${n} / 10 區`:`再 ${more()} 顆星開門`}</small></span></span></a>`}
function open(h){
  lock=false;quiz=null;P().classList.remove('quiz');const z=/^zoo-\d+$/.test(h)?+h.slice(4):-1;
  if(zoo().includes(z))area(z);else map();scrollTo(0,0);
}
P().onclick=e=>{const b=e.target.closest('[data-go],[data-door],[data-b]');if(!b)return;if(b.dataset.go){tap();location.hash=b.dataset.go}else if(b.dataset.door){const n=zoo().length;unlock(b);if(zoo().length>n)hello=zoo().at(-1)}else touch(b)};
addEventListener('pageshow',e=>{if(e.persisted)location.reload()});
const css=document.createElement('style');css.textContent=`#park{min-height:100%;background:var(--c);padding-bottom:36px}#park .bar{position:sticky;top:0;background:var(--c);z-index:3}#park .bar small{font-size:15px}
.pkg{margin:4px auto 18px;width:calc(100% - 24px);max-width:600px;background:var(--cream);border-radius:28px;padding:16px 14px 18px;text-align:center}.pkg h3{font-size:25px;line-height:1.2}.pkg p{margin-top:10px}.pkd{display:flex;gap:10px;justify-content:center;margin-top:12px}.pkd button{flex:1;max-width:150px;transition:opacity .3s,transform .3s}.pkd button:active{transform:scale(.96)}.pkd svg{width:100%}.pko{opacity:.25}.pkL,.pkR{transition:transform .8s ease-in}.pkL{transform-origin:20px 0}.pkR{transform-origin:100px 0}.open .pkL,.open .pkR{transform:scaleX(.12)}.open .pkK{opacity:0;transition:opacity .2s}.open svg>path:first-child{fill:var(--z)}.open{transform:scale(1.08)}
.pkp{display:flex;gap:4px;justify-content:center;margin:8px 0}.pkp svg{width:34px!important;margin:0!important}
.pkz{display:grid;grid-template-columns:repeat(auto-fill,minmax(138px,1fr));gap:12px;padding:0 12px;max-width:760px;margin:auto}.pkz a{background:var(--c);color:#fff;border-radius:24px;padding:12px 10px 14px;text-align:center;text-decoration:none;box-shadow:0 5px 0 #0002,inset 0 0 0 3px #fff5}.pkz b{display:block;font-weight:400;font-size:23px;line-height:1.2;margin-top:4px}.pkz i{display:block;font-style:normal;font-size:15px;line-height:1.3}.pkz small{display:inline-block;background:var(--ink);border-radius:99px;padding:3px 12px;font-size:14px;margin-top:8px}.pkf{display:flex;justify-content:center;height:62px}.pkf svg{width:62px;margin:0 -10px}.pkx{filter:brightness(0);opacity:.3}.pkr{display:flex;flex-wrap:wrap;justify-content:center;gap:8px;max-width:420px;margin:20px auto;padding:0 16px;opacity:.75}.pkr svg{width:46px}.pkg p,.pkg h3,.pkn,.pkw b{text-wrap:balance}.pkn{text-align:center;padding:0 20px;font-size:18px}
.pka{display:grid;grid-template-columns:repeat(auto-fill,minmax(98px,1fr));gap:8px;padding:10px 12px;max-width:640px;margin:auto}.pka button{background:#ffffff38;border-radius:22px;padding:6px 4px 8px;min-height:118px;overflow:hidden}.pka svg{width:100%;height:80px}.pka span{display:block;font-size:16px;line-height:1.15;background:#fff;border-radius:12px;margin:4px 3px 0;padding:4px 2px;overflow-wrap:break-word}.pka .no{background:#00000014}.pka .no svg{filter:brightness(0);opacity:.28}.pka .no span{background:#fff6;min-width:0}.pka .in svg{animation:pkin .8s var(--d) both ease-out}@keyframes pkin{0%{transform:translateX(-130%) rotate(-8deg)}35%{transform:translateX(-70%) rotate(8deg)}70%{transform:translateX(-25%) rotate(-6deg)}to{transform:none}}.pkt{display:block;background:#ffc845;border-radius:10px;margin:4px 3px 0;padding:3px 2px;font-size:14px;line-height:1.3}.quiz .pkt{visibility:hidden}.quiz .no{visibility:hidden}.quiz .pka span{visibility:hidden}
#park .ask{position:sticky;top:64px}.pkb{display:flex;flex-wrap:wrap;gap:12px;justify-content:center;padding:10px 12px}.pkb a,.pkw{text-decoration:none}.pkb a{display:grid;place-items:center}
.pkw{display:flex;align-items:center;justify-content:center;gap:12px;background:#d9f0bd;color:var(--ink);border-radius:22px;padding:8px 14px;margin-top:12px;min-height:52px}.pkw>svg{width:58px;flex:none}.pkw b{font-weight:400;font-size:18px;line-height:1.3}`;document.head.append(css);
return{open,entry,gift,keysLeft,key:ZH.key};
})();
