// ============================================================
// THANOS ANIMATION HELPERS
// ============================================================
const P  = "#6a2c9a";
const P0 = "#3a1263";
const G  = "#e3a90b";
const G0 = "#8a5a00";

const SR = [
  ["#4a1d7a", "#8e3fd6", "#c9a6f0"],
  ["#123f96", "#2f6fe0", "#9dc0f7"],
  ["#7d0f22", "#d11f3d", "#f29aa9"],
  ["#14602b", "#2fa84f", "#9adcaa"],
  ["#9a7600", "#f2c200", "#fbe27a"]
];

const r = v => Math.round(v * 2) / 2;

const hz = (k, s) => {
  const x = Math.sin(k * 12.9898 + s * 78.233) * 43758.5453;
  return x - Math.floor(x) - 0.5;
};

const slab = (k, c) => l => {
  const n = Math.round(k * l), a = [];
  for (let i = 1; i <= n; i++) a.push(`${i}px ${i}px 0 ${c}`);
  return a.join(",");
};

const streams = (w, t, full) => {
  if (!w) return "none";
  const o = [];
  const ph = Math.floor(t * 6) * 0.6;
  const s  = full ? Math.floor(t * 11) : 0;
  const j  = full ? 2 : 0;
  let n = 0;
  for (let k = 0; k < 5; k++) {
    const a   = (-56 + k * 28) * Math.PI / 180;
    const len = (112 + (k % 3) * 14) * w;
    const amp = 4 + (k % 2) * 3;
    const pts = [], c3 = SR[k];
    for (let d = 8; d <= len; d += 2.8) pts.push(d);
    pts.reverse().forEach(d => {
      const f  = d / len;
      const wv = amp * Math.sin(d * 0.12 + ph + k * 1.7);
      const x  = 14 + Math.cos(a) * d - Math.sin(a) * wv + hz(n, s) * j * f;
      const y  = Math.sin(a) * d + Math.cos(a) * wv + hz(n + 1, s) * j * f;
      n += 2;
      o.push(`${r(x)}px ${r(y)}px 0 ${f < 0.3 ? c3[0] : f < 0.75 ? c3[1] : c3[2]}`);
    });
  }
  return o.join(",");
};

// ============================================================
// THANOS WORD BUILDER
// ============================================================
function createThanosWord(containerId, L) {
  const w = document.getElementById(containerId);
  if (!w) return;
  w.classList.add("canvas-thanos");

  const sp = L.map(l => {
    const s = document.createElement("span");
    s.textContent = l[0];
    s.style.cssText = "display:inline-block;line-height:1;font-family:Arial,sans-serif;font-size:18px;color:#555";
    w.appendChild(s);
    return s;
  });

  function tick() {
    const t = (performance.now() / 1000) % 12;
    const g = t < 3 ? t / 3 : t < 10 ? 1 : (12 - t) / 2;
    const ww = t < 3 ? 0 : t < 6.5 ? (t - 3) / 3.5 : t < 10 ? 1 : t < 11.5 ? (11.5 - t) / 1.5 : 0;
    const wq = Math.round(ww * 8) / 8;
    const full = t >= 6.5 && t < 10;

    L.forEach((c, i) => {
      const d  = Math.min(i, L.length - 1 - i);
      const s  = Math.max(0, Math.min(1, (g * 5 - d) / 3));
      const lv = Math.round(s * 4) / 4;
      const on = s >= 0.5;
      const e  = sp[i].style;
      const f  = Math.floor(t * 10) + i;
      const jit = full ? (f % 2 ? 1 : -1) : 0;

      e.fontFamily    = on ? `'${c[1]}',cursive,sans-serif` : "Arial,sans-serif";
      e.color         = on ? c[7] : "#555";
      e.fontSize      = Math.round(18 + (c[2] - 18) * lv) + "px";
      e.letterSpacing = Math.round(c[3] * lv) + "px";
      e.marginLeft    = (c[5] * lv).toFixed(3) + "cm";
      e.transform     = `translateY(${Math.round(c[6] * lv) + jit}px) skewX(${Math.round(c[4] * lv / 5) * 5}deg)`;
      e.webkitTextStroke = on ? (1.5 * lv).toFixed(1) + "px " + (c[7] === P ? P0 : G0) : "0";

      if (!on) { e.textShadow = "none"; return; }
      e.textShadow = c[8] ? c[8](lv) : streams(wq, t, full);
    });
  }

  setInterval(tick, 60);
  tick();
}

