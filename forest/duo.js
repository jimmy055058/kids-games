/* 第七區：跟爸媽一起玩。兩個人用一支手機；0 是小朋友（小雞），1 是爸媽（小熊）。
   單引號裡以。！？結尾的是台詞，改字要重錄。 */
const PL=[['chick','小朋友','#ff9dbb'],['bear','爸媽','#e0a878']];
const badge=(w,t)=>`<div style="display:flex;align-items:center;justify-content:center;gap:10px;font-size:22px"><span style="width:52px;height:52px;border-radius:50%;background:${PL[w][2]};padding:3px">${animal(PL[w][0])}</span><span>${t}</span></div>`;
const champ=w=>w?'爸媽贏了這一局，再來一局換你贏！':'小朋友贏了，好厲害！';
const TEAM='你們是最佳搭檔！';

/* 合力開船：一人管左右，一人管上下 */
const boat='<ellipse cy="32" rx="40" ry="8" fill="#fff" opacity=".6"/><path d="M-38 8H38L26 32H-26Z" fill="#e8432e"/><path d="M-34 16H34L31 22H-31Z" fill="#fff6e0"/><path d="M-3-38H3V8H-3Z" fill="#8a5636"/><path d="M5-36Q34-20 32 2H5Z" fill="#fff"/><path d="M-5-30Q-24-16-26 2H-5Z" fill="#ffc845"/>';
G.boat={name:'合力開船',area:6,bg:'#58bfe0',tip:"一個人管左右，一個人管上下，要先商量才到得了。下一關會交換。",
 go(c,d){const w=this.w,x=c%w+DX[d],y=(c/w|0)+DY[d],m=y*w+x;return x<0||y<0||x>=w||y>=this.h||this.rock.has(m)?-1:m},
 best(p,left){return search(p+'|'+left.join(),s=>s.endsWith('|'),s=>{const[c,l]=s.split('|');return[0,1,2,3].map(d=>[d,this.go(+c,d)]).filter(x=>x[1]>=0).map(([d,m])=>[d,m+'|'+l.split(',').filter(x=>x&&+x!==m).join()])})?.path},
 start(){const l=lv(),[w,h,k,t,sl]=tier([0,4,4,3,1,6],[2,5,5,6,2,5],[5,5,5,7,3,4],[8,6,6,11,3,3],[12,6,6,12,4,2],[16,7,7,16,4,1]);this.w=w;this.h=h;let b;
  do{const m=mix(range(w*h));this.p0=m[0];this.gem0=m.slice(1,1+t).sort((a,b)=>a-b);this.rock=new Set(m.slice(1+t,1+t+k));b=this.best(this.p0,this.gem0)}while(!b||b.length<t*2+1);
  this.d=b.length;this.sl=sl;this.H=l%2;this.reset();ask(this.H?'一起開船拿寶箱！這次爸媽管左右，小朋友管上下。':'一起開船拿寶箱！小朋友管左右，爸媽管上下。')},
 reset(){this.p=this.p0;this.gem=[...this.gem0];this.oil=this.cap=this.d+this.sl+(miss>=2?4:0);this.draw();this.ui()},
 ui(){const half=(w,D)=>`<div style="flex:1;background:${PL[w][2]};border-radius:22px;padding:8px"><p style="text-align:center;font-size:18px;display:flex;align-items:center;justify-content:center;gap:4px;margin-bottom:6px">${animal(PL[w][0],'style="width:32px"')}${PL[w][1]}</p><div class="row" style="flex-wrap:nowrap">${D.map(d=>`<button class="key" data-d="${d}" aria-label="${'上右下左'[d]}" style="box-shadow:0 5px 0 #0003">${arrow(d)}</button>`).join('')}</div></div>`;
  tray.innerHTML=`<div style="display:flex;align-items:center;gap:8px;margin-bottom:10px"><span style="flex:none">船還有油</span><div class="meter"><i id="oil"></i></div><b id="on" style="font-weight:400;font-size:22px;width:28px;text-align:right"></b></div><div class="row" style="flex-wrap:nowrap">${half(0,this.H?[0,2]:[3,1])}${half(1,this.H?[3,1]:[0,2])}</div>`;
  tray.querySelectorAll('[data-d]').forEach(b=>b.onclick=()=>this.move(+b.dataset.d));this.fuel()},
 fuel(){$('oil').style.width=this.oil/this.cap*100+'%';$('on').textContent=this.oil},
 xy(c){return[c%this.w*100+50,(c/this.w|0)*100+50]},
 draw(){const{w,h}=this;scene(`-24 -24 ${w*100+48} ${h*100+48}`,`<rect x="-3000" y="-3000" width="7000" height="7000" fill="#3aa6cc" opacity=".35"/>`+range(w*h).map(c=>{const[x,y]=this.xy(c);return`<g transform="translate(${x} ${y})"><rect x="-47" y="-47" width="94" height="94" rx="20" fill="${(c%w+(c/w|0))%2?'#7fd2ec':'#8fdaf0'}"/>${this.rock.has(c)?'<ellipse cy="30" rx="40" ry="10" fill="#fff" opacity=".6"/><path d="M-36 30Q-40-8-12-22Q18-36 32-4Q42 14 36 30Z" fill="#8a87b8"/><path d="M12 30Q26 6 14-18Q28-14 32-4Q42 14 36 30Z" fill="#6b679c"/>':this.gem.includes(c)?`<g transform="translate(-38 -40) scale(.76)">${ICON.chest[1]}</g>`:'<path d="M-20 6q10-9 20 0t20 0" stroke="#fff" stroke-width="4" fill="none" opacity=".5" stroke-linecap="round"/>'}</g>`}).join('')+`<g class="mover" id="fx"><g id="fxi">${boat}</g></g>`);this.place()},
 place(){const[x,y]=this.xy(this.p);$('fx').style.transform=`translate(${x}px,${y}px)`},
 async move(d){if(busy)return;const m=this.go(this.p,d);if(m<0){oops();return again($('fxi'),'shake')}
  this.p=m;this.oil--;this.fuel();this.place();tone([360+d*40],'sine');
  if(this.gem.includes(m)){good();this.gem=this.gem.filter(x=>x!==m);busy=true;await wait(330);busy=false;this.draw();if(!this.gem.length){busy=true;return win('寶箱全部拿到，合作成功！',undefined,TEAM)}}
  if(!this.oil){busy=true;miss++;oops();ask('船沒油了！一起想想怎麼走比較近，再出發。');await wait(1900);busy=false;this.reset()}},
 hint(){if(busy)return;const p=this.best(this.p,this.gem);if(p.length>this.oil){this.reset();return ask('這條路太遠了，我們從頭出發！')}again(tray.querySelector(`[data-d="${p[0]}"]`),'glow');ask('按按看會跳的按鈕！')}
};

