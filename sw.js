/* 離線儲存。FILES 由 tools/update.py 產生：路徑 → 內容指紋（sha256）。
   每個檔案用「路徑?v=指紋」存放，下載後核對指紋，新舊檔案不會混在一起。
   聲音檔大，用到才存；其他檔案安裝時一次存好。 */
const FILES={
"english/art.js": "4d7c728bbd4da06124696d291c118132f70e91fd4ff67c1d8caa476764e9b8f0",
"english/core.js": "eddc15533299ec3d24df3d6c0791f269b85b1c0e435d4571cd87fc623306f1e8",
"english/games.js": "119e24e4782ba08f7f445d72da73e96acbe5f11006cd9c864747037ef03fb048",
"english/home.js": "91ec5450b6a6101bec5ebaafa5d85f98c17c76bb165d53b56f57b46430c75ff0",
"english/index.html": "aecf297457b901e290237ba86aedc63f06125b621ac89fba1f3187f8247da706",
"english/lines.js": "f539e6f384c5fa5bfd43e804701880cf48cdf4a9895aa1cff6f2feabe6776b1a",
"english/lines2.js": "99f4fe938befa6b046d0ee907564b4a26945161e520c3556cce869f52c7bf601",
"english/sync.js": "2f369e49ffa750ba3fcc5654c5dac14bdf7ada3b3986fef44b46f803db9c0df2",
"english/voice-a.mp3": "b7abb2a9fbb1801583e61a8a34ea2cc080089de574c9f3dfc04bc8b3569821d0",
"english/voice-a2.mp3": "8eb93959cf4ece67c6078e214467967dfe1266ab4ceab958f93010c1c0a43868",
"english/voice-b.mp3": "527d39841e3195c74857ccd2c8d1e5c68cdde8914e505301a755b2ba9897aaa8",
"english/voice-b2.mp3": "fadbf4c55b4b75e3a152fbf984a96f7630d4024b78ee5737351df226373000bf",
"english/voice-c.mp3": "588be53dac091dd5600bed12b2ac511e897bfd00fad9116699d6b23744c10781",
"english/voice-c2.mp3": "b28365d0c9c0f30a61135fcb6ba37d2d64df04c44d0cb44261a6ba469e10a3fc",
"english/words.js": "2eda261f6907dc6bf513768daf5846f0990d5b7ba893a5c4aeb85090109d9f13",
"fonts/fonts.css": "ad02860e0734f52bbddb7c6754ebe96f4074bc978949090f3a4fe2244f8fae91",
"fonts/huninn.woff2": "fbe21c49e8934ac3e13f01866cf6e6a599b28dab5d8a81b71926aa5df19930e9",
"fonts/kids-latin-bold.woff2": "865c915d15ff9cc6a930345bf48fa12857801f7f527c9f7a10cf7407add9d6e2",
"fonts/kids-latin.woff2": "70808b0461d0da7775ae9d4fbfa99c034e765dfe5526626b924268596b7a0c3e",
"forest/animals.js": "ce9cdeab7fbc55606150d14e61ae47568cfd39b75cc7228b48a77f5024c41a85",
"forest/duo.js": "c04e96f1bb1e64b1e4514ac5305551477ac6cdc844219a2bae5077d0d2b40a2f",
"forest/index.html": "cdfa9f85e74b24b3f90b1437ccd6720ec31412ea8d9761ae8f1ce355cd8be796",
"forest/lines2.js": "e857bade6046594dc90c5bd2f941323620adef73c3ab8988ace786a258c4f1ad",
"forest/lines3.js": "a88c52df2a337c7b833cdcad619027568bac84763a247915c85584e23c31638e",
"forest/lines4.js": "1a8490f72aa220b7bd7dfaf84b1aaa64f8cac80c6cc9744da1f8083406d6b6c3",
"forest/lines5.js": "7182ead873c4cde2970d7af410428bfc37fea6a868e6b3952073190425d0d836",
"forest/lines6.js": "187694a656052b61bbad77b45d44c29520ff0d484d33111f460b788c737f95a9",
"forest/math.js": "f48e0f036ee1b833c0f208805fae27027f2e6213e073414c370ad65a769192eb",
"forest/more.js": "6134d541860503e686e1c514c47ee9c888bf70a763a3a38d630b7bee8d1f7521",
"forest/sync.js": "503860084e2314fd94826f3e1f6a927a6fa7ff5061202fa7056c0184145ef6d9",
"forest/thumb.js": "ea41cc8471cdce013ef98eec0a61f702a013737a6dbf28f7397d83fc45a80bd7",
"forest/voice-a.mp3": "522218521c80a472da60ae1516e4d616c35529cbfa5fcafa8fefca1a89fe67aa",
"forest/voice-a2.mp3": "a358999fa649effda07c1603afb353decbe0792c312394f066c7c8d1c37994e4",
"forest/voice-a3.mp3": "5ba1036f7ffc3394311f9681bf5623ec3e425dbd5ae7d4ba1cfd73cb884efc95",
"forest/voice-a4.mp3": "c6b169a6b4baa1decaa568d7f8428c406fdeb16d766b89f518bb0bc47767b634",
"forest/voice-a5.mp3": "b772256260df6e7479d1ce0cc7cd56d7855806339c941646bb2ae7ebcb17df4e",
"forest/voice-a6.mp3": "e78fcd194b0cefb5b834bb5e576b388f8c4558a0b9af0e70a5a2e3b9d25646a0",
"forest/voice-b.mp3": "72e611e5f8f21635a4ea9ac706807ce3d6e40ef310220ac775cbe205948fe5ae",
"forest/voice-b2.mp3": "f0145f0b07b44482142fc28bf58660c243cb6e3270198893a2d16c53d812ec01",
"forest/voice-b3.mp3": "ba0c77b666f965bde1fae7f473d80e8092415fd07e6039ded171f143e606c398",
"forest/voice-b4.mp3": "de32c2a1cc6c5104a05e084cbaaf6e2ceacaa91de624e9e2c82510cc819ea139",
"forest/voice-b5.mp3": "f13a4f482e8d682747360fe6626e30df496d8cb7dfdd7b0be5e09284e65805da",
"forest/voice-b6.mp3": "be5763a203fee8ad4786d4292afac3b147b9d098a7892e32a7cb2cc1a50ad9df",
"forest/voice-c.mp3": "2af3962f46f94b46712eb03818fbd128c051c3f507154f5eb2d31e4ac1fa1457",
"forest/voice-c2.mp3": "b7fa0bbd0de8ac9f073816164410ec45886a03db66465563845aa8643d7a010b",
"forest/voice-c3.mp3": "7f5ff5e3373b5ffcd014e01594fe10005e10973eea22dba8c7b8e884db38cd6e",
"forest/voice-c4.mp3": "b95e3323c06d57d78b47653bb2bf83ea8ad31612ba5a6c330905d5d0170b3a6c",
"forest/voice-c5.mp3": "aabcfa1605314118493a2d260248bfcf9386f5808ac92fe53effe7584b5be95b",
"forest/voice-c6.mp3": "10bc0a6c363aeec6107df349b80cd46b82fd92cf8f0889f57a52b778f268c72e",
"icon-180.png": "7f9b9c8de240bc50d3bfde5229175b125d8c06e54ddfed8e428a59374d34d91c",
"icon-192.png": "d8195db6f2a7cc971af328f1276b5ef1da5c91958f34cc39b2e625cfdea4dd73",
"icon-512.png": "b133eda6f492687f063400e2f0d50ebeace03a899c352a2b90df89773fad9d05",
"index.html": "d6170fb5a18644177f808aef91c31a96918ac93b200e491097295d385164e39f",
"manifest.webmanifest": "7ed8b73bed57200b22c64a1e0d8711f359bf2e14f6829a630f8c0cb41064904d",
"offline.js": "59a7e0f9d75bc7be226b555acc151f929eadb1139bc74a5acbf7b31e581e82bd"
};
const BOX='kids-games',ROOT=new URL('./',location.href),key=p=>new URL(p+'?v='+FILES[p].slice(0,16),ROOT).href,big=p=>p.endsWith('.mp3');
const TYPE={html:'text/html; charset=utf-8',js:'text/javascript; charset=utf-8',css:'text/css; charset=utf-8',mp3:'audio/mpeg',png:'image/png',woff2:'font/woff2',webmanifest:'application/manifest+json'};
async function get(p){
  const c=await caches.open(BOX),had=await c.match(key(p));if(had)return had;
  const r=await fetch(key(p),{cache:'no-cache'});if(!r.ok)throw Error(p+' '+r.status);
  const b=await r.arrayBuffer(),h=[...new Uint8Array(await crypto.subtle.digest('SHA-256',b))].map(x=>x.toString(16).padStart(2,'0')).join('');
  if(h!==FILES[p])throw Error(p+' 版本不符');
  const n=new Response(b,{headers:{'content-type':TYPE[p.split('.').pop()],'x-kept':'1'}});await c.put(key(p),n.clone());return n;
}
addEventListener('install',e=>e.waitUntil((async()=>{
  const old=(await(await caches.open(BOX)).keys()).map(q=>new URL(q.url).pathname.slice(ROOT.pathname.length));   // 已經存過的聲音，更新時也先抓新的
  const L=Object.keys(FILES).filter(p=>!big(p)||old.includes(p));for(let i=0;i<L.length;i+=6)await Promise.all(L.slice(i,i+6).map(get));
})()));
addEventListener('activate',e=>e.waitUntil((async()=>{
  const c=await caches.open(BOX),ok=new Set(Object.keys(FILES).map(key));for(const q of await c.keys())if(!ok.has(q.url))await c.delete(q);await clients.claim();
})()));
addEventListener('message',e=>{if(e.data==='swap')skipWaiting()});
addEventListener('fetch',e=>{
  const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==ROOT.origin||!u.pathname.startsWith(ROOT.pathname))return;
  let p=decodeURIComponent(u.pathname.slice(ROOT.pathname.length));
  if(p==='forest'||p==='english')return e.respondWith(Response.redirect(new URL(p+'/',ROOT).href));
  if(p===''||p.endsWith('/'))p+='index.html';
  if(FILES[p])e.respondWith(get(p).catch(x=>fetch(e.request)));
});
