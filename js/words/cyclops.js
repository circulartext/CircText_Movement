// ============================================================
//  CYCLOPS - eye beam + flying letters + slow-motion explosions
//  26 second loop
// ============================================================
const T_cyclops = 26;
const rr_cyclops = v => Math.round(v * 2) / 2;
const clamp_cyclops = (v, a, b) => Math.max(a, Math.min(b, v));
const ease_cyclops = u => u * u * (3 - 2 * u);
const backOut_cyclops = u => { const c1 = 1.70158, c3 = c1 + 1; return 1 + c3 * Math.pow(u - 1, 3) + c1 * Math.pow(u - 1, 2); };
const hz_cyclops = (k, s) => { const x = Math.sin(k * 12.9898 + s * 78.233) * 43758.5453; return x - Math.floor(x) - 0.5; };
const rgb_cyclops = h => [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)].join(",");
const slab_cyclops = (k, c) => l => { const n = Math.round(k * l), a = []; for (let i = 1; i <= n; i++) a.push(`${i}px ${i}px 0 ${c}`); return a.join(","); };

const BL_cyclops = "#1f4fd8", GD_cyclops = "#ffd21f", NV_cyclops = "#0a1a4a", BS_cyclops = "#1b2f8a", YS_cyclops = "#f2c200";

const L_cyclops = [
  ["C", "Bangers",       58, 0, -4, 0,    -3, BL_cyclops, NV_cyclops, slab_cyclops(4, YS_cyclops)],
  ["Y", "Luckiest Guy",  52, 0,  5, 0.02,  4, GD_cyclops, NV_cyclops, slab_cyclops(4, BS_cyclops)],
  ["C", "Bowlby One",    46, 0, -5, 0.02, -4, BL_cyclops, NV_cyclops, slab_cyclops(4, YS_cyclops)],
  ["L", "Anton",         58, 0,  6, 0.02,  3, GD_cyclops, NV_cyclops, slab_cyclops(4, BS_cyclops)],
  ["O", "Poppins",       78, 0,  0, 0.03,  0, BL_cyclops, NV_cyclops, slab_cyclops(3, YS_cyclops)],
  ["P", "Bungee",        48, 0, -5, 0.03, -3, GD_cyclops, NV_cyclops, slab_cyclops(4, BS_cyclops)],
  ["S", "Black Ops One", 52, 0, -6, 0.03,  2, BL_cyclops, NV_cyclops, slab_cyclops(4, YS_cyclops)]
];

const IO_cyclops = 4;
const RIGHT_cyclops = [5, 6], LEFT_cyclops = [3, 2, 1, 0];
const RET_cyclops = { 0: 18.6, 1: 18.9, 2: 19.2, 3: 19.5, 6: 19.8, 5: 20.1 };
const RETDUR_cyclops = 1.2, FAR_cyclops = 3.5, GRAV_cyclops = 70;

