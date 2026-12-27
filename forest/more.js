/* 新增的 20 款遊戲。共用 index.html 裡的 stage、tray、ask、win、busy、miss 等。
   單引號裡以。！？結尾的字串都是會唸出來的台詞（有預錄語音），改字要重錄。 */

/* ---------- 共用小工具 ---------- */
const tier=(...rows)=>rows.filter(r=>lv()>=r[0]).pop().slice(1);          // 依關卡挑難度列：[起始關, ...參數]
const scene=(vb,s)=>{stage.innerHTML=svg(vb,s).replace('aria-hidden="true"','role="group"')};
const hit=(k,x,y,s,label,cls='')=>`<g transform="translate(${x} ${y})"><g class="spot ${cls}" data-k="${k}" role="button" tabindex="0" aria-label="${label}">${s}</g></g>`;
const elK=k=>stage.querySelector(`[data-k="${k}"]`);
const onTap=f=>{const g=e=>{const t=e.target.closest?.('[data-k]');if(t&&!busy)f(t.dataset.k,t)};stage.onclick=g;stage.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();g(e)}}};
const land=(y,c)=>`<path d="M-3000 ${y+20}Q-200 ${y-50} 200 ${y}Q700 ${y-40} 3000 ${y+20}V4000H-3000Z" fill="${c}"/>`;
const num=(t,x,y,size=44,c=INK)=>`<text x="${x}" y="${y}" font-size="${size}" fill="${c}" text-anchor="middle" dominant-baseline="central">${t}</text>`;
const plate=(w,h,c='#fff6e0',d='#0002')=>`<rect x="-10" y="-4" width="${w+20}" height="${h+22}" rx="26" fill="${d}"/><rect x="-10" y="-10" width="${w+20}" height="${h+20}" rx="26" fill="${c}"/>`;
const shapes=['<circle r="18"/>','<rect x="-17" y="-17" width="34" height="34" rx="6"/>','<path d="M0-19L20 16H-20Z" stroke-width="5" stroke-linejoin="round"/>','<path d="M0-21L6-7 21-6 9.500 4 13 19 0 11-13 19-9.500 4-21-6-6-7Z" stroke-width="3" stroke-linejoin="round"/>'];
const HUE=['#e8432e','#2f8fd6','#f2a51f','#3fae5d'];
const shape=(s,c,k=1)=>`<g transform="scale(${k})" fill="${HUE[c]}" stroke="${HUE[c]}" stroke-width="0">${shapes[s]}</g>`;
/* 選擇題托盤 */
function options(self,list,ans,no,done){
  self.ansI=ans;
  tray.innerHTML=`<div class="row" style="gap:12px;${list.length>4?'max-width:300px':'flex-wrap:nowrap'}">${list.map((s,i)=>`<button class="opt" data-i="${i}" aria-label="第${i+1}個選項">${s}</button>`).join('')}</div>`;
  tray.querySelectorAll('.opt').forEach((b,i)=>b.onclick=()=>{
    if(busy||b.classList.contains('no'))return;
    if(i===ans){busy=true;good();again(b,'pop');self.right?.();win(done)}
    else{miss++;oops();again(b,'shake');b.classList.add('no');if(miss===2)self.hint();else ask(no)}});
}
const cutOne=self=>{const b=[...tray.querySelectorAll('.opt')],w=b.filter((x,i)=>i!==self.ansI&&!x.classList.contains('no'));if(w.length>1)pick(w).classList.add('no');else again(b[self.ansI],'glow')};
/* 廣度搜尋：next(s) 回傳 [動作, 新狀態] 陣列 */
function search(s,goal,next){
  const from=new Map([[s,null]]),q=[s];
  for(let i=0;i<q.length;i++){const c=q[i];if(goal(c)){const p=[];for(let k=c;from.get(k);k=from.get(k)[1])p.unshift(from.get(k)[0]);return{path:p,all:from}}
    for(const[m,n]of next(c))if(!from.has(n)){from.set(n,[m,c]);q.push(n)}}
  return null;
}
const gridGo=(n,h,c,d)=>{const x=c%n+DX[d],y=(c/n|0)+DY[d];return x<0||y<0||x>=n||y>=h?-1:y*n+x};
const keys=(extra='')=>`<div class="row" style="flex-wrap:nowrap">${[3,0,2,1].map(d=>`<button class="key" data-d="${d}" aria-label="${'上右下左'[d]}">${arrow(d)}</button>`).join('')}${extra}</div>`;

/* ================= 第一區：想步驟 ================= */
/* 企鵝溜冰：一滑就停不下來 */
G.ice={name:'企鵝溜冰',area:0,bg:'#8fd8f0',tip:"企鵝會一直滑到撞到石頭。可以問：「先滑哪邊，才停得到那裡？」",
 go(c,d){const m=gridGo(this.n,this.n,c,d);return m<0||this.rock.has(m)?-1:m},
 slide(c,d){for(;;){const m=this.go(c,d);if(m<0)return c;c=m;if(c===this.goal)return c}},
 next(c){return[0,1,2,3].map(d=>[d,this.slide(c,d)]).filter(x=>x[1]!==c)},
 way(c){return search(c,x=>x===this.goal,x=>this.next(x))},
 start(){
  const[n,k,a,b]=tier([0,4,3,2,2],[2,5,5,3,3],[5,5,6,4,4],[8,6,8,5,5],[12,6,9,6,7],[16,7,11,7,9]);this.n=n;let best=null;
  for(let i=0;i<4000;i++){const m=mix(range(n*n));this.goal=m[0];this.p0=m[1];this.rock=new Set(m.slice(2,2+k));const w=this.way(this.p0);
   if(!w||w.path.length>b||best&&w.path.length<=best.d)continue;
   const seen=[this.p0],s=new Set(seen);for(let j=0;j<seen.length;j++)if(seen[j]!==this.goal)for(const[,q]of this.next(seen[j]))if(!s.has(q)){s.add(q);seen.push(q)}
   if(seen.some(q=>!this.way(q)))continue;best={d:w.path.length,g:this.goal,p:this.p0,r:this.rock};if(best.d>=a)break}
  this.goal=best.g;this.p0=this.at=best.p;this.rock=best.r;this.d=best.d;this.moves=0;this.draw();ask('冰上好滑，企鵝會一直滑到撞到東西才停。幫牠吃到魚！');
 },
 xy(c){return[c%this.n*100,(c/this.n|0)*100]},
 draw(){const n=this.n;
  scene(`-28 -20 ${n*100+56} ${n*100+44}`,`${land(n*80,'#6cc3e2')}<rect x="-14" y="-4" width="${n*100+28}" height="${n*100+26}" rx="38" fill="#3f9cc4"/><rect x="-14" y="-14" width="${n*100+28}" height="${n*100+24}" rx="38" fill="#fff"/>${range(n*n).map(c=>{const[x,y]=this.xy(c);return`<rect x="${x+3}" y="${y+3}" width="94" height="94" rx="20" fill="${(c%n+(c/n|0))%2?'#d9f3fb':'#c6ebf8'}"/>`}).join('')}
   ${[...this.rock].map(c=>{const[x,y]=this.xy(c);return put('<ellipse cx="50" cy="84" rx="38" ry="8" fill="#2a2148" opacity=".15"/><path d="M12 82Q10 40 40 24Q72 14 86 50Q94 72 88 82Z" fill="#8a87b8"/><path d="M60 82Q80 60 66 26Q82 34 86 50Q94 72 88 82Z" fill="#6b679c"/><path d="M20 46Q30 24 48 22Q66 18 74 32Q58 30 50 40Q36 34 20 46Z" fill="#fff"/>',x,y)}).join('')}
   <g id="gl">${put(I.fish,this.xy(this.goal)[0]+50,this.xy(this.goal)[1]+50,1.8)}</g><g class="mover" id="fx"><g id="fxi">${put(A.penguin,5,4,.9)}</g></g>`);
  this.place();
  tray.innerHTML=keys('<button class="big soft" id="re" style="padding:0 12px;height:66px;white-space:nowrap;font-size:19px">重來</button>');
  tray.querySelectorAll('[data-d]').forEach(b=>b.onclick=()=>this.move(+b.dataset.d));
  $('re').onclick=()=>{if(!busy){tap();this.at=this.p0;this.place()}};
 },
 place(){const[x,y]=this.xy(this.at);$('fx').style.transform=`translate(${x}px,${y}px)`},
 async move(d){if(busy)return;const t=this.slide(this.at,d);if(t===this.at){oops();return again($('fxi'),'shake')}
  busy=true;this.at=t;this.place();tone([700,500],'sine');await wait(430);
  if(t===this.goal){again($('gl'),'pop');return win('企鵝吃到魚了，路線想得真好！')}
  busy=false;if(++this.moves===this.d*3+3){miss=3;this.hint()}},
 hint(){if(busy)return;const w=this.way(this.at);again(tray.querySelector(`[data-d="${w.path[0]}"]`),'glow');ask('試試看會跳的那個箭頭！')}
};

