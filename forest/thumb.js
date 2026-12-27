/* 第八區：拇指特攻隊。五款動作遊戲，各練一種拇指動作：滑、點、按住、快點、推搖桿。
   撞到不會輸，只會暈一下；湊滿目標就過關。每一格畫面呼叫 step(秒)，慢動作時秒數變一半以下。 */
const TH={
 /* 開一局：goal 目標數、step 每格更新 */
 run(self,goal,intro){this.me=self;this.n=0;this.goal=goal;this.slow=0;this.hurt=0;this.combo=0;self.bump=0;const t=tok;let last=performance.now();busy=false;this.show();ask(intro);
  const loop=now=>{if(t!==tok||cur!==self.id)return;const dt=Math.min(.04,(now-last)/1000);last=now;if(!busy&&!document.hidden){this.slow=Math.max(0,this.slow-dt);this.hurt=Math.max(0,this.hurt-dt);self.step(dt*(this.slow?.45:1))}requestAnimationFrame(loop)};requestAnimationFrame(loop)},
 show(){const m=$('thm');if(m){m.style.width=this.n/this.goal*100+'%';$('thn').textContent=`${this.n} / ${this.goal}`}},
 bar:'<div style="display:flex;align-items:center;gap:10px;margin-bottom:10px"><div class="meter"><i id="thm" style="width:0;transition:width .2s"></i></div><span id="thn" style="flex:none;font-size:19px"></span></div>',
 /* 得分：連續成功音越來越高 */
 get(k=1){this.combo++;this.n=Math.min(this.goal,this.n+k);tone([500*2**(Math.min(12,this.combo)/12),660*2**(Math.min(12,this.combo)/12)],'triangle',.06);this.show();if(this.n>=this.goal){busy=true;miss=this.me.bump>=5?3:0;win(this.me.done,this.me.done,'拇指好靈活！')}},
 ouch(){if(this.hurt)return false;this.hurt=1.2;this.combo=0;this.me.bump++;tone([220,170],'sawtooth',.08);return true},
 hint(){if(busy)return;this.slow=5;ask('慢動作五秒，看清楚再出手！')},
 /* 畫面座標：寬 360，高度跟著手機 */
 size(){const r=stage.getBoundingClientRect(),w=Math.min(r.width,r.height*1.15);this.W=360;this.H=Math.round(360*r.height/w);return this.H},
 at(e){const s=stage.querySelector('svg'),p=new DOMPoint(e.clientX,e.clientY).matrixTransform(s.getScreenCTM().inverse());return[p.x,p.y]},
 mv(id,x,y,k=1,r=0){const e=$(id);if(e)e.setAttribute('transform',`translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${r.toFixed(1)}) scale(${k})`)},
 /* 會動的東西：放進 #things，屬性自己帶著 */
 add(o){o.el=document.createElementNS('http://www.w3.org/2000/svg','g');o.el.innerHTML=o.s;$('things').append(o.el);this.pos(o);return o},
 pos(o){o.el.setAttribute('transform',`translate(${o.x.toFixed(1)} ${o.y.toFixed(1)}) rotate(${(o.r||0).toFixed(1)}) scale(${o.k||1})`)},
 pop(x,y){const g=this.add({x,y,s:`<g class="pop">${range(6).map(i=>`<circle cx="0" cy="-26" r="5" fill="#ffc845" transform="rotate(${i*60})"/>`).join('')}</g>`});setTimeout(()=>g.el.remove(),350)},
 dizzy(){return this.hurt&&Math.floor(this.hurt*10)%2?.35:1}
};
const cen=(s,k=1)=>put(s,-50*k,-54*k,k);
const pad=(id,h)=>`<div id="${id}" style="height:${h}px;border-radius:26px;background:#fff;box-shadow:inset 0 0 0 4px #e2cfa0;position:relative;touch-action:none;cursor:pointer" role="button" tabindex="0"`;

