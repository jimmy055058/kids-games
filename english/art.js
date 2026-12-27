/* 圖：動物、食物、怪獸沿用小腦袋森林，下面是英文小島新畫的 */
const INK='#2a2148',range=n=>[...Array(n).keys()];
const svg=(vb,s,x='')=>`<svg viewBox="${vb}" aria-hidden="true" ${x}>${s}</svg>`;
const star='<path d="M20 3l5 11 12 1.500-9 8 2.500 12L20 29.500 9.500 35.500 12 23.500l-9-8L15 14z" fill="#ffc845" stroke="#ffc845" stroke-width="3" stroke-linejoin="round"/>';
const eyes=(y=54,d=14)=>`<circle cx="${50-d}" cy="${y}" r="4.500" fill="${INK}"/><circle cx="${50+d}" cy="${y}" r="4.500" fill="${INK}"/><circle cx="${48.5-d}" cy="${y-1.500}" r="1.500" fill="#fff"/><circle cx="${48.5+d}" cy="${y-1.500}" r="1.500" fill="#fff"/>`;
const smile=(y=70)=>`<path d="M43 ${y}q3.500 5 7 0q3.500 5 7 0" fill="none" stroke="${INK}" stroke-width="2.500" stroke-linecap="round"/>`;
const blush='<g fill="#ff7d6e" opacity=".55"><ellipse cx="25" cy="66" rx="6" ry="4"/><ellipse cx="75" cy="66" rx="6" ry="4"/></g>';
const face=c=>`<ellipse cx="50" cy="60" rx="37" ry="32" fill="${c}"/><path d="M87 60A37 32 0 0 1 24 83.500 A44 36 0 0 0 87 60Z" fill="${INK}" opacity=".13"/>`;
const ear2=(d,c,d2,c2)=>[1,-1].map(s=>`<g transform="translate(50 0) scale(${s} 1)"><path d="${d}" fill="${c}"/><path d="${d2}" fill="${c2}"/></g>`).join('');
const roundEar=(c,c2)=>[24,76].map(x=>`<circle cx="${x}" cy="32" r="14" fill="${c}"/><circle cx="${x}" cy="33" r="7" fill="${c2}"/>`).join('');
const pt='M10 34L31 6Q38 24 36 48Z',pt2='M19 34L29 17Q32 28 31 40Z';
const nose=(y,c=INK)=>`<ellipse cx="50" cy="${y}" rx="5" ry="3.800" fill="${c}"/>`;
const A={
 fox:ear2(pt,'#f0762b',pt2,INK)+face('#f58a3c')+`<path d="M14 66Q32 58 50 72Q68 58 86 66Q80 92 50 92Q20 92 14 66Z" fill="#fff6e0"/>`+eyes(56,16)+nose(71)+smile(78),
 bear:roundEar('#9a6240','#e0ab7f')+face('#ad7048')+`<ellipse cx="50" cy="73" rx="16" ry="13" fill="#f0cda4"/>`+eyes()+nose(68)+smile(75),
 rabbit:ear2('M6 40Q4 0 16 0Q28 2 24 42Z','#f4eef6','M11 36Q10 9 16 9Q22 11 19 36Z','#ffa9a4')+face('#fffafd')+blush+eyes()+nose(66,'#ff7d6e')+smile(72),
 pig:ear2('M14 34L36 14Q42 32 34 46Z','#f78fa0','M20 34L33 22Q36 32 32 40Z','#e56d84')+face('#ffabb7')+eyes(53,17)+`<ellipse cx="50" cy="68" rx="14" ry="10" fill="#f78fa0"/><g fill="${INK}"><ellipse cx="45" cy="68" rx="2.500" ry="4"/><ellipse cx="55" cy="68" rx="2.500" ry="4"/></g><path d="M44 82q6 4 12 0" stroke="${INK}" stroke-width="2.500" fill="none" stroke-linecap="round"/>`,
 frog:[29,71].map(x=>`<circle cx="${x}" cy="33" r="16" fill="#58b947"/><circle cx="${x}" cy="32" r="10" fill="#fff"/><circle cx="${x}" cy="33" r="5.500" fill="${INK}"/>`).join('')+face('#6fcf56')+blush+`<path d="M30 66Q50 84 70 66" stroke="${INK}" stroke-width="3" fill="none" stroke-linecap="round"/>`,
 panda:roundEar(INK,'#574c86')+face('#fff')+`<ellipse cx="35" cy="56" rx="10" ry="12" fill="${INK}" transform="rotate(24 35 56)"/><ellipse cx="65" cy="56" rx="10" ry="12" fill="${INK}" transform="rotate(-24 65 56)"/><circle cx="37" cy="54" r="4" fill="#fff"/><circle cx="63" cy="54" r="4" fill="#fff"/>`+nose(70)+smile(76),
 cat:ear2(pt,'#6d7fa8',pt2,'#ffa9a4')+face('#8195c0')+`<path d="M44 29h4v13h-4zM52 29h4v13h-4z" fill="#5a6b94"/>`+eyes(56,16)+nose(66,'#ff7d6e')+smile(72)+`<path d="M8 64l16 3M8 76l16-3M92 64l-16 3M92 76l-16-3" stroke="#fff" stroke-width="2" stroke-linecap="round"/>`,
 chick:`<path d="M50 32Q38 14 46 10Q50 14 51 20Q56 8 63 14Q62 26 50 32Z" fill="#f5a623"/>`+face('#ffdc4e')+blush+eyes(56,16)+`<path d="M40 66L50 60L60 66L50 76Z" fill="#f0762b"/>`,
 penguin:face('#3b4a78')+`<path d="M50 40Q62 28 74 42Q84 62 70 80Q50 96 30 80Q16 62 26 42Q38 28 50 40Z" fill="#fff"/>`+blush+eyes(56,13)+`<path d="M40 65L50 60L60 65L50 74Z" fill="#f5a623"/><path d="M50 30Q42 16 48 12Q52 16 53 22Q58 14 62 18Q60 26 50 30Z" fill="#3b4a78"/>`,
 lion:range(12).map(i=>`<circle cx="50" cy="20" r="13" fill="${i%2?'#c9681f':'#de7f2c'}" transform="rotate(${i*30} 50 56)"/>`).join('')+`<ellipse cx="50" cy="58" rx="31" ry="29" fill="#ffc861"/>`+eyes(54,13)+`<ellipse cx="50" cy="71" rx="13" ry="10" fill="#fff0cf"/>`+nose(66)+smile(73),
 koala:[18,82].map(x=>`<circle cx="${x}" cy="40" r="18" fill="#93a0b5"/><circle cx="${x}" cy="41" r="10" fill="#ffc9cf"/>`).join('')+face('#a9b5c8')+eyes(56,18)+`<ellipse cx="50" cy="65" rx="8" ry="12" fill="${INK}"/><path d="M43 82q7 5 14 0" stroke="${INK}" stroke-width="2.500" fill="none" stroke-linecap="round"/>`,
 monkey:[13,87].map(x=>`<circle cx="${x}" cy="56" r="13" fill="#8a5636"/><circle cx="${x}" cy="56" r="7" fill="#f0cda4"/>`).join('')+face('#9a6240')+`<path d="M50 44Q62 32 74 46Q80 60 70 66Q80 86 50 88Q20 86 30 66Q20 60 26 46Q38 32 50 44Z" fill="#f0cda4"/>`+eyes(54,12)+nose(66,'#8a5636')+`<path d="M38 74Q50 84 62 74" stroke="${INK}" stroke-width="3" fill="none" stroke-linecap="round"/>`
};
const put=(s,x,y,k=1)=>`<g transform="translate(${x} ${y}) scale(${k})">${s}</g>`;
const tree='<ellipse cx="54" cy="86" rx="34" ry="8" fill="#2a2148" opacity=".18"/><path d="M44 62h13l3 24H41z" fill="#8a5636"/><circle cx="50" cy="40" r="30" fill="#2f9a56"/><circle cx="30" cy="54" r="16" fill="#2f9a56"/><circle cx="70" cy="54" r="16" fill="#238048"/><circle cx="41" cy="31" r="13" fill="#57bd6c"/>';
const house='<ellipse cx="52" cy="90" rx="40" ry="7" fill="#2a2148" opacity=".18"/><path d="M20 46h60v42H20z" fill="#fff6e0"/><path d="M60 46h20v42H60z" fill="#ecd6a8"/><path d="M8 50L50 10L92 50Z" fill="#e8432e" stroke="#e8432e" stroke-width="5" stroke-linejoin="round"/><path d="M40 88V68a11 11 0 0 1 22 0v20z" fill="#8a5636"/><circle cx="57" cy="74" r="2" fill="#ffc845"/>';
const berry='<path d="M50 84Q18 62 24 42Q34 30 50 38Q66 30 76 42Q82 62 50 84Z" fill="#e8432e"/><path d="M50 40L32 30L46 28L50 16L55 28L69 30Z" fill="#2f9a56"/><g fill="#ffe08a"><circle cx="38" cy="50" r="2.500"/><circle cx="52" cy="54" r="2.500"/><circle cx="64" cy="49" r="2.500"/><circle cx="45" cy="66" r="2.500"/><circle cx="58" cy="67" r="2.500"/></g>';
const I={
 apple:'<path d="M0-9Q-17-17-18 1Q-15 20 0 16Q15 20 18 1Q17-17 0-9Z" fill="#e8432e"/><path d="M0-8Q0-16 5-19" stroke="#8a5636" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M3-12Q8-21 16-17Q12-9 3-12Z" fill="#2f9a56"/><ellipse cx="-9" cy="-2" rx="3" ry="5" fill="#fff" opacity=".5"/>',
 banana:'<path d="M-15-13Q-15 13 14 10Q19 9 17 5Q-3 5-8-15Q-13-20-15-13Z" fill="#ffc845"/><path d="M-13-6Q-9 12 14 10Q19 9 17 5Q-4 10-13-6Z" fill="#eda52a"/><circle cx="-12" cy="-15" r="3" fill="#8a5636"/>',
 mush:'<path d="M-7 0H7L9 17H-9Z" fill="#ffe9c4"/><path d="M-19 3Q-17-17 0-17Q17-17 19 3Q0 8-19 3Z" fill="#8f5bd0"/><g fill="#fff"><circle cx="-8" cy="-5" r="3.500"/><circle cx="4" cy="-10" r="3"/><circle cx="10" cy="-2" r="3"/></g>',
 flower:range(5).map(i=>`<circle cx="0" cy="-11" r="8" fill="#ff8fb0" transform="rotate(${i*72})"/>`).join('')+'<circle r="7" fill="#ffc845"/>',
 fish:'<path d="M8 0L20-11V11Z" fill="#1c86c9"/><ellipse cx="-3" rx="16" ry="11" fill="#35a9e6"/><circle cx="-11" cy="-2" r="2.500" fill="#2a2148"/><path d="M-3-7Q3 0-3 7" stroke="#1c86c9" stroke-width="2.500" fill="none"/>',
 leaf:'<path d="M-15 15Q-20-14 16-16Q18 16-15 15Z" fill="#3fae5d"/><path d="M-17 17L8-8" stroke="#1f7a3f" stroke-width="3" stroke-linecap="round"/>'
};
const MC=[{n:'紅色',c:'#ff6a5c',d:'#d9443a',b:'M50 26C82 26 92 48 90 68C88 92 74 100 50 100C26 100 12 92 10 68C8 48 18 26 50 26Z'},
 {n:'黃色',c:'#ffcb47',d:'#e09a1e',b:'M50 24C62 24 70 46 82 74C92 96 80 100 50 100C20 100 8 96 18 74C30 46 38 24 50 24Z'},
 {n:'藍色',c:'#4cc3ea',d:'#2590bd',b:'M34 26H66Q82 26 82 42V86Q82 100 68 100H32Q18 100 18 86V42Q18 26 34 26Z'}];