const stage_cyclops = document.getElementById("canvas-cyclops");
if (stage_cyclops) {
  stage_cyclops.style.height = "340px";
  stage_cyclops.style.position = "relative";
  stage_cyclops.style.background = "#ffffff";
  stage_cyclops.style.borderRadius = "12px";
  stage_cyclops.style.display = "flex";
  stage_cyclops.style.alignItems = "center";
  stage_cyclops.style.justifyContent = "center";
  stage_cyclops.style.overflow = "hidden";

  const w_cyclops = document.createElement("div");
  w_cyclops.id = "w";
  stage_cyclops.appendChild(w_cyclops);

  // background dots
  (function () {
    const d = [];
    for (let gy = 0; gy < 8; gy++) for (let gx = 0; gx < 14; gx++) {
      const x = gx * 13 + (gy % 2 ? 6 : 0), y = gy * 11;
      const a = Math.max(0, 0.32 - (gx + gy * 1.2) * 0.022);
      if (a > 0.02) d.push(`${x + 6}px ${y + 6}px 0 rgba(31,79,216,${a.toFixed(2)})`);
    }
    stage_cyclops.style.setProperty("--dots", d.join(","));
  })();

  const sp_cyclops = L_cyclops.map((l, i) => {
    const s = document.createElement("span");
    s.textContent = l[0];
    if (i === IO_cyclops) s.className = "o";
    s.style.cssText = "font-family:Arial,sans-serif;font-size:18px;color:#777";
    w_cyclops.appendChild(s);
    return s;
  });

  const host_cyclops = document.createElement("span");
  host_cyclops.className = "host o";
  w_cyclops.appendChild(host_cyclops);
  host_cyclops.style.position = "absolute";

  function disk_cyclops(R, colFn) {
    const o = [];
    for (let rho = 0; rho <= R; rho += 3) {
      const n = rho < 1 ? 1 : Math.max(6, Math.round(2 * Math.PI * rho / 3));
      for (let k = 0; k < n; k++) {
        const a = k / n * Math.PI * 2 + rho * 0.7;
        o.push([rho * Math.cos(a), rho * Math.sin(a), colFn(rho / R, k, rho)]);
      }
    }
    return o;
  }
  const fmt_cyclops = (arr, ox, oy) => arr.map(p => `${rr_cyclops(p[0] + ox)}px ${rr_cyclops(p[1] + oy)}px 0 ${p[2]}`);

  const fly_cyclops = j => {
    const dir = (j > IO_cyclops) ? 1 : -1;
    return { dir, vx: dir * (150 + 70 * (hz_cyclops(j, 1) + 0.5)), vy: -(70 + 60 * (hz_cyclops(j, 2) + 0.5)), om: dir * (70 + 70 * (hz_cyclops(j, 3) + 0.5)) };
  };
  const flyPos_cyclops = (j, tau) => {
    const f = fly_cyclops(j);
    return { x: f.vx * tau, y: f.vy * tau + 0.5 * GRAV_cyclops * tau * tau, rot: f.om * tau };
  };

  function tick_cyclops() {
    const t = (performance.now() / 1000) % T_cyclops;
    const g = t < 3 ? t / 3 : t < 24 ? 1 : (T_cyclops - t) / 2;

    let c = 0;
    if (t >= 3 && t < 8) c = (t - 3) / 5;
    else if (t >= 8 && t < 11) c = 1;
    else if (t >= 11 && t < 11.3) c = 1 - 0.65 * ((t - 11) / 0.3);
    else if (t >= 11.3 && t < 13) c = 0.35 + 0.65 * ((t - 11.3) / 1.7);
    else if (t >= 13 && t < 16.5) c = 1;
    else if (t >= 16.5 && t < 18.5) c = 1 - (t - 16.5) / 2;

    const sO = sp_cyclops[IO_cyclops];
    const ox = sO.offsetLeft + sO.offsetWidth / 2, oy = sO.offsetTop + sO.offsetHeight / 2;
    const wr = w_cyclops.getBoundingClientRect(), sr = stage_cyclops.getBoundingClientRect();
    const LR = sr.right - wr.left - ox, LL = ox - (sr.left - wr.left);
    const cxs = sp_cyclops.map(s => s.offsetLeft + s.offsetWidth / 2);
    const cys = sp_cyclops.map(s => s.offsetTop + s.offsetHeight / 2);

    let len = 0, th = 0, wf = 1;
    if (t < 8) len = 0;
    else if (t < 9.6) len = LR * (t - 8) / 1.6;
    else if (t < 11) len = LR;
    else if (t < 11.6) len = LR + (40 - LR) * ease_cyclops((t - 11) / 0.6);
    else if (t < 12.8) { len = 40; th = -Math.PI * ease_cyclops((t - 11.6) / 1.2); }
    else if (t < 13) { len = 40; th = -Math.PI; }
    else if (t < 14.6) { len = 40 + (LL - 40) * (t - 13) / 1.6; th = -Math.PI; }
    else if (t < 16.5) { len = LL; th = -Math.PI; }
    else if (t < 17.3) { len = LL * (1 - (t - 16.5) / 0.8); th = -Math.PI; wf = 1 - (t - 16.5) / 0.8; }
    const firing = len > 2;

    const hit = {};
    RIGHT_cyclops.forEach(j => { hit[j] = 8 + 1.6 * (cxs[j] - ox) / LR; });
    LEFT_cyclops.forEach(j => { hit[j] = 13 + 1.6 * Math.max(0, (ox - cxs[j]) - 40) / (LL - 40); });

    const lvs = [];
    L_cyclops.forEach((cc, i) => {
      const d = Math.min(i, 6 - i);
      const s = clamp_cyclops((g * 7 - d) / 3, 0, 1);
      const lv = Math.round(s * 4) / 4;
      lvs.push(lv);
      const on = s >= 0.5;
      const el = sp_cyclops[i].style;
      const f = Math.floor(t * 10) + i;
      let ox2 = 0, oy2 = 0, rot = 0, ghosts = "";
      const hasHit = hit[i] !== undefined && t >= hit[i];
      if (hasHit) {
        const tr = RET_cyclops[i];
        if (t < tr) {
          const tau = Math.min(t - hit[i], FAR_cyclops);
          const p = flyPos_cyclops(i, tau); ox2 = p.x; oy2 = p.y; rot = p.rot;
          if (on) {
            const a = -p.rot * Math.PI / 180, ca = Math.cos(a), sa = Math.sin(a), col = rgb_cyclops(cc[7]);
            const gs = [];
            for (let k = 1; k <= 5; k++) {
              const pk = flyPos_cyclops(i, Math.max(0, tau - k * 0.22));
              const dx = pk.x - p.x, dy = pk.y - p.y;
              gs.push(`${rr_cyclops(dx * ca - dy * sa)}px ${rr_cyclops(dx * sa + dy * ca)}px 0 rgba(${col},${(0.2 - k * 0.032).toFixed(2)})`);
            }
            ghosts = gs.join(",");
          }
        } else {
          const pf = flyPos_cyclops(i, FAR_cyclops); const e = backOut_cyclops(clamp_cyclops((t - tr) / RETDUR_cyclops, 0, 1));
          ox2 = pf.x * (1 - e); oy2 = pf.y * (1 - e); rot = pf.rot * (1 - e);
        }
      }
      const away = hasHit && t < RET_cyclops[i] + RETDUR_cyclops;
      const shake = (!away && t >= 3 && t < 18.5) ? (f % 2 ? 1 : -1) * (firing ? 1 : Math.round(c * 2.5)) : 0;
      let recoil = 0;
      if (i === IO_cyclops && firing) recoil = -(Math.cos(th) > 0 ? 1 : -1) * 4;

      el.fontFamily = on ? `'${cc[1]}',Arial,sans-serif` : "Arial,sans-serif";
      el.fontWeight = on && i === IO_cyclops ? "700" : "400";
      el.color = on ? cc[7] : "#777";
      el.fontSize = Math.round(18 + (cc[2] - 18) * lv) + "px";
      el.letterSpacing = Math.round(cc[3] * lv) + "px";
      el.marginLeft = (cc[5] * lv).toFixed(3) + "cm";
      el.transform = `translate(${ox2.toFixed(1)}px,${oy2.toFixed(1)}px) rotate(${rot.toFixed(1)}deg) translate(${recoil}px,${Math.round(cc[6] * lv) + (i === IO_cyclops ? 0 : shake)}px) skewX(${Math.round(cc[4] * lv / 2) * 2}deg)`;
      el.webkitTextStroke = on ? (1.8 * lv).toFixed(1) + "px " + cc[8] : "0";
      const sl = on ? cc[9](lv) : "";
      el.textShadow = (sl && ghosts) ? sl + "," + ghosts : (sl || ghosts || "none");
    });

    if (lvs[IO_cyclops] >= 0.75 && t < 24) {
      const fs = Math.round(18 + (78 - 18) * lvs[IO_cyclops]);
      const rh = 0.2 * fs;
      if (c > 0) {
        const Rc = rh * (0.3 + 0.55 * c) * (1 + 0.08 * Math.sin(t * 12));
        const eye = [];
        if (c < 1) {
          for (let k = 0; k < 3; k++) {
            const tau = (t * (0.5 + 2.5 * c * c) + k / 3) % 1;
            const rr = Rc + (rh - Rc) * (1 - tau);
            if (rr < Rc + 1) continue;
            for (let j = 0; j < 10; j++) {
              const a = j / 10 * Math.PI * 2 + k;
              eye.push([rr * Math.cos(a), rr * Math.sin(a), tau < 0.5 ? "#e01a1a" : "#7a0a10"]);
            }
          }
        }
        const core = disk_cyclops(Rc, q => q < 0.35 ? "#fff1a8" : q < 0.7 ? "#ff4a3a" : "#c1121f");
        sO.style.setProperty("--sh", fmt_cyclops(core.concat(eye), 0, 0).join(","));
        const glow = [];
        for (let k = 0; k < 16; k++) {
          const a = k / 16 * Math.PI * 2 + t;
          glow.push([Math.cos(a) * (rh + 7), Math.sin(a) * (rh + 7), `rgba(255,60,40,${(0.06 + 0.24 * c * (0.6 + 0.4 * Math.sin(t * (4 + 8 * c)))).toFixed(2)})`]);
        }
        sO.style.setProperty("--sh2", fmt_cyclops(glow, 0, 0).join(","));
      } else {
        sO.style.setProperty("--sh", "none"); sO.style.setProperty("--sh2", "none");
      }

      const dots = [], smoke = [];
      if (firing) {
        const ca = Math.cos(th), sa = Math.sin(th);
        const rows = [[0, "#fff1a8", 0], [-4, "#ff3b30", 1], [4, "#ff3b30", 1], [-8, "#8f0a14", 2], [8, "#8f0a14", 2]];
        for (let d = 0; d <= len; d += 3.5) {
          const wave = 1.6 * Math.sin(d * 0.11 - t * 14);
          rows.forEach(([ry, col, lvl]) => {
            if (lvl === 2 && wf < 0.67) return;
            if (lvl === 1 && wf < 0.34) return;
            const yy = ry * (0.75 + 0.25 * wf) + wave;
            dots.push([ox + d * ca - yy * sa, oy + d * sa + yy * ca, col]);
          });
        }
        for (let k = 0; k < 8; k++) {
          const a = k / 8 * Math.PI * 2 + t * 5;
          dots.push([ox + len * ca + Math.cos(a) * (5 + 3 * Math.sin(t * 14 + k)), oy + len * sa + Math.sin(a) * (5 + 3 * Math.sin(t * 14 + k)), k % 2 ? "#ffd400" : "#ff8a00"]);
        }
      }

      Object.keys(hit).forEach(key => {
        const j = +key;
        const ts = t - hit[j];
        if (ts < 0 || ts > 3) return;
        const hx = cxs[j], hy = cys[j];
        if (ts < 2) {
          const rr = 8 + 34 * ts;
          for (let k = 0; k < 14; k++) {
            const a = k / 14 * Math.PI * 2 + j;
            dots.push([hx + Math.cos(a) * rr, hy + Math.sin(a) * rr, ts < 0.5 ? "#ffd400" : ts < 1.2 ? "#ff8a00" : "#e01a1a"]);
          }
        }
        for (let k = 0; k < 10; k++) {
          const a = (hz_cyclops(k, j) + 0.5) * Math.PI * 2;
          const v = 25 + 45 * (hz_cyclops(k, j + 9) + 0.5);
          dots.push([hx + Math.cos(a) * v * ts, hy + Math.sin(a) * v * ts + 30 * ts * ts, k % 2 ? "#ffd400" : "#ff8a00"]);
        }
        for (let k = 0; k < 6; k++) {
          smoke.push([hx + hz_cyclops(k, j + 3) * 20 * ts, hy - ts * 14 - (k % 3) * 6, `rgba(90,90,90,${(0.28 * (1 - ts / 3)).toFixed(2)})`]);
        }
      });

      host_cyclops.style.setProperty("--sh", dots.length ? dots.map(p => `${rr_cyclops(p[0])}px ${rr_cyclops(p[1])}px 0 ${p[2]}`).join(",") : "none");
      const bg = [];
      if (firing) {
        const ca = Math.cos(th), sa = Math.sin(th);
        for (let d = 0; d <= len; d += 9) bg.push([ox + d * ca, oy + d * sa, `rgba(255,60,40,${(0.16 * wf).toFixed(2)})`]);
      }
      host_cyclops.style.setProperty("--sh2", (bg.length || smoke.length) ? bg.concat(smoke).map(p => `${rr_cyclops(p[0])}px ${rr_cyclops(p[1])}px 0 ${p[2]}`).join(",") : "none");
    } else {
      sO.style.setProperty("--sh", "none"); sO.style.setProperty("--sh2", "none");
      host_cyclops.style.setProperty("--sh", "none"); host_cyclops.style.setProperty("--sh2", "none");
    }
  }

  setInterval(tick_cyclops, 40);
  tick_cyclops();
}