/* 接水果：拇指左右滑 */
G.catch={name:'接水果',area:7,bg:'#7ecbf0',tip:"練拇指左右滑動。後面的關卡要只接指定的水果，一邊動手一邊忍住不接錯的。",done:'水果接得滿滿的！',
 start(){const l=lv(),[g,v,gap,bad,only]=tier([0,8,95,1.05,0,0],[2,10,115,.95,.18,0],[5,10,130,.85,.25,1],[9,12,155,.75,.3,0],[12,12,170,.7,.3,1],[16,14,200,.6,.34,1]);Object.assign(this,{v,gap,bad,only});this.L=mix(['apple','banana','berry','carrot']).slice(0,3);this.t=pick(this.L);
  const H=TH.size();this.x=this.tx=180;this.th=[];this.c=.3;
  scene(`0 0 360 ${H}`,`<circle cx="310" cy="50" r="30" fill="#ffd95a"/><path d="M20 70a16 16 0 0 1 6-30 26 26 0 0 1 48-4 18 18 0 0 1 14 34z" fill="#fff" opacity=".8"/><path d="M-400 ${H-46}Q180 ${H-86} 760 ${H-46}V${H+600}H-400Z" fill="#5fbf55"/><g id="things"></g><g id="bk"><path d="M-40-14H40L30 26Q0 34-30 26Z" fill="#c98a55"/><path d="M-37-2H37M-34 11H34" stroke="#8a5636" stroke-width="4"/><rect x="-46" y="-20" width="92" height="12" rx="6" fill="#a9643a"/></g>${only?`<g transform="translate(46 ${46})"><circle r="38" fill="#fff"/>${this.pic(this.t,1.25)}</g>`:''}`);
  tray.innerHTML=TH.bar+pad('pd',84)+` aria-label="左右滑動"><div id="kn" style="position:absolute;left:50%;top:9px;width:66px;height:66px;margin-left:-33px;border-radius:50%;background:var(--go);box-shadow:0 4px 0 #a92716;pointer-events:none"></div></div>`;
  const p=$('pd'),go=e=>{const r=p.getBoundingClientRect(),q=Math.max(0,Math.min(1,(e.clientX-r.left-33)/(r.width-66)));this.tx=34+q*292};let on=false;
  p.onpointerdown=e=>{on=true;try{p.setPointerCapture(e.pointerId)}catch(_){}go(e)};p.onpointermove=e=>{if(on)go(e)};p.onpointerup=p.onpointercancel=()=>{on=false};
  p.onkeydown=e=>{const d={ArrowLeft:-40,ArrowRight:40}[e.key];if(d)this.tx=Math.max(34,Math.min(326,this.tx+d))};
  TH.run(this,g,only?'只接這一種水果，別接錯了！':bad&&l<5?'拇指按住下面，左右滑，接住水果！小心，辣椒不要接！':'拇指按住下面，左右滑，接住水果！')},
 pic(k,z=1){return k==='berry'?put(berry,-34*z,-34*z,.68*z):k==='carrot'?`<g transform="scale(${z})">${carrot}</g>`:put(I[k],0,0,1.25*z)},
 step(dt){this.x+=(this.tx-this.x)*Math.min(1,dt*22);const H=TH.H,y0=H-46;TH.mv('bk',this.x,y0,1,(this.tx-this.x)*.12);$('bk').style.opacity=TH.dizzy();$('kn').style.left=33+(this.tx-34)/292*($('pd').clientWidth-66)+'px';
  this.c-=dt;if(this.c<=0){this.c=this.gap*(.8+Math.random()*.4);const b=Math.random()<this.bad,lx=this.th.at(-1)?.x??180,x=Math.max(34,Math.min(326,lx+(Math.random()*2-1)*170)),k=b&&!this.only?'chili':this.only?(b||Math.random()<.25?pick(this.L.filter(q=>q!==this.t)):this.t):pick(this.L);this.th.push(TH.add({x,y:-30,k:1,k0:k,w:(Math.random()*2-1)*60,s:k==='chili'?chili:this.pic(k)}))}
  for(const o of[...this.th]){o.y+=this.v*dt;o.r=(o.r||0)+o.w*dt;TH.pos(o);const hit=o.y>y0-26&&o.y<y0+14&&Math.abs(o.x-this.x)<48;
   if(hit){const ok=o.k0!=='chili'&&(!this.only||o.k0===this.t);if(ok){TH.pop(o.x,y0-24);TH.get()}else TH.ouch()}if(hit||o.y>H+40){o.el.remove();this.th=this.th.filter(q=>q!==o)}if(busy)return}},
 hint(){TH.hint()}
};