/* 蛋糕搬家：河內塔 */
G.tower={name:'蛋糕搬家',area:0,bg:'#a7dc74',tip:"大的不能放在小的上面。卡住時可以問：「要搬最大的，得先把誰移開？」",
 next(s){const r=[],a=[...s].map(Number);for(let f=0;f<3;f++){const i=a.indexOf(f);if(i<0)continue;for(let t=0;t<3;t++){const j=a.indexOf(t);if(t!==f&&(j<0||j>i)){const b=[...a];b[i]=t;r.push([[f,t],b.join('')])}}}return r},
 way(s){return search(s,x=>/^2+$/.test(x),x=>this.next(x)).path},
 start(){const[n,a,b]=tier([0,2,2,3],[2,3,3,5],[5,3,6,7],[8,4,7,10],[12,4,12,15],[16,5,15,31]);let s,d;
  do{s=range(n).map(()=>R(3)).join('');d=this.way(s).length}while(d<a||d>b);
  this.n=n;this.s=s;this.d=d;this.h=-1;this.moves=0;this.draw();tray.innerHTML='<p class="note" style="margin:0">點蛋糕拿起來，再點要放的盤子</p>';onTap(k=>this.tapPeg(+k));
  ask('把蛋糕全部搬到小熊的盤子！大塊的不能放在小塊上面。');},
 draw(){const C=['#ff8fb0','#ffc845','#46b8e0','#a97be0','#ff7d6e'];
  scene('0 0 400 300',land(215,'#6fbf4a')+put(A.bear,284,112,.96)+range(3).map(p=>{const L=range(this.n).filter(i=>+this.s[i]===p).reverse();
   return hit(p,68+p*132,0,`<rect x="-64" y="30" width="128" height="250" fill="transparent"/><ellipse cy="262" rx="62" ry="13" fill="#2a2148" opacity=".2"/><ellipse cy="254" rx="62" ry="13" fill="${p===2?'#ffc845':'#fff6e0'}"/><ellipse cy="251" rx="48" ry="8" fill="${p===2?'#f2b233':'#ecdcb4'}"/>${L.map((d,j)=>{const w=44+d*(68/Math.max(1,this.n-1)),up=this.h===p&&j===L.length-1,y=222-j*30-(up?34:0);return`<g class="${up?'glow':''}"><rect x="${-w/2}" y="${y}" width="${w}" height="29" rx="8" fill="${C[d]}"/><path d="M${-w/2} ${y+8}a8 8 0 0 1 8-8H${w/2-8}a8 8 0 0 1 8 8v3q${-w/12} 9 ${-w/6} 0t${-w/6} 0t${-w/6} 0t${-w/6} 0t${-w/6} 0t${-w/6} 0z" fill="#fff6e0"/>${d===0?`<circle cy="${y-6}" r="7" fill="#e8432e"/>`:''}</g>`}).join('')}`,`第${p+1}個盤子`)}).join(''))},
 tapPeg(p){if(this.h<0){if(![...this.s].includes(String(p)))return;tap();this.h=p;return this.draw()}
  if(this.h===p){tap();this.h=-1;return this.draw()}
  const m=this.next(this.s).find(([x])=>x[0]===this.h&&x[1]===p);
  if(!m){miss+=.5;oops();again(elK(p),'shake');return ask('下面那塊比較小，會被壓扁喔！')}
  good();this.s=m[1];this.h=-1;this.draw();this.moves++;
  if(!this.way(this.s).length){busy=true;return win('蛋糕全部搬好了，小熊好開心！')}
  if(this.moves===this.d*2+6)miss=3},
 hint(){if(busy)return;const[f,t]=this.way(this.s)[0];this.h=-1;this.draw();again(elK(f),'glow');wait(900).then(()=>{if(!busy)again(elK(t),'glow')});ask('從會跳的第一個盤子，搬到第二個！')}
};

/* 毛毛蟲吃葉子：一筆畫 */
G.line={name:'毛毛蟲吃葉子',area:0,bg:'#b9e27a',tip:"每一格只能走一次。可以問：「角落那片葉子，什麼時候去吃比較好？」",
 start(){const[w,h,L]=tier([0,3,3,6],[2,4,3,9],[4,4,4,13],[7,5,4,17],[10,5,5,22],[13,6,5,27],[17,6,6,34]);this.w=w;this.h=h;
  for(;;){const p=[R(w*h)],s=new Set(p);while(p.length<L){const o=mix(range(4)).map(d=>gridGo(w,h,p.at(-1),d)).filter(c=>c>=0&&!s.has(c));if(!o.length)break;
    const f=c=>range(4).filter(d=>{const q=gridGo(w,h,c,d);return q>=0&&!s.has(q)}).length;if(R(5))o.sort((a,b)=>f(a)-f(b));p.push(o[0]);s.add(o[0])}if(p.length===L){this.sol=p;break}}
  this.p=[this.sol[0]];this.draw();
  stage.style.touchAction='none';const at=e=>document.elementFromPoint(e.clientX,e.clientY)?.closest('[data-k]')?.dataset.k;
  stage.onpointerdown=e=>{const k=at(e);if(k!=null){stage.setPointerCapture(e.pointerId);this.down=true;this.step(+k,true)}};stage.onpointermove=e=>{if(this.down){const k=at(e);if(k!=null)this.step(+k)}};stage.onpointerup=stage.onpointercancel=()=>this.down=false;
  stage.onkeydown=e=>{const k=e.target.dataset?.k;if(k&&(e.key==='Enter'||e.key===' ')){this.step(+k,true);elK(k)?.focus()}};
  tray.innerHTML='<div class="row"><button class="big soft" id="re">從頭走</button></div>';$('re').onclick=()=>{if(!busy){tap();this.p=[this.sol[0]];this.draw()}};
  ask('用手指畫一條路，讓毛毛蟲吃完所有葉子！每一格只能走一次。')},
 step(k,isTap){if(busy)return;const p=this.p,i=p.indexOf(k);
  if(i>=0){if(i<p.length-1&&(isTap||i===p.length-2)){this.p=p.slice(0,i+1);tap();this.draw()}return}
  if(!this.sol.includes(k)||!range(4).some(d=>gridGo(this.w,this.h,p.at(-1),d)===k))return;
  p.push(k);tone([420+p.length*22]);this.draw();
  if(p.length===this.sol.length){busy=true;return win('葉子吃光光，毛毛蟲肚子好飽！')}
  if(!range(4).some(d=>{const c=gridGo(this.w,this.h,k,d);return c>=0&&this.sol.includes(c)&&!p.includes(c)})){miss++;oops();ask('走進死路了！點身體前面一點的地方，就能退回去。')}},
 draw(g=-1){const{w,h,p}=this,c=k=>[k%w*100+50,(k/w|0)*100+50],[hx,hy]=c(p.at(-1));
  scene(`-28 -20 ${w*100+56} ${h*100+44}`,land(h*80,'#8cc653')+plate(w*100,h*100,'#fff6e0','#5f9a34')+range(w*h).map(k=>{const[x,y]=c(k),on=this.sol.includes(k);
   return hit(k,x,y,`<rect x="-47" y="-47" width="94" height="94" rx="20" fill="${on?'#d5efad':'#8fd8f0'}"/>${!on?'<path d="M-28-6q9-9 18 0t18 0M-8 14q9-9 18 0t18 0" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round"/>':p.includes(k)?'':put(I.leaf,0,0,1.5)}`,on?'葉子':'水池',k===g?'glow':'')}).join('')+
   `<g style="pointer-events:none"><polyline points="${p.map(c).join(' ')}" fill="none" stroke="#2f9a56" stroke-width="50" stroke-linecap="round" stroke-linejoin="round"/><polyline points="${p.map(c).join(' ')}" fill="none" stroke="#6fcf56" stroke-width="38" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="1 34"/><g transform="translate(${hx} ${hy})"><path d="M-12-24Q-20-44-28-42M12-24Q20-44 28-42" stroke="${INK}" stroke-width="5" fill="none" stroke-linecap="round"/><circle r="31" fill="#ffc845"/><circle cx="-10" cy="-4" r="4.500" fill="${INK}"/><circle cx="10" cy="-4" r="4.500" fill="${INK}"/><path d="M-9 9q9 9 18 0" stroke="${INK}" stroke-width="4" fill="none" stroke-linecap="round"/></g></g>`)},
 hint(){if(busy)return;let i=0;while(i<this.p.length&&this.p[i]===this.sol[i])i++;const back=i<this.p.length;this.p=this.sol.slice(0,i);this.draw(this.sol[i]);ask(back?'我們先退回來一點，再往會跳的葉子走！':'往會跳的那片葉子走！')}
};

/* 螢火蟲點燈 */
G.lights={name:'螢火蟲點燈',area:0,bg:'#2c3f6e',dark:true,tip:"點一盞燈，上下左右會一起變。可以問：「點這裡，哪幾盞會變？」",
 start(){const[n,k]=tier([0,3,1],[2,3,2],[4,3,3],[7,4,3],[10,4,4],[13,4,5],[16,5,5],[20,5,7]);this.n=n;
  do{this.on=Array(n*n).fill(1);this.S=new Set(mix(range(n*n)).slice(0,k));this.S.forEach(c=>this.flip(c))}while(this.on.every(x=>x));
  this.t=0;this.k=k;this.draw();onTap(c=>{c=+c;this.S.has(c)?this.S.delete(c):this.S.add(c);this.flip(c);this.on[c]?good():tap();this.draw(c);if(this.on.every(x=>x)){busy=true;return win('整座森林都亮起來了！')}if(++this.t===this.k*3+5){miss=3;this.hint()}});
  tray.innerHTML='<p class="note" style="margin:0">點一盞，它和上下左右的燈會一起變</p>';ask('點一點燈籠，讓全部的燈都亮起來！')},
 flip(c){[c,...range(4).map(d=>gridGo(this.n,this.n,c,d))].forEach(x=>{if(x>=0)this.on[x]^=1})},
 draw(c=-1,g=-1){const n=this.n;scene(`-20 -20 ${n*100+40} ${n*100+40}`,`<g fill="#fff">${range(26).map(i=>`<circle cx="${(i*173)%(n*100+300)-150}" cy="${(i*97)%(n*100+260)-130}" r="${2+i%3}" opacity=".5"/>`).join('')}</g>${land(n*92,'#223259')}`+range(n*n).map(k=>hit(k,k%n*100+50,(k/n|0)*100+50,`<rect x="-47" y="-47" width="94" height="94" rx="24" fill="#3d5490"/>${this.on[k]?'<circle r="44" fill="#ffe08a" opacity=".45"/>':''}<path d="M-9-36h18v8h-18zM-14 28h28v8h-28z" fill="#1a2747"/><rect x="-24" y="-29" width="48" height="58" rx="20" fill="${this.on[k]?'#ffc845':'#5b6fa6'}"/>${this.on[k]?`<path d="M0-16Q15 2 0 18Q-15 2 0-16Z" fill="#fff6e0"/><circle cx="-7" cy="6" r="2.500" fill="${INK}"/><circle cx="7" cy="6" r="2.500" fill="${INK}"/>`:'<path d="M-11 2h7M4 2h7" stroke="#2c3f6e" stroke-width="4" stroke-linecap="round"/>'}`,this.on[k]?'亮的燈':'暗的燈',k===g?'glow':k===c?'pop':'')).join(''))},
 hint(){if(busy)return;this.draw(-1,[...this.S][0]);ask('點點看會跳的那盞燈！')}
};

