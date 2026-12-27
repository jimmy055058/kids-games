/* 進度同步。
   登入 Claude 的人：每台裝置只寫自己的一份 data/users/<id>/<裝置>，內容是「這台賺到的星星」和各遊戲關卡。
   總星星 = 每台相加，關卡取最高，所以兩台同時玩也不會互相蓋掉。
   S.dev 這台的代號、S.other 其他裝置的星星、S.uid 上次同步的帳號、S.ep 上次「從頭開始」的時間（比它舊的紀錄都不算）。
   沒登入的人：用搬家密碼把進度帶到另一台。 */
{
const own=()=>Math.max(0,S.stars-(S.other||0));
const show=()=>{if(!$('home').hidden&&!cur){homeY=scrollY;home()}};
const note=(t,k)=>{$('sync').textContent=t;$('sync').dataset.k=k};
let ref=null,docs=null,timer=0,writing=false,uid=null;
const live=()=>(docs||[]).filter(d=>(d.ep||0)===(S.ep||0));

function merge(){
  const top=Math.max(S.ep||0,...docs.map(d=>d.ep||0)),old=JSON.stringify([S.stars,S.lv]);let mine=own();
  if(S.uid!==uid){
    if(S.uid){mine=docs.find(d=>d.id===S.dev&&(d.ep||0)===top)?.stars||0;S.lv={}}   // 換了帳號：改看新帳號的進度
    S.uid=uid;S.ep=top;S.seen=null;
  }else if(top>(S.ep||0)){S.ep=top;S.lv={};mine=0;S.seen=null}                                  // 別台按了從頭開始
  S.other=live().filter(d=>d.id!==S.dev).reduce((a,d)=>a+(+d.stars||0),0);S.stars=S.other+mine;
  live().forEach(d=>{for(const k in d.lv||{})if(G[k]&&+d.lv[k]>(S.lv[k]||0))S.lv[k]=+d.lv[k]});
  S.seen=[...new Set([...seen(),...met()])];                                         // 看過的動物：每台合起來
  keep();if(old!==JSON.stringify([S.stars,S.lv]))show();
}
const met=()=>live().flatMap(d=>typeof d.z==='string'?d.z.split(' '):[]).filter(k=>Object.hasOwn(PET,k));
const dirty=()=>{if(seen().some(k=>k!=='fox'&&!met().includes(k)))return true;const m=live().find(d=>d.id===S.dev);if((m?.stars||0)!==own()||(S.ep&&!m))return true;return Object.keys(S.lv).some(k=>S.lv[k]>Math.max(0,...live().map(d=>+d.lv?.[k]||0)))};
async function push(){
  if(!ref||!docs||writing)return;if(!dirty())return note('已登入，進度會自動同步到你的其他裝置。','ok');
  writing=true;const body={stars:own(),lv:{...S.lv},ep:S.ep||0,z:seen().join(' ')};
  try{await ref.doc(S.dev).set(body);docs=docs.filter(d=>d.id!==S.dev).concat({id:S.dev,...body});writing=false;note('已登入，進度會自動同步到你的其他裝置。','ok');if(dirty())later()}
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

/* 搬家密碼：順序只能往後加，不能改，不然舊密碼會對錯遊戲 */
const ORD='fox train saw who wing ice tower line lights quilt odd drum sudo bub share shop cube pairs queue chest heavy shade block pipe fold garden hop bugs robo rocket boat talk heart chili four catch leap bee mole slide'.split(' ');
const sum=t=>{let n=7;for(const c of t)n=(n*31+c.charCodeAt(0))%1296;return n.toString(36).padStart(2,'0')};
const makeCode=()=>{const t=Math.min(S.stars,46655).toString(36).padStart(3,'0')+ORD.map(k=>{const n=Math.min(S.lv[k]||0,1295);return n<35?n.toString(36):'z'+n.toString(36).padStart(2,'0')}).join('').replace(/0+$/,'');return(t+sum(t)).toUpperCase().replace(/.{4}(?=.)/g,'$&-')};
function readCode(x){
  x=x.normalize('NFKC').toLowerCase().replace(/[^0-9a-z]/g,'');const t=x.slice(0,-2);if(t.length<3||sum(t)!==x.slice(-2))return null;
  const lv={};let i=3,j=0;while(i<t.length&&j<ORD.length){let n;if(t[i]==='z'){n=parseInt(t.slice(i+1,i+3),36);i+=3}else n=parseInt(t[i++],36);if(n)lv[ORD[j]]=n;j++}
  return i<t.length?null:{stars:parseInt(t.slice(0,3),36),lv};
}
$('mvOut').onclick=()=>{tap();$('mvIn').hidden=true;$('mvBox').hidden=false;$('mvCode').value=makeCode();$('mvMsg').textContent='把這串密碼傳到另一台，在那邊按「輸入搬家密碼」。之後又玩了新的關卡，要再拿一次新的密碼。'};
$('mvCopy').onclick=async()=>{const e=$('mvCode');e.focus();e.select();let ok=false;try{await navigator.clipboard.writeText(e.value);ok=true}catch(_){try{ok=document.execCommand('copy')}catch(_){}}$('mvMsg').textContent=ok?'複製好了，貼到 LINE 傳給另一台就可以。':'請長按密碼，自己選「拷貝」。'};
$('mvGo').onclick=()=>{tap();$('mvBox').hidden=true;$('mvIn').hidden=false;$('mvMsg').textContent='';$('mvText').focus()};
$('mvIn').onsubmit=e=>{e.preventDefault();const c=readCode($('mvText').value);if(!c){$('mvMsg').textContent='密碼好像少了幾個字，或有打錯，再看一次。';return}
  S.stars=Math.max(S.stars,c.stars);for(const k in c.lv)S.lv[k]=Math.max(S.lv[k]||0,c.lv[k]);save();show();$('mvText').value='';$('mvIn').hidden=true;$('mvMsg').textContent=`搬好了！現在有 ${S.stars} 顆星。`};
window.Sync={makeCode,readCode,ORD,on:()=>!!ref};
}
