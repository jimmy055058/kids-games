/* 六款遊戲：小小老闆、找錢高手、金幣雨、鬧鐘響了、趕火車、大野狼幾點鐘 */
let cur=null,tok=0,miss=0,busy=false,qn=0,last=[],G={};
const stage=$('stage'),tray=$('tray'),lvl=()=>S.lv[cur]||0;
const wait=ms=>new Promise(r=>{const t=tok;setTimeout(()=>{if(t===tok)r()},ms)});
const tell=(l,n=6500)=>{const t=tok;return new Promise(r=>{let d=0;const f=()=>{if(!d++&&t===tok)r()};say(l).then(f);setTimeout(f,n)})};
const steps=(i,n)=>{$('steps').innerHTML=range(n).map(k=>`<i class="${k<i?'on':k===i?'now':''}"></i>`).join('')};
const ask=(h,l)=>{$('ask').innerHTML=h;last=l.filter(Boolean);return tell(l)};
const first=()=>S.seen[cur]!==1&&(S.seen[cur]=1);
function loop(f){const t=tok;let a=performance.now();const g=n=>{if(t!==tok)return;const d=Math.min(.05,(n-a)/1000);a=n;if(f(d)!==false)requestAnimationFrame(g)};requestAnimationFrame(g)}
const party=async(l,n=5000)=>{$('fx').innerHTML=confetti(14);await tell(l,n);await wait(250);$('fx').innerHTML=''};
const pay=n=>MON[n-1];

/* 桌上的錢：點托盤放一個，點桌上的拿回來。5 個 1 元會變 5 元，2 個 5 元變 10 元，5 個 10 元變 50 元 */
function desk(el,vals,changed){let L=[];const sum=()=>L.reduce((a,b)=>a+b,0);
  const show=(pop)=>{L.sort((a,b)=>b-a);el.innerHTML=L.map((v,i)=>`<button data-i="${i}" aria-label="拿回 ${v} 元" class="${pop===v&&(i===L.lastIndexOf(v))?'pop':''}">${coin(v)}</button>`).join('')};
  const swap=async()=>{for(const[a,n,b]of[[1,5,5],[5,2,10],[10,5,50]])if(L.filter(x=>x===a).length>=n){busy=true;await wait(260);el.querySelectorAll('button').forEach(x=>{if(L[x.dataset.i]===a)x.classList.add('merge')});tone([520,660,880],'triangle',.07);await wait(330);for(let i=0;i<n;i++)L.splice(L.indexOf(a),1);L.push(b);show(b);$('swap').textContent=`${n} 個 ${a} 元，換成 1 個 ${b} 元`;busy=false;return swap()}};
  tray.innerHTML=`<div class="row">${vals.map(v=>`<button class="cbtn" data-v="${v}" aria-label="${v} 元">${coin(v)}</button>`).join('')}</div><p id="swap"></p><div id="act"></div>`;
  tray.onclick=async e=>{const b=e.target.closest('.cbtn');if(!b||busy)return;const v=+b.dataset.v;if(L.length>13||sum()+v>150)return oops();L.push(v);$('swap').textContent='';tone([v===50?500:v===10?700:v===5?850:1000,1300],'sine',.05,.08);show(v);const t=sum();await swap();changed(t,v)};
  el.onclick=e=>{const b=e.target.closest('button');if(!b||busy)return;const v=L.splice(+b.dataset.i,1)[0];tone([500,350],'sine',.06);show();changed(sum(),-v)};
  return{sum,drop(v){let i=L.indexOf(v);if(i<0)i=L.length-1;L.splice(i,1);show()},pulse:v=>again(tray.querySelector(`[data-v="${v}"]`),'glow')}}
