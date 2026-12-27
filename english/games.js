/* 三款遊戲。每款：start() 出一題、hint() 給提示。答錯不扣分，會照孩子做的事演給他看。 */
const G={};
const scene=(vb,s)=>{stage.innerHTML=svg(vb,s,'preserveAspectRatio="xMidYMid meet"')};
const tier=(...t)=>t.filter(x=>x[0]<=lv()).pop().slice(1);
const steps=(i,n)=>{$('steps').innerHTML=range(n).map(k=>`<i class="${k<i?'on':k===i?'now':''}"></i>`).join('')};
const onTap=f=>{const go=e=>{const b=e.target.closest('[data-k]');if(b&&stage.contains(b)&&!busy)f(b.dataset.k,b)};stage.onclick=go;stage.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();go(e)}}};
const hit=(k,x,y,s,label,cls='')=>`<g transform="translate(${x} ${y})"><g class="hit ${cls}" data-k="${k}" role="button" tabindex="0" aria-label="${label}">${s}</g></g>`;
const elK=k=>stage.querySelector(`[data-k="${k}"]`);

/* ---------- 魔法變變變 ---------- */
const kind=m=>COL.includes(m)?'c':SIZ.includes(m)?'s':'n';
G.magic={name:'魔法變變變',en:'Magic!',bg:'#7a5bd0',q:3,
 start(){const[na,nc,ns,nn,k]=tier([0,2,2,0,0,1],[2,3,3,0,0,1],[4,3,2,2,0,1],[7,3,2,2,2,1],[10,4,2,2,1,2],[13,4,3,2,1,2],[17,4,2,2,2,3]);this.k=k;this.i=0;
  this.an=choose(MA,na);this.st=Object.fromEntries(this.an.map(a=>[a,{}]));this.sel=null;
  this.wd=[...choose(COL,nc),...mix(SIZ).slice(0,ns),...choose(CNT,nn)];this.next()},
 next(){const has=(a,m)=>this.st[a][kind(m)]===m;const all=mix(this.an.flatMap(a=>this.wd.filter(m=>!same(a,m)&&!has(a,m)).map(m=>[a,m])));this.goal=[];
  const w=choose(this.an,this.an.length);all.sort((x,y)=>w.indexOf(x[0])-w.indexOf(y[0]));
  for(const g of all)if(this.goal.length<this.k&&!this.goal.some(h=>h[0]===g[0]&&(kind(h[1])===kind(g[1])||this.goal.length>1)))this.goal.push(g);
  steps(this.i,this.q);this.draw();this.wands();this.tell(lv()<2&&!this.i)},
 left(){return this.goal.filter(([a,m])=>this.st[a][kind(m)]!==m)},
 tell(rule){const g=this.left();ask(g.map(x=>T.make(...x)),g.map(x=>Z.make(...x)).join('，'),rule&&RULE.magic)},
 one(a){const s=this.st[a],k=s.s==='big'?1.32:s.s==='small'?.5:.92,n=s.n==='three'?3:s.n==='two'?2:1,p=paint(a,s.c),one=(x,y,z)=>put(p,x-50*z,y-54*z,z);
  return`<ellipse cy="${n>1?52:44*k+4}" rx="${n>1?66:44*k}" ry="9" fill="#2a2148" opacity=".25"/>`+(n===1?one(0,4,k):n===2?one(-36,10,k*.7)+one(36,10,k*.7):one(0,-24,k*.6)+one(-40,26,k*.6)+one(40,26,k*.6))},
 draw(cls=()=>''){const n=this.an.length,P=n===2?[[95,150],[265,170]]:n===3?[[95,80],[265,95],[180,235]]:[[92,85],[268,85],[92,245],[268,245]];
  scene('0 0 360 330',`<ellipse cx="180" cy="185" rx="300" ry="150" fill="#9a7ce6"/><ellipse cx="180" cy="200" rx="235" ry="112" fill="#b59cf0"/>${[[30,20],[330,30],[182,12],[14,310],[346,312]].map(([x,y])=>put(star,x-10,y-10,.5)).join('')}`+this.an.map((a,i)=>hit(a,...P[i],`<rect x="-80" y="-72" width="160" height="144" fill="transparent"/>${this.one(a)}`,a,cls(a))).join(''));
  onTap(a=>this.cast(a))},
 wands(){tray.innerHTML=`<div class="row tight">${this.wd.map(m=>`<button class="key" data-m="${m}" aria-label="${m}" aria-pressed="${m===this.sel}">${pic(m)}</button>`).join('')}</div>`;
  tray.querySelectorAll('.key').forEach(b=>b.onclick=()=>{if(busy)return;this.sel=b.dataset.m;this.wands();say([T.w(this.sel)])})},
 async cast(a){if(!this.sel){oops();tray.querySelectorAll('.key').forEach(b=>again(b,'glow'));return say([T.w(a)])}
  const m=this.sel,k=kind(m),want=this.left().some(g=>g[0]===a&&g[1]===m);busy=true;
  this.st[a][k]=this.st[a][k]===m&&!want?undefined:m;tone([400,600,900,1200],'sine',.06);this.draw(x=>x===a?'pop':'');const on=this.st[a][k]===m;
  if(want){know(a,m)}else if(on){miss++;this.left().filter(g=>g[0]===a||g[1]===m).slice(0,1).forEach(g=>dunno(g[0]===a?g[1]:g[0]))}
  await Promise.all([say(on?[T.is(a,m)]:[T.w(a)]),wait(700)]);
  if(!this.left().length){good();if(++this.i>=this.q){steps(this.q,this.q);return win()}await wait(250);busy=false;this.sel=null;return this.next()}
  busy=false;this.tell()},
 hint(){const g=this.left()[0];if(!g)return;this.sel=g[1];this.wands();this.draw(a=>a===g[0]?'glow':'');again(tray.querySelector(`[data-m="${g[1]}"]`),'glow');this.tell(true)}
};