/* 兔子跳跳：點一下跳，按久一點跳更高 */
G.leap={name:'兔子跳跳',area:7,bg:'#ffc56b',tip:"練拇指抓準時機點一下，按久一點會跳更高。撞到木頭只會跌一跤，馬上可以再跑。",done:'跳得真漂亮！',
 start(){const[g,v,gap]=tier([0,6,120,2.3],[2,8,140,2],[5,9,165,1.75],[9,10,190,1.55],[13,12,215,1.4],[17,12,240,1.25]);Object.assign(this,{v,gap});const H=TH.size();this.g=H-58;this.y=this.g;this.vy=0;this.hold=false;this.th=[];this.c=.8;this.sx=0;this.sq=0;
  scene(`0 0 360 ${H}`,`<circle cx="60" cy="60" r="32" fill="#fff3c4"/><g id="hl">${range(6).map(i=>`<ellipse cx="${i*180-40}" cy="${H-44}" rx="130" ry="${70+i%2*34}" fill="#f29a4a"/>`).join('')}</g><rect x="-500" y="${H-34}" width="1400" height="700" fill="#5fbf55"/><rect x="-500" y="${H-34}" width="1400" height="9" fill="#8fd05c"/><g id="gr">${range(12).map(i=>`<path d="M${i*70-60} ${H-6}q8-16 14 0q4-12 12 0" fill="#3a9440"/>`).join('')}</g><g id="things"></g><g id="bn"><ellipse cy="28" rx="26" ry="5" fill="#2a2148" opacity=".2" id="bs"/><g id="bb">${cen(A.rabbit,.68)}</g></g>`);
  tray.innerHTML=TH.bar+`<button class="big" id="jp" style="width:100%;min-height:92px;font-size:30px;touch-action:none">跳！</button>`;
  const dn=e=>{e.preventDefault?.();if(busy)return;this.hold=true;this.want=.14};const up=()=>{this.hold=false};const b=$('jp');for(const q of[b,stage]){q.onpointerdown=dn;q.onpointerup=q.onpointercancel=q.onpointerleave=up}b.onkeydown=e=>{if((e.key===' '||e.key==='Enter')&&!e.repeat)dn(e)};b.onkeyup=up;
  TH.run(this,g,'點一下就跳，跳過木頭，吃紅蘿蔔！')},
 step(dt){const v=this.v*(TH.hurt>.6?.25:1),X=76;this.want=Math.max(0,(this.want||0)-dt);if(this.want&&this.y>=this.g-1){this.vy=-455;this.want=0;tone([420,620],'sine',.05)}
  this.vy+=(this.hold&&this.vy<0?860:1500)*dt;this.y=Math.min(this.g,this.y+this.vy*dt);if(this.y>=this.g&&this.vy>0){if(this.vy>300)this.sq=.14;this.vy=0}this.sq=Math.max(0,this.sq-dt);this.sx+=v*dt;const air=this.y<this.g-1;
  TH.mv('bn',X,this.y,1,0);$('bs').setAttribute('cy',28+this.g-this.y);$('bb').setAttribute('transform',`rotate(${TH.hurt>.6?(1.2-TH.hurt)*600:air?Math.max(-16,Math.min(16,this.vy*.04)):Math.sin(this.sx*.09)*7}) scale(${1+this.sq} ${1-this.sq*1.3})`);$('bn').style.opacity=TH.dizzy();
  $('hl').setAttribute('transform',`translate(${-(this.sx*.25%360)} 0)`);$('gr').setAttribute('transform',`translate(${-(this.sx%70)} 0)`);
  this.c-=dt*v/this.v;if(this.c<=0){this.c=this.gap*(.85+Math.random()*.4);const big=lv()>4&&Math.random()<.4;this.th.push(TH.add({x:410,y:this.g+12,t:'log',h:big?46:30,s:`<g transform="translate(0 ${big?-14:0})"><rect x="-17" y="${big?-18:-14}" width="34" height="${big?50:32}" rx="8" fill="#8a5636"/><ellipse cy="${big?-17:-13}" rx="17" ry="7" fill="#e0ab7f"/><ellipse cy="${big?-17:-13}" rx="9" ry="3.500" fill="none" stroke="#a9643a" stroke-width="2"/></g>`}));
   this.th.push(TH.add({x:410+(Math.random()<.5?0:this.v*this.gap*.45),y:this.g-(Math.random()<.6?92:36),t:'car',s:put(carrot,0,0,.95)}))}
  for(const o of[...this.th]){o.x-=v*dt;TH.pos(o);const dx=Math.abs(o.x-X);let k=o.x<-40;if(o.t==='car'&&dx<36&&Math.abs(o.y-this.y)<42){TH.pop(o.x,o.y);TH.get();k=true}else if(o.t==='log'&&!o.d&&dx<27&&this.y>this.g-o.h+4){o.d=1;TH.ouch()}if(k){o.el.remove();this.th=this.th.filter(q=>q!==o)}if(busy)return}},
 hint(){TH.hint()}
};

