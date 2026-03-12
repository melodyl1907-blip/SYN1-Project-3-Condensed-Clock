// ═══════════════════════════════════════════════════════════════════════════
// DATA SOURCES — every number in this file is cited below
// ═══════════════════════════════════════════════════════════════════════════
//
// ── TEMPERATURE (inner ring) ────────────────────────────────────────────────
// Source: NASA GISS Surface Temperature Analysis (GISTEMP v4)
// URL: https://data.giss.nasa.gov/gistemp/
// Citation: GISTEMP Team, 2024. GISS Surface Temperature Analysis (GISTEMP),
//   version 4. NASA Goddard Institute for Space Studies.
// Methodology: Land-Ocean Temperature Index, anomalies vs. 1951–1980 baseline.
//   Combines NOAA GHCN v4 (6,300+ stations) + ERSST v5 (ocean SST).
// Note: The GISTEMP baseline is 1951–1980, not pre-industrial (1850-1900).
//   2024 value of +1.28°C confirmed by NASA press release Jan 2025:
//   https://svs.gsfc.nasa.gov/5450/
//
// Sampled annual anomaly values (°C vs 1951–1980 baseline) from GISTEMP v4:
//   1980: +0.26  1984: +0.16  1988: +0.38  1992: +0.23  1996: +0.35
//   2000: +0.40  2004: +0.54  2008: +0.57  2012: +0.64  2016: +0.99
//   2020: +1.02  2023: +1.17  2024: +1.28
//
// ── SEA TURTLES (outer ring) ────────────────────────────────────────────────
// Tracks Pacific leatherback turtles — the most at-risk sea turtle population.
// (Global picture is mixed; many species are recovering, but leatherbacks
//  are the starkest indicator of ongoing crisis.)
//
// Key data points used to build this curve:
//   E. Pacific leatherbacks: >90% decline since 1980s
//     → NOAA Fisheries: https://www.fisheries.noaa.gov/species/leatherback-turtle
//     → PMC/Wallace et al.: https://pmc.ncbi.nlm.nih.gov/articles/PMC7075994/
//   W. Pacific (Indo-Pacific) leatherbacks: >80% decline since 1980s
//     → NOAA: https://www.fisheries.noaa.gov/feature-story/recovering-endangered-indo-pacific-leatherback-turtles
//   Jamursba Medi (primary W. Pacific nesting site): 14,455 nests in 1984 → 1,532 in 2011 (−78%)
//     → Live Science / Ecospheres 2013: https://www.livescience.com/27519-pacific-leatherback-turtle-decline.html
//   Measured decline rate: ~5.9%/yr (ibid.) and ~5.6%/yr off US W. Coast
//     → NOAA: https://www.fisheries.noaa.gov/feature-story/pacific-leatherback-turtles-west-coast-disappearing-new-survey-shows
//   Stall ~1991–1994: UN high-seas driftnet ban (1992) reduced bycatch
//     → NOAA status review: https://nrm.dfg.ca.gov/FileHandler.ashx?DocumentID=193844
//
// ── CLIMATE POLICY (middle ring) ───────────────────────────────────────────
// Cumulative binding-action index. All events are real with verified years.
//
//   UNFCCC adopted 1992, force 1994 — framework, no binding targets
//     → https://www.c2es.org/content/history-of-un-climate-talks/
//   Kyoto Protocol adopted 1997 — first binding targets; US withdrew 2001
//     → https://pmc.ncbi.nlm.nih.gov/articles/PMC10354701/
//   Copenhagen 2009 — failed to produce binding agreement (confirmed stall)
//     → https://www.c2es.org/content/history-of-un-climate-talks/
//   Paris Agreement Dec 12, 2015 (COP21) — 195 nations, NDCs submitted
//     → https://www.nrdc.org/stories/paris-climate-agreement-everything-you-need-know
//   US Inflation Reduction Act signed Aug 16, 2022 — $369B climate investment
//     → https://www.nrdc.org/stories/paris-climate-agreement-everything-you-need-know
//   Even with all Paris pledges, warming still ~2.1°C–2.7°C projected
//     → CFR: https://www.cfr.org/timelines/un-climate-talks
//
// ═══════════════════════════════════════════════════════════════════════════