/* ---------- 怪獸點餐 ---------- */
G.monster={name:'怪獸點餐',en:'Hungry Monster',bg:'#ff8a4c',q:3,
 start(){const[nf,mx,k]=tier([0,3,2,1],[2,4,3,1],[5,4,3,2],[9,6,4,2],[13,6,3,3],[17,8,4,3]);this.mx=mx;this.k=k;this.i=0;this.f=choose(FO,nf);this.next()},
 next(){this.mon={c:(this.i+R(3))%3,e:1+R(3),h:R(2),t:0};this.ord=choose(this.f,this.k).map(f=>[1+R(this.mx),f]);if(lv()<1&&!this.i)this.ord[0][0]=1;this.p=[];steps(this.i,this.q);this.draw();this.food();this.tell(lv()<2&&!this.i,!this.i)},
 tell(rule,hi){const o=this.ord;ask(o.map((x,i)=>i?T.and(...x):T.want(...x)),o.map(x=>Z.want(...x)).join('、'),rule&&RULE.monster,hi&&SAY.hun)},
 n(f){return this.p.filter(x=>x===f).length},
 draw(o={}){const p=this.p,n=p.length,w=Math.min(6,Math.max(4,Math.ceil(n/2)));
  scene('0 0 360 340',`<rect x="-2000" y="205" width="4400" height="900" fill="#c2552a"/><rect x="-2000" y="205" width="4400" height="14" fill="#8f3a1a"/><g class="${o.m||''}">${put(monster({...this.mon,t:o.open?1:0}),83,-2,1.94)}</g><rect x="-2000" y="205" width="4400" height="900" fill="#c2552a"/><rect x="-2000" y="205" width="4400" height="12" fill="#e87a45"/><ellipse cx="180" cy="284" rx="160" ry="50" fill="#8f3a1a" opacity=".5"/><ellipse cx="180" cy="274" rx="160" ry="50" fill="#fff"/><ellipse cx="180" cy="270" rx="128" ry="36" fill="#d6effb"/>`+
   (o.eat?'':p.map((f,i)=>{const row=n>w?(i>=w?1:0):0,c=row?i-w:i,m=n>w?(row?n-w:w):n;return hit(i,180+(c-(m-1)/2)*44,n>w?(row?285:243):264,`<circle r="22" fill="transparent"/>${put(PIC[f],-21,-21,.42)}`,f,i===o.pop?'pop':'')}).join('')));
  onTap(i=>{tap();this.p.splice(+i,1);this.draw()})},
 food(){tray.innerHTML=`<div class="row food">${this.f.map(f=>`<button class="key" data-f="${f}" aria-label="${f}">${pic(f)}</button>`).join('')}</div><button class="big" id="feed">Here you are!</button>`;
  tray.querySelectorAll('.key').forEach(b=>b.onclick=()=>{if(busy)return;if(this.p.length>=12)return oops();this.p.push(b.dataset.f);tap();this.draw({pop:this.p.length-1});say([T.w(b.dataset.f)])});
  $('feed').onclick=()=>this.feed()},
 async feed(){if(busy)return;if(!this.p.length){oops();tray.querySelectorAll('.food .key').forEach(b=>again(b,'glow'));return this.tell()}
  busy=true;const less=this.ord.find(([n,f])=>this.n(f)<n),more=this.ord.find(([n,f])=>this.n(f)>n),no=this.p.find(f=>!this.ord.some(o=>o[1]===f));
  if(less||more||no){miss++;oops();this.draw({m:'shake'});const t=no?T.no(no):more?T.many(more[1]):T.more(less[1]);dunno(...(no?[less?less[1]:this.ord[0][1]]:[NUM[(more||less)[0]]]));bubble(t);await Promise.all([say([t]),wait(900)]);busy=false;return this.tell()}
  this.ord.forEach(([n,f])=>know(f,NUM[n]));this.draw({open:1});tone([300,340,300,340,520],'triangle',.13);await say([SAY.here]);this.draw({eat:1,open:1,m:'pop'});bubble(SAY.yum);await Promise.all([say([SAY.yum]),wait(1000)]);
  if(++this.i>=this.q){steps(this.q,this.q);return win()}busy=false;this.next()},
 hint(){const x=this.ord.find(([n,f])=>this.n(f)!==n)||this.ord[0];const no=this.p.findIndex(f=>!this.ord.some(o=>o[1]===f));if(no>=0)again(elK(no),'glow');else if(this.n(x[1])>x[0])again(elK(this.p.lastIndexOf(x[1])),'glow');else if(this.n(x[1])<x[0])again(tray.querySelector(`[data-f="${x[1]}"]`),'glow');else again($('feed'),'glow');this.tell(true)}
};

