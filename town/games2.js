/* 後四款：雙胞胎、聲調雲霄飛車、手指描描、親子猜猜 */
const srt=g=>[...g].sort().join('');

/* ---- 5 雙胞胎：聽到誰的名字，就把點心丟給誰。平常搞混的那一對會先出現 ---- */
const TW=['ㄅㄆ','ㄉㄊ','ㄍㄎ','ㄐㄑ','ㄋㄌ','ㄈㄏ','ㄖㄌ','ㄓㄗ','ㄔㄘ','ㄕㄙ','ㄧㄩ','ㄛㄡ','ㄝㄟ','ㄞㄟ','ㄜㄦ','ㄢㄤ','ㄣㄥ'].map(srt);
const twin=(c,i)=>svg('0 0 120 132',`<path d="${i?'M30 26L22 4L46 18M90 26L98 4L74 18':'M44 20Q40 2 28 6M76 20Q80 2 92 6'}" fill="${i?'#35b5c9':'none'}" stroke="${i?'#35b5c9':'#ffc845'}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/><path d="M60 14C96 14 110 44 110 80Q110 124 60 124T10 80C10 44 24 14 60 14Z" fill="${i?'#35b5c9':'#ffc845'}"/><circle cx="42" cy="42" r="10" fill="#fff"/><circle cx="78" cy="42" r="10" fill="#fff"/><circle cx="44" cy="44" r="5" fill="#2a2148"/><circle cx="76" cy="44" r="5" fill="#2a2148"/><ellipse class="mo" cx="60" cy="63" rx="15" ry="6" fill="#a3203f"/><circle cx="60" cy="98" r="23" fill="#fff"/><text x="60" y="110" text-anchor="middle" font-size="34" fill="#2a2148">${c}</text>`);
G.twin={name:'雙胞胎',en:'分清楚很像的注音',bg:'#b8407a',n:4,start(){
  const lv=lvl(),np=lv<3?1:2,per=np>1?5:7,my=Object.entries(S.mx||{}).filter(x=>x[1]>1&&TW.includes(x[0])).sort((a,b)=>b[1]-a[1]).map(x=>x[0]);
  const L=[...new Set([...my.slice(0,1),TW[lv%TW.length],...mix(TW.slice(0,lv+1))])].slice(0,np);let pi=0;qn=0;
  const pair=async()=>{
    if(pi>=L.length)return win();const P=mix([...L[pi]]),k=L[pi];busy=true;let bad0=0,side=0;const Q=mix(range(per).map(i=>P[i%2])),fed=[0,0];qn=0;
    stage.innerHTML=`<div class="twins" id="tw">${P.map((c,i)=>`<button class="mon m${i}" data-m="${c}" aria-label="${c}">${twin(c,i)}</button>`).join('')}</div><div class="food" id="fd"></div>`;const E=[...stage.querySelectorAll('.mon')],fd=$('fd');
    const seat=()=>E.forEach((e,i)=>{e.style.left=(i^side)?'50%':'0';e.firstChild.style.scale=.84+fed[i]*.05});seat();
    $('ask').innerHTML='聽到誰，就把點心給誰';steps(pi*per,L.length*per);if(first()&&pi===0)await tell([SAY.twin],7000);
    for(const i of side?[1,0]:[0,1]){again(E[i],'hop');await tell([P[i]],2500);await wait(150)}
    const next=async()=>{
      if(qn>=Q.length){busy=true;if(!bad0&&S.mx[k])S.mx[k]=Math.max(0,S.mx[k]-2);fd.innerHTML='';E.forEach(e=>again(e,'hop'));slide(120,60,.6,'square',.07);$('fx').innerHTML=confetti(18);await tell([SAY.full],3500);await wait(200);$('fx').innerHTML='';pi++;return pair()}
      steps(pi*per+qn,L.length*per);const c=Q[qn];let m=0;fd.innerHTML=draw(pick(['cookie','apple','banana','strawberry','cake','carrot']));again(fd,'pop');
      if(lv>1&&qn&&qn%2===0){side^=1;seat();slide(300,600,.3);await wait(450)}
      busy=false;last=[c];tell([c]);
      this.hint=()=>{again(E[P.indexOf(c)],'glow');tell([c])};
      $('tw').onclick=async e=>{const b=e.target.closest('.mon');if(!b||busy)return;busy=true;const h=b.dataset.m,i=P.indexOf(h);slide(400,800,.2);
        const f=fd.getBoundingClientRect(),r=b.getBoundingClientRect(),to=`translate(${r.left+r.width/2-f.left-f.width/2}px,${r.top+r.height*.5-f.top-f.height/2}px) scale(.35) rotate(200deg)`;b.classList.add('eat');
        await new Promise(k=>{const a=fd.animate([{transform:'none'},{transform:to}],{duration:300,easing:'ease-in',fill:'forwards'});a.onfinish=()=>{k(a)}}).then(a=>{if(h===c)fd.innerHTML='';a.cancel()});b.classList.remove('eat');
        if(h!==c){miss++;bad0++;mixup(c,h);again(b,'shake');again(fd,'pop');slide(500,160,.3,'sawtooth',.06);if(++m>1)again(E[P.indexOf(c)],'glow');await tell(m>1?[c]:[SAY.yuck,h,SAY.again,c],m>1?2500:7000);busy=false;return}
        know(c);fed[i]++;seat();again(b,'hop');good();await wait(380);qn++;next()}};
    next()};
  pair()}};

