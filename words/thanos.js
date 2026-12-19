// ============================================================
// THANOS ANIMATION - COMPLETE STANDALONE SCRIPT
// ============================================================

// Colors
const P  = "#6a2c9a";
const P0 = "#3a1263";
const G  = "#e3a90b";
const G0 = "#8a5a00";

const SR = [
  ["#4a1d7a", "#8e3fd6", "#c9a6f0"],
  ["#123f96", "#2f6fe0", "#9dc0f7"],
  ["#7d0f22", "#d11f3d", "#f29aa9"],
  ["#14602b", "#2fa84f", "#9adcaa"],
  ["#9a7600", "#f2c200", "#fbe27a"]
];

// Math helpers
const r = v => Math.round(v * 2) / 2;

const hz = (k, s) => {
  const x = Math.sin(k * 12.9898 + s * 78.233) * 43758.5453;
  return x - Math.floor(x) - 0.5;
};

const slab = (k, c) => l => {
  const n = Math.round(k * l), a = [];
  for (let i = 1; i <= n; i++) a.push(`${i}px ${i}px 0 ${c}`);
  return a.join(",");
};

const streams = (w, t, full) => {
  if (!w) return "none";
  const o = [];
  const ph = Math.floor(t * 6) * 0.6;
  const s  = full ? Math.floor(t * 11) : 0;
  const j  = full ? 2 : 0;
  let n = 0;
  for (let k = 0; k < 5; k++) {
    const a   = (-56 + k * 28) * Math.PI / 180;
    const len = (112 + (k % 3) * 14) * w;
    const amp = 4 + (k % 2) * 3;
    const pts = [], c3 = SR[k];
    for (let d = 8; d <= len; d += 2.8) pts.push(d);
    pts.reverse().forEach(d => {
      const f  = d / len;
      const wv = amp * Math.sin(d * 0.12 + ph + k * 1.7);
      const x  = 14 + Math.cos(a) * d - Math.sin(a) * wv + hz(n, s) * j * f;
      const y  = Math.sin(a) * d + Math.cos(a) * wv + hz(n + 1, s) * j * f;
      n += 2;
      o.push(`${r(x)}px ${r(y)}px 0 ${f < 0.3 ? c3[0] : f < 0.75 ? c3[1] : c3[2]}`);
    });
  }
  return o.join(",");
};

// THANOS WORD BUILDER
function createThanosWord(containerId, L) {
  const w = document.getElementById(containerId);
  if (!w) return;
  w.classList.add("canvas-thanos");

  const sp = L.map(l => {
    const s = document.createElement("span");
    s.textContent = l[0];
    s.style.cssText = "display:inline-block;line-height:1;font-family:Arial,sans-serif;font-size:18px;color:#555";
    w.appendChild(s);
    return s;
  });

  function tick() {
    const t = (performance.now() / 1000) % 12;
    const g = t < 3 ? t / 3 : t < 10 ? 1 : (12 - t) / 2;
    const ww = t < 3 ? 0 : t < 6.5 ? (t - 3) / 3.5 : t < 10 ? 1 : t < 11.5 ? (11.5 - t) / 1.5 : 0;
    const wq = Math.round(ww * 8) / 8;
    const full = t >= 6.5 && t < 10;

    L.forEach((c, i) => {
      const d  = Math.min(i, L.length - 1 - i);
      const s  = Math.max(0, Math.min(1, (g * 5 - d) / 3));
      const lv = Math.round(s * 4) / 4;
      const on = s >= 0.5;
      const e  = sp[i].style;
      const f  = Math.floor(t * 10) + i;
      const jit = full ? (f % 2 ? 1 : -1) : 0;

      e.fontFamily    = on ? `'${c[1]}',cursive,sans-serif` : "Arial,sans-serif";
      e.color         = on ? c[7] : "#555";
      e.fontSize      = Math.round(18 + (c[2] - 18) * lv) + "px";
      e.letterSpacing = Math.round(c[3] * lv) + "px";
      e.marginLeft    = (c[5] * lv).toFixed(3) + "cm";
      e.transform     = `translateY(${Math.round(c[6] * lv) + jit}px) skewX(${Math.round(c[4] * lv / 5) * 5}deg)`;
      e.webkitTextStroke = on ? (1.5 * lv).toFixed(1) + "px " + (c[7] === P ? P0 : G0) : "0";

      if (!on) { e.textShadow = "none"; return; }
      e.textShadow = c[8] ? c[8](lv) : streams(wq, t, full);
    });
  }

  setInterval(tick, 60);
  tick();
}

// ============================================================
// WORD DATA - THANOS
// ============================================================
const THANOS_WORD = [
  ["T", "Fjalla One",  38, -1,  -5,  0,     -3, P, slab(4, P0)],
  ["H", "Roboto Slab", 36,  0,   5, -0.05,   5, G, slab(4, G0)],
  ["A", "Dosis",       40,  0, -10, -0.05,  -6, P, slab(3, P0)],
  ["N", "Oswald",      36, -1,  10, -0.05,   4, G, slab(4, G0)],
  ["O", "Amatic SC",   44,  0,  -5, -0.06,   8, P, slab(3, P0)],
  ["S", "Yellowtail",  46,  0, -15, -0.03,  -2, G, null]
];

// Register with main system
const WORDS_DATA = window.WORDS_DATA || [];
WORDS_DATA.push({
  id: "thanos",
  type: "thanos",
  data: THANOS_WORD,
  init: function() {
    createThanosWord("canvas-thanos", THANOS_WORD);
  }
});

// Auto-init if page is ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => {
    const el = document.getElementById('canvas-thanos');
    if (el) createThanosWord('canvas-thanos', THANOS_WORD);
  });
} else {
  const el = document.getElementById('canvas-thanos');
  if (el) createThanosWord('canvas-thanos', THANOS_WORD);
}