/* ---------- 字母怪獸 ---------- */
const CLASH=['bpd','td','sf','mn','cg','sc','gd'];                                   // 聲音太像的，前面幾關不同時出現
G.letters={name:'字母怪獸',en:'Letter Monsters',bg:'#1fa39a',q:5,
 start(){const l=lv(),[n,blank,lt]=tier([0,2,0,0],[3,3,0,0],[6,3,1,0],[10,3,1,1],[13,4,1,0],[16,4,1,2]);const last=lt===2?l%2:lt;this.blank=blank;this.last=last;const pool=last?LAST:FIRST,at=w=>last?w.slice(-1):w[0];this.at=at;
  let L=[];for(const w of choose(pool,pool.length)){const c=at(w);if(L.includes(c)||(l<13&&CLASH.some(g=>g.includes(c)&&L.some(x=>g.includes(x)))))continue;L.push(c);if(L.length===n)break}
  this.L=mix(L);const ok=pool.filter(w=>L.includes(at(w)));this.Q=[];while(this.Q.length<this.q){const p=choose(ok,ok.length).filter(w=>!this.Q.includes(w));this.Q.push((p.length?p:ok)[0])}
  this.Q=mix(this.Q);this.C=mix(range(6)).slice(0,n);this.i=0;this.next()},
 next(){this.w=this.Q[this.i];this.out=[];steps(this.i,this.q);this.draw();this.tell(!this.i&&(lv()<2||(this.last&&lv()<12)))},
 rule(){return this.last?RULE.last:RULE.letters},
 tell(rule){ask([T.w(this.w)],W[this.w].z,rule&&this.rule(),0,this.blank?this.spell():'?')},
 spell(full){const w=this.w,i=this.last?w.length-1:0;return[...w].map((c,j)=>j===i?`<b class="${full?'':'hole'}">${full?c:'&nbsp;'}</b>`:c).join('')},
 mon(i,c,open){const v=this.C[i],m={c:v%3,e:v%2?3:2,h:0,t:0};const s=monster(m);return s.replace(mouth(0),open?'<ellipse cx="50" cy="80" rx="20" ry="15" fill="#2a2148"/><path d="M34 74l6 7 6-7zM54 74l6 7 6-7z" fill="#fff"/>':'<circle cx="50" cy="82" r="17" fill="#fff"/>'+`<text x="50" y="${'gpy'.includes(c)?87:90}" text-anchor="middle" class="en" font-size="27" fill="${INK}">${c}</text>`)},
 draw(o={}){const n=this.L.length,X=n===2?[95,265]:n===3?[64,180,296]:[52,137,223,308],k=n===4?.86:n===3?1.05:1.35,t=o.eat!=null?`translate(${X[o.eat]-180}px,132px) scale(.12)`:'';
  scene('0 0 360 330',`<ellipse cx="180" cy="340" rx="420" ry="112" fill="#168078"/><g class="fly" id="it">${hit('w',180,62,`<circle r="60" fill="#dff3fb"/>${put(PIC[this.w],-44,-44,.88)}`,this.w)}</g>`+this.L.map((c,i)=>hit(i,X[i],n===4&&i%2?228:215,`<g opacity="${this.out.includes(i)?.35:1}">${put(this.mon(i,c,o.eat===i),-50*k,-52*k,k)}</g>`,'字母 '+c,o.cls?.(i)||'')).join(''));
  if(t)requestAnimationFrame(()=>requestAnimationFrame(()=>{if($('it'))$('it').style.transform=t}));
  onTap(x=>x==='w'?say([T.w(this.w)]):this.pick(+x))},
 async pick(i){if(this.out.includes(i))return;const w=this.w,c=this.L[i];busy=true;
  if(c!==this.at(w)){miss++;dunno(w);oops();this.out.push(i);this.draw({cls:j=>j===i?'shake':''});await Promise.all([say([SAY.again,T.w(w)]),wait(600)]);busy=false;return}
  know(w);good();this.draw({eat:i});const t=this.last?T.end(w):T.for(w);bubble(t,this.spell(1));await Promise.all([say([t]),wait(1200)]);this.draw({cls:j=>j===i?'pop':''});$('it').style.display='none';await wait(350);
  if(++this.i>=this.q){steps(this.q,this.q);return win()}busy=false;this.next()},
 hint(){const j=this.L.indexOf(this.at(this.w));this.draw({cls:i=>i===j?'glow':''});this.tell(true)}
};

