const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* -----------------------------------------------------------
   1. Typewriter Script Accent: Architect → Design → Engineer → Ship
   ----------------------------------------------------------- */
const WORDS = ['Architect', 'Design', 'Engineer', 'Ship'];
const typeEl = document.getElementById('typewriter-word');
let wordIdx = 0;
let charIdx = WORDS[0].length;
let deleting = false;

function tickTypewriter() {
  if (!typeEl || prefersReducedMotion) return;
  const word = WORDS[wordIdx];

  if (!deleting) {
    charIdx += 1;
    typeEl.textContent = word.slice(0, charIdx);
    if (charIdx >= word.length) {
      deleting = true;
      setTimeout(tickTypewriter, 1500);
      return;
    }
    setTimeout(tickTypewriter, 85);
  } else {
    charIdx -= 1;
    typeEl.textContent = word.slice(0, charIdx);
    if (charIdx <= 0) {
      deleting = false;
      wordIdx = (wordIdx + 1) % WORDS.length;
      setTimeout(tickTypewriter, 260);
      return;
    }
    setTimeout(tickTypewriter, 45);
  }
}

if (!prefersReducedMotion) {
  setTimeout(() => {
    deleting = true;
    tickTypewriter();
  }, 1600);
}

/* -----------------------------------------------------------
   2. Case Studies Data (Works held under XDS / pritamxdesign.in)
   ----------------------------------------------------------- */
const PROJECTS = {
  aether: {
    code: '01 / AETHER OS (CONCEPT)',
    title: 'Spatial operating layer for distributed compute clusters',
    summary: 'Aether replaced fragmented CLI dashboards with a unified spatial control plane capable of visualizing 40,000+ GPU nodes at 60fps.',
    metrics: [
      { value: '40k+', label: 'Live Nodes' },
      { value: '60fps', label: 'WebGL Canvas' },
      { value: '-58%', label: 'Triage Time' },
    ],
    deliverables: [
      '3D cluster topology & thermal heatmapping',
      'Keyboard-first command palette & node inspector',
      'Dark-mode semantic design system (140+ tokens)',
    ],
  },
  kinetic: {
    code: '02 / KINETIC PROTOCOL (CONCEPT)',
    title: 'Real-time liquidity & telemetry terminal',
    summary: 'Built for institutional DeFi traders, Kinetic pairs a WebGPU-accelerated orderbook with calm, high-contrast typographic hierarchy.',
    metrics: [
      { value: '<16ms', label: 'Frame Budget' },
      { value: '$1.8B', label: 'Monthly Vol' },
      { value: '99.9%', label: 'WCAG AA' },
    ],
    deliverables: [
      'WebGPU depth-charting & live spread matrix',
      'Modular workspace dock & multi-pane layout',
      'Kinetic brand identity & launch experience',
    ],
  },
  synapse: {
    code: '03 / SYNAPSE LABS (CONCEPT)',
    title: 'Autonomous research canvas for multi-agent workflows',
    summary: 'An infinite spatial whiteboard where AI researchers fork reasoning threads, inspect tool calls, and synthesize citations in parallel.',
    metrics: [
      { value: '3.4x', label: 'Faster Synthesis' },
      { value: '12+', label: 'Agent States' },
      { value: '0→1', label: 'Shipped in 8w' },
    ],
    deliverables: [
      'Spatial node-graph canvas & streaming diff cards',
      'Human-in-the-loop approval & checkpoint UI',
      'Complete brand identity & product architecture',
    ],
  },
  vortex: {
    code: '04 / VORTEX AUDIO (CONCEPT)',
    title: 'Spatial soundfield synthesizer & browser DAW',
    summary: 'Vortex brings Dolby-grade 3D audio positioning directly into the browser using WebAudio DSP and custom GLSL acoustic shaders.',
    metrics: [
      { value: '360°', label: 'Soundfield' },
      { value: '4ms', label: 'DSP Latency' },
      { value: '100%', label: 'Browser Native' },
    ],
    deliverables: [
      'Interactive 3D sound-stage & orbit controls',
      'Custom GLSL spectral waveform visualizer',
      'Tactile dark-mode rotary & fader primitives',
    ],
  },
};

/* -----------------------------------------------------------
   3. Infinite Draggable & Wheel-Pannable Spatial Tile Wall
   ----------------------------------------------------------- */