/* 你說我排：聽描述排圖 */
G.talk={name:'你說我排',area:6,bg:'#ffc3a0',tip:"說清楚「上面、下面、左邊、右邊、中間」。排錯了別急，再說一次就好。",
 start(){const l=lv(),[n,k]=tier([0,3,2],[2,3,3],[5,3,4],[8,3,5],[11,4,5],[15,4,6]);this.n=n;this.say=l%2?0:1;const K=mix([...Object.keys(I),'fox','frog','pig','cat']).slice(0,Math.min(5,k+1));this.K=K;this.T=Array(n*n).fill(null);mix(range(n*n)).slice(0,k).forEach((c,i)=>this.T[c]=i<K.length-1?K[i]:pick(K));this.B=Array(n*n).fill(null);this.sel=K[0];this.gate(true)},
 pic(k,s=1.5){return I[k]?put(I[k],0,0,s):put(A[k],-50*s*.5,-52*s*.5,s*.5)},
 gate(first){this.ph=0;onTap(()=>{});scene('0 0 300 300',land(230,'#ff9d6e')+`<g transform="translate(75 60) scale(1.5)">${A[PL[this.say][0]]}</g><rect x="60" y="196" width="180" height="60" rx="20" fill="#fff6e0"/>${num(PL[this.say][1]+'才能看',150,227,25)}`);
  tray.innerHTML='<div class="row"><button class="big" id="see">偷看圖片</button></div>';$('see').onclick=()=>{tap();this.look()};
  ask(first?(this.say?'爸媽偷看圖片，記住，再用說的教小朋友排！':'小朋友偷看圖片，記住，再用說的教爸媽排！'):'另外一個人先閉上眼睛喔！')},
 look(){this.ph=1;this.grid(this.T);tray.innerHTML='<div class="row"><button class="big" id="see">記好了，蓋起來</button></div>';$('see').onclick=()=>{tap();this.build();ask(this.say?'爸媽用說的，小朋友來排排看！':'小朋友用說的，爸媽來排排看！')}},
 build(){this.ph=2;this.grid(this.B);this.pal();onTap(c=>{if(this.ph!==2)return;c=+c;tap();this.B[c]=this.B[c]===this.sel?null:this.sel;this.grid(this.B,x=>x===c?'pop':'')})},
 pal(){tray.innerHTML=`<div class="row" style="flex-wrap:nowrap;margin-bottom:12px">${this.K.map((k,i)=>`<button class="key" data-i="${i}" aria-label="第${i+1}種" aria-pressed="${k===this.sel}">${svg('-26 -26 52 52',this.pic(k,1))}</button>`).join('')}</div><div class="row" style="flex-wrap:nowrap"><button class="big soft" id="pk" style="font-size:19px;padding:0 16px">再偷看一次</button><button class="big" id="ok">比比看</button></div>`;
  tray.querySelectorAll('.key').forEach(b=>b.onclick=()=>{tap();this.sel=this.K[b.dataset.i];this.pal()});$('pk').onclick=()=>{if(!busy){tap();this.gate()}};
  $('ok').onclick=()=>{if(busy)return;const bad=range(this.n**2).filter(c=>this.B[c]!==this.T[c]);if(!bad.length){busy=true;good();return win('排得一模一樣，說得清楚，聽得仔細！',undefined,TEAM)}miss++;oops();this.grid(this.B,c=>bad.includes(c)&&this.B[c]?'shake':'');ask(bad.some(c=>this.B[c])?'會動的地方不一樣，再說一次給他聽！':'還少了一些東西，再問問看！')}},
 grid(g,cls=()=>''){const n=this.n;scene(`-24 -24 ${n*100+48} ${n*100+48}`,land(n*88,'#ff9d6e')+plate(n*100,n*100,'#8f5a35')+range(n*n).map(c=>hit(c,c%n*100+50,(c/n|0)*100+50,`<rect x="-46" y="-46" width="92" height="92" rx="16" fill="#fff6e0"/>${g[c]?this.pic(g[c]):''}`,g[c]?'有東西':'空格',cls(c))).join(''))},
 hint(){if(busy)return;if(this.ph!==2)return ask('可以說在上面、下面、左邊、右邊，還是中間！');const c=range(this.n**2).find(c=>this.B[c]!==this.T[c]);if(c==null)return ask('都排好了，按比比看！');this.B[c]=this.T[c];this.grid(this.B,x=>x===c?'glow':'');ask('我幫你們排好一格！')}
};

