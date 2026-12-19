// ==================== GTA STANDALONE ====================
const PINK_gta = "#ff2d95", ORG_gta = "#ff8a00", DPUR_gta = "#2b0a4a", CYAN_gta = "#2de2e6", RED_gta = "#ff1f3d", BLUE_gta = "#2b6dff";
const K_gta = 1.1;
const rr_gta = v => Math.round(v * 2) / 2;
const cl_gta = (v, a, b) => Math.max(a, Math.min(b, v));
const ease_gta = u => u * u * (3 - 2 * u);
const SH_gta = (x, y, c) => `${rr_gta(x)}px ${rr_gta(y)}px 0 ${c}`;
const hx_gta = h => [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)];
const mix_gta = (a, b, f) => {
  const A = hx_gta(a), B = hx_gta(b);
  return `rgb(${Math.round(A[0] + (B[0] - A[0]) * f)},${Math.round(A[1] + (B[1] - A[1]) * f)},${Math.round(A[2] + (B[2] - A[2]) * f)})`;
};
const hz_gta = (k, s) => {
  const x = Math.sin(k * 12.9898 + s * 78.233) * 43758.5453;
  return x - Math.floor(x) - 0.5;
};

function createGTAWord(containerId, L) {
  const N = L.length;
  const T1 = 5, T2 = 12, UB = 11, OB = 13, VB = 14, IB = 15, EB = 7, AB = 2;
  const w = document.getElementById(containerId);
  if (!w) return;
  w.classList.add("canvas-gta");

  const sp = L.map((l, index) => {
    const s = document.createElement("span");
    s.textContent = l[0];
    s.style.cssText = "font-family:Arial,sans-serif;font-size:18px;color:#333";
    s.style.zIndex = String(N - index + 1);
    w.appendChild(s);
    return s;
  });

  const Z = () => new Array(N).fill(0);
  let hv = Z(), vh = Z(), hy = Z(), natW = Z(), prevT = -1, lastNow = performance.now();
  const resetAll = () => { hv = Z(); vh = Z(); hy = Z(); };

  function setV(el, sa, ta, sb, tb) {
    const st = el.style;
    st.setProperty("--sa", sa);
    st.setProperty("--ta", ta.length ? ta.join(",") : "none");
    st.setProperty("--sb", sb);
    st.setProperty("--tb", tb.length ? tb.join(",") : "none");
  }

  function tick() {
    const now = performance.now(), dt = Math.min(0.05, (now - lastNow) / 1000);
    lastNow = now;
    const t = (now / 1000) % 12;
    if (t < prevT) resetAll();

    const g = t < 3 ? t / 3 : t < 10.4 ? 1 : (12 - t) / 1.6;

    sp.forEach((s, i) => {
      if (t < 3.6) { s.style.width = ""; natW[i] = s.offsetWidth; }
      else if (t < 10.4) s.style.width = Math.max(natW[i], 20) + "px";
      else s.style.width = "";
    });

    const home = sp.map(s => s.offsetLeft + s.offsetWidth / 2);
    const cx0 = (home[0] + home[N - 1]) / 2;
    const ground = 50 * K_gta;

    const carX = tt => {
      const u = cl_gta((tt - 5.0) / 3.4, 0, 1);
      return home[0] - 130 * K_gta + (home[N - 1] + 170 * K_gta - (home[0] - 130 * K_gta)) * (u < 0.5 ? 2 * u * u : 1 - 2 * (1 - u) * (1 - u));
    };
    const jumpU = tt => cl_gta((tt - 6.7) / 0.6, 0, 1);
    const carY = tt => -34 * K_gta * Math.sin(Math.PI * jumpU(tt)) * (jumpU(tt) > 0 && jumpU(tt) < 1 ? 1 : 0);
    const policeX = carX(t - 0.55);
    const lvs = [];

    if (t >= 5.0 && t < 8.5) for (let i = 0; i < N; i++) {
      const d = Math.abs(carX(t) - home[i]);
      if (d < 14 * K_gta && !hv[i] && Math.abs(vh[i]) < 1) vh[i] += 190 * K_gta;
    }
    for (let i = 0; i < N; i++) {
      const tw = 8.7 + 0.05 * i;
      if (prevT >= 0 && prevT < tw && t >= tw) vh[i] += 260 * K_gta;
    }

    sp.forEach((s, i) => {
      const sc = cl_gta((g * 11 - Math.abs(i - (N - 1) / 2) * 0.9) / 2, 0, 1), lv = Math.round(sc * 4) / 4;
      lvs.push(lv);
      const c = L[i], on = sc >= 0.5, e = s.style;
      vh[i] += (-140 * hv[i] - 8 * vh[i]) * dt;
      hv[i] += vh[i] * dt;
      const vi = i >= Math.max(0, N - 2);
      const base = vi ? CYAN_gta : mix_gta(PINK_gta, ORG_gta, Math.min(i / 13, 1));
      const near = t >= 5 && t < 9 && Math.abs(policeX - home[i]) < 50 * K_gta;
      const siren = near ? (Math.floor(t * 10) % 2 ? RED_gta : BLUE_gta) : null;
      const flare = vi && t >= 8.6 && t < 10.2;

      e.fontFamily = on ? `${c[1]},Arial,sans-serif` : "Arial,sans-serif";
      e.fontWeight = on ? c[2] : "";
      e.color = !on ? "#333" : siren || (flare && Math.floor(t * 8) % 2 ? "#ffffff" : base);
      e.fontSize = Math.round(18 + (c[3] * (flare ? 1.12 : 1) - 18) * lv) + "px";
      e.letterSpacing = Math.round(c[4] * lv) + "px";
      e.marginLeft = (c[6] * lv).toFixed(3) + "cm";
      hy[i] = Math.round(c[7] * lv * K_gta - hv[i] * 0.5);
      e.transform = `translateY(${hy[i]}px) skewX(${Math.round(c[5] * lv / 2) * 2}deg)`;
      e.webkitTextStroke = on ? (0.9 * lv).toFixed(1) + "px " + DPUR_gta : "0";

      const sh = [];
      if (on && lv >= 0.75) {
        const ton = 3.0 + 0.07 * i, lit = t > ton && (t > ton + 0.35 || Math.floor(t * 30) % 3 !== 0);
        if (lit) {
          const gl = flare ? 1.5 : 1;
          for (let a = 0; a < 10; a++) {
            const an = a / 10 * Math.PI * 2;
            sh.push(SH_gta(Math.cos(an) * 1.5 * K_gta * gl, Math.sin(an) * 1.5 * K_gta * gl, siren ? "rgba(255,255,255,0.55)" : vi ? "rgba(45,226,230,0.65)" : "rgba(255,45,149,0.55)"));
          }
          for (let a = 0; a < 14; a++) {
            const an = a / 14 * Math.PI * 2 + 0.2;
            sh.push(SH_gta(Math.cos(an) * 3.2 * K_gta * gl, Math.sin(an) * 3.2 * K_gta * gl, siren ? "rgba(120,160,255,0.35)" : "rgba(123,47,247,0.4)"));
          }
        }
        const n = Math.round(lv * 10);
        for (let k = 1; k <= n; k++) sh.push(SH_gta(2 * K_gta * Math.sin(k * 0.9 + t * 5 + i) * Math.min(1, k / 4), 1.1 * K_gta * k + 1.6 * K_gta, mix_gta(base, DPUR_gta, k / 10)));
      }
      e.textShadow = sh.length ? sh.join(",") : "none";
    });

    prevT = t;
  }

  setInterval(tick, 40);
  tick();
}

