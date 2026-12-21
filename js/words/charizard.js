// ============================================================
//  CHARIZARD  (12 second loop)  -  ONE design, unlimited movement
//   one font change (plain Arial to Bangers); everything else is spring-driven size / spacing / lean / margin / height
//   wings (the two A's), fire breath + tail flame (A), roar rings (C), embers (R)
// ============================================================

const r_char = v => Math.round(v * 2) / 2;
const cl_char = (v, a, b) => Math.max(a, Math.min(b, v));
const ease_char = u => u * u * (3 - 2 * u);
const hz_char = (k, s) => { const x = Math.sin(k * 12.9898 + s * 78.233) * 43758.5453; return x - Math.floor(x) - 0.5; };
const SH_char = (x, y, c) => `${r_char(x)}px ${r_char(y)}px 0 ${c}`;
const setV_char = (el, sa, ta, sb, tb) => { const st = el.style; st.setProperty("--sa", sa); st.setProperty("--ta", ta.length ? ta.join(",") : "none"); st.setProperty("--sb", sb); st.setProperty("--tb", tb.length ? tb.join(",") : "none"); };

function charizard_char(root) {
  const ORG_char = "#ff7a1a", ORG2_char = "#ff9a3c", EDGE_char = "#4a1500", DRED_char = "#8a1a00", TEAL_char = "#2aa6a0", CREAM_char = "#ffe08a";
  const K_char = 0.8;
  const CH_char = ["C", "H", "A", "R", "I", "Z", "A", "R", "D"];
  const BS_char = [24, 19, 22, 18, 21, 20, 22, 18, 24];
  const N_char = 9, CHD_char = 0, WL_char = 2, ER_char = 3, WR_char = 6;
  const row_char = root.querySelector(".row");
  const sp_char = CH_char.map(ch => {
    const s = document.createElement("span");
    s.textContent = ch;
    s.setAttribute("data-c", ch);
    s.style.cssText += "font-family:Arial,sans-serif;font-size:18px;color:#777";
    row_char.appendChild(s);
    return s;
  });
  [[CHD_char, "'Bowlby One'"], [WL_char, "Anton"], [ER_char, "'Bowlby One'"], [WR_char, "Anton"]].forEach(([i, f]) => { sp_char[i].style.setProperty("--fa", f); sp_char[i].style.setProperty("--fb", f); });
  const Z_char = () => new Array(N_char).fill(0);
  const mk_char = () => [Z_char(), Z_char(), Z_char(), Z_char(), Z_char()];
  let X_char = mk_char(), V_char = mk_char(), started_char = false, hv_char = Z_char(), vh_char = Z_char(), hy_char = Z_char(), prevT_char = -1, lastNow_char = performance.now();
  const resetAll_char = () => { X_char = mk_char(); V_char = mk_char(); started_char = false; hv_char = Z_char(); vh_char = Z_char(); hy_char = Z_char(); };

  return function tick_char() {
    const now = performance.now(), dt = Math.min(0.05, (now - lastNow_char) / 1000);
    lastNow_char = now;
    const t = (now / 1000) % 12;
    if (t < prevT_char) resetAll_char();
    const g = t < 3 ? t / 3 : t < 10.6 ? 1 : (12 - t) / 1.4;
    const crouch_char = t >= 5.2 && t < 5.6 ? ease_char((t - 5.2) / 0.4) : 0;
    const fly_char = t < 5.6 ? 0 : t < 6.0 ? ease_char((t - 5.6) / 0.4) : t < 8.6 ? 1 : t < 9.0 ? 1 - ease_char((t - 8.6) / 0.4) : 0;
    const dive_char = t >= 8.6 && t < 9.2 ? ease_char(cl_char((t - 8.6) / 0.3, 0, 1)) : 0;
    const squash_char = t >= 9.0 && t < 9.35 ? 1 : 0;
    const roar_char = t >= 6.4 && t < 8.6;
    const wing_char = t < 3 ? 0 : t < 4 ? ease_char(t - 3) : t < 9.6 ? 1 : t < 10.2 ? 1 - ease_char((t - 9.6) / 0.6) : 0;
    if (prevT_char >= 0 && prevT_char < 5.6 && t >= 5.6) for (let i = 0; i < N_char; i++) vh_char[i] += 200 * K_char;
    if (prevT_char >= 0 && prevT_char < 9.0 && t >= 9.0) for (let i = 0; i < N_char; i++) vh_char[i] += 130 * K_char;
    const target_char = (p, i) => {
      const w = Math.sin(t * 7 - i * 0.55), idle = Math.sin(t * 1.8 + i * 0.7);
      if (p === 0) return cl_char(BS_char[i] - 3 * crouch_char - 3 * squash_char + (roar_char ? Math.round(Math.sin(t * 14 + i) * 1.2) : 0) + (i === 0 && roar_char ? 2 : 0) + (fly_char ? Math.round(0.8 * w) : 0), 16, 24);
      if (p === 1) return 0.5 * idle + 5.5 * fly_char - 1.5 * crouch_char - 1.8 * dive_char + (roar_char ? 1.2 * Math.sin(t * 10 - i) : 0);
      if (p === 2) return (i % 2 ? 3 : -3) + 2 * idle - 9 * fly_char + 16 * dive_char - 4 * crouch_char + (wing_char > 0 && !fly_char ? 2 * w : 0);
      if (p === 3) return 0.03 + 0.07 * fly_char;
      return 2.2 * Math.sin(t * 5 + i * 0.6) * wing_char * (1 - fly_char) + fly_char * (-16 - 3.5 * w) + 4 * crouch_char + 3 * dive_char - 1;
    };
    const lvs_char = [];
    sp_char.forEach((s, i) => {
      const sc = cl_char((g * 8 - Math.abs(i - 4) * 0.9) / 2, 0, 1), lv = Math.round(sc * 4) / 4;
      lvs_char.push(lv);
      const on = sc >= 0.5, e = s.style;
      vh_char[i] += (-140 * hv_char[i] - 8 * vh_char[i]) * dt;
      hv_char[i] += vh_char[i] * dt;
      for (let p = 0; p < 5; p++) {
        const tg = target_char(p, i), k = p === 4 ? 150 : 110, c = 8;
        if (!started_char) X_char[p][i] = tg;
        V_char[p][i] += (-k * (X_char[p][i] - tg) - c * V_char[p][i]) * dt;
        X_char[p][i] += V_char[p][i] * dt;
      }
      const size = cl_char(X_char[0][i], 16, 24), spc = X_char[1][i], skw = X_char[2][i], mar = cl_char(X_char[3][i], 0, 0.3), lift = X_char[4][i];
      e.fontFamily = on ? "Bangers,Arial,sans-serif" : "Arial,sans-serif";
      e.color = !on ? "#777" : ORG_char;
      e.fontSize = Math.round(18 + (size - 18) * lv) + "px";
      e.letterSpacing = Math.round(spc * lv) + "px";
      e.marginLeft = (mar * lv).toFixed(3) + "cm";
      hy_char[i] = Math.round(lift * lv * K_char - hv_char[i] * 0.5);
      e.transform = `translateY(${hy_char[i]}px) skewX(${Math.round(skw * lv / 2) * 2}deg)`;
      e.webkitTextStroke = on ? (1.1 * lv).toFixed(1) + "px " + EDGE_char : "0";
    });
    if (t > 0.1) started_char = true;
    const home_char = sp_char.map(s => s.offsetLeft + s.offsetWidth / 2);
    const P_char = (h, x, y, c) => SH_char(x - home_char[h], y - hy_char[h], c);
    const mouthX_char = home_char[0] + 9 * K_char, mouthY_char = -2 * K_char + hy_char[0];
    const breath_char = roar_char ? ease_char(cl_char((t - 6.4) / 0.4, 0, 1)) * (t < 8.3 ? 1 : cl_char((8.6 - t) / 0.3, 0, 1)) : 0;
    const flameX_char = ph => mouthX_char + ph * (home_char[N_char - 1] - home_char[0] + 80 * K_char);
    sp_char.forEach((s, i) => {
      const e = s.style;
      const hit = breath_char > 0.3 && Math.abs(flameX_char(((t * 1.6) % 1)) - home_char[i]) < 26 * K_char;
      if (lvs_char[i] >= 0.5 && hit && Math.floor(t * 20 + i) % 2) e.color = CREAM_char;
      const sh_char = [];
      if (lvs_char[i] >= 0.75) {
        const n = Math.round(lvs_char[i] * 6);
        for (let k = 1; k <= n; k++) sh_char.push(SH_char(0.4 * k * K_char, 1.1 * k * K_char + 1.2, k > 3 ? DRED_char : ORG2_char));
      }
      e.textShadow = sh_char.length ? sh_char.join(",") : "none";
    });
    const wingList_char = (host, side) => {
      const o = [], mem = [];
      if (wing_char > 0.02 && lvs_char[host] >= 0.75) {
        const flap = fly_char ? Math.sin(t * 7) * 48 : Math.sin(t * 5) * 30, base = fly_char ? 42 : 62 - 12 * Math.sin(t * 3);
        for (let sd = 0; sd < 5; sd++) {
          const a = (base + flap + (sd - 2) * 13) * Math.PI / 180, len = (14 + sd * 5 + (sd === 4 ? 4 : 0)) * K_char * wing_char;
          for (let d = 3 * K_char; d <= len; d += 3.4 * K_char) {
            const x = home_char[host] + side * Math.cos(a) * d, y = hy_char[host] - 2 * K_char - Math.sin(a) * d;
            o.push(P_char(host, x, y, d > len * 0.75 ? "#ffd0a0" : ORG_char));
            if (d < len * 0.7 && sd < 4) mem.push(P_char(host, x + side * 3.4 * K_char * Math.cos(a + 0.2), y + 2 * K_char, TEAL_char));
          }
        }
      }
      return { o, mem };
    };
    const wl_char = wingList_char(WL_char, -1), wr_char = wingList_char(WR_char, 1);
    const fire_char = [];
    if (breath_char > 0.02 && lvs_char[WL_char] >= 0.75) for (let q = 0; q < 44; q++) {
      const ph = ((t * 1.6 + hz_char(q, 1) + 0.5) % 1), x = flameX_char(ph), spread = ph * 14 * K_char, turb = 2.2 * K_char * Math.sin(t * 14 + q * 1.3), y = mouthY_char - ph * 8 * K_char + hz_char(q, 2) * spread * 2 + turb;
      if (ph <= breath_char + 0.05) fire_char.push(P_char(WL_char, x, y, ph < 0.25 ? "#ffe97a" : ph < 0.55 ? "#ffb02e" : ph < 0.8 ? "#ff5a1f" : "rgba(120,120,120,0.6)"));
    }
    const tail_char = [];
    if (lvs_char[WR_char] >= 0.75 && t >= 3.4 && t < 10.4) {
      const big = 0.45 + 0.55 * (fly_char || roar_char ? 1 : 0.4), H_char = (16 + 8 * Math.sin(t * 9)) * K_char * big;
      for (let q = 0; q < 14; q++) { const ph = ((t * 2.2 + hz_char(q, 3) + 0.5) % 1), x = home_char[N_char - 1] + 14 * K_char + hz_char(q, 4) * 5 * K_char * (1 - ph) + 2 * K_char * Math.sin(t * 10 + q), y = hy_char[N_char - 1] + 3 * K_char - ph * H_char; tail_char.push(P_char(WR_char, x, y, ph < 0.3 ? "#ffe97a" : ph < 0.65 ? "#ff9a2e" : "#ff4a1f")); }
    }
    setV_char(sp_char[WL_char], ".22em", wl_char.o.concat(fire_char), ".2em", wl_char.mem);
    setV_char(sp_char[WR_char], ".22em", wr_char.o, ".2em", wr_char.mem.concat(tail_char));
    const ring_char = [];
    [6.4, 9.0].forEach(t0 => { const a = t - t0; if (lvs_char[CHD_char] >= 0.75 && a >= 0 && a < 0.7) for (let k = 0; k < 3; k++) { const R = (a - k * 0.1) / 0.6 * 70 * K_char; if (R <= 0) continue; for (let q = 0; q < 16; q++) { const an = q / 16 * Math.PI * 2; ring_char.push(P_char(CHD_char, home_char[0] + Math.cos(an) * R, hy_char[0] + Math.sin(an) * R * 0.5, k % 2 ? "#fff0c0" : ORG2_char)); } } });
    setV_char(sp_char[CHD_char], ".22em", ring_char, ".1em", []);
    const emb_char = [];
    if (lvs_char[ER_char] >= 0.75 && (fly_char || roar_char || t < 10.2 && t > 8.6)) for (let q = 0; q < 26; q++) {
      const age = ((t * 0.8 + hz_char(q, 5) + 0.5) % 1), x = home_char[0] + (home_char[N_char - 1] - home_char[0]) * (hz_char(q, 6) + 0.5) + 8 * K_char * Math.sin(t * 3 + q), y = -10 * K_char + hy_char[2] * 0.5 + age * 60 * K_char + age * age * 20 * K_char;
      emb_char.push(P_char(ER_char, x, y, age < 0.4 ? "#ffb02e" : age < 0.75 ? "#ff5a1f" : "rgba(90,40,20,0.6)"));
    }
    setV_char(sp_char[ER_char], ".14em", emb_char, ".1em", []);
    prevT_char = t;
  };
}

const tick_char = charizard_char(document.querySelector(".charizard"));
tick_char();
setInterval(tick_char, 40);
