/* ══════════════════════════════════════════════════════════════
   小小配音員：原創卡通插圖（全部用程式畫的 SVG，沒有版權問題）
   ══════════════════════════════════════════════════════════════ */
const INK = '#3b2f2a';

/* 表情：eyes + mouth，以臉的中心 (0,0) 為準，r = 臉的半徑 */
function face(r, mood) {
  const ex = r * .36, ey = -r * .08, er = r * .12;
  let eyes = '', brows = '', mouth = '', extra = '';
  const eye = (x) => {
    if (mood === 'sleepy') return `<path d="M${x - er * 1.2} ${ey} q${er * 1.2} ${er} ${er * 2.4} 0" stroke="${INK}" stroke-width="${r * .06}" fill="none" stroke-linecap="round"/>`;
    if (mood === 'happy') return `<path d="M${x - er * 1.2} ${ey + er * .4} q${er * 1.2} ${-er * 1.6} ${er * 2.4} 0" stroke="${INK}" stroke-width="${r * .07}" fill="none" stroke-linecap="round"/>`;
    const big = mood === 'scared' || mood === 'wow' ? 1.45 : 1;
    return `<circle cx="${x}" cy="${ey}" r="${er * big}" fill="#fff" stroke="${INK}" stroke-width="${r * .04}"/><circle cx="${x + er * .15}" cy="${ey + er * .1}" r="${er * .55 * big}" fill="${INK}"/><circle cx="${x + er * .35}" cy="${ey - er * .2}" r="${er * .2 * big}" fill="#fff"/>`;
  };
  eyes = eye(-ex) + eye(ex);
  if (mood === 'angry') brows = `<path d="M${-ex - er * 1.6} ${ey - er * 2.2} L${-ex + er * 1.2} ${ey - er * 1.2} M${ex + er * 1.6} ${ey - er * 2.2} L${ex - er * 1.2} ${ey - er * 1.2}" stroke="${INK}" stroke-width="${r * .08}" stroke-linecap="round"/>`;
  if (mood === 'sad' || mood === 'scared') brows = `<path d="M${-ex - er * 1.4} ${ey - er * 1.4} L${-ex + er * 1.2} ${ey - er * 2.2} M${ex + er * 1.4} ${ey - er * 1.4} L${ex - er * 1.2} ${ey - er * 2.2}" stroke="${INK}" stroke-width="${r * .07}" stroke-linecap="round"/>`;
  const my = r * .38;
  if (mood === 'happy') mouth = `<path d="M${-r * .25} ${my - r * .05} q${r * .25} ${r * .3} ${r * .5} 0" fill="#ff7a8a" stroke="${INK}" stroke-width="${r * .05}"/>`;
  else if (mood === 'angry') mouth = `<path d="M${-r * .22} ${my + r * .08} q${r * .22} ${-r * .2} ${r * .44} 0" fill="none" stroke="${INK}" stroke-width="${r * .07}" stroke-linecap="round"/>`;
  else if (mood === 'sad') mouth = `<path d="M${-r * .18} ${my + r * .06} q${r * .18} ${-r * .14} ${r * .36} 0" fill="none" stroke="${INK}" stroke-width="${r * .06}" stroke-linecap="round"/>`;
  else if (mood === 'scared') mouth = `<ellipse cx="0" cy="${my}" rx="${r * .1}" ry="${r * .13}" fill="${INK}"/>`;
  else if (mood === 'wow') mouth = `<ellipse cx="0" cy="${my}" rx="${r * .18}" ry="${r * .22}" fill="#7a2a2a" stroke="${INK}" stroke-width="${r * .04}"/>`;
  else if (mood === 'sleepy') mouth = `<ellipse cx="0" cy="${my}" rx="${r * .08}" ry="${r * .06}" fill="${INK}"/>`;
  else mouth = `<path d="M${-r * .15} ${my} q${r * .15} ${r * .12} ${r * .3} 0" fill="none" stroke="${INK}" stroke-width="${r * .06}" stroke-linecap="round"/>`;
  if (mood === 'sad') extra = `<path d="M${ex} ${ey + er * 1.3} q${-er * .8} ${er * 2} 0 ${er * 2.6} q${er * .8} ${-er * .6} 0 ${-er * 2.6}" fill="#7fc8ff"/>`;
  const blush = `<ellipse cx="${-ex * 1.35}" cy="${my - r * .08}" rx="${r * .12}" ry="${r * .07}" fill="#ff9aa8" opacity=".7"/><ellipse cx="${ex * 1.35}" cy="${my - r * .08}" rx="${r * .12}" ry="${r * .07}" fill="#ff9aa8" opacity=".7"/>`;
  return blush + brows + eyes + mouth + extra;
}
const stroke = `stroke="${INK}" stroke-width="5" stroke-linejoin="round"`;