const wall = document.getElementById('tile-wall');
const wctx = wall.getContext('2d');

const TILE_CATALOG = [
  { key: 'aether', label: 'AETHER OS', sub: 'CONCEPT · SPATIAL', accent: '#00E5FF', bg: '#0b1628', kind: 'grid' },
  { key: 'kinetic', label: 'KINETIC PROTOCOL', sub: 'CONCEPT · WEBGPU', accent: '#818CF8', bg: '#13102b', kind: 'wave' },
  { key: 'synapse', label: 'SYNAPSE LABS', sub: 'CONCEPT · AGENTS', accent: '#34D399', bg: '#0a1f1c', kind: 'nodes' },
  { key: 'vortex', label: 'VORTEX AUDIO', sub: 'CONCEPT · 3D DSP', accent: '#38BDF8', bg: '#0c1324', kind: 'rings' },
  { key: 'aether', label: 'PRITAMXDESIGN.IN', sub: 'FLAGSHIP PRACTICE', accent: '#E33276', bg: '#1f0d1a', kind: 'type' },
  { key: 'kinetic', label: 'XDS // CORE', sub: 'PARENT ENTITY', accent: '#00E5FF', bg: '#0a1420', kind: 'rings' },
  { key: 'synapse', label: 'SYNAPSE // OS', sub: 'CONCEPT · CANVAS', accent: '#A78BFA', bg: '#151026', kind: 'nodes' },
  { key: 'vortex', label: 'XDS // 2026', sub: 'NEW INTERNET', accent: '#38BDF8', bg: '#091822', kind: 'grid' },
];

const COLS = 6;
const ROWS = 4;
const TILE_W = 290;
const TILE_H = 210;
const GAP = 22;
const CELL_W = TILE_W + GAP;
const CELL_H = TILE_H + GAP;
const GRID_W = COLS * CELL_W;
const GRID_H = ROWS * CELL_H;

let offsetX = 0;
let offsetY = 0;
let velX = 0;
let velY = 0;
let isDragging = false;
let dragMoved = 0;
let lastPointerX = 0;
let lastPointerY = 0;
let viewW = 0;
let viewH = 0;

function resizeWall() {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  viewW = window.innerWidth;
  viewH = window.innerHeight;
  wall.width = viewW * dpr;
  wall.height = viewH * dpr;
  wctx.setTransform(dpr, 0, 0, dpr, 0, 0);
}

function drawRoundedRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, r);
}

function drawTileArtwork(ctx, x, y, tile) {
  // Card surface
  drawRoundedRect(ctx, x, y, TILE_W, TILE_H, 16);
  ctx.fillStyle = tile.bg;
  ctx.fill();
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.1)';
  ctx.lineWidth = 1;
  ctx.stroke();

  ctx.save();
  drawRoundedRect(ctx, x, y, TILE_W, TILE_H, 16);
  ctx.clip();

  // Procedural futuristic artwork per tile kind
  if (tile.kind === 'grid') {
    ctx.strokeStyle = `${tile.accent}33`;
    ctx.lineWidth = 1;
    for (let gx = x; gx < x + TILE_W; gx += 24) {
      ctx.beginPath();
      ctx.moveTo(gx, y);
      ctx.lineTo(gx, y + TILE_H);
      ctx.stroke();
    }
    for (let gy = y; gy < y + TILE_H; gy += 24) {
      ctx.beginPath();
      ctx.moveTo(x, gy);
      ctx.lineTo(x + TILE_W, gy);
      ctx.stroke();
    }
  } else if (tile.kind === 'wave') {
    ctx.strokeStyle = tile.accent;
    ctx.lineWidth = 2;
    ctx.beginPath();
    for (let px = 0; px <= TILE_W; px += 8) {
      const py = y + TILE_H * 0.52 + Math.sin(px * 0.045) * 26;
      if (px === 0) ctx.moveTo(x + px, py);
      else ctx.lineTo(x + px, py);
    }
    ctx.stroke();
  } else if (tile.kind === 'rings') {
    ctx.strokeStyle = `${tile.accent}66`;
    ctx.lineWidth = 1.2;
    [34, 58, 84].forEach((r) => {
      ctx.beginPath();
      ctx.arc(x + TILE_W * 0.65, y + TILE_H * 0.45, r, 0, Math.PI * 2);
      ctx.stroke();
    });
  } else if (tile.kind === 'nodes') {
    const pts = [
      [x + 65, y + 70],
      [x + 150, y + 115],
      [x + 225, y + 62],
    ];
    ctx.strokeStyle = `${tile.accent}55`;
    ctx.beginPath();
    ctx.moveTo(pts[0][0], pts[0][1]);
    ctx.lineTo(pts[1][0], pts[1][1]);
    ctx.lineTo(pts[2][0], pts[2][1]);
    ctx.stroke();
    pts.forEach(([px, py]) => {
      ctx.fillStyle = tile.accent;
      ctx.beginPath();
      ctx.arc(px, py, 5, 0, Math.PI * 2);
      ctx.fill();
    });
  } else {
    ctx.fillStyle = `${tile.accent}22`;
    ctx.font = '700 44px Antonio, sans-serif';
    ctx.fillText('XDS // 26', x + 22, y + 125);
  }

  // Top-left label badge
  ctx.fillStyle = 'rgba(4, 6, 12, 0.76)';
  drawRoundedRect(ctx, x + 16, y + 16, 150, 26, 999);
  ctx.fill();

  ctx.fillStyle = tile.accent;
  ctx.font = '500 10px "JetBrains Mono", monospace';
  ctx.fillText(tile.label, x + 26, y + 33);

  // Bottom-left subtitle
  ctx.fillStyle = 'rgba(255, 255, 255, 0.72)';
  ctx.font = '500 11px "JetBrains Mono", monospace';
  ctx.fillText(tile.sub, x + 18, y + TILE_H - 18);

  ctx.restore();
}