const next1=(d,g)=>[50,10,5,1].find(v=>v<=g-d&&tray.querySelector(`[data-v="${v}"]`));
const guest=(k,h)=>`<div class="shop"><div class="awn"></div><div class="gst"><div class="ga">${draw(k)}</div><div class="bub2">${h}</div></div><div class="tbl"><div class="desk" id="dk"></div><b id="sm">0 元</b></div></div>`;
const goods=(k,p)=>`<span class="gd">${draw(k)}<b>${p} 元</b></span>`;
/* 幫忙湊到 goal 元，剛好就過 */
function collect(goal,vals,done,quiet){let m=0;const d=desk($('dk'),vals,async t=>{$('sm').textContent=t+' 元';
    if(t===goal){busy=true;note('湊錢',1);good();again($('sm'),'pop');return done()}
    if(t>goal){miss++;m++;busy=true;note('湊錢',0);again($('dk'),'shake');oops();await tell([pay(t)&&t<101&&pay(t),SAY.over],4500);d.drop(+[1,5,10,50].find(v=>v>=t-goal)||50);$('sm').textContent=d.sum()+' 元';busy=false;if(d.sum()===goal){busy=true;return done()}if(m>1)d.pulse(next1(d.sum(),goal));return}
    if(!quiet&&t)tell([pay(t)])});
  return{hint(){const v=next1(d.sum(),goal);if(v)d.pulse(v);tell([pay(goal)])}}}

/* ---- 1 小小老闆 ---- */
G.pay={name:'小小老闆',en:'湊出剛剛好的錢',bg:'#d9702f',n:5,start(){
  const lv=lvl(),[lo,hi,vals]=[[2,9,[1,5]],[6,19,[1,5,10]],[12,35,[1,5,10]],[21,65,[1,5,10,50]]][Math.min(3,lv)],K=mix(Object.keys(GOODS)),A=mix(found()),used=[];qn=0;
  const price=(a,b)=>{let p,n=0;do p=int(a,b);while(used.includes(p)&&n++<9);used.push(p);return p};
  const next=async()=>{if(qn>=this.n)return win();steps(qn,this.n);busy=false;const who=A[qn%A.length],two=lv>4&&qn>1,I=two?[K[qn],K[qn+6]]:[K[qn]],P=two?[price(5,45),price(5,45)]:[lv>3?price(30,99):price(lo,hi)],goal=P.reduce((a,b)=>a+b);
    stage.innerHTML=guest(who,I.map((k,i)=>goods(k,P[i])).join(two?'<b class="pl">＋</b>':''));
    const c=collect(goal,vals,async()=>{again(stage.querySelector('.ga'),'hop');await party([pay(goal),SAY.thanks],4500);qn++;next()});this.hint=()=>c.hint();
    ask(`${NAME[who]}${two?'買兩樣，一共要多少？':'要付多少錢？'}`,[qn===0&&first()&&SAY.pay,qn===0&&NAME[who],...I.flatMap((k,i)=>[WANTS(k),pay(P[i])])]);last=I.flatMap((k,i)=>[WANTS(k),pay(P[i])])};
  next()}};
const WANTS=k=>`我要買${GOODS[k]}。`;

/* ---- 2 找錢高手 ---- */
G.change={name:'找錢高手',en:'要找多少錢？',bg:'#2f8f5b',n:5,start(){
  const lv=lvl(),K=mix(Object.keys(GOODS)),A=mix(found()),used=[];qn=0;
  const deal=()=>{const t=Math.min(5,lv);return[[10,int(6,9)],[10,int(1,9)],[50,int(4,9)*5],[50,int(31,49)],[100,int(3,9)*10],[pick([50,100]),0]][t]};
  const next=async()=>{if(qn>=this.n)return win();steps(qn,this.n);busy=false;let g,paid,p;for(let i=0;i<20;i++){[paid,p]=deal();if(!p)p=int(paid*.4|0,paid-1);g=paid-p;if(!used.includes(p))break}used.push(p);const who=A[qn%A.length];let m=0;
    stage.innerHTML=guest(who,`${goods(K[qn],p)}<span class="pd"><i>付了</i>${coin(paid)}</span>`);
    const d=desk($('dk'),paid<11?[1,5]:paid<51?[1,5,10]:[1,5,10,50],t=>{$('sm').textContent=t+' 元'});
    $('act').innerHTML='<button class="big" id="gv">找給牠</button>';
    $('gv').onclick=async()=>{if(busy)return;const t=d.sum();if(!t)return again($('gv'),'shake');busy=true;
      if(t===g){note('找錢',1);good();again(stage.querySelector('.ga'),'hop');$('ask').innerHTML=`<b class="wd">${paid} － ${p} ＝ ${g}</b>`;await party([SAY.yes,SAY.thanks],4500);qn++;return next()}
      miss++;m++;note('找錢',0);oops();again($('dk'),'shake');await tell([t<g?SAY.few:SAY.many],3500);busy=false;if(m>1)this.hint()};
    this.hint=()=>{const s=d.sum(),v=s<g&&next1(s,g);if(v)d.pulse(v);
      $('ask').innerHTML=`從 ${p} 數到 ${paid}<span class="ln">${(()=>{let a=p,h=`<b>${p}</b>`;for(const v of[...split(g)].reverse()){a+=v;h+=`<i>＋${v}</i><b>${a}</b>`}return h})()}</span>`};
    ask(`付了 ${paid} 元，東西 ${p} 元，要找多少？`,[qn===0&&first()&&SAY.change,WANTS(K[qn]),pay(p)]);last=[WANTS(K[qn]),pay(p)]};
  next()}};

