/* 第六區：加減乘除樂園。規則同 more.js：單引號裡以。！？結尾的是台詞，改字要重錄。
   算式一律照「每份 × 幾份」的順序寫，和台灣課本一樣。 */
const mulSay=(a,b)=>`${a} 乘以 ${b}，等於 ${a*b}。`;      // 錄音範圍：a 2～9，b 2～6
const near=(a,n,extra=[])=>{const s=new Set([a]);for(const x of mix(extra))if(x>0&&s.size<n)s.add(x);while(s.size<n){const v=a+pick([-3,-2,-1,1,2,3]);if(v>0)s.add(v)}return[...s].sort((x,y)=>x-y)};
const numOpts=(self,L,a,no,done)=>options(self,L.map(v=>svg('-28 -28 56 56',num(v,0,2,v>9?32:38))),L.indexOf(a),no,done);
const winMul=(self,a,b,text)=>win(`${text}：${a} × ${b} = ${a*b}`,mulSay(a,b));

/* 小農夫種菜：排成長方形 */
const carrot='<path d="M0-6Q-14-22-10-26Q-3-22 0-12Q-2-28 3-30Q8-24 3-11Q12-22 15-18Q14-8 2-5Z" fill="#3fae5d"/><path d="M-11-6Q0-12 11-6Q10 12 0 24Q-10 12-11-6Z" fill="#ff8a2b"/><path d="M-8 2h7M1 9h6" stroke="#d9641a" stroke-width="2.500" stroke-linecap="round"/>';
G.garden={name:'小農夫種菜',area:5,bg:'#8fd3f5',tip:"每排一樣多，就能用乘法。可以一排一排數：「4、8、12」。",
 start(){const l=lv(),[a,b,c,d]=tier([0,2,3,2,3],[2,2,5,2,3],[5,3,6,2,4],[9,3,7,3,5],[13,4,9,3,6]);this.free=l>=7&&l%2===1;this.c=a+R(b-a+1);this.r=c+R(d-c+1);
  if(this.free){this.N=pick(l<11?[6,8,10,12]:l<15?[12,15,16,18,20]:[18,20,24,28,30,36]);this.c=range(10).slice(2).find(x=>this.N%x===0&&this.N/x<=6&&this.N/x>=2);this.r=this.N/this.c}else this.N=this.c*this.r;
  this.x=1;this.y=1;this.draw();this.ui();ask(this.free?'種出剛剛好這麼多棵！每一排都要一樣多，也不能只種一排。':'看看牌子，每排種幾棵，要種幾排？')},
 ui(){const st=(k,t)=>`<div style="flex:1;text-align:center"><p style="margin-bottom:6px">${t}</p><div class="row" style="gap:6px;flex-wrap:nowrap"><button class="key" style="max-width:64px;height:58px;font-size:34px" data-k="${k}" data-v="-1" aria-label="${t}減一">−</button><b id="n${k}" style="font-size:34px;font-weight:400;width:32px;line-height:58px">${this[k]}</b><button class="key" style="max-width:64px;height:58px;font-size:34px" data-k="${k}" data-v="1" aria-label="${t}加一">＋</button></div></div>`;
  tray.innerHTML=`<div class="row" style="flex-wrap:nowrap;gap:14px">${st('x','每排幾棵')}${st('y','種幾排')}</div>${this.free?'<div class="row" style="margin-top:12px"><button class="big" id="ok">種好了</button></div>':''}`;
  tray.querySelectorAll('[data-k]').forEach(b=>b.onclick=()=>{if(busy)return;const k=b.dataset.k,v=this[k]+ +b.dataset.v;if(v<1||v>(k==='x'?9:6))return oops();this[k]=v;tap();$('n'+k).textContent=v;this.draw();if(!this.free&&this.x===this.c&&this.y===this.r)this.total()});
  if(this.free)$('ok').onclick=()=>{if(busy)return;const n=this.x*this.y;if(n===this.N&&this.x>1&&this.y>1){busy=true;good();this.draw(true);return winMul(this,this.x,this.y,'種得真整齊')}miss++;oops();ask(n===this.N?'數量對了！不過要種兩排以上喔。':n>this.N?'種太多了，少種一點！':'還不夠，再多種一點！')}},
 async total(){busy=true;good();await wait(700);busy=false;this.q=true;ask('種好了！一共有幾棵？');numOpts(this,near(this.N,lv()<3?3:4,[this.N-this.c,this.N+this.c,this.c+this.r]),this.N,'一排一排加加看！','');tray.querySelectorAll('.opt').forEach((b,i)=>{if(i===this.ansI)b.onclick=()=>{if(busy)return;busy=true;good();again(b,'pop');this.draw(true);winMul(this,this.c,this.r,`每排 ${this.c} 棵，種 ${this.r} 排`)}})},
 draw(sum){const{x,y}=this,s=Math.min(48,300/x,210/y),W=x*s,x0=200-W/2,y0=112+(214-y*s)/2;
  scene('0 0 400 340',land(96,'#79c257')+`<circle cx="352" cy="34" r="26" fill="#ffd95a"/>${put(tree,-6,8,.86)}<rect x="22" y="104" width="356" height="230" rx="24" fill="#6b3f25"/><rect x="22" y="100" width="356" height="226" rx="24" fill="#8f5a35"/><path d="M196 74V104" stroke="#6b3f25" stroke-width="10"/><rect x="92" y="14" width="212" height="64" rx="14" fill="#fff6e0" stroke="#c98a55" stroke-width="5"/>${this.free?num(`一共 ${this.N} 棵`,198,48,32):num(`每排 ${this.c} 棵`,198,34,24)+num(`種 ${this.r} 排`,198,62,24)}`+
   range(y).map(r=>`<rect x="${x0-6}" y="${y0+r*s+s*.62}" width="${W+12}" height="${s*.3}" rx="${s*.15}" fill="#6b3f25"/>${range(x).map(c=>put(carrot,x0+c*s+s/2,y0+r*s+s*.48,s/56)).join('')}${sum?`<circle cx="${Math.min(356,x0+W+20)}" cy="${y0+r*s+s/2}" r="15" fill="#ffc845"/>${num(sum==='h'&&r===y-1?'？':(r+1)*x,Math.min(356,x0+W+20),y0+r*s+s/2+1,17)}`:''}`).join(''))},
 hint(){if(busy)return;if(this.q&&!this.free){this.draw('h');if(miss>=2)cutOne(this);return ask('看黃色數字，一排一排加上去！')}
  const k=this.x!==this.c?'x':'y',v=this[k]<(k==='x'?this.c:this.r)?1:-1;if(this.free)this.draw(true);if(this.x===this.c&&this.y===this.r)again($('ok'),'glow');else again(tray.querySelector(`[data-k="${k}"][data-v="${v}"]`),'glow');ask('按按看會跳的按鈕！')}
};
{const st=G.garden.start;G.garden.start=function(){this.q=false;st.call(this)}}