/* ================= 第二區：找規律 ================= */
/* 拼布方格 */
G.quilt={name:'拼布方格',area:1,bg:'#ffce5c',tip:"橫的看一次，直的再看一次。可以問：「這一排有什麼一樣？」",
 cell(t){return t.n===1?shape(t.s,t.c,1.35):range(t.n).map(i=>`<g transform="translate(${t.n===2?i*36-18:[-18,18,0][i]} ${t.n===2?0:[14,14,-16][i]})">${shape(t.s,t.c,.76)}</g>`).join('')},
 start(){const l=lv(),n=l<3?2:3,S=mix(range(4)),C=mix(range(4)),hard=l>=6,lat=l>=10,flipD=R(2)?1:2;
  const f=(r,c)=>({s:S[lat?(r*flipD+c)%n:r],c:C[lat?(r+c*flipD+1)%n:hard?(r+c)%n:c],n:hard?(lat?r:c)+1:1});
  this.n=n;this.hole=l<5?n*n-1:R(n*n);const a=this.a=f(this.hole/n|0,this.hole%n),key=t=>t.s+'|'+t.c+'|'+t.n;this.f=f;
  const alt=[];for(const s of S.slice(0,n))for(const c of C.slice(0,n))for(const k of hard?[1,2,3]:[1]){const t={s,c,n:k},d=(s!==a.s)+(c!==a.c)+(k!==a.n);if(d&&(l<6||d<3))alt.push([d+Math.random(),t])}
  const o=mix([a,...alt.sort((x,y)=>x[0]-y[0]).slice(0,l<2?2:3).map(x=>x[1])]);this.draw();
  options(this,o.map(t=>svg('-46 -46 92 92',this.cell(t))),o.findIndex(t=>key(t)===key(a)),'再看看，橫的和直的都要對喔！','拼布完成了，好漂亮！');ask('這塊拼布少了一片，要補哪一片？')},
 draw(full,h){const n=this.n;scene(`-30 -30 ${n*100+60} ${n*100+60}`,land(n*90,'#f2b233')+plate(n*100,n*100,'#e8432e','#0002')+range(n*n).map(k=>{const r=k/n|0,c=k%n,q=k===this.hole&&!full;return`<g transform="translate(${c*100+50} ${r*100+50})"><rect x="-46" y="-46" width="92" height="92" rx="14" fill="${q?'#ffd9d2':'#fff6e0'}" stroke="${h&&(r===(this.hole/n|0)||c===this.hole%n)?INK:'none'}" stroke-width="5"/><g class="${q?'glow':k===this.hole?'pop':''}">${q?num('?',0,3,56,'#e8432e'):this.cell(this.f(r,c))}</g></g>`}).join(''))},
 right(){this.draw(true)},hint(){if(busy)return;this.draw(false,true);cutOne(this);ask('看看框起來的那一排和那一直排！')}
};

/* 誰不一樣 */
G.odd={name:'誰不一樣',area:1,bg:'#ff9d5c',tip:"只有一隻和大家不同。請孩子說說看：「其他的都有什麼？」",
 start(){const l=lv(),N=l<3?4:l<7?6:9,K=['c','e','h','t'],rnd=()=>({c:R(3),e:1+R(3),h:R(2),t:R(2)});let m,k,a;
  for(;;){k=pick(K);a=R(N);const b=rnd(),o=rnd();if(o[k]===b[k])continue;
   m=range(N).map(()=>({...(l<3?b:rnd()),[k]:b[k]}));m[a]={...m[a],[k]:o[k]};
   if(l>=3&&K.some(q=>q!==k&&[0,1,2,3].some(v=>{const n=m.filter(x=>x[q]===v).length;return n===N-1||n===1&&l<7})))continue;
   if(K.some(q=>q!==k&&[0,1,2,3].some(v=>m.filter(x=>x[q]===v).length===N-1)))continue;break}
  this.k=k;this.a=a;
  stage.innerHTML=`<div class="mons" style="--n:${N===4?2:3}">${m.map((x,i)=>`<button data-k="${i}" aria-label="${MC[x.c].n}怪獸，${x.e}隻眼睛${x.h?'，戴帽子':''}${x.t?'，尖牙齒':''}">${svg('0 -4 100 116',monster(x))}</button>`).join('')}</div>`;
  onTap((i,b)=>{if(+i===a){busy=true;good();again(b,'pop');[...stage.querySelectorAll('[data-k]')].forEach(x=>x!==b&&x.classList.add('out'));return win('就是牠，你的眼睛好厲害！')}miss++;oops();again(b,'shake');miss===2?this.hint():ask('牠跟別人有一樣的地方喔，再找找！')});
  tray.innerHTML='<p class="note" style="margin:0">有一個地方，大家都一樣，只有牠不同</p>';ask('有一隻怪獸跟大家不一樣，是哪一隻？')},
 hint(){if(busy)return;ask({c:'看看大家的顏色！',e:'數數看大家的眼睛！',h:'看看大家的頭上！',t:'看看大家的嘴巴！'}[this.k])}
};

/* 動物敲敲鼓 */
G.drum={name:'動物敲敲鼓',area:1,bg:'#ffb84d',tip:"邊聽邊小聲唸出動物的名字，會更好記。",
 start(){const l=lv();this.n=l<8?4:6;this.rev=l>=9&&l%2===1;const len=Math.min(9,2+Math.floor((l+1)/2)-(this.rev?1:0)-(l>=8?1:0));this.who=['fox','frog','bear','cat','pig','penguin'].slice(0,this.n);
  this.q=[];while(this.q.length<len){const x=R(this.n);if(x!==this.q.at(-1))this.q.push(x)}this.i=0;this.draw();onTap(k=>this.beat(+k));
  tray.innerHTML='<div class="dots" id="pr" style="margin:0"></div><div class="row" style="margin-top:12px"><button class="big soft" id="re">再聽一次</button></div>';$('re').onclick=()=>{if(!busy){miss+=.5;this.play()}};this.prog();
  ask(this.rev?'這次要倒過來！從最後一個敲回第一個。':'仔細看，記住順序，再跟著敲一次！');busy=true;wait(3600).then(()=>this.play())},
 prog(){$('pr').innerHTML=this.q.map((_,i)=>svg('0 0 30 30',`<circle cx="15" cy="15" r="10" fill="${i<this.i?'#e8432e':'#e6d3a3'}"/>`)).join('')},
 draw(){const C=['#e8432e','#2f9a56','#3f8fd6','#8f5bd0','#ff8fb0','#2fa98c'];const w=this.n>4?3:2;
  scene(`0 0 ${w*130} 280`,land(240,'#f09a2a')+range(this.n).map(i=>hit(i,65+i%w*130,70+(i/w|0)*136,`<ellipse cy="46" rx="58" ry="20" fill="#2a2148" opacity=".2"/><path d="M-56 8V34Q0 66 56 34V8Z" fill="${C[i]}"/><path d="M-56 16L-34 46L-12 22L12 54L34 22L56 40" stroke="#fff6e0" stroke-width="4" fill="none"/><ellipse cy="8" rx="56" ry="19" fill="#fff6e0"/>${put(A[this.who[i]],-42,-66,.84)}`,NM[this.who[i]])).join(''))},
 bang(i){tone([[392,523,659,784,880,330][i]],'triangle');again(elK(i),'pop')},
 async play(){busy=true;this.i=0;this.prog();await wait(300);const gap=Math.max(480,720-lv()*18);for(const x of this.q){this.bang(x);await wait(gap)}busy=false},
 async beat(k){const w=this.rev?this.q.at(-1-this.i):this.q[this.i];this.bang(k);
  if(k!==w){miss++;busy=true;await wait(300);oops();again(elK(k),'shake');ask('差一點點！再看一次就會記得。');await wait(2300);return this.play()}
  this.i++;this.prog();if(this.i===this.q.length){busy=true;win('節奏全對，你是小鼓手！')}},
 hint(){if(!busy){ask('再看一次喔！');busy=true;wait(1300).then(()=>this.play())}}
};

/* 水果數獨 */
G.sudo={name:'水果數獨',area:1,bg:'#ffdf80',tip:"從空格最少的那一排開始找。可以問：「這一排還少了誰？」",
 cnt(g,lim=2){const n=this.n;let b=-1,bo=null;for(let i=0;i<n*n;i++)if(g[i]<0){const o=range(n).filter(v=>this.fits(g,i,v));if(!bo||o.length<bo.length){b=i;bo=o}}
  if(b<0)return 1;let c=0;for(const v of bo){g[b]=v;c+=this.cnt(g,lim-c);if(c>=lim)break}g[b]=-1;return c},
 peers(i){const{n,bh,bw}=this,r=i/n|0,c=i%n;return range(n*n).filter(j=>{const y=j/n|0,x=j%n;return j!==i&&(y===r||x===c||(y/bh|0)===(r/bh|0)&&(x/bw|0)===(c/bw|0))})},
 fits(g,i,v){return!this.P[i].some(j=>g[j]===v)},
 start(){const[n,k]=tier([0,4,3],[2,4,5],[4,4,7],[6,4,9],[9,6,11],[12,6,15],[15,6,19],[19,6,23]);this.n=n;this.bh=2;this.bw=n/2;const{bh,bw}=this;this.P=range(n*n).map(i=>this.peers(i));
  const sy=mix(range(n)),rows=mix(range(n/bh)).flatMap(b=>mix(range(bh)).map(x=>b*bh+x)),cols=mix(range(n/bw)).flatMap(b=>mix(range(bw)).map(x=>b*bw+x));
  this.sol=rows.flatMap(r=>cols.map(c=>sy[(bw*(r%bh)+(r/bh|0)+c)%n]));this.g=[...this.sol];let e=0;for(const i of mix(range(n*n))){if(e===k)break;const v=this.g[i];this.g[i]=-1;if(this.cnt([...this.g])===1)e++;else this.g[i]=v}
  this.given=this.g.map(v=>v>=0);this.k=Object.keys(I).slice(0,n);this.sel=0;this.draw();this.pal();
  onTap(i=>{i=+i;if(this.g[i]>=0)return again(elK(i),'shake');if(this.sel===this.sol[i]){good();this.g[i]=this.sel;this.draw(i);this.pal();if(this.g.every(v=>v>=0)){busy=true;win('每一格都剛剛好，太厲害了！')}}
   else{miss+=.5;oops();const p=this.P[i].filter(j=>this.g[j]===this.sel);p.forEach(j=>again(elK(j),'shake'));ask(p.length?'這裡已經有一樣的水果了！':'這一格還有別的水果更適合喔！')}});
  ask('選一種放進空格。每一排、每一直排、每一個大框框，都不能重複！')},
 pal(){tray.innerHTML=`<div class="row" style="flex-wrap:nowrap">${this.k.map((k,i)=>`<button class="key" data-i="${i}" aria-label="第${i+1}種" ${this.g.filter(v=>v===i).length===this.n?'disabled':''} aria-pressed="${i===this.sel}">${svg('-24 -24 48 48',I[k])}</button>`).join('')}</div>`;tray.querySelectorAll('.key').forEach(b=>b.onclick=()=>{tap();this.sel=+b.dataset.i;this.pal()})},
 draw(p=-1,g=-1){const{n,bh,bw}=this;scene(`-24 -24 ${n*100+48} ${n*100+48}`,land(n*90,'#f7c948')+plate(n*100,n*100,'#8a5636','#0002')+range(n*n).map(i=>{const r=i/n|0,c=i%n,odd=((r/bh|0)+(c/bw|0))%2;return hit(i,c*100+50,r*100+50,`<rect x="${c%bw?-48:-44}" y="${r%bh?-48:-44}" width="${(c+1)%bw&&c%bw?96:92}" height="92" rx="12" fill="${this.given[i]?(odd?'#ffe9b8':'#fff6e0'):'#fff'}"/>${this.g[i]<0?'<circle r="9" fill="#e6d3a3"/>':put(I[this.k[this.g[i]]],0,0,1.7)}`,this.g[i]<0?'空格':'水果',i===g?'glow':i===p?'pop':'')}).join(''))},
 hint(){if(busy)return;const e=range(this.n**2).filter(i=>this.g[i]<0),i=e.sort((a,b)=>range(this.n).filter(v=>this.fits(this.g,a,v)).length-range(this.n).filter(v=>this.fits(this.g,b,v)).length)[0];this.sel=this.sol[i];this.pal();this.draw(-1,i);ask('水果幫你選好了，放進會跳的格子！')}
};