/* ========== 第二批七款 ========== */
const press=(sel,f)=>tray.querySelectorAll(sel).forEach(b=>b.onclick=()=>{if(!busy)f(b.dataset.v,b)});
const keys=(L,sel)=>`<div class="row ${L.length>5?'food':'tight'}">${L.map(w=>`<button class="key" data-v="${w}" aria-label="${w}" aria-pressed="${w===sel}">${pic(w)}</button>`).join('')}</div>`;
const flash=v=>again(tray.querySelector(`[data-v="${v}"]`),'glow');

/* ---------- 誰躲起來了 ---------- */
G.hide={name:'誰躲起來了',en:'Hide and Seek',bg:'#2f9a56',q:3,
 start(){const[n,k]=tier([0,2,1],[4,3,1],[8,4,1],[13,4,2]);this.n=n;this.k=k;this.i=0;this.next()},
 next(){const O=mix(['bed','box','tree','house']).slice(0,this.n);this.O=O;const P=PLACE.filter(p=>O.includes(p.split(' ')[1])),an=mix(AN);this.sp=P.map((p,i)=>({p,a:an[i],o:0}));
  const pre=choose(['in','on','under','behind'],4);this.goal=[];for(const w of pre)for(const s of mix(this.sp))if(this.goal.length<this.k&&s.p.startsWith(w+' ')&&!this.goal.some(g=>g.p.startsWith(w+' ')))this.goal.push(s);
  steps(this.i,this.q);this.draw();this.tell(lv()<2&&!this.i)},
 left(){return this.goal.filter(g=>!g.o)},
 tell(rule){const g=this.left();ask(g.flatMap(s=>[T.find(s.a),T.look(s.p)]),g.map(s=>`${W[s.a].z}在${zAt(s.p)}`).join('，'),rule&&RULE.hide)},
 draw(cls=()=>''){const n=this.n,X=n===2?[[95,150],[265,190]]:n===3?[[95,90],[270,110],[180,248]]:[[95,88],[268,96],[92,246],[272,250]],k=n===2?1.36:1.08;
  const q=(s,i)=>s.o?`<g class="${cls(i)}">${A[s.a]}</g>`:`<g class="${cls(i)}"><circle cx="50" cy="54" r="44" fill="#ffc845" stroke="#fff" stroke-width="6"/><text x="50" y="74" text-anchor="middle" class="en" font-weight="700" font-size="58" fill="${INK}">?</text></g>`;
  scene('0 0 360 330',`<ellipse cx="180" cy="230" rx="420" ry="190" fill="#57bd6c"/>`+this.O.map((o,j)=>{const L=this.sp.map((s,i)=>[s,i]).filter(([s])=>s.p.endsWith(' '+o)),dr=([s,i])=>{const[x,y,kk]=POS[s.p],K=s.o?kk:Math.max(.36,kk*.62);return`<g data-k="${i}" class="hit" role="button" tabindex="0" aria-label="${s.o?s.a:'問號'}">${put(q(s,i),x-50*K,y-54*K,K)}<circle cx="${x}" cy="${y}" r="${23/k}" fill="transparent"/></g>`},by=m=>L.filter(([s])=>POS[s.p][3]===m).map(dr).join('');
   return put(by('b')+(o==='box'?BOXB+by('in')+BOXF:PIC[o])+by(undefined)+L.filter(([s])=>s.p==='in box'&&!s.o).map(([s,i])=>'').join(''),X[j][0]-50*k,X[j][1]-50*k,k)}).join(''));
  onTap(i=>this.look(+i))},
 async look(i){const s=this.sp[i];if(s.o){return say([T.w(s.a)])}const ok=this.left().includes(s);busy=true;s.o=1;this.draw(j=>j===i?'pop':'');
  if(ok){know(s.a,...s.p.split(' '));good();await Promise.all([say([SAY.here2]),wait(700)]);if(!this.left().length){if(++this.i>=this.q){steps(this.q,this.q);return win()}await wait(250);busy=false;return this.next()}busy=false;return this.tell()}
  miss++;dunno(this.left()[0].p.split(' ')[0]);oops();await Promise.all([say([T.w(s.a),SAY.not]),wait(700)]);busy=false;this.tell()},
 hint(){const g=this.left()[0];this.draw(i=>this.sp[i]===g?'glow':'');this.tell(true)}
};

