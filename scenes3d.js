/* ============================================================================
   IVAN.DEV v5 — REAL THREE.JS WEBGL 3D ENGINE (scenes3d.js)
   Bundled local Three.js r170 (./vendor/three.module.min.js) — zero CDN risk!
   1. initBooks3D: 3 sculptural hardcover 3D skill books w/ cloth spines,
      inset textured paper page-blocks, high-res procedural CanvasTexture
      editorial covers, 3-point studio lighting & interactive focus transitions.
   2. initBlackPlanet3D: Full-bleed DesignCode-style matte obsidian 3D sphere
      with custom GLSL Fresnel rim shader, real-world Earth continent polygon
      dot-matrix (~5,000 crisp WebGL points), 8 Russian city beacons, 3D Bezier
      great-circle orbital arcs + flying photons, deep starfield & inertia drag.
   3. initEngravedMountains3D: DesignCode .footer-engraved-terrain style 3D
      wireframe Alpine mountain ridges with real hidden-line depth occlusion
      + procedural 3D wireframe pine-tree silhouettes + smooth mouse parallax.
   ============================================================================ */

import * as THREE from "./vendor/three.module.min.js";

// ============================================================================
// 1. REAL THREE.JS 3D HARDCOVER SKILL BOOKS (#books)
// ============================================================================
function paintBookCover(c, variant) {
  const ctx = c.getContext("2d");
  ctx.clearRect(0, 0, c.width, c.height);

  if (variant === 0) {
    // Book 01: Deep Blueprint Dark Teal — Technical Wireframe Info Layout
    const g = ctx.createLinearGradient(0, 0, 768, 1024);
    g.addColorStop(0, "#102d38");
    g.addColorStop(0.55, "#08171e");
    g.addColorStop(1, "#0b2029");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 768, 1024);

    // Architectural blueprint grid
    ctx.strokeStyle = "rgba(125, 211, 252, 0.08)";
    ctx.lineWidth = 1;
    for (let x = 32; x < 768; x += 48) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, 1024); ctx.stroke(); }
    for (let y = 32; y < 1024; y += 48) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(768, y); ctx.stroke(); }

    // Top metadata
    ctx.fillStyle = "rgba(186, 230, 253, 0.65)";
    ctx.font = "600 21px 'JetBrains Mono', monospace";
    ctx.fillText("SKILL 01 // BLUEPRINT SYSTEM", 54, 72);
    ctx.fillText("1–2 DAYS", 600, 72);
    ctx.strokeStyle = "rgba(125, 211, 252, 0.25)";
    ctx.beginPath(); ctx.moveTo(54, 96); ctx.lineTo(714, 96); ctx.stroke();

    // Big Isometric Wireframe UI Diagram
    ctx.save();
    ctx.translate(384, 415);
    ctx.strokeStyle = "rgba(125, 211, 252, 0.72)";
    ctx.lineWidth = 2.2;
    for (let layer = 0; layer < 3; layer++) {
      const oy = (layer - 1) * 78;
      ctx.fillStyle = layer === 1 ? "rgba(56, 189, 248, 0.14)" : "rgba(14, 165, 233, 0.06)";
      ctx.beginPath();
      ctx.moveTo(0, -110 + oy);
      ctx.lineTo(220, -10 + oy);
      ctx.lineTo(0, 90 + oy);
      ctx.lineTo(-220, -10 + oy);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Inner grid lines on each isometric plane
      ctx.strokeStyle = "rgba(186, 230, 253, 0.26)";
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(-110, -60 + oy); ctx.lineTo(110, 40 + oy);
      ctx.moveTo(-110, 40 + oy); ctx.lineTo(110, -60 + oy);
      ctx.stroke();
      ctx.strokeStyle = "rgba(125, 211, 252, 0.72)";
      ctx.lineWidth = 2.2;
    }
    // Vertical registration pillars
    ctx.setLineDash([6, 6]);
    ctx.strokeStyle = "rgba(186, 230, 253, 0.45)";
    [[-220, -10], [220, -10], [0, -110], [0, 90]].forEach(([px, py]) => {
      ctx.beginPath(); ctx.moveTo(px, py - 95); ctx.lineTo(px, py + 95); ctx.stroke();
    });
    ctx.setLineDash([]);
    ctx.restore();

    // Editorial title at bottom
    ctx.fillStyle = "#e0f2fe";
    ctx.font = "700 58px 'Tektur', 'Onest', sans-serif";
    ctx.fillText("TECHNICAL", 54, 790);
    ctx.fillText("WIREFRAME", 54, 858);
    ctx.fillStyle = "rgba(186, 230, 253, 0.75)";
    ctx.font = "400 22px 'JetBrains Mono', monospace";
    ctx.fillText("ПРОТОТИП ПОД НИШУ ЗА 0 ₽", 54, 922);
    ctx.fillStyle = "rgba(125, 211, 252, 0.45)";
    ctx.fillText("IVAN.DEV · EDITION 01", 54, 968);
  } else if (variant === 1) {
    // Book 02: Matte Light Architectural Paper + Bold Magenta/Violet Motion Curves
    const g = ctx.createLinearGradient(0, 0, 768, 1024);
    g.addColorStop(0, "#ecebf0");
    g.addColorStop(0.65, "#dcdbe3");
    g.addColorStop(1, "#cfced8");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 768, 1024);

    // Subtle dot matrix paper grain
    ctx.fillStyle = "rgba(18, 16, 28, 0.08)";
    for (let y = 24; y < 1000; y += 24) {
      for (let x = 24; x < 744; x += 24) ctx.fillRect(x, y, 2, 2);
    }

    ctx.fillStyle = "#18181f";
    ctx.font = "600 21px 'JetBrains Mono', monospace";
    ctx.fillText("SKILL 02 // MOTION SYSTEM", 54, 72);
    ctx.fillStyle = "#be185d";
    ctx.fillText("60–120 FPS", 580, 72);
    ctx.strokeStyle = "rgba(24, 24, 31, 0.18)";
    ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(54, 96); ctx.lineTo(714, 96); ctx.stroke();

    // Big Editorial Swiss Typography + Magenta/Violet Bezier Curve
    ctx.fillStyle = "#111116";
    ctx.font = "600 72px 'Onest', sans-serif";
    ctx.fillText("CINEMATIC", 54, 210);
    ctx.fillStyle = "#be185d";
    ctx.fillText("3D MOTION", 54, 286);

    // Precision easing curve box
    ctx.fillStyle = "#12111a";
    ctx.beginPath();
    ctx.roundRect(54, 340, 660, 390, 18);
    ctx.fill();

    // Grid inside dark card
    ctx.strokeStyle = "rgba(255, 255, 255, 0.08)";
    ctx.lineWidth = 1.5;
    for (let x = 114; x < 700; x += 60) { ctx.beginPath(); ctx.moveTo(x, 360); ctx.lineTo(x, 710); ctx.stroke(); }
    for (let y = 400; y < 700; y += 60) { ctx.beginPath(); ctx.moveTo(74, y); ctx.lineTo(694, y); ctx.stroke(); }

    // Glowing Bezier curve
    const cg = ctx.createLinearGradient(90, 660, 670, 390);
    cg.addColorStop(0, "#ec4899");
    cg.addColorStop(0.55, "#a855f7");
    cg.addColorStop(1, "#c4b5fd");
    ctx.strokeStyle = cg;
    ctx.lineWidth = 8;
    ctx.beginPath();
    ctx.moveTo(100, 665);
    ctx.bezierCurveTo(250, 665, 270, 395, 430, 395);
    ctx.bezierCurveTo(540, 395, 575, 595, 670, 420);
    ctx.stroke();

    // Control handles & nodes
    [[100, 665], [430, 395], [670, 420]].forEach(([px, py]) => {
      ctx.fillStyle = "#ffffff";
      ctx.beginPath(); ctx.arc(px, py, 10, 0, Math.PI * 2); ctx.fill();
    });

    // Timeline scrubber bars
    ctx.fillStyle = "#ec4899"; ctx.fillRect(100, 695, 190, 10);
    ctx.fillStyle = "#8b5cf6"; ctx.fillRect(306, 695, 240, 10);
    ctx.fillStyle = "rgba(255,255,255,0.2)"; ctx.fillRect(562, 695, 108, 10);

    ctx.fillStyle = "#18181f";
    ctx.font = "600 26px 'JetBrains Mono', monospace";
    ctx.fillText("THREE.JS · VERLET · WEBGL", 54, 835);
    ctx.fillStyle = "#52525b";
    ctx.font = "400 22px 'JetBrains Mono', monospace";
    ctx.fillText("ФИЗИКА И 3D БЕЗ ЛАГОВ", 54, 885);
    ctx.fillText("IVAN.DEV · EDITION 02", 54, 968);
  } else {
    // Book 03: Warm Archival Cream + Deep Burgundy Cloth Spine Accent + Coordinate Cube
    const g = ctx.createLinearGradient(0, 0, 768, 1024);
    g.addColorStop(0, "#f2eadb");
    g.addColorStop(0.65, "#e7dcc8");
    g.addColorStop(1, "#dbceb6");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 768, 1024);

    // Left cloth-binding edge strip on front cover
    ctx.fillStyle = "#6e1d29";
    ctx.fillRect(0, 0, 52, 1024);

    ctx.fillStyle = "#5c1721";
    ctx.font = "600 21px 'JetBrains Mono', monospace";
    ctx.fillText("SKILL 03 // LAUNCH OS", 92, 72);
    ctx.fillText("0 ₽ / МЕС", 590, 72);
    ctx.strokeStyle = "rgba(92, 23, 33, 0.28)";
    ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(92, 96); ctx.lineTo(714, 96); ctx.stroke();

    // Sculptural 3D Coordinate Cube Wireframe Graphic
    ctx.save();
    ctx.translate(405, 420);
    ctx.strokeStyle = "#1b1a18";
    ctx.lineWidth = 3;
    const pts = [[0,-165],[155,-78],[155,88],[0,175],[-155,88],[-155,-78]];
    ctx.beginPath();
    pts.forEach(([x, y], i) => i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y));
    ctx.closePath();
    ctx.stroke();

    ctx.strokeStyle = "rgba(110, 29, 41, 0.72)";
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(0, -165); ctx.lineTo(0, 175);
    ctx.moveTo(-155, -78); ctx.lineTo(155, 88);
    ctx.moveTo(155, -78); ctx.lineTo(-155, 88);
    ctx.stroke();

    // Inner glowing accent rhombus
    ctx.fillStyle = "rgba(110, 29, 41, 0.14)";
    ctx.beginPath();
    ctx.moveTo(0, -82); ctx.lineTo(78, 0); ctx.lineTo(0, 82); ctx.lineTo(-78, 0);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = "#6e1d29";
    ctx.stroke();

    // Precision waveform slider bars below cube
    for (let s = 0; s < 3; s++) {
      const sy = 210 + s * 36;
      ctx.strokeStyle = "rgba(27, 26, 24, 0.25)";
      ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(-185, sy); ctx.lineTo(185, sy); ctx.stroke();
      const kx = [-70, 55, -15][s];
      ctx.fillStyle = s === 1 ? "#6e1d29" : "#1b1a18";
      ctx.fillRect(kx - 14, sy - 8, 28, 16);
    }
    ctx.restore();

    ctx.fillStyle = "#1b1a18";
    ctx.font = "700 58px 'Tektur', 'Onest', sans-serif";
    ctx.fillText("DIRECT ADMIN", 92, 800);
    ctx.fillStyle = "#6e1d29";
    ctx.fillText("& TG LEADS", 92, 868);
    ctx.fillStyle = "#4d473d";
    ctx.font = "400 22px 'JetBrains Mono', monospace";
    ctx.fillText("УПРАВЛЕНИЕ С ТЕЛЕФОНА · 0 ₽", 92, 926);
    ctx.fillText("IVAN.DEV · EDITION 03", 92, 968);
  }
}

