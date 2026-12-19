// ============================================================
//  HULK - arms made from stacked shadows of the H and K letters
//  12 second loop:
//   0-3s      letters power up (gray -> green)
//   3-4s      arms grow out of the H and K, fists raised
//   4-4.9s    wind-up, letters rumble
//   5.25s     smash 1  (shake, shockwave, cracks, rocks, dust)
//   5.8-7.2s  arms rise again
//   7.55s     smash 2  (harder: cracks grow longer)
//   9.6-10.4s arms retract, everything fades, loop restarts
// ============================================================
const rr_hulk = v => Math.round(v * 2) / 2;
const clamp_hulk = (v, a, b) => Math.max(a, Math.min(b, v));
const ease_hulk = u => u * u * (3 - 2 * u);
const hz_hulk = (k, s) => { const x = Math.sin(k * 12.9898 + s * 78.233) * 43758.5453; return x - Math.floor(x) - 0.5; };

// ---------- COLORS ----------
const GR_hulk = "#3fae2a", GL_hulk = "#58c13d", OUT_hulk = "#0f3d12", PU_hulk = "#5b2a86";

// 3D slab + green rage glow
const slabG_hulk = (k, c) => (l, gl) => {
  const n = Math.round(k * l), a = [];
  for (let i = 1; i <= n; i++) a.push(`${i}px ${i}px 0 ${c}`);
  if (gl > 0.05) a.push(`0 0 ${Math.round(18 * gl)}px rgba(63,174,42,.6)`);
  return a.join(",");
};

// ---------- LETTER RECIPES ----------
// [char, font, size, spacing, skew, margin(cm), lift, color, outline, shadow fn]
// H and K have skew 0 so their stacked-copy arms line up cleanly
const L_hulk = [
  ["H", "Bowlby One",   78, 0,  0, 0,     -2, GR_hulk, OUT_hulk, slabG_hulk(5, PU_hulk)],
  ["U", "Luckiest Guy", 58, 0,  4, 0.03,   3, GL_hulk, OUT_hulk, slabG_hulk(4, PU_hulk)],
  ["L", "Anton",        62, 0, -4, 0.03,  -3, GL_hulk, OUT_hulk, slabG_hulk(4, PU_hulk)],
  ["K", "Bangers",      80, 0,  0, 0.03,   2, GR_hulk, OUT_hulk, slabG_hulk(5, PU_hulk)]
];
const ARMS_hulk = [[0, -1], [3, 1]];       // [letter index, side]: H reaches left, K reaches right
const ARM_hulk = 50;                       // length of each arm segment
const HITS_hulk = [5.25, 7.55];            // moments the fists land

const stage_hulk = document.getElementById("canvas-hulk");
const w_hulk = document.createElement("div");
w_hulk.id = "w";
stage_hulk.appendChild(w_hulk);

const ruler_hulk = document.createElement("span"); ruler_hulk.className = "ruler"; w_hulk.appendChild(ruler_hulk);
const sp_hulk = L_hulk.map((l, i) => {
  const s = document.createElement("span");
  s.textContent = l[0];
  if (i === 0 || i === 3) { s.className = "arm"; s.setAttribute("data-c", l[0]); }
  s.style.cssText = "font-family:Arial,sans-serif;font-size:18px;color:#777";
  w_hulk.appendChild(s);
  return s;
});
const host_hulk = document.createElement("span"); host_hulk.className = "host"; w_hulk.appendChild(host_hulk);

// Add CSS styles for HULK
const style_hulk = document.createElement("style");
style_hulk.textContent = `
  #canvas-hulk { position: relative; height: 100%; display: flex; align-items: center; justify-content: center; overflow: hidden; }
  #w { position: relative; z-index: 1; display: flex; align-items: baseline; white-space: nowrap; margin-top: 10px; }
  #w span { display: inline-block; line-height: 1; }
  #w .ruler { width: 0; height: 0; }
  #w .arm { position: relative; }
  #w .arm::before, #w .arm::after {
    content: attr(data-c); position: absolute; left: 50%; top: 50%;
    transform: translate(-50%, -50%);
    line-height: 1; letter-spacing: 0; color: transparent; -webkit-text-stroke: 0;
    pointer-events: none; user-select: none;
  }
  #w .arm::before { font-size: 1.22em; text-shadow: var(--a1, none); }
  #w .arm::after  { font-size: 1.55em; text-shadow: var(--a2, none); }
  #w .host { position: absolute; left: 0; top: 0; width: 0; height: 0; }
  #w .host::after, #w .host::before {
    content: "\2022"; position: absolute; left: 0; top: 0; transform: translate(-50%, -50%);
    line-height: 1; letter-spacing: 0; color: transparent; -webkit-text-stroke: 0;
    pointer-events: none; user-select: none; font-family: Arial, sans-serif;
  }
  #w .host::after  { font-size: 14px; text-shadow: var(--sh, none); }
  #w .host::before { font-size: 26px; text-shadow: var(--sh2, none); }
`;
document.head.appendChild(style_hulk);