/* ---- 3 金幣雨：拇指移動籃子，接到剛剛好 ---- */
G.rain={name:'金幣雨',en:'接到剛剛好的錢',bg:'#2f6fc4',n:3,start(){
  const lv=lvl();qn=0;busy=true;tray.innerHTML='';const W=stage.clientWidth,H=stage.clientHeight;let bx=W/2,F=[],sum=0,goal=0,got=[],spawn=0,run=false,stun=0;
  stage.innerHTML=`<div id="rn"></div><div class="bas" id="bs">${svg('0 0 120 80','<path d="M16 34Q60 -26 104 34" fill="none" stroke="#8a5636" stroke-width="7"/><path d="M4 30H116L100 78H20Z" fill="#d99a55"/><path d="M4 30H116L112 42H8Z" fill="#b87738"/><path d="M34 44L40 76M60 44V76M86 44L80 76M14 58H106" stroke="#b87738" stroke-width="3"/>')}<b id="bn">0</b></div>`;
  const B=$('bs'),box=$('rn'),bw=Math.min(130,W*.33);B.style.width=bw+'px';const hi=[8,15,25,32,40][Math.min(4,lv)];
  const put1=()=>{B.style.transform=`translateX(${bx-bw/2}px)`};put1();
  const goTo=e=>{const r=stage.getBoundingClientRect();bx=Math.max(bw/2,Math.min(W-bw/2,e.clientX-r.left));put1()};stage.onpointerdown=e=>{try{stage.setPointerCapture(e.pointerId)}catch(_){}goTo(e)};stage.onpointermove=e=>{if(e.buttons||e.pointerType==='touch')goTo(e)};
  const pic=v=>{const e=document.createElement('i');e.className='fl';e.innerHTML=v?coin(v):svg('0 0 60 60','<path d="M22 4H42V32Q42 38 36 44L22 56Q10 60 6 50Q4 42 14 36L22 30Z" fill="#8fae5b"/><path d="M22 4H42V13H22Z" fill="#e8432e"/><path d="M50 14q6 5 0 10t0 10M4 14q6 5 0 10" stroke="#5f7a35" stroke-width="3" fill="none" stroke-linecap="round"/>','class="coin" style="width:58px"');box.append(e);return e};
  const label=()=>{$('bn').textContent=sum;$('ask').innerHTML=`接到 <b class="wd">${goal} 元</b>，還差 ${goal-sum} 元`};
  const next=async()=>{if(qn>=this.n){busy=true;return win()}steps(qn,this.n);F.forEach(f=>f.e.remove());F=[];sum=0;got=[];goal=int(Math.max(4,hi*.5|0),hi);label();last=[pay(goal)];await tell([qn===0&&first()&&SAY.rain,pay(goal)],6500);run=true};
  this.hint=()=>tell([pay(goal)]);
  const hit=async f=>{if(!f.v){miss++;stun=.6;slide(300,90,.35,'sawtooth',.06);again(stage,'quake');const v=got.pop();if(v)sum-=v;label();return tell([SAY.sock])}
    if(sum+f.v>goal){miss++;note('湊錢',0);slide(700,200,.3);again(B,'shk');got.sort((a,b)=>b-a);const v=got.pop();if(v)sum-=v;label();return tell([SAY.spill])}
    sum+=f.v;got.push(f.v);tone([700+sum*12,1100],'sine',.05,.09);label();again($('bn'),'pop');
    if(sum===goal){run=false;note('湊錢',1);yay();await party([pay(goal),SAY.yes],3800);qn++;next()}};
  loop(d=>{if(!run)return;stun-=d;spawn-=d;if(spawn<=0){spawn=Math.max(.5,.9-lv*.04);const rest=goal-sum,ok=[1,5,10,50].filter(v=>v<=rest),sock=lv&&Math.random()<Math.min(.2,.1+lv*.02),v=sock?0:Math.random()<.78?(Math.random()<.68?ok.at(-1):pick(ok)):pick(hi>14?[1,5,10]:[1,5]);const e=pic(v);F.push({v,e,x:36+R(W-72),y:-60,s:H*(.24+Math.min(.15,lv*.022))*(0.85+Math.random()*.4)})}
    for(const f of[...F]){const y0=f.y;f.y+=f.s*d;f.e.style.transform=`translate(${f.x-30}px,${f.y-30}px) rotate(${f.y*.5}deg)`;const by=H-bw*.52;
      if(y0<by&&f.y>=by&&Math.abs(f.x-bx)<bw*.52&&stun<=0&&run){f.e.remove();F.splice(F.indexOf(f),1);hit(f)}else if(f.y>H+50){f.e.remove();F.splice(F.indexOf(f),1)}}});
  next()}};