/* ---- 6 聲調雲霄飛車：聽聲調選軌道，最後坐上自己蓋的雲霄飛車 ---- */
const TK=['M10 40H90','M10 62C40 62 56 18 90 18','M10 24C30 24 32 64 50 64S70 24 90 24','M10 16C44 16 58 64 90 64'],TNAME=['一聲','二聲','三聲','四聲'],toneOf=b=>Math.max(0,' ˊˇˋ'.indexOf([...b].find(c=>TONE.includes(c))||' '));
const sing=t=>[()=>slide(440,440,.5,'triangle'),()=>slide(290,480,.5,'triangle'),()=>{slide(330,200,.28,'triangle');setTimeout(()=>slide(200,360,.3,'triangle'),260)},()=>slide(520,210,.42,'triangle')][t]();
G.tone={name:'聲調雲霄飛車',en:'聽聲調選軌道',bg:'#2b62b8',n:6,start(){
  const lv=lvl(),C=lv<1?[0,3]:lv<2?[1,3]:lv<3?[0,1,3]:[0,1,2,3],one=t=>({k:t[0].slice(2),z:t[1],b:[t[2]],i:0}),T1=mix(TRAIN).map(one),L=[];
  const add=t=>{const x=T1.find(x=>toneOf(x.b[0])===t&&!L.includes(x));if(x)L.push(x)};
  if(lv<5)mix([...C,...C,...C,...C].slice(0,6)).forEach(add);
  else{const W=mix(things()).filter(x=>[...x[1]].length===2&&!x[2].includes('˙')&&!/ˇ.*ˇ/.test(x[2])).slice(0,3);for(const x of W)for(const i of[0,1])L.push({k:x[0],z:x[1],b:x[2].split(' '),i});add(2)}
  qn=0;const next=async()=>{
    if(qn>=L.length){busy=true;return ride(L.map(x=>toneOf(x.b[x.i])),[...new Set(L.map(x=>x.k))].slice(0,5))}
    steps(qn,L.length);const x=L[qn],t=toneOf(x.b[x.i]);let m=0;busy=false;
    stage.innerHTML=`<div class="tv"><div class="mini">${svg(`0 0 ${L.length*100} 80`,L.map((y,i)=>`<path d="${i<qn?TK[toneOf(y.b[y.i])]:'M10 40H90'}" transform="translate(${i*100})" fill="none" stroke="${i<qn?'#ffc845':'#ffffff40'}" stroke-width="${i<qn?9:6}" ${i<qn?'':'stroke-dasharray="2 14"'} stroke-linecap="round"/>`).join(''))}</div><div class="tp">${draw(x.k)}</div><div class="tw2">${[...x.z].map((c,i)=>`<span class="${i===x.i?'on':''}">${c}<em>${i<x.i?zy(x.b[i]):`<span class="zy"><span>${[...x.b[i]].filter(c=>!TONE.includes(c)).map(c=>`<i>${c}</i>`).join('')}</span><em class="q">${i===x.i?'?':''}</em></span>`}</em></span>`).join('')}</div></div>`;
    tray.innerHTML=`<div class="row trks">${C.map(i=>`<button class="trk" data-t="${i}" aria-label="${TNAME[i]}">${svg('0 0 100 80',`<path d="${TK[i]}" fill="none" stroke="#2b62b8" stroke-width="9" stroke-linecap="round"/><g class="cart"><path d="M-13 -20H13L10 -6H-10Z" fill="#e8432e"/><circle cx="-6" cy="-5" r="4" fill="#2a2148"/><circle cx="6" cy="-5" r="4" fill="#2a2148"/></g>`)}<b>${TNAME[i]}</b></button>`).join('')}</div>`;
    tray.querySelectorAll('.cart').forEach((g,i)=>g.setAttribute('transform',`translate(10 ${[40,62,24,16][C[i]]})`));
    const run=async b=>{const p=b.querySelector('path'),g=b.querySelector('.cart'),n=p.getTotalLength();let s=0;await new Promise(r=>loop(d=>{s+=d*n/.55;const a=p.getPointAtLength(Math.min(n,s)),q=p.getPointAtLength(Math.min(n,s+2)),w=Math.atan2(q.y-a.y,q.x-a.x)*57.3;g.setAttribute('transform',`translate(${a.x} ${a.y}) rotate(${s<n-2?w:0})`);if(s>=n){r();return false}}))};
    tray.onclick=async e=>{const b=e.target.closest('.trk');if(!b||busy)return;busy=true;const h=+b.dataset.t;sing(h);await run(b);
      if(h!==t){miss++;again(b,'shake');slide(260,700,.3);if(++m>1)again(tray.querySelector(`[data-t="${t}"]`),'glow');await tell([[SAY.t1,SAY.t2,SAY.t3,SAY.t4][h],SAY.again,x.z],6000);busy=false;return}
      good();const w=stage.querySelector('.tw2 .on em');w.innerHTML=zy(x.b[x.i]);again(w,'pop');again(stage.querySelector('.tp'),'hop');await tell([[SAY.t1,SAY.t2,SAY.t3,SAY.t4][t]],3500);await wait(200);qn++;next()};
    this.hint=()=>{sing(t);again(tray.querySelector(`[data-t="${t}"]`),'glow')};
    ask(x.b.length>1?`<b class="wd">${[...x.z][x.i]}</b>是哪一種聲音？`:`<b class="wd">${x.z}</b>是哪一種聲音？`,[qn===0&&first()&&SAY.tone,x.z]);last=[x.z]};
  next()}};
