/* ============================================================================
   IVAN.DEV v5 MUSEUM GRADE — Runtime & Three.js Orchestration (app.js)
   - Imports real WebGL Three.js scenes from ./scenes3d.js:
     1) initBooks3D (3 physical hardcover 3D skill books w/ Raycaster + tabs)
     2) initBlackPlanet3D (full-bleed obsidian Earth w/ GLSL Fresnel + 8 cities)
     3) initEngravedMountains3D (footer engraved wireframe mountains + 72 pines)
   - Drives Hero Dot-Matrix Pillar, Dual-Cord Verlet Acrylic Lanyard + Drifting
     Topographic Contours, 3 Dot-Matrix Icons, Split-Bay CRT Terminal, Direct
     In-Site Live Viewer Modal, and 4-Mode Hardware Scanner w/ PIXEL DEFENSE!
   ============================================================================ */

import { initBooks3D, initBlackPlanet3D, initEngravedMountains3D } from "./scenes3d.js";

// ============================================================================
// 0. OFFSCREEN VIRTUALIZATION + GRID TRACERS + SCROLL-SPY + SPOTLIGHT CARDS
// ============================================================================
const visMap = new Map();
const visObserver = "IntersectionObserver" in window
  ? new IntersectionObserver((entries) => {
      entries.forEach((e) => visMap.set(e.target, e.isIntersecting));
    }, { rootMargin: "180px 0px" })
  : null;

function trackVis(el) {
  if (!el) return;
  visMap.set(el, true);
  visObserver?.observe(el);
}
function isVis(el) {
  return !el ? false : (visMap.get(el) !== false);
}

const railPulse1 = document.getElementById("rail-pulse-1");
const railPulse2 = document.getElementById("rail-pulse-2");
const scrollProgressBar = document.getElementById("scroll-progress-bar");
const navLinks = Array.from(document.querySelectorAll("#main-nav a"));
const navSections = navLinks
  .map((a) => ({ a, el: document.querySelector(a.getAttribute("href")) }))
  .filter((x) => x.el);

window.addEventListener("scroll", () => {
  const maxS = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
  const p = Math.max(0, Math.min(1, window.scrollY / maxS));
  if (scrollProgressBar) scrollProgressBar.style.transform = `scaleX(${p.toFixed(4)})`;
  if (railPulse1) railPulse1.style.transform = `translate3d(0, ${(p * window.innerHeight * 0.85).toFixed(1)}px, 0)`;
  if (railPulse2) railPulse2.style.transform = `translate3d(0, ${((1 - p) * window.innerHeight * 0.82).toFixed(1)}px, 0)`;

  const probe = window.scrollY + 180;
  let active = navSections[0];
  for (const s of navSections) {
    if (s.el.offsetTop <= probe) active = s;
  }
  navLinks.forEach((a) => a.classList.toggle("is-active", active && a === active.a));
}, { passive: true });

if ("IntersectionObserver" in window) {
  const revIO = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) {
        e.target.classList.remove("is-hidden");
        revIO.unobserve(e.target);
      }
    });
  }, { threshold: 0.05 });
  document.querySelectorAll(".reveal").forEach((el) => {
    if (el.getBoundingClientRect().top > window.innerHeight * 0.96) {
      el.classList.add("is-hidden");
      revIO.observe(el);
    }
  });
}

document.querySelectorAll(".spotlight-card").forEach((card) => {
  card.addEventListener("pointermove", (e) => {
    const r = card.getBoundingClientRect();
    card.style.setProperty("--mx", `${(e.clientX - r.left).toFixed(0)}px`);
    card.style.setProperty("--my", `${(e.clientY - r.top).toFixed(0)}px`);
  });
});

const toastEl = document.getElementById("toast");
let toastTimer = null;
function showToast(msg) {
  if (!toastEl) return;
  toastEl.textContent = msg;
  toastEl.classList.add("is-show");
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => toastEl.classList.remove("is-show"), 2400);
}

// ============================================================================
// 1. HERO FINE-STIPPLE DOT-MATRIX LIGHT PILLAR + WARP CTA + ROTARY WHEEL
// ============================================================================
const heroCanvas = document.getElementById("hero-beam-canvas");
trackVis(heroCanvas);
if (heroCanvas) {
  const hctx = heroCanvas.getContext("2d");
  let ht = 0;
  const drawHeroBeam = () => {
    if (hctx && isVis(heroCanvas)) {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = heroCanvas.clientWidth || window.innerWidth;
      const h = heroCanvas.clientHeight || window.innerHeight;
      if (heroCanvas.width !== Math.floor(w * dpr) || heroCanvas.height !== Math.floor(h * dpr)) {
        heroCanvas.width = Math.floor(w * dpr);
        heroCanvas.height = Math.floor(h * dpr);
      }
      hctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      hctx.clearRect(0, 0, w, h);

      ht += 0.02;
      const cx = w * 0.5;
      const floorY = h * 0.94;

      const wash = hctx.createRadialGradient(cx, floorY, 6, cx, floorY * 0.84, Math.max(w * 0.42, 380));
      wash.addColorStop(0, "rgba(182, 168, 255, 0.52)");
      wash.addColorStop(0.28, "rgba(116, 102, 245, 0.22)");
      wash.addColorStop(0.65, "rgba(56, 46, 160, 0.07)");
      wash.addColorStop(1, "rgba(2, 2, 4, 0)");
      hctx.fillStyle = wash;
      hctx.fillRect(0, 0, w, h);

      const step = w < 640 ? 9 : 6;
      const coreSpread = w < 640 ? 950 : 1900;
      const wideSpread = w * w * 0.16;

      for (let y = step; y < h; y += step) {
        const ny = y / h;
        const floorCurve = Math.pow(Math.max(0, 1 - Math.abs(ny - 0.92) * 5.2), 2.1);
        for (let x = step; x < w; x += step) {
          const dx = Math.abs(x - cx);
          const col = Math.exp(-(dx * dx) / coreSpread) * (0.22 + ny * 0.88);
          const flare = floorCurve * Math.exp(-(dx * dx) / wideSpread) * 0.92;
          const shimmer = 0.72 + 0.28 * Math.sin(y * 0.055 - ht * 2.8 + dx * 0.02);
          const a = Math.min(1, (col + flare) * shimmer);
          if (a > 0.065) {
            if (a > 0.72) hctx.fillStyle = `rgba(246, 244, 255, ${a.toFixed(2)})`;
            else if (a > 0.36) hctx.fillStyle = `rgba(192, 178, 255, ${a.toFixed(2)})`;
            else hctx.fillStyle = `rgba(124, 108, 245, ${(a * 0.92).toFixed(2)})`;
            hctx.fillRect(x, y, 1.9, 1.9);
          }
        }
      }
    }
    window.requestAnimationFrame(drawHeroBeam);
  };
  window.requestAnimationFrame(drawHeroBeam);
}

const ctaCanvas = document.getElementById("cta-spark-canvas");
trackVis(ctaCanvas);
if (ctaCanvas) {
  const cctx = ctaCanvas.getContext("2d");
  let ct = 0;
  const drawCta = () => {
    if (cctx && isVis(ctaCanvas)) {
      const w = ctaCanvas.clientWidth || 260;
      const h = ctaCanvas.clientHeight || 54;
      if (ctaCanvas.width !== w || ctaCanvas.height !== h) { ctaCanvas.width = w; ctaCanvas.height = h; }
      cctx.clearRect(0, 0, w, h);
      ct += 0.022;
      const cx = w * 0.5, cy = h * 0.5;
      for (let i = 0; i < 24; i++) {
        const a = (i / 24) * Math.PI * 2 + ct * 0.18;
        const cycle = ((ct * 0.7 + i * 0.19) % 1);
        const r0 = 8 + cycle * w * 0.32;
        const r1 = r0 + 12 + cycle * 22;
        const op = Math.sin(cycle * Math.PI) * 0.55;
        cctx.strokeStyle = `rgba(232, 226, 255, ${op.toFixed(2)})`;
        cctx.lineWidth = 1;
        cctx.beginPath();
        cctx.moveTo(cx + Math.cos(a) * r0, cy + Math.sin(a) * r0 * 0.38);
        cctx.lineTo(cx + Math.cos(a) * r1, cy + Math.sin(a) * r1 * 0.38);
        cctx.stroke();
      }
    }
    window.requestAnimationFrame(drawCta);
  };
  window.requestAnimationFrame(drawCta);
}

const WHEEL_ITEMS = [
  "Three.js 3D и физика",
  "Админка с телефона",
  "Telegram Web App",
  "Квиз → Telegram",
  "Дизайн без шаблонов"
];
const wheelTrack = document.getElementById("wheel-track");
let wheelIdx = 1;
const wheelEls = [];
if (wheelTrack) {
  WHEEL_ITEMS.forEach((label, i) => {
    const el = document.createElement("div");
    el.className = "wheel-item";
    el.textContent = label;
    el.addEventListener("click", () => { wheelIdx = i; renderWheel(); });
    wheelTrack.appendChild(el);
    wheelEls.push(el);
  });
}
function renderWheel() {
  wheelEls.forEach((el, i) => {
    let diff = i - wheelIdx;
    if (diff > 2) diff -= WHEEL_ITEMS.length;
    if (diff < -2) diff += WHEEL_ITEMS.length;
    el.classList.toggle("is-active", diff === 0);
    el.style.transform = `translate3d(0, calc(-50% + ${diff * 42}px), 0) scale(${diff === 0 ? 1 : 0.86})`;
    el.style.opacity = diff === 0 ? "1" : Math.abs(diff) === 1 ? "0.42" : "0.12";
  });
}
renderWheel();
window.setInterval(() => { wheelIdx = (wheelIdx + 1) % WHEEL_ITEMS.length; renderWheel(); }, 2700);

