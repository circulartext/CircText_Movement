// ============================================================
//  STORM - tornado + lightning + rain + debris
//  16 second loop
// ============================================================
const T_storm = 16;
const r_storm = v => Math.round(v * 2) / 2;
const clamp_storm = (v, a, b) => Math.max(a, Math.min(b, v));
const ease_storm = u => u * u * (3 - 2 * u);
const hz_storm = (k, s) => { const x = Math.sin(k * 12.9898 + s * 78.233) * 43758.5453; return x - Math.floor(x) - 0.5; };
const hex_storm = h => [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)];
const mix_storm = (a, b, f) => {
  const A = hex_storm(a), B = hex_storm(b);
  return "#" + A.map((v, i) => Math.round(v + (B[i] - v) * f).toString(16).padStart(2, "0")).join("");
};
const slab_storm = (k, c) => l => { const n = Math.round(k * l), a = []; for (let i = 1; i <= n; i++) a.push(`${i}px ${i}px 0 ${c}`); return a.join(","); };

const NV_storm = "#0a1a4a";

const L_storm = [
  ["S", "UnifrakturMaguntia", 62, "#1f4fd8", slab_storm(3, "#8fc4ff")],
  ["T", "New Rocker",         54, "#00a8e8", slab_storm(3, "#0a5a8a")],
  ["O", "Grenze Gotisch",     58, "#6b7c93", slab_storm(3, "#c3cddb")],
  ["R", "Pirata One",         64, "#1f4fd8", slab_storm(3, "#8fc4ff")],
  ["M", "Metal Mania",        52, "#00a8e8", slab_storm(3, "#0a5a8a")]
];

const STRIKES_storm = [{ t: 8.0, tg: 4 }, { t: 9.1, tg: 2 }, { t: 10.3, tg: 3 }, { t: 11.2, tg: 1 }];
const FLASH_storm = [[0, 0.09], [0.15, 0.24], [0.30, 0.36]];