/* ---------- 瘋狂披薩 ---------- */
G.pizza={name:'瘋狂披薩',en:'Crazy Pizza',bg:'#d9443a',q:2,
 start(){const[k,m]=tier([0,2,4],[2,3,4],[6,3,6],[9,4,8],[14,5,8]);this.k=k;this.m=m;this.i=0;this.next()},
 next(){this.L=choose(TOP,this.m);this.S=mix(this.L).slice(0,this.k);this.j=0;this.face=pick(['monkey','lion','frog','pig','bear']);steps(this.i,this.q);this.draw();tray.innerHTML=keys(this.L);press('.key',(v,b)=>this.put(v,b));this.tell(lv()<2&&!this.i)},
 tell(rule){const L=this.S.map((t,i)=>[t,i]).slice(this.j);ask(L.map(([t,i])=>T.top(i,this.k,t)),L.map(([t])=>W[t].z).join('，再來')+'',rule&&RULE.pizza)},
 draw(o={}){const pts=[[0,-52],[50,-14],[32,46],[-32,46],[-50,-14],[4,4]];
  scene('0 0 360 340',`<rect x="-2000" y="190" width="4400" height="900" fill="#a92716"/>${o.eat?'':put(A[this.face],140,-4,.8)}<g transform="translate(180 205)" class="${o.c||''}"><circle r="126" fill="#e09a4a"/><circle r="110" fill="#ffd98a"/><circle r="104" fill="#ee6a45"/>${this.S.slice(0,this.j).map((t,n)=>pts.map(([x,y],i)=>{const a=n*.55,k=n===this.j-1&&o.c?'':'';const r=1+.18*(n%3-1),X=(x*Math.cos(a)-y*Math.sin(a))*r*1.25,Y=(x*Math.sin(a)+y*Math.cos(a))*r*1.25;return put(PIC[t],X-17,Y-17,.34)}).join('')).join('')}</g>${o.eat?`<g class="pop">${put(A[this.face],110,20,1.4)}</g>`:''}`)},
 async put(v,b){busy=true;if(v!==this.S[this.j]){miss++;dunno(this.S[this.j]);oops();again(b,'shake');await Promise.all([say([T.w(v),SAY.again]),wait(500)]);busy=false;return this.tell()}
  know(v);this.j++;tone([500+this.j*90,700+this.j*90]);this.draw({c:'pop'});if(this.j<this.k){await Promise.all([say([T.w(v)]),wait(450)]);busy=false;return}
  await Promise.all([say([T.w(v)]),wait(800)]);const yuck=this.S.some(t=>['fish','cookie','banana','strawberry'].includes(t))&&R(2);this.draw({eat:1});bubble(yuck?SAY.yucky:SAY.yummy);yuck?tone([400,300,200],'sawtooth',.14):good();await Promise.all([say([yuck?SAY.yucky:SAY.yummy,yuck&&SAY.funny]),wait(1100)]);
  if(++this.i>=this.q){steps(this.q,this.q);return win()}busy=false;this.next()},
 hint(){flash(this.S[this.j]);this.tell(true)}
};

/* ---------- 拼字小火車 ---------- */
G.spell={name:'拼字小火車',en:'Spelling Train',bg:'#2f7fd0',q:3,
 start(){const[four,ghost,more]=tier([0,0,1,0],[3,0,0,0],[6,0,0,2],[10,1,0,0],[14,1,0,2]);Object.assign(this,{ghost,more});this.Q=choose(four?SP4:SP3,this.q);this.i=0;this.next()},
 next(){const w=this.w=this.Q[this.i];this.j=0;const x=mix(LET.filter(c=>!w.includes(c))).slice(0,this.more);do this.L=mix([...w,...x]);while(this.L.join('').startsWith(w));this.used=[];steps(this.i,this.q);this.draw();this.keys();this.tell(lv()<2&&!this.i)},
 tell(rule){ask([T.w(this.w)],W[this.w].z,rule&&RULE.spell,0,[...this.w].map((c,i)=>i<this.j?c:'<b class="hole">&nbsp;</b>').join(''))},
 draw(go){const w=this.w,n=w.length,k=n===4?64:78,x0=180-(n*k+70)/2;
  scene('0 0 360 330',`<ellipse cx="180" cy="330" rx="420" ry="120" fill="#2f9a56"/><rect x="-2000" y="268" width="4400" height="8" fill="#8a5636"/>${put('<circle cx="50" cy="50" r="62" fill="#dff3fb"/>'+PIC[w],125,38,1.1)}<g class="${go?'leave':''}">${put(PIC.train,x0-14,198,.84)}${range(n).map(i=>`<g transform="translate(${x0+72+i*k} 200)"><rect width="${k-8}" height="56" rx="10" fill="${['#ffc845','#ff8fb0','#8fd05c','#f7a04b'][i]}"/><circle cx="14" cy="64" r="9" fill="${INK}"/><circle cx="${k-22}" cy="64" r="9" fill="${INK}"/><text x="${(k-8)/2}" y="43" text-anchor="middle" class="en" font-size="42" fill="${INK}" opacity="${i<this.j?1:this.ghost?.25:0}">${w[i]}</text></g>`).join('')}</g>`)},
 keys(){tray.innerHTML=`<div class="row tight">${this.L.map((c,i)=>`<button class="key en abc" data-v="${i}" ${this.used.includes(i)?'disabled':''} aria-label="${c}">${c}</button>`).join('')}</div>`;press('.key',(v,b)=>this.put(+v,b))},
 async put(i,b){const c=this.L[i],w=this.w;if(c!==w[this.j]){miss++;dunno(w);oops();again(b,'shake');say([T.let(c)]);return}
  busy=true;this.used.push(i);this.j++;tone([400+this.j*120]);this.draw();this.keys();$('askE').innerHTML=[...w].map((c,i)=>i<this.j?c:'<b class="hole">&nbsp;</b>').join('');
  if(this.j<w.length){busy=false;say([T.let(c)]);return}
  know(w);good();bubble(w);await Promise.all([say([T.spell(w)]),wait(900)]);this.draw(1);tone([700,700,900],'square',.16);await wait(1100);if(++this.i>=this.q){steps(this.q,this.q);return win()}busy=false;this.next()},
 hint(){const k=this.L.findIndex((c,i)=>c===this.w[this.j]&&!this.used.includes(i));flash(k);this.tell(true)}
};

