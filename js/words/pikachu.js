// ============================================================
//  PIKACHU  (12 second loop)
//   quick-attack smear wave, charge halo, a thunderbolt strike on the A, X-ray flash, rings, sparks, wagging bolt tail
//   every effect is a shadow of a letter in the word: arcs + bolt = I, tail + sparks = K, cheeks + rings = C
// ============================================================

const r_pika = v => Math.round(v * 2) / 2;
const cl_pika = (v, a, b) => Math.max(a, Math.min(b, v));
const ease_pika = u => u * u * (3 - 2 * u);
const hz_pika = (k, s) => { const x = Math.sin(k * 12.9898 + s * 78.233) * 43758.5453; return x - Math.floor(x) - 0.5; };
const SH_pika = (x, y, c) => `${r_pika(x)}px ${r_pika(y)}px 0 ${c}`;
const hx_pika = h => [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)];
const mix_pika = (a, b, f) => { const A = hx_pika(a), B = hx_pika(b); return `rgb(${Math.round(A[0] + (B[0] - A[0]) * f)},${Math.round(A[1] + (B[1] - A[1]) * f)},${Math.round(A[2] + (B[2] - A[2]) * f)})`; };
const setV_pika = (el, sa, ta, sb, tb) => { const st = el.style; st.setProperty("--sa", sa); st.setProperty("--ta", ta.length ? ta.join(",") : "none"); st.setProperty("--sb", sb); st.setProperty("--tb", tb.length ? tb.join(",") : "none"); };