function makeBookCoverTexture(variant) {
  const c = document.createElement("canvas");
  c.width = 768;
  c.height = 1024;
  paintBookCover(c, variant);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  document.fonts?.ready?.then(() => {
    paintBookCover(c, variant);
    tex.needsUpdate = true;
  });
  return tex;
}

function makePaperEdgeTexture() {
  const c = document.createElement("canvas");
  c.width = 64;
  c.height = 256;
  const ctx = c.getContext("2d");
  ctx.fillStyle = "#e6e2d8";
  ctx.fillRect(0, 0, 64, 256);
  for (let x = 0; x < 64; x += 3) {
    ctx.fillStyle = x % 6 === 0 ? "rgba(0,0,0,0.14)" : "rgba(255,255,255,0.35)";
    ctx.fillRect(x, 0, 1, 256);
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function makeSpineTexture(label, bgHex, textHex) {
  const c = document.createElement("canvas");
  c.width = 128;
  c.height = 1024;
  const ctx = c.getContext("2d");
  ctx.fillStyle = bgHex;
  ctx.fillRect(0, 0, 128, 1024);
  // Subtle cloth weave
  ctx.fillStyle = "rgba(255,255,255,0.04)";
  for (let y = 0; y < 1024; y += 6) ctx.fillRect(0, y, 128, 1);
  ctx.save();
  ctx.translate(64, 512);
  ctx.rotate(-Math.PI / 2);
  ctx.fillStyle = textHex;
  ctx.font = "600 26px 'JetBrains Mono', monospace";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(label, 0, 0);
  ctx.restore();
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createHardcoverBook(variant) {
  const group = new THREE.Group();
  const W = 2.05, H = 2.74, D = 0.28;
  const coverTex = makeBookCoverTexture(variant);
  const paperTex = makePaperEdgeTexture();
  const spineColors = [
    ["IVAN.DEV  ·  01 WIREFRAME", "#0a1e26", "#99f6e4"],
    ["IVAN.DEV  ·  02 MOTION 3D", "#232132", "#f472b6"],
    ["IVAN.DEV  ·  03 LAUNCH OS", "#6e1d29", "#f5ebd6"]
  ][variant];
  const spineTex = makeSpineTexture(...spineColors);

  const boardColor = [0x0c242e, 0xd8d7df, 0xe8ddc8][variant];
  const boardMat = new THREE.MeshStandardMaterial({ color: boardColor, roughness: 0.42, metalness: 0.08 });
  const frontMat = new THREE.MeshStandardMaterial({ map: coverTex, roughness: 0.32, metalness: 0.08 });
  const spineMat = new THREE.MeshStandardMaterial({ map: spineTex, roughness: 0.65, metalness: 0.05 });
  const paperMat = new THREE.MeshStandardMaterial({ map: paperTex, roughness: 0.85, metalness: 0.0 });

  // Front hardcover board
  const frontBoard = new THREE.Mesh(
    new THREE.BoxGeometry(W, H, 0.036),
    [boardMat, boardMat, boardMat, boardMat, frontMat, boardMat]
  );
  frontBoard.position.z = D * 0.5;
  group.add(frontBoard);

  // Back hardcover board
  const backBoard = new THREE.Mesh(new THREE.BoxGeometry(W, H, 0.036), boardMat);
  backBoard.position.z = -D * 0.5;
  group.add(backBoard);

  // Inset cream paper page block
  const pages = new THREE.Mesh(new THREE.BoxGeometry(W - 0.1, H - 0.1, D - 0.03), paperMat);
  pages.position.x = 0.03;
  group.add(pages);

  // Rounded cloth hardcover spine on the left edge
  const spine = new THREE.Mesh(
    new THREE.CylinderGeometry(D * 0.56, D * 0.56, H, 20, 1, false, Math.PI, Math.PI),
    spineMat
  );
  spine.position.x = -W * 0.5 + 0.01;
  group.add(spine);

  return group;
}

export function initBooks3D(canvas, isVis, onSelect) {
  if (!canvas) return null;
  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: "high-performance" });
  } catch {
    return null;
  }
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.12;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(32, 16 / 9, 0.1, 100);
  camera.position.set(0, 0.18, 8.2);

  // 3-point museum studio lighting
  scene.add(new THREE.AmbientLight(0xd8d6ff, 0.85));
  const key = new THREE.DirectionalLight(0xffffff, 2.2);
  key.position.set(4.5, 6, 7);
  scene.add(key);

  const rim = new THREE.DirectionalLight(0xc4b5fd, 1.4);
  rim.position.set(-6, 3.5, -4);
  scene.add(rim);

  const fill = new THREE.PointLight(0x8b7cff, 1.8, 18);
  fill.position.set(0, -3.5, 4);
  scene.add(fill);

  const books = [0, 1, 2].map((i) => {
    const b = createHardcoverBook(i);
    b.userData.bookIndex = i;
    scene.add(b);
    return b;
  });

  // Base resting targets for each active index (0, 1, 2)
  const LAYOUTS = {
    0: [
      { x: -2.65, y: 0.16, z: 0.95, ry: 0.24, rx: -0.05, rz: 0.04, s: 1.08 },
      { x: 0.15,  y: -0.08, z: -0.2, ry: -0.14, rx: 0.04, rz: -0.02, s: 0.94 },
      { x: 2.75,  y: -0.14, z: -0.65, ry: -0.42, rx: 0.06, rz: -0.08, s: 0.9 }
    ],
    1: [
      { x: -2.85, y: -0.1, z: -0.45, ry: 0.42, rx: 0.05, rz: 0.08, s: 0.92 },
      { x: 0.0,   y: 0.18, z: 1.05,  ry: -0.06, rx: -0.04, rz: 0.0, s: 1.08 },
      { x: 2.85,  y: -0.1, z: -0.45, ry: -0.42, rx: 0.05, rz: -0.08, s: 0.92 }
    ],
    2: [
      { x: -2.75, y: -0.14, z: -0.65, ry: 0.42, rx: 0.06, rz: 0.08, s: 0.9 },
      { x: -0.15, y: -0.08, z: -0.2,  ry: 0.14, rx: 0.04, rz: 0.02, s: 0.94 },
      { x: 2.65,  y: 0.16, z: 0.95,  ry: -0.24, rx: -0.05, rz: -0.04, s: 1.08 }
    ]
  };

  let activeIdx = 1;
  let mouseX = 0, mouseY = 0;

  const raycaster = new THREE.Raycaster();
  const pointer = new THREE.Vector2();

  canvas.addEventListener("pointermove", (e) => {
    const r = canvas.getBoundingClientRect();
    mouseX = ((e.clientX - r.left) / r.width - 0.5) * 2;
    mouseY = ((e.clientY - r.top) / r.height - 0.5) * 2;
  });

  canvas.addEventListener("click", (e) => {
    const r = canvas.getBoundingClientRect();
    pointer.x = ((e.clientX - r.left) / r.width) * 2 - 1;
    pointer.y = -((e.clientY - r.top) / r.height) * 2 + 1;
    raycaster.setFromCamera(pointer, camera);
    const hits = raycaster.intersectObjects(books, true);
    if (hits.length) {
      let obj = hits[0].object;
      while (obj && obj.userData.bookIndex === undefined) obj = obj.parent;
      if (obj && obj.userData.bookIndex !== undefined) {
        activeIdx = obj.userData.bookIndex;
        onSelect?.(activeIdx);
      }
    }
  });

  function resize() {
    const w = canvas.clientWidth || 1200;
    const h = canvas.clientHeight || 520;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.position.z = w < 640 ? 11.8 : w < 980 ? 9.6 : 8.1;
    camera.updateProjectionMatrix();
  }
  resize();
  window.addEventListener("resize", resize);

  // Initialize exact starting pose cleanly
  LAYOUTS[activeIdx].forEach((t, i) => {
    books[i].position.set(t.x, t.y, t.z);
    books[i].rotation.set(t.rx, t.ry, t.rz);
    books[i].scale.setScalar(t.s);
  });

  let t = 0;
  const tick = () => {
    if (isVis(canvas)) {
      t += 0.016;
      const targets = LAYOUTS[activeIdx];
      const isNarrow = (canvas.clientWidth || 1200) < 640;
      const spreadX = isNarrow ? 0.68 : 1.0;

      books.forEach((b, i) => {
        const tgt = targets[i];
        const bob = Math.sin(t * 1.4 + i * 1.8) * 0.07;
        const tx = tgt.x * spreadX;
        const ty = tgt.y + bob;
        const tz = tgt.z;
        b.position.x += (tx - b.position.x) * 0.08;
        b.position.y += (ty - b.position.y) * 0.08;
        b.position.z += (tz - b.position.z) * 0.08;

        const dry = tgt.ry + mouseX * 0.14;
        const drx = tgt.rx + mouseY * 0.08;
        b.rotation.y += (dry - b.rotation.y) * 0.08;
        b.rotation.x += (drx - b.rotation.x) * 0.08;
        b.rotation.z += (tgt.rz - b.rotation.z) * 0.08;

        const ns = b.scale.x + (tgt.s - b.scale.x) * 0.08;
        b.scale.setScalar(ns);
      });

      renderer.render(scene, camera);
    }
    window.requestAnimationFrame(tick);
  };
  window.requestAnimationFrame(tick);

  return {
    setActive(idx) { activeIdx = Math.max(0, Math.min(2, idx)); }
  };
}