function renderWall() {
  wctx.clearRect(0, 0, viewW, viewH);

  if (!isDragging) {
    if (!prefersReducedMotion) {
      offsetX -= 0.42;
      offsetY -= 0.22;
    }
    offsetX += velX;
    offsetY += velY;
    velX *= 0.93;
    velY *= 0.93;
  }

  const wrapX = ((offsetX % GRID_W) + GRID_W) % GRID_W;
  const wrapY = ((offsetY % GRID_H) + GRID_H) % GRID_H;

  const startCol = Math.floor(-wrapX / CELL_W) - 1;
  const endCol = Math.ceil((viewW - wrapX) / CELL_W) + 1;
  const startRow = Math.floor(-wrapY / CELL_H) - 1;
  const endRow = Math.ceil((viewH - wrapY) / CELL_H) + 1;

  for (let r = startRow; r <= endRow; r += 1) {
    for (let c = startCol; c <= endCol; c += 1) {
      const colMod = ((c % COLS) + COLS) % COLS;
      const rowMod = ((r % ROWS) + ROWS) % ROWS;
      const idx = (rowMod * COLS + colMod) % TILE_CATALOG.length;
      const x = wrapX + c * CELL_W;
      const y = wrapY + r * CELL_H;
      drawTileArtwork(wctx, x, y, TILE_CATALOG[idx]);
    }
  }

  requestAnimationFrame(renderWall);
}

resizeWall();
window.addEventListener('resize', resizeWall);
renderWall();

/* Drag, Wheel & Click-to-Inspect on Tile Wall */
wall.addEventListener('pointerdown', (e) => {
  isDragging = true;
  dragMoved = 0;
  lastPointerX = e.clientX;
  lastPointerY = e.clientY;
  wall.classList.add('is-dragging');
  wall.setPointerCapture(e.pointerId);
});

wall.addEventListener('pointermove', (e) => {
  if (!isDragging) return;
  const dx = e.clientX - lastPointerX;
  const dy = e.clientY - lastPointerY;
  dragMoved += Math.hypot(dx, dy);
  offsetX += dx;
  offsetY += dy;
  velX = dx * 0.65;
  velY = dy * 0.65;
  lastPointerX = e.clientX;
  lastPointerY = e.clientY;
});