/* ================= 第三區：數一數 ================= */
/* 湊數泡泡 */
G.bub={name:'湊數泡泡',area:2,bg:'#5cc7d6',tip:"湊十是以後加法的好朋友。可以問：「7 要找誰，才會變成 10？」",
 ok(a){if(!a.length)return true;const[f,...r]=a;for(let i=0;i<r.length;i++)for(let j=i+1;j<r.length;j++)if(f+r[i]+r[j]===this.T&&this.ok(r.filter((_,x)=>x!==i&&x!==j)))return true;return false},
 start(){const[Ts,g,k]=tier([0,[5],3,2],[2,[6,7,8],4,2],[4,[10],4,2],[7,[10],6,2],[9,[12,15],6,2],[12,[10,12],3,3],[15,[20],6,2],[18,[15],4,3]);this.T=pick(Ts);this.k=k;do this.roll(g);while(new Set(this.b).size<Math.min(4,this.T-1));this.sel=[];this.draw();
  tray.innerHTML=`<div class="clue"><span>合起來是</span><b style="font-size:58px;line-height:1;font-weight:400;color:#e8432e">${this.T}</b></div>`;onTap(i=>this.touch(+i));
  ask({2:{5:'請找兩個泡泡，合起來是 5！',6:'請找兩個泡泡，合起來是 6！',7:'請找兩個泡泡，合起來是 7！',8:'請找兩個泡泡，合起來是 8！',10:'請找兩個泡泡，合起來是 10！',12:'請找兩個泡泡，合起來是 12！',15:'請找兩個泡泡，合起來是 15！',20:'請找兩個泡泡，合起來是 20！'},3:{10:'這次要找三個泡泡，合起來是 10！',12:'這次要找三個泡泡，合起來是 12！',15:'這次要找三個泡泡，合起來是 15！'}}[k][this.T])},
 roll(g){this.b=mix(range(g).flatMap(()=>{const T=this.T;if(this.k===2){const a=1+R(T-1);return[a,T-a]}const a=1+R(T-3),b=1+R(T-a-1);return[a,b,T-a-b]}))},
 draw(p){const n=this.b.length,w=n>9?4:3,h=Math.ceil(n/w),dots=this.T<=10&&lv()<7;
  scene(`0 0 ${w*110} ${h*110+10}`,`<g fill="#fff" opacity=".25"><circle cx="-60" cy="60" r="26"/><circle cx="${w*110+50}" cy="120" r="34"/><circle cx="-30" cy="260" r="14"/></g>`+land(h*110,'#3aa9bb')+this.b.map((v,i)=>v?hit(i,55+i%w*110+(i*7%5-2)*3,60+(i/w|0)*110+(i*5%4-1.500)*5,`<circle r="49" fill="${this.sel.includes(i)?'#ffc845':'#fff'}" opacity=".92"/><circle r="49" fill="none" stroke="${this.sel.includes(i)?'#e8432e':'#c4eff0'}" stroke-width="5"/><path d="M-32-16A36 36 0 0 1-12-34" stroke="#fff" stroke-width="7" stroke-linecap="round" fill="none"/>${num(v,0,dots?-10:3,dots?38:50)}${dots?`<g transform="translate(0 25) scale(${v>5?.62:.8})">${many(v)}</g>`:''}`,v,i===p?'pop':''):'').join(''))},
 touch(i){if(!this.b[i])return;tap();const s=this.sel;if(s.includes(i)){this.sel=s.filter(x=>x!==i);return this.draw()}s.push(i);this.draw(i);if(s.length<this.k)return;
  const sum=s.reduce((a,x)=>a+this.b[x],0);
  if(sum===this.T){good();s.forEach(x=>this.b[x]=0);this.sel=[];const rest=this.b.filter(Boolean);if(!rest.length){busy=true;this.draw();return win('泡泡全部湊好，啵啵啵！')}
   if(this.k===3&&!this.ok(rest)){this.b=this.b.filter(x=>!x).concat();this.roll(rest.length/3)}return this.draw()}
  miss++;oops();s.forEach(x=>again(elK(x),'shake'));busy=true;ask(sum>this.T?'太多了，換小一點的看看！':'還不夠，換大一點的看看！');wait(700).then(()=>{busy=false;this.sel=[];this.draw()})},
 hint(){if(busy)return;const L=range(this.b.length).filter(i=>this.b[i]);let h;if(this.k===2)h=L.flatMap(i=>L.filter(j=>j>i&&this.b[i]+this.b[j]===this.T).map(j=>[i,j]))[0];else for(const i of L)for(const j of L)for(const m of L)if(!h&&i<j&&j<m&&this.b[i]+this.b[j]+this.b[m]===this.T&&this.ok(L.filter(x=>![i,j,m].includes(x)).map(x=>this.b[x])))h=[i,j,m];
  this.sel=h.slice(0,-1);this.draw();again(elK(h.at(-1)),'glow');ask('黃色的加上會跳的，剛剛好！')}
};

/* 公平分點心 */
G.share={name:'公平分點心',area:2,bg:'#7ed6b8',tip:"一輪一輪發，每人先一個。這就是除法的開始。",
 start(){const l=lv(),[m,lo,hi,ex]=tier([0,2,2,3,0],[2,3,2,3,0],[4,3,3,4,0],[6,4,2,4,0],[8,3,2,4,1],[10,3,2,4,2],[13,4,2,3,2],[15,3,2,4,-1],[18,4,2,3,-1]),q=lo+R(hi-lo+1);
  this.q=Array(m).fill(q);this.c=ex?R(m):-1;if(ex)this.q[this.c]=ex<0?q*2:q+ex;this.have=Array(m).fill(0);this.total=this.q.reduce((a,b)=>a+b);this.who=mix(FR.map(f=>f[0])).slice(0,m);this.draw();
  onTap(k=>{if(k[0]==='b'){const i=+k[1];if(!this.have[i])return;tap();this.have[i]--;return this.draw()}const i=+k;if(!this.left())return ask('餅乾發完了！點餅乾可以拿回來。');tap();this.have[i]++;this.draw(i);
   if(!this.left()){if(this.have.every((x,j)=>x===this.q[j])){busy=true;good();return win('分得剛剛好，大家都很開心！')}miss++;oops();ask(ex?'數數看，有沒有照規則分？':'有人多、有人少，再調整一下！')}});
  tray.innerHTML='<p class="note" style="margin:0">點動物給餅乾，點餅乾拿回來</p>';
  this.rule=ex===1?'戴帽子的朋友要多一個，其他人一樣多！':ex===2?'戴帽子的朋友要多兩個，其他人一樣多！':ex<0?'戴帽子的朋友要拿別人的兩倍，其他人一樣多！':'把餅乾分給大家，每個人都要一樣多！';ask(this.rule)},
 left(){return this.total-this.have.reduce((a,b)=>a+b)},
 draw(p=-1){const m=this.q.length,w=400/m,L=this.left();scene('0 0 400 330',land(215,'#4fb894')+`<ellipse cx="200" cy="66" rx="170" ry="50" fill="#0002"/><ellipse cx="200" cy="58" rx="170" ry="50" fill="#fff6e0"/>`+range(L).map(i=>{const top=L>8?Math.ceil(L/2):L,r=i>=top?1:0,k=r?L-top:top;return put(cookie,200+((r?i-top:i)-(k-1)/2)*34,L>8?(r?74:42):58,.8)}).join('')+
  range(m).map(i=>hit(i,w*i+w/2,250,`<rect x="${-w/2+3}" y="-30" width="${w-6}" height="110" fill="transparent"/>${put(A[this.who[i]],-44,-14,.88)}${i===this.c?`<g transform="translate(-45 -34) scale(.9)">${hat}</g>`:''}`,NM[this.who[i]],i===p?'pop':'')+hit('b'+i,w*i+w/2,170,`<rect x="${-w/2+4}" y="-44" width="${w-8}" height="76" rx="18" fill="#fff" opacity=".45"/>${range(this.have[i]).map(j=>put(cookie,(j%4-(Math.min(4,this.have[i])-1)/2)*22,-26+(j/4|0)*20,.5)).join('')}`,`${NM[this.who[i]]}有${this.have[i]}個`)).join(''))},
 hint(){if(busy)return;const i=this.have.findIndex((x,j)=>x>this.q[j]),j=this.have.findIndex((x,j)=>x<this.q[j]);if(i>=0){again(elK('b'+i),'glow');ask('會跳的這邊太多了，拿回一個！')}else{again(elK(j),'glow');ask('可以給會跳的這位朋友！')}}
};