// ============================================================================
// 2. REAL THREE.JS 3D BLACK PLANET OBSIDIAN GLOBE (#globe)
//    Accurate Real-World Earth Continent Polygons + GLSL Fresnel Rim + Arcs!
// ============================================================================
const CONTINENT_POLYS = [
  // Eurasia (Europe + Russia + Asia + India + SE Asia)
  [[-10,36],[-9,43],[-2,44],[2,49],[8,54],[11,58],[5,61],[14,68],[28,71],[42,68],[60,70],[76,73],[104,77],[132,73],[168,68],[172,62],[158,56],[142,54],[136,44],[128,36],[121,31],[118,22],[108,16],[104,2],[98,14],[90,22],[78,8],[68,24],[56,26],[48,30],[36,34],[26,40],[18,40],[12,44],[4,42],[-5,36]],
  // UK & Ireland
  [[-6,50],[2,51],[0,58],[-6,58]],
  // Japan
  [[130,31],[141,36],[145,44],[140,42],[131,34]],
  // Africa
  [[-17,15],[-12,28],[-5,35],[11,37],[25,32],[34,30],[42,12],[51,11],[41,-6],[35,-24],[20,-35],[14,-22],[9,4],[-8,5]],
  // North America
  [[-166,64],[-140,70],[-95,70],[-64,62],[-55,47],[-70,42],[-81,25],[-88,21],[-97,18],[-106,20],[-117,32],[-125,49],[-148,60]],
  // Greenland
  [[-52,61],[-38,65],[-20,76],[-35,82],[-62,78],[-56,69]],
  // South America
  [[-78,9],[-62,10],[-50,0],[-35,-6],[-40,-22],[-56,-36],[-68,-54],[-75,-46],[-72,-18],[-81,-5]],
  // Australia
  [[114,-22],[130,-12],[143,-11],[153,-26],[148,-38],[136,-35],[115,-34]],
  // Indonesia / Borneo
  [[96,5],[118,5],[126,-6],[106,-7]]
];