// fixed jagged crack paths (offsets from the impact point)
const CRACKS_hulk = [];
[[-1, 0.18], [-1, 0.7], [1, 0.18], [1, 0.7]].forEach(([dir, ang], m) => {
  const pts = []; let jy = 0;
  for (let j = 0; j < 28; j++) {
    const s = j * 5; jy += hz_hulk(j, m + 3) * 5;
    pts.push([dir * Math.cos(ang) * s + hz_hulk(j, m + 9) * 3, Math.sin(ang) * s * 0.55 + jy * 0.5]);
  }
  CRACKS_hulk.push(pts);
});

// ---------- ARM MATHS ----------
// two-bone arm: shoulder S -> elbow E -> fist F
function ik_hulk(S, F, L1, side) {
  let dx = F.x - S.x, dy = F.y - S.y, d = Math.hypot(dx, dy);
  const maxd = 2 * L1 - 0.5;
  if (d > maxd) { dx *= maxd / d; dy *= maxd / d; d = maxd; F = { x: S.x + dx, y: S.y + dy }; }
  if (d < 1) return { E: { x: S.x, y: S.y - L1 }, F };
  const a = d / 2, h = Math.sqrt(Math.max(0, L1 * L1 - a * a));
  const mx = S.x + dx / 2, my = S.y + dy / 2, nx = -dy / d, ny = dx / d;
  const c1 = { x: mx + nx * h, y: my + ny * h }, c2 = { x: mx - nx * h, y: my - ny * h };
  const sc = c => side * c.x * 0.6 - c.y;
  return { E: sc(c1) >= sc(c2) ? c1 : c2, F };
}
// p = 1: fist raised overhead,  p = 0: fist on the ground
function pose_hulk(side, lf, p, fs, groundRel) {
  const L1 = ARM_hulk * lf;
  const up = { x: side * 12,            y: -2 * L1 * 0.9 };
  const dn = { x: side * 2 * L1 * 0.9,  y: groundRel - 0.36 * 1.55 * fs + 2 };
  const F0 = { x: up.x + (dn.x - up.x) * (1 - p), y: up.y + (dn.y - up.y) * (1 - p) };
  return ik_hulk({ x: 0, y: 0 }, F0, L1, side);
}
const SH_hulk = (x, y, c) => `${rr_hulk(x)}px ${rr_hulk(y)}px 0 ${c}`;
const OFF_hulk = [[2, 0], [-2, 0], [0, 2], [0, -2]];
// copies of the letter strung along a line (top copy first), then a dark outline underneath
function strand_hulk(A, B, colFn, topCol, step) {
  const d = Math.hypot(B.x - A.x, B.y - A.y), n = Math.max(1, Math.round(d / step));
  const main = [], out = [];
  for (let k = n; k >= 0; k--) {
    const q = k / n, x = A.x + (B.x - A.x) * q, y = A.y + (B.y - A.y) * q;
    main.push(SH_hulk(x, y, (k === n && topCol) ? topCol : colFn(q)));
    if (k % 2 === 0) OFF_hulk.forEach(o => out.push(SH_hulk(x + o[0], y + o[1], OUT_hulk)));
  }
  return main.concat(out);
}
const fmt_hulk = a => a.map(p => `${rr_hulk(p[0])}px ${rr_hulk(p[1])}px 0 ${p[2]}`).join(",");