/* 小小商店 */
G.shop={name:'小小商店',area:2,bg:'#67d0b0',tip:"認識 1、5、10 元。可以問：「一個 5 元可以換幾個 1 元？」",
 start(){const l=lv(),[lo,hi,C,min]=tier([0,2,4,[1],0],[2,5,9,[1,5],0],[4,10,16,[1,5,10],0],[7,17,29,[1,5,10],0],[10,13,29,[1,5,10],1],[13,31,49,[1,5,10],1],[16,51,99,[1,5,10,50],1]);
  do this.P=lo+R(hi-lo+1);while(min&&this.P%5===0);this.C=C;this.min=min;this.pay=[];this.it=pick([...Object.keys(I),'cookie']);this.need=this.best(this.P).length;this.draw();
  tray.innerHTML=`<div class="row" style="flex-wrap:nowrap;gap:12px">${C.map(c=>`<button class="opt" data-c="${c}" aria-label="${c}元">${svg('-28 -28 56 56',this.coin(c))}</button>`).join('')}</div>`;
  tray.querySelectorAll('.opt').forEach(b=>b.onclick=()=>{if(busy)return;if(this.pay.length>=18)return ask('太多硬幣了，試試大一點的硬幣！');this.pay.push(+b.dataset.c);tone([900]);this.draw(true);this.check()});
  onTap(k=>{if(k==='x')return;tap();this.pay.splice(+k,1);this.draw();this.check()});ask(min?'用最少的硬幣，付剛剛好的錢！':'拿出剛剛好的硬幣，把它買下來！')},
 best(p){const r=[];for(const c of[...this.C].reverse())while(p>=c){p-=c;r.push(c)}return r},
 coin(c){const[a,b]={1:['#d98d4f','#b06a30'],5:['#c9cede','#959cb5'],10:['#e3e7f2','#a9b0c8'],50:['#ffc845','#d9921a']}[c],r={1:19,5:21,10:24,50:26}[c];return`<circle r="${r}" cy="2" fill="${b}"/><circle r="${r}" fill="${a}"/><circle r="${r-4}" fill="none" stroke="${b}" stroke-width="1.500"/>${num(c,0,1.5,r)}`},
 sum(){return this.pay.reduce((a,b)=>a+b,0)},
 draw(p){const n=this.pay.length;scene('0 0 400 330',`<rect x="-3000" y="176" width="6400" height="3000" fill="#b9774a"/><rect x="-3000" y="176" width="6400" height="16" fill="#d99a66"/><path d="M40-6H360L384 44H16Z" fill="#fff6e0"/>${range(4).map(i=>`<path d="M${40+i*80}-6h40l${i*6-6} 50h-43z" fill="#e8432e"/>`).join('')}<path d="M34 44V178M366 44V178" stroke="#8a5636" stroke-width="10"/><ellipse cx="120" cy="172" rx="52" ry="9" fill="#2a2148" opacity=".2"/>${put(this.it==='cookie'?cookie:I[this.it],120,122,2.4)}<path d="M196 82H330Q342 82 342 94V146Q342 158 330 158H196L172 120Z" fill="#ffc845"/><circle cx="190" cy="120" r="5" fill="#8a5636"/>${num(this.P+' 元',264,123,46)}<rect x="24" y="204" width="352" height="116" rx="24" fill="#fff6e0"/>`+(n?this.pay.map((c,i)=>{const w=n>12?6:Math.max(5,Math.ceil(n/2)),rows=Math.ceil(n/w),k=n>12?.68:.92;return hit(i,200+(i%w-(Math.min(w,n)-1)/2)*54,262+((i/w|0)-(rows-1)/2)*(n>12?36:50),`<g transform="scale(${k})">${this.coin(c)}</g>`,`拿回${c}元`,p&&i===n-1?'pop':'')}).join(''):num('硬幣放這裡',200,264,20,'#8a7a55')))},
 check(){const s=this.sum();if(s===this.P){if(this.min&&this.pay.length>this.need){miss+=.5;return ask('錢對了！可以換成更少的硬幣嗎？')}busy=true;good();return win('剛剛好，謝謝光臨！')}if(s>this.P){miss++;oops();ask('付太多了！點桌上的硬幣可以拿回來。')}},
 hint(){if(busy)return;const need=this.best(this.P),have=[...this.pay];const over=have.findIndex((c,i)=>have.slice(0,i+1).filter(x=>x===c).length>need.filter(x=>x===c).length);
  if(over>=0){again(elK(over),'glow');return ask('先把會跳的硬幣拿回來！')}const c=need.find(c=>have.filter(x=>x===c).length<need.filter(x=>x===c).length);again(tray.querySelector(`[data-c="${c}"]`),'glow');ask('再放一個會跳的硬幣！')}
};

/* 數積木 */
G.cube={name:'數積木',area:2,bg:'#79cfe0',tip:"後面和下面藏著的也要算。家裡有積木的話，照著疊一次最清楚。",
 start(){const[w,d,h,lo,hi,o]=tier([0,2,2,1,2,4,3],[2,2,2,2,4,7,3],[5,3,2,3,6,11,4],[8,3,3,3,9,16,4],[12,3,3,4,14,24,4],[16,4,3,4,18,32,4]);
  do{this.H=[];for(let x=0;x<w;x++){this.H[x]=[];for(let y=0;y<d;y++)this.H[x][y]=Math.min(x?this.H[x-1][y]:h,y?this.H[x][y-1]:h,R(h+1)+(x+y<2?1:0))}this.N=this.H.flat().reduce((a,b)=>a+b)}while(this.N<lo||this.N>hi);
  this.w=w;this.d=d;this.draw();const s=new Set([this.N]);while(s.size<o){const v=this.N+pick([-3,-2,-1,1,2,3]);if(v>0)s.add(v)}const L=[...s].sort((a,b)=>a-b);
  options(this,L.map(v=>svg('-28 -28 56 56',num(v,0,2,36))),L.indexOf(this.N),'再數一次，下面藏著的也要算喔！','數對了，藏起來的也沒漏掉！');ask('這裡一共有幾塊積木？藏在下面的也要算！')},
 draw(tops){const a=40,P=[];for(let s=0;s<this.w+this.d;s++)for(let x=0;x<this.w;x++){const y=s-x;if(y<0||y>=this.d)continue;const n=this.H[x][y],c=(x+y)%2;for(let z=0;z<n;z++){const X=(x-y)*a,Y=(x+y)*a/2-z*a,C=[['#ffc845','#f0a63a','#d9841f'],['#ff8a7a','#ea6152','#c9463a'],['#8fd05c','#69b23c','#4c922a']][(z+c)%3];
    P.push(`<g stroke="#2a2148" stroke-width="2.500" stroke-linejoin="round"><path d="M${X} ${Y-a/2}l${a} ${a/2}l${-a} ${a/2}l${-a} ${-a/2}z" fill="${C[0]}"/><path d="M${X-a} ${Y}l${a} ${a/2}v${a}l${-a} ${-a/2}z" fill="${C[1]}"/><path d="M${X+a} ${Y}l${-a} ${a/2}v${a}l${a} ${-a/2}z" fill="${C[2]}"/></g>`);if(tops&&z===n-1)P.push(num(n,X,Y+1,28))}}
  const top=-this.H[0][0]*a,bot=(this.w+this.d)*a/2+a,cy=(top+bot)/2,s=Math.max(230,bot-top+60);scene(`${-s*.55+(this.w-this.d)*a/2} ${cy-s/2} ${s*1.1} ${s}`,land(bot-40,'#4fb0c4')+P.join(''))},
 hint(){if(busy)return;this.draw(true);if(miss>=2)cutOne(this);ask('上面的數字，是這一疊有幾塊。把它們加起來！')}
};

/* ================= 第四區：動動腦 ================= */
/* 翻翻記憶卡 */
G.pairs={name:'翻翻記憶卡',area:3,bg:'#5b4aa8',dark:true,tip:"可以輪流翻，看誰記得多。翻開時小聲說出位置，會更好記。",
 start(){const l=lv(),[n,w]=tier([0,3,3],[2,4,4],[4,6,4],[7,8,4],[10,10,4],[14,12,4]);this.dig=l>=6&&l%3===0;const L=this.dig?mix(range(12)).slice(0,n).map(x=>x+1):mix([...Object.keys(I),...Object.keys(A)]).slice(0,n);
  this.c=mix(L.flatMap(k=>[{k,s:0},{k,s:1}])).map(c=>({...c,up:0}));this.w=w;this.n=n;this.o=[];this.t=0;this.draw();onTap(i=>this.turn(+i));
  tray.innerHTML='<p class="note" style="margin:0">一次翻兩張，一樣的就留下來</p>';ask(this.dig?'數字要找一樣多的點點！':'翻開兩張，找出一樣的好朋友！')},
 face(c){return typeof c.k==='number'?(c.s?`<g transform="scale(${c.k>10?.85:1})">${c.k>10?`<g transform="translate(0 -18)">${many(6)}</g><g transform="translate(0 18)">${many(c.k-6)}</g>`:many(c.k)}</g>`:num(c.k,0,3,50)):I[c.k]?put(I[c.k],0,0,1.6):put(A[c.k],-40,-42,.8)},
 draw(p=-1){const w=this.w,h=Math.ceil(this.c.length/w);scene(`-16 -10 ${w*100+32} ${h*100+20}`,land(h*92,'#4a3b91')+this.c.map((c,i)=>hit(i,i%w*100+50,(i/w|0)*100+50,c.up?`<rect x="-45" y="-45" width="90" height="90" rx="18" fill="#fff6e0" ${c.up>1?'opacity=".55"':''}/>${this.face(c)}`:'<rect x="-45" y="-41" width="90" height="90" rx="18" fill="#2a2148" opacity=".35"/><rect x="-45" y="-45" width="90" height="90" rx="18" fill="#ff7d6e"/><rect x="-36" y="-36" width="72" height="72" rx="12" fill="none" stroke="#fff6e0" stroke-width="3" stroke-dasharray="2 9" stroke-linecap="round"/><g transform="scale(.8)"><path d="M0-21L6-7 21-6 9.500 4 13 19 0 11-13 19-9.500 4-21-6-6-7Z" fill="#ffc845"/></g>',c.up?'翻開的卡':`第${i+1}張卡`,i===p?'pop':'')).join(''))},
 async turn(i){const c=this.c[i];if(c.up)return;tap();c.up=1;this.o.push(i);this.draw(i);if(this.o.length<2)return;const[a,b]=this.o.map(x=>this.c[x]);this.o=[];busy=true;this.t++;
  if(a.k===b.k){await wait(350);good();a.up=b.up=2;this.draw();if(this.c.every(x=>x.up)){return win('全部找到，記性真好！')}busy=false}
  else{await wait(950);a.up=b.up=0;this.draw();busy=false;if(this.t===this.n*3+4)miss=3}},
 async hint(){if(busy)return;busy=true;const s=this.c.map(c=>c.up);this.o=[];this.c.forEach(c=>c.up=c.up||1);this.draw();ask('偷看一下，快記住！');await wait(1800);this.c.forEach((c,i)=>c.up=s[i]===2?2:0);this.draw();busy=false}
};