/* ---------- Simon Says ---------- */
G.simon={name:'賽門說',en:'Simon Says',bg:'#f29a2e',q:6,
 start(){const[n,p]=tier([0,3,1],[2,3,.75],[6,4,.65],[10,5,.6]);this.L=choose(AC,n);const t=p===1?0:Math.max(1,Math.round(this.q*(1-p)));this.T=mix(range(this.q).map(i=>i>=t));this.i=0;this.next()},
 next(){const p=this.x;do this.x=choose(this.L,1)[0];while(this.x===p&&this.L.length>1);this.si=this.T[this.i];steps(this.i,this.q);this.draw();this.tray();this.tell(lv()<3&&!this.i)},
 tell(rule){ask([this.si?T.simon(this.x):T.w(this.x)],this.si?`賽門說：${W[this.x].z}`:`${W[this.x].z}（沒有說「賽門說」）`,rule&&RULE.simon)},
 tray(){tray.innerHTML=`<div class="row ${this.L.length>4?'food':'tight'}" style="margin-bottom:0">${[...this.L].map(w=>`<button class="key" data-v="${w}" aria-label="${w}">${pic(w)}</button>`).join('')}<button class="key" data-v="stop" aria-label="不要動">${pic('stop')}</button></div>`;press('.key',(v,b)=>this.do(v,b))},
 draw(x,c=''){scene('0 0 360 330',`<ellipse cx="180" cy="300" rx="420" ry="110" fill="#d9771a"/>${x?'<path d="M180 40L360 330H0Z" fill="#fff" opacity=".14"/>':''}<ellipse cx="180" cy="262" rx="80" ry="14" fill="${INK}" opacity=".25"/>${put(`<g class="${c}">${x?act('monkey',x):A.monkey}</g>`,86,74,1.88)}`);onTap(()=>{})},
 async do(v,b){busy=true;const want=this.si?this.x:'stop';if(v===want){if(this.si)know(this.x);good();if(v==='stop'){this.draw(0,'pop');bubble(SAY.yes);await Promise.all([say([SAY.yes]),wait(900)])}else{this.draw(v);await Promise.all([say([T.w(v)]),wait(1500)])}
   if(++this.i>=this.q){steps(this.q,this.q);return win()}busy=false;return this.next()}
  miss++;oops();again(b,'shake');if(v!=='stop')this.draw(v);if(!this.si){bubble(SAY.didnt);await Promise.all([say([SAY.didnt]),wait(1000)])}else{dunno(this.x);await Promise.all([say([v==='stop'?SAY.again:T.w(v)]),wait(700)])}this.draw();busy=false;this.tell()},
 hint(){flash(this.si?this.x:'stop');this.tell(true)}
};