function pointInPoly(lon, lat, poly) {
  let inside = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const xi = poly[i][0], yi = poly[i][1];
    const xj = poly[j][0], yj = poly[j][1];
    const intersect = ((yi > lat) !== (yj > lat)) && (lon < ((xj - xi) * (lat - yi)) / (yj - yi + 1e-9) + xi);
    if (intersect) inside = !inside;
  }
  return inside;
}

function isLand(lat, lon) {
  for (let i = 0; i < CONTINENT_POLYS.length; i++) {
    if (pointInPoly(lon, lat, CONTINENT_POLYS[i])) return true;
  }
  return false;
}

function latLonToXYZ(lat, lon, r) {
  const phi = (90 - lat) * (Math.PI / 180);
  const theta = (lon + 180) * (Math.PI / 180);
  return new THREE.Vector3(
    -r * Math.sin(phi) * Math.cos(theta),
     r * Math.cos(phi),
     r * Math.sin(phi) * Math.sin(theta)
  );
}

export function initBlackPlanet3D(canvas, stageEl, isVis, cities, onCityFocus) {
  if (!canvas || !stageEl) return null;
  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: "high-performance" });
  } catch {
    return null;
  }
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(34, 16 / 9, 0.1, 100);
  camera.position.set(0, 0.15, 7.6);

  const globeRoot = new THREE.Group();
  scene.add(globeRoot);

  const RADIUS = 2.25;

  // 1. Matte Obsidian Black Planet Core with Custom GLSL Atmospheric Fresnel Rim
  const coreMat = new THREE.ShaderMaterial({
    uniforms: {
      uRimColor: { value: new THREE.Color(0xc4b5fd) },
      uRimOuter: { value: new THREE.Color(0x6d5ce8) }
    },
    vertexShader: `
      varying vec3 vNormalView;
      varying vec3 vPosView;
      void main() {
        vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
        vPosView = mvPos.xyz;
        vNormalView = normalize(normalMatrix * normal);
        gl_Position = projectionMatrix * mvPos;
      }
    `,
    fragmentShader: `
      uniform vec3 uRimColor;
      uniform vec3 uRimOuter;
      varying vec3 vNormalView;
      varying vec3 vPosView;
      void main() {
        vec3 viewDir = normalize(-vPosView);
        float ndv = clamp(dot(normalize(vNormalView), viewDir), 0.0, 1.0);
        float rim = pow(1.0 - ndv, 3.4);
        float crisp = pow(1.0 - ndv, 7.2);
        vec3 base = vec3(0.012, 0.012, 0.018);
        vec3 col = base + uRimOuter * rim * 0.42 + uRimColor * crisp * 0.78;
        gl_FragColor = vec4(col, 1.0);
      }
    `
  });
  globeRoot.add(new THREE.Mesh(new THREE.SphereGeometry(RADIUS, 72, 72), coreMat));

  // Soft outer atmospheric halo shell (BackSide)
  const haloMat = new THREE.ShaderMaterial({
    side: THREE.BackSide,
    transparent: true,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    vertexShader: `
      varying vec3 vN;
      varying vec3 vV;
      void main() {
        vec4 mv = modelViewMatrix * vec4(position, 1.0);
        vN = normalize(normalMatrix * normal);
        vV = normalize(-mv.xyz);
        gl_Position = projectionMatrix * mv;
      }
    `,
    fragmentShader: `
      varying vec3 vN;
      varying vec3 vV;
      void main() {
        float i = pow(max(0.0, 0.56 - dot(vN, vV)), 3.2);
        gl_FragColor = vec4(0.58, 0.52, 0.98, i * 0.36);
      }
    `
  });
  globeRoot.add(new THREE.Mesh(new THREE.SphereGeometry(RADIUS * 1.13, 48, 48), haloMat));

  // Subtle latitude/longitude graticule wireframe (ultra-faint museum detail)
  const gratMat = new THREE.LineBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.045 });
  [-45, 0, 45].forEach((lat) => {
    const pts = [];
    for (let i = 0; i <= 72; i++) pts.push(latLonToXYZ(lat, (i / 72) * 360 - 180, RADIUS * 1.003));
    globeRoot.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts), gratMat));
  });

  // 2. Dense Real-World Earth Continent Dot-Matrix (~16,000 Fibonacci probes -> ~4,800 crisp land points!)
  const landPositions = [];
  const PROBES = 16000;
  const golden = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < PROBES; i++) {
    const y = 1 - (i / (PROBES - 1)) * 2;
    const rad = Math.sqrt(Math.max(0, 1 - y * y));
    const th = golden * i;
    const x = Math.cos(th) * rad;
    const z = Math.sin(th) * rad;
    const lat = Math.asin(y) * (180 / Math.PI);
    const lon = Math.atan2(z, -x) * (180 / Math.PI) - 180;
    const normLon = ((lon + 540) % 360) - 180;
    if (isLand(lat, normLon)) {
      const p = latLonToXYZ(lat, normLon, RADIUS * 1.008);
      landPositions.push(p.x, p.y, p.z);
    }
  }
  const landGeo = new THREE.BufferGeometry();
  landGeo.setAttribute("position", new THREE.Float32BufferAttribute(landPositions, 3));
  const landMat = new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    uniforms: { uDpr: { value: Math.min(window.devicePixelRatio || 1, 2) } },
    vertexShader: `
      uniform float uDpr;
      varying float vFade;
      void main() {
        vec4 mv = modelViewMatrix * vec4(position, 1.0);
        vec3 n = normalize(normalMatrix * normalize(position));
        vec3 v = normalize(-mv.xyz);
        vFade = smoothstep(-0.08, 0.55, dot(n, v));
        gl_PointSize = (2.15 + vFade * 1.15) * uDpr;
        gl_Position = projectionMatrix * mv;
      }
    `,
    fragmentShader: `
      varying float vFade;
      void main() {
        float d = length(gl_PointCoord - 0.5);
        if (d > 0.5) discard;
        float alpha = smoothstep(0.5, 0.15, d) * (0.08 + vFade * 0.78);
        gl_FragColor = vec4(0.92, 0.91, 0.98, alpha);
      }
    `
  });
  globeRoot.add(new THREE.Points(landGeo, landMat));

  // 3. 8 Russian Cities + Elevated 3D Great-Circle Orbital Arcs + Flying Photons
  const cityPts = cities.map((c) => ({ ...c, pos: latLonToXYZ(c.lat, c.lon, RADIUS * 1.015) }));
  const hqPos = cityPts[0].pos;
  const photons = [];

  cityPts.forEach((c, idx) => {
    const dot = new THREE.Mesh(
      new THREE.SphereGeometry(c.hq ? 0.048 : 0.032, 14, 14),
      new THREE.MeshBasicMaterial({ color: c.hq ? 0xffffff : 0xc4b5fd })
    );
    dot.position.copy(c.pos);
    globeRoot.add(dot);

    if (idx > 0) {
      const mid = hqPos.clone().add(c.pos).multiplyScalar(0.5);
      const dist = hqPos.distanceTo(c.pos);
      mid.normalize().multiplyScalar(RADIUS + 0.18 + dist * 0.24);
      const curve = new THREE.QuadraticBezierCurve3(hqPos, mid, c.pos);
      const curvePts = curve.getPoints(44);
      const arcLine = new THREE.Line(
        new THREE.BufferGeometry().setFromPoints(curvePts),
        new THREE.LineBasicMaterial({ color: 0xb9abff, transparent: true, opacity: 0.52 })
      );
      globeRoot.add(arcLine);

      const pMesh = new THREE.Mesh(
        new THREE.SphereGeometry(0.026, 10, 10),
        new THREE.MeshBasicMaterial({ color: 0xffffff })
      );
      globeRoot.add(pMesh);
      photons.push({ curve, mesh: pMesh, offset: idx * 0.14 });
    }
  });

  // Active city pulsing halo ring
  const pulseRing = new THREE.Mesh(
    new THREE.RingGeometry(0.065, 0.092, 28),
    new THREE.MeshBasicMaterial({ color: 0xffffff, side: THREE.DoubleSide, transparent: true, opacity: 0.85 })
  );
  pulseRing.position.copy(hqPos);
  pulseRing.lookAt(hqPos.clone().multiplyScalar(2));
  globeRoot.add(pulseRing);

  // 4. Deep Space Subtle Starfield
  const starArr = [];
  for (let i = 0; i < 650; i++) {
    const r = 14 + Math.random() * 14;
    const u = Math.random() * 2 - 1;
    const th = Math.random() * Math.PI * 2;
    const s = Math.sqrt(1 - u * u);
    starArr.push(r * s * Math.cos(th), r * u, r * s * Math.sin(th));
  }
  const starGeo = new THREE.BufferGeometry();
  starGeo.setAttribute("position", new THREE.Float32BufferAttribute(starArr, 3));
  scene.add(new THREE.Points(starGeo, new THREE.PointsMaterial({ color: 0xd8d6ec, size: 0.055, transparent: true, opacity: 0.45 })));

  // Exact target Euler rotation for a city so it faces camera (+Z) dead-on!
  function rotForCity(c) {
    const theta = (c.lon + 180) * (Math.PI / 180);
    return {
      ry: Math.PI * 0.5 - theta,
      rx: (c.lat * Math.PI / 180) * 0.58
    };
  }

  let initR = rotForCity(cities[0]);
  let rotY = initR.ry;
  let rotX = initR.rx;
  let targetRotY = rotY;
  let targetRotX = rotX;
  let velY = 0.0016;
  let focusMode = false;
  let dragging = false;
  let sx = 0, sy = 0;

  stageEl.addEventListener("pointerdown", (e) => {
    if (e.target.closest("button, a")) return;
    dragging = true;
    focusMode = false;
    sx = e.clientX;
    sy = e.clientY;
    stageEl.classList.add("is-dragging");
  });

  window.addEventListener("pointermove", (e) => {
    if (!dragging) return;
    const dx = e.clientX - sx;
    const dy = e.clientY - sy;
    sx = e.clientX;
    sy = e.clientY;
    rotY += dx * 0.0065;
    rotX = Math.max(-1.05, Math.min(1.05, rotX + dy * 0.0055));
    velY = dx * 0.0015;
  });

  const stopDrag = () => {
    if (!dragging) return;
    dragging = false;
    stageEl.classList.remove("is-dragging");
  };
  window.addEventListener("pointerup", stopDrag);
  window.addEventListener("pointercancel", stopDrag);

  function resize() {
    const w = stageEl.clientWidth || window.innerWidth;
    const h = stageEl.clientHeight || 760;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.position.z = w < 640 ? 9.4 : 7.5;
    camera.position.x = w < 900 ? 0 : 0.12;
    camera.updateProjectionMatrix();
  }
  resize();
  window.addEventListener("resize", resize);

  let gt = 0;
  const tick = () => {
    if (isVis(stageEl)) {
      gt += 0.012;
      if (!dragging) {
        if (focusMode) {
          rotY += (targetRotY - rotY) * 0.075;
          rotX += (targetRotX - rotX) * 0.075;
          if (Math.abs(targetRotY - rotY) < 0.008 && Math.abs(targetRotX - rotX) < 0.008) {
            focusMode = false;
            velY = 0.0014;
          }
        } else {
          rotY += velY;
          velY = velY * 0.96 + 0.0014 * 0.04;
        }
      }
      globeRoot.rotation.set(rotX, rotY, 0);

      // Animate photons flying along arcs
      photons.forEach((p) => {
        const u = (gt * 0.34 + p.offset) % 1;
        p.mesh.position.copy(p.curve.getPoint(u));
      });

      const sc = 1 + Math.sin(gt * 3.6) * 0.35;
      pulseRing.scale.setScalar(sc);
      pulseRing.material.opacity = 0.85 - Math.sin(gt * 3.6) * 0.3;

      renderer.render(scene, camera);
    }
    window.requestAnimationFrame(tick);
  };
  window.requestAnimationFrame(tick);

  return {
    focusCity(idx) {
      const c = cities[idx] || cities[0];
      const r = rotForCity(c);
      // Shortest angular path around Y
      let diff = ((r.ry - rotY + Math.PI) % (Math.PI * 2)) - Math.PI;
      if (diff < -Math.PI) diff += Math.PI * 2;
      targetRotY = rotY + diff;
      targetRotX = r.rx;
      focusMode = true;
      velY = 0;

      const cp = cityPts[idx]?.pos || hqPos;
      pulseRing.position.copy(cp);
      pulseRing.lookAt(cp.clone().multiplyScalar(2));
      onCityFocus?.(c, idx);
    }
  };
}