const TYPE_LINES = [
  "САЙТЫ · THREE.JS 3D · TELEGRAM WEB APP · 0 ₽ АБОНЕНТКИ.",
  "4 ЖИВЫХ ФЛАГМАНА В СЕТИ · ЧЕЛЯБИНСК И ВСЯ РФ.",
  "БЕСПЛАТНЫЙ ПРОТОТИП ЗА 1–2 ДНЯ · ПРЯМАЯ РАЗРАБОТКА."
];
const typebarEl = document.getElementById("typebar-text");
let tLine = 0, tChar = 0, tDir = 1;
if (typebarEl) {
  window.setInterval(() => {
    const str = TYPE_LINES[tLine];
    tChar += tDir;
    if (tChar >= str.length + 14) tDir = -1;
    if (tChar <= 0) { tDir = 1; tLine = (tLine + 1) % TYPE_LINES.length; }
    typebarEl.textContent = str.slice(0, Math.max(0, Math.min(str.length, tChar)));
  }, 62);
}

// ============================================================================
// 2. 3 ANIMATED DOT-MATRIX CAPABILITY ICONS
// ============================================================================
const dotCanvases = Array.from(document.querySelectorAll(".dot-icon-canvas"));
dotCanvases.forEach((c) => trackVis(c));

if (dotCanvases.length) {
  let dt = 0;
  const TERM_GLYPH = [
    "00000000000", "01100000000", "00110000000", "00011000000",
    "00001100000", "00011000000", "00110000000", "01100011110", "00000000000"
  ];
  const CUBE_V = [[-1,-1,-1],[1,-1,-1],[1,1,-1],[-1,1,-1],[-1,-1,1],[1,-1,1],[1,1,1],[-1,1,1]];
  const CUBE_E = [[0,1],[1,2],[2,3],[3,0],[4,5],[5,6],[6,7],[7,4],[0,4],[1,5],[2,6],[3,7]];

  const drawDotIcons = () => {
    dt += 0.035;
    dotCanvases.forEach((canvas) => {
      if (!isVis(canvas)) return;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;
      const w = canvas.width, h = canvas.height;
      ctx.clearRect(0, 0, w, h);
      const kind = canvas.dataset.dotIcon;

      if (kind === "terminal") {
        const cell = 9, ox = 10, oy = 18, blink = Math.sin(dt * 3.5) > 0;
        for (let r = 0; r < TERM_GLYPH.length; r++) {
          for (let c = 0; c < TERM_GLYPH[r].length; c++) {
            const on = TERM_GLYPH[r][c] === "1";
            const isCursor = r === 7 && c >= 6 && c <= 9;
            if (on && (!isCursor || blink)) {
              ctx.fillStyle = isCursor ? "#c4b5fd" : "#ffffff";
              ctx.fillRect(ox + c * cell, oy + r * cell, 5, 5);
            } else {
              ctx.fillStyle = "rgba(255,255,255,0.07)";
              ctx.fillRect(ox + c * cell + 1, oy + r * cell + 1, 3, 3);
            }
          }
        }
      } else if (kind === "cube") {
        const ay = dt * 0.7, ax = 0.55 + Math.sin(dt * 0.5) * 0.25;
        const cy = Math.cos(ay), sy = Math.sin(ay), cx = Math.cos(ax), sx = Math.sin(ax);
        const proj = CUBE_V.map(([vx, vy, vz]) => {
          const x1 = vx * cy - vz * sy, z1 = vx * sy + vz * cy;
          const y2 = vy * cx - z1 * sx, z2 = vy * sx + z1 * cx;
          const s = 92 / (3.4 - z2);
          return [w * 0.5 + x1 * s, h * 0.5 + y2 * s, z2];
        });
        CUBE_E.forEach(([a, b]) => {
          const p0 = proj[a], p1 = proj[b];
          for (let k = 0; k <= 7; k++) {
            const t = k / 7;
            const px = p0[0] + (p1[0] - p0[0]) * t;
            const py = p0[1] + (p1[1] - p0[1]) * t;
            const depth = 0.45 + ((p0[2] + p1[2]) * 0.5 + 1.5) * 0.22;
            ctx.fillStyle = `rgba(236, 234, 228, ${Math.min(1, depth).toFixed(2)})`;
            ctx.fillRect(px - 2, py - 2, 4, 4);
          }
        });
      } else {
        const cx = w * 0.5, cy = h * 0.5;
        for (let r = 8; r <= 48; r += 8) {
          const cnt = Math.max(6, Math.floor(r * 0.48));
          const wave = 0.35 + 0.65 * Math.pow(0.5 + 0.5 * Math.sin(dt * 2.2 - r * 0.14), 2);
          for (let i = 0; i < cnt; i++) {
            const ang = (i / cnt) * Math.PI * 2 + dt * (r % 16 === 0 ? 0.35 : -0.25);
            ctx.fillStyle = r < 24
              ? `rgba(255, 255, 255, ${wave.toFixed(2)})`
              : `rgba(206, 198, 255, ${(wave * 0.82).toFixed(2)})`;
            ctx.fillRect(cx + Math.cos(ang) * r - 2, cy + Math.sin(ang) * r - 2, 3.6, 3.6);
          }
        }
      }
    });
    window.requestAnimationFrame(drawDotIcons);
  };
  window.requestAnimationFrame(drawDotIcons);
}

// ============================================================================
// 3. THREE.JS 3D HARDCOVER SKILL BOOKS + 3-TAB HORIZONTAL RAIL
// ============================================================================
const booksCanvas = document.getElementById("books-3d-canvas");
const bookTabs = Array.from(document.querySelectorAll("[data-book-tab]"));
trackVis(booksCanvas);

function setBookTabUI(idx) {
  bookTabs.forEach((t) => {
    const on = Number(t.dataset.bookTab) === idx;
    t.classList.toggle("is-active", on);
    t.setAttribute("aria-selected", String(on));
  });
}

const books3d = initBooks3D(booksCanvas, isVis, (clickedIdx) => {
  setBookTabUI(clickedIdx);
});

bookTabs.forEach((t) => {
  t.addEventListener("click", () => {
    const idx = Number(t.dataset.bookTab);
    setBookTabUI(idx);
    books3d?.setActive(idx);
  });
});

// ============================================================================
// 4. FULL-STAGE 5-LAYER FROSTED VINYL LANYARD + CANVAS CARD FACE + CONTOURS
// ============================================================================
const lanyardStage = document.getElementById("lanyard-stage");
const topoCanvas = document.getElementById("topo-canvas");
const lanyardCanvas = document.getElementById("lanyard-canvas");
const badgeFaceCanvas = document.getElementById("badge-face-canvas");
const idCardAnchor = document.getElementById("id-card-anchor");
const idCardEl = document.getElementById("id-card");
const idCardFoil = document.getElementById("id-card-foil");
const flingBadgeBtn = document.getElementById("fling-badge-btn");

trackVis(lanyardStage);