/* 心有靈犀：猜對方選什麼 */
const HQ=()=>[['最想吃哪一個？',['apple','banana','fish','cookie','berry','carrot']],['最想跟誰當好朋友？',['fox','rabbit','panda','lion','penguin','monkey']],['最喜歡哪一個顏色？',['c#e8432e','c#ffc845','c#2f8fd6','c#3fae5d','c#ff8fb0','c#8f5bd0']],['如果可以變成動物，想變成誰？',['cat','lion','frog','koala','chick','bear']],['生日最想收到哪一個？',['i:rocket','i:robo','i:block','i:drum','star','i:chest']],['最想去哪裡玩？',['i:rocket','i:ice','i:shop','a:garden','a:train','i:lights']],['覺得誰跑得最快？',['rabbit','fox','lion','pig','cat','monkey']],['哪一隻怪獸最可愛？',['m0','m1','m2','m3','m4','m5']],['最想把哪一個放在房間裡？',['i:tower','flower','i:cube','i:lights','i:bugs','i:drum']]];
const HM=[{c:0,e:1,h:1,t:0},{c:1,e:3,h:0,t:1},{c:2,e:2,h:0,t:0},{c:0,e:3,h:0,t:1},{c:1,e:1,h:0,t:0},{c:2,e:3,h:1,t:1}];
G.heart={name:'心有靈犀',area:6,bg:'#ff9fb8',tip:"沒有標準答案。猜完一定要問：「你為什麼選這個？」這才是最好玩的地方。",
 pic(k){return k[0]==='c'&&k[1]==='#'?svg('-50 -50 100 100',`<path d="M-34-6Q-40-40-4-36Q36-40 36-6Q42 34 4 34Q-36 40-34-6Z" fill="${k.slice(1)}"/>`):k.startsWith('i:')?svg(...ICON[k.slice(2)]):k.startsWith('a:')?svg(...ART[k.slice(2)]):/^m\d/.test(k)?svg('0 -4 100 116',monster(HM[k[1]])):k==='star'?svg('0 0 40 40',star):k==='cookie'?svg('-26 -26 52 52',cookie):k==='berry'?svg('10 10 80 80',berry):k==='carrot'?svg('-32 -34 64 64',carrot):I[k]?svg('-25 -25 50 50',I[k]):animal(k)},
 start(){const l=lv();this.n=l<2?3:l<6?4:6;this.Q=mix(HQ()).slice(0,4).map(([q,o])=>[q,mix(o).slice(0,this.n)]);this.i=0;this.hits=0;this.round(true)},
 cards(f,dim){const n=this.n,w=n===3?3:n===4?2:3;stage.innerHTML=`<div class="mons" style="--n:${w};inset:10px 14px;gap:10px;grid-auto-rows:${n===3?'minmax(0,180px)':'minmax(0,1fr)'};align-content:center">${this.Q[this.i][1].map((k,j)=>`<button data-k="${j}" aria-label="第${j+1}張" style="background:#d6effb;overflow:hidden" class="${dim&&!dim.includes(j)?'out':''}"><div style="position:absolute;inset:12px">${this.pic(k)}</div></button>`).join('')}</div>`;onTap((j,b)=>f(+j,b))},
 bar(t){tray.innerHTML=`${badge(this.w,t)}<div class="dots">${range(4).map(i=>svg('0 0 40 40',`<path d="M20 34Q2 20 6 11Q12 2 20 12Q28 2 34 11Q38 20 20 34Z" fill="${i<this.res.length?(this.res[i]?'#e8432e':'#8f8a9e'):'#e6d3a3'}"/>`)).join('')}</div>`},
 round(first){this.res=first?[]:this.res;const a=this.i%2,q=this.Q[this.i][0];this.w=a;this.cards((j,b)=>{busy=true;good();again(b,'pop');this.a=j;wait(500).then(()=>{busy=false;this.pass()})});this.bar(`${PL[a][1]}偷偷選`);ask((a?'爸媽偷偷選一個，小朋友先閉眼睛！':'小朋友偷偷選一個，爸媽先閉眼睛！')+q)},
 pass(){const a=1-this.w;this.w=a;scene('0 0 300 260',land(210,'#ff7f9e')+`<g transform="translate(80 40) scale(1.4)">${A[PL[a][0]]}</g>`);onTap(()=>{});tray.innerHTML=`<div class="row"><button class="big" id="nx">我是${PL[a][1]}，我來猜</button></div>`;$('nx').onclick=()=>{tap();this.guess()};ask('選好了！把手機拿給另外一個人。')},
 guess(){const a=this.w;this.bar(`${PL[a][1]}猜猜看`);const q=this.Q[this.i][0];this.cards((j,b)=>this.show(j));this.bar(`${PL[a][1]}猜猜看`);ask((a?'爸媽猜猜看，小朋友選了哪一個？':'小朋友猜猜看，爸媽選了哪一個？')+q)},
 async show(j){busy=true;const ok=j===this.a;this.res.push(ok);this.cards(()=>{},[this.a]);again(stage.querySelector(`[data-k="${this.a}"]`),'pop');this.bar(ok?'猜中了！':'原來是這個');
  if(ok){this.hits++;yay();ask('猜中了，你們心有靈犀！')}else{tone([440,554]);ask('原來是這一個！問問看，為什麼選它？')}
  await wait(ok?2300:3300);if(++this.i<4){busy=false;return this.round()}win(`四題猜中了 ${this.hits} 題`,'你們又更認識對方了！',TEAM)},
 hint(){if(busy)return;ask('可以先問一個問題，再猜猜看！')}
};