// ============================================================================
// 3. CINEMA-GRADE THREE.JS 3D SCULPTED ALPINE MOUNTAINS + BOTANICAL PINE FOREST
//    - 220x136 Ridged Multifractal Eroded Alpine Mesh + Custom GLSL Moonlight
//      Rock Normal Shader + Anti-Aliased Topographic Relief + Drifting Mist
//    - 3 Depth-Separated 2048px Botanical Spruce/Pine Forest Parallax Ribbons
// ============================================================================
function hash2(ix, iz) {
  const n = Math.sin(ix * 127.1 + iz * 311.7) * 43758.5453123;
  return n - Math.floor(n);
}

function vnoise(x, z) {
  const ix = Math.floor(x), iz = Math.floor(z);
  const fx = x - ix, fz = z - iz;
  const ux = fx * fx * (3 - 2 * fx);
  const uz = fz * fz * (3 - 2 * fz);
  const a = hash2(ix, iz), b = hash2(ix + 1, iz);
  const c = hash2(ix, iz + 1), d = hash2(ix + 1, iz + 1);
  return a + (b - a) * ux + (c - a) * uz + (a - b - c + d) * ux * uz;
}

function ridgedFbm(x, z) {
  let sum = 0, amp = 0.56, freq = 0.14, weight = 1.0;
  for (let o = 0; o < 6; o++) {
    let n = 1.0 - Math.abs(vnoise(x * freq + 17.3 * o, z * freq - 9.1 * o) * 2.0 - 1.0);
    n = n * n * weight;
    weight = Math.max(0.15, Math.min(1.0, n * 1.6));
    sum += n * amp;
    freq *= 2.08;
    amp *= 0.48;
  }
  return sum;
}