/* 小蜜蜂：按住往上飛，放開往下 */
const bee='<ellipse cx="-4" cy="-22" rx="11" ry="17" fill="#fff" opacity=".85" transform="rotate(-18)"/><ellipse cx="12" cy="-20" rx="9" ry="14" fill="#c4eff0" opacity=".9" transform="rotate(14)"/><ellipse rx="25" ry="19" fill="#ffc845"/><path d="M-9-18Q-14 0-9 18M3-19Q-2 0 3 19" stroke="#2a2148" stroke-width="7" fill="none"/><path d="M-25 0L-34-4V4Z" fill="#2a2148"/><circle cx="15" cy="-4" r="4" fill="#2a2148"/><circle cx="16" cy="-5.500" r="1.300" fill="#fff"/><path d="M12 6q5 5 9 0" stroke="#2a2148" stroke-width="2.500" fill="none" stroke-linecap="round"/>';
G.bee={name:'小蜜蜂飛飛',area:7,bg:'#8fd8f0',tip:"練拇指控制力道：按住往上、放開往下。短短地按、慢慢地放，會飛得最穩。",done:'飛得又穩又快！',
 start(){const[g,v,gate]=tier([0,8,100,0],[2,10,115,210],[5,10,130,185],[9,12,150,165],[13,12,170,150],[17,14,190,138]);Object.assign(this,{v,gate});const H=TH.size();this.y=H*.45;this.vy=0;this.hold=false;this.th=[];this.c=.4;this.i=0;this.my=H*.45;this.go=false;
  scene(`0 0 360 ${H}`,`<g id="cl" fill="#fff" opacity=".6">${range(5).map(i=>`<path d="M${i*180} ${50+i%2*90}a16 16 0 0 1 6-30 26 26 0 0 1 48-4 18 18 0 0 1 14 34z"/>`).join('')}</g><g id="things"></g><rect x="-500" y="${H-18}" width="1400" height="700" fill="#5fbf55"/><g id="be">${bee}</g>`);
  tray.innerHTML=TH.bar+`<button class="big" id="jp" style="width:100%;min-height:92px;font-size:27px;touch-action:none">按住往上飛</button>`;
  const dn=e=>{e.preventDefault?.();this.hold=this.go=true},up=()=>{this.hold=false},b=$('jp');for(const q of[b,stage]){q.onpointerdown=dn;q.onpointerup=q.onpointercancel=q.onpointerleave=up}b.onkeydown=e=>{if(e.key===' '||e.key==='Enter')dn(e)};b.onkeyup=up;b.oncontextmenu=e=>e.preventDefault();
  TH.run(this,g,'按住小蜜蜂就往上飛，放開就往下！')},
 step(dt){const H=TH.H,X=86;if(!this.go){this.y=H*.45+Math.sin(performance.now()/300)*6;TH.mv('be',X,this.y);return}
  this.vy+=(this.hold?-620:520)*dt;this.vy=Math.max(-210,Math.min(210,this.vy));this.y+=this.vy*dt;if(this.y<24){this.y=24;this.vy=0}if(this.y>H-36){this.y=H-36;this.vy=0}
  TH.mv('be',X,this.y,1,this.vy*.09);$('be').style.opacity=TH.dizzy();this.sx=(this.sx||0)+this.v*dt;$('cl').setAttribute('transform',`translate(${-(this.sx*.3%360)} 0)`);
  this.c-=dt;if(this.c<=0){this.c=170/this.v;this.i++;this.my=Math.max(70,Math.min(H-85,this.my+(Math.random()*2-1)*Math.min(110,H*.3)));if(this.gate&&this.i%2){const a=this.my-this.gate/2,b=this.my+this.gate/2,vine=(h,f)=>`<rect x="-13" y="${f?0:-h}" width="26" height="${h}" rx="6" fill="#3a9440"/>${range(Math.max(1,h/34|0)).map(i=>`<path d="M-13 ${(f?1:-1)*(12+i*34)}l-10-7v14zM13 ${(f?1:-1)*(28+i*34)}l10-7v14z" fill="#2f7d3a"/>`).join('')}<ellipse cy="${f?4:-4}" rx="22" ry="12" fill="#5cc24e"/>`;
     if(a>30)this.th.push(TH.add({x:410,y:a,t:'v',top:1,s:vine(H+80,false)}));if(b<H-30)this.th.push(TH.add({x:410,y:b,t:'v',s:vine(H+80,true)}))}
   this.th.push(TH.add({x:410,y:this.my,t:'f',s:put(I.flower,0,0,1.15)}))}
  for(const o of[...this.th]){o.x-=this.v*dt*(TH.hurt>.7?.4:1);TH.pos(o);let k=o.x<-50;if(o.t==='f'&&Math.hypot(o.x-X,o.y-this.y)<42){TH.pop(o.x,o.y);TH.get();k=true}else if(o.t==='v'&&!o.d&&Math.abs(o.x-X)<30&&(o.top?this.y<o.y+14:this.y>o.y-14)){o.d=1;TH.ouch()}if(k){o.el.remove();this.th=this.th.filter(q=>q!==o)}if(busy)return}},
 hint(){TH.hint()}
};