// ============================================================
// GTA ANIMATION HELPERS
// ============================================================
const PINK="#ff2d95", ORG="#ff8a00", PURP="#7b2ff7", DPUR="#2b0a4a", CYAN="#2de2e6", RED="#ff1f3d", BLUE="#2b6dff";
const K=1.1;
const cl=(v,a,b)=>Math.max(a,Math.min(b,v));
const ease=u=>u*u*(3-2*u);
const SH=(x,y,c)=>`${r(x)}px ${r(y)}px 0 ${c}`;
const hx=h=>[parseInt(h.slice(1,3),16),parseInt(h.slice(3,5),16),parseInt(h.slice(5,7),16)];
const mix=(a,b,f)=>{const A=hx(a),B=hx(b);return`rgb(${Math.round(A[0]+(B[0]-A[0])*f)},${Math.round(A[1]+(B[1]-A[1])*f)},${Math.round(A[2]+(B[2]-A[2])*f)})`};

// ============================================================
// GTA WORD BUILDER
// ============================================================
function createGTAWord(containerId, L) {
  const N = L.length;
  const T1=5, T2=12, UB=11, OB=13, VB=14, IB=15, EB=7, AB=2;
  const w = document.getElementById(containerId);
  if (!w) return;
  w.classList.add("canvas-gta");

  const sp = L.map((l, index) => {
    const s = document.createElement("span");
    s.textContent = l[0];
    s.setAttribute("data-c", l[0]);
    s.style.cssText += "font-family:Arial,sans-serif;font-size:18px;color:#777";
    s.style.zIndex = String(N - index + 1);
    w.appendChild(s);
    return s;
  });

  [[T1,"Anton"],[T2,"Anton"],[UB,"'Bowlby One'"],[OB,"'Bowlby One'"],[VB,"Anton"],[IB,"Anton"],[EB,"Anton"],[AB,"Anton"]].forEach(([i,f])=>{if(sp[i]){sp[i].style.setProperty("--fa",f);sp[i].style.setProperty("--fb",f)}});

  const Z=()=>new Array(N).fill(0);
  let hv=Z(), vh=Z(), hy=Z(), natW=Z(), prevT=-1, lastNow=performance.now();
  const resetAll=()=>{hv=Z();vh=Z();hy=Z()};

  function setV(el, sa, ta, sb, tb) {
    const st = el.style;
    st.setProperty("--sa", sa);
    st.setProperty("--ta", ta.length ? ta.join(",") : "none");
    st.setProperty("--sb", sb);
    st.setProperty("--tb", tb.length ? tb.join(",") : "none");
  }

  function tick() {
    const now=performance.now(), dt=Math.min(0.05,(now-lastNow)/1000); lastNow=now;
    const t=(now/1000)%12;
    if(t<prevT) resetAll();

    const g=t<3?t/3:t<10.4?1:(12-t)/1.6;

    sp.forEach((s,i)=>{
      if(t<3.6){s.style.width="";natW[i]=s.offsetWidth}else if(t<10.4)s.style.width=Math.max(natW[i],20)+"px";else s.style.width=""
    });

    const home=sp.map((s)=>s.offsetLeft+s.offsetWidth/2);
    const cx0=(home[0]+home[N-1])/2;
    const ground=50*K;

    const carX=tt=>{const u=cl((tt-5.0)/3.4,0,1);return home[0]-130*K+(home[N-1]+170*K-(home[0]-130*K))*(u<0.5?2*u*u:1-2*(1-u)*(1-u))};
    const jumpU=tt=>cl((tt-6.7)/0.6,0,1);
    const carY=tt=>-34*K*Math.sin(Math.PI*jumpU(tt))*(jumpU(tt)>0&&jumpU(tt)<1?1:0);
    const POLICE_LAG=0.55;
    const policeX=carX(t-POLICE_LAG);
    const lvs=[];

    if(t>=5.0&&t<8.5)for(let i=0;i<N;i++){const d=Math.abs(carX(t)-home[i]);if(d<14*K&&!hv[i]&&Math.abs(vh[i])<1){vh[i]+=190*K}}
    for(let i=0;i<N;i++){const tw=8.7+0.05*i;if(prevT>=0&&prevT<tw&&t>=tw)vh[i]+=260*K}

    sp.forEach((s,i)=>{
      const sc=cl((g*11-Math.abs(i-(N-1)/2)*0.9)/2,0,1), lv=Math.round(sc*4)/4;
      lvs.push(lv);
      const c=L[i], on=sc>=0.5, e=s.style;
      vh[i]+=(-140*hv[i]-8*vh[i])*dt;
      hv[i]+=vh[i]*dt;
      const vi=i>=Math.max(0, N-2);
      const base=vi?CYAN:mix(PINK,ORG,Math.min(i/13,1));
      const near=t>=5&&t<9&&Math.abs(policeX-home[i])<50*K, siren=near?(Math.floor(t*10)%2?RED:BLUE):null;
      const flare=vi&&t>=8.6&&t<10.2;

      e.fontFamily=on?`${c[1]},Arial,sans-serif`:"Arial,sans-serif";
      e.fontWeight=on?c[2]:"";
      e.color=!on?"#777":siren||(flare&&Math.floor(t*8)%2?"#ffffff":base);
      e.fontSize=Math.round(18+(c[3]*(flare?1.12:1)-18)*lv)+"px";
      e.letterSpacing=Math.round(c[4]*lv)+"px";
      e.marginLeft=(c[6]*lv).toFixed(3)+"cm";
      hy[i]=Math.round(c[7]*lv*K-hv[i]*0.5);
      e.transform=`translateY(${hy[i]}px) skewX(${Math.round(c[5]*lv/2)*2}deg)`;
      e.webkitTextStroke=on?(0.9*lv).toFixed(1)+"px "+DPUR:"0";

      const sh=[];
      if(on&&lv>=0.75){
        const ton=3.0+0.07*i, lit=t>ton&&(t>ton+0.35||Math.floor(t*30)%3!==0);
        if(lit){
          const gl=flare?1.5:1;
          for(let a=0;a<10;a++){const an=a/10*Math.PI*2;sh.push(SH(Math.cos(an)*1.5*K*gl,Math.sin(an)*1.5*K*gl,siren?"rgba(255,255,255,0.55)":vi?"rgba(45,226,230,0.65)":"rgba(255,45,149,0.55)"))}
          for(let a=0;a<14;a++){const an=a/14*Math.PI*2+0.2;sh.push(SH(Math.cos(an)*3.2*K*gl,Math.sin(an)*3.2*K*gl,siren?"rgba(120,160,255,0.35)":"rgba(123,47,247,0.4)"))}
        }
        const n=Math.round(lv*10);
        for(let k=1;k<=n;k++) sh.push(SH(2*K*Math.sin(k*0.9+t*5+i)*Math.min(1,k/4),1.1*K*k+1.6*K,mix(base,DPUR,k/10)));
      }
      e.textShadow=sh.length?sh.join(","):"none";
    });

    const P=(h,x,y,c)=>SH(x-home[h],y-hy[h],c);
    const sun=[];
    if(sp[OB] && lvs[OB]>=0.75 && t>=3.4){const rise=ease(cl((t-3.4)/1.6,0,1));const sy=-46*K-34*K*rise;const R=26*K*(1+(t>=8.6&&t<10?0.12*Math.sin((t-8.6)*6):0));for(let yy=-R;yy<=R;yy+=4.2*K){const f=(yy+R)/(2*R);if(f>0.5&&Math.floor((yy+R)/(4.2*K))%(f>0.8?2:3)===0) continue;const w=Math.sqrt(Math.max(0,R*R-yy*yy));for(let xx=-w;xx<=w+0.1;xx+=4.4*K){sun.push(P(OB,cx0+xx,sy+yy,mix("#ffd23f",PINK,f)))}}}
    const palm=(hi,bx,tt)=>{const out=[];if(sp[hi] && lvs[hi]>=0.75 && tt>=3.4){const gr=ease(cl((tt-3.4)/1.4,0,1)), h=72*K*gr, sway=7*K*Math.sin(tt*1.3+bx*0.01);for(let s=0;s<=h;s+=4*K) out.push(P(hi,bx+sway*(s/h)*(s/h),ground-s,DPUR));const topx=bx+sway, topy=ground-h;for(let fr=0;fr<7;fr++){const a=(-170+fr*23)*Math.PI/180, len=28*K*gr;for(let d=3*K;d<=len;d+=3.6*K){out.push(P(hi,topx+Math.cos(a)*d+2*K*Math.sin(tt*2+fr),topy+Math.sin(a)*d*0.8+0.014*d*d/K+1.5*K*Math.sin(tt*2.4+fr),d>len*0.55?"#0e4d5c":DPUR))}}}return out};

    if (sp[T1]) setV(sp[T1], ".22em", palm(T1,home[0]-70*K,t), ".1em", []);
    if (sp[T2]) setV(sp[T2], ".22em", palm(T2,home[N-1]+70*K,t), ".1em", []);

    const body=[],win=[],wheel=[],light=[],smoke=[],spark=[];
    const car=(x,y,col,police,tt)=>{for(let xx=-22*K;xx<=22*K;xx+=4.5*K) body.push(P(UB,x+xx,y,col));for(let xx=-10*K;xx<=10*K;xx+=4.5*K) body.push(P(UB,x+xx,y-5*K,col));if(police) for(let xx=-22*K;xx<=22*K;xx+=9*K) body.push(P(UB,x+xx,y+0.5*K,"#ffffff"));for(const xx of [-7*K,0,7*K]) win.push(P(VB,x+xx,y-5.5*K,"#bfefff"));for(const xx of [-14*K,14*K]){wheel.push(P(OB,x+xx,y+6*K,"#111111"));wheel.push(P(OB,x+xx,y+6*K,"#444444"))}light.push(P(IB,x+26*K,y-1*K,"#ffe27a"),P(IB,x+30*K,y-1*K,"rgba(255,226,122,0.6)"),P(IB,x+34*K,y-1*K,"rgba(255,226,122,0.3)"));if(police){const f=Math.floor(tt*10)%2;light.push(P(IB,x-3*K,y-11*K,f?RED:BLUE),P(IB,x+3*K,y-11*K,f?BLUE:RED))}};

    if(sp[UB] && sp[OB] && sp[VB] && sp[IB] && lvs[UB]>=0.75 && lvs[OB]>=0.75 && lvs[VB]>=0.75 && lvs[IB]>=0.75 && t>=5.0&&t<9.4){const cy=ground-10*K;car(policeX,cy,"#3a4a7a",true,t);car(carX(t),cy+carY(t),PINK,false,t);if(sp[EB] && t>=5.4&&t<6.2){for(let q=0;q<6;q++){smoke.push(P(EB,carX(t)-20*K-q*5*K,ground-4*K-q*3*K*(t-5.4),`rgba(${110+q*12},${110+q*12},${120+q*12},${(0.7-(t-5.4)*0.6).toFixed(2)})`))}};if(sp[AB]){const tl=t-7.3;if(tl>=0&&tl<0.5){for(let q=0;q<8;q++){spark.push(P(AB,carX(7.3)+hz(q,2)*40*tl*2,ground-8*K-Math.abs(hz(q,4))*60*K*tl+0.5*200*K*tl*tl,q%2?"#ffb703":"#ff6b35"))}}}};

    if (sp[UB]) setV(sp[UB], ".2em", body, ".1em", []);
    if (sp[VB]) setV(sp[VB], ".2em", win, ".1em", []);
    if (sp[IB]) setV(sp[IB], ".2em", light, ".1em", []);
    if (sp[EB]) setV(sp[EB], ".2em", smoke, ".1em", []);
    if (sp[AB]) setV(sp[AB], ".2em", spark, ".1em", []);
    if (sp[OB]) setV(sp[OB], ".2em", wheel, ".22em", sun);

    prevT=t;
  }

  setInterval(tick,40);
  tick();
}

