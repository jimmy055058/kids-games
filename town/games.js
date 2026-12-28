/* 四款遊戲＋烏雲怪 */
let cur=null,tok=0,miss=0,busy=false,qn=0,last=[],G={};
const stage=$('stage'),tray=$('tray'),lvl=()=>S.lv[cur]||0;
const wait=ms=>new Promise(r=>{const t=tok;setTimeout(()=>{if(t===tok)r()},ms)});
/* 說完或最久 n 秒就往下走，不會因為聲音放不出來而卡住 */
const tell=(l,n=6000)=>{const t=tok;return new Promise(r=>{let d=0;const f=()=>{if(!d++&&t===tok)r()};say(l).then(f);setTimeout(f,n)})};
const steps=(i,n)=>{$('steps').innerHTML=range(n).map(k=>`<i class="${k<i?'on':k===i?'now':''}"></i>`).join('')};
const ask=(h,l)=>{$('ask').innerHTML=h;last=l;return tell(l)};
const first=()=>(S.seen||={})[cur]!==1&&(S.seen[cur]=1);
/* 每 16 毫秒跑一次，離開這一頁就自動停 */
function loop(f){const t=tok;let a=performance.now();const g=n=>{if(t!==tok)return;const d=Math.min(.05,(n-a)/1000);a=n;if(f(d)!==false)requestAnimationFrame(g)};requestAnimationFrame(g)}
const key=(c,i)=>`<button class="key" data-v="${c}" aria-label="${TN[c]||c}">${zc(c)}</button>`;
const keys=(L,f)=>{tray.innerHTML=`<div class="row">${L.map(key).join('')}</div>`;tray.onclick=e=>{const b=e.target.closest('.key');if(b&&!busy)f(b.dataset.v,b)}};

/* ---- 1 敲敲門：聽注音，找到那一家 ---- */
G.door={name:'敲敲門',en:'聽聲音找注音',bg:'#6a4fc4',n:6,start(){
  const L=choose(pool(),this.n);qn=0;const an=found();
  const next=async()=>{
    if(qn>=L.length)return win();steps(qn,L.length);const c=L[qn],n=Math.min(8,3+lvl()+(qn>3?1:0)),rush=qn===L.length-1&&lvl()>0;busy=false;
    const H=mix([c,...others(c,n-1,lvl())]);let m=0;
    stage.innerHTML=`<div class="huts c${n>6?4:n>4?3:2}">${H.map((h,i)=>`<button data-h="${h}" aria-label="${h} 的家">${hut(h,{on:true,r:i})}<span class="dr"></span></button>`).join('')}</div>`;tray.innerHTML='';
    stage.onclick=async e=>{const b=e.target.closest('[data-h]');if(!b||busy)return;const h=b.dataset.h;knock();again(b,'shake');
      if(h!==c){miss++;mixup(c,h);if(++m>1)again(stage.querySelector(`[data-h="${c}"]`),'glow');return tell([SAY.no,h,m>1?c:SAY.again,m<2&&c])}
      busy=true;know(c);const w=pick(an);b.classList.add('open');b.querySelector('.dr').innerHTML=draw(w);setTimeout(good,200);if(rush)$('fx').innerHTML=confetti(14);
      await tell([pick([SAY.yes,SAY.yes2,SAY.yes3]),c],3500);await wait(250);$('fx').innerHTML='';qn++;next()};
    this.hint=()=>{again(stage.querySelector(`[data-h="${c}"]`),'glow');tell([c])};
    ask('聽到哪個注音？敲那一家的門',[qn===0&&first()&&SAY.door,c]);last=[c]};
  next()}};