/* 用選到的聲調排出整條軌道，最後加一個大迴圈 */
async function ride(ts,who){
  steps(9,ts.length);tray.innerHTML='';stage.onclick=null;$('ask').innerHTML='<b class="wd">出發！</b>這是你蓋的雲霄飛車';
  let y=230,x=-80,d=`M${x} ${y}h240`;x+=240;const go=(s,w,h)=>{d+=s;x+=w;y+=h};
  for(const t of ts){if(t===1&&y<150)go('c60 0 70 130 130 130',130,130);if(t===3&&y>250)go('c60 0 70 -140 130 -140',130,-140);if(t===2&&y>280)go('c60 0 70 -120 130 -120',130,-120);
    if(t===0)go('h130',130,0);if(t===1)go('c60 0 80 -100 140 -100',140,-100);if(t===2)go('c40 0 45 95 80 95s40 -95 80 -95',160,0);if(t===3)go('c60 0 70 120 130 120',130,120)}
  if(y<250)go(`c60 0 70 ${280-y} 130 ${280-y}`,130,280-y);d+='h90a82 82 0 1 0 -1 0h420';const flat=x+90;
  stage.innerHTML=svg('0 0 360 420','<g id="far">'+range(12).map(i=>`<circle cx="${i*70}" cy="${30+(i*53)%90}" r="${2+i%3}" fill="#fff" opacity=".7"/>`).join('')+range(10).map(i=>`<ellipse cx="${i*150}" cy="425" rx="120" ry="${50+i%3*22}" fill="#1f4c93"/>`).join('')+`</g><g id="wd"><g id="pil" stroke="#ffffff55" stroke-width="4"></g><path id="cp" d="${d}" fill="none" stroke="#fff6e0" stroke-width="10"/><path d="${d}" fill="none" stroke="#e8432e" stroke-width="4"/><g id="cs">`+who.map((k,i)=>`<g><path d="M-22 -4H22L17 14H-17Z" fill="${ROOF[i%5]}"/><circle cx="-10" cy="15" r="5" fill="#2a2148"/><circle cx="10" cy="15" r="5" fill="#2a2148"/>${put(art(k),-21,-42,.42)}</g>`).join('')+'</g></g>','class="fill" preserveAspectRatio="xMidYMid slice"');
  const p=$('cp'),T=p.getTotalLength(),C=[...$('cs').children],far=$('far'),wd=$('wd');let s=200,v=150,was=0,h='';
  for(let q=20;q<T;q+=60){const a=p.getPointAtLength(q);if(a.x<flat-10||a.x>flat+90)h+=`<path d="M${a.x} ${a.y}V430"/>`}$('pil').innerHTML=h;
  const pose=()=>{C.forEach((g,i)=>{const q=Math.max(0,Math.min(T-4,s-i*46)),a=p.getPointAtLength(q),b=p.getPointAtLength(q+3);g.setAttribute('transform',`translate(${a.x} ${a.y}) rotate(${Math.atan2(b.y-a.y,b.x-a.x)*57.3}) translate(0 -18)`)});const a=p.getPointAtLength(Math.min(T,s));wd.setAttribute('transform',`translate(${190-a.x} 0)`);far.setAttribute('transform',`translate(${-a.x*.16} 0)`);return a};
  pose();await tell([SAY.ride],4500);chug();await wait(300);
  await new Promise(done=>loop(d=>{const a=pose(),b=p.getPointAtLength(Math.min(T,s+4)),dy=b.y-a.y;v=Math.max(230,Math.min(560,v+dy*260*d+(v<330?160:-60)*d));s+=v*d;
    if(dy>1.6&&was<=1.6)slide(950,220,.6);if(dy<-1.6&&was>=-1.6)slide(240,760,.55);was=dy;if(s>T-190){done();return false}}));
  $('fx').innerHTML=confetti(30);yay();await wait(500);$('fx').innerHTML='';win()}