// ============================================================
// WORD DATA
// ============================================================

// WORD 1: THANOS
const THANOS = [
  ["T", "Fjalla One",  38, -1,  -5,  0,     -3, P, slab(4, P0)],
  ["H", "Roboto Slab", 36,  0,   5, -0.05,   5, G, slab(4, G0)],
  ["A", "Dosis",       40,  0, -10, -0.05,  -6, P, slab(3, P0)],
  ["N", "Oswald",      36, -1,  10, -0.05,   4, G, slab(4, G0)],
  ["O", "Amatic SC",   44,  0,  -5, -0.06,   8, P, slab(3, P0)],
  ["S", "Yellowtail",  46,  0, -15, -0.03,  -2, G, null]
];

// WORD 2: GRAND THEFT AUTO VI
const GTA = [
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

// START ANIMATIONS
createThanosWord("canvas1", THANOS);
createGTAWord("canvas2", GTA);

/*
============================================================
HOW TO ADD WORD 3
============================================================

For a THANOS-style word (colorful streams):

const WORD3 = [
  ["L", "Font Name", size, spacing, skew, margin, lift, color, slab(...)]
  ...
];

createThanosWord("canvas3", WORD3);

For a GTA-style word (neon vice city):

const WORD3 = [
  ["L", "Font Name", "400", size, spacing, skew, margin, lift]
  ...
];

createGTAWord("canvas3", WORD3);
*/
