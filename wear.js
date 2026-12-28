/* 生活小鎮買到的裝扮。森林圖鑑、動物園、注音小鎮、生活小鎮共用；只讀生活小鎮的存檔。
   帽子畫在 (0,0) 上方，HEAD 是每隻動物頭頂的位置 [x,y,大小]，沒列的用 [50,25,1]。
   手拿的固定在右邊。順序不能改，搬家密碼會用到。 */
const WEAR=(()=>{const K='#2a2148',W='#fff6e0',R='#e8432e',Y='#ffc845',B='#3f8fd6',P='#7a5bd0',G='#58b947';
const HAT={
 crown:`<path d="M-20 0L-24 -24L-11 -13L0 -30L11 -13L24 -24L20 0Z" fill="${Y}"/><path d="M-20 0L-21 -6H21L20 0Z" fill="#e0a020"/><circle cy="-10" r="4" fill="${R}"/><circle cx="-24" cy="-25" r="3" fill="${R}"/><circle cx="24" cy="-25" r="3" fill="${R}"/><circle cy="-31" r="3" fill="${R}"/>`,
 party:`<path d="M-15 0L0 -34L15 0Q0 6 -15 0Z" fill="${B}"/><path d="M-11 -9L7 -18L10 -11L-14 -2ZM-5 -23L3 -27L5 -23L-8 -16Z" fill="${Y}"/><circle cy="-34" r="6" fill="${R}"/>`,
 cap:`<path d="M-21 0Q-21 -25 0 -25T21 0Z" fill="${R}"/><path d="M-4 0Q18 -9 38 0Q36 6 21 5L-4 4Z" fill="#a92716"/><circle cy="-25" r="3" fill="#a92716"/><circle cy="-12" r="7" fill="${W}"/>`,
 bow:`<path d="M0 -8Q-10 -24 -24 -18Q-28 -8 -24 2Q-10 6 0 -8Q10 -24 24 -18Q28 -8 24 2Q10 6 0 -8Z" fill="#ff7da6"/><circle cy="-8" r="6" fill="#d9447a"/>`,
 flower:`${[0,72,144,216,288].map(a=>`<circle cy="-20" r="7.500" fill="#fff" stroke="#e3b9cb" stroke-width="1" transform="rotate(${a} 0 -10)"/>`).join('')}<circle cy="-10" r="6" fill="${Y}"/>`,
 straw:`<ellipse rx="34" ry="8" fill="#e9bd62"/><path d="M-19 -1Q-19 -25 0 -25T19 -1Q0 5 -19 -1Z" fill="#f4d58a"/><path d="M-19 -2L-18 -10Q0 -5 18 -10L19 -2Q0 4 -19 -2Z" fill="${R}"/>`,
 chef:`<path d="M-17 0V-13Q-30 -17 -24 -28Q-18 -35 -10 -31Q0 -40 10 -31Q18 -35 24 -28Q30 -17 17 -13V0Q0 5 -17 0Z" fill="#fff" stroke="#b9c5dc" stroke-width="1.500"/><path d="M-17 0V-7Q0 -2 17 -7V0Q0 5 -17 0Z" fill="#c9d3e6"/>`,
 wizard:`<path d="M-18 -2L-4 -30Q2 -38 13 -34Q6 -30 8 -24L18 -2Z" fill="${P}"/><ellipse rx="29" ry="7" fill="#5b3f9f"/><path d="M-6 -20l2 4 5 0-4 3 2 5-5-3-4 3 1-5-4-3 5 0Z" fill="${Y}"/><circle cx="8" cy="-12" r="2.500" fill="${Y}"/>`,
 santa:`<path d="M-19 -3Q-14 -30 6 -31Q24 -30 28 -10Q20 -18 15 -17L19 -3Z" fill="${R}"/><rect x="-23" y="-7" width="46" height="11" rx="5.500" fill="#fff"/><circle cx="28" cy="-8" r="6.500" fill="#fff"/>`,
 police:`<path d="M-26 -18Q0 -36 26 -18Q24 -9 18 -7H-18Q-24 -9 -26 -18Z" fill="#2f5fb0"/><path d="M-18 -8H18V-1H-18Z" fill="${K}"/><path d="M-19 -1Q0 -5 19 -1Q12 8 0 8T-19 -1Z" fill="#1c3f7d"/><path d="M0 -24L6 -21V-15Q5 -11 0 -9Q-5 -11 -6 -15V-21Z" fill="${Y}"/>`,
 sprout:`<path d="M0 2V-14" stroke="${G}" stroke-width="4" stroke-linecap="round"/><path d="M0 -13Q-4 -28 -20 -25Q-18 -10 0 -13Q4 -30 20 -27Q19 -10 0 -13Z" fill="${G}"/>`,
 star:`<path d="M0 -30L6 -17L20 -15L10 -5L12 8L0 2L-12 8L-10 -5L-20 -15L-6 -17Z" fill="${Y}" stroke="#e0a020" stroke-width="2" stroke-linejoin="round"/>`},
HAND={
 balloon:`<path d="M92 104Q86 84 90 66" stroke="#fff" stroke-width="2" fill="none"/><path d="M90 30C102 30 106 42 102 51Q98 61 90 66Q82 61 78 51C74 42 78 30 90 30Z" fill="${R}"/><path d="M90 65L94 71H86Z" fill="#a92716"/><ellipse cx="84" cy="42" rx="3" ry="5" fill="#fff" opacity=".7"/>`,
 candy:`<path d="M90 104V72" stroke="#fff" stroke-width="4" stroke-linecap="round"/><circle cx="90" cy="60" r="14" fill="#ff7da6"/><path d="M90 60Q96 54 98 62Q96 72 86 70Q78 64 82 55Q90 47 99 52" stroke="#fff" stroke-width="3.500" fill="none" stroke-linecap="round"/>`,
 flag:`<path d="M80 104V56" stroke="#8a5636" stroke-width="4" stroke-linecap="round"/><path d="M80 57Q90 51 104 58L98 67L104 76Q90 70 80 76Z" fill="${B}"/>`,
 wand:`<path d="M80 104L92 74" stroke="${P}" stroke-width="5" stroke-linecap="round"/><path d="M95 48L99 59L110 61L102 69L103 80L94 75L84 79L86 68L79 60L90 59Z" fill="${Y}"/>`,
 ice:`<path d="M80 74H102L91 104Z" fill="#d99a55"/><circle cx="85" cy="70" r="9" fill="#ff9fc0"/><circle cx="98" cy="70" r="9" fill="${W}"/><circle cx="91" cy="58" r="9" fill="#9be0c4"/>`,
 kite:`<path d="M84 104Q100 92 90 78" stroke="#fff" stroke-width="2" fill="none"/><path d="M92 38L106 58L92 80L78 58Z" fill="#46d3d6"/><path d="M92 38L106 58H92ZM92 80L78 58H92Z" fill="${Y}"/><path d="M86 88l-5 -4v8zM88 88l5 -4v8z" fill="${R}"/>`,
 umbrella:`<path d="M90 58V98Q90 104 84 102" stroke="#8a5636" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M70 64Q72 42 90 42T110 64Q105 58 100 64Q95 58 90 64Q85 58 80 64Q75 58 70 64Z" fill="${P}"/>`,
 lantern:`<path d="M80 102L92 58" stroke="#8a5636" stroke-width="4" stroke-linecap="round"/><path d="M92 58V68" stroke="${K}" stroke-width="2"/><ellipse cx="92" cy="80" rx="14" ry="12" fill="${R}"/><path d="M92 68V92M85 70Q80 80 85 90M99 70Q104 80 99 90" stroke="${Y}" stroke-width="2" fill="none"/><path d="M86 67H98V70H86ZM86 90H98V93H86ZM92 93V102" fill="${Y}" stroke="${Y}"/>`};
const HEAD={rabbit:[50,33],squirrel:[42,24],hedgehog:[50,26],owl:[50,20],chick:[50,24],duck:[50,24],sheep:[50,18],rooster:[50,24],turkey:[50,30,.8],lion:[50,18],elephant:[50,24],giraffe:[50,24],horse:[50,20],ostrich:[50,20,.9],meerkat:[50,24],gazelle:[50,27],parrot:[50,24],toucan:[50,20],sloth:[50,22],gorilla:[50,18],orangutan:[50,16],chameleon:[78,30,.7],lemur:[50,26],anteater:[72,34,.7],tapir:[50,26],penguin:[50,22],seal:[50,24],walrus:[50,24],narwhal:[66,38,.7],beluga:[70,30,.7],muskox:[50,18],snowyowl:[50,20],
 dolphin:[62,30,.7],octopus:[50,13],seaturtle:[50,10,.6],bluewhale:[60,30,.8],clownfish:[62,28,.8],crab:[50,42,.8],shark:[72,28,.7],jellyfish:[50,16],seahorse:[48,18,.7],starfish:[50,20,.8],orca:[70,28,.7],puffer:[50,24],frog:[50,22],crocodile:[50,28],capybara:[50,26],flamingo:[36,14,.65],otter:[50,26],axolotl:[50,26],beaver:[50,26],swan:[28,14,.65],tortoise:[88,38,.55],platypus:[50,28],dragonfly:[50,18,.7],pelican:[50,14,.8],hamster:[50,26],camel:[50,16],alpaca:[50,20],fennec:[50,34],chinchilla:[50,28],
 snake:[50,14,.75],armadillo:[24,50,.6],lizard:[34,34,.7],scorpion:[50,50,.7],butterfly:[50,18,.55],ladybug:[50,16,.75],bee:[50,24],caterpillar:[26,24,.7],snail:[18,40,.6],beetle:[50,28,.7],firefly:[50,14,.7],ant:[24,20,.6],spider:[50,28,.8],grasshopper:[24,34,.7],mantis:[40,14,.7],worm:[30,16,.65],magpie:[30,16,.7],pangolin:[24,50,.6],flyingsquirrel:[50,16,.8],bat:[50,24,.8],peacock:[50,34,.55],hummingbird:[58,28,.6],spoonbill:[36,14,.65],woodpecker:[30,14,.7],eagle:[50,14],donkey:[50,26],kangaroo:[50,32],zebra:[50,24],reindeer:[50,27],deer:[50,24],sikadeer:[50,27],hippo:[50,24]};
const HK=Object.keys(HAT),DK=Object.keys(HAND);
let L={};try{L=JSON.parse(localStorage.getItem('life-town')||'{}').wear||{}}catch(e){}
const hat=(id,k)=>{const[x,y,s=1]=HEAD[id]||[50,25];return HAT[k]?`<g transform="translate(${x} ${y+3}) scale(${s})">${HAT[k]}</g>`:''};
const dress=(id,w=L[id])=>w?'<g class="wn">'+hat(id,HK[w[0]-1])+(HAND[DK[w[1]-1]]||'')+'</g>':'';
try{const s=document.createElement('style');s.textContent='svg:has(>.wn){overflow:visible}';document.head.append(s)}catch(e){}
return{HAT,HAND,HK,DK,hat,dress}})();
