// ============================================================
//  GENGAR  (12 second loop)
//   each letter's shadow comes alive and creeps toward the next letter, the shadows gather under the word into a dark mass,
//   Gengar's face emerges (eyes = G, teeth + spikes = A), laughs, and dissolves back into the shadows
// ============================================================

const r_geng = v => Math.round(v * 2) / 2;
const cl_geng = (v, a, b) => Math.max(a, Math.min(b, v));
const ease_geng = u => u * u * (3 - 2 * u);
const hz_geng = (k, s) => { const x = Math.sin(k * 12.9898 + s * 78.233) * 43758.5453; return x - Math.floor(x) - 0.5; };
const SH_geng = (x, y, c) => `${r_geng(x)}px ${r_geng(y)}px 0 ${c}`;
const setV_geng = (el, sa, ta, sb, tb) => { const st = el.style; st.setProperty("--sa", sa); st.setProperty("--ta", ta.length ? ta.join(",") : "none"); st.setProperty("--sb", sb); st.setProperty("--tb", tb.length ? tb.join(",") : "none"); };

function gengar_geng(root) {
  const P1_geng = "#6b3fa0", P2_geng = "#8a5cc4", INK_geng = "#1b0f2e", RED_geng = "#ff3b3b", TEETH_geng = "#f5f1ff";
  const K_geng = 1.2;
  const L_geng = [
    ["G", "Creepster", "400", 37, 1, -3, 0, -1, P1_geng], ["E", "Eater", "400", 34, 0, 3, 0.04, 1, P2_geng], ["N", "'Metal Mania'", "400", 33, 0, -3, 0.04, -1, P1_geng],
    ["G", "'Henny Penny'", "400", 35, 0, 3, 0.04, 1, P2_geng], ["A", "'Jolly Lodger'", "400", 37, 0, -3, 0.04, -1, P1_geng], ["R", "Butcherman", "400", 33, 0, 3, 0.04, 1, P2_geng]
  ];
  const N_geng = 6, HG_geng = 0, EG_geng = 3, TA_geng = 4;
  const row_geng = root.querySelector(".row");
  const sp_geng = L_geng.map(l => {
    const s = document.createElement("span");
    s.textContent = l[0];
    s.setAttribute("data-c", l[0]);
    s.style.cssText += "font-family:Arial,sans-serif;font-size:18px;color:#777";
    row_geng.appendChild(s);
    return s;
  });
  [[HG_geng, "'Bowlby One'"], [EG_geng, "'Bowlby One'"], [TA_geng, "Anton"]].forEach(([i, f]) => { sp_geng[i].style.setProperty("--fa", f); sp_geng[i].style.setProperty("--fb", f); });
  const Z_geng = () => new Array(N_geng).fill(0);
  let hv_geng = Z_geng(), vh_geng = Z_geng(), hy_geng = Z_geng(), gx_geng = Z_geng(), gy_geng = Z_geng(), vgx_geng = Z_geng(), vgy_geng = Z_geng(), natW_geng = Z_geng(), prevT_geng = -1, lastNow_geng = performance.now();
  const resetAll_geng = () => { hv_geng = Z_geng(); vh_geng = Z_geng(); hy_geng = Z_geng(); gx_geng = Z_geng(); gy_geng = Z_geng(); vgx_geng = Z_geng(); vgy_geng = Z_geng(); };

  return function tick_geng() {
    const now = performance.now(), dt = Math.min(0.05, (now - lastNow_geng) / 1000);
    lastNow_geng = now;
    const t = (now / 1000) % 12;
    if (t < prevT_geng) resetAll_geng();
    const g = t < 3 ? t / 3 : t < 10.6 ? 1 : (12 - t) / 1.4;
    sp_geng.forEach((s, i) => {
      if (t < 3.6) { s.style.width = ""; natW_geng[i] = s.offsetWidth; }
      else if (t < 10.6) s.style.width = Math.max(natW_geng[i], 26) + "px";
      else s.style.width = "";
    });
    const home_geng = sp_geng.map((s, i) => s.offsetLeft + s.offsetWidth / 2);
    const cx0_geng = (home_geng[0] + home_geng[N_geng - 1]) / 2, faceY_geng = 62 * K_geng;
    const f_geng = t < 6.2 ? 0 : t < 7.2 ? ease_geng(t - 6.2) : t < 9.6 ? 1 : t < 10.3 ? 1 - ease_geng((t - 9.6) / 0.7) : 0;
    const target_geng = i => {
      const nx = home_geng[Math.min(i + 1, N_geng - 1)] - home_geng[i] || 24 * K_geng;
      if (t < 3.2) return [0, 0];
      if (t < 4.4) return [3 * K_geng * Math.sin(t * 3 + i), 14 * K_geng];
      if (t < 6.4) return [nx * 0.85 + 4 * K_geng * Math.sin(t * 5 + i), 22 * K_geng + 4 * K_geng * Math.sin(t * 4 + i)];
      if (t < 9.6) return [cx0_geng - home_geng[i] + (i - 2.5) * 7 * K_geng, 52 * K_geng];
      if (t < 10.4) return [0, 14 * K_geng];
      return [0, 0];
    };
    const lvs_geng = [];
    sp_geng.forEach((s, i) => {
      const sc = cl_geng((g * 8 - Math.abs(i - 2.5) * 0.9) / 2, 0, 1), lv = Math.round(sc * 4) / 4;
      lvs_geng.push(lv);
      const c = L_geng[i], on = sc >= 0.5, e = s.style, [tx, ty] = target_geng(i);
      vgx_geng[i] += (-70 * (gx_geng[i] - tx) - 7 * vgx_geng[i]) * dt;
      gx_geng[i] += vgx_geng[i] * dt;
      vgy_geng[i] += (-70 * (gy_geng[i] - ty) - 7 * vgy_geng[i]) * dt;
      gy_geng[i] += vgy_geng[i] * dt;
      if (t >= 4.6 && t < 6.4 && i < N_geng - 1 && Math.abs(gx_geng[i] - (home_geng[i + 1] - home_geng[i]) * 0.85) < 4 * K_geng && Math.abs(vh_geng[i + 1]) < 2 && Math.floor(t * 3 + i) % 2 === 0) vh_geng[i + 1] += 60 * K_geng;
      vh_geng[i] += (-140 * hv_geng[i] - 8 * vh_geng[i]) * dt;
      hv_geng[i] += vh_geng[i] * dt;
      const laugh_geng = t >= 8.4 && t < 9.6;
      if (prevT_geng >= 0 && laugh_geng && Math.floor(prevT_geng * 6) !== Math.floor(t * 6)) vh_geng[i] += 140 * K_geng;
      e.fontFamily = on ? `${c[1]},Arial,sans-serif` : "Arial,sans-serif";
      e.fontWeight = on ? c[2] : "";
      e.color = !on ? "#777" : c[8];
      e.fontSize = Math.round(18 + (c[3] - 18) * lv) + "px";
      e.letterSpacing = Math.round(c[4] * lv) + "px";
      e.marginLeft = (c[6] * lv).toFixed(3) + "cm";
      hy_geng[i] = Math.round(c[7] * lv * K_geng + (on ? 3 * K_geng * Math.sin(t * 1.7 + i * 0.9) : 0) - hv_geng[i] * 0.5);
      e.transform = `translateY(${hy_geng[i]}px) skewX(${Math.round(c[5] * lv / 2) * 2}deg)`;
      e.webkitTextStroke = on ? (1.3 * lv).toFixed(1) + "px " + INK_geng : "0";
      const sh_geng = [];
      if (on && lv >= 0.75) {
        for (let a = 0; a < 10; a++) { const an = a / 10 * Math.PI * 2; sh_geng.push(SH_geng(Math.cos(an) * 1.8 * K_geng, Math.sin(an) * 1.8 * K_geng, "rgba(160,110,255,0.4)")); }
        if (t >= 3.2) {
          const dist = Math.hypot(gx_geng[i], gy_geng[i]), n = Math.max(1, Math.round(dist / (3.4 * K_geng))), al = 1 - f_geng * 0.85;
          for (let k = n; k >= 1; k--) { const u = k / n; sh_geng.push(SH_geng(gx_geng[i] * u, gy_geng[i] * u, `rgba(${Math.round(74 - 50 * u)},${Math.round(42 - 28 * u)},${Math.round(122 - 70 * u)},${(al * (0.55 + 0.45 * u)).toFixed(2)})`)); }
        }
      }
      e.textShadow = sh_geng.length ? sh_geng.join(",") : "none";
    });
    const P_geng = (h, x, y, c) => SH_geng(x - home_geng[h], y - hy_geng[h], c);
    {
      const mass_geng = [], eyes_geng = [], teeth_geng = [], spikes_geng = [];
      if (f_geng > 0.02 && lvs_geng[HG_geng] >= 0.75 && lvs_geng[EG_geng] >= 0.75 && lvs_geng[TA_geng] >= 0.75) {
        const R_geng = 40 * K_geng * f_geng, laugh = t >= 8.4 && t < 9.6 ? 0.5 + 0.5 * Math.abs(Math.sin((t - 8.4) * 10)) : 0.35;
        for (let yy = -R_geng * 0.9; yy <= R_geng * 0.9 + 0.1; yy += 3.2 * K_geng) for (let xx = -R_geng; xx <= R_geng + 0.1; xx += 3.4 * K_geng) { const d = Math.hypot(xx / R_geng, yy / (R_geng * 0.9)); if (d <= 1) mass_geng.push(P_geng(HG_geng, cx0_geng + xx, faceY_geng + yy, d > 0.85 ? "#1d1030" : "#2a1744")); }
        for (const sd of [-1, 1]) for (let q = -1; q <= 1; q++) eyes_geng.push(P_geng(EG_geng, cx0_geng + sd * 17 * K_geng * f_geng + q * 3.4 * K_geng * sd, faceY_geng - 6 * K_geng * f_geng - q * 1.6 * K_geng, q ? RED_geng : "#ff8a8a"));
        const W_geng = 32 * K_geng * f_geng, g0_geng = faceY_geng + 10 * K_geng * f_geng, H_geng = (10 + 22 * laugh) * K_geng * f_geng, m_geng = Math.max(4, Math.round(2 * W_geng / 5));
        for (let q = 0; q <= m_geng; q++) { const x = -W_geng + q * (2 * W_geng / m_geng), y = g0_geng + H_geng * (1 - Math.pow(x / W_geng, 2)); teeth_geng.push(P_geng(TA_geng, cx0_geng + x, y, TEETH_geng)); }
        for (let q = 0; q <= m_geng; q += 2) { const x = -W_geng + q * (2 * W_geng / m_geng), y = g0_geng + H_geng * (1 - Math.pow(x / W_geng, 2)); teeth_geng.push(P_geng(TA_geng, cx0_geng + x, y - 7 * K_geng * f_geng, "#d9ccff")); }
        for (const sd of [-1, 1]) for (let q = 0; q < 3; q++) spikes_geng.push(P_geng(TA_geng, cx0_geng + sd * (20 + q * 5) * K_geng * f_geng, faceY_geng - R_geng * 0.9 - q * 5 * K_geng * f_geng - 2 * K_geng, "#3a2160"));
      }
      setV_geng(sp_geng[HG_geng], ".5em", mass_geng, ".1em", []);
      setV_geng(sp_geng[EG_geng], ".1em", [], ".34em", eyes_geng);
      setV_geng(sp_geng[TA_geng], ".26em", teeth_geng.concat(spikes_geng), ".1em", []);
    }
    prevT_geng = t;
  };
}

const tick_geng = gengar_geng(document.querySelector(".gengar"));
tick_geng();
setInterval(tick_geng, 40);