/* 青蛙跳跳：一次跳一樣遠 */
G.hop={name:'青蛙跳跳',area:5,bg:'#6cc9d8',tip:"跳一次、兩次、三次，邊跳邊數落在哪裡，就是在背乘法。",
 start(){const l=lv(),[K,a,b,off]=tier([0,[2],2,3,0],[2,[2,3],2,4,0],[4,[2,3,5],3,5,0],[7,[3,4,5],3,6,0],[10,[2,3,4,5,6],3,6,0],[13,[3,4,5,6],3,5,1],[17,[4,5,6,7],3,5,1]);
  do{this.k=pick(K);this.n=a+R(b-a+1);this.s=off&&R(3)?1+R(5):0;this.T=this.s+this.k*this.n}while(this.T>(l<4?10:l<7?20:30));
  this.size=l>=5&&l%2===1;this.max=this.T<=10?10:this.T<=20?20:30;this.draw();const a0=this.size?this.k:this.n,L=near(a0,l<2?3:4,[a0-1,a0+1,a0+2]);
  this.a0=a0;this.L=L;tray.innerHTML=`<p class="note" style="font-size:22px">每次跳 <b style="color:#e8432e;font-weight:400">${this.size?'？':this.k}</b> 格，跳 <b style="color:#e8432e;font-weight:400">${this.size?this.n:'？'}</b> 次</p><div class="row" style="gap:12px;flex-wrap:nowrap">${L.map(v=>`<button class="opt" data-v="${v}" aria-label="${v}">${svg('-28 -28 56 56',num(v,0,2,38))}</button>`).join('')}</div>`;
  tray.querySelectorAll('.opt').forEach(b=>b.onclick=()=>{if(!busy&&!b.classList.contains('no'))this.run(+b.dataset.v,b)});
  ask(this.size?'只能跳這麼多次，每次要跳幾格，才會跳到花那裡？':'青蛙每次都跳一樣遠，要跳幾次，才會跳到花那裡？')},
 xy(v){return v===0?[20,34]:[(v-1)%10*39+25,((v-1)/10|0)*82+98]},
 draw(marks=[]){const h=this.max/10*82+70;scene(`-6 -8 412 ${h}`,`<g fill="#fff" opacity=".25"><path d="M-300 40h160M500 150h180M-240 260h120" stroke="#fff" stroke-width="8" stroke-linecap="round"/></g>${land(h+10,'#4fb0c4')}<path d="M-3000 4H50Q64 34 46 62H-3000Z" fill="#f0d59a"/>`+range(this.max).map(i=>{const v=i+1,[x,y]=this.xy(v),m=marks.includes(v);return`<g transform="translate(${x} ${y})"><ellipse cy="10" rx="18" ry="13" fill="#2a2148" opacity=".15"/><path d="M0 4L15-3A18 14 0 1 1 7-8Z" transform="translate(0 4)" fill="${m?'#ffc845':v===this.T?'#ff8fb0':'#5fbf55'}"/>${num(v,-1,10,15)}${v===this.T?put(I.flower,0,-17,.85):''}</g>`}).join('')+`<g class="mover" id="fx"><g id="fxi">${put(A.frog,-22,-34,.44)}</g></g>`);this.place(this.s)},
 place(v){const[x,y]=this.xy(v);$('fx').style.transform=`translate(${x}px,${y}px)`},
 async run(v,b){busy=true;const k=this.size?v:this.k,n=this.size?this.n:v,M=[];let p=this.s;
  for(let i=0;i<n;i++){p+=k;if(p>this.max){miss++;oops();ask('跳過頭了，掉進水裡啦！');again($('fxi'),'shake');await wait(1100);return this.reset(b)}M.push(p);this.draw(M.slice(0,-1));this.place(p-k);void $('fx').getBoundingClientRect();this.place(p);tone([400+i*60]);await wait(520)}
  this.draw(M);this.place(p);if(p===this.T){good();return this.s?win(`從 ${this.s} 開始，每次跳 ${k} 格，跳了 ${n} 次`,'算得真準，跳到花上面了！'):winMul(this,k,n,`每次 ${k} 格，跳 ${n} 次`)}
  miss++;oops();ask(p>this.T?'跳過頭了，換小一點的數字！':'還沒跳到，換大一點的數字！');await wait(1300);this.reset(b)},
 reset(b){b.classList.add('no');this.draw();busy=false;if(miss===2)this.hint()},
 hint(){if(busy)return;if(this.size){const b=[...tray.querySelectorAll('.opt')].filter(x=>+x.dataset.v!==this.a0&&!x.classList.contains('no'));if(b.length>1)pick(b).classList.add('no');else again(tray.querySelector(`[data-v="${this.a0}"]`),'glow');return ask('先猜一個小的數字，看看會跳到哪裡！')}
  this.draw(range(this.n).map(i=>this.s+this.k*(i+1)));ask('數一數，黃色的荷葉有幾片！')}
};