/* 別拿到辣椒：輪流拿草莓 */
const chili='<path d="M-14-20Q-4-28 6-20Q26 2 8 34Q4 42 0 34Q8 6-14-6Z" fill="#c2301f"/><path d="M-14-20Q-4-28 6-20Q0-10-14-8Z" fill="#2f9a56"/><path d="M-6-24Q-8-36 2-40" stroke="#2f9a56" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M4-10Q12 4 6 22" stroke="#fff" stroke-width="3" opacity=".5" fill="none" stroke-linecap="round"/>';
G.chili={name:'別拿到辣椒',area:6,bg:'#86d3a4',tip:"多玩幾次，孩子會發現剩幾顆的時候最安全。先別說破，讓他自己找到。",
 start(){const l=lv(),[a,b,m]=tier([0,5,7,2],[3,8,10,2],[6,9,12,3],[10,13,17,3],[14,15,20,4]);this.m=m;this.s=a+R(b-a+1);this.N=this.s;this.w=l%2;this.eat=[0,0];this.draw();this.ui();ask('輪流拿草莓，誰最後只剩辣椒可以拿，誰就輸了！')},
 xy(i){const w=this.N>13?6:5;const r=i/w|0,c=r%2?w-1-i%w:i%w;return[200+(c-(w-1)/2)*(w>5?64:74),44+r*76]},
 draw(g=0){const n=this.N+1,w=this.N>13?6:5,h=Math.ceil(n/w)*76+118,off=this.N-this.s;scene(`0 -6 400 ${Math.max(310,h)}`,land(Math.max(310,h)-96,'#5fb680')+range(n).map(i=>{const[x,y]=this.xy(i);if(i<off)return`<ellipse cx="${x}" cy="${y+12}" rx="18" ry="7" fill="#0002"/>`;return`<g transform="translate(${x} ${y})"><circle r="33" fill="#fff" opacity=".35"/><g class="${i<off+g?'glow':''}">${i===this.N?`<g transform="scale(.8)">${chili}</g>`:put(berry,-33,-34,.66)}</g></g>`}).join('')+[0,1].map(p=>`<g transform="translate(${p?250:40} ${Math.max(310,h)-92})"><circle cx="38" cy="40" r="42" fill="${this.w===p?'#fff':'#fff6'}"/>${put(A[PL[p][0]],0,-2,.76)}${num(this.eat[p]+' 顆',106,42,26)}</g>`).join(''))},
 ui(){tray.innerHTML=badge(this.w,`換${PL[this.w][1]}，要拿幾顆？`)+`<div class="row" style="flex-wrap:nowrap;margin-top:12px">${range(this.m).map(i=>`<button class="key" style="font-size:32px;background:${PL[this.w][2]}" data-n="${i+1}" ${i+1>this.s?'disabled':''} aria-label="拿${i+1}顆">${i+1}</button>`).join('')}</div>`;tray.querySelectorAll('[data-n]').forEach(b=>b.onclick=()=>this.take(+b.dataset.n))},
 async take(n){if(busy)return;busy=true;for(let i=0;i<n;i++){this.s--;this.eat[this.w]++;tone([600+i*90]);this.draw();await wait(260)}this.w=1-this.w;this.draw();this.ui();if(!this.s){oops();const w=1-this.w;await wait(500);return win(`辣椒留給${PL[this.w][1]}了`,'好辣好辣，喝口水再來！',champ(w))}busy=false},
 hint(){if(busy)return;const n=this.s%(this.m+1);if(n){this.draw(n);again(tray.querySelector(`[data-n="${n}"]`),'glow');ask('拿會跳的這幾顆，對你最好！')}else ask('現在有點危險，先拿一顆，等對方失誤！')}
};