/* ---------- 帶路小船 ---------- */
const DV=[[0,-1],[1,0],[0,1],[-1,0]];
G.ship={name:'帶路小船',en:'Captain, Go!',bg:'#1c86c9',q:2,
 start(){const[k,m,d]=tier([0,1,1,2],[2,2,1,3],[4,2,2,3],[7,3,2,4],[11,3,3,4],[15,4,3,5]);Object.assign(this,{k,m,d});this.i=0;this.next()},
 next(){const N=5;let ok;do{ok=true;let x=1+R(3),y=1+R(3);this.p0=[x,y];this.st=[];const V=[y*N+x];let pd=-1;for(let i=0;i<this.k&&ok;i++){const O=mix(range(4)).filter(d=>d%2!==pd%2||pd<0).flatMap(d=>mix(range(this.m)).map(n=>[d,n+1])).filter(([d,n])=>range(n).every(j=>{const X=x+DV[d][0]*(j+1),Y=y+DV[d][1]*(j+1);return X>=0&&Y>=0&&X<N&&Y<N&&!V.includes(Y*N+X)}));if(!O.length){ok=false;break}const[d,n]=O[0];for(let j=0;j<n;j++){x+=DV[d][0];y+=DV[d][1];V.push(y*N+x)}this.st.push([d,n]);pd=d}this.V=V}while(!ok);
  this.end=this.V.at(-1);this.is=[this.end,...mix(range(N*N).filter(c=>!this.V.includes(c))).slice(0,this.d-1)];this.path=this.st.flatMap(([d,n],s)=>range(n).map(()=>[d,s]));this.j=0;steps(this.i,this.q);this.draw();this.keys();this.tell(lv()<2&&!this.i)},
 tell(rule){const s=this.path[this.j]?.[1]||0,L=this.st.map(([d,n],i)=>[d,i===s?this.path.slice(this.j).filter(x=>x[1]===s).length:n]).slice(s);ask(L.map(([d,n])=>T.go(DIR[d],n)),L.map(([d,n])=>`往${DZ[DIR[d]]} ${n} 格`).join('，'),rule&&RULE.ship)},
 xy(){const c=this.V[this.j];return[c%5*64+52,(c/5|0)*64+36]},
 draw(open){scene('0 0 360 330',`<rect x="-2000" y="-2000" width="5000" height="5000" fill="#2f9fdc"/>`+range(25).map(c=>`<g transform="translate(${c%5*64+52} ${(c/5|0)*64+36})"><rect x="-30" y="-30" width="60" height="60" rx="14" fill="${c%2?'#5fc3ee':'#74cdf2'}"/>${this.is.includes(c)?`<ellipse cy="14" rx="26" ry="12" fill="#ffe2a0"/>${open&&c===this.end?`<g class="pop">${put(star,-22,-26,1.1)}</g>`:'<path d="M-2 14Q4-4-4-16" stroke="#8a5636" stroke-width="5" fill="none"/><path d="M-4-16Q-22-22-24-6Q-14-14-4-16Q12-24 20-8Q10-14-4-16Q-8-28 4-28Q0-22-4-16" fill="#2f9a56" stroke="#2f9a56" stroke-width="3" stroke-linejoin="round"/>'}`:''}</g>`).join('')+`<g class="mover" id="bt"><g id="bti">${put(boat,0,-4,.62)}</g></g>`);this.go();onTap(()=>{})},
 go(){const[x,y]=this.xy();$('bt').style.transform=`translate(${x}px,${y}px)`},
 keys(){tray.innerHTML=`<div class="row tight">${['left','up','down','right'].map(d=>`<button class="key" data-v="${d}" aria-label="${d}">${pic(d)}</button>`).join('')}</div>`;press('.key',v=>this.mv(DIR.indexOf(v)))},
 async mv(d){const[x]=this.path[this.j];if(d!==x){miss++;dunno(DIR[x]);oops();again($('bti'),'shake');busy=true;await say([T.w(DIR[d]),SAY.again]);busy=false;return this.tell()}
  this.j++;this.go();tone([380+this.j*50],'sine');const s=this.path[this.j-1][1];if(this.path[this.j]?.[1]!==s)know(DIR[x]);if(this.j<this.path.length)return;busy=true;await wait(450);this.draw(1);good();bubble(SAY.treasure);await Promise.all([say([SAY.treasure]),wait(1100)]);if(++this.i>=this.q){steps(this.q,this.q);return win()}busy=false;this.next()},
 hint(){flash(DIR[this.path[this.j][0]]);this.tell(true)}
};

/* ---------- 搞笑故事機 ---------- */
G.story={name:'搞笑故事機',en:'Funny Stories',bg:'#e0558a',q:3,
 start(){const[n]=tier([0,2],[3,3],[7,4]);this.n=n;this.i=0;this.next()},
 next(){const n=this.n;this.free=this.i===2;this.O=[choose(MA,n),choose(AC,n),choose(PLACE,n)];this.g=this.O.map(pick);this.s=[];steps(this.i,this.q);this.draw();this.keys();this.tell(!this.i&&lv()<2)},
 tell(rule){if(this.free)return ask([SAY.mine],RULE.mine,true,0);const[a,x,p]=this.g;ask([T.ing(a,x),T.where(p)],`${W[a].z}在${zAt(p)}${W[x].z}`,rule&&RULE.story)},
 draw(end){const[a,x,p]=this.s,o=x?act(a,x):a?A[a]:'';scene('0 0 360 330',`<ellipse cx="180" cy="330" rx="420" ry="130" fill="#b83a6b"/><path d="M-400 0H760V22Q700 44 640 22T520 22 400 22 280 22 160 22 40 22-80 22-200 22-400 22Z" fill="#8f2a52"/>${p?put(place(p,o),86,86,1.9):a?put(`<g class="${x?'':'pop'}">${o}</g>`,95,90,1.7):`<text x="180" y="215" text-anchor="middle" class="en" font-size="110" fill="#fff" opacity=".6">?</text>`}`);onTap(()=>{})},
 keys(){const j=this.s.length;if(j>2){tray.innerHTML='';return}tray.innerHTML=`<div class="row tight">${this.O[j].map(v=>`<button class="key" data-v="${v}" aria-label="${v}">${j<2?pic(v):svg('-6 -14 116 126',place(v,PIC.ball,.34))}</button>`).join('')}</div>`;press('.key',(v,b)=>this.pick(v,b))},
 word(v){return this.s.length===2?T.where(v):T.w(v)},
 async pick(v,b){const j=this.s.length;if(!this.free&&v!==this.g[j]){miss++;dunno(this.g[j].split(' ')[0]);oops();again(b,'shake');busy=true;await Promise.all([say([this.word(v),SAY.again]),wait(400)]);busy=false;return this.tell()}
  busy=true;const t=this.word(v);this.s.push(v);if(!this.free)know(...v.split(' '));tone([500+j*150]);this.draw();this.keys();if(j<2){busy=false;return say([t])}
  const[a,x,p]=this.s,L=[T.ing(a,x),T.where(p)];bubble(L.join(' '));good();await Promise.all([say([...L,SAY.funny]),wait(2600)]);if(++this.i>=this.q){steps(this.q,this.q);return win()}busy=false;this.next()},
 hint(){if(this.free)return this.tell();flash(this.g[this.s.length]);this.tell(true)}
};