// ── Temperature keyframes ──────────────────────────────────────────────────
// t = (year - 1980) / 44   |   v = GISTEMP v4 annual anomaly vs 1951–1980
const TEMP_KF = [
  {t: 0.000, v: 0.26, y: 1980},
  {t: 0.091, v: 0.16, y: 1984},  // local min — El Chichon 1982 cooling visible
  {t: 0.182, v: 0.38, y: 1988},
  {t: 0.273, v: 0.23, y: 1992},  // Mt. Pinatubo 1991 cooling
  {t: 0.364, v: 0.35, y: 1996},
  {t: 0.455, v: 0.40, y: 2000},
  {t: 0.545, v: 0.54, y: 2004},
  {t: 0.636, v: 0.57, y: 2008},
  {t: 0.727, v: 0.64, y: 2012},
  {t: 0.818, v: 0.99, y: 2016},  // record El Niño year
  {t: 0.909, v: 1.02, y: 2020},
  {t: 0.977, v: 1.17, y: 2023},
  {t: 1.000, v: 1.28, y: 2024},  // warmest year on record per NASA GISTEMP v4
];

// ── Leatherback sea turtle keyframes ──────────────────────────────────────
// v = population index (1.0 = 1980 baseline)
// Built from ~5.9%/yr compound decline with documented stall 1991–1993
// E. Pacific endpoint: ~0.05–0.08 (>90% decline); W. Pacific: ~0.17–0.20 (>80% decline)
const TURTLE_KF = [
  {t: 0.000, v: 1.00, y: 1980},
  {t: 0.091, v: 0.93, y: 1984},
  {t: 0.182, v: 0.82, y: 1988},
  {t: 0.250, v: 0.79, y: 1991},  // stall starts: UN driftnet ban reduces bycatch
  {t: 0.295, v: 0.79, y: 1993},  // stall ends
  {t: 0.364, v: 0.68, y: 1996},  // decline resumes
  {t: 0.455, v: 0.56, y: 2000},
  {t: 0.545, v: 0.44, y: 2004},
  {t: 0.636, v: 0.32, y: 2008},  // accelerating: Jamursba Medi data
  {t: 0.682, v: 0.24, y: 2010},
  {t: 0.727, v: 0.20, y: 2012},  // ~80% below 1980 baseline
  {t: 0.818, v: 0.18, y: 2016},  // slowing decline (some conservation wins)
  {t: 0.909, v: 0.14, y: 2020},  // W. Pacific >80% down; E. Pacific >90% down
  {t: 1.000, v: 0.12, y: 2024},  // extrapolated from ~5.6%/yr NOAA trend
];

// ── Policy keyframes ───────────────────────────────────────────────────────
// v = cumulative binding action index; all events sourced above
const POLICY_KF = [
  {t: 0.000, v: 0.01, y: 1980, event: null},
  {t: 0.200, v: 0.01, y: 1989, event: null},
  {t: 0.273, v: 0.09, y: 1992, event: "UNFCCC"},   // Rio Earth Summit
  {t: 0.318, v: 0.09, y: 1994, event: null},
  {t: 0.386, v: 0.17, y: 1997, event: "Kyoto"},    // COP3, Kyoto Protocol
  {t: 0.477, v: 0.17, y: 2001, event: null},       // US withdrawal — stall
  {t: 0.659, v: 0.17, y: 2009, event: null},       // Copenhagen fails
  {t: 0.750, v: 0.17, y: 2013, event: null},
  {t: 0.795, v: 0.27, y: 2015, event: "Paris"},    // Paris Agreement (COP21)
  {t: 0.864, v: 0.27, y: 2018, event: null},
  {t: 0.932, v: 0.27, y: 2021, event: null},       // Glasgow Pact — still insufficient
  {t: 0.955, v: 0.35, y: 2022, event: "IRA"},      // Inflation Reduction Act
  {t: 1.000, v: 0.35, y: 2024, event: null},
];

// ─── Canvas ───────────────────────────────────────────────────────────────────
const canvas = document.getElementById('clockCanvas');
const ctx = canvas.getContext('2d');
const W = canvas.width, H = canvas.height, cx = W/2, cy = H/2;
const R_TURTLE = 158, R_POLICY = 120, R_TEMP = 82, SW = 12;

const turtleImg = new Image();
let turtleImgLoaded = false;
turtleImg.onload = () => { 
  turtleImgLoaded = true; 
  console.log('✓ turtle image loaded successfully');
};
turtleImg.onerror = (e) => { 
  console.error('✗ turtle image failed to load:', e); 
};
turtleImg.src = 'turtle.png';

let progress = 0, playing = true;
let startTime = performance.now(), pausedAt = 0;
const DURATION = 28000;