function pikachu_pika(root) {
  const Y1_pika = "#ffe14a", Y2_pika = "#ffd400", Y3_pika = "#ffc400", BLK_pika = "#111111", BLUE_pika = "#2b6dff", LBLUE_pika = "#7fb0ff", CHEEK_pika = "#e63946", WH_pika = "#ffffff", ARC_pika = "#fff7a8";
  const K_pika = 1.2;
  const L_pika = [
    ["P", "'Titan One'", "400", 36, 0, -3, 0, -1, Y1_pika], ["I", "'Bungee Inline'", "400", 34, 1, 3, 0.04, 1, Y2_pika], ["K", "'Luckiest Guy'", "400", 35, 0, -3, 0.04, -1, Y3_pika],
    ["A", "Bangers", "400", 36, 1, 3, 0.04, 1, Y1_pika], ["C", "Chewy", "400", 34, 0, -3, 0.04, -1, Y2_pika], ["H", "'Lilita One'", "400", 35, 0, 3, 0.04, 1, Y3_pika], ["U", "'Sigmar One'", "400", 33, 0, -3, 0.04, -1, Y1_pika]
  ];
  const N_pika = 7, IB_pika = 1, KB_pika = 2, AC_pika = 3, CB_pika = 4, UE_pika = 6, STRIKE_pika = 7.6;
  const row_pika = root.querySelector(".row");
  const sp_pika = L_pika.map((l, idx) => {
    const s = document.createElement("span");
    s.textContent = l[0];
    s.setAttribute("data-c", l[0]);
    s.style.cssText += "font-family:Arial,sans-serif;font-size:18px;color:#777";
    s.style.zIndex = String(N_pika - idx + 1);
    row_pika.appendChild(s);
    return s;
  });
  [[IB_pika, "Anton"], [KB_pika, "Anton"], [CB_pika, "'Bowlby One'"]].forEach(([i, f]) => { sp_pika[i].style.setProperty("--fa", f); sp_pika[i].style.setProperty("--fb", f); });
  const Z_pika = () => new Array(N_pika).fill(0);
  let hv_pika = Z_pika(), vh_pika = Z_pika(), hy_pika = Z_pika(), natW_pika = Z_pika(), prevT_pika = -1, lastNow_pika = performance.now();
  const resetAll_pika = () => { hv_pika = Z_pika(); vh_pika = Z_pika(); hy_pika = Z_pika(); };

  return function tick_pika() {
    const now = performance.now(), dt = Math.min(0.05, (now - lastNow_pika) / 1000);
    lastNow_pika = now;
    const t = (now / 1000) % 12;
    if (t < prevT_pika) resetAll_pika();
    const g = t < 3 ? t / 3 : t < 10.4 ? 1 : (12 - t) / 1.6;
    sp_pika.forEach((s, i) => {
      if (t < 3.6) { s.style.width = ""; natW_pika[i] = s.offsetWidth; }
      else if (t < 10.4) s.style.width = Math.max(natW_pika[i], 24) + "px";
      else s.style.width = "";
    });
    const home_pika = sp_pika.map((s, i) => s.offsetLeft + s.offsetWidth / 2);
    const gnd_pika = 17 * K_pika, cheekY_pika = 2 * K_pika, topY_pika = -22 * K_pika;
    const charge_pika = t < 3.2 ? 0 : t < 6.8 ? 0.25 + 0.2 * ease_pika((t - 3.2) / 3.6) : t < STRIKE_pika ? 0.45 + 0.55 * ease_pika((t - 6.8) / 0.8) : t < 9 ? 1 : t < 10.2 ? 1 - ease_pika((t - 9) / 1.2) : 0;
    if (prevT_pika >= 0 && prevT_pika < STRIKE_pika && t >= STRIKE_pika) for (let i = 0; i < N_pika; i++) vh_pika[i] += 120 * K_pika;
    for (let i = 0; i < N_pika; i++) { const tw = STRIKE_pika + 0.12 + 0.07 * i; if (prevT_pika >= 0 && prevT_pika < tw && t >= tw) vh_pika[i] += 280 * K_pika; }
    const xray_pika = t >= STRIKE_pika && t < STRIKE_pika + 0.14;
    const lvs_pika = [];
    sp_pika.forEach((s, i) => {
      const sc = cl_pika((g * 8 - Math.abs(i - 3) * 0.9) / 2, 0, 1), lv = Math.round(sc * 4) / 4;
      lvs_pika.push(lv);
      const c = L_pika[i], on = sc >= 0.5, e = s.style;
      vh_pika[i] += (-140 * hv_pika[i] - 8 * vh_pika[i]) * dt;
      hv_pika[i] += vh_pika[i] * dt;
      const qa = t >= 4.8 && t < 6.4 + 0.1 * N_pika ? cl_pika(1 - Math.abs(t - (5.0 + 0.12 * i)) / 0.38, 0, 1) : 0;
      const sway = (t >= 8.6 && t < 10.2) ? Math.round(2 * Math.sin(t * 6 + i)) : 0;
      e.fontFamily = on ? `${c[1]},Arial,sans-serif` : "Arial,sans-serif";
      e.fontWeight = on ? c[2] : "";
      e.color = !on ? "#777" : xray_pika ? BLK_pika : c[8];
      e.fontSize = Math.round(18 + (c[3] - 18) * lv) + "px";
      e.letterSpacing = Math.round(c[4] * lv) + "px";
      e.marginLeft = (c[6] * lv).toFixed(3) + "cm";
      hy_pika[i] = Math.round(c[7] * lv * K_pika - hv_pika[i] * 0.5);
      e.transform = `translateY(${hy_pika[i]}px) skewX(${Math.round((c[5] * lv + sway) / 2) * 2}deg)`;
      e.webkitTextStroke = on ? (1.6 * lv).toFixed(1) + "px " + (xray_pika ? WH_pika : BLK_pika) : "0";
      const sh_pika = [];
      if (on && lv >= 0.75) {
        if (qa > 0.05) for (let k = 1; k <= 7; k++) sh_pika.push(SH_pika(-k * 3.2 * K_pika * qa, 0, k < 3 ? "#fff3a0" : k < 5 ? "rgba(255,225,74,0.8)" : "rgba(255,225,74,0.45)"));
        if (charge_pika > 0.3) {
          for (let a = 0; a < 10; a++) { const an = a / 10 * Math.PI * 2; sh_pika.push(SH_pika(Math.cos(an) * 1.6 * K_pika * charge_pika, Math.sin(an) * 1.6 * K_pika * charge_pika, `rgba(255,230,0,${(0.35 + 0.4 * charge_pika).toFixed(2)})`)); }
          for (let a = 0; a < 14; a++) { const an = a / 14 * Math.PI * 2 + 0.2; sh_pika.push(SH_pika(Math.cos(an) * 3.4 * K_pika * charge_pika, Math.sin(an) * 3.4 * K_pika * charge_pika, `rgba(255,200,0,${(0.2 + 0.25 * charge_pika).toFixed(2)})`)); }
        }
        const n = Math.round(lv * 8);
        for (let k = 1; k <= n; k++) sh_pika.push(SH_pika(0.25 * k * K_pika, 1.1 * k * K_pika + 1.2 * K_pika, mix_pika(BLUE_pika, LBLUE_pika, k / 8)));
      }
      e.textShadow = sh_pika.length ? sh_pika.join(",") : "none";
    });
    const P_pika = (h, x, y, c) => SH_pika(x - home_pika[h], y - hy_pika[h], c);
    const zig_pika = (x0, y0, x1, y1, segs, jit, seed) => { const p = [[x0, y0]]; for (let q = 1; q < segs; q++) { const u = q / segs, fall = Math.sin(Math.PI * u); p.push([x0 + (x1 - x0) * u + hz_pika(q, seed) * jit * fall, y0 + (y1 - y0) * u + hz_pika(q + 9, seed) * jit * 0.6 * fall]); } p.push([x1, y1]); return p; };
    const along_pika = (pts, step, f) => { for (let q = 0; q < pts.length - 1; q++) { const [a, b] = [pts[q], pts[q + 1]], n = Math.max(1, Math.round(Math.hypot(b[0] - a[0], b[1] - a[1]) / step)); for (let k = 0; k <= n; k++) f(a[0] + (b[0] - a[0]) * k / n, a[1] + (b[1] - a[1]) * k / n); } };
    {
      const arc_pika = [], core_pika = [], boltO_pika = [];
      if (lvs_pika[IB_pika] >= 0.75 && t >= 3.2 && t < 10.4) {
        const seed = Math.floor(t * 14);
        for (let i = 0; i < N_pika - 1; i++) {
          if ((hz_pika(seed, i * 3) + 0.5) > 0.22 + 0.5 * charge_pika * 0.5) continue;
          const pts = zig_pika(home_pika[i], topY_pika, home_pika[i + 1], topY_pika, 6, 9 * K_pika, seed + i);
          along_pika(pts, 3.2 * K_pika, (x, y) => { arc_pika.push(P_pika(IB_pika, x, y, ARC_pika)); core_pika.push(P_pika(IB_pika, x, y, WH_pika)); });
        }
        const ts = t - STRIKE_pika;
        if (ts >= -0.12 && ts < 0.7) {
          const draw = ts < 0 ? (ts + 0.12) / 0.12 : 1, flick = ts > 0.1 && Math.floor(t * 30) % 3 === 2;
          if (!flick) {
            const pts = zig_pika(home_pika[AC_pika] + hz_pika(seed, 2) * 10 * K_pika, -130 * K_pika, home_pika[AC_pika], -18 * K_pika, 9, 16 * K_pika, Math.floor(t * 40));
            const lim = Math.max(1, Math.round(pts.length * draw));
            along_pika(pts.slice(0, lim), 3 * K_pika, (x, y) => { boltO_pika.push(P_pika(IB_pika, x, y, "#ffe600")); core_pika.push(P_pika(IB_pika, x, y, WH_pika)); });
          }
        }
      }
      setV_pika(sp_pika[IB_pika], ".3em", boltO_pika.concat(arc_pika), ".14em", core_pika);
    }
    {
      const tail_pika = [], spark_pika = [];
      if (lvs_pika[KB_pika] >= 0.75 && lvs_pika[UE_pika] >= 0.75 && t >= 3.6 && t < 10.6) {
        const gr = ease_pika(cl_pika((t - 3.6) / 0.8, 0, 1)), th = (0.12 + 0.18 * charge_pika) * Math.sin(t * (3 + 4 * charge_pika)) - 0.12 * charge_pika, rx = home_pika[UE_pika] + 16 * K_pika, ry = 6 * K_pika;
        const rawPts = [[0, 0], [9, -13], [2, -15], [14, -33], [5, -35], [20, -58]];
        const pts = rawPts.map(([x, y]) => { const xx = x * K_pika * gr, yy = y * K_pika * gr; return [rx + xx * Math.cos(th) - yy * Math.sin(th), ry + xx * Math.sin(th) + yy * Math.cos(th)]; });
        let first = true;
        along_pika(pts, 2.6 * K_pika, (x, y) => { tail_pika.push(P_pika(KB_pika, x, y, first && Math.hypot(x - pts[0][0], y - pts[0][1]) < 9 * K_pika ? "#7a4a1e" : Y2_pika)); first = false; });
        along_pika(pts, 2.6 * K_pika, (x, y) => { tail_pika.push(P_pika(KB_pika, x + 1.3, y + 1.3, "#b78a00")); });
      }
      const ts = t - STRIKE_pika;
      if (lvs_pika[KB_pika] >= 0.75 && ts >= 0 && ts < 1.0) for (let q = 0; q < 20; q++) {
        const a = hz_pika(q, 3) * Math.PI * 1.4 - Math.PI / 2, v = (80 + Math.abs(hz_pika(q, 5)) * 160) * K_pika;
        spark_pika.push(P_pika(KB_pika, home_pika[AC_pika] + Math.cos(a) * v * ts, -18 * K_pika + Math.sin(a) * v * ts + 0.5 * 300 * K_pika * ts * ts, q % 3 ? "#ffe600" : q % 2 ? WH_pika : "#ff9f1c"));
      }
      setV_pika(sp_pika[KB_pika], ".16em", spark_pika, ".24em", tail_pika);
    }
    {
      const cheek_pika = [], ring_pika = [];
      if (lvs_pika[CB_pika] >= 0.75 && t >= 3.2 && t < 10.4) {
        const pulse = (t >= 8.6 && t < 10.2) ? 1 + 0.25 * Math.sin((t - 8.6) * 10) : 1, fl = (t >= STRIKE_pika - 0.4 && t < STRIKE_pika + 0.4) ? 1.35 : 1;
        for (const sd of [-1, 1]) {
          const cx = home_pika[AC_pika] + sd * 22 * K_pika, R = 5 * K_pika * pulse * fl * ease_pika(cl_pika((t - 3.2) / 0.5, 0, 1));
          for (let yy = -R; yy <= R + 0.1; yy += 2.2 * K_pika) for (let xx = -R; xx <= R + 0.1; xx += 2.2 * K_pika) if (Math.hypot(xx, yy) <= R) cheek_pika.push(P_pika(CB_pika, cx + xx, cheekY_pika + yy, CHEEK_pika));
          if (charge_pika > 0.3 && Math.floor(t * 20) % 2) for (let a = 0; a < 8; a++) { const an = a / 8 * Math.PI * 2; ring_pika.push(P_pika(CB_pika, cx + Math.cos(an) * (R + 4 * K_pika), cheekY_pika + Math.sin(an) * (R + 4 * K_pika), ARC_pika)); }
        }
        const ts = t - STRIKE_pika;
        if (ts >= 0 && ts < 0.8) for (let k = 0; k < 3; k++) { const R = (ts - k * 0.1) / 0.7 * 110 * K_pika; if (R <= 0) continue; for (let a = 0; a < 18; a++) { const an = a / 18 * Math.PI * 2; ring_pika.push(P_pika(CB_pika, home_pika[AC_pika] + Math.cos(an) * R, gnd_pika + Math.sin(an) * R * 0.3, k % 2 ? WH_pika : "#ffe600")); } }
      }
      setV_pika(sp_pika[CB_pika], ".2em", cheek_pika, ".26em", ring_pika);
    }
    prevT_pika = t;
  };
}

const tick_pika = pikachu_pika(document.querySelector(".pikachu"));
tick_pika();
setInterval(tick_pika, 40);
