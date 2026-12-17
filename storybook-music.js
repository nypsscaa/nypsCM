/* ══════════════════════════════════════════════════════════════
   小書劇場背景音樂 —— 全部是程式即時合成的原創曲子（沒有版權問題）
   每首是一段可以無縫循環的旋律，在瀏覽器裡算出來，不用下載音檔
   ══════════════════════════════════════════════════════════════ */

export const TRACKS = [
  { id: 'none',     name: '不要音樂',   icon: '🔇', desc: '只聽配音' },
  { id: 'musicbox', name: '音樂盒',     icon: '🎵', desc: '叮叮咚咚，溫柔' },
  { id: 'island',   name: '鳥嶼海邊',   icon: '🌊', desc: '烏克麗麗，輕鬆' },
  { id: 'play',     name: '快樂遊戲',   icon: '🎈', desc: '木琴，蹦蹦跳跳' },
  { id: 'night',    name: '晚安星星',   icon: '🌙', desc: '鋼琴，慢慢的' },
  { id: 'adventure',name: '小小冒險',   icon: '🚀', desc: '進行曲，勇敢' },
];

/* ---------- 樂理小工具 ---------- */
const PC = { C:0, D:2, E:4, F:5, G:7, A:9, B:11 };
function midi(n) {                       // 'C5' 'F#4' 'Bb3'
  const m = /^([A-G])([#b]?)(-?\d)$/.exec(n);
  return 12 * (+m[3] + 1) + PC[m[1]] + (m[2] === '#' ? 1 : m[2] === 'b' ? -1 : 0);
}
const hz = m => 440 * Math.pow(2, (m - 69) / 12);
function chord(name, oct = 3) {          // 'C' 'Am' 'Bb' 'F#m' → [root, third, fifth]
  const m = /^([A-G][#b]?)(m?)$/.exec(name);
  const r = midi(m[1] + oct);
  return [r, r + (m[2] ? 3 : 4), r + 7];
}
/* 'E5:1 G5:.5 r:1' → [[beat, dur, midi]] */
function mel(str, start = 0) {
  const out = []; let b = start;
  for (const tok of str.trim().split(/\s+/)) {
    const [n, d] = tok.split(':'); const dur = +d;
    if (n !== 'r') out.push([b, dur, midi(n)]);
    b += dur;
  }
  return out;
}

/* ---------- 樂器（回傳樣本函式） ---------- */
const TAU = Math.PI * 2;
let seed = 1;
const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647 * 2 - 1;

const INST = {
  bell: { rel: 1.6, f(t, f) { const e = Math.exp(-t * 3.2); return e * Math.sin(TAU * f * t + 1.2 * Math.exp(-t * 8) * Math.sin(TAU * f * 3.5 * t)) + .25 * Math.exp(-t * 6) * Math.sin(TAU * f * 2 * t); } },
  marimba: { rel: .7, f(t, f) { return Math.exp(-t * 6) * Math.sin(TAU * f * t) + .3 * Math.exp(-t * 25) * Math.sin(TAU * f * 3.9 * t); } },
  piano: { rel: 2.2, f(t, f) {
    const a = Math.min(1, t / .004);
    return a * (Math.exp(-t * 1.6) * Math.sin(TAU * f * t) + .45 * Math.exp(-t * 2.6) * Math.sin(TAU * 2 * f * t)
      + .18 * Math.exp(-t * 4) * Math.sin(TAU * 3 * f * t) + .08 * Math.exp(-t * 6) * Math.sin(TAU * 4 * f * t)); } },
  flute: { rel: .25, sustain: true, f(t, f, dur) {
    const a = Math.min(1, t / .06), r = t > dur ? Math.max(0, 1 - (t - dur) / .25) : 1;
    const v = 1 + .004 * Math.sin(TAU * 5 * t) * Math.min(1, t / .3);
    return a * r * (Math.sin(TAU * f * v * t) + .12 * Math.sin(TAU * 2 * f * v * t)); } },
  pad: { rel: 1.2, sustain: true, f(t, f, dur) {
    const a = Math.min(1, t / .9), r = t > dur ? Math.max(0, 1 - (t - dur) / 1.2) : 1;
    let s = 0; for (let k = 1; k <= 5; k++) s += (Math.sin(TAU * f * k * t) + Math.sin(TAU * f * 1.004 * k * t)) / (k * k);
    return a * r * s * .5; } },
  bass: { rel: .35, sustain: true, f(t, f, dur) {
    const a = Math.min(1, t / .01), r = t > dur ? Math.max(0, 1 - (t - dur) / .35) : 1;
    return a * r * Math.exp(-t * 1.5) * (Math.sin(TAU * f * t) + .25 * Math.sin(TAU * 2 * f * t)); } },
  brass: { rel: .15, sustain: true, f(t, f, dur) {
    const a = Math.min(1, t / .04), r = t > dur ? Math.max(0, 1 - (t - dur) / .15) : 1;
    const br = .5 + .5 * Math.min(1, t / .12);
    let s = 0; for (let k = 1; k <= 6; k++) s += Math.sin(TAU * f * k * t) * Math.pow(br, k - 1) / k;
    return a * r * s * .6; } },
};

/* Karplus-Strong 撥弦（烏克麗麗、撥奏） */
function pluck(buf, sr, L, at, f, vel, pan, decay = .996, len = 1.2) {
  const N = Math.max(2, Math.round(sr / f)); const line = new Float32Array(N);
  for (let i = 0; i < N; i++) line[i] = rnd() * .5 + (i ? line[i - 1] * .5 : 0);  // 帶點低通的雜訊
  const n = Math.floor(len * sr); let idx = 0;
  const gl = vel * Math.cos((pan + 1) * Math.PI / 4), gr = vel * Math.sin((pan + 1) * Math.PI / 4);
  for (let i = 0; i < n; i++) {
    const j = (idx + 1) % N, v = line[idx];
    line[idx] = (v + line[j]) * .5 * decay; idx = j;
    const fade = i > n - 400 ? (n - i) / 400 : 1;
    const p = (at + i) % L;
    buf[0][p] += v * gl * fade; buf[1][p] += v * gr * fade;
  }
}

function addNote(buf, sr, L, inst, at, dur, f, vel, pan) {
  const I = INST[inst], len = (I.sustain ? dur : 0) + I.rel + (I.sustain ? 0 : dur * .3);
  const n = Math.floor(len * sr);
  const gl = vel * Math.cos((pan + 1) * Math.PI / 4), gr = vel * Math.sin((pan + 1) * Math.PI / 4);
  for (let i = 0; i < n; i++) {
    const t = i / sr; let v = I.f(t, f, dur);
    if (i > n - 300) v *= (n - i) / 300;
    const p = (at + i) % L;
    buf[0][p] += v * gl; buf[1][p] += v * gr;
  }
}

function drum(buf, sr, L, at, type, vel) {
  const n = Math.floor((type === 'kick' ? .35 : type === 'shaker' ? .06 : type === 'hat' ? .04 : .18) * sr);
  let lp = 0, prev = 0;
  for (let i = 0; i < n; i++) {
    const t = i / sr; let v;
    if (type === 'kick') v = Math.sin(TAU * (50 * t + 60 * (1 - Math.exp(-t * 30)) / 30)) * Math.exp(-t * 9);
    else if (type === 'snare') { const w = rnd(); v = (w * .7 * Math.exp(-t * 22) + .5 * Math.sin(TAU * 190 * t) * Math.exp(-t * 30)); }
    else if (type === 'clap') { const w = rnd(); const env = Math.exp(-((t % .011) * 200)) * (t < .033 ? 1 : 0) + Math.exp(-(t - .033) * 25) * (t >= .033 ? 1 : 0); v = w * env * .8; }
    else { const w = rnd(); const hp = w - prev; prev = w; v = hp * Math.exp(-t * (type === 'hat' ? 90 : 60)) * .5; }
    const p = (at + i) % L;
    buf[0][p] += v * vel; buf[1][p] += v * vel;
  }
}

/* ---------- 曲子 ---------- */
function song(id) {
  const S = { notes: [], plucks: [], drums: [] };
  const N = (inst, list, vel, pan = 0, oct = 0) => list.forEach(([b, d, m]) => S.notes.push([inst, b, d, m + oct, vel, pan]));
  switch (id) {
    case 'musicbox': {                         // 3/4 拍，C 大調搖籃曲
      S.bpm = 92; S.beats = 24;
      N('bell', mel('E5:1 G5:1 C6:1 B5:2 G5:1 A5:1 C6:1 E6:1 D6:2 B5:1 A5:1 G5:1 F5:1 E5:1 G5:1 C6:1 D6:1 B5:1 G5:1 C6:3'), .32, .15);
      'C G Am Em F C G C'.split(' ').forEach((c, i) => {
        const [r, t3, f5] = chord(c, 4);
        [[0, r], [1, f5], [2, t3 + 12]].forEach(([b, m]) => S.notes.push(['bell', i * 3 + b, 1, m, .14, -.3]));
        S.notes.push(['pad', i * 3, 3, r - 12, .05, 0]);
      });
      break;
    }
    case 'island': {                           // 烏克麗麗 + 口哨
      S.bpm = 100; S.beats = 32;
      N('flute', mel('A4:1.5 C5:.5 F5:1 E5:1 D5:2 A4:2 Bb4:1 D5:1 F5:1.5 D5:.5 C5:3 r:1 A4:1 C5:1 F5:1 A5:1 G5:1.5 F5:.5 D5:2 F5:1 D5:1 C5:1 Bb4:1 A4:2 G4:2'), .16, .2, 12);
      const ch = 'F Dm Bb C F Dm Bb C'.split(' ');
      ch.forEach((c, i) => {
        const [r, t3, f5] = chord(c, 4);
        const strings = [f5 - 12 + 12, r, t3, f5].map(x => x);            // 四條弦
        [[0, 1, .5], [1, 1, .35], [1.5, -1, .3], [2.5, -1, .35], [3, 1, .45], [3.5, -1, .3]].forEach(([b, dir, v]) => {
          const order = dir > 0 ? strings : strings.slice().reverse();
          order.forEach((m, k) => S.plucks.push([i * 4 + b + k * .018 * (dir > 0 ? 1 : 1), hz(m), v * .55, -.25 + k * .1, .995, .9]));
        });
        S.notes.push(['bass', i * 4, 1.5, r - 24, .35, 0], ['bass', i * 4 + 2, 1.5, r - 24 + 7, .3, 0]);
        for (let e = 0; e < 8; e++) S.drums.push([i * 4 + e * .5, 'shaker', e % 2 ? .12 : .2]);
      });
      break;
    }
    case 'play': {                             // 木琴 + 拍手
      S.bpm = 120; S.beats = 32;
      N('marimba', mel(`D5:.5 G5:.5 B5:.5 G5:.5 D5:.5 G5:.5 B5:1 E5:.5 G5:.5 B5:.5 G5:.5 E5:1 r:1
        E5:.5 G5:.5 C6:.5 B5:.5 A5:1 G5:1 F#5:.5 A5:.5 D6:1 C6:.5 B5:.5 A5:1
        B5:1 A5:.5 G5:.5 D5:1 G5:1 E5:.5 F#5:.5 G5:.5 A5:.5 B5:2
        C6:.5 B5:.5 A5:.5 G5:.5 E5:1 A5:1 F#5:1 E5:.5 F#5:.5 A5:2`), .4, .2);
      'G Em C D G Em C D'.split(' ').forEach((c, i) => {
        const [r, t3, f5] = chord(c, 3);
        [[0, r], [1, f5], [2, r + 12], [3, f5]].forEach(([b, m]) => S.notes.push(['marimba', i * 4 + b, .5, m, .38, -.25]));
        [[.5, t3 + 12], [1.5, f5 + 12], [2.5, t3 + 12], [3.5, f5 + 12]].forEach(([b, m]) => S.notes.push(['marimba', i * 4 + b, .5, m, .13, -.4]));
        [0, 2].forEach(b => S.drums.push([i * 4 + b, 'kick', .55]));
        [1, 3].forEach(b => S.drums.push([i * 4 + b, 'clap', .3]));
        for (let e = 0; e < 8; e++) S.drums.push([i * 4 + e * .5, 'hat', e % 2 ? .15 : .25]);
      });
      break;
    }
    case 'night': {                            // 慢慢的鋼琴
      S.bpm = 72; S.beats = 32;
      N('piano', mel('F#5:2 A5:2 F#5:1 D5:1 B4:2 D5:2 G5:2 E5:4 F#5:1 A5:1 D6:2 B5:2 F#5:2 G5:1 F#5:1 E5:1 D5:1 E5:2 C#5:2'), .3, .15);
      'D Bm G A D Bm G A'.split(' ').forEach((c, i) => {
        const [r, t3, f5] = chord(c, 3);
        [r, f5, r + 12, t3 + 12, r + 24, t3 + 12, r + 12, f5].forEach((m, k) => S.notes.push(['piano', i * 4 + k * .5, .5, m, .12, -.3]));
        S.notes.push(['pad', i * 4, 4, r, .045, .1], ['pad', i * 4, 4, t3, .035, -.1], ['pad', i * 4, 4, f5, .035, .2]);
      });
      break;
    }
    case 'adventure': {                        // 進行曲
      S.bpm = 108; S.beats = 32;
      N('brass', mel(`G4:.75 G4:.25 C5:1 E5:1 G5:1 A5:1.5 G5:.5 F5:1 A5:1 G5:1 D5:1 B4:1 D5:1 E5:.75 D5:.25 C5:1 G4:2
        A4:.75 A4:.25 C5:1 E5:1 A5:1 F5:1 A5:1 C6:1.5 A5:.5 G5:1 F5:.5 E5:.5 D5:1 B4:1 D5:1 E5:.5 F5:.5 G5:2`), .2, .15);
      'C F G C Am F G G'.split(' ').forEach((c, i) => {
        const [r, t3, f5] = chord(c, 3);
        [[0, r - 12], [1, f5 - 12], [2, r - 12], [3, f5 - 12]].forEach(([b, m]) => S.plucks.push([i * 4 + b, hz(m), .7, 0, .99, .5]));
        [.5, 1.5, 2.5, 3.5].forEach(b => [t3 + 12, f5 + 12].forEach((m, k) => S.plucks.push([i * 4 + b, hz(m), .25, -.4 + k * .3, .985, .35])));
        [0, 2].forEach(b => S.drums.push([i * 4 + b, 'kick', .5]));
        [1, 3].forEach(b => S.drums.push([i * 4 + b, 'snare', .28]));
        if (i % 4 === 3) [3.25, 3.5, 3.75].forEach(b => S.drums.push([i * 4 + b, 'snare', .16]));
      });
      break;
    }
  }
  return S;
}

/* 算出一段可以無縫循環的立體聲音樂；回傳 { left, right, sampleRate, duration } */
const cache = {};
export function renderTrack(id, sr = 22050) {
  if (id === 'none') return null;
  const key = id + '@' + sr; if (cache[key]) return cache[key];
  seed = 12345;
  const S = song(id); if (!S.bpm) return null;
  const spb = 60 / S.bpm, L = Math.round(S.beats * spb * sr);
  const buf = [new Float32Array(L), new Float32Array(L)];
  const at = b => Math.round(b * spb * sr);
  S.notes.forEach(([inst, b, d, m, v, pan]) => addNote(buf, sr, L, inst, at(b), d * spb, hz(m), v, pan));
  S.plucks.forEach(([b, f, v, pan, dec, len]) => pluck(buf, sr, L, at(b), f, v, pan, dec, len));
  S.drums.forEach(([b, type, v]) => drum(buf, sr, L, at(b), type, v));
  // 小小的乒乓回音，讓聲音比較有空間感（循環處理，接縫不會斷）
  const d = Math.round(spb * .75 * sr), fb = .28, wet = .22;
  const out = [new Float32Array(L), new Float32Array(L)];
  const dl = [new Float32Array(L), new Float32Array(L)];
  for (let pass = 0; pass < 3; pass++) for (let i = 0; i < L; i++) {
    const j = (i - d + L) % L;
    dl[0][i] = buf[1][j] + dl[1][j] * fb;
    dl[1][i] = buf[0][j] + dl[0][j] * fb;
  }
  let peak = 0;
  for (let c = 0; c < 2; c++) for (let i = 0; i < L; i++) { out[c][i] = buf[c][i] + dl[c][i] * wet; peak = Math.max(peak, Math.abs(out[c][i])); }
  const g = .8 / (peak || 1);
  for (let c = 0; c < 2; c++) for (let i = 0; i < L; i++) out[c][i] = Math.tanh(out[c][i] * g * 1.1) / Math.tanh(1.1);
  return cache[key] = { left: out[0], right: out[1], sampleRate: sr, duration: L / sr };
}