/* ---- 2 跳傘：動物往下掉，選名字的開頭 ---- */
const things=()=>[...found().map(k=>[k,...ANI[k]]),...Object.entries(THING).map(([k,v])=>[k,...v])];
G.drop={name:'跳傘大作戰',en:'名字的開頭是誰',bg:'#2f8fd0',n:7,start(){
  const easy=pool(),lead=x=>parts(x[2].split(' ')[0])[0],all=things().filter(x=>S.stars>6||easy.includes(lead(x)));
  const L=[];for(const x of choose(all,all.length,lead)){if(L.length<this.n&&L.filter(y=>lead(y)===lead(x)).length<(all.length<12?9:1))L.push(x)}qn=0;
  stage.onclick=null;tray.innerHTML='';
  const next=async()=>{
    if(qn>=L.length)return win();steps(qn,L.length);const x=L[qn],c=lead(x),n=lvl()<2?3:4;busy=false;let m=0;
    const pads=mix([c,...others(c,n-1,lvl(),lvl()<4?x[2]:'')]);
    stage.innerHTML=`<div class="sky2">${range(4).map(i=>`<i style="top:${8+i*19}%;animation-delay:-${i*4+R(5)}s"></i>`).join('')}</div><div class="chute" id="ch">${svg('0 0 120 170',`<path d="M10 56A50 46 0 0 1 110 56Q98 46 85 56Q72 46 60 56Q48 46 35 56Q22 46 10 56Z" fill="${ROOF[qn%5]}"/><path d="M35 56Q36 24 60 10Q84 24 85 56Q72 46 60 56Q48 46 35 56Z" fill="#fff6e0"/><path d="M10 56L46 98M110 56L74 98M35 56L54 96M85 56L66 96" stroke="#fff" stroke-width="2"/>`+put(art(x[0]),22,86,.78))}</div>
      <div class="pads n${n}">${pads.map(p=>`<button data-p="${p}" aria-label="${p}"><b>${p}</b></button>`).join('')}</div>`;
    const ch=$('ch'),H=stage.clientHeight,W=stage.clientWidth,floor=()=>H-118-ch.offsetHeight*.72;let y=-60,px=W/2,vx=0,T=Math.max(5,13-lvl()*.8),goal=null,up=0;
    const boing=()=>{up=.7;slide(260,760,.35);again(ch,'spin')};
    stage.onclick=async e=>{const b=e.target.closest('[data-p]');if(!b||busy||goal||up>0)return;goal=b;slide(700,300,.4,'triangle',.07)};
    loop(d=>{
      if(up>0){up-=d;y-=d*(floor()+60)/.7;if(up<=0){y=Math.max(y,-60)}}
      else if(goal){const r=goal.offsetLeft+goal.offsetWidth/2;px+=(r-px)*Math.min(1,d*8);y+=d*H*1.1;
        if(y>=floor()){y=floor();const b=goal;goal=null;
          if(b.dataset.p===c){know(c);busy=true;good();again(b,'boing');ch.classList.add('land');$('ask').innerHTML=`<span class="rw">${ruby(x[1],x[2])}</span>`;(async()=>{await tell([pick([SAY.yes,SAY.yes2,SAY.yes3]),c,x[1]],4500);await wait(300);qn++;next()})();place();return false}
          miss++;m++;mixup(c,b.dataset.p);again(b,'boing');boing();if(m>1)again(stage.querySelector(`[data-p="${c}"]`),'glow');tell([SAY.bounce,x[1],m>1&&c])}}
      else{y+=d*(floor()+60)/T;px+=(W/2+Math.sin(performance.now()/900)*W*.22-px)*d*2;if(y>=floor()){boing();tell([x[1]])}}
      place()});
    const place=()=>{ch.style.transform=`translate(${px-ch.offsetWidth/2}px,${y}px)`};
    this.hint=()=>{again(stage.querySelector(`[data-p="${c}"]`),'glow');tell([c,x[1]])};
    ask(`<b class="wd">${x[1]}</b>開頭是哪個注音？`,[qn===0&&first()&&SAY.drop,x[1]]);last=[x[1]]};
  next()}};

