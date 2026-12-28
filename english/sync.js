/* 進度同步。登入 Claude 的人：每台裝置只寫自己的一份 data/users/<id>/<裝置>，總數是每台相加，關卡取最高。
   S.dev 這台的代號、S.uid 上次同步的帳號、S.ep 上次「從頭開始」的時間（比它舊的紀錄不算）。沒登入的人用搬家密碼。 */
{
const show=()=>{if(!$('home').hidden)home();else if(!$('book').hidden&&$('over').hidden){const y=scrollY;book();scrollTo(0,y)}};
const note=(t,k)=>{$('sync').textContent=t;$('sync').dataset.k=k};
let ref=null,docs=null,timer=0,writing=false,uid=null;
const live=()=>(docs||[]).filter(d=>(d.ep||0)===(S.ep||0)),mineDoc=()=>live().find(d=>d.id===S.dev);
const num=x=>Math.max(0,+x||0);
function clean(w){const o={};for(const k in w||{})if(W[k]&&Array.isArray(w[k]))o[k]=[num(w[k][0]),num(w[k][1]),num(w[k][2])?1:0];return o}
function merge(){
  const top=Math.max(S.ep||0,...docs.map(d=>d.ep||0)),old=JSON.stringify([S.me,S.ot,S.lv]);
  if(S.uid!==uid){if(S.uid){S.ep=top;const m=mineDoc();S.me=m?{stars:num(m.stars),w:clean(m.w)}:blank();S.lv={}}S.uid=uid;S.ep=top}
  else if(top>(S.ep||0)){S.ep=top;S.me=blank();S.lv={}}
  S.ot=blank();for(const d of live()){if(d.id!==S.dev){S.ot.stars+=num(d.stars);const w=clean(d.w);for(const k in w){const o=S.ot.w[k]||=[0,0,0];o[0]+=w[k][0];o[1]+=w[k][1];o[2]=Math.max(o[2],w[k][2])}}
    for(const k in d.lv||{})if(G[k])S.lv[k]=Math.max(S.lv[k]||0,num(d.lv[k]))}
  keep();if(old!==JSON.stringify([S.me,S.ot,S.lv]))show();
}
const body=()=>({stars:S.me.stars,w:S.me.w,lv:S.lv,ep:S.ep||0});
const flat=d=>JSON.stringify([d?.stars||0,Object.entries(d?.w||{}).sort((a,b)=>a[0]<b[0]?-1:1)]);
const dirty=()=>{const m=mineDoc();return flat(S.me)!==flat(m)||(S.ep&&!m)||Object.keys(S.lv).some(k=>S.lv[k]>Math.max(0,...live().map(d=>num(d.lv?.[k]))))};
const OK='已登入，進度會自動同步到你的其他裝置。';
async function push(){
  if(!ref||!docs||writing)return;if(!dirty())return note(OK,'ok');
  writing=true;const b=JSON.parse(JSON.stringify(body()));
  try{await ref.doc(S.dev).set(b);docs=docs.filter(d=>d.id!==S.dev).concat({id:S.dev,...b});writing=false;note(OK,'ok');if(dirty())later()}
  catch(e){writing=false;if(e?.code==='unavailable'||e?.code==='resource_exhausted'){note('暫時連不上，進度先存在這台，等一下會再試。','wait');later(15000)}else off()}
}
const later=(ms=1200)=>{clearTimeout(timer);timer=setTimeout(push,ms)};
const off=()=>{ref=null;note('進度存在這台裝置。換裝置或想備份，用下面的搬家密碼。','no')};
saved=()=>{if(ref&&docs)later()};
(async()=>{
  note('正在確認有沒有登入…','wait');
  try{
    const c=window.claude;if(!c?.use)return off();
    const slow=setTimeout(()=>{if(!docs)note('還沒連上，進度先存在這台裝置。','wait')},10000);
    const[db,user]=await Promise.all([c.use('db'),c.use('user')]);uid=user&&await user.id();
    if(!db||!uid){clearTimeout(slow);return off()}
    S.dev=S.dev||'d'+Date.now().toString(36)+Math.random().toString(36).slice(2,8);keep();
    ref=db.collection('data/users/'+uid);
    ref.onSnapshot(s=>{if(s.metadata.fromCache)return;clearTimeout(slow);docs=s.docs.map(d=>({id:d.id,...d.data()}));merge();push()},()=>{clearTimeout(slow);off()});
  }catch(e){off()}
})();

/* 搬家密碼：星星 3 碼 + 10 款遊戲的關卡各 1 碼 + 貼紙 + 會說的字（每 5 個字 1 碼）+ 檢查 2 碼。順序不能改，只能往後加 */
const ORD=['magic','monster','letters','hide','pizza','spell','simon','ship','story','duo'];
const sum=t=>{let n=7;for(const c of t)n=(n*31+c.charCodeAt(0))%1296;return n.toString(36).padStart(2,'0')};
const HALF=20,bits=f=>range(HALF).map(i=>range(5).reduce((a,j)=>a|(WL[i*5+j]&&f(WL[i*5+j])?1<<j:0),0).toString(32)).join('');
const makeCode=()=>{const t=Math.min(stars(),46655).toString(36).padStart(3,'0')+range(10).map(i=>Math.min(S.lv[ORD[i]]||0,35).toString(36)).join('')+((b,z)=>z?b+z:b.replace(/0+$/,''))(bits(got)+bits(w=>wc(w,2)),(S.zoo||[]).map(z=>(z+1).toString(36)).join(''));return(t+sum(t)).toUpperCase().replace(/.{4}(?=.)/g,'$&-')};
function readCode(x){x=x.normalize('NFKC').toLowerCase().replace(/[^0-9a-z]/g,'');const t=x.slice(0,-2);if(t.length<13||sum(t)!==x.slice(-2))return null;
  const lv={},b=t.slice(13).padEnd(HALF*2,'0'),on=o=>WL.filter((_,i)=>parseInt(b[o+(i/5|0)],32)>>i%5&1);ORD.forEach((k,i)=>lv[k]=parseInt(t[3+i],36));return{stars:parseInt(t.slice(0,3),36),lv,got:on(0),said:on(HALF),zoo:[...t.slice(13+HALF*2)].map(c=>parseInt(c,36)-1).filter(z=>z>=0&&z<10)}}
window.Sync={makeCode,readCode};
$('mvOut').onclick=()=>{tap();$('mvIn').hidden=true;$('mvBox').hidden=false;$('mvCode').value=makeCode();$('mvMsg').textContent='把這串密碼存起來，或傳到另一台，在那邊按「輸入搬家密碼」。之後又玩了新的，要再拿一次。'};
$('mvCopy').onclick=async()=>{const e=$('mvCode');e.focus();e.select();let ok=false;try{await navigator.clipboard.writeText(e.value);ok=true}catch(_){try{ok=document.execCommand('copy')}catch(_){}}$('mvMsg').textContent=ok?'複製好了。':'請長按密碼，自己選「拷貝」。'};
$('mvGo').onclick=()=>{tap();$('mvBox').hidden=true;$('mvIn').hidden=false;$('mvMsg').textContent='';$('mvText').focus()};
$('mvIn').onsubmit=e=>{e.preventDefault();const c=readCode($('mvText').value);if(!c){$('mvMsg').textContent='密碼好像少了幾個字，或有打錯，再看一次。';return}
  S.me.stars+=Math.max(0,c.stars-stars());for(const k in c.lv)S.lv[k]=Math.max(S.lv[k]||0,c.lv[k]);c.got.forEach(w=>{while(!got(w))add(w,0)});c.said.forEach(w=>add(w,2));S.zoo=[...new Set([...(S.zoo||[]),...c.zoo])];save();show();$('mvText').value='';$('mvIn').hidden=true;$('mvMsg').textContent=`搬好了！現在有 ${stars()} 顆星、${WL.filter(got).length} 張貼紙。`};
}