// High-DPI 696x1032 Matte Cardstock Print Inside the Frosted Clear-PVC Pouch
function renderBadgeFace() {
  if (!badgeFaceCanvas) return;
  const ctx = badgeFaceCanvas.getContext("2d");
  if (!ctx) return;
  const W = badgeFaceCanvas.width;   // 696
  const H = badgeFaceCanvas.height;  // 1032

  ctx.clearRect(0, 0, W, H);

  // Outer clear frosted PVC channel border (shows around the inner card insert!)
  const outerG = ctx.createLinearGradient(0, 0, W, H);
  outerG.addColorStop(0, "#1c202a");
  outerG.addColorStop(0.5, "#12151c");
  outerG.addColorStop(1, "#1a1e28");
  ctx.fillStyle = outerG;
  ctx.fillRect(0, 0, W, H);

  // Subtle frosted top header flap above heat-seal line (y: 0..102)
  const flapG = ctx.createLinearGradient(0, 0, 0, 102);
  flapG.addColorStop(0, "rgba(210, 228, 255, 0.14)");
  flapG.addColorStop(0.6, "rgba(180, 204, 240, 0.04)");
  flapG.addColorStop(1, "rgba(0, 0, 0, 0.25)");
  ctx.fillStyle = flapG;
  ctx.fillRect(0, 0, W, 102);

  // Inner Matte Charcoal-Graphite Cardstock Insert (Inset inside 11px clear PVC weld!)
  const ix = 22, iy = 108, iw = W - 44, ih = H - 130;
  ctx.save();
  ctx.beginPath();
  ctx.roundRect(ix, iy, iw, ih, 14);
  ctx.clip();

  const cardG = ctx.createLinearGradient(ix, iy, ix + iw, iy + ih);
  cardG.addColorStop(0, "#16181e");
  cardG.addColorStop(0.42, "#0f1014");
  cardG.addColorStop(0.75, "#111318");
  cardG.addColorStop(1, "#0b0c10");
  ctx.fillStyle = cardG;
  ctx.fillRect(ix, iy, iw, ih);

  // Subtle soft studio diagonal falloff across matte cardstock
  const softLight = ctx.createRadialGradient(ix + iw * 0.22, iy + ih * 0.18, 20, ix + iw * 0.45, iy + ih * 0.42, iw * 0.95);
  softLight.addColorStop(0, "rgba(212, 226, 250, 0.075)");
  softLight.addColorStop(0.5, "rgba(180, 198, 230, 0.02)");
  softLight.addColorStop(1, "rgba(0, 0, 0, 0)");
  ctx.fillStyle = softLight;
  ctx.fillRect(ix, iy, iw, ih);

  // Giant ultra-subtle ghosted "26" watermark in lower-right quadrant (DesignCode signature!)
  ctx.font = "600 390px 'Onest', sans-serif";
  ctx.fillStyle = "rgba(255, 255, 255, 0.036)";
  ctx.textAlign = "right";
  ctx.textBaseline = "alphabetic";
  ctx.fillText("26", ix + iw - 8, iy + 688);

  // Fine vertical registration hairline behind mid metadata
  ctx.strokeStyle = "rgba(255, 255, 255, 0.075)";
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(W * 0.5, iy + 465);
  ctx.lineTo(W * 0.5, iy + 640);
  ctx.stroke();

  // --- TOP HEADER ROW: Geometric Cube Emblem + IVAN.DEV + NO 00001 ---
  const padL = ix + 40;
  const padR = ix + iw - 40;

  // Faceted Cube Icon (24x24)
  ctx.save();
  ctx.translate(padL, iy + 54);
  ctx.fillStyle = "#e8ebf2";
  ctx.beginPath();
  ctx.moveTo(12, 0); ctx.lineTo(24, 6.5); ctx.lineTo(12, 13); ctx.lineTo(0, 6.5);
  ctx.closePath(); ctx.fill();
  ctx.fillStyle = "#7c8496";
  ctx.beginPath();
  ctx.moveTo(0, 6.5); ctx.lineTo(12, 13); ctx.lineTo(12, 25); ctx.lineTo(0, 18.5);
  ctx.closePath(); ctx.fill();
  ctx.fillStyle = "#adb6c8";
  ctx.beginPath();
  ctx.moveTo(24, 6.5); ctx.lineTo(24, 18.5); ctx.lineTo(12, 25); ctx.lineTo(12, 13);
  ctx.closePath(); ctx.fill();
  ctx.restore();

  ctx.textAlign = "left";
  ctx.textBaseline = "alphabetic";
  ctx.font = "700 24px 'Tektur', 'Onest', sans-serif";
  ctx.fillStyle = "#eceef4";
  ctx.fillText("I V A N . D E V", padL + 38, iy + 75);

  ctx.textAlign = "right";
  ctx.font = "400 21px 'JetBrains Mono', monospace";
  ctx.fillStyle = "rgba(214, 222, 238, 0.48)";
  ctx.fillText("NO 00001", padR, iy + 74);

  // Sub-kicker row
  ctx.textAlign = "left";
  ctx.font = "400 18px 'JetBrains Mono', monospace";
  ctx.fillStyle = "rgba(212, 220, 236, 0.44)";
  ctx.fillText("DIRECT ACCESS  ·  PRO PASS", padL, iy + 132);

  // --- HERO TITLE: PRO / ACCESS ---
  ctx.font = "600 120px 'Onest', sans-serif";
  ctx.fillStyle = "#efeff5";
  ctx.fillText("PRO", padL - 4, iy + 318);
  ctx.fillText("ACCESS", padL - 4, iy + 432);

  // --- DEV LINE + DIRECT PASS PILL + TRACK: ALL ACCESS ---
  ctx.font = "400 19px 'JetBrains Mono', monospace";
  ctx.fillStyle = "rgba(218, 224, 238, 0.56)";
  ctx.fillText("DEV: IVAN VLADIMIROVICH", padL, iy + 528);

  // Crisp bordered rectangular status pill [ DIRECT PASS ]
  ctx.fillStyle = "rgba(255, 255, 255, 0.025)";
  ctx.strokeStyle = "rgba(218, 228, 246, 0.22)";
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.roundRect(padL, iy + 566, 222, 50, 5);
  ctx.fill();
  ctx.stroke();

  ctx.font = "600 18px 'JetBrains Mono', monospace";
  ctx.fillStyle = "#eceef4";
  ctx.fillText("DIRECT PASS", padL + 22, iy + 598);

  ctx.font = "400 18px 'JetBrains Mono', monospace";
  ctx.fillStyle = "rgba(214, 222, 238, 0.48)";
  ctx.fillText("TRACK: ALL ACCESS", W * 0.5 + 24, iy + 598);

  // --- CRISP VARIABLE-WIDTH BARCODE + ADMIT ONE ---
  const barPattern = [3, 1, 2, 1, 4, 2, 1, 2, 1, 3, 1, 1, 4, 1, 2, 3, 1, 2, 1, 3, 2, 1, 4, 1, 1, 2, 3, 1, 2, 1, 4, 2];
  let bx = padL;
  const by = iy + 686;
  const bh = 62;
  ctx.fillStyle = "rgba(226, 232, 244, 0.82)";
  barPattern.forEach((wUnit, idx) => {
    const bw = wUnit * 4.1;
    if (idx % 2 === 0) {
      ctx.fillRect(bx, by, bw, bh);
    }
    bx += bw + 4.2;
  });

  ctx.textAlign = "right";
  ctx.font = "400 19px 'JetBrains Mono', monospace";
  ctx.fillStyle = "rgba(222, 228, 240, 0.68)";
  ctx.fillText("ADMIT ONE", padR, by + 39);

  // Spaced serial digits under barcode
  ctx.textAlign = "left";
  ctx.font = "300 18px 'JetBrains Mono', monospace";
  ctx.fillStyle = "rgba(208, 216, 232, 0.44)";
  ctx.fillText("7   400   2026   00001", padL, iy + 786);

  // Bottom divider + Chelyabinsk / Telegram signature
  ctx.strokeStyle = "rgba(255, 255, 255, 0.08)";
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(padL, iy + 820);
  ctx.lineTo(padR, iy + 820);
  ctx.stroke();

  ctx.font = "400 19px 'JetBrains Mono', monospace";
  ctx.fillStyle = "rgba(224, 230, 244, 0.72)";
  ctx.fillText("CHELYABINSK  ·  @Tru5tNoBody", padL, iy + 862);

  // Inner cardstock subtle border catch
  ctx.strokeStyle = "rgba(218, 234, 255, 0.1)";
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.roundRect(ix + 1, iy + 1, iw - 2, ih - 2, 14);
  ctx.stroke();

  ctx.restore();
}

renderBadgeFace();
document.fonts?.ready?.then(() => renderBadgeFace());

// Atmospheric Whisper-Thin Silver Contour Ribbons in Lower Half (DesignCode 5 Void Rhythm!)
if (topoCanvas && lanyardStage) {
  const tctx = topoCanvas.getContext("2d");
  let tt = 0;
  const drawTopo = () => {
    if (tctx && isVis(lanyardStage)) {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = lanyardStage.clientWidth || 1200;
      const h = lanyardStage.clientHeight || 780;
      if (topoCanvas.width !== Math.floor(w * dpr) || topoCanvas.height !== Math.floor(h * dpr)) {
        topoCanvas.width = Math.floor(w * dpr);
        topoCanvas.height = Math.floor(h * dpr);
      }
      tctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      tctx.clearRect(0, 0, w, h);
      tt += 0.0032;

      // Subtle low-horizon braided topographic ridge waves in lower 45% (exact final_step_226 feel)
      const ridgeCount = 12;
      for (let k = 0; k < ridgeCount; k++) {
        const frac = k / (ridgeCount - 1);
        tctx.beginPath();
        for (let x = 0; x <= w; x += 14) {
          const nx = x / w;
          const hill =
            Math.sin(nx * 5.6 + tt + frac * 0.45) * 44 +
            Math.cos(nx * 10.4 - tt * 0.65 + frac * 0.6) * 18;
          const y = h * 0.72 + (k - ridgeCount * 0.5) * 3.8 + hill;
          if (x === 0) tctx.moveTo(x, y); else tctx.lineTo(x, y);
        }
        const alpha = 0.032 + (1 - Math.abs(frac - 0.5) * 2) * 0.052;
        tctx.strokeStyle = `rgba(218, 224, 236, ${alpha.toFixed(3)})`;
        tctx.lineWidth = 0.85;
        tctx.stroke();
      }

      // Secondary delicate wide contour loop at bottom-right & bottom-left
      tctx.strokeStyle = "rgba(210, 218, 234, 0.065)";
      tctx.lineWidth = 0.9;
      tctx.beginPath();
      tctx.ellipse(w * 0.78, h * 0.88 + Math.sin(tt) * 8, w * 0.14, h * 0.15, -0.22, 0, Math.PI * 2);
      tctx.stroke();
      tctx.beginPath();
      tctx.ellipse(w * 0.2, h * 0.92 + Math.cos(tt * 0.8) * 6, w * 0.11, h * 0.12, 0.3, 0, Math.PI * 2);
      tctx.stroke();
    }
    window.requestAnimationFrame(drawTopo);
  };
  window.requestAnimationFrame(drawTopo);
}