/* 疊疊連線棋 */
G.four={name:'疊疊連線棋',area:6,bg:'#8fa8f0',tip:"下之前先看對方差幾顆。可以問：「我下一步想放哪裡，你猜得到嗎？」",
 start(){const l=lv();[this.W,this.H,this.k]=tier([0,4,4,3],[2,5,5,4],[6,6,5,4],[10,7,6,4]);this.b=Array(this.W*this.H).fill(-1);this.w=l%2;this.draw();this.ui();onTap(c=>this.drop(+c));ask(this.k===3?'輪流放一顆，三個連成一條線就贏了！':'輪流放一顆，四個連成一條線就贏了！')},
 land(c){for(let r=this.H-1;r>=0;r--)if(this.b[r*this.W+c]<0)return r*this.W+c;return-1},
 line(p,w){const{W,H,k,b}=this,x=p%W,y=p/W|0;for(const[dx,dy]of[[1,0],[0,1],[1,1],[1,-1]]){const L=[p];for(const s of[1,-1])for(let i=1;i<k;i++){const X=x+dx*i*s,Y=y+dy*i*s;if(X<0||Y<0||X>=W||Y>=H||b[Y*W+X]!==w)break;L.push(Y*W+X)}if(L.length>=k)return L}return null},
 ui(){tray.innerHTML=badge(this.w,`換${PL[this.w][1]}，點一排放下去`)},
 draw(p=-1,L=[],g=-1){const{W,H}=this;scene(`-24 -24 ${W*100+48} ${H*100+48}`,land(H*90,'#6f8ae0')+plate(W*100,H*100,'#3f57b8')+range(W).map(c=>hit(c,c*100+50,0,`<rect x="-49" y="0" width="98" height="${H*100}" rx="24" fill="${c===g?'#fff':'#5a73d6'}" opacity="${c===g?.6:1}"/>${range(H).map(r=>{const i=r*W+c,v=this.b[i];return`<g transform="translate(0 ${r*100+50})"><circle r="41" fill="${v<0?'#2f4396':PL[v][2]}" stroke="${L.includes(i)?'#fff':'none'}" stroke-width="7"/>${v<0?'':`<g class="${i===p||L.includes(i)?'pop':''}">${put(A[PL[v][0]],-34,-36,.68)}</g>`}</g>`}).join('')}`,`第${c+1}排`,c===g?'glow':'')).join(''))},
 async drop(c){const p=this.land(c);if(p<0)return oops();this.b[p]=this.w;tone([300+this.w*120,220]);const L=this.line(p,this.w);this.draw(p,L||[]);if(L){busy=true;good();await wait(700);return win(`${PL[this.w][1]}連成一條線了`,'連成一條線了！',champ(this.w))}
  if(!this.b.includes(-1)){busy=true;return win('整個棋盤都放滿了','整個棋盤都放滿了！','平手，兩個人一樣厲害！')}this.w=1-this.w;this.ui()},
 hint(){if(busy)return;const o=range(this.W).map(c=>[c,this.land(c)]).filter(x=>x[1]>=0),t=w=>o.find(([,p])=>{this.b[p]=w;const r=this.line(p,w);this.b[p]=-1;return r});const a=t(this.w),d=t(1-this.w),m=a||d||[...o].sort((x,y)=>Math.abs(x[0]-(this.W-1)/2)-Math.abs(y[0]-(this.W-1)/2))[0];this.draw(-1,[],m[0]);ask(a?'放在亮亮的那一排，就連起來了！':d?'小心，對方快連起來了，擋住他！':'中間的位置，比較容易連起來！')}
};