const hat='<path d="M50 0L67 33Q50 40 33 33Z" fill="#fff6e0"/><path d="M42 16L59 17L63 25L38 24Z" fill="#e8432e"/><circle cx="50" cy="3" r="5" fill="#e8432e"/>';
const mEye=(x,y,r)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="#fff"/><circle cx="${x+r*.1}" cy="${y+r*.1}" r="${r*.52}" fill="${INK}"/><circle cx="${x-r*.15}" cy="${y-r*.2}" r="${r*.18}" fill="#fff"/>`;
const mEyes=(n,y=55)=>n===1?mEye(50,y,14):n===2?mEye(37,y,10)+mEye(63,y,10):mEye(32,y+2,8)+mEye(50,y-5,8)+mEye(68,y+2,8);
const mouth=t=>t?`<path d="M34 75H66Q64 92 50 92Q36 92 34 75Z" fill="${INK}"/><path d="M38 75l5 8 5-8zM52 75l5 8 5-8z" fill="#fff"/>`:`<path d="M38 77Q50 88 62 77" stroke="${INK}" stroke-width="4" fill="none" stroke-linecap="round"/>`;
let uid=0;
const monster=m=>{const c=MC[m.c],id='mc'+uid++;return`<clipPath id="${id}"><path d="${c.b}"/></clipPath><ellipse cx="50" cy="105" rx="38" ry="5" fill="#1a1433" opacity=".4"/><path d="M28 92v14M72 92v14" stroke="${c.d}" stroke-width="11" stroke-linecap="round"/><path d="${c.b}" fill="${c.c}"/><path d="M100 40V110H0V88Q74 104 100 40Z" fill="${c.d}" opacity=".6" clip-path="url(#${id})"/>${mEyes(m.e)}${mouth(m.t)}${m.h?hat:''}`};
const cookie='<circle r="20" fill="#d99a55"/><path d="M20 0A20 20 0 0 1-16 12A24 24 0 0 0 20 0Z" fill="#b87738"/><g fill="#5c3a26"><circle cx="-8" cy="-7" r="3.500"/><circle cx="6" cy="-9" r="3"/><circle cx="2" cy="4" r="3.500"/><circle cx="-9" cy="6" r="2.500"/></g>';
const carrot='<path d="M0-6Q-14-22-10-26Q-3-22 0-12Q-2-28 3-30Q8-24 3-11Q12-22 15-18Q14-8 2-5Z" fill="#3fae5d"/><path d="M-11-6Q0-12 11-6Q10 12 0 24Q-10 12-11-6Z" fill="#ff8a2b"/><path d="M-8 2h7M1 9h6" stroke="#d9641a" stroke-width="2.500" stroke-linecap="round"/>';

const e2=(x,y,d)=>`<circle cx="${x-d}" cy="${y}" r="4" fill="${INK}"/><circle cx="${x+d}" cy="${y}" r="4" fill="${INK}"/>`;
A.dog=`<path d="M22 34Q2 34 6 66Q10 82 24 74Z" fill="#8a5636"/><path d="M78 34Q98 34 94 66Q90 82 76 74Z" fill="#8a5636"/>`+face('#e0ab7f')+`<ellipse cx="50" cy="73" rx="17" ry="14" fill="#fff6e0"/>`+eyes(54,15)+nose(67)+smile(74)+'<path d="M46 80h9v7q-4.500 5-9 0z" fill="#ff7d6e"/>';
A.duck='<path d="M44 30Q38 14 50 12Q48 20 56 16Q62 22 54 30Z" fill="#fff"/>'+face('#fff')+blush+eyes(52,15)+'<path d="M28 68Q50 56 72 68Q66 84 50 84Q34 84 28 68Z" fill="#f5a623"/><path d="M32 70Q50 76 68 70" stroke="#c9681f" stroke-width="2.500" fill="none"/>';
/* 每張圖都畫在 100×100 裡 */
const sm=s=>put(s,50,50,2.1);
const PIC={...A,apple:sm(I.apple),banana:sm(I.banana),fish:sm(I.fish),mushroom:sm(I.mush),flower:sm(I.flower),leaf:sm(I.leaf),cookie:sm(cookie),carrot:put(carrot,50,50,1.45),strawberry:put(berry,-11,-10,1.22),tree,house,star:put(star,2,4,2.4),
 orange:'<circle cx="50" cy="54" r="36" fill="#ff9a2e"/><path d="M84 42A36 36 0 0 1 24 79A44 40 0 0 0 84 42Z" fill="#e07a12"/><path d="M50 20Q58 4 76 10Q72 26 50 20Z" fill="#2f9a56"/><circle cx="50" cy="21" r="4" fill="#8a5636"/><g fill="#e07a12"><circle cx="36" cy="46" r="2"/><circle cx="46" cy="62" r="2"/><circle cx="34" cy="60" r="2"/></g>',
 egg:'<path d="M50 10C70 10 84 42 84 60A34 32 0 0 1 16 60C16 42 30 10 50 10Z" fill="#ffe2b8"/><path d="M83 52A34 32 0 0 1 22 78A42 38 0 0 0 83 52Z" fill="#ecc48c"/><ellipse cx="38" cy="34" rx="7" ry="11" fill="#fff6e0" transform="rotate(20 38 34)"/>',
 milk:'<path d="M26 34L38 12H64L76 34V92H26Z" fill="#fff"/><path d="M76 34L64 12H38L50 34Z" fill="#c4e4f5"/><path d="M26 52H76V78H26Z" fill="#35a9e6"/><path d="M38 6H64V14H38Z" fill="#1c86c9"/><path d="M51 56Q62 68 51 74Q40 68 51 56Z" fill="#fff"/>',
 cake:'<ellipse cx="50" cy="86" rx="44" ry="8" fill="#c4eff0"/><path d="M14 48H86V82Q50 92 14 82Z" fill="#e8b06a"/><path d="M14 62H86V69H14Z" fill="#fff6e0"/><path d="M12 48Q12 36 50 36Q88 36 88 48V54Q82 64 76 54Q68 66 60 55Q50 68 41 55Q32 66 25 54Q17 64 12 54Z" fill="#ff8fb0"/><path d="M46 14H54V38H46Z" fill="#46b8e0"/><path d="M50 0Q58 9 50 14Q42 9 50 0Z" fill="#ffc845"/>',
 ball:'<circle cx="50" cy="50" r="40" fill="#fff"/><path d="M50 10A40 40 0 0 1 85 31Q66 34 50 50Q50 28 50 10Z" fill="#e8432e"/><path d="M85 69A40 40 0 0 1 50 90Q54 70 50 50Q70 52 85 69Z" fill="#ffc845"/><path d="M15 69A40 40 0 0 1 15 31Q36 34 50 50Q30 52 15 69Z" fill="#35a9e6"/><circle cx="50" cy="50" r="7" fill="#fff"/>',
 bus:'<rect x="6" y="20" width="88" height="58" rx="12" fill="#ffc845"/><path d="M6 58H94V66Q94 78 82 78H18Q6 78 6 66Z" fill="#e09a1e"/><g fill="#c4eff0"><rect x="14" y="28" width="19" height="20" rx="4"/><rect x="38" y="28" width="19" height="20" rx="4"/><rect x="62" y="28" width="26" height="20" rx="4"/></g><g fill="#2a2148"><circle cx="28" cy="79" r="10"/><circle cx="72" cy="79" r="10"/></g><g fill="#fff"><circle cx="28" cy="79" r="4"/><circle cx="72" cy="79" r="4"/></g>',
 box:'<path d="M12 36L50 48V92L12 78Z" fill="#c98a55"/><path d="M88 36L50 48V92L88 78Z" fill="#a9643a"/><path d="M12 36L50 24L88 36L50 48Z" fill="#7b4526"/><path d="M12 36L50 48L38 60L2 46Z" fill="#e0ab7f"/><path d="M88 36L50 48L62 60L98 46Z" fill="#c98a55"/>',
 bed:'<path d="M6 24H16V86H6ZM86 50H96V86H86Z" fill="#8a5636"/><rect x="12" y="60" width="78" height="18" rx="4" fill="#a9643a"/><rect x="14" y="46" width="74" height="20" rx="8" fill="#fff"/><rect x="18" y="36" width="26" height="18" rx="8" fill="#fff6e0"/><path d="M40 46H84Q90 46 90 54V68H40Z" fill="#8f5bd0"/><path d="M40 46H50V68H40Z" fill="#b48ae6"/>',
 cup:'<path d="M72 40H82Q94 40 94 54Q94 70 74 70" fill="none" stroke="#1c86c9" stroke-width="8"/><path d="M14 28H78V68Q78 88 58 88H34Q14 88 14 68Z" fill="#35a9e6"/><ellipse cx="46" cy="28" rx="32" ry="8" fill="#8a5636" stroke="#c4e4f5" stroke-width="4"/><path d="M36 14q5-6 0-12M52 14q5-6 0-12" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round"/>',
 hat:'<ellipse cx="50" cy="76" rx="46" ry="13" fill="#e09a1e"/><path d="M22 74Q20 24 50 22Q80 24 78 74Q50 84 22 74Z" fill="#ffc845"/><path d="M22 60Q50 72 78 60L78 74Q50 84 22 74Z" fill="#e8432e"/>',
 sun:range(10).map(i=>`<path d="M44 16L50 0L56 16Z" fill="#ffb52e" transform="rotate(${i*36} 50 50)"/>`).join('')+'<circle cx="50" cy="50" r="30" fill="#ffd95a"/>'+e2(50,46,10)+'<path d="M40 56Q50 66 60 56" stroke="#2a2148" stroke-width="3" fill="none" stroke-linecap="round"/>',
 moon:'<path d="M62 8A44 44 0 1 0 92 66A36 36 0 0 1 62 8Z" fill="#ffe08a"/><g fill="#ecc45c"><circle cx="34" cy="46" r="6"/><circle cx="46" cy="70" r="5"/><circle cx="28" cy="64" r="3.500"/></g>',
 rocket:'<path d="M38 82Q50 112 62 82Z" fill="#ffc845"/><path d="M30 56L14 86L34 80ZM70 56L86 86L66 80Z" fill="#e8432e"/><path d="M50 2Q80 30 72 70L66 84H34L28 70Q20 30 50 2Z" fill="#fff6e0"/><path d="M50 2Q64 14 71 34H29Q36 14 50 2Z" fill="#e8432e"/><circle cx="50" cy="54" r="13" fill="#4a5fa8"/><circle cx="50" cy="54" r="9" fill="#8fe3ea"/>',
 robot:'<path d="M50 16V6" stroke="#4a3b91" stroke-width="5"/><circle cx="50" cy="6" r="5" fill="#e8432e"/><rect x="22" y="14" width="56" height="42" rx="12" fill="#8f83dd"/><rect x="30" y="24" width="40" height="22" rx="8" fill="#2a2148"/><circle cx="41" cy="35" r="5" fill="#8fe3ea"/><circle cx="59" cy="35" r="5" fill="#8fe3ea"/><path d="M20 66V80M80 66V80" stroke="#4a3b91" stroke-width="9" stroke-linecap="round"/><rect x="28" y="59" width="44" height="30" rx="8" fill="#6a58bd"/><circle cx="50" cy="73" r="7" fill="#ffc845"/><path d="M38 89V97M62 89V97" stroke="#4a3b91" stroke-width="9"/>',
 train:'<rect x="6" y="44" width="50" height="32" rx="8" fill="#e8432e"/><rect x="50" y="18" width="40" height="58" rx="8" fill="#c2301f"/><rect x="58" y="28" width="24" height="20" rx="5" fill="#c4eff0"/><path d="M16 46V26H10V18H34V26H28V46Z" fill="#2a2148"/><path d="M6 62H90V68H6Z" fill="#ffc845"/><g fill="#2a2148"><circle cx="24" cy="80" r="11"/><circle cx="70" cy="80" r="11"/></g><g fill="#ffc845"><circle cx="24" cy="80" r="4"/><circle cx="70" cy="80" r="4"/></g>'
};
const HUE={red:['#ef4a3a','#c2301f'],blue:['#3f9bea','#2478c4'],green:['#5cc24e','#3a9440'],yellow:['#ffd23f','#eba81f']};
Object.entries(HUE).forEach(([k,[a,b]])=>PIC[k]=`<path d="M50 8Q88 10 90 46Q92 88 52 91Q12 92 9 54Q8 10 50 8Z" fill="${a}"/><path d="M89 40Q94 90 50 91Q26 91 15 74Q70 84 89 40Z" fill="${b}"/><ellipse cx="34" cy="30" rx="12" ry="7" fill="#fff" opacity=".55" transform="rotate(-24 34 30)"/>`);
PIC.big='<circle cx="50" cy="50" r="43" fill="#8f5bd0"/><circle cx="50" cy="50" r="17" fill="none" stroke="#fff" stroke-width="5" stroke-dasharray="7 6"/>';
PIC.small='<circle cx="50" cy="50" r="42" fill="none" stroke="#8f5bd0" stroke-width="5" stroke-dasharray="9 9"/><circle cx="50" cy="50" r="17" fill="#8f5bd0"/>';
const DOTS=[0,[[50,50]],[[34,50],[66,50]],[[50,33],[32,64],[68,64]],[[34,34],[66,34],[34,66],[66,66]]];
['one','two','three','four'].forEach((k,i)=>PIC[k]=`<rect x="8" y="8" width="84" height="84" rx="22" fill="#ff8a3c"/>${DOTS[i+1].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="12" fill="#fff"/>`).join('')}`);
const pic=(w,x='')=>svg('0 0 100 100',PIC[w],x);
/* 變色：換掉那隻動物的主要顏色 */
const SKIN={frog:['#6fcf56','#58b947'],pig:['#ffabb7','#f78fa0'],cat:['#8195c0','#6d7fa8'],rabbit:['#fffafd','#f4eef6'],bear:['#ad7048','#9a6240'],lion:['#ffc861','#de7f2c','#c9681f'],fox:['#f58a3c','#f0762b'],monkey:['#9a6240','#8a5636']};
const paint=(a,c)=>c?A[a].replaceAll(SKIN[a][0],HUE[c][0]).replaceAll(SKIN[a][1],HUE[c][1]).replaceAll(SKIN[a][2]||'#------',HUE[c][1]):A[a];