// Dual-Cord Verlet Physics + Tight V-Angle Heather-Charcoal Woven Straps + Hover 3D Tilt
if (lanyardStage && lanyardCanvas && idCardAnchor && idCardEl) {
  const lctx = lanyardCanvas.getContext("2d");
  let stageW = lanyardStage.clientWidth || 1200;
  let stageH = lanyardStage.clientHeight || 780;

  const restY = 186;
  let tipX = stageW * 0.5 + 8;
  let tipY = restY;
  let velX = -2.4;
  let velY = 0;

  let dragBadge = false;
  let pointerX = stageW * 0.5, pointerY = restY;
  let grabOffsetX = 0, grabOffsetY = 0;
  let hoverTiltX = 0, hoverTiltY = 0;

  lanyardStage.addEventListener("pointermove", (e) => {
    const rect = lanyardStage.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / Math.max(1, rect.width)) * 2 - 1;
    const ny = ((e.clientY - rect.top) / Math.max(1, rect.height)) * 2 - 1;
    hoverTiltY = Math.max(-1, Math.min(1, nx)) * 10;
    hoverTiltX = Math.max(-1, Math.min(1, -ny)) * 7;
  });
  lanyardStage.addEventListener("pointerleave", () => {
    hoverTiltX = 0;
    hoverTiltY = 0;
  });

  idCardAnchor.addEventListener("pointerdown", (e) => {
    dragBadge = true;
    const rect = lanyardStage.getBoundingClientRect();
    const px = e.clientX - rect.left;
    const py = e.clientY - rect.top;
    grabOffsetX = tipX - px;
    grabOffsetY = tipY - py;
    pointerX = px;
    pointerY = py;
    idCardAnchor.classList.add("is-dragging");
    idCardAnchor.setPointerCapture?.(e.pointerId);
  });

  window.addEventListener("pointermove", (e) => {
    if (!dragBadge) return;
    const rect = lanyardStage.getBoundingClientRect();
    pointerX = Math.max(110, Math.min(stageW - 110, e.clientX - rect.left));
    pointerY = Math.max(76, Math.min(stageH - 220, e.clientY - rect.top));
  });

  const endBadgeDrag = () => {
    if (!dragBadge) return;
    dragBadge = false;
    idCardAnchor.classList.remove("is-dragging");
  };
  window.addEventListener("pointerup", endBadgeDrag);
  window.addEventListener("pointercancel", endBadgeDrag);

  flingBadgeBtn?.addEventListener("click", () => {
    velX += (Math.random() > 0.5 ? 1 : -1) * 24;
    velY -= 11;
  });

  function drawWovenHeatherStrap(ctx, x0, y0, cx, cy, x1, y1, side, strapW) {
    ctx.save();
    ctx.lineCap = "butt";

    // Dark fabric backing shadow for physical depth
    ctx.beginPath();
    ctx.moveTo(x0, y0);
    ctx.quadraticCurveTo(cx, cy, x1, y1);
    ctx.strokeStyle = "rgba(0, 0, 0, 0.85)";
    ctx.lineWidth = strapW + 4;
    ctx.stroke();

    // Heather slate-charcoal woven polyester ribbon (exact final_step_226 fabric contrast!)
    const gFabric = ctx.createLinearGradient(x0, y0, x1, y1);
    gFabric.addColorStop(0, "#353942");
    gFabric.addColorStop(0.45, "#474c58");
    gFabric.addColorStop(1, "#2f333c");
    ctx.strokeStyle = gFabric;
    ctx.lineWidth = strapW;
    ctx.stroke();

    // Subtle woven inner sheen ridge
    ctx.strokeStyle = "rgba(218, 228, 246, 0.14)";
    ctx.lineWidth = strapW - 3;
    ctx.setLineDash([1.5, 2.5]);
    ctx.stroke();
    ctx.setLineDash([]);

    // Crisp silkscreen repeated typography running cleanly down the fabric strap (zero overlap!)
    ctx.font = "600 8.5px 'JetBrains Mono', monospace";
    ctx.fillStyle = "rgba(228, 234, 246, 0.74)";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    const labels = ["IVAN.DEV", "PRO PASS"];
    [0.28, 0.72].forEach((t, idx) => {
      const omt = 1 - t;
      const px = omt * omt * x0 + 2 * omt * t * cx + t * t * x1;
      const py = omt * omt * y0 + 2 * omt * t * cy + t * t * y1;
      const tx = 2 * omt * (cx - x0) + 2 * t * (x1 - cx);
      const ty = 2 * omt * (cy - y0) + 2 * t * (y1 - cy);
      let ang = Math.atan2(ty, tx);
      if (side < 0) ang += Math.PI;
      ctx.save();
      ctx.translate(px, py);
      ctx.rotate(ang);
      ctx.fillText(labels[idx % labels.length], 0, 0);
      ctx.restore();
    });
    ctx.restore();
  }

  let smoothRotZ = 0, smoothRotY = 0, smoothRotX = 0;

  const stepLanyard = () => {
    if (lctx && isVis(lanyardStage)) {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const nw = lanyardStage.clientWidth || 1200;
      const nh = lanyardStage.clientHeight || 780;
      if (Math.abs(nw - stageW) > 2) {
        tipX += (nw - stageW) * 0.5;
        stageW = nw;
        stageH = nh;
      }
      if (lanyardCanvas.width !== Math.floor(stageW * dpr) || lanyardCanvas.height !== Math.floor(stageH * dpr)) {
        lanyardCanvas.width = Math.floor(stageW * dpr);
        lanyardCanvas.height = Math.floor(stageH * dpr);
      }

      const isCompact = stageW < 540;
      const badgeScale = isCompact ? 0.76 : 1;
      const centerX = stageW * 0.5;
      const targetRestY = isCompact ? 148 : 186;

      if (dragBadge) {
        const tx = Math.max(96, Math.min(stageW - 96, pointerX + grabOffsetX));
        const ty = Math.max(72, Math.min(stageH - 210, pointerY + grabOffsetY));
        velX = (tx - tipX) * 0.55;
        velY = (ty - tipY) * 0.55;
        tipX = tx;
        tipY = ty;
      } else {
        const fx = (centerX - tipX) * 0.044;
        const fy = (targetRestY - tipY) * 0.072;
        velX = (velX + fx) * 0.935;
        velY = (velY + fy) * 0.915;
        tipX += velX;
        tipY += velY;
      }

      // Render Tight V-Angle Woven Heather-Charcoal Lanyard Straps (DOM .badge-clip renders metal clasp!)
      lctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      lctx.clearRect(0, 0, stageW, stageH);

      const spread = isCompact ? 42 : 48;
      const strapW = isCompact ? 19 : 25;
      const axL = centerX - spread;
      const axR = centerX + spread;
      const midSag = Math.max(0, (targetRestY - tipY) * 0.34);

      // Left & Right V-straps converging cleanly into the brushed steel .badge-barrel
      drawWovenHeatherStrap(lctx, axL, -14, (axL + tipX) * 0.5 - 5, tipY * 0.52 + midSag, tipX - 10 * badgeScale, tipY - 4, 1, strapW);
      drawWovenHeatherStrap(lctx, axR, -14, (axR + tipX) * 0.5 + 5, tipY * 0.52 + midSag, tipX + 10 * badgeScale, tipY - 4, -1, strapW);

      // Folded fabric tail visible behind the real die-cut pill punch slot!
      lctx.fillStyle = "#2b2e37";
      lctx.fillRect(tipX - 11 * badgeScale, tipY - 4, 22 * badgeScale, 34 * badgeScale);

      // Sync 3D CSS Badge Holder Physics + Hover Tilt + Frosted Vinyl Specular Glare
      const targetRotZ = Math.max(-32, Math.min(32, -(tipX - centerX) * 0.08 - velX * 0.8));
      const targetRotY = Math.max(-34, Math.min(34, velX * 2.0 + ((tipX - centerX) / stageW) * 28 + (dragBadge ? 0 : hoverTiltY)));
      const targetRotX = Math.max(-22, Math.min(22, -velY * 1.2 + (dragBadge ? 0 : hoverTiltX)));

      smoothRotZ += (targetRotZ - smoothRotZ) * 0.18;
      smoothRotY += (targetRotY - smoothRotY) * 0.14;
      smoothRotX += (targetRotX - smoothRotX) * 0.14;

      idCardAnchor.style.transform = `translate3d(${tipX.toFixed(1)}px, ${tipY.toFixed(1)}px, 0) rotateZ(${smoothRotZ.toFixed(2)}deg)`;
      idCardEl.style.transform = `scale(${badgeScale}) rotateY(${smoothRotY.toFixed(2)}deg) rotateX(${smoothRotX.toFixed(2)}deg)`;
      if (idCardFoil) {
        idCardFoil.style.transform = `translate3d(${(smoothRotY * 3.4 + smoothRotZ * 1.2).toFixed(1)}px, ${(smoothRotX * -2.2).toFixed(1)}px, 0)`;
      }
    }
    window.requestAnimationFrame(stepLanyard);
  };
  window.requestAnimationFrame(stepLanyard);
}

// ============================================================================
// 5. DIRECT IN-SITE LIVE WEBSITE VIEWER (4 CASES + 6 CRT TVs + STORY)
// ============================================================================
const CASES = [
  { title: "MV Group × Школа Плиточника", img: "./assets/screen_02_mv_3d.jpg", url: "https://quryr.github.io/mvgroup/" },
  { title: "Автоподбор VIP 74", img: "./assets/screen_04_avto_xray.jpg", url: "https://quryr.github.io/avtopodbor_vip74/" },
  { title: "Raspiv Parfum 74", img: "./assets/screen_05_parfum_hero.jpg", url: "https://quryr.github.io/raspiv_parfum74/" },
  { title: "SharDecor Studio", img: "./assets/screen_07_shardecor_hero.jpg", url: "https://quryr.github.io/shardecor/" }
];

const liveModal = document.getElementById("live-modal");
const liveBackdrop = document.getElementById("live-modal-backdrop");
const liveTitleEl = document.getElementById("live-modal-title");
const liveBody = document.getElementById("live-modal-body");
const liveFrame = document.getElementById("live-modal-frame");
const liveBg = document.getElementById("live-modal-bg");
const liveIframe = document.getElementById("live-modal-iframe");
const liveClose = document.getElementById("live-modal-close");
const liveDevBtns = Array.from(document.querySelectorAll("[data-live-dev]"));
let liveTimer = null;

function openLiveModal(idx) {
  const c = CASES[idx] || CASES[0];
  if (!liveModal) return;
  liveTitleEl.textContent = c.title;
  liveBg.src = c.img;
  liveBody.classList.remove("is-mobile");
  liveDevBtns.forEach((b) => b.classList.toggle("is-active", b.dataset.liveDev === "desktop"));
  liveFrame.classList.remove("is-ready");
  liveModal.hidden = false;
  document.body.classList.add("modal-open");

  window.clearTimeout(liveTimer);
  liveIframe.src = c.url;
  liveTimer = window.setTimeout(() => liveFrame.classList.add("is-ready"), 1900);
}

function closeLiveModal() {
  if (!liveModal || liveModal.hidden) return;
  liveModal.hidden = true;
  document.body.classList.remove("modal-open");
  liveFrame.classList.remove("is-ready");
  liveIframe.src = "about:blank";
}

document.querySelectorAll("[data-open-live]").forEach((el) => {
  el.addEventListener("click", (e) => {
    e.stopPropagation();
    openLiveModal(Number(el.dataset.openLive));
  });
});

liveClose?.addEventListener("click", closeLiveModal);
liveBackdrop?.addEventListener("click", closeLiveModal);
liveIframe?.addEventListener("load", () => {
  if (liveModal.hidden) return;
  window.clearTimeout(liveTimer);
  liveFrame.classList.add("is-ready");
});
liveDevBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    liveDevBtns.forEach((b) => b.classList.toggle("is-active", b === btn));
    liveBody.classList.toggle("is-mobile", btn.dataset.liveDev === "mobile");
  });
});
window.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeLiveModal();
});

// ============================================================================
// 6. FULL-BLEED THREE.JS 3D BLACK PLANET + WATERMARK + FROSTED CITY CARD
// ============================================================================
const CITIES = [
  { name: "Челябинск HQ · 55.16°N 61.43°E", mark: "ЧЕЛЯБИНСК", lat: 55.16, lon: 61.43, hq: true },
  { name: "Москва · 55.75°N 37.62°E", mark: "МОСКВА", lat: 55.75, lon: 37.62 },
  { name: "Екатеринбург · 56.84°N 60.60°E", mark: "ЕКАТЕРИНБУРГ", lat: 56.84, lon: 60.60 },
  { name: "Санкт-Петербург · 59.93°N 30.36°E", mark: "ПЕТЕРБУРГ", lat: 59.93, lon: 30.36 },
  { name: "Казань · 55.79°N 49.12°E", mark: "КАЗАНЬ", lat: 55.79, lon: 49.12 },
  { name: "Тюмень · 57.15°N 65.53°E", mark: "ТЮМЕНЬ", lat: 57.15, lon: 65.53 },
  { name: "Новосибирск · 55.00°N 82.93°E", mark: "НОВОСИБИРСК", lat: 55.00, lon: 82.93 },
  { name: "Сочи · 43.58°N 39.72°E", mark: "СОЧИ", lat: 43.58, lon: 39.72 }
];