/* ---- 3 拼音火車：把注音放上車廂，最後坐雲霄飛車 ---- */
G.train={name:'拼音火車',en:'把注音拼起來',bg:'#2f9a7a',n:5,start(){
  const lv=lvl(),tones=lv>4,len=t=>parts(t[2]).filter(c=>!TONE.includes(c)).length;
  const L=choose(TRAIN.map(t=>[t[0].slice(2),t[1],t[2]]).filter(t=>len(t)<(lv<2?3:4)&&(S.stars>5||lv>1||[...t[2]].every(c=>TONE.includes(c)||pool().includes(c)||'ㄚㄠㄡㄨㄢㄧㄜ'.includes(c)))),this.n,t=>t[2][0]);qn=0;
  const next=async()=>{
    if(qn>=L.length)return coaster(L.map(t=>t[0]));steps(qn,L.length);const[k,z,b]=L[qn],P=parts(b),S1=P.map((c,i)=>i).filter(i=>!TONE.includes(P[i])||tones);busy=false;let m=0;
    const blankN=lv===0?1:lv===1?Math.min(2,S1.length):S1.length,holes=lv===0?[pick(S1)]:mix(S1).slice(0,blankN).sort((a,b)=>a-b);let h=0;
    stage.innerHTML=`<div class="view"><div class="hill"></div><div class="ph">${draw(k)}</div><div class="rail"></div><div class="tr in" id="tr">${P.map((c,i)=>`<span class="car" data-i="${i}">${holes.includes(i)?'':zc(c)}</span>`).join('')}${svg('0 0 100 100','<rect x="6" y="28" width="38" height="46" rx="7" fill="#e8432e"/><rect x="13" y="36" width="22" height="17" rx="4" fill="#c4eff0"/><path d="M42 44H84Q94 44 94 58V74H42Z" fill="#ff7d6e"/><rect x="68" y="22" width="14" height="24" rx="3" fill="#2a2148"/><path d="M92 74L100 86H84Z" fill="#ffc845"/><circle cx="24" cy="82" r="12" fill="#2a2148"/><circle cx="24" cy="82" r="5" fill="#ffc845"/><circle cx="66" cy="82" r="12" fill="#2a2148"/><circle cx="66" cy="82" r="5" fill="#ffc845"/>','class="loco"')}</div></div>`;
    const need=()=>P[holes[h]],mark=()=>stage.querySelectorAll('.car').forEach(e=>e.classList.toggle('now',+e.dataset.i===holes[h])),want=holes.map(i=>P[i]),no=want.join('');
    const T0=want.filter(c=>TONE.includes(c)).length?[...TONE]:[],Y=[...new Set(want.filter(c=>!TONE.includes(c)))];while(Y.length<Math.min(6,(lv<2?3:4)+(lv>3?1:0))){const o=others(pick(Y.length?Y:SYM),1,lv,no+Y.join(''))[0];if(o)Y.push(o)}
    keys([...mix(Y),...T0],async(v,el)=>{if(v!==need()){miss++;mixup(need(),v);oops();again(el,'shake');if(++m>1)again(tray.querySelector(`[data-v="${need()}"]`),'glow');return tell([voice(v),SAY.again,voice(need())])}
      m=0;know(v);tone([440+h*110]);const car=stage.querySelector(`.car[data-i="${holes[h]}"]`);car.innerHTML=zc(v);again(car,'pop');h++;mark();if(h<holes.length)return tell([voice(v)]);
      busy=true;$('ask').innerHTML=`<span class="rw">${ruby(z,b)}</span>`;await tell([...P.map(voice),z],6500);tone([880,880,0,1175],'triangle',.12);$('tr').classList.replace('in','out');chug();await wait(1000);qn++;next()});
    mark();this.hint=()=>{again(tray.querySelector(`[data-v="${need()}"]`),'glow');tell([voice(need())])};
    ask(`<b class="wd">${z}</b>少了哪個注音？`,[qn===0&&first()&&SAY.train,z]);last=[z,...P.map(voice)]};
  next()}};