const boat='<ellipse cy="32" rx="40" ry="8" fill="#fff" opacity=".6"/><path d="M-38 8H38L26 32H-26Z" fill="#e8432e"/><path d="M-34 16H34L31 22H-31Z" fill="#fff6e0"/><path d="M-3-38H3V8H-3Z" fill="#8a5636"/><path d="M5-36Q34-20 32 2H5Z" fill="#fff"/><path d="M-5-30Q-24-16-26 2H-5Z" fill="#ffc845"/>';

/* ---------- 第二批 ---------- */
Object.assign(PIC,{
 cheese:'<path d="M8 58L70 20Q92 26 92 58Z" fill="#ffe08a"/><path d="M8 58H92V84H8Z" fill="#ffc845"/><g fill="#e09a1e"><circle cx="30" cy="72" r="7"/><circle cx="62" cy="68" r="5"/><circle cx="78" cy="77" r="4"/><ellipse cx="66" cy="42" rx="7" ry="5"/></g>',
 tomato:'<circle cx="50" cy="56" r="36" fill="#f04a38"/><path d="M85 46A36 36 0 0 1 22 78A44 40 0 0 0 85 46Z" fill="#c2301f"/><path d="M50 30L30 22L46 20L50 6L55 20L72 22Z" fill="#2f9a56"/><ellipse cx="34" cy="44" rx="6" ry="9" fill="#fff" opacity=".5"/>',
 corn:'<path d="M50 6Q74 20 70 66Q66 92 50 92Q34 92 30 66Q26 20 50 6Z" fill="#ffd23f"/><path d="M40 18V84M50 10V88M60 18V84M33 32H67M31 46H69M31 60H69M34 74H66" stroke="#e09a1e" stroke-width="2.500"/><path d="M50 96Q18 90 16 44Q40 58 50 96Q60 58 84 44Q82 90 50 96Z" fill="#3fae5d"/>',
 stop:'<path d="M32 6H68L94 32V68L68 94H32L6 68V32Z" fill="#e8432e"/><path d="M34 50V34a5 5 0 0 1 10 0V28a5 5 0 0 1 10 0v6a5 5 0 0 1 10 0V60Q64 78 49 78Q38 78 33 68L26 55q4-7 8-2z" fill="#fff"/>'
});
const arw=d=>`<circle cx="50" cy="50" r="44" fill="#1c86c9"/><path d="M50 20L78 52H60V78H40V52H22Z" fill="#fff" transform="rotate(${d*90} 50 50)"/>`;
['up','right','down','left'].forEach((k,i)=>PIC[k]=arw(i));
/* 位置圖：箱子和球 */
const BOXB='<path d="M12 36L50 24L88 36L50 48Z" fill="#7b4526"/>',BOXF='<path d="M12 36L50 48V92L12 78Z" fill="#c98a55"/><path d="M88 36L50 48V92L88 78Z" fill="#a9643a"/><path d="M12 36L50 48L40 58L4 46Z" fill="#e0ab7f"/><path d="M88 36L50 48L60 58L96 46Z" fill="#c98a55"/>';
const cube='<path d="M20 46H80V84H20Z" fill="#c98a55"/><path d="M20 46H80V56H20Z" fill="#a9643a"/>',bl=(x,y,k=.34)=>put(PIC.ball,x-50*k,y-50*k,k);
PIC.in=BOXB+bl(50,30,.44)+BOXF;PIC.on=cube+bl(50,28,.36);PIC.under='<path d="M10 34H90V46H10Z" fill="#a9643a"/><path d="M16 46H26V90H16ZM74 46H84V90H74Z" fill="#8a5636"/>'+bl(50,72,.36);PIC.behind=bl(74,38,.5)+put(cube,-8,4,1);
/* 動作：a 做 x */
const zz='<g class="en" font-weight="700" fill="#5b7bd6"><text x="76" y="26" font-size="24">z</text><text x="90" y="10" font-size="17">z</text></g>';
const FX={jump:'<path d="M20 96q10-10 20 0M60 96q10-10 20 0" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round"/>',spin:'<path d="M4 66A50 22 0 0 0 96 66" stroke="#ffc845" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M88 62L100 60L98 74Z" fill="#ffc845"/>',sleep:zz,clap:'<g fill="#ffe2b8" stroke="#2a2148" stroke-width="2.500"><ellipse cx="40" cy="92" rx="9" ry="12" transform="rotate(24 40 92)"/><ellipse cx="60" cy="92" rx="9" ry="12" transform="rotate(-24 60 92)"/></g><path d="M50 76V68M36 76L31 70M64 76L69 70" stroke="#ffc845" stroke-width="4" stroke-linecap="round"/>',run:'<path d="M-14 46H4M-22 62H0M-12 78H6" stroke="#fff" stroke-width="5" stroke-linecap="round"/><path d="M40 90L30 104M60 90L74 102" stroke="#2a2148" stroke-width="7" stroke-linecap="round"/>',dance:'<g fill="#e8432e"><ellipse cx="4" cy="34" rx="7" ry="5"/><path d="M8 34V10L20 14V20L11 17V34Z"/><ellipse cx="92" cy="26" rx="7" ry="5"/><path d="M96 26V2L108 6V12L99 9V26Z"/></g>',wave:'<g class="hand"><path d="M88 70Q108 56 104 36" stroke="#ffe2b8" stroke-width="11" fill="none" stroke-linecap="round"/><circle cx="104" cy="32" r="10" fill="#ffe2b8"/></g>'};
const shut=s=>s.replace(eyes(54,14),'').replace(/<circle cx="[\d.]+" cy="[\d.]+" r="(4\.500|1\.500|4|5\.500|10)" fill="(#2a2148|#fff)"\/>/g,'');
const act=(a,x)=>`<g class="ac-${x}">${x==='sleep'?A[a]+`<path d="M28 57q7 6 14 0M58 57q7 6 14 0" stroke="${INK}" stroke-width="3.500" fill="none" stroke-linecap="round"/>`:A[a]}</g>${FX[x]}`;
Object.keys(FX).forEach(x=>PIC[x]=put('<circle cx="50" cy="50" r="50" fill="#f7a04b"/>',0,0)+put(act('frog',x),17,17,.66));
/* 睡覺時眼睛閉起來 */
const nap=a=>shut(A[a]);
/* 九個位置：動物中心 (x,y)、大小 k；b=畫在東西後面 */
const POS={'on bed':[62,26,.62],'under bed':[52,92,.44],'in box':[50,24,.66,'in'],'behind box':[88,22,.62,'b'],'under tree':[20,86,.44],'behind tree':[84,40,.62,'b'],'in house':[51,74,.4],'behind house':[92,44,.62,'b'],'on house':[50,0,.5]};
const place=(p,s,k0)=>{const[x,y,k,m]=POS[p],o=p.split(' ')[1],c=put(s,x-50*(k0||k),y-54*(k0||k),k0||k);return o==='box'?(m==='b'?c:'')+BOXB+(m==='in'?c:'')+BOXF:m==='b'?c+PIC[o]:PIC[o]+c};
