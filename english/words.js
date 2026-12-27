/* 單字和句子。每一句都有預錄語音，改了句子就要重錄。
   順序只能往後加：搬家密碼用這個順序記貼紙。 */
const GROUP=[['animals','動物'],['food','吃的'],['things','身邊的東西'],['magic','顏色、大小、數字'],['place','位置和方向'],['action','動作']];
const W={};
[['animals','frog 青蛙,pig 豬,cat 貓,rabbit 兔子,bear 熊,lion 獅子,fox 狐狸,monkey 猴子,dog 狗,duck 鴨子,panda 熊貓,penguin 企鵝'],
 ['food','apple 蘋果,banana 香蕉,orange 柳橙,strawberry 草莓,egg 蛋,cookie 餅乾,fish 魚,carrot 紅蘿蔔,milk 牛奶,cake 蛋糕'],
 ['things','ball 球,bus 公車,box 箱子,bed 床,cup 杯子,hat 帽子,sun 太陽,moon 月亮,star 星星,tree 樹,house 房子,flower 花,leaf 葉子,rocket 火箭,robot 機器人,train 火車,mushroom 蘑菇'],
 ['magic','red 紅色,blue 藍色,green 綠色,yellow 黃色,big 大,small 小,one 一,two 二,three 三,four 四'],
 ['food','cheese 起司,tomato 番茄,corn 玉米'],
 ['place','in 在裡面,on 在上面,under 在下面,behind 在後面,left 左邊,right 右邊,up 上面,down 下面'],
 ['action','jump 跳,spin 轉圈圈,sleep 睡覺,clap 拍手,run 跑步,dance 跳舞,wave 揮手']
].forEach(([g,s])=>s.split(',').forEach(x=>{const[w,z]=x.split(' ');W[w]={g,z}}));
const WL=Object.keys(W),NUM=['zero','one','two','three','four'];
const MA=['frog','pig','cat','rabbit','bear','lion','fox','monkey'];           // 魔法變變變的動物
const COL=['red','blue','green','yellow'],SIZ=['big','small'],CNT=['two','three'];
const same=(a,m)=>({frog:'green',cat:'blue',lion:'yellow'})[a]===m;             // 本來就是這個顏色，不出題
const FO=['apple','banana','orange','strawberry','egg','cookie','fish','carrot'];
const MW={banana:'根',strawberry:'顆',egg:'顆',cookie:'片',fish:'條',carrot:'根'};
const FIRST=WL.slice(0,49).filter(w=>W[w].g!=='magic'&&!['apple','orange','egg','train','tree'].includes(w)); // 開頭音清楚的字
const LAST=['cat','hat','pig','dog','bus','sun','bed','fox','box','cup'];
const cap=s=>s[0].toUpperCase()+s.slice(1);
const pl=w=>({fish:'fish',strawberry:'strawberries',fox:'foxes'})[w]||w+'s';
const cnt=(n,f)=>`${NUM[n]} ${n>1?pl(f):f}`;
const T={
 w:w=>cap(w)+'!',
 make:(a,m)=>CNT.includes(m)?`${cap(m)} ${pl(a)}, please!`:`Make the ${a} ${m}!`,
 is:(a,m)=>CNT.includes(m)?`Look, ${m} ${pl(a)}!`:`The ${a} is ${m}!`,
 want:(n,f)=>`I want ${cnt(n,f)}!`, and:(n,f)=>`And ${cnt(n,f)}, please!`,
 more:f=>`More ${pl(f)}, please!`, many:f=>`Too many ${pl(f)}!`, no:f=>`No ${pl(f)}, please!`,
 for:w=>`${w[0].toUpperCase()} is for ${w}.`, end:w=>`${cap(w)} ends with ${w.slice(-1).toUpperCase()}.`
};
const Z={
 make:(a,m)=>CNT.includes(m)?`要${m==='two'?'兩':'三'}隻${W[a].z}`:SIZ.includes(m)?`把${W[a].z}變${W[m].z}`:`把${W[a].z}變成${W[m].z}`,
 want:(n,f)=>`${'零一兩三四'[n]}${MW[f]||'個'}${W[f].z}`
};
const SAY={hi:"Hello! Let's play!",yum:'Yum yum! Thank you!',here:'Here you are!',hun:"I'm hungry!",again:'Listen again!',yes:'Yes!',
 g1:'Great job!',g2:'You did it!',g3:'Wow, super!',g4:'Fantastic!',stick:'A new sticker!',your:'Your turn! Say it!'};
