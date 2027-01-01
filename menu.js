/* 選單：提醒和備份按鈕 */
{const LAST='kids-backup',last=()=>{try{return JSON.parse(localStorage.getItem(LAST))||{}}catch(e){return{}}},msg=t=>{$('bkM').textContent=t};let txt='';
const r=Keep.risk(),url=new URL('.',location.href).href;
if(r){Keep.warn.innerHTML=(r==='bad'?'<b>這裡存不了進度</b><p>可能開了無痕模式，或是在別的 App 裡打開。</p>':'<b>先別玩，進度可能會不見</b><p>你不是從主畫面的狐狸圖示打開。在這裡玩的進度，關掉後可能會不見，也不會跑到圖示那邊。</p>')+`<ol><li>已經有狐狸圖示：關掉這頁，從圖示打開。</li><li>還沒有圖示：複製網址，貼到 ${Keep.ios?'Safari':'Chrome'} 打開，照下面「加到手機主畫面」做。</li></ol>${Keep.total()?'<p>這裡已經有進度，先按下面的「備份進度」，再到圖示那邊恢復。</p>':''}<button id="cpU">複製網址</button>`;document.body.prepend(Keep.warn);
  $('cpU').onclick=async()=>{$('cpU').textContent=await copy(url)?'複製好了':'請長按網址列，自己複製'}}
async function copy(t){try{await navigator.clipboard.writeText(t);return true}catch(e){const a=document.createElement('textarea');a.value=t;a.style.cssText='position:fixed;top:0;opacity:0';document.body.append(a);a.select();let k=false;try{k=document.execCommand('copy')}catch(_){}a.remove();return k}}
async function paint(){const n=Keep.total(),l=last(),d=l.t?Math.floor((Date.now()-l.t)/864e5):0;$('bkN').textContent=`現在有：${Keep.line(Keep.count())} 顆星。`;
  const due=n&&(!l.t||n-l.n>=10||(d>=3&&n>l.n));$('bkT').textContent=!n?'玩過之後再來備份。':!l.t?'還沒有備份過，先備份一次比較安心。':`上次備份：${d?d+' 天前':'今天'}${n>l.n?`，之後又多了 ${n-l.n} 顆星。`:'。'}`;$('bkOut').className=due?'due':'';txt=await Keep.make()}
const done=t=>{try{localStorage.setItem(LAST,JSON.stringify({t:Date.now(),n:Keep.total()}))}catch(e){}paint();msg(t)};
/* 文字先做好，按下去馬上分享，iPhone 才不會擋 */
$('bkOut').onclick=async()=>{if(!txt)return;if(navigator.share)try{await navigator.share({text:txt});return done('確認一下，備份訊息有沒有真的傳出去。')}catch(e){if(e.name==='AbortError')return msg('還沒有備份。')}
  if(await copy(txt))done('複製好了。貼到 LINE 傳給自己，或存到備忘錄。');else{$('bkF').hidden=false;$('bkX').value=txt;msg('請長按上面的文字，自己選「拷貝」。')}};
$('bkIn').onclick=()=>{$('bkF').hidden=!$('bkF').hidden;$('bkX').value='';msg('')};
$('bkP').onclick=async()=>{try{$('bkX').value=await navigator.clipboard.readText();msg('貼好了，再按「恢復」。')}catch(e){$('bkX').focus();msg('請長按框框，自己選「貼上」。')}};
$('bkF').onsubmit=async e=>{e.preventDefault();const D=await Keep.open($('bkX').value);if(!D)return msg('這則備份不完整。回去把整則訊息重新複製一次。');
  let k=false;try{k=Keep.restore(D)}catch(_){}if(!k)return msg('這裡存不進去。請從主畫面圖示打開再試。');$('bkF').hidden=true;$('bkX').value='';await paint();msg(`恢復好了！現在有：${Keep.line(Keep.count())} 顆星。`)};
paint();addEventListener('pageshow',paint);document.addEventListener('visibilitychange',()=>{if(!document.hidden)paint()})}