/* 瓢蟲點點：每隻一樣多 */
const SPOT=[[-15,-8],[15,-8],[-15,14],[15,14],[-26,4],[26,4],[-9,30],[9,30],[0,3]];
const bug=(k,q)=>`<ellipse cy="40" rx="38" ry="7" fill="#2a2148" opacity=".18"/><path d="M-10-34L-19-48M10-34L19-48" stroke="${INK}" stroke-width="4" stroke-linecap="round"/><circle cy="-24" r="19" fill="${INK}"/><circle cx="-7" cy="-29" r="4.500" fill="#fff"/><circle cx="7" cy="-29" r="4.500" fill="#fff"/><ellipse cy="8" rx="40" ry="35" fill="#e8432e"/><path d="M40 8A40 35 0 0 1-22 37Q28 36 40 8Z" fill="#b02c1b" opacity=".6"/><path d="M0-27V43" stroke="${INK}" stroke-width="3"/>${q?'':(k%2?[SPOT[8],...SPOT.slice(0,k-1)]:SPOT.slice(0,k)).map(([x,y])=>`<circle cx="${x}" cy="${y}" r="5.500" fill="${INK}"/>`).join('')}`;
const cover='<path d="M-46 30Q-54-22 0-26Q54-22 46 30Q0 54-46 30Z" fill="#3fae5d"/><path d="M-40 28Q0 4 40 28M0-24V40" stroke="#2f8a48" stroke-width="4" fill="none" stroke-linecap="round"/>';
G.bugs={name:'瓢蟲點點',area:5,bg:'#a9dc7c',tip:"葉子蓋住了也沒關係，因為每隻都一樣多。這就是乘法好用的地方。",
 start(){const l=lv(),[a,b,c,d]=tier([0,1,3,2,3],[2,2,4,2,4],[5,2,5,2,4],[8,3,6,3,5],[12,3,8,3,6],[17,5,9,4,6]);this.k=Math.max(l?2:1,a+R(b-a+1));if(this.k<2)this.k=2;this.n=c+R(d-c+1);this.hide=l>=4;this.div=l>=9&&l%2===1;this.N=this.k*this.n;this.draw();
  if(this.div)numOpts(this,near(this.n,4,[this.n-1,this.n+1]),this.n,'再想想，每一隻的點點都一樣多！','');else numOpts(this,near(this.N,l<2?3:4,[this.N-this.k,this.N+this.k,this.k+this.n]),this.N,'再想想，每一隻的點點都一樣多！','');
  const b0=tray.querySelectorAll('.opt')[this.ansI];b0.onclick=()=>{if(busy)return;busy=true;good();again(b0,'pop');this.draw(true,true);winMul(this,this.k,this.n,`每隻 ${this.k} 點，有 ${this.n} 隻`)};
  ask(this.div?'每一隻的點點都一樣多，葉子下面一共有幾隻瓢蟲？':this.hide?'每一隻的點點都一樣多！葉子蓋住了，猜猜一共有幾個點點？':'每一隻瓢蟲都一樣，一共有幾個點點？')},
 draw(sum,open){const n=this.n,w=n===4?2:3,h=Math.ceil(n/w),W=400/w;
  if(this.div&&!open){scene('0 0 400 300',land(120,'#7cbf4f')+`<g transform="translate(92 140) scale(1.35)">${bug(this.k)}</g><g transform="translate(276 150) scale(2.1)">${cover}</g><rect x="186" y="126" width="180" height="58" rx="18" fill="#fff6e0"/>${num(`一共 ${this.N} 點`,276,157,28)}${num(`每隻 ${this.k} 點`,92,228,24)}${sum?num(range(this.n).map(i=>(i+1)*this.k).slice(0,3).join('、')+'……',200,276,30,'#a92716'):''}`);return}
  scene(`0 0 400 ${Math.max(2,h)*142}`,land(h*120,'#7cbf4f')+range(n).map(i=>{const row=i/w|0,k=row===h-1?n-row*w:w,x=200+((i%w)-(k-1)/2)*W,y=64+row*142+(h===1?70:0),hid=this.hide&&i&&!open;return`<g transform="translate(${x} ${y})">${bug(this.k,hid)}${hid?`<g transform="translate(0 6)">${cover}</g>`:''}${sum?`<circle cx="36" cy="38" r="19" fill="#ffc845" stroke="#fff" stroke-width="3"/>${num(i===n-1&&!open?'？':(i+1)*this.k,36,39,20)}`:''}</g>`}).join(''))},
 hint(){if(busy)return;this.draw(true);if(this.div||miss>=2)cutOne(this);ask(this.div?'一隻一隻加上去，加到一共的數字為止！':'跟著黃色數字，一隻一隻加上去！')}
};