/* 小動物排隊 */
const QA=['fox','rabbit','bear','frog','pig'];
const ORD='一二三四五';
const qText=c=>c.t==='b'?`${NM[c.a]}在${NM[c.b]}前面。`:c.t==='f'?`${NM[c.a]}排第一個。`:c.t==='l'?`${NM[c.a]}排最後一個。`:c.t==='n'?`${NM[c.a]}不是第一個。`:`${NM[c.a]}在正中間。`;
G.queue={name:'小動物排隊',area:3,bg:'#4f61b8',dark:true,tip:"先找最確定的線索排進去，再想剩下的。",
 ok:(p,c)=>{const i=p.indexOf(c.a);return c.t==='b'?i<p.indexOf(c.b):c.t==='f'?i===0:c.t==='l'?i===p.length-1:c.t==='n'?i>0:i===(p.length-1)/2},
 start(){const[n,hard]=tier([0,3,0],[4,4,0],[8,4,1],[11,5,0],[15,5,1]),S=mix(QA).slice(0,n);
  const perm=a=>a.length<2?[a]:a.flatMap((x,i)=>perm([...a.slice(0,i),...a.slice(i+1)]).map(r=>[x,...r]));const all=perm(S);
  let pool=S.flatMap(a=>S.filter(b=>b!==a&&S.indexOf(a)<S.indexOf(b)).map(b=>({t:'b',a,b})));if(!hard)pool.push({t:'f',a:S[0]},{t:'l',a:S[n-1]});if(n%2)pool.push({t:'m',a:S[(n-1)/2]});S.slice(1).forEach(a=>pool.push({t:'n',a}));
  const good1=C=>all.filter(p=>C.every(c=>this.ok(p,c))).length===1;let C=[];for(const c of mix(pool)){C.push(c);if(good1(C))break}for(const c of[...C])if(good1(C.filter(x=>x!==c)))C=C.filter(x=>x!==c);
  this.S=S;this.C=C;this.q=Array(n).fill(null);this.pool=mix(S);this.draw();onTap(k=>{if(k[0]==='s'){const i=+k[1];if(!this.q[i])return;tap();this.q[i]=null;return this.draw()}const i=this.q.indexOf(null);tap();this.q[i]=k;this.draw(k);if(!this.q.includes(null))this.check()});
  this.cards();ask('看線索，幫大家排隊！左邊是第一個。'+C.map(qText).join(''));$('ask').textContent='看線索，幫大家排隊！左邊是第一個。'},
 cards(bad=[]){tray.innerHTML=`<div class="row" style="gap:8px">${this.C.map((c,i)=>`<button class="qc ${bad.includes(i)?'shake':''}" data-i="${i}">${animal(c.a)}<span>${{b:'在',f:'排第一個',l:'排最後一個',n:'不是第一個',m:'在正中間'}[c.t]}</span>${c.t==='b'?animal(c.b)+'<span>前面</span>':''}</button>`).join('')}</div>`;tray.querySelectorAll('.qc').forEach(b=>b.onclick=()=>say(qText(this.C[b.dataset.i])))},
 draw(p){const n=this.q.length,w=400/n;scene('0 0 400 300',land(150,'#3e4e9c')+`<rect x="-3000" y="138" width="6400" height="14" rx="7" fill="#ffc845"/>`+this.q.map((a,i)=>hit('s'+i,w*i+w/2,84,`<rect x="${-w/2+4}" y="-54" width="${w-8}" height="106" rx="20" fill="#fff" opacity="${a?.95:.35}"/>${a?put(A[a],-Math.min(44,w/2-6),-46,Math.min(44,w/2-6)/50):''}<circle cy="60" r="19" fill="${i?'#fff6e0':'#e8432e'}"/>${num(i+1,0,62,24,i?INK:'#fff')}`,a?NM[a]:`第${i+1}個位子`,a&&a===p?'pop':'')).join('')+this.pool.map((a,i)=>this.q.includes(a)?'':hit(a,w*i+w/2,232,put(A[a],-Math.min(52,w/2-2),-52,Math.min(52,w/2-2)/50),NM[a])).join(''))},
 check(){const bad=range(this.C.length).filter(i=>!this.ok(this.q,this.C[i]));if(!bad.length){busy=true;good();return win('隊伍排好了，每個線索都對！')}miss++;oops();this.cards(bad);ask('有一個線索不對。點隊伍裡的動物可以請牠出來！')},
 hint(){if(busy)return;const i=this.q.findIndex((a,j)=>a!==this.S[j]);if(i<0)return;const j=this.q.indexOf(this.S[i]);if(j>=0)this.q[j]=null;this.q=this.q.map((a,x)=>a===this.S[x]?a:null);this.q[i]=this.S[i];this.draw(this.S[i]);ask('我先幫你排好一位！');if(!this.q.includes(null))this.check()}
};

/* 寶箱密碼 */
G.chest={name:'寶箱密碼',area:3,bg:'#3f3a86',dark:true,tip:"每次只換一個，就知道是誰對了。可以問：「黃色箭頭是什麼意思？」",
 start(){const[L,K,rep]=tier([0,2,3,0],[2,3,3,0],[4,3,4,0],[7,3,5,0],[10,4,5,0],[13,4,6,0],[16,4,6,1]);this.L=L;this.k=mix(Object.keys(I)).slice(0,K);this.code=rep?range(L).map(()=>R(K)):mix(range(K)).slice(0,L);this.q=[];this.g=[];this.lock=[];this.draw();this.ui();ask('猜猜寶箱的水果密碼！打勾是對了，箭頭是要換位子，叉叉是沒有它。')},
 mark(q){const c=[...this.code],r=q.map((v,i)=>v===c[i]?(c[i]=-1,2):0);q.forEach((v,i)=>{if(!r[i]&&c.includes(v)){c[c.indexOf(v)]=-1;r[i]=1}});return r},
 ui(){tray.innerHTML=`<div class="row" style="margin-bottom:12px;gap:8px;flex-wrap:nowrap;align-items:center">${range(this.L).map(i=>`<button class="slot ${this.q[i]!=null?'on':''}" style="width:58px;height:58px;flex-basis:58px" data-s="${i}" aria-label="第${i+1}格">${this.q[i]!=null?svg('-24 -24 48 48',I[this.k[this.q[i]]],'style="width:46px"'):''}</button>`).join('')}<button class="big" id="go" style="padding:0 16px;height:58px;min-height:58px;white-space:nowrap" ${range(this.L).some(i=>this.q[i]==null)?'disabled':''}>打開</button></div><div class="row" style="flex-wrap:nowrap">${this.k.map((k,i)=>`<button class="key" data-i="${i}" aria-label="第${i+1}種水果">${svg('-24 -24 48 48',I[k])}</button>`).join('')}</div>`;
  tray.querySelectorAll('.key').forEach(b=>b.onclick=()=>{if(busy)return;const i=range(this.L).find(i=>this.q[i]==null);if(i==null)return;tap();this.q[i]=+b.dataset.i;this.ui()});tray.querySelectorAll('[data-s]').forEach(b=>b.onclick=()=>{if(busy)return;tap();this.q[+b.dataset.s]=null;this.ui()});$('go').onclick=()=>this.open()},
 draw(o){const H=this.g.slice(-4),s=Math.min(64,250/this.L);scene('0 0 400 370',land(120,'#332e70')+`<ellipse cx="200" cy="112" rx="96" ry="13" fill="#1a1433" opacity=".5"/><rect x="118" y="58" width="164" height="54" rx="8" fill="#a9643a"/><path d="M118 ${o?34:58}Q118 ${o?-26:8} 200 ${o?-26:8}Q282 ${o?-26:8} 282 ${o?34:58}Z" fill="#c98a55"/>${o?`<path d="M124 58L142 34H258L276 58Z" fill="${INK}"/><g class="pop">${put(star,130,2,1.3)}${put(star,218,4,1.2)}${put(star,170,-14,1.5)}</g>`:''}<path d="M118 56h164v9H118z" fill="#ffc845"/><rect x="184" y="50" width="32" height="34" rx="7" fill="#ffc845"/><circle cx="200" cy="64" r="5" fill="${INK}"/><path d="M200 64v11" stroke="${INK}" stroke-width="4"/>`+
   (H.length?H.map((g,j)=>`<g transform="translate(${200-(this.L-1)*s/2-14} ${154+j*58})">${g.q.map((v,i)=>`<g transform="translate(${i*(s+9)} 0)"><rect x="-27" y="-26" width="54" height="52" rx="14" fill="${['#8d88bd','#ffe08a','#b9ecb0'][g.r[i]]}"/>${put(I[this.k[v]],-2,-2,1)}<circle cx="21" cy="19" r="12" fill="${['#574c86','#f2a51f','#2f9a56'][g.r[i]]}"/><path d="${['M17 15l8 8M25 15l-8 8','M14 19h14M18 15l-4 4 4 4M24 15l4 4-4 4','M15 19l4 5 8-9'][g.r[i]]}" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>`).join('')}</g>`).join(''):num('先猜猜看，猜錯也會得到線索',200,190,22,'#fff')))},
 async open(){if(busy)return;const q=[...this.q],r=this.mark(q);this.g.push({q,r});
  if(r.every(x=>x===2)){busy=true;good();this.draw(true);return win('寶箱打開了，是星星！')}tap();this.draw();this.q=[];this.ui();if(this.g.length===this.L+5)miss=3;ask(r.includes(1)?'有水果要換位子喔！':r.includes(2)?'打勾的留著，換掉叉叉！':'這些都不是，換別的試試！')},
 hint(){if(busy)return;const i=range(this.L).find(i=>this.q[i]!==this.code[i]);if(i!=null)this.q[i]=this.code[i];this.ui();miss++;ask('我偷偷告訴你一格！')}
};