/* ---- 時間題目 ---- */
const tkind=t=>t%60===0?'整點':t%60===30?'半點':'十五分和四十五分';
function times(lv,n){const L=[];while(L.length<n){const m=lv<1?0:lv<3?pick(L.length%2?[30]:[0,30]):pick([0,15,30,45]),t=(R(12)*60+m)%720;if(!L.includes(t))L.push(t)}return L}

/* ---- 4 鬧鐘響了：轉指針 ---- */
G.wake={name:'鬧鐘響了',en:'把時鐘轉到對的時間',bg:'#4a5fc0',n:5,start(){
  const lv=lvl(),L=times(lv,this.n),A=mix(found()),st=lv<1?60:lv<3?30:15;qn=0;
  const next=async()=>{if(qn>=L.length)return win();steps(qn,L.length);busy=false;const g=L[qn],who=A[qn%A.length];let t=0,m=0,h=null,acc=0;do t=R(12)*60;while(t===g);
    stage.innerHTML=`<div class="wk"><div class="bed" id="bd"><div class="slp">${draw(who)}</div><i class="zz">Z</i><i class="zz">z</i>${svg('0 0 200 80','<path d="M6 0V78M194 26V78" stroke="#8a5636" stroke-width="11" stroke-linecap="round"/><path d="M10 66V34Q100 14 190 34V66Z" fill="#7fd8f2"/><path d="M10 46Q100 26 190 46M10 58Q100 38 190 58" stroke="#fff" stroke-width="5" fill="none"/>','class="bl"')}</div><div class="ck" id="ck">${clock(t)}</div></div>`;
    tray.innerHTML='<p class="tip"><b class="hr">短針</b>是幾點，<b class="mn">長針</b>是幾分</p><div class="row"><button class="big" id="rg">鬧鐘響！</button></div>';
    const c=$('ck').firstChild,put2=()=>{c.querySelector('.hh').setAttribute('transform',`rotate(${t/2} 100 100)`);c.querySelector('.mh').setAttribute('transform',`rotate(${t%60*6} 100 100)`)};
    const ang=e=>{const r=c.getBoundingClientRect(),x=e.clientX-r.left-r.width/2,y=e.clientY-r.top-r.height/2;return[(Math.atan2(x,-y)*57.2958+360)%360,Math.hypot(x,y)/r.width*200]},gap=(a,b)=>((a-b+540)%360)-180;
    c.onpointerdown=e=>{if(busy)return;e.preventDefault();const[a,r]=ang(e),dh=Math.abs(gap(a,t/2)),dm=Math.abs(gap(a,t%60*6));h=lv<1||dh+(r>66?22:-9)<dm?'h':'m';acc=h==='h'?t/2:t%60*6;try{c.setPointerCapture(e.pointerId)}catch(_){}turn2(e)};
    const turn2=e=>{if(!h||busy)return;const[a]=ang(e),o=t;if(h==='h')t=(((Math.round((a-(t%60)/2)/30)%12)+12)%12)*60+t%60;else{const s=Math.round(a/6/st)*st%60,was=t%60;let x=s-was;if(x>30)x-=60;if(x<-30)x+=60;if(x===-30||x===30)x=gap(a,was*6)>=0?30:-30;t=(t+x+720)%720}if(t!==o){tone([h==='h'?420:620],'square',.1,.035);put2()}};
    c.onpointermove=turn2;c.onpointerup=c.onpointercancel=()=>{h=null};
    $('rg').onclick=async()=>{if(busy)return;busy=true;again($('ck'),'ring');
      if(t===g){note(tkind(g),1);tone([1200,900,1200,900,1200,900],'square',.09,.06);await wait(500);$('bd').classList.add('up');yay();await party([told(g),SAY.up],4500);qn++;return next()}
      miss++;m++;note(tkind(g),0);const df=((t-g+1080)%720)-360;slide(300,160,.5);again($('bd'),'shake');await tell([told(t),df<0?SAY.early:SAY.late],5500);busy=false;if(m>1)this.hint()};
    this.hint=()=>{c.querySelectorAll('.gh').forEach(x=>x.remove());c.insertAdjacentHTML('beforeend',`<g class="gh" opacity=".45"><path d="M100 100V52" stroke="#e8432e" stroke-width="14" stroke-linecap="round" stroke-dasharray="1 17" transform="rotate(${g/2} 100 100)"/><path d="M100 100V26" stroke="#3f8fd6" stroke-width="10" stroke-linecap="round" stroke-dasharray="1 14" transform="rotate(${g%60*6} 100 100)"/></g>`);tell([told(g)])};
    ask(`${NAME[who]}要 <b class="wd">${told(g).replace('整','')}</b> 起床`,[qn===0&&first()&&SAY.wake,told(g)]);last=[told(g)]};
  next()}};