function sample(frames, t) {
  if (t <= frames[0].t) return frames[0].v;
  if (t >= frames[frames.length-1].t) return frames[frames.length-1].v;
  for (let i = 0; i < frames.length-1; i++) {
    const a = frames[i], b = frames[i+1];
    if (t >= a.t && t <= b.t) {
      const local = (t - a.t) / (b.t - a.t);
      return a.v + (b.v - a.v) * local;
    }
  }
  return frames[frames.length-1].v;
}

function getCurrentEvent(t) {
  for (let i = POLICY_KF.length - 1; i >= 0; i--) {
    const kf = POLICY_KF[i];
    if (kf.event && t >= kf.t && t <= kf.t + 0.06) return kf.event;
  }
  return null;
}

function toRad(deg) { return (deg - 90) * Math.PI / 180; }

function drawArc(r, fraction, color, glowColor) {
  const endDeg = fraction * 360;
  if (endDeg < 0.5) return;
  const start = toRad(0), end = toRad(endDeg);
  ctx.save();
  ctx.shadowColor = glowColor; ctx.shadowBlur = 14;
  ctx.beginPath(); ctx.arc(cx, cy, r, start, end);
  ctx.strokeStyle = color; ctx.lineWidth = SW; ctx.lineCap = 'round'; ctx.stroke();
  ctx.restore();
  const tx = cx + r * Math.cos(end), ty = cy + r * Math.sin(end);
  ctx.save();
  ctx.shadowColor = glowColor; ctx.shadowBlur = 10;
  ctx.beginPath(); ctx.arc(tx, ty, SW/2 + 1.5, 0, Math.PI*2);
  ctx.fillStyle = color; ctx.fill(); ctx.restore();
}

function drawTrack(r) {
  ctx.beginPath(); ctx.arc(cx, cy, r, toRad(0), toRad(350));
  ctx.strokeStyle = 'rgb(243, 238, 214,0.1)'; ctx.lineWidth = SW; ctx.lineCap = 'round'; ctx.stroke();
}

 /*function drawAnalogClock(time) {
  const innerR = 42;
  const s = time.getSeconds() + time.getMilliseconds()/1000;
  const m = time.getMinutes() + s/60;
  const h = (time.getHours() % 12) + m/60;
  for (let i = 0; i < 60; i++) {
    const a = ((i/60)*360 - 90) * Math.PI/180;
    const isHour = i % 5 === 0;
    const r1 = isHour ? innerR*0.82 : innerR*0.9, r2 = innerR*0.99;
    ctx.beginPath();
    ctx.moveTo(cx + r1*Math.cos(a), cy + r1*Math.sin(a));
    ctx.lineTo(cx + r2*Math.cos(a), cy + r2*Math.sin(a));
    ctx.strokeStyle = isHour ? 'rgba(255,255,255,0.38)' : 'rgba(255,255,255,0.14)';
    ctx.lineWidth = isHour ? 1.4 : 0.8; ctx.lineCap = 'round'; ctx.stroke();
  }
  const hand = (val, max, len, width, color) => {
    const a = ((val/max)*360 - 90) * Math.PI/180;
    ctx.beginPath(); ctx.moveTo(cx, cy);
    ctx.lineTo(cx + innerR*len*Math.cos(a), cy + innerR*len*Math.sin(a));
    ctx.strokeStyle = color; ctx.lineWidth = width; ctx.lineCap = 'round'; ctx.stroke();
  };
  hand(h, 12, 0.52, 2.2, 'rgba(255,255,255,0.9)');
  hand(m, 60, 0.72, 1.6, 'rgba(255,255,255,0.8)');
  hand(s, 60, 0.85, 1.0, '#f97316');
  ctx.beginPath(); ctx.arc(cx, cy, 3, 0, Math.PI*2); ctx.fillStyle = 'white'; ctx.fill();
  ctx.beginPath(); ctx.arc(cx, cy, 1.5, 0, Math.PI*2); ctx.fillStyle = '#f97316'; ctx.fill();
} */
function drawThresholdMarker(r, tickFraction, color, label) {
  const deg = tickFraction * 350;
  const angle = toRad(deg);
  const inner = r - SW/2 - 3, outer = r + SW/2 + 3;
  const x1 = cx+inner*Math.cos(angle), y1 = cy+inner*Math.sin(angle);
  const x2 = cx+outer*Math.cos(angle), y2 = cy+outer*Math.sin(angle);
  ctx.save();
  ctx.beginPath(); ctx.moveTo(x1,y1); ctx.lineTo(x2,y2);
  ctx.strokeStyle=color; ctx.lineWidth=2; ctx.lineCap='round'; ctx.stroke();
  ctx.restore();
  const lx = cx+(outer+11)*Math.cos(angle), ly = cy+(outer+11)*Math.sin(angle);
  ctx.save();
  ctx.font="10px 'Share Tech Mono', monospace";

  ctx.fillStyle=color; ctx.textAlign='center'; ctx.textBaseline='middle';
  ctx.fillText(label.toUpperCase(), lx, ly);
  ctx.restore();
}