const chug=()=>tone([110,140,110,140,110,140],'square',.12,.05);
/* 五個乘客坐雲霄飛車 */
async function coaster(who){
  steps(9,5);busy=true;tray.innerHTML='';stage.onclick=null;$('ask').innerHTML='<b class="wd">雲霄飛車</b>抓緊囉！';
  stage.innerHTML=svg('0 0 360 420','<g opacity=".35" stroke="#fff" stroke-width="4">'+range(9).map(i=>`<path d="M${20+i*40} 420V${[300,190,110,150,260,300,250,200,240][i]}"/>`).join('')+'</g><path id="cp" d="M-60 340C40 340 60 90 120 90S170 330 220 330S300 270 300 210S250 130 215 180S230 320 300 320S360 250 430 240" fill="none" stroke="#fff6e0" stroke-width="9"/><path d="M-60 340C40 340 60 90 120 90S170 330 220 330S300 270 300 210S250 130 215 180S230 320 300 320S360 250 430 240" fill="none" stroke="#e8432e" stroke-width="4"/><g id="cs">'+who.map((k,i)=>`<g><path d="M-22 -4H22L17 14H-17Z" fill="${ROOF[i%5]}"/><circle cx="-10" cy="15" r="5" fill="#2a2148"/><circle cx="10" cy="15" r="5" fill="#2a2148"/>${put(art(k),-21,-42,.42)}</g>`).join('')+'</g>','class="fill" preserveAspectRatio="xMidYMid slice"');
  const p=$('cp'),T=p.getTotalLength(),C=[...$('cs').children];let s=60,v=210,was=0;say([SAY.go]);
  await new Promise(done=>loop(d=>{
    const a=p.getPointAtLength(Math.min(T,Math.max(0,s))),b=p.getPointAtLength(Math.min(T,Math.max(0,s)+4)),dy=b.y-a.y;v=Math.max(120,Math.min(430,v+dy*230*d));s+=v*d;
    if(dy>1.5&&was<=1.5)slide(900,220,.7);if(dy<-1.5&&was>=-1.5)slide(240,700,.6);was=dy;
    C.forEach((g,i)=>{const q=Math.max(0,s-i*46),x=p.getPointAtLength(Math.min(T,q)),y=p.getPointAtLength(Math.min(T,q+3)),r=Math.atan2(y.y-x.y,y.x-x.x)*57.3;g.setAttribute('transform',`translate(${x.x} ${x.y-16}) rotate(${Number.isFinite(r)?r:0} 0 16)`);g.style.opacity=q<=0?0:1});
    if(s-184>T){done();return false}}));
  win();
}