/* ---- 5 趕火車：看時鐘，在火車開走前上車 ---- */
G.rail={name:'趕火車',en:'看時鐘，快上車',bg:'#b03f5e',n:7,start(){
  const lv=lvl(),L=times(lv,this.n),A=mix(found());qn=0;tray.innerHTML='';
  const next=async()=>{if(qn>=L.length)return win();steps(qn,L.length);busy=false;const g=L[qn],who=A[qn%A.length],m0=g%60,h0=hm(g)[0],bad=[(g+60)%720,(g+660)%720,m0?g-m0:(g+(lv?30:120))%720,/* 長短針看反 */m0?m0/5*60:lv&&h0%3===0&&h0<12?h0*5:(g+300)%720].filter((x,i,q)=>x!==g&&told(x)&&q.indexOf(x)===i);
    const n=lv<2?3:4,O=mix([g,...mix(bad).slice(0,n-1)]);while(O.length<n){const x=times(lv,1)[0];if(!O.includes(x))O.push(x)}let m=0,T=1,on=false;const lim=Math.max(7,15-lv*.7);
    stage.innerHTML=`<div class="stn"><div class="top"><div class="ck2">${clock(g)}</div><div class="wa" id="wa">${draw(who)}</div></div><div class="fuse"><i id="fs"></i></div><div class="trs">${O.map((t,i)=>`<button class="tn2" data-t="${t}" aria-label="${told(t)}的火車">${svg('0 0 300 74',`<path d="M0 70H300" stroke="#2a214866" stroke-width="5"/><path d="M8 12H226Q286 14 292 58H8Z" fill="${ROOF[(i+qn)%5]}"/><path d="M236 20Q268 24 276 42H236Z" fill="#c4eff0"/><rect x="150" y="20" width="34" height="24" rx="6" fill="#c4eff0"/><rect x="192" y="20" width="34" height="24" rx="6" fill="#c4eff0"/><g class="st2"></g><path d="M8 50H290" stroke="#fff" stroke-width="4" opacity=".7"/><circle cx="50" cy="62" r="9" fill="#2a2148"/><circle cx="90" cy="62" r="9" fill="#2a2148"/><circle cx="206" cy="62" r="9" fill="#2a2148"/><circle cx="246" cy="62" r="9" fill="#2a2148"/>`)}<b>${lv<4?digi(t):told(t).replace('整','')}</b></button>`).join('')}</div></div>`;
    const right=()=>stage.querySelector(`[data-t="${g}"]`);
    stage.onclick=async e=>{const b=e.target.closest('.tn2');if(!b||busy)return;if(+b.dataset.t!==g){miss++;note(tkind(g),0);oops();again(b,'shake');if(++m>1)again(right(),'glow');return tell([told(+b.dataset.t),SAY.wrongt],4500)}
      busy=true;on=false;note(tkind(g),1);b.querySelector('.st2').innerHTML=put(art(who),146,8,.4);$('wa').innerHTML='';good();tone([880,880,0,1175],'triangle',.12);await tell([told(g)],2500);b.classList.add('go');slide(120,500,1,'sawtooth',.05);await wait(800);qn++;next()};
    this.hint=()=>{again(right(),'glow');tell([told(g)])};
    loop(d=>{const f=$('fs');if(!f||busy)return false;if(!on)return;T-=d/lim;if(T<=0){T=1;tone([300,300,0,300,300],'square',.14,.05);again(right(),'glow')}f.style.transform=`scaleX(${T})`;f.classList.toggle('hot2',T<.35)});
    await ask('現在幾點？快上那一班火車！',[qn===0&&first()&&SAY.rail]);on=true};
  next()}};