const globeStage = document.getElementById("globe-stage");
const globeCanvas = document.getElementById("globe-3d-canvas");
const globeCityOut = document.getElementById("globe-active-city");
const globeWatermark = document.getElementById("globe-watermark");
const cityPills = Array.from(document.querySelectorAll("[data-city]"));
trackVis(globeStage);

const planet3d = initBlackPlanet3D(globeCanvas, globeStage, isVis, CITIES, (city, idx) => {
  cityPills.forEach((b, i) => b.classList.toggle("is-active", i === idx));
  if (globeCityOut) globeCityOut.textContent = city.name;
  if (globeWatermark) globeWatermark.textContent = city.mark;
});

cityPills.forEach((btn) => {
  btn.addEventListener("click", () => planet3d?.focusCity(Number(btn.dataset.city)));
});

// ============================================================================
// 7. HARDWARE SPLIT-BAY CRT TERMINAL (FOCUS/SIGNAL + TAB AUTOCOMPLETE)
// ============================================================================
const crtScreen = document.getElementById("crt-screen");
const crtLog = document.getElementById("crt-log");
const crtForm = document.getElementById("crt-form");
const crtInput = document.getElementById("crt-input");
const crtCopyBtn = document.getElementById("crt-copy-btn");
const crtTgLink = document.getElementById("crt-tg-link");
const dialFocus = document.getElementById("dial-focus");
const knobFocus = document.getElementById("knob-focus");
const dialSignal = document.getElementById("dial-signal");
const knobSignal = document.getElementById("knob-signal");

let lastBrief = "Иван, привет! Хочу бесплатный тестовый вариант сайта под мой бизнес.";
let focusLevel = 0, signalLevel = 0;

dialFocus?.addEventListener("click", () => {
  focusLevel = (focusLevel + 1) % 3;
  crtScreen?.style.setProperty("--crt-scan", String([0.2, 0.07, 0.36][focusLevel]));
  if (knobFocus) knobFocus.style.transform = `rotate(${focusLevel * 60 - 60}deg)`;
});

dialSignal?.addEventListener("click", () => {
  signalLevel = (signalLevel + 1) % 3;
  crtScreen?.style.setProperty("--crt-glow", String([1, 1.16, 0.88][signalLevel]));
  if (knobSignal) knobSignal.style.transform = `rotate(${signalLevel * 60 - 60}deg)`;
});

function runTerminalCmd(cmd) {
  const clean = cmd.trim();
  if (!clean || !crtLog) return;
  const low = clean.toLowerCase();

  let stack = "HTML5 / CSS3 / JS + адаптив 390px+ + SEO под Яндекс";
  let price = "от 5 000 ₽ (бесплатный тест за 1–2 дня, 0 ₽ абонентки)";
  if (low.includes("telegram") || low.includes("тг") || low.includes("бот")) {
    stack = "Telegram Web App + Bot API уведомления + корзина / запись";
  } else if (low.includes("3d") || low.includes("квиз") || low.includes("x-ray") || low.includes("pro")) {
    stack = "Three.js 3D / Canvas + квиз-калькулятор → заявки в Telegram";
    if (low.includes("pro")) price = "от 15 000 ₽ (флагманская сборка + интеграции)";
  } else if (low.includes("ии") || low.includes("менеджер")) {
    stack = "ИИ-консультант 24/7 + интеграция Telegram / ВК + квалификация лидов";
    price = "от 15 000 ₽ (настройка под ключ)";
  } else if (low.includes("каталог") || low.includes("админ")) {
    stack = "Каталог с фильтрами + мобильная админка по пин-коду + корзина";
  }

  lastBrief = `Иван, привет! Собрал запрос в терминале IVAN.DEV:\n• Задача: ${clean}\n• Стек: ${stack}\n• Ориентир: ${price}`;
  if (crtTgLink) crtTgLink.href = "https://t.me/Tru5tNoBody?text=" + encodeURIComponent(lastBrief);

  crtLog.insertAdjacentHTML("beforeend", [
    `<div class="crt-line crt-line--user">&gt; ${clean.replace(/</g, "&lt;")}</div>`,
    `<div class="crt-line">&nbsp;&nbsp;СТЕК: ${stack}</div>`,
    `<div class="crt-line">&nbsp;&nbsp;БЮДЖЕТ: ${price}</div>`,
    `<div class="crt-line crt-line--sys">&nbsp;&nbsp;ГОТОВО: нажмите «ОТПРАВИТЬ В TG ↗» — текст уже подставлен.</div>`
  ].join(""));
  crtLog.scrollTop = crtLog.scrollHeight;
}

document.querySelectorAll("#crt-presets button").forEach((b) => {
  b.addEventListener("click", () => runTerminalCmd(b.dataset.cmd));
});

document.querySelectorAll("[data-prefill]").forEach((link) => {
  link.addEventListener("click", () => {
    window.setTimeout(() => runTerminalCmd(link.dataset.prefill), 260);
  });
});

crtInput?.addEventListener("keydown", (e) => {
  if (e.key === "Tab" && !crtInput.value.trim()) {
    e.preventDefault();
    crtInput.value = "Нужен сайт-витрина с 3D-блоком и админкой с телефона";
  }
});

crtForm?.addEventListener("submit", (e) => {
  e.preventDefault();
  runTerminalCmd(crtInput.value);
  crtInput.value = "";
});

crtCopyBtn?.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(lastBrief);
    showToast("Бриф скопирован — можно вставить в Telegram @Tru5tNoBody");
  } catch {
    showToast("Откройте ссылку Telegram справа");
  }
});

// ============================================================================
// 8. PURE-OBSIDIAN PRICING MODE SWITCHER
// ============================================================================
const PLAN_MODES = {
  web: {
    d0: "Соберу живой прототип первого экрана или тестовый каталог под ваш бизнес, чтобы вы оценили уровень до оплаты.",
    l0: ["Реальная рабочая ссылка с ПК и телефона", "Адаптация под вашу нишу и прайс", "Никаких обязательств к покупке"],
    d1: "Готовый сайт-витрина, квиз или каталог с удобной админкой с телефона и заявками прямо в Telegram / ВК.",
    l1: ["Уникальный дизайн без конструкторов", "Админка с телефона (0 ₽/мес обслуживания)", "Базовая SEO-подготовка под Яндекс", "Срок запуска — от 2 до 4 дней"],
    d2: "Флагманский сайт с 3D-интерактивом + серверная база + онлайн-оплата (Т-Касса / СБП / Долями) + ИИ-менеджер 24/7.",
    l2: ["Кастомный Three.js / X-Ray / Physics интерактив", "Интеграция эквайринга и 54-ФЗ", "ИИ-консультант в Telegram и ВК", "Приоритетные доработки и поддержка"]
  },
  twa: {
    d0: "Соберу тестовый интерактивный каталог в формате Telegram Mini App, который вы откроете прямо со смартфона.",
    l0: ["Рабочий интерфейс под экран 390px", "Карточки ваших товаров и цен", "Проверка удобства до оплаты"],
    d1: "Полноценная витрина внутри Telegram-бота: категории, корзина, выбор параметров и мгновенный заказ в личку.",
    l1: ["Запуск внутри вашего Telegram-бота", "Обновление цен и наличия с телефона", "Мгновенная отправка заказа менеджеру", "0 ₽/мес абонентской платы"],
    d2: "Связанная система: Telegram Web App + отдельный сайт + общая база + онлайн-оплата и ИИ-бот для автопродаж.",
    l2: ["Единый каталог для сайта и Telegram", "Приём оплат СБП / картой / Долями", "ИИ-ассистент в Telegram и ВК 24/7", "Полная настройка под ключ"]
  }
};

const planBtns = Array.from(document.querySelectorAll("[data-plan-mode]"));
planBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    const m = PLAN_MODES[btn.dataset.planMode];
    if (!m) return;
    planBtns.forEach((b) => b.classList.toggle("is-active", b === btn));
    document.getElementById("p-desc-0").textContent = m.d0;
    document.getElementById("p-desc-1").textContent = m.d1;
    document.getElementById("p-desc-2").textContent = m.d2;
    document.getElementById("p-list-0").innerHTML = m.l0.map((x) => `<li>${x}</li>`).join("");
    document.getElementById("p-list-1").innerHTML = m.l1.map((x) => `<li>${x}</li>`).join("");
    document.getElementById("p-list-2").innerHTML = m.l2.map((x) => `<li>${x}</li>`).join("");
  });
});

// ============================================================================
// 9. ANIMATED DOT-MATRIX HALFTONE DEVELOPER EMBLEM
// ============================================================================
const portraitCanvas = document.getElementById("dot-portrait-canvas");
trackVis(portraitCanvas);
if (portraitCanvas) {
  const pctx = portraitCanvas.getContext("2d");
  let pt = 0;
  const drawPortrait = () => {
    if (pctx && isVis(portraitCanvas)) {
      const w = portraitCanvas.width, h = portraitCanvas.height;
      pctx.clearRect(0, 0, w, h);
      pt += 0.02;
      const step = 8, cx = w * 0.5, cy = h * 0.48;
      for (let y = step; y < h; y += step) {
        for (let x = step; x < w; x += step) {
          const dx = (x - cx) / 110, dy = (y - cy) / 110;
          const dist = Math.hypot(dx, dy);
          const diamond = Math.abs(dx) + Math.abs(dy);
          const ring = Math.exp(-Math.pow((dist - 0.85) * 4.5, 2));
          const core = Math.exp(-Math.pow(diamond * 1.45, 2));
          const wave = 0.62 + 0.38 * Math.sin(dx * 4.2 - pt * 1.8 + Math.cos(dy * 3.5 + pt));
          const lum = Math.min(1, (core * 0.95 + ring * 0.72) * wave);
          if (lum > 0.08) {
            pctx.fillStyle = lum > 0.65
              ? `rgba(244, 240, 255, ${lum.toFixed(2)})`
              : `rgba(184, 180, 200, ${(lum * 0.85).toFixed(2)})`;
            pctx.beginPath();
            pctx.arc(x, y, 0.9 + lum * 2.1, 0, Math.PI * 2);
            pctx.fill();
          }
        }
      }
    }
    window.requestAnimationFrame(drawPortrait);
  };
  window.requestAnimationFrame(drawPortrait);
}

