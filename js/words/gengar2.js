// ============================================================
//  GENGAR 2 - CircGoogly Typography Design
//  Pure text <span> + ::after stacked text-shadow layers
//  12-second loop: plain 18px Arial -> center-outward power-up -> CircGoogly circular micro-orbit -> plain text
// ============================================================

const r_geng2 = v => Math.round(v * 2) / 2;
const cl_geng2 = (v, a, b) => Math.max(a, Math.min(b, v));
const SH_geng2 = (x, y, c) => `${r_geng2(x)}px ${r_geng2(y)}px 0 ${c}`;

const GENGAR_CONFIG_geng2 = {
  core: "#ffffff",
  stroke: "#ff2f9e",
  extNear: "#7b2cbf",
  extFar: "#3c096c",
  tailA: "#7b2cbf",
  tailB: "#ff2f9e",
  letters: [
    ["G", "'Climate Crisis', Arial, sans-serif", 52, -3, 3.2, 1.4,  "xy",  2.2, 1.4, 5],
    ["E", "'Syne', Arial, sans-serif",           50, -1, 2.8, 1.6,  "y",  -2.4, 1.4, 5],
    ["N", "'Rubik Glitch', Arial, sans-serif",   58, -1, 3.4, 1.3,  "x",   2.6, 1.2, 5],
    ["G", "'Climate Crisis', Arial, sans-serif", 53, -3, 3.0, 1.5,  "xy", -2.2, 1.4, 5],
    ["A", "'Archivo Black', Arial, sans-serif",  51, -2, 2.9, 1.7,  "y",   2.4, 1.4, 5],
    ["R", "'Climate Crisis', Arial, sans-serif", 52, -3, 3.1, 1.45, "xy", -2.4, 1.4, 5]
  ]
};