function alpineElevation(x, z) {
  // Asymmetric dramatic Alpine peaks: Matterhorn summit right-center, twin left summits, deep glacial valley
  const rightSummit = 5.45 * Math.exp(-Math.pow((x - 6.2) / 5.4, 2) - Math.pow((z + 11.2) / 6.2, 2));
  const leftSummit1 = 4.35 * Math.exp(-Math.pow((x + 7.6) / 5.2, 2) - Math.pow((z + 12.6) / 6.4, 2));
  const leftSummit2 = 2.95 * Math.exp(-Math.pow((x + 2.6) / 3.4, 2) - Math.pow((z + 9.4) / 4.8, 2));
  const farSpire    = 4.15 * Math.exp(-Math.pow((x - 0.6) / 4.6, 2) - Math.pow((z + 18.0) / 5.6, 2));
  const flankWings  = 3.10 * Math.exp(-Math.pow((Math.abs(x) - 15.2) / 5.0, 2) - Math.pow((z + 8.5) / 7.5, 2));

  const crags = ridgedFbm(x * 0.92, z * 0.92);
  const valleyCarve = 1.0 - 0.44 * Math.exp(-Math.pow((x + 0.3) / 3.8, 2)) * Math.exp(-Math.pow((z + 3.5) / 6.2, 2));
  const baseMacro = (rightSummit + leftSummit1 + leftSummit2 + farSpire + flankWings) * valleyCarve;
  const rockScale = 0.72 + baseMacro * 0.44;
  return baseMacro * 0.82 + crags * rockScale * 1.75 - 1.55;
}