/* 神奇數字機：找出規則 */
G.robo={name:'神奇數字機',area:5,bg:'#ffb870',tip:"先看第一組差多少，再用第二組檢查猜得對不對。",
 start(){const l=lv(),RULE=tier([0,['+1','+2']],[2,['+3','-1','-2','+5']],[4,['×2']],[5,['×2','+4','-3']],[7,['×3','×2','+6']],[9,['×3','×4','×5','-4']],[12,['×2+1','×3','×2-1','×4']],[15,['×3+1','×2+3','×3-1','×5','×6']])[0],t=pick(RULE);
  const m=t.match(/^(?:×(\d))?([+-]\d)?$/),mul=+(m[1]||1),add=+(m[2]||0),f=x=>x*mul+add;this.t=t.replace('-','−');this.t=this.t.replace('+','＋');
  const lo=mul===1&&add<0?1-add:1,hi=mul>1?(l<9?5:6):lo+7;const X=mix(range(hi-lo+1).map(i=>i+lo)).slice(0,4),q=X.pop();X.sort((a,b)=>a-b);this.inv=l>=8&&l%2===0;this.P=[...X.map(x=>[x,f(x)]),[q,f(q)]];const a=this.inv?q:f(q);
  this.draw();numOpts(this,near(a,l<2?3:4,mul>1&&!this.inv?[q+f(X[0])-X[0],f(q)+mul]:[]),a,'再看看前面幾組，它們怎麼變的？','你發現數字機的祕密了！');ask(this.inv?'這次倒過來想，放進去的數字是多少？':'數字放進機器會變！看看前面，最後一個會變成多少？')},
 draw(show,full){scene('0 0 400 340',land(300,'#f09a45')+`<rect x="126" y="24" width="148" height="306" rx="30" fill="#4a3b91"/><rect x="126" y="24" width="148" height="294" rx="30" fill="#6a58bd"/><path d="M200 24V6" stroke="#4a3b91" stroke-width="7"/><circle cx="200" cy="4" r="9" fill="#e8432e"/><rect x="146" y="40" width="108" height="46" rx="14" fill="#2a2148"/>${show?num(this.t,200,64,30,'#ffc845'):`<circle cx="180" cy="62" r="8" fill="#8fe3ea"/><circle cx="220" cy="62" r="8" fill="#8fe3ea"/><path d="M192 73q8 6 16 0" stroke="#8fe3ea" stroke-width="3" fill="none" stroke-linecap="round"/>`}`+
  this.P.map(([a,b],i)=>{const y=122+i*56,L=i===3,q=(v,on)=>L&&on&&!full?num('？',0,2,30,'#e8432e'):num(v,0,2,30);return`<path d="M96 ${y}H300M290 ${y-9}l11 9-11 9" stroke="${L?'#ffc845':'#fff6e0'}" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>${[[56,a,this.inv],[344,b,!this.inv]].map(([x,v,on])=>`<g transform="translate(${x} ${y})"><circle r="25" fill="${L&&on?'#ffd9d2':'#fff6e0'}" stroke="${L?'#e8432e':'none'}" stroke-width="4"/>${q(v,on)}</g>`).join('')}`}).join(''))},
 right(){this.draw(true,true)},hint(){if(busy)return;this.draw(true);if(miss>=2)cutOne(this);ask('機器的螢幕，告訴你它的祕密了！')}
};

