/* 離線：登記 sw.js，並把用到的聲音存進這台裝置。三個頁面共用。 */
const BASE=new URL('.',document.currentScript.src).href;
let keptOk;const kept=new Promise(k=>keptOk=k);   // 聲音存好（或放棄）之後才換新版，忙的時候換會卡住
const offlineReady=(async()=>{
  const n=navigator.serviceWorker;if(!n)throw Error('no-sw');
  try{const r=await n.register(BASE+'sw.js',{scope:BASE,updateViaCache:'none'});r.update().catch(()=>{});
    /* 新版下載好了：只在選單頁換上，不打斷正在玩的遊戲 */
    if(window.MENU){let had=!!n.controller;const swap=async()=>{await kept;await new Promise(k=>setTimeout(k,400));r.waiting&&r.waiting.postMessage('swap')};swap();
      const eye=()=>{const w=r.installing;w&&w.addEventListener('statechange',swap)};eye();r.addEventListener('updatefound',eye);
      n.addEventListener('controllerchange',()=>{if(had)location.reload();had=true})}
  }catch(e){if(!n.controller)throw e}
  await n.ready;if(!n.controller)await new Promise(ok=>{n.addEventListener('controllerchange',ok,{once:true});if(n.controller)ok()});
})();offlineReady.catch(()=>{});
let keepNo=0;
async function keepOffline(el,urls){
  const me=++keepNo,say=(k,t)=>{if(me===keepNo){el.dataset.k=k;el.textContent=t}};say('wait','正在存進這台裝置…');
  try{await Promise.race([offlineReady,new Promise((_,no)=>setTimeout(no,30000))]);let i=0;
    for(const u of urls){say('wait',`正在存進這台裝置…${i++} / ${urls.length}`);const r=await fetch(u);if(!r.ok||r.headers.get('x-kept')!=='1')throw 0;await r.arrayBuffer()}
    navigator.storage?.persist?.().catch(()=>{});say('ok','已經存好。關掉再打開、沒有網路，都可以玩。');return true;
  }catch(e){say('no',navigator.serviceWorker?'還沒存完。連上網路後，關掉再打開一次。':'這個瀏覽器不能離線玩。請用 Safari 或 Chrome 打開。');return false}finally{keptOk()}
}

/* 主畫面版從背景回來不會重新載入，所以回到選單時也問一次有沒有新版 */
if(window.MENU)document.addEventListener('visibilitychange',()=>{if(!document.hidden)navigator.serviceWorker?.getRegistration().then(r=>r&&r.update()).catch(()=>{})});
async function checkNew(say){
  try{say('正在檢查…');const r=await navigator.serviceWorker.getRegistration();await r.update();
    if(!r.installing&&!r.waiting)return say('已經是最新版');
    say('正在下載新版…');setTimeout(()=>say('關掉再打開一次，就會換成新版'),25000);
  }catch(e){say('連不上網路，等一下再按')}
}