/* 誰最重 */
G.heavy={name:'誰最重',area:3,bg:'#6a4fa3',dark:true,tip:"小熊比小兔重，小兔比小雞重，那小熊和小雞呢？這是遞移推理。",
 start(){const l=lv(),[n,mode]=tier([0,3,0],[3,4,1],[6,4,2],[9,5,1],[12,5,2],[15,6,2]);this.S=mix(FR.map(f=>f[0])).slice(0,n);this.mode=mode===1?1+R(2):mode?3:0;const P=mix(range(n-1)).map(i=>[this.S[i],this.S[i+1]]);this.P=P;this.i=0;
  const w=P.length>1?2:1,h=Math.ceil(P.length/2);
  scene(`0 0 400 ${Math.max(2,h)*150}`,land(h*140,'#573f8c')+P.map(([a,b],i)=>{const f=R(2),L=f?a:b,Rr=f?b:a,x=P.length%2&&i===P.length-1?200:100+i%2*200,y=70+(i>>1)*150+(h===1?70:0);return`<g transform="translate(${x} ${y})"><path d="M0 24L20 62H-20Z" fill="#ffc845" stroke="#ffc845" stroke-width="6" stroke-linejoin="round"/><g transform="rotate(${f?-13:13} 0 24)"><rect x="-90" y="19" width="180" height="11" rx="5" fill="#fff6e0"/>${put(A[L],-92,-45,.68)}${put(A[Rr],24,-45,.68)}</g></g>`}).join(''));
  tray.innerHTML=`<div class="row" style="gap:8px;flex-wrap:nowrap">${mix(this.S).map(a=>`<button class="opt" style="flex:0 1 84px" data-a="${a}" aria-label="${NM[a]}">${animal(a)}</button>`).join('')}</div>`;
  tray.querySelectorAll('.opt').forEach(b=>b.onclick=()=>{if(busy||b.classList.contains('no'))return;const w=this.want();if(b.dataset.a===w){good();again(b,'pop');if(this.mode===3){b.classList.add('no');if(++this.i<this.S.length)return}busy=true;return win('想得好清楚，就是這樣！')}miss++;oops();again(b,'shake');ask('再看看翹翹板，往下沉的比較重！')});
  ask(['看看翹翹板，誰最重？','看看翹翹板，誰最重？','這次找最輕的！誰最輕？','從最重的開始，一個一個照順序點！'][this.mode])},
 want(){return this.mode===3?this.S[this.i]:this.mode===2?this.S.at(-1):this.S[0]},
 hint(){if(busy)return;again(tray.querySelector(`[data-a="${this.want()}"]`),'glow');ask(this.mode===2?'牠每次都翹起來喔！':'看看會跳的這位，誰比牠重？')}
};

/* ================= 第五區：看形狀 ================= */
/* 影子找主人 */
const bot=(p,dark)=>{const f=c=>dark?INK:c;return`<g stroke="${f('#574c86')}" stroke-width="8" stroke-linecap="round" fill="none">${p.a===1?'<path d="M50 24V8"/>':p.a===2?'<path d="M40 24L30 8M60 24L70 8"/>':'<path d="M36 22H64" stroke-width="12"/>'}<path d="${p.l?'M26 72L8 48':'M26 72L8 94'}"/><path d="${p.r?'M74 72L92 48':'M74 72L92 94'}"/>${p.g===0?'<path d="M38 104V122M62 104V122"/>':p.g===1?'<path d="M50 104V114"/>':'<path d="M50 104L30 122M50 104L70 122"/>'}</g>${p.a===1?`<circle cx="50" cy="7" r="7" fill="${f('#ffc845')}"/>`:p.a===2?`<circle cx="29" cy="8" r="6" fill="${f('#ffc845')}"/><circle cx="71" cy="8" r="6" fill="${f('#ffc845')}"/>`:''}${p.g===1?`<circle cx="50" cy="117" r="12" fill="${f('#574c86')}"/>`:''}<g fill="${f('#46b8e0')}">${['<circle cx="50" cy="40" r="22"/>','<rect x="26" y="20" width="48" height="40" rx="6"/>','<path d="M50 16L78 58H22Z" stroke-linejoin="round"/>'][p.h]}</g><rect x="24" y="60" width="52" height="46" rx="10" fill="${f('#e8432e')}"/>${dark?'':`<circle cx="42" cy="${p.h===2?46:39}" r="5" fill="#fff"/><circle cx="58" cy="${p.h===2?46:39}" r="5" fill="#fff"/><circle cx="42" cy="${p.h===2?46:39}" r="2.500" fill="${INK}"/><circle cx="58" cy="${p.h===2?46:39}" r="2.500" fill="${INK}"/><rect x="36" y="74" width="28" height="16" rx="5" fill="#ffc845"/>`}`};
G.shade={name:'影子找主人',area:4,bg:'#ffa877',tip:"從頭看到腳，一個地方一個地方比。",
 start(){const l=lv(),[o,rot,d]=tier([0,3,0,2],[2,4,0,2],[4,4,0,1],[7,6,0,1],[10,4,1,1],[13,6,1,1],[16,6,2,1]),D={a:3,l:2,r:2,g:3,h:3},rnd=()=>Object.fromEntries(Object.entries(D).map(([k,n])=>[k,R(n)])),key=p=>Object.values(p).join('');
  const p=rnd();if(l>=4&&p.l===p.r)p.l=1-p.r;const L=[p],s=new Set([key(p)]);if(l>=4){const m={...p,l:p.r,r:p.l};if(!s.has(key(m))){L.push(m);s.add(key(m))}}
  while(L.length<o){const q={...p};mix(Object.keys(D)).slice(0,d).forEach(k=>q[k]=(q[k]+1+R(D[k]-1))%D[k]);if(!s.has(key(q))){s.add(key(q));L.push(q)}}
  const M=mix(L);this.p=p;this.rot=rot?pick(rot===1?[90,270]:[90,180,270,135]):0;this.draw();options(this,M.map(q=>svg('-6 -4 112 136',bot(q,true),'style="padding:6px"')),M.indexOf(p),'有一個地方不一樣，再比比看！','影子找到主人了！');ask(this.rot?'機器人跌倒了！哪一個是它站好的影子？':'哪一個是機器人的影子？')},
 draw(){scene('-110 -100 220 210',land(70,'#f58a4e')+`<g transform="rotate(${this.rot})"><g transform="translate(-65 -84) scale(1.3)">${bot(this.p)}</g></g>`)},
 hint(){if(busy)return;if(this.rot){this.rot=0;this.draw();return ask('我把它扶起來了，再比比看！')}cutOne(this);ask('看看手舉高還是放下，再看看頭上！')}
};

/* 積木拼拼樂 */
G.block={name:'積木拼拼樂',area:4,bg:'#ff8f7d',tip:"先放大塊的，再找小縫。可以問：「角落適合放哪一塊？」",
 start(){const[w,h,k]=tier([0,3,2,2],[2,3,3,3],[4,4,3,4],[6,4,4,4],[9,5,4,5],[12,5,5,6],[16,6,5,7]),C=['#ffc845','#46b8e0','#8fd05c','#a97be0','#fff6e0','#ff8fb0','#2fa98c'];this.w=w;this.h=h;this.a=Math.min(62,300/w,270/h);
  for(;;){const o=Array(w*h).fill(-1),G2=mix(range(w*h)).slice(0,k).map((c,i)=>(o[c]=i,[c]));let free=w*h-k,ok=true;
   while(free&&ok){const cand=G2.map((g,i)=>[g.length,i,[...new Set(g.flatMap(c=>range(4).map(d=>gridGo(w,h,c,d))))].filter(c=>c>=0&&o[c]<0&&this.fit3([...g,c]))]).filter(x=>x[2].length&&x[0]<6);if(!cand.length){ok=false;break}cand.sort((a,b)=>a[0]-b[0]);const[,i,L]=cand[0],c=pick(L);o[c]=i;G2[i].push(c);free--}
   if(!ok||G2.some(g=>g.length<2))continue;this.pc=mix(G2).map((g,i)=>{const x0=Math.min(...g.map(c=>c%w)),y0=Math.min(...g.map(c=>c/w|0));return{c:g.map(c=>[c%w-x0,(c/w|0)-y0]),sol:[x0,y0],at:null,col:C[i]}});break}
  this.H=h*this.a+34+Math.ceil(k/3)*118;this.draw();stage.style.touchAction='none';
  const pt=e=>{const s=stage.firstElementChild,p=new DOMPoint(e.clientX,e.clientY).matrixTransform(s.getScreenCTM().inverse());return[p.x,p.y]};
  stage.onpointerdown=e=>{const t=e.target.closest('[data-p]');if(!t||busy)return;e.preventDefault();stage.setPointerCapture(e.pointerId);tap();const p=this.pc[+t.dataset.p],[x,y]=pt(e),[px,py,s]=this.pos(+t.dataset.p);p.at=null;this.dg={i:+t.dataset.p,dx:(x-px)/s,dy:(y-py)/s};this.draw();this.mv(x,y)};
  stage.onpointermove=e=>{if(this.dg)this.mv(...pt(e))};
  stage.onpointerup=stage.onpointercancel=()=>{const d=this.dg;if(!d)return;this.dg=null;const X=Math.round((d.x-this.bx())/this.a),Y=Math.round((d.y-6)/this.a),p=this.pc[d.i];if(this.can(d.i,X,Y)){p.at=[X,Y];good()}this.draw();if(this.pc.every(p=>p.at)){busy=true;win('拼滿了，一個洞都沒有！')}};
  tray.innerHTML='<div class="row"><button class="big soft" id="re">全部拿下來</button></div>';$('re').onclick=()=>{if(!busy){tap();this.pc.forEach(p=>p.at=null);this.draw()}};ask('用手指把積木拖上去，把板子拼滿！')},
 fit3(g){const x=g.map(c=>c%this.w),y=g.map(c=>c/this.w|0);return Math.max(...x)-Math.min(...x)<3&&Math.max(...y)-Math.min(...y)<3},
 bx(){return 200-this.w*this.a/2},
 cells(i,X,Y){return this.pc[i].c.map(([x,y])=>[x+X,y+Y])},
 can(i,X,Y){const t=new Set(this.pc.flatMap((p,j)=>j!==i&&p.at?this.cells(j,...p.at).map(String):[]));return this.cells(i,X,Y).every(c=>c[0]>=0&&c[1]>=0&&c[0]<this.w&&c[1]<this.h&&!t.has(String(c)))},
 pos(i){const p=this.pc[i],a=this.a;if(p.at)return[this.bx()+p.at[0]*a,6+p.at[1]*a,1];const s=Math.min(.6,34/a),W=Math.max(...p.c.map(c=>c[0]))+1,H=Math.max(...p.c.map(c=>c[1]))+1;return[67+i%3*133-W*a*s/2,this.h*a+34+(i/3|0)*118+55-H*a*s/2,s]},
 mv(x,y){const d=this.dg;d.x=x-d.dx*1;d.y=y-d.dy*1-34;stage.querySelector(`[data-p="${d.i}"]`).setAttribute('transform',`translate(${d.x} ${d.y})`)},
 draw(gh=-1){const{w,h,a}=this,b=this.bx(),P=p=>p.c.map(([x,y])=>`<rect x="${x*a+1.5}" y="${y*a+1.5}" width="${a-3}" height="${a-3}" rx="9" fill="${p.col}"/><rect x="${x*a+7}" y="${y*a+6}" width="${a-14}" height="${a*.2}" rx="5" fill="#fff" opacity=".4"/>`).join('');const L=this.pc.map((p,i)=>i);if(this.dg)L.push(L.splice(this.dg.i,1)[0]);
  scene(`0 0 400 ${this.H}`,`<rect x="-3000" y="${h*a+30}" width="7000" height="3000" fill="#f2705f"/><rect x="${b-9}" y="2" width="${w*a+18}" height="${h*a+18}" rx="18" fill="#0002"/><rect x="${b-9}" y="-3" width="${w*a+18}" height="${h*a+18}" rx="18" fill="#8a5636"/>${range(w*h).map(c=>`<rect x="${b+c%w*a+2}" y="${8+(c/w|0)*a}" width="${a-4}" height="${a-4}" rx="9" fill="#6b3f25"/>`).join('')}${gh>=0?`<g opacity=".55" class="glow" >${this.cells(gh,...this.pc[gh].sol).map(([x,y])=>`<rect x="${b+x*a+4}" y="${10+y*a}" width="${a-8}" height="${a-8}" rx="9" fill="${this.pc[gh].col}"/>`).join('')}</g>`:''}`+L.map(i=>{const[x,y,s]=this.pos(i);return`<g data-p="${i}" style="cursor:grab" transform="translate(${x} ${y}) scale(${s})"><rect x="-14" y="-14" width="${3*a}" height="${2*a}" fill="transparent" ${this.pc[i].at?'display="none"':''}/>${P(this.pc[i])}</g>`}).join(''))},
 hint(){if(busy)return;let i=this.pc.findIndex(p=>!p.at&&true);if(i<0)return;const s=this.cells(i,...this.pc[i].sol).map(String);this.pc.forEach((p,j)=>{if(p.at&&String(p.at)!==String(p.sol)&&this.cells(j,...p.at).some(c=>s.includes(String(c))))p.at=null});this.draw(i);ask('把一樣顏色的積木，放到亮亮的地方！')}
};