// High-resolution 2048x512 Botanical Conifer Pine / Spruce Treeline Silhouette Generator
function makeBotanicalForestTexture(seedOffset, bodyHex, rimHex, density, valleyClear) {
  const c = document.createElement("canvas");
  c.width = 2048;
  c.height = 512;
  const ctx = c.getContext("2d");

  let s = seedOffset * 9973 + 131;
  const rnd = () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };

  // Base undulating dark forest ridge floor so trees root organically into dark terrain
  ctx.beginPath();
  ctx.moveTo(0, 512);
  for (let x = 0; x <= 2048; x += 16) {
    const nx = x / 2048;
    const valleyDip = Math.exp(-Math.pow((nx - 0.48) / 0.19, 2)) * valleyClear;
    const ridgeY = 398 + Math.sin(nx * 7.5 + seedOffset) * 28 + Math.cos(nx * 16.0 - seedOffset) * 14 + valleyDip;
    ctx.lineTo(x, ridgeY);
  }
  ctx.lineTo(2048, 512);
  ctx.closePath();
  ctx.fillStyle = bodyHex;
  ctx.fill();

  // Helper to paint ONE organic botanical spruce/pine tree silhouette (24-34 layered irregular drooping boughs!)
  function paintSpruce(cx, baseY, h, maxW, lean, withRim) {
    const topY = baseY - h;
    // Tapered organic spruce trunk reaching cleanly into crown
    ctx.fillStyle = bodyHex;
    ctx.beginPath();
    ctx.moveTo(cx - maxW * 0.06, baseY);
    ctx.lineTo(cx + maxW * 0.06, baseY);
    ctx.lineTo(cx + lean, topY + h * 0.03);
    ctx.closePath();
    ctx.fill();

    const tiers = Math.floor(20 + (h / 220) * 16);
    for (let i = 0; i < tiers; i++) {
      const f = i / tiers; // 0 = top spire, 1 = lowest wide boughs
      const ty = topY + h * (0.04 + f * 0.90);
      const tx = cx + lean * (1 - f);
      const env = Math.pow(f, 0.82) * (0.85 + rnd() * 0.34);
      const bwL = maxW * env * (0.78 + rnd() * 0.42);
      const bwR = maxW * env * (0.78 + rnd() * 0.42);
      const droop = (4 + f * 15) * (0.7 + rnd() * 0.6);

      // Subtle silver-ivory moonlight edge on right-facing spruce boughs
      if (withRim && f < 0.78) {
        ctx.fillStyle = rimHex;
        ctx.beginPath();
        ctx.moveTo(tx, ty - 2);
        ctx.quadraticCurveTo(tx + bwR * 0.55, ty + droop * 0.25, tx + bwR + 1.5, ty + droop - 1);
        ctx.lineTo(tx + bwR * 0.45, ty + droop * 0.55);
        ctx.closePath();
        ctx.fill();
      }

      // Asymmetric organic needle-cluster bough polygon
      ctx.fillStyle = bodyHex;
      ctx.beginPath();
      ctx.moveTo(tx, ty - 3 - f * 4);
      // Left ragged needles
      ctx.lineTo(tx - bwL * 0.45, ty + droop * 0.28);
      ctx.lineTo(tx - bwL * 0.72, ty + droop * 0.62);
      ctx.lineTo(tx - bwL, ty + droop);
      ctx.lineTo(tx - bwL * 0.52, ty + droop * 0.85 + 3);
      ctx.lineTo(tx - bwL * 0.2, ty + droop + 5);
      // Right ragged needles
      ctx.lineTo(tx + bwR * 0.22, ty + droop + 5);
      ctx.lineTo(tx + bwR * 0.56, ty + droop * 0.82 + 3);
      ctx.lineTo(tx + bwR, ty + droop);
      ctx.lineTo(tx + bwR * 0.68, ty + droop * 0.58);
      ctx.lineTo(tx + bwR * 0.42, ty + droop * 0.25);
      ctx.closePath();
      ctx.fill();
    }
  }

  for (let i = 0; i < density; i++) {
    const nx = rnd();
    const x = nx * 2048;
    const valleyDip = Math.exp(-Math.pow((nx - 0.48) / 0.19, 2)) * valleyClear;
    // Keep center valley slightly lower/sparser so towering Alpine peaks shine right through!
    if (valleyDip > 42 && rnd() < 0.48) continue;
    const baseY = 412 + Math.sin(nx * 7.5 + seedOffset) * 26 + valleyDip + rnd() * 38;
    const edgeBoost = 0.72 + Math.abs(nx - 0.48) * 1.15;
    const h = (88 + rnd() * 195) * edgeBoost;
    const w = h * (0.16 + rnd() * 0.08);
    const lean = (rnd() - 0.5) * 8;
    paintSpruce(x, baseY, h, w, lean, rnd() > 0.28);
  }

  // Smooth bottom seal to solid obsidian void
  const botGrad = ctx.createLinearGradient(0, 445, 0, 512);
  botGrad.addColorStop(0, "rgba(3,3,4,0)");
  botGrad.addColorStop(1, "rgba(3,3,4,1)");
  ctx.fillStyle = botGrad;
  ctx.fillRect(0, 445, 2048, 67);

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