/* 地鼠探頭：快點，但不要吵醒熊 */
const mole='<path d="M-32 34V-2Q-32-34 0-34Q32-34 32-2V34Z" fill="#a06a48"/><ellipse cy="8" rx="19" ry="14" fill="#f0cda4"/><ellipse cy="0" rx="7" ry="5" fill="#ff7d6e"/><circle cx="-14" cy="-12" r="4.500" fill="#2a2148"/><circle cx="14" cy="-12" r="4.500" fill="#2a2148"/><path d="M-5 12h10v7h-10z" fill="#fff"/>';
G.mole={name:'地鼠探頭',area:7,bg:'#a5d66a',tip:"練拇指快速點準，也練「看到熊要忍住」。忍住不按，比按得快更難。",done:'手指好快呀！',
 start(){const[g,up,gap,bear,two]=tier([0,10,1.9,1,0,0],[2,12,1.6,.85,.2,0],[5,12,1.35,.75,.25,0],[9,14,1.15,.62,.3,1],[13,16,1,.52,.32,1],[17,18,.85,.45,.34,1]);Object.assign(this,{up,gap,bear,two});const H=TH.size();this.R=H>380?4:3;this.hh=range(3*this.R).map(()=>null);this.c=.5;const dy=(H-30)/this.R;this.P=this.hh.map((_,i)=>[64+i%3*116,26+(i/3|0)*dy+dy*.62]);
  scene(`0 0 360 ${H}`,this.P.map(([x,y],i)=>`<g data-k="${i}" class="hit" transform="translate(${x} ${y})"><rect x="-56" y="${-dy*.62}" width="112" height="${dy}" fill="transparent"/><ellipse cy="14" rx="48" ry="17" fill="#5a3a24"/><clipPath id="mc${i}"><path d="M-60-90H60V14A48 17 0 0 1-48 14H-60Z"/></clipPath><g clip-path="url(#mc${i})"><g id="m${i}" transform="translate(0 90)"></g></g><path d="M-52 14Q-50 40 0 40Q50 40 52 14A50 17 0 0 1-52 14Z" fill="#7cb843"/></g>`).join('')+'<g id="things"></g>');
  tray.innerHTML=TH.bar;stage.style.touchAction='none';stage.onpointerdown=e=>{const b=e.target.closest('[data-k]');if(b)this.hit(+b.dataset.k)};
  TH.run(this,g,bear&&lv()<9?'地鼠探頭就快快點！熊寶寶在睡覺，不要吵醒牠！':'地鼠探頭就快快點！')},
 pop(){const f=range(this.hh.length).filter(i=>!this.hh[i]);if(!f.length)return;const i=pick(f),b=Math.random()<this.bear;this.hh[i]={b,t:0,up:this.up*(b?1.1:1)};$('m'+i).innerHTML=b?put(A.bear,-37,-42,.74)+'<g fill="#ad7048"><circle cx="-10.500" cy="-2" r="5"/><circle cx="10.500" cy="-2" r="5"/></g><path d="M-15-2q4.500 4 9 0M6-2q4.500 4 9 0" stroke="#2a2148" stroke-width="2.500" fill="none"/><text x="26" y="-24" font-size="20" fill="#3d3573">z</text>':mole},
 step(dt){this.c-=dt;if(this.c<=0){this.c=this.gap;this.pop();if(this.two&&R(3)===0)this.pop()}this.hh.forEach((h,i)=>{if(!h)return;h.t+=dt;const q=h.t<.16?h.t/.16:h.t>h.up-.18?Math.max(0,(h.up-h.t)/.18):1;$('m'+i).setAttribute('transform',`translate(0 ${70-q*78})${h.b&&h.w?' rotate('+Math.sin(h.t*50)*8+')':''}`);if(h.t>=h.up)this.hh[i]=null})},
 hit(i){if(busy)return;const h=this.hh[i];if(!h||h.w)return;if(h.b){h.w=1;h.t=Math.max(h.t,h.up-.6);TH.ouch();return}h.w=1;h.t=Math.max(h.t,h.up-.18);TH.pop(this.P[i][0],this.P[i][1]-24);TH.get()},
 hint(){TH.hint()}
};