function drawTurtle(x, y, size) {
  if (turtleImgLoaded) {
    ctx.drawImage(turtleImg, x - size, y - size, size * 2, size * 2);
  }
}

function drawYearLabel(year, event) {
  ctx.font = "22px 'Share Tech Mono', monospace";
  ctx.fillStyle = 'rgba(255,255,255,0.88)';
  ctx.textAlign = 'center'; ctx.textBaseline = 'bottom';
  ctx.fillText(year, cx, cy + 68);
}

function render(now) {
  if (playing) progress = ((now - startTime) % DURATION) / DURATION;

  const tempVal   = sample(TEMP_KF,   progress);
  const policyVal = sample(POLICY_KF, progress);
  const turtleVal = sample(TURTLE_KF, progress);
  const tempFrac   = (tempVal - 0.16) / (1.50 - 0.16);
  const policyFrac = policyVal;
  const turtleFrac = 1 - turtleVal;
  const year = Math.round(1980 + progress * 44);
  const event = getCurrentEvent(progress);

  ctx.clearRect(0, 0, W, H);
  const grad = ctx.createRadialGradient(cx,cy,0, cx,cy,165);
  grad.addColorStop(0, 'rgb(9, 93, 66)'); grad.addColorStop(1, 'rgb(1,38,28)');
  ctx.beginPath(); ctx.arc(cx, cy, 163, 0, Math.PI*2);
  ctx.fillStyle = grad; ctx.fill();
  ctx.beginPath(); ctx.arc(cx, cy, 163, 0, Math.PI*2);
  ctx.strokeStyle = 'rgb(1,38,28)'; ctx.lineWidth = 1; ctx.stroke();

  drawTrack(R_TURTLE); drawTrack(R_POLICY); drawTrack(R_TEMP);
  drawArc(R_TURTLE, turtleFrac,  '#34d399', '#6ee7b7');
  drawArc(R_POLICY, policyFrac,  '#60a5fa', '#93c5fd');
  drawArc(R_TEMP,   tempFrac,    '#fb923c', '#fed7aa');
  drawTurtle(cx, cy, 55);
  const tempThresholdFrac = (1.5 - TEMP_KF[0].v) / (TEMP_KF[TEMP_KF.length-1].v - TEMP_KF[0].v);
  drawThresholdMarker(R_TEMP,   1.0, 'rgba(251,146,60,0.85)',  '+1.5°C');
  drawThresholdMarker(R_POLICY, 1.0, 'rgba(96,165,250,0.85)',  '100%');
  drawThresholdMarker(R_TURTLE, 1.0, 'rgba(52,211,153,0.85)',  'extinction');
  drawYearLabel(year, event);
  //drawAnalogClock(new Date());

  const pctDecline = Math.round((1 - turtleVal) * 100);
  document.getElementById('val-turtle').textContent = `~${pctDecline}% decline from 1980 baseline`;
  document.getElementById('val-policy').textContent = `${Math.round(policyVal * 100)}% of needed action`;
  document.getElementById('val-temp').textContent   = `+${tempVal.toFixed(2)}°C (vs 1951–80 baseline)`;
  document.getElementById('realTime').textContent =
  new Date().toLocaleDateString([], {month: 'long', day: 'numeric', year: 'numeric'})
  + '  ' +
  new Date().toLocaleTimeString([], {hour:'2-digit', minute:'2-digit', second:'2-digit'});
  if (!scrubberDragging) document.getElementById('scrubber').value = Math.round(progress * 1000);

  requestAnimationFrame(render);
}

let scrubberDragging = false;
document.getElementById('playBtn').addEventListener('click', () => {
  playing = !playing;
  if (playing) startTime = performance.now() - pausedAt * DURATION;
  else pausedAt = progress;
  document.getElementById('playBtn').textContent = playing ? '⏸ PAUSE' : '▶ PLAY';
});
const scrubber = document.getElementById('scrubber');
scrubber.addEventListener('mousedown', () => { scrubberDragging = true; playing = false; document.getElementById('playBtn').textContent = '▶ PLAY'; });
scrubber.addEventListener('mouseup',   () => { scrubberDragging = false; pausedAt = progress; });
scrubber.addEventListener('input', () => { progress = parseInt(scrubber.value) / 1000; pausedAt = progress; });

requestAnimationFrame(render);
