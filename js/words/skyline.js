// ============================================================
//  SKYLINE - towers with windows, sway, earthquake collapse, rebuild
//  11 second loop
// ============================================================
const T_skyline = 11;
const GY_skyline = 100;
const EPI_skyline = 3;
const clamp_skyline = (v, a, b) => Math.max(a, Math.min(b, v));
const ease_skyline = u => u * u * (3 - 2 * u);
const outBack_skyline = u => { const c1 = 1.70158, c3 = c1 + 1; return 1 + c3 * Math.pow(u - 1, 3) + c1 * Math.pow(u - 1, 2); };
const hz_skyline = (k, s) => { const x = Math.sin(k * 12.9898 + s * 78.233) * 43758.5453; return x - Math.floor(x) - 0.5; };

// [char, font, weight, size, restSkew, tower height, window columns]
const L_skyline = [
  ['S', 'Bowlby One',            400, 74, -3, 170, 3],
  ['K', 'Anton',                 400, 84,  3, 205, 3],
  ['Y', 'Alfa Slab One',         400, 68, -2, 110, 3],
  ['L', 'Bangers',               400, 86,  4, 175, 2],
  ['I', 'Rubik Mono One',        400, 66, -3, 235, 1],
  ['N', 'Luckiest Guy',          400, 72,  3, 130, 3],
  ['E', 'Big Shoulders Display', 900, 92, -2, 160, 3]
];
const COLS_skyline = { 1: [0.5], 2: [0.3, 0.7], 3: [0.22, 0.5, 0.78] };

const c0_skyline = [35, 43, 61], c1_skyline = [96, 110, 145];
const LUT_skyline = [];
for (let q = 0; q < 64; q++) {
  const f = q / 63;
  LUT_skyline.push('rgb(' + Math.round(c0_skyline[0] + (c1_skyline[0] - c0_skyline[0]) * f) + ',' + Math.round(c0_skyline[1] + (c1_skyline[1] - c0_skyline[1]) * f) + ',' + Math.round(c0_skyline[2] + (c1_skyline[2] - c0_skyline[2]) * f) + ')');
}
const ROOF_skyline = '#ff5a36', WIN_ON_skyline = '#ffd24a', WIN_OFF_skyline = '#1a2030';