// ============================================================================
// 10. HARDWARE MULTI-MODE SCANNER + PIXEL DEFENSE + THREE.JS ENGRAVED MOUNTAINS
// ============================================================================
const scannerConsole = document.getElementById("scanner-console");
const scannerScreen = document.getElementById("scanner-screen");
const scannerDial = document.getElementById("scanner-dial");
const scannerDialKnob = document.getElementById("scanner-dial-knob");
const scanModeBtns = Array.from(document.querySelectorAll("[data-scan-mode]"));
const scanPanes = Array.from(document.querySelectorAll("[data-scan-pane]"));
const scanBriefForm = document.getElementById("scan-brief-form");
const scanNicheInput = document.getElementById("scan-niche-input");

trackVis(scannerConsole);

let scannerMode = "brief";
let scanContrastIdx = 0;

scannerDial?.addEventListener("click", () => {
  scanContrastIdx = (scanContrastIdx + 1) % 3;
  scannerScreen?.style.setProperty("--scan-contrast", String([1, 1.18, 0.88][scanContrastIdx]));
  if (scannerDialKnob) scannerDialKnob.style.transform = `rotate(${scanContrastIdx * 70 - 70}deg)`;
});

scanBriefForm?.addEventListener("submit", (e) => {
  e.preventDefault();
  const val = (scanNicheInput?.value || "").trim() || "мой бизнес";
  const text = `Иван, привет! Хочу бесплатный тестовый прототип сайта под: ${val}`;
  window.open("https://t.me/Tru5tNoBody?text=" + encodeURIComponent(text), "_blank", "noopener");
  showToast("Открываю Telegram @Tru5tNoBody с готовым сообщением");
});

// ============================================================================
// PIXEL DEFENSE MK-II — Full Retro CRT Arcade Shooter Inside Titanium Scanner!
// Features: 3 Destructible Pixel Bunkers, Scout Drones, 2-HP Armored Cruisers,
// Swooping Kamikaze Divers, Mystery UFOs, Boss Dreadnought (Every 3rd Wave),
// [T] Triple Laser / [R] Rapid Overdrive / [S] Energy Shield Power-Ups,
// Combo Popups, Screen Shake, Mouse/Touch + Keyboard Controls, Optional 8-Bit SFX!
// ============================================================================
const gameCanvas = document.getElementById("pixel-defense-canvas");
const gameScoreEl = document.getElementById("game-score");
const gameHiEl = document.getElementById("game-hi");
const gameWaveEl = document.getElementById("game-wave");
const gameLivesEl = document.getElementById("game-lives");
const gameStatusEl = document.getElementById("game-status");
const btnLeft = document.getElementById("game-left");
const btnRight = document.getElementById("game-right");
const btnFire = document.getElementById("game-fire");
const btnSfx = document.getElementById("game-sfx");
const btnRestart = document.getElementById("game-restart");

// Optional Zero-Dependency Web Audio 8-Bit Synth (Muted by default)
let sfxEnabled = false;
let audioCtx = null;
function playSfx(type) {
  if (!sfxEnabled) return;
  try {
    if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    if (audioCtx.state === "suspended") audioCtx.resume();
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    const now = audioCtx.currentTime;
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    if (type === "laser") {
      osc.type = "square";
      osc.frequency.setValueAtTime(760, now);
      osc.frequency.exponentialRampToValueAtTime(220, now + 0.065);
      gain.gain.setValueAtTime(0.04, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.065);
      osc.start(now); osc.stop(now + 0.07);
    } else if (type === "boom") {
      osc.type = "sawtooth";
      osc.frequency.setValueAtTime(160, now);
      osc.frequency.exponentialRampToValueAtTime(42, now + 0.14);
      gain.gain.setValueAtTime(0.07, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.14);
      osc.start(now); osc.stop(now + 0.15);
    } else if (type === "power") {
      osc.type = "triangle";
      osc.frequency.setValueAtTime(420, now);
      osc.frequency.setValueAtTime(640, now + 0.06);
      osc.frequency.setValueAtTime(880, now + 0.12);
      gain.gain.setValueAtTime(0.06, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.22);
      osc.start(now); osc.stop(now + 0.23);
    } else if (type === "hit") {
      osc.type = "sawtooth";
      osc.frequency.setValueAtTime(110, now);
      osc.frequency.linearRampToValueAtTime(55, now + 0.2);
      gain.gain.setValueAtTime(0.08, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.22);
      osc.start(now); osc.stop(now + 0.23);
    }
  } catch { /* audio blocked */ }
}

btnSfx?.addEventListener("click", () => {
  sfxEnabled = !sfxEnabled;
  btnSfx.setAttribute("aria-pressed", String(sfxEnabled));
  btnSfx.textContent = sfxEnabled ? "SFX ON" : "SFX OFF";
  if (sfxEnabled) playSfx("power");
});

const HI_KEY = "ivan_dev_pd_hi";
let gHi = Number(window.localStorage?.getItem(HI_KEY) || 0) || 0;
let gScore = 0, gWave = 1, gLives = 3, gOver = false;
let shipX = 300, moveL = false, moveR = false, holdingFire = false;
let invDir = 1, fireCd = 0, gTick = 0, shakeT = 0, bannerT = 0, bannerTxt = "";
let combo = 0, comboTimer = 0;
let tripleTimer = 0, rapidTimer = 0, hasShield = false, invulnTimer = 0;
let bullets = [], enemyBullets = [], invaders = [], divers = [], sparks = [], popups = [], powerups = [], bunkers = [];
let ufo = null, ufoCd = 540, boss = null;

const bgStars = Array.from({ length: 42 }, (_, i) => ({
  x: (i * 97.3) % 600,
  y: (i * 53.7) % 232,
  sp: 0.25 + (i % 3) * 0.25
}));

function buildBunkers() {
  bunkers = [];
  const centers = [125, 300, 475];
  const pattern = [
    "01111110",
    "11111111",
    "11100111"
  ];
  centers.forEach((cx) => {
    for (let r = 0; r < pattern.length; r++) {
      for (let c = 0; c < pattern[r].length; c++) {
        if (pattern[r][c] === "1") {
          bunkers.push({ x: cx - 24 + c * 6, y: 174 + r * 5, hp: 2 });
        }
      }
    }
  });
}

function addScore(pts, x, y, label) {
  comboTimer = 130;
  combo = Math.min(5, combo + 1);
  const mult = combo >= 4 ? 2 : 1;
  const total = pts * mult;
  gScore += total;
  if (gScore > gHi) {
    gHi = gScore;
    try { window.localStorage?.setItem(HI_KEY, String(gHi)); } catch { /* ignore */ }
  }
  popups.push({ x, y, txt: label || `+${total}`, life: 34 });
  syncGameHud();
}

function dropPowerup(x, y, force) {
  if (!force && Math.random() > 0.2) return;
  const types = ["T", "R", "S"];
  powerups.push({ x, y, type: types[Math.floor(Math.random() * types.length)], vy: 1.35 });
}

function spawnBurst(x, y, count, col) {
  for (let k = 0; k < count; k++) {
    const a = (k / count) * Math.PI * 2 + Math.random() * 0.4;
    const sp = 1 + Math.random() * 3.4;
    sparks.push({ x, y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, life: 16 + Math.random() * 12, col: col || "#eceae4" });
  }
}

function spawnWave(wave) {
  invaders = [];
  divers = [];
  boss = null;
  if (wave % 3 === 0) {
    // BOSS WAVE: OVERLORD MK-III DREADNOUGHT!
    const maxHp = 18 + wave * 3;
    boss = { x: 300, y: 46, vx: 1.55 + wave * 0.12, hp: maxHp, maxHp, fireCd: 45, flash: 0 };
    bannerTxt = `WARNING // BOSS WAVE ${String(wave).padStart(2, "0")}`;
    bannerT = 110;
    syncGameHud("БОСС OVERLORD · БЕЙТЕ ПО ЦЕНТРУ!");
  } else {
    const cols = 8;
    for (let r = 0; r < 3; r++) {
      for (let c = 0; c < cols; c++) {
        invaders.push({
          x: 88 + c * 58,
          y: 34 + r * 26,
          alive: true,
          row: r,
          hp: r === 1 ? 2 : 1, // Middle row = 2-HP Armored Cruisers!
          flash: 0
        });
      }
    }
    invDir = 1 + (wave - 1) * 0.22;
    bannerTxt = `WAVE ${String(wave).padStart(2, "0")} // ENGAGED`;
    bannerT = 80;
    syncGameHud(wave === 1 ? "A/D ИЛИ МЫШЬ · ПРОБЕЛ ОГОНЬ" : `ВОЛНА ${String(wave).padStart(2, "0")} · ПИКИРОВЩИКИ АКТИВНЫ`);
  }
}

function syncGameHud(status) {
  if (gameScoreEl) gameScoreEl.textContent = String(gScore).padStart(4, "0");
  if (gameHiEl) gameHiEl.textContent = String(gHi).padStart(4, "0");
  if (gameWaveEl) gameWaveEl.textContent = String(gWave).padStart(2, "0");
  if (gameLivesEl) gameLivesEl.textContent = String(gLives);
  if (status && gameStatusEl) gameStatusEl.textContent = status;
}

function resetGame() {
  gScore = 0; gWave = 1; gLives = 3; gOver = false;
  shipX = 300; combo = 0; comboTimer = 0; shakeT = 0;
  tripleTimer = 0; rapidTimer = 0; hasShield = false; invulnTimer = 0;
  bullets = []; enemyBullets = []; sparks = []; popups = []; powerups = []; ufo = null; ufoCd = 460;
  buildBunkers();
  spawnWave(1);
  syncGameHud("A/D ИЛИ МЫШЬ · ПРОБЕЛ ОГОНЬ");
}