// WORD DATA
const GTA_WORD = [
  ["G","Limelight","400",34,0,-3,0,-1],["R","'Permanent Marker'","400",33,0,3,0.03,1],
  ["A","'Racing Sans One'","400",34,0,-3,0.03,-1],["N","Righteous","400",30,0,3,0.03,1],
  ["D","'Abril Fatface'","400",32,0,-3,0.03,-1],["T","'Rubik Mono One'","400",26,0,3,0.5,1],
  ["H","Monoton","400",30,0,-3,0.03,-1],["E","Yellowtail","400",38,0,3,0.03,1],
  ["F","'Faster One'","400",30,0,-3,0.03,-1],["T","'Press Start 2P'","400",22,0,3,0.03,1],
  ["A","Orbitron","700",30,0,-3,0.5,-1],["U","Audiowide","400",31,0,3,0.03,1],
  ["T","'Rock Salt'","400",28,0,-3,0.03,-1],["O","'Bungee Shade'","400",30,0,3,0.03,1],
  ["V","Syncopate","700",30,0,-3,0.5,-1],["I","'Poiret One'","400",38,0,3,0.03,1]
];

// Auto start
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => createGTAWord('canvas-gta', GTA_WORD));
} else {
  createGTAWord('canvas-gta', GTA_WORD);
}