// ---------- ONE FRAME ----------
function tick_hulk() {
  const t = (performance.now() / 1000) % 12;
  const g  = t < 3 ? t / 3 : t < 10.5 ? 1 : (12 - t) / 1.5;
  const lf = t < 3 ? 0 : t < 4 ? ease_hulk(t - 3) : t < 9.6 ? 1 : t < 10.4 ? 1 - ease_hulk((t - 9.6) / 0.8) : 0;

  let p = 1;
  if (t < 4.9) p = 1;
  else if (t < 5.25) p = 1 - Math.pow((t - 4.9) / 0.35, 2);
  else if (t < 5.8)  p = 0;
  else if (t < 7.0)  p = ease_hulk((t - 5.8) / 1.2);
  else if (t < 7.25) p = 1;
  else if (t < 7.55) p = 1 - Math.pow((t - 7.25) / 0.3, 2);
  else p = 0;

  let amp = 0;
  HITS_hulk.forEach(ti => { if (t >= ti) amp += 7 * Math.exp(-(t - ti) * 1.5); });
  if ((t >= 4 && t < 4.9) || (t >= 5.8 && t < 7.25)) amp += 1.2;
  const rage = (t >= 3.5 && t < 5.25) || (t >= 5.8 && t < 7.55) ? 1 : 0;
  const base = ruler_hulk.offsetTop, groundY = base + 14;

  const lvs = [], tys = [];
  L_hulk.forEach((c, i) => {
    const d = Math.min(i, 3 - i);
    const s = clamp_hulk((g * 4 - d) / 3, 0, 1);
    const lv = Math.round(s * 4) / 4;
    lvs.push(lv);
    const on = s >= 0.5;
    const el = sp_hulk[i].style;
    const ty = Math.round(amp * Math.sin(t * 55 + i * 2.3));
    tys.push(ty);
    const rot = (amp * 0.12 * Math.sin(t * 43 + i * 1.7)).toFixed(2);
    el.fontFamily = on ? `'${c[1]}',Arial,sans-serif` : "Arial,sans-serif";
    el.color = on ? c[7] : "#777";
    el.fontSize = Math.round(18 + (c[2] - 18) * lv) + "px";
    el.letterSpacing = Math.round(c[3] * lv) + "px";
    el.marginLeft = (c[5] * lv).toFixed(3) + "cm";
    el.transform = `translateY(${Math.round(c[6] * lv) + ty}px) skewX(${Math.round(c[4] * lv / 2) * 2}deg) rotate(${rot}deg)`;
    el.webkitTextStroke = on ? (2 * lv).toFixed(1) + "px " + c[8] : "0";
    el.textShadow = on ? c[9](lv, rage * lv) : "none";
  });

  const imps = [];
  ARMS_hulk.forEach(([i, side]) => {
    const el = sp_hulk[i];
    const fs = Math.round(18 + (L_hulk[i][2] - 18) * lvs[i]);
    const cx = el.offsetLeft + el.offsetWidth / 2, cy = el.offsetTop + el.offsetHeight / 2;
    const groundRel = groundY - cy;
    const fd = pose_hulk(side, 1, 0, fs, groundRel).F;
    imps.push({ x: cx + fd.x, side, i });
    if (lvs[i] < 0.75 || lf < 0.05) { el.style.setProperty("--a1", "none"); el.style.setProperty("--a2", "none"); return; }
    const { E, F } = pose_hulk(side, lf, p, fs, groundRel);
    const S = { x: 0, y: 0 };
    const upper = strand_hulk(S, E, q => q < 0.5 ? "#2a7d1e" : GR_hulk, null, 3);
    const fore  = strand_hulk(E, F, q => "#4cbd35", "#5fd044", 3);
    const fist = [], fo = [];
    [[0, 0], [-2, 2], [2, 2], [0, 4]].forEach((o, k) => fist.push(SH_hulk(F.x + o[0], F.y + o[1], k === 0 ? "#7ee05d" : "#4cbd35")));
    [[3, 0], [-3, 0], [0, 3], [0, -3], [4, 4], [-4, 4]].forEach(o => fo.push(SH_hulk(F.x + o[0], F.y + 2 + o[1], OUT_hulk)));
    const slab = L_hulk[i][9](lvs[i], rage * lvs[i]);
    el.style.textShadow = upper.concat(slab ? [slab] : []).join(",");
    el.style.setProperty("--a1", fore.join(","));
    el.style.setProperty("--a2", fist.concat(fo).join(","));
  });

  const big = [], small = [];
  const x0 = sp_hulk[0].offsetLeft - 90, x1 = sp_hulk[3].offsetLeft + sp_hulk[3].offsetWidth + 90;
  if (lvs[0] >= 0.5) for (let x = x0; x <= x1; x += 9) small.push([x, groundY + 3 + (Math.floor(x / 9) % 2) * 5, "#e3e3e3"]);
  if (lvs[0] >= 0.75 && lvs[3] >= 0.75) {
    const fade = t < 9.6 ? 1 : t < 10.4 ? 1 - (t - 9.6) / 0.8 : 0;
    HITS_hulk.forEach((ti, hi) => {
      if (t < ti || fade <= 0) return;
      const ts = t - ti;
      imps.forEach((im, ii) => {
        const ix = im.x;
        const lenMax = (hi === 0 ? 0.55 : 1) * 150 * ease_hulk(clamp_hulk(ts / 0.4, 0, 1)) * fade;
        const lenOld = hi === 1 ? 0.55 * 150 * fade : 0;
        const cl = Math.max(lenMax, lenOld);
        CRACKS_hulk.forEach(pts => pts.forEach(([px, py], j) => {
          if (j * 5 > cl) return;
          small.push([ix + px, groundY + 4 + py, j % 7 === 3 ? "#6b5a40" : "#2b2b2b"]);
        }));
        const tr = ts / 0.8;
        if (tr < 1) for (let k = 0; k < 26; k++) {
          const a = k / 26 * Math.PI * 2;
          small.push([ix + Math.cos(a) * 140 * tr, groundY + 4 + Math.sin(a) * 140 * tr * 0.16, `rgba(120,100,70,${(0.55 * (1 - tr)).toFixed(2)})`]);
        }
        for (let k = 0; k < 14; k++) {
          const a = (0.2 + 0.6 * (hz_hulk(k + ii * 5, hi + 1) + 0.5)) * Math.PI;
          const dir = hz_hulk(k + ii * 3, hi + 7) > 0 ? 1 : -1;
          const v = 70 + 80 * (hz_hulk(k, hi + 2) + 0.5);
          const dxp = dir * Math.abs(Math.cos(a)) * v * ts, dyp = -Math.sin(a) * v * ts + 0.5 * 260 * ts * ts;
          let py = groundY - 2 + dyp;
          const ground = groundY + 2 + (hz_hulk(k, hi + 4) + 0.5) * 14;
          if (py > ground) py = ground;
          if (ts < 4) small.push([ix + dxp, py, k % 3 === 0 ? "#4a4a4a" : k % 3 === 1 ? "#8a7a5a" : "#6b6b6b"]);
        }
        const te = clamp_hulk(ts / 1.6, 0, 1);
        if (te < 1) for (let k = 0; k < 10; k++) {
          const dir = k < 5 ? -1 : 1;
          big.push([ix + dir * (18 + (k % 5) * 14) * ease_hulk(te), groundY - 4 - (k % 3) * 5 * te, `rgba(150,130,100,${(0.26 * (1 - te)).toFixed(2)})`]);
        }
      });
    });
    if (lf > 0.9) ARMS_hulk.forEach(([i, side]) => {
      const el = sp_hulk[i];
      const fs = Math.round(18 + (L_hulk[i][2] - 18) * lvs[i]);
      const cx = el.offsetLeft + el.offsetWidth / 2, cy = el.offsetTop + el.offsetHeight / 2 + tys[i];
      const { E, F } = pose_hulk(side, lf, p, fs, groundY - (el.offsetTop + el.offsetHeight / 2));
      for (let k = -1.5; k <= 1.5; k++) small.push([cx + F.x + k * 6, cy + F.y + 0.14 * 1.55 * fs, OUT_hulk]);
      for (let q = 0.25; q <= 0.8; q += 0.11) small.push([cx + E.x + (F.x - E.x) * q + 3 * side, cy + E.y + (F.y - E.y) * q - 4, "#1f6b16"]);
    });
  }
  host_hulk.style.setProperty("--sh2", big.length ? fmt_hulk(big) : "none");
  host_hulk.style.setProperty("--sh",  small.length ? fmt_hulk(small) : "none");
}
setInterval(tick_hulk, 40);
tick_hulk();
  host_hulk.style.setProperty("--sh2", big.length ? fmt_hulk(big) : "none");
  host_hulk.style.setProperty("--sh",  small.length ? fmt_hulk(small) : "none");
}
setInterval(tick_hulk, 40);
tick_hulk();