/* ---- 7 手指描描：照筆順畫出光，招牌亮起來 ---- */
const walk=s=>{const o=[];for(let i=2;i<s.length;i+=2){const x=s[i-2],y=s[i-1],n=Math.max(1,Math.round(Math.hypot(s[i]-x,s[i+1]-y)/2));for(let j=o.length?1:0;j<=n;j++)o.push([x+(s[i]-x)*j/n,y+(s[i+1]-y)*j/n])}return o},line=P=>'M'+P.map(p=>p.map(v=>+v.toFixed(1)).join(' ')).join('L');
const NEON=['#ffc845','#ff8fb0','#7fe3ee','#b9f27c'];
G.trace={name:'手指描描',en:'用手指寫注音',bg:'#1f7f8c',n:4,start(){
  const lv=lvl(),L=choose(pool(),this.n).sort((a,b)=>INKS[a].length-INKS[b].length);qn=0;stage.onclick=null;tray.innerHTML='';
  const next=async()=>{
    if(qn>=L.length)return win();steps(qn,L.length);const c=L[qn],K=INKS[c].map(walk),free=lv>3&&qn>1;let si=0,h=0,down=false,idle=0,gh=-1,note=0;busy=false;
    stage.innerHTML=`<div class="sign" id="sg">${svg('-12 -10 124 122',`<rect x="-9" y="-7" width="118" height="116" rx="16" fill="#2a2148" stroke="#ffc845" stroke-width="3"/><g class="blb">${range(24).map(i=>{const q=i%6*19+2,e=i/6|0;return`<circle cx="${e===0?q+1:e===1?109:e===2?q+1:-9}" cy="${e===0?-7:e===2?109:q}" r="2.600"/>`}).join('')}</g>${K.map(P=>`<path d="${line(P)}" class="ch0" ${free?'opacity=".09"':''}/>`).join('')}<path id="gd" class="gd"/>${K.map((P,i)=>`<path id="k${i}" class="ink" stroke="${NEON[i%4]}"/>`).join('')}<circle id="gt" r="6" class="gt" opacity="0"/><g id="st" class="std"><circle r="9"/><text y="4.500" text-anchor="middle" font-size="13"></text></g><g id="sl"></g>`)}</div>`;
    const sv=stage.querySelector('svg'),st=$('st'),gd=$('gd'),gt=$('gt');
    const show=()=>{const P=K[si];if(!P){st.style.display='none';gd.setAttribute('d','');return}st.setAttribute('transform',`translate(${P[h][0]} ${P[h][1]})`);st.lastChild.textContent=si+1;st.style.opacity=free&&idle<3?0:1;gd.setAttribute('d',free&&idle<3?'':line(P.slice(h).length>1?P.slice(h):[P[h],P[h]]));$('k'+si).setAttribute('d',h?line(P.slice(0,h+1)):'')};show();
    const at=e=>{const m=sv.getScreenCTM().inverse(),q=new DOMPoint(e.clientX,e.clientY).matrixTransform(m);return[q.x,q.y]};
    const move=async e=>{if(!down||busy||si>=K.length)return;const[x,y]=at(e),P=K[si],tol=h?14:18;let b=-1,bd=tol;for(let j=h;j<=Math.min(P.length-1,h+9);j++){const r=Math.hypot(P[j][0]-x,P[j][1]-y);if(r<=bd){bd=r;b=j}}
      if(b>h){h=b;idle=0;gh=-1;gt.setAttribute('opacity',0);if(h-note>4||h<note){note=h;tone([392*2**([0,2,4,7,9,12,14,16][Math.min(7,h/P.length*8|0)]/12)],'sine',.1,.06)}}
      if(h>=P.length-3){$('k'+si).setAttribute('d',line(P));si++;h=0;note=0;down=false;idle=0;good();if(si>=K.length){show();return done()}}show()};
    sv.onpointerdown=e=>{e.preventDefault();down=true;try{sv.setPointerCapture(e.pointerId)}catch(_){}move(e)};sv.onpointermove=e=>{for(const q of e.getCoalescedEvents?.().length?e.getCoalescedEvents():[e])move(q)};sv.onpointerup=sv.onpointercancel=()=>{down=false};
    const done=async()=>{busy=true;know(c);$('sg').classList.add('lit');yay();$('fx').innerHTML=confetti(12);
      /* 動物順著筆畫溜滑梯 */
      const A=K.flat(),g=$('sl');g.innerHTML=put(art(pick(found())),-13,-22,.26);let q=0;slide(900,260,1.1,'triangle',.06);const go=new Promise(r=>loop(d=>{q+=d*A.length/1.7;const a=A[Math.min(A.length-1,q|0)];g.setAttribute('transform',`translate(${a[0]} ${a[1]})`);if(q>=A.length){r();return false}}));
      await Promise.all([go,tell([SAY.traced,c],4500)]);await wait(250);$('fx').innerHTML='';qn++;next()};
    /* 停太久就有光點帶路 */
    loop(d=>{if(!gt.isConnected||busy||si>=K.length)return false;if(!down)idle+=d;else idle+=d*.6;if(free&&idle>3&&idle-d<=3)show();if(idle>(lv?3.5:1.2)&&gh<0)gh=h;if(gh>=0){gh+=d*26;const P=K[si],a=P[Math.min(P.length-1,gh|0)];gt.setAttribute('opacity',.95);gt.setAttribute('cx',a[0]);gt.setAttribute('cy',a[1]);if(gh>P.length+8)gh=h}});
    this.hint=()=>{idle=9;gh=h;show();tell([c])};
    ask(free?`畫畫看<b class="wd">${c}</b>`:'從圓點開始，跟著線畫',[qn===0&&first()&&SAY.trace,free&&qn===2&&SAY.mem,c]);last=[c]};
  next()}};

