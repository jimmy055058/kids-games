/* 離線儲存。FILES 由 tools/update.py 產生：路徑 → 內容指紋（sha256）。
   每個檔案用「路徑?v=指紋」存放，下載後核對指紋，新舊檔案不會混在一起。
   聲音檔大，用到才存；其他檔案安裝時一次存好。 */
const FILES={
"backup.js": "8da0925798e1a980d931f00cc4719c7abced36136caba1fc1f3cde9615868965",
"english/art.js": "4d7c728bbd4da06124696d291c118132f70e91fd4ff67c1d8caa476764e9b8f0",
"english/core.js": "40b2b3aa2a2ecc72aa83b80ddac501ecdd71ca3ab8b23ccec23811fc3375c08c",
"english/friends.js": "869a5862d5ac48d3bd86ea99d4fe3e4c6e11056efd6fea5e295adce33c3100d7",
"english/games.js": "119e24e4782ba08f7f445d72da73e96acbe5f11006cd9c864747037ef03fb048",
"english/home.js": "b255577328b7a3093c6333d1e049cbcff691d9eaa24036e87f0bf66e4fef16e2",
"english/index.html": "61695591af3bb4a3f8686adb57a1e9584cc89a7e86826c89fc4824d9e36a679d",
"english/lines.js": "691e0e5574513fdd26b7ed9c16a09af87cef8d055a723097f4f1d846722bc50e",
"english/lines2.js": "bf468018bf0dccd612eafeb91552b11b91e49336074d5c67e28137510229ce3e",
"english/lines3.js": "6d38c4fbd5459dbc03fca3848eef72405a450df6c52f11697bf7168968d6b41f",
"english/park.js": "1fa7f2e676699e15f31566f5389ce45c87ebe342e5c777fdd055adab35fd52ad",
"english/sync.js": "7ea312c8195f5f2125e4460b3a5ca7b791ce6e6a9ed4ab22f3b9f6db717d978c",
"english/voice-a-tw.mp3": "7a182e3c6da0be50b6825e080c37a2de36058cd935a4b9784f466bb61396eef0",
"english/voice-a2-tw.mp3": "1a6a7eda6dc70cfe48f98725374c60e7bd9e6901645a09be4085fec9d2d55d9e",
"english/voice-a3-tw.mp3": "31608e25a8216b5f175d24484a07fc0eda3f7a8f64d9c5c9885714e82dfc2a4e",
"english/voice-b-tw.mp3": "31515df1d71047e000c4a08126478745376b14ad573bde7220c5fdcd4242115c",
"english/voice-b2-tw.mp3": "79cc7d81c5ab68d9895d9e50b9ed73b8ad79ad1a9ccebcb5e076bc9f3131a1e4",
"english/voice-b3-tw.mp3": "9326accd72cd9d5cef8f1849ec5ebd637640a341661eab41fb3d5d66c2a1106b",
"english/voice-c-tw.mp3": "0f745f9675d7e7395b5c5a6c1fcfcbcd96bb681c4ac9eb42840f230ad6a37bb1",
"english/voice-c2-tw.mp3": "62dbe07156f819aaa81d3ef60f7f9d974a58506dfae3bbad16992b41390c8dcf",
"english/voice-c3-tw.mp3": "539a91dc521d68fbc91630a750de09a3e9753f252da4cf81a20e8c39843b03cc",
"english/words.js": "2eda261f6907dc6bf513768daf5846f0990d5b7ba893a5c4aeb85090109d9f13",
"fonts/fonts.css": "ad02860e0734f52bbddb7c6754ebe96f4074bc978949090f3a4fe2244f8fae91",
"fonts/huninn.woff2": "5acba06dd2e7e8bfdcd8006be82ab0fba64863690a942aa7c63f5ed15ed773e4",
"fonts/kids-latin-bold.woff2": "865c915d15ff9cc6a930345bf48fa12857801f7f527c9f7a10cf7407add9d6e2",
"fonts/kids-latin.woff2": "70808b0461d0da7775ae9d4fbfa99c034e765dfe5526626b924268596b7a0c3e",
"forest/animals.js": "656d85ec4b91d44d06beb95419ba31837cce48df37e75d3141d3426d3e0c7797",
"forest/duo.js": "c04e96f1bb1e64b1e4514ac5305551477ac6cdc844219a2bae5077d0d2b40a2f",
"forest/index.html": "54af0e3933dd4353daf6a1e03f70ccc82fd1ffda4ff1eb96eb9f0598146070a8",
"forest/lines2.js": "b81bef311e19a5f54e1983415182ab93649c69ffa2edefd95bf7faa018b2911b",
"forest/lines3.js": "33dc93331b45e5ee2538b3e206d4a28ff5595f02c57195d4e7430ce8e5f8d654",
"forest/lines4.js": "121b189d4ca7b3980ee29dfee0a90b1bb72778658fb6cdf2ca23c54ec2610903",
"forest/lines5.js": "0fa7736faeab18b640559637221b2a57f260eac7cd0d0874fcbcfabda832fb79",
"forest/lines6.js": "f9775c0a84e17b066c5bbffa03260e9496abe82c2aba5eb0f50af26b18813cde",
"forest/math.js": "f48e0f036ee1b833c0f208805fae27027f2e6213e073414c370ad65a769192eb",
"forest/more.js": "6134d541860503e686e1c514c47ee9c888bf70a763a3a38d630b7bee8d1f7521",
"forest/sync.js": "503860084e2314fd94826f3e1f6a927a6fa7ff5061202fa7056c0184145ef6d9",
"forest/thumb.js": "ea41cc8471cdce013ef98eec0a61f702a013737a6dbf28f7397d83fc45a80bd7",
"forest/voice-t.mp3": "7c7892a9a4920cf2347374693e72cf0f7ee3da92c2bfffee7a7106fbe52d2391",
"forest/voice-t2.mp3": "9d6bc5446acf7cc3d6e75c31cab78059f5d244e4bbdb3eb67f2413c686857ff6",
"forest/voice-t3.mp3": "e921de747a3cd75784a47205606538662a1c5d10c64ad00b4ccc519940faeef5",
"forest/voice-t4.mp3": "cb74cf44b9ff450028cdb35b7e005b07f891db695b6b9e9b54e4ff2582c9e06b",
"forest/voice-t5.mp3": "09e919eb684f779205ce4c34dc6a4ec982770ba01d9406c6b75fc0e70efea95a",
"forest/voice-t6.mp3": "2f6e2bf7ec06122545a39688c5b356cfd80670f9ad0d5a2f711cd26f8b314f12",
"icon-180.png": "7f9b9c8de240bc50d3bfde5229175b125d8c06e54ddfed8e428a59374d34d91c",
"icon-192.png": "d8195db6f2a7cc971af328f1276b5ef1da5c91958f34cc39b2e625cfdea4dd73",
"icon-512.png": "b133eda6f492687f063400e2f0d50ebeace03a899c352a2b90df89773fad9d05",
"index.html": "2174b9b81380f9d2e89674b10a73eb366eb38f280d3b2b0dde4da2b7f732473a",
"life/core.js": "e9c708392001afaac81eb6ebfef2b1e1e5081e645ca3b648cadd26c517e6b43f",
"life/data.js": "f4b929a7be413fcc668a4df7a636b9be14b61a8e8b060d5c7e7455167eebe064",
"life/games.js": "a5e17b9896315f4b36097fc4ba5ffd8675ee79dfff2ee640f2a62d5bcd3d87f2",
"life/home.js": "70673ad4f79f20fb1348bf048777e1209eef999f3cc84cadbcdc34aececcc34c",
"life/index.html": "fca2ee0cacdfc3902b533edede295f42931fb3ac285fbc6b62d794ac01199d73",
"life/lines.js": "1bdb5f93d1ae50c617a00a8886df8e3ac9891e0fcc87e81fbc3c31ba84edb964",
"life/voice-l.mp3": "9386751e2e25fb4901dc5394007901f96bb5491848c9320f1084775043e6bc28",
"manifest.webmanifest": "7ed8b73bed57200b22c64a1e0d8711f359bf2e14f6829a630f8c0cb41064904d",
"menu.js": "69660d41c2ab22135c59ceb902012113a3226f53a766b9dd80bba14fe83cddb4",
"nav.js": "b4738aa9ebb84eeba866a42a99dc5d6da9daeaa7f3aa9dc3e5976b49b10cfe14",
"offline.js": "f3a2dab2c1ec1d255e306e2b8e8227e24fe687e5afa3023e1220ac8fb8c257f0",
"town/core.js": "8eaf4a72f6212c302de19389170b1e3737d237bd406cfa6cfc5c6eb37e794dbc",
"town/data.js": "6b3366d57ecc622f8b52fa3768566881384788a897954d16630c89942e8d97e1",
"town/games.js": "4f32eab02e40c4e350c2c8b42a559ded568b2f054182458d4fb9e857e9803648",
"town/games2.js": "592061ab91fb55bfbc4a1ac7382541b28c5bedc37ddb69a12a9b71e4f4d0264d",
"town/index.html": "3d6044866ecd8c727e044d9df1a0fac2bced8a862b3459e7e9f3d2daedf62b0a",
"town/lines.js": "ac59f6764f82179270b143dbc9381eee33d7020173973392c854edcc05e5b549",
"town/strokes.js": "99b1c2a854274024997999a1c105fc603e2b47751b093e2b5afd5b99f7a1e0d3",
"town/town.js": "29556cc05386dae966e267996fc45d38df16c328a934fcc23c747b6023234cb3",
"town/voice-t.mp3": "51e8333ca7d05e54f600e68adf399ee1f697c0ae9b2b7ba766566350d71fcf65",
"wear.js": "a1a0d8322dc8f8b138ac24b57e2af69aec8b5859e4187b76292e733ff3e0a341"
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
  if(p==='forest'||p==='english'||p==='town'||p==='life')return e.respondWith(Response.redirect(new URL(p+'/',ROOT).href));
  if(p===''||p.endsWith('/'))p+='index.html';
  if(FILES[p])e.respondWith(get(p).catch(x=>fetch(e.request)));
});