const stage_storm = document.getElementById("canvas-storm");
if (stage_storm) {
  stage_storm.style.height = "440px";
  stage_storm.style.position = "relative";
  stage_storm.style.background = "#ffffff";
  stage_storm.style.borderRadius = "12px";
  stage_storm.style.display = "flex";
  stage_storm.style.alignItems = "center";
  stage_storm.style.justifyContent = "center";
  stage_storm.style.overflow = "hidden";

  const w_storm = document.createElement("div");
  w_storm.id = "w";
  stage_storm.appendChild(w_storm);

  const sp_storm = L_storm.map(l => {
    const s = document.createElement("span");
    s.textContent = l[0];
    s.style.cssText = "font-family:Arial,sans-serif;font-size:18px;color:#777";
    w_storm.appendChild(s);
    return s;
  });

  const host_storm = document.createElement("span");
  host_storm.className = "host";
  w_storm.appendChild(host_storm);

  let spin_storm = 0, last_storm = performance.now();
  const fmt_storm = a => a.map(p => `${r_storm(p[0])}px ${r_storm(p[1])}px 0 ${p[2]}`).join(",");

  function tick_storm() {
    const now = performance.now(), dt = Math.min(0.1, (now - last_storm) / 1000); last_storm = now;
    const t = (now / 1000) % T_storm;
    const g = t < 3 ? t / 3 : t < 14.8 ? 1 : (T_storm - t) / 1.2;

    const wB = t < 4.5 ? 0 : t < 7.5 ? ease_storm((t - 4.5) / 3) : t < 12 ? 1 : t < 14.2 ? 1 - ease_storm((t - 12) / 2.2) : 0;
    const om = t < 12 ? 0.6 + 6.5 * ease_storm(clamp_storm((t - 4.5) / 3.5, 0, 1)) : 0.6 + 6.5 * (1 - ease_storm(clamp_storm((t - 12) / 2.4, 0, 1)));
    spin_storm += dt * om;

    const cloudA = ease_storm(clamp_storm((t - 3.5) / 2.5, 0, 1)) * (t < 13 ? 1 : clamp_storm(1 - (t - 13) / 1.5, 0, 1));
    const rainA = ease_storm(clamp_storm((t - 4.2) / 2.5, 0, 1)) * (t < 13 ? 1 : clamp_storm(1 - (t - 13) / 1.3, 0, 1));

    const cxs = sp_storm.map(s => s.offsetLeft + s.offsetWidth / 2);
    const cys = sp_storm.map(s => s.offsetTop + s.offsetHeight / 2);
    const cx0 = (cxs[0] + cxs[4]) / 2, cy0 = cys[0];

    let boltOn = null, flashAmt = 0;
    STRIKES_storm.forEach((s, si) => {
      const age = t - s.t;
      if (age < 0 || age > 1) return;
      FLASH_storm.forEach((f, fi) => { if (age >= f[0] && age < f[1]) boltOn = { s, si, fi }; });
      const a = age < 0.4 ? 1 : Math.max(0, 1 - (age - 0.4) / 0.5);
      flashAmt = Math.max(flashAmt, a);
      if (boltOn && boltOn.s === s) flashAmt = 1;
    });

    const stormPos = (i, th) => { const Rr = 18 + i * 24, Y = 70 - i * 35; return { x: cx0 + Rr * Math.cos(th), y: cy0 + Y + 0.22 * Rr * Math.sin(th), z: Math.sin(th) }; };
    const place = (i, th) => {
      const s = stormPos(i, th);
      return { x: cxs[i] + (s.x - cxs[i]) * wB, y: cys[i] + (s.y - cys[i]) * wB, z: s.z * wB };
    };

    const cur = [];
    L_storm.forEach((c, i) => {
      const d = Math.min(i, 4 - i);
      const sv = clamp_storm((g * 5 - d) / 3, 0, 1);
      const lv = Math.round(sv * 4) / 4;
      const on = sv >= 0.5;
      const el = sp_storm[i].style;
      const th = spin_storm * 1 + i * 1.35;
      const p = place(i, th);
      cur.push(p);
      const sc = 1 + wB * (0.28 * p.z / (wB || 1) - 0.05);
      const rot = wB * 14 * Math.cos(th);
      const trem = (t >= 3 && t < 4.5) ? (Math.floor(t * 14 + i) % 2 ? 1 : -1) * Math.round((t - 3) * 1.5) : 0;
      const dx = p.x - cxs[i] + trem, dy = p.y - cys[i];

      let col = c[3];
      if (wB > 0) col = mix_storm(col, "#d5deea", clamp_storm(-p.z, 0, 1) * 0.55);
      col = mix_storm(col, "#ffe14a", flashAmt * 0.9);

      el.fontFamily = on ? `'${c[1]}',Arial,sans-serif` : "Arial,sans-serif";
      el.color = on ? col : "#777";
      el.fontSize = Math.round(18 + (c[2] - 18) * lv) + "px";
      el.zIndex = wB > 0 ? Math.round(p.z * 10 + 10) : 1;
      el.transform = `translate(${dx.toFixed(1)}px,${dy.toFixed(1)}px) scale(${sc.toFixed(3)}) rotate(${rot.toFixed(1)}deg)`;
      el.webkitTextStroke = on ? (1.8 * lv).toFixed(1) + "px " + NV_storm : "0";

      const parts = [];
      const sl = on ? c[4](lv) : "";
      if (sl) parts.push(sl);
      if (on && wB > 0.04) {
        const a = -rot * Math.PI / 180, ca = Math.cos(a), sa = Math.sin(a), rc = hex_storm(c[3]).join(",");
        for (let k = 1; k <= 7; k++) {
          const pk = place(i, th - om * 0.055 * k);
          const ddx = pk.x - p.x, ddy = pk.y - p.y;
          const lx = (ddx * ca - ddy * sa) / sc, ly = (ddx * sa + ddy * ca) / sc;
          parts.push(`${r_storm(lx)}px ${r_storm(ly)}px 0 rgba(${rc},${((0.3 - k * 0.036) * Math.min(1, wB * 1.5)).toFixed(2)})`);
        }
      }
      if (on && flashAmt > 0.05) parts.push(`0 0 ${Math.round(16 * flashAmt)}px rgba(255,225,70,${(0.9 * flashAmt).toFixed(2)})`);
      el.textShadow = parts.length ? parts.join(",") : "none";
    });

    const small = [], big = [];
    if (cloudA > 0.02) {
      const yc = cy0 - 135;
      for (let k = 0; k < 28; k++) {
        const a = k / 28 * Math.PI * 2 + k * 0.7;
        const rx = (30 + 110 * (hz_storm(k, 1) + 0.5)) * (0.4 + 0.6 * cloudA), ry = (8 + 22 * (hz_storm(k, 2) + 0.5));
        const x = cx0 + Math.cos(a + k) * rx + Math.sin(t * 0.5 + k) * 6;
        const y = yc + Math.sin(a * 1.3) * ry * 0.8;
        big.push([x, y, boltOn ? `rgba(255,215,90,${(0.3 * cloudA).toFixed(2)})` : `rgba(95,108,130,${(0.2 + 0.12 * (hz_storm(k, 3) + 0.5)).toFixed(2)})`]);
      }
    }

    if (wB > 0.05) {
      for (let li = 0; li < 16; li++) {
        const y = -85 + li * 11.2;
        const Rr = Math.max(5, 18 + 0.686 * (70 - y)) * wB;
        for (let k = 0; k < 5; k++) {
          const a = spin_storm * (1.5 + li * 0.04) + li * 1.1 + k * Math.PI * 2 / 5;
          small.push([cx0 + Rr * Math.cos(a), cy0 + y + 0.22 * Rr * Math.sin(a), (li + k) % 2 ? "#8fa3bd" : "#6b7c93"]);
        }
      }
      for (let k = 0; k < 12; k++) {
        const a = spin_storm * 2.2 + k * Math.PI * 2 / 12;
        const Rr = (26 + 10 * (hz_storm(k, 4) + 0.5)) * wB * 1.5;
        small.push([cx0 + Rr * Math.cos(a), cy0 + 96 + Rr * 0.22 * Math.sin(a), k % 2 ? "#a89a80" : "#8a7e68"]);
      }
    }

    if (rainA > 0.02) {
      const sr = stage_storm.getBoundingClientRect(), wr = w_storm.getBoundingClientRect();
      const ox0 = wr.left - sr.left, oy0 = wr.top - sr.top;
      const n = Math.round(70 * rainA);
      for (let k = 0; k < n; k++) {
        const sp0 = 380 + 160 * (hz_storm(k, 2) + 0.5);
        const yS = ((t * sp0 + (hz_storm(k, 3) + 0.5) * (sr.height + 60)) % (sr.height + 60)) - 30;
        const xS = (hz_storm(k, 1) + 0.5) * (sr.width + 200) - 100 + 0.22 * yS;
        for (let j = 0; j < 3; j++) small.push([xS - 0.22 * 7 * j - ox0, yS - 7 * j - oy0, j ? "#c3d9ee" : "#9cc4ea"]);
      }
    }

    if (boltOn) {
      const { s, si, fi } = boltOn;
      const tp = cur[s.tg];
      const x0 = cx0 + hz_storm(si, 7) * 50, y0 = cy0 - 125;
      const x1 = tp.x, y1 = tp.y - 12;
      const dist = Math.hypot(x1 - x0, y1 - y0), n = Math.ceil(dist / 9);
      const nx = -(y1 - y0) / dist, ny = (x1 - x0) / dist;
      const pts = [];
      for (let j = 0; j <= n; j++) {
        const q = j / n, jit = hz_storm(j, si * 10 + fi) * 22 * Math.sin(Math.PI * q);
        pts.push([x0 + (x1 - x0) * q + nx * jit, y0 + (y1 - y0) * q + ny * jit]);
      }
      const addBolt = (P) => {
        P.forEach(([x, y]) => { small.push([x, y, "#ffe14a"]); big.push([x, y, "rgba(255,225,80,0.22)"]); });
        P.forEach(([x, y]) => { small.push([x + 2, y + 2, "#e0a800"]); small.push([x - 2, y - 2, "#e0a800"]); });
      };
      addBolt(pts);
      [0.35, 0.6].forEach((bq, bi) => {
        const j0 = Math.floor(n * bq), [bx, by] = pts[j0];
        const ang = Math.atan2(y1 - y0, x1 - x0) + (bi ? 0.7 : -0.7);
        const bp = [];
        for (let j = 1; j <= 6; j++) {
          bp.push([bx + Math.cos(ang) * j * 8 + hz_storm(j, si + bi) * 9, by + Math.sin(ang) * j * 8 + hz_storm(j, si + bi + 4) * 9]);
        }
        addBolt(bp);
      });
    }

    host_storm.style.setProperty("--sh", small.length ? fmt_storm(small) : "none");
    host_storm.style.setProperty("--sh2", big.length ? fmt_storm(big) : "none");
  }

  setInterval(tick_storm, 40);
  tick_storm();
}