/* 火箭算式：湊出目標 */
G.rocket={name:'火箭算式',area:5,bg:'#28366b',dark:true,tip:"同一個答案常常有好幾種算法。成功後可以問：「還能怎麼湊？」",
 calc(n,o){let v=n[0],i=0;if(o[0]==='×'){v*=n[1]}else if(o[0]==='+')v+=n[1];else v-=n[1];if(o[1])v=o[1]==='+'?v+n[2]:v-n[2];return v},
 start(){const[ops,hi,cards,three]=tier([0,['+'],4,4,0],[2,['+'],6,4,0],[3,['-'],7,4,0],[5,['×'],4,4,0],[7,['+','-'],8,4,0],[9,['×'],6,5,0],[11,['+','-','×'],6,5,0],[14,['×'],5,5,'+'],[17,['×'],6,5,'-']);
  do{this.so=[pick(ops),...(three?[three]:[])];this.sn=range(three?3:2).map((_,i)=>this.so[0]==='×'&&i<2?2+R(hi-1):1+R(hi));this.T=this.calc(this.sn,this.so)}while(this.T<1||this.so[0]==='-'&&this.T>hi-2||this.so[0]==='+'&&ops.length>1&&this.T<4);
  this.ops=ops;const s=[...this.sn];while(s.length<cards){const v=1+R(Math.max(5,hi));if(s.filter(x=>x===v).length<1)s.push(v)}this.cards=mix(s);this.o=ops.length>1?[null,...this.so.slice(1)]:[...this.so];this.n=Array(this.sn.length).fill(null);this.draw();this.ui();
  ask(ops.length>1?'選數字，也選符號，算出火箭上的數字！':this.so[0]==='×'?'乘號就是一樣多的好幾份。選數字，算出火箭上的數字！':'選數字卡放進格子，算出火箭上的數字！')},
 sym:o=>o==null?'？':o==='-'?'−':o==='+'?'＋':'×',
 ui(){const f=this.n.length>2?28:34;const N=i=>`<button class="slot ${this.n[i]!=null?'on':''}" style="width:56px;height:56px;flex-basis:56px;font-size:${f}px" data-s="${i}" aria-label="第${i+1}個數字">${this.n[i]!=null?this.cards[this.n[i]]:''}</button>`,O=i=>this.ops.length>1&&!i?`<button class="key" id="op" style="flex:0 0 52px;height:56px;font-size:32px;color:#e8432e" aria-label="換符號">${this.sym(this.o[0])}</button>`:`<b style="font-size:32px;font-weight:400;line-height:56px">${this.sym(this.o[i])}</b>`;
  tray.innerHTML=`<div class="row" style="flex-wrap:nowrap;gap:8px;margin-bottom:12px">${N(0)}${O(0)}${N(1)}${this.n.length>2?O(1)+N(2):''}<b style="font-size:32px;font-weight:400;line-height:56px;white-space:nowrap">＝ ${this.T}</b></div><div class="row" style="flex-wrap:nowrap">${this.cards.map((v,i)=>`<button class="key" style="font-size:34px;${this.n.includes(i)?'visibility:hidden':''}" data-i="${i}">${v}</button>`).join('')}</div>`;
  tray.querySelectorAll('[data-i]').forEach(b=>b.onclick=()=>{const k=this.n.indexOf(null);if(busy||k<0)return;tap();this.n[k]=+b.dataset.i;this.ui();this.check()});
  tray.querySelectorAll('[data-s]').forEach(b=>b.onclick=()=>{if(busy)return;tap();this.n[+b.dataset.s]=null;this.ui();this.draw()});
  if($('op'))$('op').onclick=()=>{if(busy)return;tap();this.o[0]=this.ops[(this.ops.indexOf(this.o[0])+1)%this.ops.length];this.ui();this.check()}},
 draw(v,go){scene('0 0 400 330',`<g fill="#fff">${range(34).map(i=>`<circle cx="${i*137%760-180}" cy="${i*71%400-70}" r="${1.500+i%3}" opacity=".7"/>`).join('')}</g><circle cx="56" cy="50" r="32" fill="#ffe08a"/><circle cx="68" cy="42" r="27" fill="#28366b"/>${land(292,'#1d2850')}<g class="${go?'lift':''}">${go||v!=null?`<path d="M176 268Q200 ${go?350:300} 224 268Z" fill="#ffc845"/><path d="M186 268Q200 ${go?318:286} 214 268Z" fill="#e8432e"/>`:''}<path d="M150 190L112 262L156 250ZM250 190L288 262L244 250Z" fill="#e8432e"/><path d="M200 10Q262 74 252 200L240 268H160L148 200Q138 74 200 10Z" fill="#fff6e0"/><path d="M200 10Q262 74 252 200L240 268H206Q240 130 200 10Z" fill="#e6d3a3"/><path d="M200 10Q230 42 243 84H157Q170 42 200 10Z" fill="#e8432e"/><circle cx="200" cy="146" r="44" fill="#4a5fa8"/><circle cx="200" cy="146" r="36" fill="#8fe3ea"/>${num(this.T,200,149,42)}</g>${v!=null&&!go?`<g class="pop"><rect x="272" y="96" width="112" height="70" rx="20" fill="#fff"/><path d="M284 150L256 168L300 160Z" fill="#fff"/>${num('是 '+v,328,132,32,'#e8432e')}</g>`:''}`)},
 check(){if(this.n.includes(null)||this.o[0]==null)return;const N=this.n.map(i=>this.cards[i]),v=this.calc(N,this.o);
  if(v===this.T){busy=true;good();this.draw(v,true);const e=N[0]+' '+this.sym(this.o[0])+' '+N[1]+(this.o[1]?' '+this.sym(this.o[1])+' '+N[2]:'')+' = '+v;return this.o[0]==='×'&&!this.o[1]&&LINES3.includes(mulSay(N[0],N[1]))?win(e,mulSay(N[0],N[1])):win(e,'算對了，火箭升空囉！')}
  miss++;oops();this.draw(v);ask(v>this.T?'算出來太大了，點一下格子，換別張試試！':'算出來太小了，點一下格子，換別張試試！')},
 hint(){if(busy)return;if(this.o[0]!==this.so[0]){this.o[0]=this.so[0];this.ui();ask('符號幫你選好了，再想想數字！');return this.check()}
  const i=this.sn.findIndex((x,j)=>this.n[j]==null||this.cards[this.n[j]]!==x);if(i<0)return;const used=this.n.filter((x,j)=>x!=null&&j!==i&&this.cards[x]===this.sn[j]);const c=this.cards.findIndex((x,k)=>x===this.sn[i]&&!used.includes(k));this.n=this.n.map(x=>x===c?null:x);this.n[i]=c;this.ui();ask('我先幫你放好一張！');this.check()}
};