const stage_skyline = document.getElementById("canvas-skyline");
if (stage_skyline) {
  stage_skyline.style.height = "400px";
  stage_skyline.style.position = "relative";
  stage_skyline.style.background = "#ffffff";
  stage_skyline.style.borderRadius = "8px";
  stage_skyline.style.overflow = "hidden";
  stage_skyline.style.display = "flex";
  stage_skyline.style.alignItems = "flex-end";
  stage_skyline.style.justifyContent = "center";
  stage_skyline.style.paddingBottom = "70px";
  stage_skyline.style.boxSizing = "border-box";

  const w_skyline = document.createElement("div");
  w_skyline.id = "w";
  w_skyline.style.cssText = "position:relative; display:flex; align-items:baseline; height:100px; color:#111;";
  stage_skyline.appendChild(w_skyline);

  const strut_skyline = document.createElement('span');
  strut_skyline.style.cssText = 'display:block;width:0;height:' + GY_skyline + 'px;';
  w_skyline.appendChild(strut_skyline);

  const sp_skyline = L_skyline.map((c) => {
    const s = document.createElement('span');
    s.textContent = c[0];
    s.style.cssText = 'display:inline-block;line-height:0;white-space:nowrap;font-family:Arial,sans-serif;font-size:20px;color:#888;';
    w_skyline.appendChild(s);
    return s;
  });

  const ground_skyline = document.createElement('div');
  ground_skyline.style.cssText = 'position:absolute;left:-70px;right:-70px;top:' + GY_skyline + 'px;height:3px;background:#111;';
  w_skyline.appendChild(ground_skyline);

  const host_skyline = document.createElement('div');
  host_skyline.style.cssText = 'position:absolute;left:0;top:0;width:3px;height:3px;pointer-events:none;';
  w_skyline.appendChild(host_skyline);

  const CR_skyline = [];
  [[-1, 0.2], [-1, 0.75], [1, 0.2], [1, 0.75], [-1, 1.2], [1, 1.2]].forEach(([dir, ang], m) => {
    const pts = []; let jy = 0;
    for (let j = 0; j < 32; j++) {
      const s = j * 5; jy += hz_skyline(j, m + 3) * 4;
      pts.push([dir * Math.cos(ang) * s + hz_skyline(j, m + 9) * 3, Math.sin(ang) * s * 0.6 + jy * 0.4]);
    }
    CR_skyline.push(pts);
  });

  const fmt_skyline = a => a.map(p => (Math.round(p[0] * 2) / 2) + 'px ' + (Math.round(p[1] * 2) / 2) + 'px 0 ' + (p[3] || 0) + 'px ' + p[2]).join(',');

  function tick_skyline() {
    const t = (performance.now() / 1000) % T_skyline;
    const rs = t < 10 ? 1 : 1 - ease_skyline((t - 10) / 0.9);

    let amp = 0;
    if (t >= 5.0 && t < 6.6) amp += 0.7;
    if (t >= 5.4) amp += 3 * Math.exp(-(t - 5.4) * 4);
    if (t >= 6.6) amp += 6 * Math.exp(-(t - 6.6) * 2.2);
    amp *= rs;
    const swayAmp = clamp_skyline((t - 3.8) / 0.8, 0, 1) * (t < 6.6 ? 1 : 0) * 5;

    const dots = [];
    const info = [];

    L_skyline.forEach((c, i) => {
      const el = sp_skyline[i].style;
      const act = clamp_skyline((t - (1.2 + 0.25 * i)) / 1.2, 0, 1) * rs;
      const on = act >= 0.5;
      const d = Math.abs(i - EPI_skyline);
      const tc = 6.6 + 0.14 * d, tr = 8.0 + 0.18 * i;

      let hf;
      if (t < tc) hf = outBack_skyline(clamp_skyline((t - (2.0 + 0.25 * i)) / 1.4, 0, 1));
      else if (t < tr) hf = 1 - ease_skyline(clamp_skyline((t - tc) / 0.55, 0, 1));
      else hf = outBack_skyline(clamp_skyline((t - tr) / 0.9, 0, 1));
      hf = Math.max(0, hf * rs);

      const sway = swayAmp * Math.sin(t * 3 + i * 0.9);
      const side = i < EPI_skyline ? -1 : 1;
      const kickC = t >= tc ? 20 * side * Math.sin((t - tc) * 34) * Math.exp(-(t - tc) * 4.5) : 0;
      const kickR = t >= tr ? 9 * Math.sin((t - tr) * 30) * Math.exp(-(t - tr) * 6) : 0;
      const kickT = t >= 5.4 ? 6 * Math.sin((t - 5.4) * 40) * Math.exp(-(t - 5.4) * 6) : 0;
      const skew = c[4] * act + sway + kickC + kickR + kickT;
      const tx = amp * Math.sin(t * 55 + i * 2.1), ty = amp * 0.5 * Math.sin(t * 47 + i * 1.3);

      const fs = Math.round(20 + (c[3] - 20) * act);
      el.fontFamily = on ? "'" + c[1] + "',Arial,sans-serif" : 'Arial,sans-serif';
      el.fontWeight = on ? c[2] : 400;
      el.color = on ? '#ffffff' : '#888888';
      el.fontSize = fs + 'px';
      el.letterSpacing = on ? '-4px' : '0px';
      el.webkitTextStroke = on ? (2 * act).toFixed(1) + 'px #111' : '0';
      el.transform = 'translate(' + tx.toFixed(1) + 'px,' + ty.toFixed(1) + 'px) skewX(' + skew.toFixed(1) + 'deg)';

      const n = on ? Math.round(c[5] * hf / 3) : 0;
      const sh = [];
      for (let k = 1; k <= n; k++) {
        const col = k > n - 2 ? ROOF_skyline : LUT_skyline[Math.min(63, Math.floor(k / n * 63))];
        sh.push('0px ' + (-3 * k) + 'px 0 ' + col);
      }
      el.textShadow = sh.length ? sh.join(',') : 'none';

      const L0 = sp_skyline[i].offsetLeft, W0 = sp_skyline[i].offsetWidth;
      info.push({ cx: L0 + W0 / 2, fs, tc, tr, on, hf, skew, tx });

      if (on && hf > 0.15) {
        const bodyTop = GY_skyline - fs * 0.9 - 8;
        const maxRows = Math.floor((c[5] * hf - 10) / 14);
        const oy = GY_skyline - 0.42 * fs, tn = Math.tan(skew * Math.PI / 180);
        const lp = t < tc ? clamp_skyline((t - (2.4 + 0.2 * i)) / 1.8, 0, 1) : (t >= tr ? clamp_skyline((t - (tr + 0.6)) / 1.2, 0, 1) : 0);
        const rumble = t >= 5.0 && t < 6.6;
        const cols = COLS_skyline[c[6]];
        for (let r = 0; r < maxRows; r++) {
          const y = bodyTop - r * 14 - 3;
          const dx = tn * (y - oy) + tx;
          cols.forEach((cf, ci) => {
            const x = L0 + W0 * cf - 1.5 + dx;
            const h = hz_skyline(i * 131 + r * 17 + ci * 5, rumble ? Math.floor(t * 18) : Math.floor(t * 2));
            const lit = (r / Math.max(1, maxRows)) < lp && h > (rumble ? 0.05 : -0.15);
            dots.push([x, y, lit ? WIN_ON_skyline : WIN_OFF_skyline, 0]);
          });
        }
      }
    });

    const dust = [], deb = [], crk = [];
    const ex = info[EPI_skyline].cx;

    [5.4, 6.6].forEach((ti, hi) => {
      if (t < ti) return;
      const ts = t - ti, tr2 = ts / 0.9;
      if (tr2 < 1) for (let k = 0; k < 26; k++) {
        const a = k / 26 * Math.PI * 2, R = (hi ? 190 : 100) * tr2;
        dust.push([ex + Math.cos(a) * R, GY_skyline - 2 + Math.sin(a) * R * 0.16, 'rgba(90,90,105,' + (0.4 * (1 - tr2)).toFixed(2) + ')', 1]);
      }
    });

    const cl = Math.max(ease_skyline(clamp_skyline((t - 5.4) / 0.35, 0, 1)) * 70, ease_skyline(clamp_skyline((t - 6.6) / 0.45, 0, 1)) * 160) * rs;
    if (cl > 0) CR_skyline.forEach(pts => pts.forEach(([px, py], j) => {
      if (j * 5 > cl) return;
      crk.push([ex + px, GY_skyline + 3 + Math.max(0, py), '#111', 0]);
    }));

    info.forEach((f, i) => {
      if (!f.on || t < f.tc || t > 10.3) return;
      const ts = t - f.tc;
      const te = clamp_skyline(ts / 1.6, 0, 1);
      if (te < 1) for (let k = 0; k < 8; k++) {
        const dir = k < 4 ? -1 : 1;
        dust.push([f.cx + dir * (10 + (k % 4) * 15) * ease_skyline(te), GY_skyline - 4 - (k % 3) * 8 * te, 'rgba(120,120,135,' + (0.3 * (1 - te)).toFixed(2) + ')', 5]);
      }
      const roofY = GY_skyline - f.fs * 0.9 - L_skyline[i][5];
      for (let k = 0; k < 5; k++) {
        const s0 = ts - 0.05;
        if (s0 < 0) continue;
        const vx = hz_skyline(k + i * 7, 3) * 180 + (i - EPI_skyline) * 25;
        const vy = -120 + hz_skyline(k + i * 5, 5) * 140;
        const x = f.cx + vx * Math.min(s0, 1.0);
        let y = roofY + vy * s0 + 0.5 * 420 * s0 * s0;
        if (y > GY_skyline - 2) y = GY_skyline - 2 + (hz_skyline(k, i) + 0.5) * 2;
        deb.push([x, y, k % 2 ? ROOF_skyline : '#232b3d', 0]);
      }
    });

    host_skyline.style.boxShadow = fmt_skyline(dust.concat(crk, dots, deb)) || 'none';
  }

  setInterval(tick_skyline, 40);
  tick_skyline();
}