/* ---- 6 大野狼幾點鐘：幾點就走幾步，最後快跑 ---- */
G.wolf={name:'大野狼幾點鐘',en:'幾點就走幾步',bg:'#4d7a35',n:4,start(){
  const lv=lvl(),hi=lv<1?5:lv<3?8:12,H=mix(range(hi).map(i=>i+1)).slice(0,3),who=pick(found().filter(k=>k!=='wolf'));qn=0;
  stage.innerHTML=`<div class="fld">${range(9).map(i=>`<i class="tr3" style="left:${i%2?R(8):84+R(8)}%;top:${i*11}%"></i>`).join('')}<div class="wf" id="wf">${draw('wolf')}</div><div class="ck3" id="c3"></div><div class="rn2" id="me">${draw(who)}</div><b class="cnt" id="cn"></b></div>`;const me=$('me'),wf=$('wf');
  const room=()=>stage.clientHeight-me.offsetHeight-8-(wf.offsetHeight+10);let base=0;const at=x=>{me.style.transform=`translate(-50%,${-x*room()}px)`};
  const next=async()=>{if(qn>=H.length)return run();steps(qn,this.n);busy=false;const g=H[qn];let k=0,m=0;$('c3').innerHTML=clock(g*60%720);again($('c3'),'pop');$('cn').textContent='';at(base);wf.classList.remove('look');
    tray.innerHTML=`<div class="row"><button class="big foot" id="ft">走一步</button><button class="big soft" id="sp">停！走好了</button></div>`;
    $('ft').onclick=()=>{if(busy||k>=14)return;k++;tone([k%2?500:600],'triangle',.1,.09);again(me.firstChild,'hop1');at(base+Math.min(.3,.022*k));if(lv<2||m)$('cn').textContent=k+' 步'};
    $('sp').onclick=async()=>{if(busy||!k)return;busy=true;$('cn').textContent=k+' 步';wf.classList.add('look');slide(200,120,.5,'sawtooth',.05);
      if(k===g){note('整點',1);good();base+=.24;at(base);await tell([TIME[g+':0'],SAY.yes],4500);qn++;return next()}
      miss++;m++;note('整點',0);oops();again(me,'shk');await tell([SAY.steps],4500);k=0;$('cn').textContent='';at(base);wf.classList.remove('look');busy=false;if(m>1)this.hint()};
    this.hint=()=>tell([TIME[g+':0']]);
    ask('看時鐘，幾點就走幾步',[qn===0&&first()?SAY.wolf:null,qn===0&&SAY.step,qn>0&&SAY.wolf]);last=[SAY.step]};
  const run=async()=>{steps(3,this.n);busy=true;$('c3').innerHTML=clock(0);again($('c3'),'ring');wf.classList.add('look');tray.innerHTML='';$('cn').textContent='';$('ask').innerHTML='<b class="wd">十二點，吃飯時間！</b>左右腳輪流按，快跑！';tone([1000,0,1000,0,1000],'square',.15,.05);await tell([SAY.chase],3500);
    stage.innerHTML=`<div class="run"><div class="gnd" id="gn"></div><div class="hm" id="hm">${svg('0 0 100 100',PICS.house)}</div><div class="r1" id="r1">${draw(who)}</div><div class="r2" id="r2">${draw('wolf')}</div></div>`;
    tray.innerHTML=`<div class="row"><button class="big ftb" data-f="0">左腳</button><button class="big ftb" data-f="1">右腳</button></div>`;const N=26+Math.min(14,lv*2),W=stage.clientWidth;let p=0,f=-1,gap=.42,off=0,v=0;last=[SAY.chase];this.hint=()=>{again(tray.querySelector(`[data-f="${f===0?1:0}"]`),'glow')};
    await new Promise(done=>{tray.onpointerdown=e=>{const b=e.target.closest('.ftb');if(!b)return;const x=+b.dataset.f;tray.querySelectorAll('.ftb').forEach(y=>y.classList.toggle('dn',y===b));if(x===f)return tone([200],'sine',.05,.05);f=x;p++;v=Math.min(1,v+.28);gap=Math.min(.55,gap+.022);tone([x?660:550],'triangle',.05,.07);again($('r1').firstChild,'hop1')};
      loop(d=>{v=Math.max(0,v-d*.9);off+=v*d*420;gap-=d*(.055+Math.min(.03,lv*.004));if(gap<.12){gap=.36;slide(700,300,.3);again($('r2').firstChild,'shake')}/* 追太近就跌倒，不會真的抓到 */
        $('gn').style.backgroundPositionX=-off+'px';const x=W*.62;$('r1').style.transform=`translateX(${x-45}px)`;$('r2').style.transform=`translateX(${x-60-gap*W}px)`;const q=p/N;$('hm').style.transform=`translateX(${W*(1.05-Math.max(0,q-.8)*1.9)}px)`;if(p>=N){done();return false}})});
    tray.innerHTML='';tray.onpointerdown=null;yay();await party([SAY.safe],4000);win()};
  next()}};