/* ---- 8 親子猜猜：背上寫字、演動物、家裡尋寶 ---- */
const HUNT={'ㄅ':'杯子、冰箱、餅乾','ㄇ':'帽子、毛巾、門','ㄈ':'飯碗、風扇、房間','ㄉ':'電視、燈、袋子','ㄊ':'拖鞋、湯匙、糖果','ㄍ':'鍋子、櫃子','ㄎ':'筷子、褲子','ㄏ':'花、盒子、火車玩具','ㄐ':'剪刀、鏡子、積木','ㄑ':'球、鉛筆、裙子','ㄒ':'鞋子、箱子、洗手臺','ㄓ':'桌子、枕頭、紙','ㄔ':'床、窗戶、車子','ㄕ':'書、手機、水','ㄧ':'椅子、衣服、牙刷','ㄨ':'襪子、碗、娃娃'};
G.duo={name:'親子猜猜',en:'爸媽一起玩',bg:'#c4552d',n:5,start(){
  const lv=lvl(),U=mix(pool()),H=mix(Object.keys(HUNT).filter(c=>pool().includes(c))),F=mix(found());while(F.length<4)F.push(...mix(['cat','dog','lion','elephant','chick','frog','penguin'].filter(k=>BEAST[k]&&!F.includes(k))));let fi=0;qn=0;const L=['back','act','back','act','hunt'];
  const btn=(t,f,x='')=>{tray.innerHTML=`<div class="row"><button class="big ${x}" id="dB">${t}</button></div>`;$('dB').onclick=()=>{if(busy)return;tap();f()}};
  const secret=(pic,said,todo)=>{let seen=false;stage.innerHTML=`<div class="duo"><button class="peek" id="pk"><span class="lid">${svg('0 0 100 100','<path d="M8 50Q50 8 92 50Q50 92 8 50Z" fill="#fff"/><circle cx="50" cy="50" r="17" fill="#2a2148"/><circle cx="56" cy="44" r="5" fill="#fff"/><path d="M14 86L86 14" stroke="#e8432e" stroke-width="9" stroke-linecap="round"/>')}<b>按住偷看</b></span><span class="sec">${pic}</span></button><p>只有拿手機的人可以看</p></div>`;btn(todo[0],todo[1]);$('dB').disabled=true;
    const k=$('pk'),on=()=>{k.classList.add('open');if(!seen){seen=true;$('dB').disabled=false}},off=()=>k.classList.remove('open');k.onpointerdown=e=>{e.preventDefault();on()};k.onpointerup=k.onpointerleave=k.onpointercancel=off;k.onkeydown=e=>{if(e.key===' '||e.key==='Enter'){e.preventDefault();on()}};k.onkeyup=off;k.oncontextmenu=e=>e.preventDefault();
    this.hint=()=>{again(k,'glow');tell(said)};last=said};
  const guess=(opts,ans,html,said,back)=>{let m=0;stage.innerHTML=`<div class="gs">${opts.map((o,i)=>`<button data-o="${o}">${html(o,i)}</button>`).join('')}</div>`;busy=false;btn(back[0],back[1],'soft');last=said;
    this.hint=()=>{again(stage.querySelector(`[data-o="${ans}"]`),'glow')};
    stage.onclick=async e=>{const b=e.target.closest('[data-o]');if(!b||busy)return;if(b.dataset.o!==ans){oops();again(b,'shake');b.classList.add('out');if(++m>1)again(stage.querySelector(`[data-o="${ans}"]`),'glow');return}
      busy=true;stage.onclick=null;tray.innerHTML='';yay();again(b,'hop');$('fx').innerHTML=confetti(18);const v=ans in BEAST?ANI[ans][0]:ans;if(!(ans in BEAST))know(ans);await tell([SAY.yes2,v,qn<L.length-2&&SAY.swap],6500);await wait(250);$('fx').innerHTML='';qn++;next()}};
  const next=()=>{
    if(qn>=L.length)return end();steps(qn,L.length);busy=false;stage.onclick=null;const t=L[qn],who=qn%4<2?'大人':'小朋友';
    if(t==='back'){const c=U.pop(),O=mix([c,...others(c,3,lv)]),l=[SAY.back];const a=()=>{ask(`<b class="wd">${who}</b>拿手機，寫在對方背上`,l);secret(`<span class="big1">${svg('-6 -6 112 112',INKS[c].map((s,i)=>`<path d="${line(walk(s))}" fill="none" stroke="${NEON[i%4]}" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/>`).join(''))}</span>`,l,['寫好了，換他猜',()=>{ask('剛剛寫的是哪一個？',[SAY.backq]);guess(O,c,(o,i)=>hut(o,{on:true,r:i}),[SAY.backq],['再寫一次',a])}])};a()}
    else if(t==='act'){const k=F[fi++%F.length],O=mix([k,...mix(F.filter(x=>x!==k)).slice(0,3)]),l=[SAY.act];const a=()=>{ask(`<b class="wd">${who}</b>拿手機，演給對方看`,l);secret(`${draw(k)}<b>${ANI[k][0]}</b>`,l,['演好了，換他猜',()=>{ask('剛剛演的是誰？',[SAY.actq]);guess(O,k,o=>`<span class="ap">${draw(o)}</span><span class="rw">${ruby(...ANI[o])}</span>`,[SAY.actq],['再演一次',a])}])};a()}
    else hunt()};
  const hunt=()=>{const c=H[0]||'ㄅ';let T=60,run=true,tk=60;tray.innerHTML='';
    stage.innerHTML=`<div class="duo"><div class="clk">${svg('0 0 120 120','<circle cx="60" cy="60" r="52" fill="#fff6e0" stroke="#2a214833" stroke-width="12"/><circle id="ck" cx="60" cy="60" r="52" fill="none" stroke="#ffc845" stroke-width="12" stroke-dasharray="327" transform="rotate(-90 60 60)" stroke-linecap="round"/>'+`<text x="60" y="80" text-anchor="middle" font-size="58" fill="#2a2148">${c}</text>`)}</div><p id="ex">一起找開頭是<b> ${c} </b>的東西</p></div>`;
    const ex=()=>{$('ex').textContent='例如：'+HUNT[c]};this.hint=()=>{ex();tell([c])};
    ask('<b class="wd">尋寶時間</b>一起去找！',[SAY.hunt,c]);last=[SAY.hunt,c];btn('找到了！',async()=>{run=false;busy=true;tray.innerHTML='';ex();yay();$('fx').innerHTML=confetti(24);await tell([SAY.got,c],5000);$('fx').innerHTML='';qn++;next()});
    loop(d=>{if(!run||!$('ck'))return false;T-=d;if(T<=0){ex();T=60;tk=60;tone([660,660,880])}else if(T<10&&T<tk-1){tk=T;tone([700],'square',.1,.04)}$('ck').setAttribute('stroke-dashoffset',327*(1-T/60))})};
  const end=async()=>{busy=true;await tell([SAY.duo],3500);win()};
  next()}};
