// ============================================================
// SHARED HELPERS
// ============================================================
const PINK = "#ff2d95";
const ORG = "#ff8a00";
const PURP = "#7b2ff7";
const DPUR = "#2b0a4a";
const CYAN = "#2de2e6";
const RED = "#ff1f3d";
const BLUE = "#2b6dff";
const K = 1.1;

const r = v => Math.round(v * 2) / 2;
const cl = (v, a, b) => Math.max(a, Math.min(b, v));
const ease = u => u * u * (3 - 2 * u);

const hz = (k, s) => {
  const x = Math.sin(k * 12.9898 + s * 78.233) * 43758.5453;
  return x - Math.floor(x) - 0.5;
};

const SH = (x, y, c) => `${r(x)}px ${r(y)}px 0 ${c}`;

const hx = h => [
  parseInt(h.slice(1, 3), 16),
  parseInt(h.slice(3, 5), 16),
  parseInt(h.slice(5, 7), 16)
];

const mix = (a, b, f) => {
  const A = hx(a);
  const B = hx(b);
  return `rgb(${Math.round(A[0] + (B[0] - A[0]) * f)},${Math.round(A[1] + (B[1] - A[1]) * f)},${Math.round(A[2] + (B[2] - A[2]) * f)})`;
};

// ============================================================
// WORD ANIMATION BUILDER
// Put any word config into any row id
// ============================================================
function createViceStyleWord(rowId, L) {
  const N = L.length;
  const T1 = 5;
  const T2 = 12;
  const UB = 11;
  const OB = 13;
  const VB = 14;
  const IB = 15;
  const EB = 7;
  const AB = 2;

  const row = document.getElementById(rowId);
  if (!row) return;

  const sp = L.map((l, index) => {
    const s = document.createElement("span");
    s.textContent = l[0];
    s.setAttribute("data-c", l[0]);
    s.style.cssText += "font-family:Arial,sans-serif;font-size:18px;color:#777";
    s.style.zIndex = String(N - index + 1);
    row.appendChild(s);
    return s;
  });

  [
    [T1, "Anton"],
    [T2, "Anton"],
    [UB, "'Bowlby One'"],
    [OB, "'Bowlby One'"],
    [VB, "Anton"],
    [IB, "Anton"],
    [EB, "Anton"],
    [AB, "Anton"]
  ].forEach(([i, f]) => {
    if (sp[i]) {
      sp[i].style.setProperty("--fa", f);
      sp[i].style.setProperty("--fb", f);
    }
  });

  const Z = () => new Array(N).fill(0);
  let hv = Z();
  let vh = Z();
  let hy = Z();
  let natW = Z();
  let prevT = -1;
  let lastNow = performance.now();

  const resetAll = () => {
    hv = Z();
    vh = Z();
    hy = Z();
  };

  function setV(el, sa, ta, sb, tb) {
    const st = el.style;
    st.setProperty("--sa", sa);
    st.setProperty("--ta", ta.length ? ta.join(",") : "none");
    st.setProperty("--sb", sb);
    st.setProperty("--tb", tb.length ? tb.join(",") : "none");
  }

  function tick() {
    const now = performance.now();
    const dt = Math.min(0.05, (now - lastNow) / 1000);
    lastNow = now;
    const t = (now / 1000) % 12;

    if (t < prevT) resetAll();

    const g = t < 3 ? t / 3 : t < 10.4 ? 1 : (12 - t) / 1.6;

    sp.forEach((s, i) => {
      if (t < 3.6) {
        s.style.width = "";
        natW[i] = s.offsetWidth;
      } else if (t < 10.4) {
        s.style.width = Math.max(natW[i], 20) + "px";
      } else {
        s.style.width = "";
      }
    });

    const home = sp.map(s => s.offsetLeft + s.offsetWidth / 2);
    const cx0 = (home[0] + home[N - 1]) / 2;
    const ground = 50 * K;

    const carX = tt => {
      const u = cl((tt - 5.0) / 3.4, 0, 1);
      return home[0] - 130 * K + (home[N - 1] + 170 * K - (home[0] - 130 * K)) * (u < 0.5 ? 2 * u * u : 1 - 2 * (1 - u) * (1 - u));
    };

    const jumpU = tt => cl((tt - 6.7) / 0.6, 0, 1);
    const carY = tt => -34 * K * Math.sin(Math.PI * jumpU(tt)) * (jumpU(tt) > 0 && jumpU(tt) < 1 ? 1 : 0);
    const POLICE_LAG = 0.55;
    const policeX = carX(t - POLICE_LAG);
    const lvs = [];

    if (t >= 5.0 && t < 8.5) {
      for (let i = 0; i < N; i++) {
        const d = Math.abs(carX(t) - home[i]);
        if (d < 14 * K && !hv[i] && Math.abs(vh[i]) < 1) {
          vh[i] += 190 * K;
        }
      }
    }

    for (let i = 0; i < N; i++) {
      const tw = 8.7 + 0.05 * i;
      if (prevT >= 0 && prevT < tw && t >= tw) vh[i] += 260 * K;
    }

    sp.forEach((s, i) => {
      const sc = cl((g * 11 - Math.abs(i - (N - 1) / 2) * 0.9) / 2, 0, 1);
      const lv = Math.round(sc * 4) / 4;
      lvs.push(lv);
      const c = L[i];
      const on = sc >= 0.5;
      const e = s.style;

      vh[i] += (-140 * hv[i] - 8 * vh[i]) * dt;
      hv[i] += vh[i] * dt;

      const vi = i >= Math.max(0, N - 2);
      const base = vi ? CYAN : mix(PINK, ORG, Math.min(i / 13, 1));

      const near = t >= 5 && t < 9 && Math.abs(policeX - home[i]) < 50 * K;
      const siren = near ? (Math.floor(t * 10) % 2 ? RED : BLUE) : null;
      const flare = vi && t >= 8.6 && t < 10.2;

      e.fontFamily = on ? `${c[1]},Arial,sans-serif` : "Arial,sans-serif";
      e.fontWeight = on ? c[2] : "";
      e.color = !on ? "#777" : siren || (flare && Math.floor(t * 8) % 2 ? "#ffffff" : base);
      e.fontSize = Math.round(18 + (c[3] * (flare ? 1.12 : 1) - 18) * lv) + "px";
      e.letterSpacing = Math.round(c[4] * lv) + "px";
      e.marginLeft = (c[6] * lv).toFixed(3) + "cm";
      hy[i] = Math.round(c[7] * lv * K - hv[i] * 0.5);
      e.transform = `translateY(${hy[i]}px) skewX(${Math.round(c[5] * lv / 2) * 2}deg)`;
      e.webkitTextStroke = on ? (0.9 * lv).toFixed(1) + "px " + DPUR : "0";

      const sh = [];
      if (on && lv >= 0.75) {
        const ton = 3.0 + 0.07 * i;
        const lit = t > ton && (t > ton + 0.35 || Math.floor(t * 30) % 3 !== 0);
        if (lit) {
          const gl = flare ? 1.5 : 1;
          for (let a = 0; a < 10; a++) {
            const an = (a / 10) * Math.PI * 2;
            sh.push(SH(Math.cos(an) * 1.5 * K * gl, Math.sin(an) * 1.5 * K * gl, siren ? "rgba(255,255,255,0.55)" : vi ? "rgba(45,226,230,0.65)" : "rgba(255,45,149,0.55)"));
          }
          for (let a = 0; a < 14; a++) {
            const an = (a / 14) * Math.PI * 2 + 0.2;
            sh.push(SH(Math.cos(an) * 3.2 * K * gl, Math.sin(an) * 3.2 * K * gl, siren ? "rgba(120,160,255,0.35)" : "rgba(123,47,247,0.4)"));
          }
        }
        const n = Math.round(lv * 10);
        for (let k = 1; k <= n; k++) sh.push(SH(2 * K * Math.sin(k * 0.9 + t * 5 + i) * Math.min(1, k / 4), 1.1 * K * k + 1.6 * K, mix(base, DPUR, k / 10)));
      }
      e.textShadow = sh.length ? sh.join(",") : "none";
    });

    const P = (h, x, y, c) => SH(x - home[h], y - hy[h], c);

    const sun = [];
    if (sp[OB] && lvs[OB] >= 0.75 && t >= 3.4) {
      const rise = ease(cl((t - 3.4) / 1.6, 0, 1));
      const sy = -46 * K - 34 * K * rise;
      const R = 26 * K * (1 + (t >= 8.6 && t < 10 ? 0.12 * Math.sin((t - 8.6) * 6) : 0));
      for (let yy = -R; yy <= R; yy += 4.2 * K) {
        const f = (yy + R) / (2 * R);
        if (f > 0.5 && Math.floor((yy + R) / (4.2 * K)) % (f > 0.8 ? 2 : 3) === 0) continue;
        const w = Math.sqrt(Math.max(0, R * R - yy * yy));
        for (let xx = -w; xx <= w + 0.1; xx += 4.4 * K) {
          sun.push(P(OB, cx0 + xx, sy + yy, mix("#ffd23f", PINK, f)));
        }
      }
    }

    const palm = (hi, bx, tt) => {
      const out = [];
      if (sp[hi] && lvs[hi] >= 0.75 && tt >= 3.4) {
        const gr = ease(cl((tt - 3.4) / 1.4, 0, 1));
        const h = 72 * K * gr;
        const sway = 7 * K * Math.sin(tt * 1.3 + bx * 0.01);
        for (let s = 0; s <= h; s += 4 * K) out.push(P(hi, bx + sway * (s / h) * (s / h), ground - s, DPUR));
        const topx = bx + sway;
        const topy = ground - h;
        for (let fr = 0; fr < 7; fr++) {
          const a = ((-170 + fr * 23) * Math.PI) / 180;
          const len = 28 * K * gr;
          for (let d = 3 * K; d <= len; d += 3.6 * K) {
            out.push(P(hi, topx + Math.cos(a) * d + 2 * K * Math.sin(tt * 2 + fr), topy + Math.sin(a) * d * 0.8 + (0.014 * d * d) / K + 1.5 * K * Math.sin(tt * 2.4 + fr), d > len * 0.55 ? "#0e4d5c" : DPUR));
          }
        }
      }
      return out;
    };

    if (sp[T1]) setV(sp[T1], ".22em", palm(T1, home[0] - 70 * K, t), ".1em", []);
    if (sp[T2]) setV(sp[T2], ".22em", palm(T2, home[N - 1] + 70 * K, t), ".1em", []);

    const body = [];
    const win = [];
    const wheel = [];
    const light = [];
    const smoke = [];
    const spark = [];

    const car = (x, y, col, police, tt) => {
      for (let xx = -22 * K; xx <= 22 * K; xx += 4.5 * K) body.push(P(UB, x + xx, y, col));
      for (let xx = -10 * K; xx <= 10 * K; xx += 4.5 * K) body.push(P(UB, x + xx, y - 5 * K, col));
      if (police) for (let xx = -22 * K; xx <= 22 * K; xx += 9 * K) body.push(P(UB, x + xx, y + 0.5 * K, "#ffffff"));
      for (const xx of [-7 * K, 0, 7 * K]) win.push(P(VB, x + xx, y - 5.5 * K, "#bfefff"));
      for (const xx of [-14 * K, 14 * K]) {
        wheel.push(P(OB, x + xx, y + 6 * K, "#111111"));
        wheel.push(P(OB, x + xx, y + 6 * K, "#444444"));
      }
      light.push(P(IB, x + 26 * K, y - 1 * K, "#ffe27a"), P(IB, x + 30 * K, y - 1 * K, "rgba(255,226,122,0.6)"), P(IB, x + 34 * K, y - 1 * K, "rgba(255,226,122,0.3)"));
      if (police) {
        const f = Math.floor(tt * 10) % 2;
        light.push(P(IB, x - 3 * K, y - 11 * K, f ? RED : BLUE), P(IB, x + 3 * K, y - 11 * K, f ? BLUE : RED));
      }
    };

    if (sp[UB] && sp[OB] && sp[VB] && sp[IB] && lvs[UB] >= 0.75 && lvs[OB] >= 0.75 && lvs[VB] >= 0.75 && lvs[IB] >= 0.75 && t >= 5.0 && t < 9.4) {
      const cy = ground - 10 * K;
      car(policeX, cy, "#3a4a7a", true, t);
      car(carX(t), cy + carY(t), PINK, false, t);

      if (sp[EB] && t >= 5.4 && t < 6.2) {
        for (let q = 0; q < 6; q++) {
          smoke.push(P(EB, carX(t) - 20 * K - q * 5 * K, ground - 4 * K - q * 3 * K * (t - 5.4), `rgba(${110 + q * 12},${110 + q * 12},${120 + q * 12},${(0.7 - (t - 5.4) * 0.6).toFixed(2)})`));
        }
      }

      if (sp[AB]) {
        const tl = t - 7.3;
        if (tl >= 0 && tl < 0.5) {
          for (let q = 0; q < 8; q++) {
            spark.push(P(AB, carX(7.3) + hz(q, 2) * 40 * tl * 2, ground - 8 * K - Math.abs(hz(q, 4)) * 60 * K * tl + 0.5 * 200 * K * tl * tl, q % 2 ? "#ffb703" : "#ff6b35"));
          }
        }
      }
    }

    if (sp[UB]) setV(sp[UB], ".2em", body, ".1em", []);
    if (sp[VB]) setV(sp[VB], ".2em", win, ".1em", []);
    if (sp[IB]) setV(sp[IB], ".2em", light, ".1em", []);
    if (sp[EB]) setV(sp[EB], ".2em", smoke, ".1em", []);
    if (sp[AB]) setV(sp[AB], ".2em", spark, ".1em", []);
    if (sp[OB]) setV(sp[OB], ".2em", wheel, ".22em", sun);

    prevT = t;
  }

  setInterval(tick, 40);
  tick();
}