/* ---- 4 動物名牌：把名字的注音補好，掛到動物園 ---- */
G.tag={name:'動物名牌',en:'拼出動物的名字',bg:'#d9702f',n:3,start(){
  const lv=lvl(),F=found(),size=k=>ANI[k][1].length,a=F.filter(k=>!S.tags[k]),b=mix(F.filter(k=>S.tags[k]));
  let L=mix(a.sort((x,y)=>size(x)-size(y)).slice(0,6)).slice(0,this.n);L=[...L,...b].slice(0,this.n);if(L.length<this.n)L.push(...mix(Object.keys(THING)).slice(0,this.n-L.length));qn=0;const made=[];
  const next=async()=>{
    if(qn>=L.length)return win(made);steps(qn,L.length);const k=L[qn],[z,b]=ANI[k]||THING[k],B=b.split(' ').map(parts);busy=false;let m=0,h=0;
    const spot=B.flatMap((p,i)=>p.map((c,j)=>[i,j,c])),sy=spot.filter(x=>!TONE.includes(x[2]));
    const per=B.map((p,i)=>sy.filter(x=>x[0]===i)),holes=(lv<2?[pick(sy)].concat(lv&&per.length>1?[pick(sy)]:[]):lv<4?per.map(p=>pick(p)):lv<7?sy:spot).filter((x,i,q)=>q.indexOf(x)===i).sort((x,y)=>x[0]-y[0]||x[1]-y[1]);
    const cell=(i,j,c)=>{const n=holes.findIndex(x=>x[0]===i&&x[1]===j);return`<i class="${TONE.includes(c)?'to':''} ${n>=0?'ho':''}" ${n>=0?`data-n="${n}"`:''}>${n>=0?'':zc(c)}</i>`};
    stage.innerHTML=`<div class="tagv"><div class="who">${draw(k)}</div><div class="plate" id="pl"><s></s><s></s>${B.map((p,i)=>{const t=p.findIndex(c=>TONE.includes(c));return`<span class="ch ${p[t]==='˙'?'z5':''}"><b>${[...z][i]}</b><span class="zc"><span>${p.map((c,j)=>j===t?'':cell(i,j,c)).join('')}</span>${t>=0?cell(i,t,p[t]):''}</span></span>`}).join('')}</div></div>`;
    const mark=()=>stage.querySelectorAll('.ho').forEach(e=>e.classList.toggle('now',+e.dataset.n===h)),need=()=>holes[h][2],want=holes.map(x=>x[2]),Y=[...new Set(want.filter(c=>!TONE.includes(c)))].slice(0,8),T0=want.some(c=>TONE.includes(c))?[...TONE]:[];
    const size1=Math.max(Y.length+1,Math.min(8,4+(lv>1?1:0)));let g=0;while(Y.length<Math.min(9,size1)&&g++<50){const o=others(pick(Y),1,lv,Y.join(''))[0];if(o&&!Y.includes(o))Y.push(o)}
    keys([...mix(Y),...T0],async(v,el)=>{if(v!==need()){miss++;mixup(need(),v);oops();again(el,'shake');if(++m>1)again(tray.querySelector(`[data-v="${need()}"]`),'glow');return tell([voice(v),SAY.again,voice(need())])}
      m=0;know(v);tone([440+h*70]);const e=stage.querySelector(`[data-n="${h}"]`);e.innerHTML=zc(v);e.classList.add('ok');h++;mark();if(h<holes.length)return tell([voice(v)]);
      busy=true;const nw=ANI[k]&&!S.tags[k];if(ANI[k]){S.tags[k]=b;if(nw)made.push(k);save()}yay();again($('pl'),'swing');again(stage.querySelector('.who svg'),'jump');$('fx').innerHTML=confetti(12);await tell([z,nw?SAY.tagok:pick([SAY.yes,SAY.yes3])],5000);await wait(300);$('fx').innerHTML='';qn++;next()});
    mark();this.hint=()=>{again(tray.querySelector(`[data-v="${need()}"]`),'glow');tell([voice(need())])};
    ask(ANI[k]?'幫牠的名牌補上注音':'把名牌補上注音',[qn===0&&first()&&SAY.tag,z]);last=[z,...B.flat().map(voice)]};
  next()}};

