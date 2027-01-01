/* 保護進度：一、不是從主畫面圖示打開就提醒；二、四個遊戲一起備份、恢復。
   備份是一行文字：KG1z（壓縮）或 KG1p（沒壓縮）.內容.檢查碼。恢復時只會補上比較多的，不會把現有的變少。 */
const Keep=(()=>{
const NAMES={'brain-forest':'森林','english-island':'英文小島','bopomo-town':'注音小鎮','life-town':'生活小鎮'},KEYS=Object.keys(NAMES),SKIP=['dev','uid','ep','__proto__','constructor','prototype'];
const ua=navigator.userAgent,ios=/iPhone|iPad|iPod/.test(ua)||/Mac/.test(navigator.platform)&&navigator.maxTouchPoints>1,phone=ios||/Android/.test(ua);
const icon=matchMedia('(display-mode: standalone)').matches||!!navigator.standalone;
const canSave=()=>{try{localStorage.setItem('kids-test','1');const k=localStorage.getItem('kids-test')==='1';localStorage.removeItem('kids-test');return k}catch(e){return false}};
const read=k=>{try{const o=JSON.parse(localStorage.getItem(k));return o&&typeof o==='object'&&!Array.isArray(o)?o:null}catch(e){return null}};
const stars=(k,o=read(k))=>Math.max(0,+(k==='english-island'?(+o?.me?.stars||0)+(+o?.ot?.stars||0):o?.stars)||0);
const count=(D={})=>KEYS.map(k=>[NAMES[k],stars(k,D[k]===undefined?read(k):D[k])]);
const line=L=>L.map(([n,s])=>`${n} ${s}`).join('、');
const sum=t=>{let n=5381;for(let i=0;i<t.length;i++)n=(n*33^t.charCodeAt(i))>>>0;return n.toString(36)};
const b64=u=>{let s='';for(const x of u)s+=String.fromCharCode(x);return btoa(s).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'')},un64=t=>Uint8Array.from(atob(t.replace(/-/g,'+').replace(/_/g,'/')),c=>c.charCodeAt(0));
const pipe=async(u,S)=>new Uint8Array(await new Response(new Blob([u]).stream().pipeThrough(new S('deflate-raw'))).arrayBuffer());

/* 只留乾淨的資料：數字、開關、短代號 */
function clean(x,d=0){
  if(typeof x==='number')return Number.isFinite(x)&&x>=0?Math.min(x,1e7):undefined;
  if(typeof x==='boolean'||x===null)return x;
  if(typeof x==='string')return/^[\w \-\u4e00-\u9fff\u3105-\u3129\u02c7\u02ca\u02cb\u02d9]{0,40}$/.test(x)?x:undefined;
  if(d>5||typeof x!=='object')return undefined;
  if(Array.isArray(x)){const a=x.slice(0,300).map(y=>clean(y,d+1));return a.includes(undefined)?undefined:a}
  const o={};for(const k of Object.keys(x).slice(0,400)){if(SKIP.includes(k)||clean(k)===undefined)continue;const v=clean(x[k],d+1);if(v!==undefined)o[k]=v}return o}
/* 兩份合起來：數字取大的、清單合併、其他用這台的 */
function join(a,b,key,up){
  if(a===undefined||a===null)return b;if(b===undefined||b===null)return a;
  if(typeof a!==typeof b||Array.isArray(a)!==Array.isArray(b))return a;
  if(typeof a==='number')return Math.max(a,b);
  if(Array.isArray(a))return up==='w'?Array.from({length:Math.max(a.length,b.length)},(_,i)=>Math.max(+a[i]||0,+b[i]||0)):up==='wear'?a:[...new Set([...a,...b])];
  if(typeof a==='object'){const o={...a};for(const k in b)o[k]=join(a[k],b[k],k,key);return o}
  return a}

async function make(){const D={};for(const k of KEYS){const o=read(k);if(o)D[k]=clean(o)}
  const raw=new TextEncoder().encode(JSON.stringify(D));let t,h='KG1p';try{t=b64(await pipe(raw,CompressionStream));h='KG1z'}catch(e){t=b64(raw)}
  const d=new Date();return`小腦袋森林備份 ${d.getMonth()+1}月${d.getDate()}日（${line(count())} 顆星）。要恢復：複製整則訊息，從主畫面圖示打開，按「恢復進度」。 ${h}.${t}.${sum(t)}`}
async function open(text){const m=String(text).replace(/\s+/g,'').match(/KG1([zp])\.([\w-]+)\.([0-9a-z]+)/);if(!m||sum(m[2])!==m[3])return null;
  try{let u=un64(m[2]);if(m[1]==='z')u=await pipe(u,DecompressionStream);const D=JSON.parse(new TextDecoder().decode(u)),o={};for(const k of KEYS){const v=D[k]&&clean(D[k]);if(v&&typeof v==='object'&&!Array.isArray(v))o[k]=v}return Object.keys(o).length?o:null}catch(e){return null}}
function restore(D){for(const k in D)localStorage.setItem(k,JSON.stringify(join(read(k),D[k])));return KEYS.every(k=>!D[k]||stars(k)>=stars(k,D[k]))}

/* 沒有從圖示打開、或這裡存不了進度，才提醒。電腦不提醒 */
const risk=()=>!canSave()?'bad':phone&&!icon?'web':'';
const css=document.createElement('style');css.textContent='.kp{background:#ffc845;color:#2a2148;padding:14px 18px;font-size:17px;line-height:1.55;text-align:left}.kp>*{max-width:560px;margin-left:auto;margin-right:auto}.kp b{display:block;font-size:21px;line-height:1.3;font-weight:400}.kp p{margin:4px auto 0}.kp a{color:inherit;display:block;padding:4px 0}.kp ol{margin:6px auto 0;padding-left:1.5em}.kp li{margin:3px 0}';document.head.append(css);
const warn=document.createElement('div');warn.className='kp';
/* 遊戲首頁：一行提醒，點了回選單看做法 */
if(!window.MENU&&risk()){const h=document.getElementById('home');if(h){warn.innerHTML=`<a href="../">${risk()==='bad'?'這裡存不了進度，玩過的會不見。':'你不是從主畫面圖示打開，進度可能會不見。'}<u>看怎麼做</u></a>`;h.prepend(warn)}}
return{make,open,restore,count,line,risk,warn,icon,ios,total:()=>count().reduce((a,x)=>a+x[1],0)}})();