export function initEngravedMountains3D(canvas, hostEl, isVis) {
  if (!canvas || !hostEl) return null;
  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: "high-performance" });
  } catch {
    return null;
  }
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(32, 16 / 6, 0.1, 120);
  camera.position.set(0, 3.35, 13.8);
  camera.lookAt(0, 1.35, -10);

  // 1. High-Density 220x136 Sculpted Eroded Alpine Mountain Mesh
  const geo = new THREE.PlaneGeometry(48, 32, 220, 136);
  geo.rotateX(-Math.PI / 2);
  const pos = geo.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const z = pos.getZ(i) - 9.0;
    pos.setZ(i, z);
    pos.setY(i, alpineElevation(x, z));
  }
  geo.computeVertexNormals();

  const mtnUniforms = {
    uTime: { value: 0 },
    uLightDir: { value: new THREE.Vector3(0.62, 0.56, 0.54).normalize() }
  };

  const mtnMat = new THREE.ShaderMaterial({
    uniforms: mtnUniforms,
    vertexShader: `
      varying vec3 vWorldPos;
      varying vec3 vNormal;
      void main() {
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vWorldPos = wp.xyz;
        vNormal = normalize(mat3(modelMatrix) * normal);
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,
    fragmentShader: `
      uniform float uTime;
      uniform vec3 uLightDir;
      varying vec3 vWorldPos;
      varying vec3 vNormal;

      float hash(vec2 p) {
        return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
      }
      float noise(vec2 p) {
        vec2 i = floor(p);
        vec2 f = fract(p);
        f = f * f * (3.0 - 2.0 * f);
        return mix(
          mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x),
          mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x),
          f.y
        );
      }

      void main() {
        // Combine faceted rock micro-normal (dFdx/dFdy) with smooth normal for hyper-crisp Alpine crags
        vec3 flatN = normalize(cross(dFdx(vWorldPos), dFdy(vWorldPos)));
        vec3 n = normalize(mix(vNormal, flatN, 0.62));
        vec3 viewDir = normalize(cameraPosition - vWorldPos);

        // Directional crisp silver-ivory moonlight + subtle rim backlight on jagged ridge crests
        float diff = max(dot(n, uLightDir), 0.0);
        float rim = pow(1.0 - max(dot(n, viewDir), 0.0), 3.0) * smoothstep(0.2, 3.8, vWorldPos.y);
        float grain = noise(vWorldPos.xz * 2.4) * 0.5 + noise(vWorldPos.xz * 7.2) * 0.25;

        // Subtle high-altitude silver rock/snow dusting on sunward upper crags
        float snowCrest = smoothstep(0.54, 0.88, n.y) * smoothstep(1.3, 4.4, vWorldPos.y) * (0.55 + grain * 0.55);

        vec3 shadowCol = vec3(0.014, 0.014, 0.020);
        vec3 rockCol   = vec3(0.20, 0.20, 0.24) * (0.72 + grain * 0.52);
        vec3 silverRim = vec3(0.86, 0.85, 0.82);

        vec3 col = mix(shadowCol, rockCol, pow(diff, 1.25));
        col += silverRim * pow(diff, 3.6) * 0.32;
        col += silverRim * snowCrest * 0.34;
        col += silverRim * rim * 0.38;

        // Anti-aliased ultra-fine Swiss topographic elevation contour threads on lit slopes
        float elev = vWorldPos.y * 3.8;
        float line = abs(fract(elev - 0.5) - 0.5) / max(fwidth(elev), 0.001);
        float contour = (1.0 - smoothstep(0.0, 1.35, line)) * smoothstep(-0.3, 3.2, vWorldPos.y);
        col += vec3(0.88, 0.87, 0.84) * contour * (0.06 + diff * 0.16);

        // Volumetric drifting valley mist + exponential horizon fade seamlessly into #030304 void
        float mistNoise = noise(vWorldPos.xz * 0.18 + vec2(uTime * 0.08, -uTime * 0.03));
        float valleyMist = exp(-max(0.0, vWorldPos.y + 0.55) * 0.85) * (0.22 + mistNoise * 0.22);
        col = mix(col, vec3(0.11, 0.11, 0.14), clamp(valleyMist * smoothstep(-24.0, -4.0, vWorldPos.z), 0.0, 0.42));

        float farFade = smoothstep(-25.5, -14.0, vWorldPos.z);
        float edgeFade = 1.0 - smoothstep(17.5, 23.5, abs(vWorldPos.x));
        vec3 bg = vec3(0.0118, 0.0118, 0.0157); // #030304 exact footer match
        col = mix(bg, col, farFade * edgeFade);

        gl_FragColor = vec4(col, 1.0);
      }
    `
  });
  scene.add(new THREE.Mesh(geo, mtnMat));

  // 2. Three Depth-Separated Botanical Conifer Forest Parallax Ribbons (Far Misty -> Mid -> Deep Foreground!)
  const forestSpecs = [
    { z: -0.2, y: 0.35, w: 30, h: 6.8, seed: 11, body: "#0c0c10", rim: "rgba(218,216,208,0.22)", count: 165, clear: 72, opacity: 0.82 },
    { z:  3.4, y: -0.05, w: 26, h: 5.8, seed: 29, body: "#07070a", rim: "rgba(232,230,222,0.30)", count: 145, clear: 92, opacity: 0.94 },
    { z:  6.8, y: -0.38, w: 22, h: 5.0, seed: 53, body: "#030305", rim: "rgba(240,238,230,0.28)", count: 110, clear: 115, opacity: 1.0 }
  ];

  forestSpecs.forEach((f) => {
    const tex = makeBotanicalForestTexture(f.seed, f.body, f.rim, f.count, f.clear);
    const mat = new THREE.MeshBasicMaterial({
      map: tex,
      transparent: true,
      opacity: f.opacity,
      depthWrite: false
    });
    const plane = new THREE.Mesh(new THREE.PlaneGeometry(f.w, f.h), mat);
    plane.position.set(0, f.y, f.z);
    scene.add(plane);
  });

  // Subtle twinkling night stars high in the black void above the Alpine summits
  const starPos = [];
  for (let i = 0; i < 120; i++) {
    starPos.push((hash2(i, 1.3) - 0.5) * 42, 3.8 + hash2(i, 5.7) * 6.5, -24 + hash2(i, 9.1) * 4);
  }
  const starGeo = new THREE.BufferGeometry();
  starGeo.setAttribute("position", new THREE.Float32BufferAttribute(starPos, 3));
  scene.add(new THREE.Points(starGeo, new THREE.PointsMaterial({ color: 0xe6e4dc, size: 0.08, transparent: true, opacity: 0.42 })));

  let mx = 0, my = 0, smx = 0, smy = 0;
  window.addEventListener("pointermove", (e) => {
    mx = (e.clientX / Math.max(1, window.innerWidth) - 0.5) * 2;
    my = (e.clientY / Math.max(1, window.innerHeight) - 0.5) * 2;
  });

  function resize() {
    const w = hostEl.clientWidth || window.innerWidth;
    const h = hostEl.clientHeight || 560;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
  }
  resize();
  window.addEventListener("resize", resize);

  const tick = () => {
    if (isVis(hostEl)) {
      mtnUniforms.uTime.value += 0.012;
      smx += (mx - smx) * 0.045;
      smy += (my - smy) * 0.045;
      camera.position.x = smx * 1.15;
      camera.position.y = 3.35 - smy * 0.28;
      camera.lookAt(0, 1.35, -10);
      renderer.render(scene, camera);
    }
    window.requestAnimationFrame(tick);
  };
  window.requestAnimationFrame(tick);

  return { resize };
}