/* ---- 烏雲怪：聽到哪個注音就打那顆泡泡。不會輸，牠靠太近只會打噴嚏飛回去 ---- */
let beat=null;
G.boss={name:'打敗烏雲怪',bg:'#1d1740',start(){
  const N=10,hard=Math.min(6,S.boss),B=5+(hard>1?1:0),W=stage.clientWidth,H=stage.clientHeight,sz=Math.min(74,W/4.8);let hp=N,c='',m=0,since=0,dn=0,stun=0,mode=0;busy=true;tray.innerHTML='';
  const known=SYM.filter(x=>ok(x)),P=known.length>7?known:pool();
  stage.innerHTML=`<div class="night" id="nt">${range(16).map(()=>`<i style="left:${R(100)}%;top:${R(60)}%"></i>`).join('')}</div><div class="foe" id="foe">${svg('0 0 108 84',cloud())}</div><div class="roofs">${svg('0 0 360 60',range(7).map(i=>`<path d="M${i*54-8} 60V32L${i*54+19} 8L${i*54+46} 32V60Z" fill="${i%2?'#3b3362':'#4d4478'}"/><rect x="${i*54+11}" y="36" width="16" height="16" rx="3" fill="#ffc845"/>`).join(''),'preserveAspectRatio="none"')}</div><div id="bb"></div>`;
  const foe=$('foe'),nt=$('nt'),face1=x=>{if(mode!==x){mode=x;foe.innerHTML=svg('0 0 108 84',cloud(x))}};
  const bar=()=>{$('steps').innerHTML=range(N).map(k=>`<i class="${k<N-hp?'on':''}"></i>`).join('')};
  const bs=range(B).map(i=>{const e=document.createElement('button');e.className='bub';e.style.width=e.style.height=sz+'px';$('bb').append(e);return{e,x:R(W-sz),y:H*.42+R(H*.34),vx:(R(2)?1:-1)*(38+R(26)),vy:(R(2)?1:-1)*(26+R(22))}});
  const deal=()=>{c=choose(P.filter(x=>x!==c),1)[0];const L=mix([c,...others(c,B-1,1+hard)]);bs.forEach((b,i)=>{b.c=L[i];b.e.textContent=L[i];b.e.setAttribute('aria-label',L[i]);b.e.classList.remove('glow','bad')});m=0;since=0;last=[c]};
  this.hint=()=>{const b=bs.find(b=>b.c===c);b&&again(b.e,'glow');tell([c])};
  $('bb').onpointerdown=e=>{const b=bs.find(b=>b.e===e.target);if(!b||busy)return;
    if(b.c!==c){mixup(c,b.c);again(b.e,'bad');oops();if(++m>1)again(bs.find(x=>x.c===c).e,'glow');return tell([c])}
    know(c);hp--;busy=true;const z=document.createElement('i');z.className='bolt';stage.append(z);const f=foe.getBoundingClientRect(),s=stage.getBoundingClientRect(),tx=f.left-s.left+f.width/2,ty=f.top-s.top+f.height/2,x0=b.x+sz/2,y0=b.y+sz/2;slide(500,1300,.25,'sawtooth',.05);
    z.animate([{transform:`translate(${x0}px,${y0}px) scale(.6)`},{transform:`translate(${tx}px,${ty}px) scale(1.6)`}],{duration:260,easing:'ease-in'}).onfinish=()=>{z.remove();if(cur!=='boss')return;slide(180,50,.35,'square',.09);again(foe,'hurt');again(nt,'flash');again(stage,'quake');dn=Math.max(0,dn-.3);stun=.5;bar();
      if(hp<=0)return fall();if(hp===6||hp===3){face1(1);tell([hp===3?SAY.rage:SAY.fast],2500).then(()=>{deal();busy=false;tell([c])})}else{deal();busy=false;tell([c])}}};
  const fall=async()=>{busy=true;beatStop();face1(2);bs.forEach(b=>b.e.remove());foe.classList.add('away');slide(900,120,1.2);$('fx').innerHTML=confetti(40);await wait(700);yay();await tell([SAY.flee],5000);S.boss++;S.en=0;win(null,true)};
  bar();
  loop(d=>{if(hp<=0)return false;const sp=1+(N-hp)*.05+hard*.08;
    if(!busy){since+=d;dn+=d*(.045+hard*.006)*(hp<=3?1.5:1);if(since>7){since=0;const b=bs.find(b=>b.c===c);again(b.e,'glow');tell([c])}}
    stun-=d;if(dn>1){dn=.15;again(foe,'sneeze');slide(300,1100,.4);tell([SAY.achoo,c])}
    foe.style.transform=`translate(${W/2-foe.offsetWidth/2+Math.sin(performance.now()/800)*W*.16}px,${dn*H*.3}px)`;
    for(const b of bs){b.x+=b.vx*d*sp;b.y+=b.vy*d*sp;if(b.x<0||b.x>W-sz){b.vx*=-1;b.x=Math.max(0,Math.min(W-sz,b.x))}if(b.y<H*.4||b.y>H-sz-34){b.vy*=-1;b.y=Math.max(H*.4,Math.min(H-sz-34,b.y))}
      for(const q of bs)if(q!==b){const dx=b.x-q.x,dy=b.y-q.y,r=Math.hypot(dx,dy)||1;if(r<sz*1.04){const k=(sz*1.04-r)/2;b.x+=dx/r*k;b.y+=dy/r*k;q.x-=dx/r*k;q.y-=dy/r*k;if((b.vx-q.vx)*dx+(b.vy-q.vy)*dy<0){[b.vx,q.vx]=[q.vx,b.vx];[b.vy,q.vy]=[q.vy,b.vy]}}}
      b.e.style.transform=`translate(${b.x}px,${b.y}px)`}});
  (async()=>{$('ask').innerHTML='聽到哪個注音，就打那顆泡泡！';slide(90,60,1,'sawtooth',.08);const c0=c;deal();const l=[SAY.boss];await tell(l,5000);busy=false;beatGo();tell([c])})();
}};
/* 打怪時很小聲的鼓點，說話時更小聲 */
function beatGo(){beatStop();let i=0;beat=setInterval(()=>{if(!S.sound||document.hidden)return;const n=[65,0,65,65,82,0,65,98][i++%8];if(n)tone([n],'square',.1,talking?.012:.04)},210)}
function beatStop(){clearInterval(beat);beat=null}