function firePlayerLaser() {
  if (gOver || fireCd > 0) return;
  const rapid = rapidTimer > 0;
  if (tripleTimer > 0) {
    bullets.push({ x: shipX, y: 196, vx: 0, vy: -7.2 });
    bullets.push({ x: shipX - 8, y: 200, vx: -1.35, vy: -6.9 });
    bullets.push({ x: shipX + 8, y: 200, vx: 1.35, vy: -6.9 });
  } else {
    bullets.push({ x: shipX, y: 196, vx: 0, vy: rapid ? -8.4 : -7.0 });
  }
  fireCd = rapid ? 6 : 12;
  playSfx("laser");
}

function damagePlayer() {
  if (invulnTimer > 0 || gOver) return;
  if (hasShield) {
    hasShield = false;
    invulnTimer = 50;
    shakeT = 8;
    spawnBurst(shipX, 206, 14, "#a5f3fc");
    syncGameHud("ЩИТ ПОГЛОТИЛ УДАР!");
    playSfx("power");
    return;
  }
  gLives--;
  combo = 0;
  invulnTimer = 75;
  shakeT = 14;
  spawnBurst(shipX, 208, 18, "#f87171");
  playSfx("hit");
  if (gLives <= 0) {
    gOver = true;
    syncGameHud("GAME OVER · НАЖМИТЕ NEW");
  } else {
    syncGameHud(`ПРОБИТИЕ! ОСТАЛОСЬ ♥${gLives}`);
  }
}

resetGame();

scanModeBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    scannerMode = btn.dataset.scanMode;
    scanModeBtns.forEach((b) => {
      const on = b === btn;
      b.classList.toggle("is-active", on);
      b.setAttribute("aria-selected", String(on));
    });
    scanPanes.forEach((p) => p.classList.toggle("is-active", p.dataset.scanPane === scannerMode));
  });
});

window.addEventListener("keydown", (e) => {
  if (scannerMode !== "play") return;
  if (e.key === "ArrowLeft" || e.key === "a" || e.key === "A" || e.key === "ф" || e.key === "Ф") { moveL = true; e.preventDefault(); }
  if (e.key === "ArrowRight" || e.key === "d" || e.key === "D" || e.key === "в" || e.key === "В") { moveR = true; e.preventDefault(); }
  if (e.key === " " || e.key === "ArrowUp" || e.key === "w" || e.key === "W") { holdingFire = true; firePlayerLaser(); e.preventDefault(); }
});
window.addEventListener("keyup", (e) => {
  if (e.key === "ArrowLeft" || e.key === "a" || e.key === "A" || e.key === "ф" || e.key === "Ф") moveL = false;
  if (e.key === "ArrowRight" || e.key === "d" || e.key === "D" || e.key === "в" || e.key === "В") moveR = false;
  if (e.key === " " || e.key === "ArrowUp" || e.key === "w" || e.key === "W") holdingFire = false;
});

// Direct Mouse/Touch Glide + Click-to-Fire Inside CRT Canvas!
if (gameCanvas) {
  gameCanvas.addEventListener("pointermove", (e) => {
    if (scannerMode !== "play" || gOver) return;
    const r = gameCanvas.getBoundingClientRect();
    const nx = ((e.clientX - r.left) / Math.max(1, r.width)) * gameCanvas.width;
    shipX = Math.max(26, Math.min(gameCanvas.width - 26, nx));
  });
  gameCanvas.addEventListener("pointerdown", () => {
    if (gOver) { resetGame(); return; }
    holdingFire = true;
    firePlayerLaser();
  });
  window.addEventListener("pointerup", () => { holdingFire = false; });
}

const bindHold = (el, setter) => {
  if (!el) return;
  el.addEventListener("pointerdown", (e) => { e.preventDefault(); setter(true); });
  el.addEventListener("pointerup", () => setter(false));
  el.addEventListener("pointerleave", () => setter(false));
  el.addEventListener("pointercancel", () => setter(false));
};
bindHold(btnLeft, (v) => (moveL = v));
bindHold(btnRight, (v) => (moveR = v));
bindHold(btnFire, (v) => { holdingFire = v; if (v) firePlayerLaser(); });
btnFire?.addEventListener("click", firePlayerLaser);
btnRestart?.addEventListener("click", resetGame);