/* 規則用中文說，只在前兩關和按燈泡時出現 */
const RULE={magic:'先選一個魔法，再點動物。',monster:'聽聽看，怪獸想吃什麼？放到盤子上，再餵給牠。',letters:'聽聽看，這個字用哪個字母開頭？點那隻怪獸。',last:'這次聽最後面，這個字用哪個字母結尾？'};
const ALL=()=>[...new Set([...Object.values(SAY),...WL.map(T.w),...MA.flatMap(a=>[...COL,...SIZ,...CNT].flatMap(m=>[...(same(a,m)?[]:[T.make(a,m)]),T.is(a,m)])),
 ...FO.flatMap(f=>[1,2,3,4].flatMap(n=>[T.want(n,f),T.and(n,f)]).concat(T.more(f),T.many(f),T.no(f))),...FIRST.map(T.for),...LAST.map(T.end),...Object.values(RULE)])];

/* ---------- 第二批：後來加的七款，語音在 voice-<代號>2.mp3 ---------- */
const AN=WL.filter(w=>W[w].g==='animals'),AC=WL.filter(w=>W[w].g==='action'),DIR=['up','right','down','left'];
const PLACE=['on bed','under bed','in box','behind box','under tree','behind tree','in house','behind house','on house'];
const TOP=['cheese','tomato','corn','mushroom','fish','egg','banana','strawberry','cookie','carrot'];
const SP3=['cat','dog','pig','fox','hat','sun','bus','bed','box','cup'],SP4=['frog','fish','duck','lion','bear','milk','cake','moon','star','tree'];
const LET=[...new Set([...SP3,...SP4].join('')+'')].sort();
const ING={jump:'jumping',spin:'spinning',sleep:'sleeping',clap:'clapping',run:'running',dance:'dancing',wave:'waving'};
const top2=t=>({cheese:'cheese',corn:'corn',tomato:'tomatoes'})[t]||pl(t);
const at=p=>p.replace(' ',' the ');
Object.assign(T,{find:a=>`Find the ${a}!`,look:p=>`Look ${at(p)}!`,top:(i,n,t)=>`${i===0?'First':i===n-1?'Last':'Then'}, ${top2(t)}!`,
 let:c=>c.toUpperCase()+'!',spell:w=>[...w.toUpperCase()].join('. ')+`. ${cap(w)}!`,simon:a=>`Simon says, ${a}!`,go:(d,n)=>n>1?`Go ${d} ${NUM[n]} times!`:`Go ${d}!`,
 ing:(a,x)=>`The ${a} is ${ING[x]}`,where:p=>`${at(p)}!`});
Object.assign(SAY,{here2:'Here I am!',not:'Not here!',yummy:'Yummy!',yucky:'Yucky!',didnt:"Oops! Simon didn't say!",treasure:'You found the treasure!',funny:'Ha ha! So funny!',mine:'Make your own story!'});
Object.assign(RULE,{hide:'聽聽看，動物躲在哪裡？點問號找找看。',pizza:'照順序放，做一個瘋狂披薩。',spell:'把字母按順序排上火車。',simon:'聽到賽門說，才可以做動作。沒說就按不要動。大家站起來一起玩！',ship:'聽指令，按箭頭開船去找寶藏。',story:'聽英文，選出一樣的故事。',mine:'換你編故事，隨便選，越好笑越好！',pa:'爸媽看題目，用英文說給小朋友聽。',ki:'小朋友看圖片，用英文說給爸媽聽。',pick:'剛剛說的是哪一個？'});
const PZ={in:'裡面',on:'上面',under:'下面',behind:'後面'},DZ={up:'上',down:'下',left:'左',right:'右'};
const zAt=p=>{const[a,b]=p.split(' ');return W[b].z+PZ[a]};