wall.addEventListener('pointerup', (e) => {
  isDragging = false;
  wall.classList.remove('is-dragging');
  if (dragMoved < 6) {
    // Hit-test clicked tile
    const wrapX = ((offsetX % GRID_W) + GRID_W) % GRID_W;
    const wrapY = ((offsetY % GRID_H) + GRID_H) % GRID_H;
    const col = Math.floor((e.clientX - wrapX) / CELL_W);
    const row = Math.floor((e.clientY - wrapY) / CELL_H);
    const colMod = ((col % COLS) + COLS) % COLS;
    const rowMod = ((row % ROWS) + ROWS) % ROWS;
    const idx = (rowMod * COLS + colMod) % TILE_CATALOG.length;
    openProjectModal(TILE_CATALOG[idx].key);
  }
});

wall.addEventListener(
  'wheel',
  (e) => {
    e.preventDefault();
    offsetX -= e.deltaX * 0.85;
    offsetY -= e.deltaY * 0.85;
  },
  { passive: false }
);

/* -----------------------------------------------------------
   4. Dialogs: Case Study Inspector, Inquiry & ⌘K Palette
   ----------------------------------------------------------- */
const projectDialog = document.getElementById('project-dialog');
const inquiryDialog = document.getElementById('inquiry-dialog');
const commandDialog = document.getElementById('command-dialog');
const inquiryForm = document.getElementById('inquiry-form');
const inquirySuccess = document.getElementById('inquiry-success');
const commandInput = document.getElementById('command-input');

function openProjectModal(projectKey) {
  const proj = PROJECTS[projectKey];
  if (!proj || !projectDialog) return;

  document.getElementById('dialog-code').textContent = proj.code;
  document.getElementById('dialog-title').textContent = proj.title;
  document.getElementById('dialog-summary').textContent = proj.summary;
  document.getElementById('dialog-metrics').innerHTML = proj.metrics
    .map(
      (m) => `
      <div>
        <span class="metric-value">${m.value}</span>
        <span class="metric-label">${m.label}</span>
      </div>`
    )
    .join('');
  document.getElementById('dialog-deliverables').innerHTML = proj.deliverables
    .map((d) => `<li>${d}</li>`)
    .join('');

  projectDialog.showModal();
}

document.getElementById('dialog-inquire-btn')?.addEventListener('click', () => {
  projectDialog.close();
  openInquiryModal();
});

function openInquiryModal() {
  if (!inquiryDialog) return;
  inquiryForm.hidden = false;
  inquiryForm.reset();
  inquirySuccess.hidden = true;
  inquiryDialog.showModal();
}

document.querySelectorAll('[data-open-inquiry]').forEach((btn) => {
  btn.addEventListener('click', openInquiryModal);
});

document.querySelectorAll('[data-close-dialog]').forEach((btn) => {
  btn.addEventListener('click', () => btn.closest('dialog')?.close());
});

[projectDialog, inquiryDialog, commandDialog].forEach((dialog) => {
  dialog?.addEventListener('click', (e) => {
    if (e.target === dialog) dialog.close();
  });
});

inquiryForm?.addEventListener('submit', (e) => {
  e.preventDefault();
  inquiryForm.hidden = true;
  inquirySuccess.hidden = false;
});

function openCommandPalette() {
  if (!commandDialog) return;
  commandInput.value = '';
  document.querySelectorAll('#command-list li').forEach((li) => {
    li.hidden = false;
  });
  commandDialog.showModal();
  commandInput.focus();
}

document.getElementById('cmd-palette-btn')?.addEventListener('click', openCommandPalette);
commandInput?.addEventListener('input', (e) => {
  const q = e.target.value.trim().toLowerCase();
  document.querySelectorAll('#command-list li').forEach((li) => {
    li.hidden = q ? !li.textContent.toLowerCase().includes(q) : false;
  });
});

window.addEventListener('keydown', (e) => {
  if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
    e.preventDefault();
    if (commandDialog?.open) commandDialog.close();
    else openCommandPalette();
  }
});

document.querySelectorAll('#command-list button').forEach((btn) => {
  btn.addEventListener('click', () => {
    const cmd = btn.dataset.cmd;
    commandDialog.close();
    if (cmd.startsWith('project:')) {
      openProjectModal(cmd.replace('project:', ''));
    } else if (cmd === 'inquiry') {
      openInquiryModal();
    } else if (cmd === 'external') {
      window.open('https://pritamxdesign.in', '_blank', 'noopener,noreferrer');
    }
  });
});