/* 水管接一接 */
G.pipe={name:'水管接一接',area:4,bg:'#f7a9b8',tip:"從水龍頭開始，順著水走。可以問：「水現在停在哪裡？」",
 start(){const[w,h,tree]=tier([0,3,3,0],[2,4,3,0],[4,3,3,1],[6,4,4,1],[10,5,4,1],[13,5,5,1],[17,6,6,1]);this.w=w;this.h=h;const N=w*h;let m,src;
  do{m=Array(N).fill(0);src=R(w);const seen=new Set([src]),st=[src];let last=src;
   while(st.length){const c=tree&&R(4)===0?pick(st):st.at(-1),o=range(4).filter(d=>{const q=gridGo(w,h,c,d);return q>=0&&!seen.has(q)});if(!o.length){if(!tree)break;st.splice(st.indexOf(c),1);continue}const d=pick(o),q=gridGo(w,h,c,d);m[c]|=1<<d;m[q]|=1<<(d+2)%4;seen.add(q);st.push(q)}
  }while(!tree&&m.filter(Boolean).length<w+h-1);
  this.sol=m;this.src=src;this.pop=x=>range(4).filter(d=>x>>d&1).length;this.goal=range(N).filter(i=>i!==src&&this.pop(m[i])===1);
  do this.m=m.map(x=>{for(let i=R(4);i--;)x=this.rot(x);return x});while(this.goal.filter(g=>this.wet().has(g)).length>this.goal.length/2);
  this.draw();this.t=0;onTap(k=>{k=+k;if(!this.m[k])return;tap();this.m[k]=this.rot(this.m[k]);this.draw(k);this.check();if(!busy&&++this.t===N*4)miss=3});tray.innerHTML='<p class="note" style="margin:0">點水管，它會轉一下</p>';ask('轉一轉水管，讓水流到每一朵花！')},
 rot:x=>(x<<1|x>>3)&15,
 wet(){const s=new Set([this.src]),q=[this.src];for(const c of q)for(let d=0;d<4;d++)if(this.m[c]>>d&1){const n=gridGo(this.w,this.h,c,d);if(n>=0&&!s.has(n)&&this.m[n]>>(d+2)%4&1){s.add(n);q.push(n)}}return s},
 check(){const s=this.wet();if(this.goal.every(g=>s.has(g))){busy=true;good();win('花都喝到水，全部開花了！')}},
 draw(p=-1,g=-1){const{w,h}=this,s=this.wet();scene(`-28 -44 ${w*100+56} ${h*100+68}`,land(h*88,'#ee8aa0')+plate(w*100,h*100,'#fff6e0')+range(w*h).map(i=>{const x=this.m[i],on=s.has(i),D=range(4).filter(d=>x>>d&1).map(d=>`M0 0L${DX[d]*46} ${DY[d]*46}`).join('');
   return hit(i,i%w*100+50,(i/w|0)*100+50,`<rect x="-47" y="-47" width="94" height="94" rx="16" fill="${x?'#fbe3b4':'#f5dfb0'}"/>${x?`<path d="${D}" stroke="#7a86a8" stroke-width="34" stroke-linecap="butt"/><circle r="17" fill="#7a86a8"/><path d="${D}" stroke="${on?'#35a9e6':'#c9cede'}" stroke-width="20"/><circle r="10" fill="${on?'#35a9e6':'#c9cede'}"/>`:put(I.leaf,0,0,.8)}${i===this.src?'<circle r="28" fill="#e8432e"/><path d="M0-15Q15 4 0 15Q-15 4 0-15Z" fill="#fff"/>':this.goal.includes(i)?(on?put(I.flower,0,0,1.5):'<circle r="22" fill="#69b23c"/><path d="M-10 4Q-10-14 0-16Q10-14 10 4Z" fill="#ff8fb0"/>'):''}`,x?'水管':'草地',i===p?'pop':i===g?'glow':'')}).join(''))},
 hint(){if(busy)return;const seen=new Set([this.src]),q=[this.src];let k=-1;for(const c of q){if(this.m[c]!==this.sol[c]){k=c;break}for(let d=0;d<4;d++)if(this.sol[c]>>d&1){const n=gridGo(this.w,this.h,c,d);if(!seen.has(n)){seen.add(n);q.push(n)}}}if(k<0)return;this.m[k]=this.sol[k];this.draw(-1,k);ask('我幫你轉好一節，接著往下看！');this.check()}
};

/* 摺紙剪洞 */
G.fold={name:'摺紙剪洞',area:4,bg:'#ff9aa8',tip:"家裡拿一張紙，真的摺起來剪一次，孩子會很驚喜。",
 M:{v:[(x,y)=>x<2,(x,y)=>[3-x,y]],h:[(x,y)=>y<2,(x,y)=>[x,3-y]],d:[(x,y)=>x<=y,(x,y)=>[y,x]]},
 start(){const[F,k,o]=tier([0,['v'],1,3],[2,['v','h'],2,3],[5,['v','h'],3,4],[8,['d'],2,4],[11,['q'],1,4],[14,['q','d'],2,4],[17,['q'],3,4]);const f=this.f=pick(F),ks=f==='q'?['v','h']:[f];
  const all=range(16).map(i=>[i%4,i/4|0]).filter(([x,y])=>ks.every(q=>this.M[q][0](x,y)));this.holes=mix(all.filter(([x,y])=>f!=='d'||x<y)).slice(0,k);
  const un=(H,m)=>{let L=[...H];for(const q of ks)L=L.concat(L.map(([x,y])=>m?m(q,x,y):this.M[q][1](x,y)));return[...new Set(L.map(([x,y])=>y*4+x))].sort((a,b)=>a-b)};
  const a=this.a=un(this.holes),S=[a],has=x=>S.some(s=>String(s)===String(x)),add=x=>{if(!has(x))S.push(x)};
  if(f!=='d')add(un(this.holes,(q,x,y)=>q==='v'?[x+2,y]:[x,y+2]));if(lv()<5||f==='q')add(this.holes.map(([x,y])=>y*4+x).sort((a,b)=>a-b));
  for(let g=0;S.length<o&&g<200;g++){const H=mix(all.filter(([x,y])=>f!=='d'||x<y)).slice(0,k);add(un(H))}for(;S.length<o;)add(mix(range(16)).slice(0,a.length).sort((x,y)=>x-y));
  const O=mix(S.slice(0,o));this.draw();options(this,O.map(s=>svg('-8 -8 176 176',this.sheet(s))),O.indexOf(a),'想想看，打開以後洞會在哪一邊？','猜對了，打開就是這個樣子！');ask(f==='q'?'紙摺了兩次，再剪洞。打開會變成哪一張？':'紙摺一半，再剪洞。打開會變成哪一張？')},
 sheet(H){return`<rect width="160" height="160" rx="8" fill="#46b8e0"/>${H.map(i=>`<circle cx="${i%4*40+20}" cy="${(i/4|0)*40+20}" r="13" fill="#fff"/>`).join('')}`},
 draw(open){const f=this.f,clip={v:'0 0H80V160H0Z',h:'0 0H160V80H0Z',d:'0 0L160 160H0Z',q:'0 0H80V80H0Z'}[f],ln={v:'M80 0V160',h:'M0 80H160',d:'M0 0L160 160',q:'M80 0V160M0 80H160'}[f],ar={v:'M126 60Q80 20 38 56M38 56l4-17M38 56l17-3',h:'M60 126Q20 80 56 38M56 38l-17 4M56 38l-3 17',d:'M122 40Q70 50 44 116M44 116l-4-17M44 116l15-9',q:'M126 40Q80 6 38 36M38 36l4-17M38 36l17-3M40 126Q6 80 36 60'}[f];
  scene('-14 -40 408 240',land(150,'#f27f90')+`<g><rect width="160" height="160" rx="8" fill="#46b8e0"/><path d="${ln}" stroke="#fff" stroke-width="4" stroke-dasharray="8 8"/><path d="${ar}" stroke="${INK}" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g><path d="M178 80h28M196 68l12 12-12 12" stroke="${INK}" stroke-width="7" fill="none" stroke-linecap="round" stroke-linejoin="round"/><g transform="translate(222 0)"><rect width="160" height="160" rx="8" fill="#fff" opacity=".3"/>${open?this.sheet(this.a):`<path d="M${clip}" transform="translate(4 5)" fill="#2478a0"/><path d="M${clip}" fill="#46b8e0"/>${this.holes.map(([x,y])=>`<circle cx="${x*40+20}" cy="${y*40+20}" r="13" fill="#fff"/>`).join('')}`}</g>`)},
 right(){this.draw(true)},
 hint(){if(busy)return;cutOne(this);ask('洞會像照鏡子一樣，跑到另一邊！')}
};