if (gameCanvas) {
  const gctx = gameCanvas.getContext("2d");
  const W = gameCanvas.width, H = gameCanvas.height;

  const tickGame = () => {
    if (gctx && scannerMode === "play" && isVis(scannerConsole)) {
      gTick++;
      gctx.save();
      if (shakeT > 0) {
        shakeT--;
        gctx.translate((Math.random() - 0.5) * 4.5, (Math.random() - 0.5) * 3.5);
      }

      gctx.fillStyle = "#030305";
      gctx.fillRect(-6, -6, W + 12, H + 12);

      // Moving phosphor warp stars
      gctx.fillStyle = "rgba(236, 234, 228, 0.22)";
      bgStars.forEach((st) => {
        st.y = (st.y + st.sp) % H;
        gctx.fillRect(st.x, st.y, 1.5, 1.5);
      });

      if (!gOver) {
        if (fireCd > 0) fireCd--;
        if (tripleTimer > 0) tripleTimer--;
        if (rapidTimer > 0) rapidTimer--;
        if (invulnTimer > 0) invulnTimer--;
        if (comboTimer > 0) { comboTimer--; if (comboTimer === 0) combo = 0; }
        if (bannerT > 0) bannerT--;

        if (moveL) shipX = Math.max(26, shipX - 5.2);
        if (moveR) shipX = Math.min(W - 26, shipX + 5.2);
        if (holdingFire) firePlayerLaser();

        // Mystery UFO spawner
        if (!ufo && !boss) {
          ufoCd--;
          if (ufoCd <= 0) {
            const fromLeft = Math.random() > 0.5;
            ufo = { x: fromLeft ? -22 : W + 22, y: 18, vx: fromLeft ? 2.1 : -2.1 };
            ufoCd = 680 + Math.floor(Math.random() * 240);
          }
        } else if (ufo) {
          ufo.x += ufo.vx;
          if (ufo.x < -36 || ufo.x > W + 36) ufo = null;
        }

        // BOSS LOGIC (Wave 3, 6, 9...)
        if (boss) {
          boss.x += boss.vx;
          if (boss.x < 78 || boss.x > W - 78) boss.vx = -boss.vx;
          if (boss.flash > 0) boss.flash--;
          boss.fireCd--;
          if (boss.fireCd <= 0) {
            // Sweeping 3-shot plasma volley from Dreadnought cannons
            [-1.1, 0, 1.1].forEach((vx) => enemyBullets.push({ x: boss.x + vx * 20, y: boss.y + 18, vx: vx * 0.8, vy: 3.1 }));
            boss.fireCd = Math.max(24, 48 - gWave * 2);
          }
        } else {
          // Formation march + periodic Kamikaze Dive detachment!
          let hitWall = false;
          const aliveList = [];
          for (const inv of invaders) {
            if (!inv.alive) continue;
            if (inv.flash > 0) inv.flash--;
            inv.x += invDir * (0.68 + (24 - invaders.filter((z) => z.alive).length) * 0.025);
            if (inv.x < 28 || inv.x > W - 28) hitWall = true;
            aliveList.push(inv);
          }
          if (hitWall) {
            invDir = -invDir;
            for (const inv of aliveList) {
              inv.y += 8;
              if (inv.y > 164) damagePlayer();
            }
          }

          if (aliveList.length === 0 && divers.length === 0) {
            gWave++;
            if (gWave % 3 === 1) buildBunkers(); // Repair bunkers after boss!
            spawnWave(gWave);
          } else {
            // Shoot plasma from formation
            if (aliveList.length > 0 && Math.random() < 0.022 + gWave * 0.004 && enemyBullets.length < 5) {
              const s = aliveList[Math.floor(Math.random() * aliveList.length)];
              enemyBullets.push({ x: s.x, y: s.y + 10, vx: (shipX - s.x) * 0.003, vy: 2.9 + gWave * 0.14 });
            }
            // Detach Kamikaze Diver!
            if (aliveList.length > 2 && divers.length < 2 && Math.random() < 0.0055 + gWave * 0.0015) {
              const idx = Math.floor(Math.random() * aliveList.length);
              const d = aliveList[idx];
              d.alive = false;
              divers.push({ x: d.x, y: d.y, baseX: d.x, t: 0, hp: d.hp, flash: 0 });
            }
          }
        }

        // Update Kamikaze Divers swooping in sine curve
        divers = divers.filter((d) => {
          d.t += 0.08;
          d.y += 2.35 + gWave * 0.12;
          d.x += Math.sin(d.t * 1.8) * 2.8 + (shipX - d.x) * 0.016;
          if (Math.abs(d.x - shipX) < 18 && Math.abs(d.y - 208) < 16) {
            damagePlayer();
            spawnBurst(d.x, d.y, 12, "#f87171");
            return false;
          }
          return d.y < H + 16;
        });

        // Player Bullets vs Bunkers, Invaders, Divers, UFO & Boss
        bullets = bullets.filter((b) => {
          b.x += b.vx; b.y += b.vy;
          // Hit UFO
          if (ufo && Math.abs(b.x - ufo.x) < 18 && Math.abs(b.y - ufo.y) < 10) {
            addScore(500, ufo.x, ufo.y, "+500 UFO!");
            spawnBurst(ufo.x, ufo.y, 16, "#d9f99d");
            dropPowerup(ufo.x, ufo.y, true);
            playSfx("power");
            ufo = null;
            return false;
          }
          // Hit Boss
          if (boss && Math.abs(b.x - boss.x) < 42 && Math.abs(b.y - boss.y) < 18) {
            boss.hp--;
            boss.flash = 5;
            spawnBurst(b.x, b.y, 4, "#ffffff");
            if (boss.hp <= 0) {
              addScore(1500, boss.x, boss.y, "+1500 BOSS!");
              spawnBurst(boss.x, boss.y, 34, "#d9f99d");
              dropPowerup(boss.x, boss.y, true);
              shakeT = 18;
              playSfx("boom");
              boss = null;
              gWave++;
              buildBunkers();
              spawnWave(gWave);
            }
            return false;
          }
          // Hit Divers (2x bonus!)
          for (let i = divers.length - 1; i >= 0; i--) {
            const d = divers[i];
            if (Math.abs(b.x - d.x) < 14 && Math.abs(b.y - d.y) < 12) {
              divers.splice(i, 1);
              addScore(300, d.x, d.y, "+300 DIVE!");
              spawnBurst(d.x, d.y, 12, "#fde68a");
              dropPowerup(d.x, d.y, false);
              playSfx("boom");
              return false;
            }
          }
          // Hit Formation Invaders
          for (const inv of invaders) {
            if (inv.alive && Math.abs(b.x - inv.x) < 14 && Math.abs(b.y - inv.y) < 10) {
              inv.hp--;
              inv.flash = 6;
              if (inv.hp <= 0) {
                inv.alive = false;
                addScore(inv.row === 1 ? 200 : inv.row === 0 ? 150 : 100, inv.x, inv.y);
                spawnBurst(inv.x, inv.y, 10, "#eceae4");
                dropPowerup(inv.x, inv.y, false);
                playSfx("boom");
              }
              return false;
            }
          }
          return b.y > -8 && b.x > 0 && b.x < W;
        });

        // Enemy Bullets vs Bunkers & Player Ship
        enemyBullets = enemyBullets.filter((eb) => {
          eb.x += eb.vx || 0;
          eb.y += eb.vy || 3.0;
          for (let i = bunkers.length - 1; i >= 0; i--) {
            const bk = bunkers[i];
            if (eb.x >= bk.x - 1 && eb.x <= bk.x + 7 && eb.y >= bk.y - 1 && eb.y <= bk.y + 6) {
              bk.hp--;
              if (bk.hp <= 0) bunkers.splice(i, 1);
              spawnBurst(eb.x, eb.y, 4, "#a1a1aa");
              return false;
            }
          }
          if (Math.abs(eb.x - shipX) < 15 && Math.abs(eb.y - 210) < 11) {
            damagePlayer();
            return false;
          }
          return eb.y < H + 8;
        });

        // Falling Power-Ups
        powerups = powerups.filter((p) => {
          p.y += p.vy;
          if (Math.abs(p.x - shipX) < 20 && Math.abs(p.y - 208) < 16) {
            playSfx("power");
            if (p.type === "T") { tripleTimer = 540; syncGameHud("POWER-UP: TRIPLE LASER [9S]!"); }
            if (p.type === "R") { rapidTimer = 540; syncGameHud("POWER-UP: RAPID OVERDRIVE [9S]!"); }
            if (p.type === "S") { hasShield = true; syncGameHud("POWER-UP: ENERGY SHIELD ONLINE!"); }
            popups.push({ x: shipX, y: 192, txt: p.type === "T" ? "TRIPLE!" : p.type === "R" ? "RAPID!" : "SHIELD!", life: 42 });
            return false;
          }
          return p.y < H + 12;
        });
      }

      // --- RENDER DESTRUCTIBLE PIXEL BUNKERS ---
      bunkers.forEach((bk) => {
        gctx.fillStyle = bk.hp === 2 ? "rgba(236, 234, 228, 0.72)" : "rgba(236, 234, 228, 0.34)";
        gctx.fillRect(bk.x, bk.y, 5, 4);
      });

      // --- RENDER MYSTERY UFO ---
      if (ufo) {
        gctx.fillStyle = "#d9f99d";
        gctx.fillRect(ufo.x - 14, ufo.y - 3, 28, 6);
        gctx.fillRect(ufo.x - 7, ufo.y - 7, 14, 4);
        gctx.fillStyle = "#030305";
        gctx.fillRect(ufo.x - 9 + ((gTick >> 2) % 3) * 8, ufo.y - 1, 3, 2);
      }

      // --- RENDER BOSS OVERLORD MK-III ---
      if (boss) {
        gctx.fillStyle = boss.flash > 0 ? "#ffffff" : "#e4e4e7";
        gctx.fillRect(boss.x - 36, boss.y - 10, 72, 16);
        gctx.fillRect(boss.x - 22, boss.y - 18, 44, 8);
        gctx.fillRect(boss.x - 44, boss.y + 4, 14, 9);
        gctx.fillRect(boss.x + 30, boss.y + 4, 14, 9);
        gctx.fillRect(boss.x - 10, boss.y + 6, 20, 7);
        gctx.fillStyle = "#f87171";
        gctx.fillRect(boss.x - 14, boss.y - 5, 8, 5);
        gctx.fillRect(boss.x + 6, boss.y - 5, 8, 5);
        // Live Boss HP Bar
        const bw = 180;
        gctx.fillStyle = "rgba(255,255,255,0.14)";
        gctx.fillRect(W * 0.5 - bw * 0.5, 8, bw, 5);
        gctx.fillStyle = "#f87171";
        gctx.fillRect(W * 0.5 - bw * 0.5, 8, bw * (boss.hp / boss.maxHp), 5);
      }

      // --- RENDER FORMATION INVADERS (2-FRAME ANIMATED ARCHETYPES) ---
      const flap = (gTick >> 4) & 1;
      for (const inv of invaders) {
        if (!inv.alive) continue;
        gctx.fillStyle = inv.flash > 0 ? "#ffffff" : inv.row === 1 ? (inv.hp === 2 ? "#c4b5fd" : "#94a3b8") : inv.row === 0 ? "#f5f4ef" : "#d4d4d8";
        gctx.fillRect(inv.x - 10, inv.y - 5, 20, 7);
        gctx.fillRect(inv.x - 6, inv.y - 9, 12, 4);
        if (flap) {
          gctx.fillRect(inv.x - 13, inv.y + 2, 5, 4);
          gctx.fillRect(inv.x + 8, inv.y + 2, 5, 4);
        } else {
          gctx.fillRect(inv.x - 11, inv.y - 2, 4, 5);
          gctx.fillRect(inv.x + 7, inv.y - 2, 4, 5);
        }
        gctx.fillStyle = "#030305";
        gctx.fillRect(inv.x - 5, inv.y - 3, 3, 3);
        gctx.fillRect(inv.x + 2, inv.y - 3, 3, 3);
      }

      // --- RENDER SWOOPING KAMIKAZE DIVERS ---
      divers.forEach((d) => {
        gctx.fillStyle = "#fde68a";
        gctx.fillRect(d.x - 9, d.y - 5, 18, 6);
        gctx.fillRect(d.x - 4, d.y + 1, 8, 6);
        gctx.fillRect(d.x - 12, d.y - 8, 4, 4);
        gctx.fillRect(d.x + 8, d.y - 8, 4, 4);
      });

      // --- RENDER POWER-UP CAPSULES ---
      powerups.forEach((p) => {
        gctx.fillStyle = p.type === "T" ? "#d9f99d" : p.type === "R" ? "#c4b5fd" : "#67e8f9";
        gctx.fillRect(p.x - 8, p.y - 6, 16, 12);
        gctx.fillStyle = "#030305";
        gctx.font = "700 10px 'Pixelify Sans', 'JetBrains Mono', monospace";
        gctx.textAlign = "center";
        gctx.fillText(p.type, p.x, p.y + 3.5);
      });

      // --- RENDER PLAYER CANNON + ENERGY SHIELD ---
      if (invulnTimer === 0 || (gTick & 4)) {
        gctx.fillStyle = rapidTimer > 0 ? "#c4b5fd" : "#ffffff";
        gctx.fillRect(shipX - 14, 210, 28, 6);
        gctx.fillRect(shipX - 9, 205, 18, 5);
        gctx.fillRect(shipX - 3, 198, 6, 7);
      }
      if (hasShield) {
        gctx.strokeStyle = "rgba(103, 232, 249, 0.85)";
        gctx.lineWidth = 1.5;
        gctx.beginPath();
        gctx.arc(shipX, 209, 20, Math.PI, 0);
        gctx.stroke();
      }

      // --- RENDER LASERS, SPARKS & FLOATING SCORE POPUPS ---
      gctx.fillStyle = tripleTimer > 0 ? "#d9f99d" : "#eceae4";
      bullets.forEach((b) => gctx.fillRect(b.x - 1.5, b.y - 8, 3, 10));
      gctx.fillStyle = "#f87171";
      enemyBullets.forEach((eb) => gctx.fillRect(eb.x - 1.5, eb.y - 2, 3, 8));

      sparks = sparks.filter((s) => {
        s.x += s.vx; s.y += s.vy; s.life--;
        gctx.fillStyle = s.col;
        gctx.globalAlpha = Math.max(0, s.life / 24);
        gctx.fillRect(s.x, s.y, 2.6, 2.6);
        gctx.globalAlpha = 1;
        return s.life > 0;
      });

      popups = popups.filter((p) => {
        p.y -= 0.55; p.life--;
        gctx.fillStyle = `rgba(236, 234, 228, ${(p.life / 36).toFixed(2)})`;
        gctx.font = "600 10px 'Pixelify Sans', 'JetBrains Mono', monospace";
        gctx.textAlign = "center";
        gctx.fillText(p.txt, p.x, p.y);
        return p.life > 0;
      });

      // Wave / Boss / Game-Over CRT Banner Overlay
      if (bannerT > 0 || gOver) {
        gctx.fillStyle = "rgba(3, 3, 6, 0.72)";
        gctx.fillRect(W * 0.5 - 150, H * 0.5 - 20, 300, 40);
        gctx.strokeStyle = gOver ? "rgba(248,113,113,0.72)" : "rgba(255,252,222,0.45)";
        gctx.strokeRect(W * 0.5 - 150, H * 0.5 - 20, 300, 40);
        gctx.fillStyle = gOver ? "#f87171" : "#fffce6";
        gctx.font = "700 15px 'Pixelify Sans', 'JetBrains Mono', monospace";
        gctx.textAlign = "center";
        gctx.fillText(gOver ? `GAME OVER · SCORE ${gScore}` : bannerTxt, W * 0.5, H * 0.5 + 5);
      }

      gctx.restore();
    }
    window.requestAnimationFrame(tickGame);
  };
  window.requestAnimationFrame(tickGame);
}

// REAL THREE.JS 3D ENGRAVED WIREFRAME ALPINE MOUNTAINS + 72 PINE TREES IN FOOTER!
const mountainsHost = document.getElementById("mountains-host");
const mountainsCanvas = document.getElementById("mountains-3d-canvas");
trackVis(mountainsHost);
initEngravedMountains3D(mountainsCanvas, mountainsHost, isVis);