/* 企鵝搶魚：推搖桿 */
const ball='<circle r="24" fill="#fff"/><path d="M23-7A24 24 0 0 1-17 17A28 26 0 0 0 23-7Z" fill="#bcd9ec"/><circle cx="-8" cy="-9" r="3" fill="#dcecf6"/>';
G.slide={name:'企鵝搶魚',area:7,bg:'#5aa9e0',tip:"練拇指推搖桿、往各個方向控制。一邊看魚一邊閃雪球，眼睛要看得比手快。",done:'企鵝吃得飽飽的！',
 start(){const[g,n,v]=tier([0,8,0,0],[2,10,1,70],[5,10,2,85],[9,10,3,100],[13,10,4,115],[17,12,5,130]);const H=TH.size();this.x=180;this.y=H/2;this.vx=this.vy=0;this.jx=this.jy=0;this.th=[];
  scene(`0 0 360 ${H}`,`<rect x="8" y="6" width="344" height="${H-12}" rx="40" fill="#e6f5fc"/><path d="M50 60l50-20M250 90l60-26M70 ${H-60}l70-28M230 ${H-50}l50-20" stroke="#bfe3f5" stroke-width="7" stroke-linecap="round"/><g id="things"></g><g id="pg"><ellipse cy="29" rx="26" ry="6" fill="#2a2148" opacity=".18"/><g id="pi">${cen(A.penguin,.66)}</g></g>`);
  for(let i=0;i<2;i++)this.fish();for(let i=0;i<n;i++){const a=Math.random()*6.28,s=i%2;this.th.push(TH.add({t:'b',x:s?40:320,y:40+Math.random()*(H-80),vx:Math.cos(a)*v,vy:Math.sin(a)*v,s:ball}))}
  tray.innerHTML=TH.bar+`<div style="display:grid;place-items:center"><div id="js" role="application" tabindex="0" aria-label="搖桿" style="width:138px;height:138px;border-radius:50%;background:#fff;box-shadow:inset 0 0 0 5px #e2cfa0;position:relative;touch-action:none"><div id="kn" style="position:absolute;left:36px;top:36px;width:66px;height:66px;border-radius:50%;background:var(--go);box-shadow:0 4px 0 #a92716;pointer-events:none"></div></div></div>`;
  const j=$('js'),set=(x,y)=>{const d=Math.hypot(x,y),m=Math.min(1,d/42);this.jx=d?x/d*m:0;this.jy=d?y/d*m:0;$('kn').style.transform=`translate(${this.jx*36}px,${this.jy*36}px)`},go=e=>{const r=j.getBoundingClientRect();set(e.clientX-r.left-r.width/2,e.clientY-r.top-r.height/2)};let on=false;
  j.onpointerdown=e=>{on=true;try{j.setPointerCapture(e.pointerId)}catch(_){}go(e)};j.onpointermove=e=>{if(on)go(e)};j.onpointerup=j.onpointercancel=()=>{on=false;set(0,0)};const K={};j.onkeydown=j.onkeyup=e=>{if(!e.key.startsWith('Arrow'))return;e.preventDefault();K[e.key]=e.type==='keydown';set(((K.ArrowRight?1:0)-(K.ArrowLeft?1:0))*42,((K.ArrowDown?1:0)-(K.ArrowUp?1:0))*42)};
  TH.run(this,g,n&&lv()<5?'拇指推搖桿，帶企鵝去吃魚！躲開大雪球！':'拇指推搖桿，帶企鵝去吃魚！')},
 fish(){const H=TH.H;let x,y,i=0;do{x=46+Math.random()*268;y=44+Math.random()*(H-88)}while(++i<30&&(Math.hypot(x-this.x,y-this.y)<110||this.th.some(o=>o.t==='f'&&Math.hypot(x-o.x,y-o.y)<70)));this.th.push(TH.add({t:'f',x,y,s:put(I.fish,0,0,1.2)}))},
 step(dt){const H=TH.H,sp=TH.hurt>.6?0:205,e=Math.min(1,dt*7);this.vx+=(this.jx*sp-this.vx)*e;this.vy+=(this.jy*sp-this.vy)*e;this.x=Math.max(38,Math.min(322,this.x+this.vx*dt));this.y=Math.max(36,Math.min(H-42,this.y+this.vy*dt));TH.mv('pg',this.x,this.y);$('pi').setAttribute('transform',`rotate(${TH.hurt>.6?(1.2-TH.hurt)*600:this.vx*.08})`);$('pg').style.opacity=TH.dizzy();
  for(const o of[...this.th]){const d=Math.hypot(o.x-this.x,o.y-this.y);if(o.t==='b'){o.x+=o.vx*dt;o.y+=o.vy*dt;if(o.x<36||o.x>324){o.vx*=-1;o.x=Math.max(36,Math.min(324,o.x))}if(o.y<34||o.y>H-34){o.vy*=-1;o.y=Math.max(34,Math.min(H-34,o.y))}o.r=(o.r||0)+o.vx*dt*1.6;TH.pos(o);if(d<42)TH.ouch()}else if(d<40){TH.pop(o.x,o.y);o.el.remove();this.th=this.th.filter(q=>q!==o);TH.get();if(busy)return;this.fish()}}},
 hint(){TH.hint()}
};
['catch','leap','bee','mole','slide'].forEach(k=>G[k].id=k);