// ============================================================
// WORD DATA
// ============================================================
const WORD1 = [
  ["G", "Limelight", "400", 34, 0, -3, 0, -1],
  ["R", "'Permanent Marker'", "400", 33, 0, 3, 0.03, 1],
  ["A", "'Racing Sans One'", "400", 34, 0, -3, 0.03, -1],
  ["N", "Righteous", "400", 30, 0, 3, 0.03, 1],
  ["D", "'Abril Fatface'", "400", 32, 0, -3, 0.03, -1],
  ["T", "'Rubik Mono One'", "400", 26, 0, 3, 0.5, 1],
  ["H", "Monoton", "400", 30, 0, -3, 0.03, -1],
  ["E", "Yellowtail", "400", 38, 0, 3, 0.03, 1],
  ["F", "'Faster One'", "400", 30, 0, -3, 0.03, -1],
  ["T", "'Press Start 2P'", "400", 22, 0, 3, 0.03, 1],
  ["A", "Orbitron", "700", 30, 0, -3, 0.5, -1],
  ["U", "Audiowide", "400", 31, 0, 3, 0.03, 1],
  ["T", "'Rock Salt'", "400", 28, 0, -3, 0.03, -1],
  ["O", "'Bungee Shade'", "400", 30, 0, 3, 0.03, 1],
  ["V", "Syncopate", "700", 30, 0, -3, 0.5, -1],
  ["I", "'Poiret One'", "400", 38, 0, 3, 0.03, 1]
];

// START WORD 1
createViceStyleWord("row1", WORD1);

// START WORD 2 (same word for now)
createViceStyleWord("row2", WORD1);

/*
============================================================
HOW TO ADD WORD 3
============================================================

1. ADD THIS HTML SECTION IN index.html:

<section class="word-section">
  <div class="word-wrap">
    <div class="word-canvas">
      <div class="word-row" id="row3"></div>
    </div>
  </div>
</section>

2. MAKE A NEW WORD ARRAY IN script.js:

const WORD3 = [
  ["V", "Limelight", "400", 34, 0, -3, 0, -1],
  ["I", "'Permanent Marker'", "400", 33, 0, 3, 0.03, 1],
  ["C", "'Racing Sans One'", "400", 34, 0, -3, 0.03", -1],
  ["E", "Righteous", "400", 30, 0, 3, 0.03, 1]
];

3. START IT:

createViceStyleWord("row3", WORD3);
*/