/* ---------- 爸媽說我做：一個人看、用英文說，另一個人選 ---------- */
G.duo={name:'爸媽說我做',en:'You Say, I Play',bg:'#4b63c9',q:4,
 start(){this.n=tier([0,3],[3,4],[7,6])[0];this.P=WL.filter(w=>['animals','food','things','action'].includes(W[w].g)||COL.includes(w));this.Q=choose(this.P,this.q);this.i=0;this.gate()},
 kid(){return(this.i+lv())%2},                                                    // 1＝小朋友說，爸媽選
 gate(){this.w=this.Q[this.i];this.ph=0;const k=this.kid();steps(this.i,this.q);scene('0 0 360 330',`<ellipse cx="180" cy="330" rx="420" ry="120" fill="#3a4fa8"/>${put(A[k?'frog':'bear'],85,60,1.9)}`);onTap(()=>{});tray.innerHTML=`<button class="big" id="go">${k?'小朋友':'爸媽'}偷偷看</button>`;$('go').onclick=()=>{if(busy)return;tap();this.look()};bubble('',`${k?'小朋友說，爸媽猜':'爸媽說，小朋友猜'}`);last=[k?RULE.ki:RULE.pa];say(last)},
 look(){this.ph=1;const w=this.w,v=W[w].g==='action'?`Let's ${w}!`:COL.includes(w)?`It is ${w}.`:['milk','cheese','corn'].includes(w)?`I like ${w}.`:`I see ${/^[aeiou]/.test(w)?'an':'a'} ${w}.`;scene('0 0 360 330',put('<circle cx="50" cy="50" r="66" fill="#dff3fb"/>'+PIC[w],80,64,2));
  bubble('',`<b style="font-size:30px">${w}</b>　${W[w].z}`);$('askZ').hidden=false;$('askZ').textContent=this.kid()?'用英文說給爸媽聽，忘記了可以小聲聽一次':`可以說：${v}`;last=[];hush();
  tray.innerHTML='<div class="row"><button class="big soft" id="ls">小聲聽一次</button><button class="big" id="go">換人猜</button></div>';$('ls').onclick=()=>say([T.w(w)]);$('go').onclick=()=>{tap();this.guess()}},
 guess(cls=()=>''){this.ph=2;const w=this.w;this.O||=0;if(this.for!==this.i+w){this.for=this.i+w;this.O=mix([w,...mix(this.P.filter(x=>x!==w)).slice(0,this.n-1)])}tray.innerHTML='';const n=this.n;
  stage.innerHTML=`<div class="cards n${n}">${this.O.map(x=>`<button data-k="${x}" class="${cls(x)}" aria-label="${x}">${pic(x)}</button>`).join('')}</div>`;bubble('',`${this.kid()?'爸媽':'小朋友'}，剛剛說的是哪一個？`);last=[];hush();onTap(x=>this.pick(x))},
 async pick(x){busy=true;if(x!==this.w){miss++;dunno(this.w);oops();this.guess(y=>y===x?'shake':'');last=[];await Promise.all([say([T.w(x)]),wait(600)]);busy=false;$('askE').textContent='再說一次給他聽！';return}
  know(x);add(x,2);good();this.guess(y=>y===x?'pop':'out');bubble(T.w(x));await Promise.all([say([T.w(x),SAY.g1]),wait(1200)]);if(++this.i>=this.q){steps(this.q,this.q);return win()}busy=false;this.gate()},
 hint(){if(this.ph===2){this.guess(y=>y===this.w?'glow':'');say([T.w(this.w)])}else say(this.ph?[T.w(this.w)]:last)}
};