function gengar2_geng2(root) {
  let spans_geng2 = [];
  let pulse_geng2 = [];
  let vpulse_geng2 = [];
  let lastNow_geng2 = performance.now();

  const row_geng2 = root.querySelector(".row");

  function triggerMicroPulse_geng2(idx) {
    if (idx >= 0 && idx < vpulse_geng2.length) {
      vpulse_geng2[idx] += 14;
    }
  }

  function buildWordmark_geng2() {
    row_geng2.innerHTML = "";
    pulse_geng2 = new Array(GENGAR_CONFIG_geng2.letters.length).fill(0);
    vpulse_geng2 = new Array(GENGAR_CONFIG_geng2.letters.length).fill(0);

    spans_geng2 = GENGAR_CONFIG_geng2.letters.map((cfg, idx) => {
      const [ch, font, size, spacing, amp, freq, axis, skew, stroke, steps] = cfg;
      const s = document.createElement("span");
      s.textContent = ch;
      s.setAttribute("data-c", ch);
      s.setAttribute("data-cm-font", font);
      s.setAttribute("data-cm-size", String(size));
      s.setAttribute("data-cm-spacing", String(spacing));
      s.setAttribute("data-cm-amp", String(amp));
      s.setAttribute("data-cm-freq", String(freq));
      s.setAttribute("data-cm-axis", axis);
      s.setAttribute("data-cm-skew", String(skew));
      s.setAttribute("data-cm-stroke", String(stroke));
      s.setAttribute("data-cm-shadow", String(steps));

      s.style.fontFamily = "Arial, sans-serif";
      s.style.fontSize = "18px";
      s.style.letterSpacing = "0px";
      s.style.color = "#777777";
      s.style.webkitTextStroke = "0px transparent";
      s.style.setProperty("--af", font);

      s.addEventListener("pointerdown", e => {
        e.stopPropagation();
        triggerMicroPulse_geng2(idx);
      });

      row_geng2.appendChild(s);
      return s;
    });
  }

  buildWordmark_geng2();

  return function tick_geng2() {
    const now = performance.now();
    const dt = Math.min(0.05, (now - lastNow_geng2) / 1000);
    lastNow_geng2 = now;
    const elapsed = now / 1000;
    const loopT = elapsed % 12;

    const gate = loopT < 2.4
      ? loopT / 2.4
      : loopT < 9.6
        ? 1
        : (12 - loopT) / 2.4;

    const mid = (spans_geng2.length - 1) / 2;

    spans_geng2.forEach((s, i) => {
      const font = s.getAttribute("data-cm-font") || "'Climate Crisis', Arial, sans-serif";
      const targetSize = parseFloat(s.getAttribute("data-cm-size") || "52");
      const targetSpacing = parseFloat(s.getAttribute("data-cm-spacing") || "-3");
      const amp = parseFloat(s.getAttribute("data-cm-amp") || "3");
      const freq = parseFloat(s.getAttribute("data-cm-freq") || "1.5");
      const axis = s.getAttribute("data-cm-axis") || "xy";
      const skewAttr = parseFloat(s.getAttribute("data-cm-skew") || "2");
      const strokePx = parseFloat(s.getAttribute("data-cm-stroke") || "1.4");
      const steps = parseInt(s.getAttribute("data-cm-shadow") || "5", 10);

      const rawActivation = cl_geng2((gate * 5.2 - Math.abs(i - mid) * 0.45) / 1.8, 0, 1);
      const active = rawActivation * rawActivation * (3 - 2 * rawActivation);
      const engaged = rawActivation >= 0.45;

      vpulse_geng2[i] += (-150 * pulse_geng2[i] - 11 * vpulse_geng2[i]) * dt;
      pulse_geng2[i] = cl_geng2(pulse_geng2[i] + vpulse_geng2[i] * dt, -3, 4);

      const angle = elapsed * freq * Math.PI * 2 + i * 0.45;
      const cosA = Math.cos(angle);
      const sinA = Math.sin(angle);

      const dx = axis === "y" ? 0 : cosA * (amp + pulse_geng2[i] * 0.4) * active;
      const dy = axis === "x" ? 0 : sinA * (amp + pulse_geng2[i] * 0.4) * active;
      const skewDeg = (cosA * skewAttr + pulse_geng2[i] * 0.6) * active;
      const yearAxis = Math.round(cl_geng2(2005 + 18 * sinA + pulse_geng2[i] * 4, 1979, 2050));

      s.style.fontFamily = engaged ? font : "Arial, sans-serif";
      s.style.fontVariationSettings = engaged && font.includes("Climate Crisis") ? `'YEAR' ${yearAxis}` : "normal";
      s.style.fontSize = `${Math.round(18 + (targetSize - 18) * active)}px`;
      s.style.letterSpacing = `${r_geng2(targetSpacing * active)}px`;
      s.style.color = engaged ? GENGAR_CONFIG_geng2.core : "#777777";
      s.style.webkitTextStroke = engaged ? `${(strokePx * active).toFixed(2)}px ${GENGAR_CONFIG_geng2.stroke}` : "0px transparent";
      s.style.transform = `translate3d(${r_geng2(dx)}px, ${r_geng2(dy)}px, 0) skewX(${r_geng2(skewDeg)}deg)`;

      if (engaged && active > 0.5) {
        const shadows = [];
        const activeSteps = Math.max(1, Math.round(steps * active));
        for (let k = 1; k <= activeSteps; k++) {
          const col = k <= Math.ceil(steps * 0.6) ? GENGAR_CONFIG_geng2.extNear : GENGAR_CONFIG_geng2.extFar;
          shadows.push(SH_geng2((k * 0.8 + cosA * 0.6) * active, (k * 1.0 + sinA * 0.6) * active, col));
        }
        s.textShadow = shadows.join(",");

        const trail = [];
        for (let m = 1; m <= 4; m++) {
          const ox = cosA * (4 + m * 2.2) * active;
          const oy = (sinA * (4 + m * 2.2) - m * 2.5) * active;
          trail.push(SH_geng2(ox, oy, m % 2 === 0 ? GENGAR_CONFIG_geng2.tailA : GENGAR_CONFIG_geng2.tailB));
        }
        s.style.setProperty("--yr", String(yearAxis));
        s.style.setProperty("--ta", trail.join(","));
      } else {
        s.textShadow = "none";
        s.style.setProperty("--ta", "none");
      }
    });
  };
}

const tick_geng2 = gengar2_geng2(document.querySelector(".gengar2"));
tick_geng2();
setInterval(tick_geng2, 40);