/* 過關卡片 */
async function win(made,boss){
  busy=true;yay();const g=boss?S.boss:0;S.stars++;if(!boss){S.en=Math.min(FUEL,(S.en||0)+1);const q=G[cur].n;if(miss<=q)S.lv[cur]=lvl()+1}const nw=[...new Set(fresh)],all=nw.length&&litN()===SYM.length;fresh=[];save();await wait(500);
  const ready=S.en>=FUEL,gf=boss&&g<=GIFT.length?GIFT[g-1]:null,X=$('over');
  X.innerHTML=confetti(boss?40:22)+`<div class="card">${gf?`<div class="gf play">${svg('0 0 100 100',gf[1])}</div><h2 id="oT">小鎮有${gf[0]}了！</h2>`:`${nw.length||made?.length?'':draw(pick(found()))}<h2 id="oT">${boss?'烏雲怪逃走了！':pick(['太棒了！','過關了！','好厲害！'])}</h2>`}
   ${nw.length?`<p>${all?'整個小鎮都亮了！':`${nw.length} 間房子亮燈了`}</p><div class="nh">${nw.map((c,i)=>hut(c,{on:true,r:i})).join('')}</div>`:''}${made?.length?`<p>新名牌會掛在英文小島的動物園</p><div class="nh">${made.map(k=>draw(k)).join('')}</div>`:''}
   <p>你有 ${S.stars} 顆星</p>${boss?'':`<div class="fu"><span>${range(FUEL).map(i=>`<i class="${i<S.en?'on':''}">${svg('0 0 24 24','<path d="M14 1L4 14H11L9 23L20 9H13Z"/>')}</i>`).join('')}</span><b>${ready?'能量滿了！':`再 ${FUEL-S.en} 格能量，打烏雲怪`}</b></div>`}
   <div class="col">${boss?'<button class="big" id="wT">回小鎮看看</button>':ready?'<button class="big" id="wB">去打烏雲怪</button><button class="big soft" id="wT">回小鎮</button>':'<button class="big" id="wN">再玩一次</button><button class="big soft" id="wT">回小鎮</button>'}</div></div>`;
  X.hidden=false;const on=(i,f)=>{if($(i))$(i).onclick=()=>{tap();f()}};on('wN',begin);on('wB',()=>{location.hash='boss'});on('wT',()=>{show1=gf?{g:g-1}:nw.length?{c:nw}:null;location.hash='home'});X.querySelector('.big').focus({preventScroll:true});
  say(all?[SAY.all]:boss?[gf?SAY.gift:SAY.g2]:[nw.length?SAY.lit:pick([SAY.g1,SAY.g2,SAY.g3]),...nw.slice(0,3),ready&&SAY.ready]);
}
function begin(){tok++;busy=false;miss=0;fresh=[];beatStop();$('over').hidden=true;$('fx').innerHTML='';tray.innerHTML='';tray.onclick=stage.onclick=null;$('ttl').innerHTML=`${G[cur].name}${cur==='boss'?'':`<small>第 ${lvl()+1} 關</small>`}`;G[cur].start()}
let show1=null;