export function dog(x, y, s = 1, mood = 'neutral', flip = false) {
  return `<g transform="translate(${x} ${y}) scale(${flip ? -s : s} ${s})">
    <ellipse cx="0" cy="62" rx="58" ry="40" fill="#d9a066" ${stroke}/>
    <path d="M38 40 q30 -20 34 6" fill="none" ${stroke} stroke-linecap="round"/>
    <ellipse cx="-34" cy="96" rx="14" ry="9" fill="#d9a066" ${stroke}/><ellipse cx="24" cy="98" rx="14" ry="9" fill="#d9a066" ${stroke}/>
    <circle cx="-10" cy="0" r="52" fill="#e8b57c" ${stroke}/>
    <path d="M-58 -20 q-18 30 -2 56 q14 -4 16 -40 z" fill="#8a5a33" ${stroke}/><path d="M38 -20 q18 30 2 56 q-14 -4 -16 -40 z" fill="#8a5a33" ${stroke}/>
    <ellipse cx="-10" cy="22" rx="24" ry="17" fill="#fff4e4" ${stroke}/><ellipse cx="-10" cy="12" rx="9" ry="6" fill="${INK}"/>
    <g transform="translate(-10 0) scale(${flip ? -1 : 1} 1)">${face(52, mood).replace(/cy="(-?[\d.]+)"/g, (m, v) => m)}</g>
  </g>`;
}
export function cat(x, y, s = 1, mood = 'neutral', color = '#f2a65a') {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <ellipse cx="0" cy="66" rx="46" ry="38" fill="${color}" ${stroke}/>
    <path d="M40 80 q46 -10 34 -50" fill="none" stroke="${INK}" stroke-width="14" stroke-linecap="round"/><path d="M40 80 q46 -10 34 -50" fill="none" stroke="${color}" stroke-width="6" stroke-linecap="round"/>
    <path d="M-44 -26 L-40 -78 L-8 -44 Z M44 -26 L40 -78 L8 -44 Z" fill="${color}" ${stroke}/>
    <path d="M-38 -36 L-37 -62 L-20 -45 Z M38 -36 L37 -62 L20 -45 Z" fill="#ffb3c1"/>
    <circle cx="0" cy="0" r="50" fill="${color}" ${stroke}/>
    <path d="M-12 -46 l4 14 M0 -50 l0 16 M12 -46 l-4 14" stroke="#c97a30" stroke-width="5" stroke-linecap="round"/>
    ${face(50, mood)}
    <path d="M-30 14 l-26 -4 M-30 22 l-26 4 M30 14 l26 -4 M30 22 l26 4" stroke="${INK}" stroke-width="3" stroke-linecap="round"/>
    <path d="M-5 8 l5 5 l5 -5 z" fill="#ff7a8a" stroke="${INK}" stroke-width="2"/>
  </g>`;
}
export function robot(x, y, s = 1, mood = 'neutral', battery = 1) {
  const bc = battery < .3 ? '#ff4d4d' : '#4cd964';
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <rect x="-46" y="48" width="92" height="74" rx="14" fill="#b7c7d6" ${stroke}/>
    <rect x="-22" y="64" width="44" height="26" rx="5" fill="#fff" ${stroke}/>
    <rect x="-18" y="68" width="${36 * battery}" height="18" fill="${bc}"/><rect x="22" y="72" width="6" height="10" fill="${INK}"/>
    <rect x="-68" y="56" width="18" height="50" rx="9" fill="#9fb2c4" ${stroke}/><rect x="50" y="56" width="18" height="50" rx="9" fill="#9fb2c4" ${stroke}/>
    <line x1="0" y1="-60" x2="0" y2="-84" stroke="${INK}" stroke-width="5"/><circle cx="0" cy="-88" r="9" fill="${bc}" ${stroke}/>
    <rect x="-56" y="-62" width="112" height="104" rx="22" fill="#d6e2ec" ${stroke}/>
    <rect x="-44" y="-48" width="88" height="76" rx="14" fill="#2c3e50"/>
    <g transform="translate(0 -12)" style="filter:none">${face(44, mood).replace(new RegExp(INK, 'g'), '#7ff0ff').replace(/#fff"/g, '#2c3e50"').replace(/#ff9aa8/g, '#2c3e50')}</g>
  </g>`;
}
export function chick(x, y, s = 1, mood = 'neutral') {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M-20 70 l-6 22 M-26 92 l-10 4 M-26 92 l4 8 M20 70 l6 22 M26 92 l10 4 M26 92 l-4 8" stroke="#f08a24" stroke-width="5" stroke-linecap="round"/>
    <ellipse cx="0" cy="10" rx="62" ry="66" fill="#ffd93b" ${stroke}/>
    <path d="M-58 20 q-26 6 -18 -22" fill="#ffd93b" ${stroke}/><path d="M58 20 q26 6 18 -22" fill="#ffd93b" ${stroke}/>
    <path d="M-6 -56 q4 -22 14 -12 q2 -16 12 -6" fill="none" ${stroke} stroke-linecap="round"/>
    <g transform="translate(0 -6)">${face(54, mood)}</g>
    <path d="M-12 4 l12 14 l12 -14 z" fill="#f08a24" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>
  </g>`;
}
export function monster(x, y, s = 1, mood = 'neutral') {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M-40 -60 l-14 -34 l30 18 z M40 -60 l14 -34 l-30 18 z" fill="#fff2c4" ${stroke}/>
    <path d="M-76 70 q-8 -150 76 -150 q84 0 76 150 q-20 -16 -38 0 q-18 -16 -38 0 q-20 -16 -38 0 q-18 -16 -38 0 z" fill="#9b7be6" ${stroke}/>
    <circle cx="-40" cy="30" r="8" fill="#b9a0f2"/><circle cx="46" cy="10" r="11" fill="#b9a0f2"/><circle cx="30" cy="48" r="6" fill="#b9a0f2"/>
    <g transform="translate(0 -26)">${face(64, mood)}</g>
  </g>`;
}
export function dino(x, y, s = 1, mood = 'neutral') {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M40 60 q70 10 90 -30 q-20 50 -80 60 z" fill="#6cc46a" ${stroke}/>
    <path d="M-10 -40 l12 -22 l10 20 l12 -22 l10 22 l12 -20 l8 24" fill="#ffb347" ${stroke}/>
    <ellipse cx="10" cy="50" rx="62" ry="52" fill="#6cc46a" ${stroke}/>
    <ellipse cx="10" cy="66" rx="36" ry="30" fill="#c8f0a8"/>
    <rect x="-34" y="88" width="24" height="26" rx="10" fill="#6cc46a" ${stroke}/><rect x="28" y="88" width="24" height="26" rx="10" fill="#6cc46a" ${stroke}/>
    <ellipse cx="-20" cy="-14" rx="62" ry="48" fill="#6cc46a" ${stroke}/>
    <circle cx="-58" cy="-8" r="3" fill="${INK}"/><circle cx="-48" cy="-6" r="3" fill="${INK}"/>
    <g transform="translate(-10 -18)">${face(46, mood)}</g>
  </g>`;
}
export const bubble = (x, y, w, h, tx, ty) => `<path d="M${x + 20} ${y} h${w - 40} q20 0 20 20 v${h - 40} q0 20 -20 20 h${-(w - 40) / 2 + 30} L${tx} ${ty} L${x + w / 2 - 10} ${y + h} h${-(w / 2 - 30)} q-20 0 -20 -20 v${-(h - 40)} q0 -20 20 -20 z" fill="#fff" ${stroke}/>`;
const bone = (x, y, r = 0) => `<g transform="translate(${x} ${y}) rotate(${r})"><path d="M-30 -6 h60 a10 10 0 1 1 6 -12 a10 10 0 1 1 6 18 a10 10 0 1 1 -6 18 a10 10 0 1 1 -6 -12 h-60 a10 10 0 1 1 -6 12 a10 10 0 1 1 -6 -18 a10 10 0 1 1 6 -18 a10 10 0 1 1 6 12 z" fill="#fffaf0" ${stroke}/></g>`;
const ground = (c1, c2) => `<rect width="400" height="300" fill="${c1}"/><rect y="226" width="400" height="74" fill="${c2}"/>`;

/* ---------- 第 1 節：看圖配配看 ---------- */
export const SCENES = [
  { key: 'bone', title: '小狗的骨頭不見了！', who: '🐶 小狗', line: '那是我的骨頭！', fx: '咚咚咚（跑過去）', hint: ['大聲', '生氣'],
    svg: `<svg viewBox="0 0 400 300">${ground('#cfeefc', '#9fd67a')}<circle cx="340" cy="50" r="26" fill="#ffe066"/>${dog(110, 140, .95, 'angry')}${cat(300, 150, .9, 'happy')}${bone(300, 230, -10)}</svg>` },
  { key: 'robot', title: '機器人快沒電了…', who: '🤖 機器人', line: '我……沒……電……了……', fx: '嗶——嗶——（警告聲）', hint: ['慢慢說', '低低的'],
    svg: `<svg viewBox="0 0 400 300">${ground('#e6e0f8', '#b9aee0')}${robot(200, 150, 1, 'sleepy', .15)}<text x="300" y="80" font-size="40">⚡</text></svg>` },
  { key: 'snow', title: '小雞第一次看到雪', who: '🐤 小雞', line: '哇！好冷喔！', fx: '呼呼呼（風）', hint: ['開心', '高高的'],
    svg: `<svg viewBox="0 0 400 300">${ground('#bfe2ff', '#ffffff')}${[[40, 40], [90, 120], [330, 60], [360, 160], [150, 30], [250, 110], [60, 200], [300, 20]].map(([a, b]) => `<text x="${a}" y="${b}" font-size="26" fill="#fff">❄</text>`).join('')}${chick(200, 150, 1, 'wow')}<path d="M146 178 q54 24 108 0" stroke="#e05555" stroke-width="16" fill="none" stroke-linecap="round"/><path d="M218 190 l6 36 l18 -4 l-6 -34 z" fill="#e05555" stroke="#3b2f2a" stroke-width="3" stroke-linejoin="round"/></svg>` },
  { key: 'monster', title: '大怪獸也會怕打雷', who: '👾 大怪獸', line: '我好怕打雷喔……', fx: '轟隆隆（打雷）', hint: ['小聲', '害怕'],
    svg: `<svg viewBox="0 0 400 300"><rect width="400" height="300" fill="#2d2a4a"/><rect x="270" y="30" width="100" height="90" fill="#4a4a7a" stroke="#fff" stroke-width="5"/><path d="M325 40 l-16 34 h14 l-12 36 l28 -44 h-14 l12 -26 z" fill="#ffe066"/>${monster(160, 175, .9, 'scared')}<path d="M20 230 q140 -40 290 0 v70 h-290 z" fill="#ffb3c1" ${stroke}/><path d="M60 250 h220 M90 270 h170" stroke="#ff8fa3" stroke-width="6"/></svg>` },
  { key: 'dino', title: '恐龍要打噴嚏了！', who: '🦖 恐龍', line: '哈……哈……哈啾！', fx: '碰！（花瓣飛走）', hint: ['越來越大聲', '最後很大聲'],
    svg: `<svg viewBox="0 0 400 300">${ground('#fff1c9', '#c7e89a')}${dino(170, 140, 1, 'wow')}<text x="40" y="80" font-size="34">🌼</text><text x="70" y="50" font-size="22">🌸</text><text x="30" y="130" font-size="24">🌸</text><path d="M100 120 l-30 -10 M100 135 l-34 4 M104 150 l-26 16" stroke="${INK}" stroke-width="4" stroke-linecap="round"/></svg>` },
];

/* ---------- 第 1 節：四格漫畫找聲音洞 ---------- */
const clock = (x, y, ring) => `<g transform="translate(${x} ${y})"><circle r="34" fill="#ff6b6b" ${stroke}/><circle r="25" fill="#fff" stroke="${INK}" stroke-width="3"/><path d="M0 0 v-16 M0 0 h11" stroke="${INK}" stroke-width="4" stroke-linecap="round"/><circle cx="-24" cy="-30" r="10" fill="#ffd93b" ${stroke}/><circle cx="24" cy="-30" r="10" fill="#ffd93b" ${stroke}/>${ring ? '<path d="M-50 -20 l-14 -8 M-52 0 h-16 M-50 20 l-14 8 M50 -20 l14 -8 M52 0 h16 M50 20 l14 8" stroke="#3b2f2a" stroke-width="5" stroke-linecap="round"/>' : ''}</g>`;
const bed = `<rect x="20" y="190" width="360" height="40" rx="10" fill="#8ec5ff" ${stroke}/><rect x="20" y="230" width="20" height="40" fill="#a0764a" ${stroke}/><rect x="360" y="230" width="20" height="40" fill="#a0764a" ${stroke}/>`;
export const COMIC = [
  { svg: `<svg viewBox="0 0 400 300"><rect width="400" height="300" fill="#dfe8ff"/>${bed}${cat(170, 140, .8, 'sleepy')}<text x="250" y="80" font-size="40" fill="#5a6aa0">Z z z</text></svg>`, say: '呼嚕～呼嚕～', fx: '' },
  { svg: `<svg viewBox="0 0 400 300"><rect width="400" height="300" fill="#fff3c4"/>${bed}${cat(120, 140, .8, 'sleepy')}${clock(290, 110, true)}</svg>`, say: '', fx: '鈴鈴鈴鈴！（鬧鐘）' },
  { svg: `<svg viewBox="0 0 400 300"><rect width="400" height="300" fill="#ffe0e0"/>${bed}${cat(170, 110, .8, 'scared')}<text x="140" y="30" font-size="40">💥</text><text x="230" y="40" font-size="30">⭐</text></svg>`, say: '哇啊！', fx: '咚！（撞到頭）' },
  { svg: `<svg viewBox="0 0 400 300"><rect width="400" height="300" fill="#e8f7e0"/>${bed}${cat(130, 140, .8, 'angry')}${clock(300, 160, false)}<text x="210" y="70" font-size="40">💢</text></svg>`, say: '討厭的鬧鐘！', fx: '啪！（按掉鬧鐘）' },
];

/* ---------- 第 2 節：音效任務卡 ---------- */
export const FX_TASKS = [
  { e: '🌧️', t: '下雨了', tip: '手指輕輕敲桌子、搖一搖裝米的瓶子' },
  { e: '🐴', t: '馬在跑', tip: '兩個紙杯輪流拍桌子：噠噠、噠噠' },
  { e: '🚪', t: '開門「嘎吱——」', tip: '慢慢拉椅子、慢慢打開鉛筆盒' },
  { e: '👣', t: '走在沙灘上', tip: '捏一捏、揉一揉塑膠袋或紙' },
  { e: '🍪', t: '吃餅乾', tip: '折一折乾麵條、捏餅乾的包裝袋' },
  { e: '🌬️', t: '大風吹', tip: '對著手心吹氣、甩一甩資料夾' },
];