/* ---- 過關：賺錢 ---- */
async function win(){busy=true;yay();const l0=lvl(),earn=10+(miss?0:5)+Math.min(10,l0*2);S.stars++;S.money+=earn;if(miss<=G[cur].n)S.lv[cur]=l0+1;save();await wait(450);
  const nx=ITEM.map((x,i)=>[...x,i]).filter(x=>!S.own.includes(x[3])).sort((a,b)=>a[2]-b[2]),can=nx.filter(x=>x[2]<=S.money).at(-1),want=can||nx[0],X=$('over');
  X.innerHTML=confetti(24)+`<div class="card"><h2 id="oT">賺到 ${earn} 元！</h2><div class="pour">${split(earn).map((v,i)=>`<i style="animation-delay:${i*.12}s">${coin(v)}</i>`).join('')}</div><p>你的錢包有 <b class="wd">${S.money} 元</b></p>${want?`<div class="wish">${wares(want[3])}<span>${can?`可以買${want[1]}了！`:`${want[1]}要 ${want[2]} 元，還差 ${want[2]-S.money} 元`}</span></div>`:''}<div class="col">${can?'<button class="big" id="wS">去裝扮店</button><button class="big soft" id="wN">再玩一次</button>':'<button class="big" id="wN">再玩一次</button>'}<button class="big soft" id="wT">回小鎮</button></div></div>`;
  X.hidden=false;const on=(i,f)=>{if($(i))$(i).onclick=()=>{tap();f()}};on('wN',begin);on('wS',()=>{location.hash='shop'});on('wT',()=>{location.hash='home'});X.querySelector('.big').focus({preventScroll:true});say([pick([SAY.g1,SAY.g2]),SAY.earn])}
function begin(){tok++;busy=false;miss=0;$('over').hidden=true;$('fx').innerHTML='';tray.innerHTML='';stage.innerHTML='';tray.onclick=tray.onpointerdown=stage.onclick=stage.onpointerdown=stage.onpointermove=null;$('ttl').innerHTML=`${G[cur].name}${cur==='shop'?'':`<small>第 ${lvl()+1} 關</small>`}`;G[cur].start()}
