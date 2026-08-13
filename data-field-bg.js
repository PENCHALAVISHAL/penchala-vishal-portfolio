/* ==========================================================================
   DATA FIELD — Living Analytical Background System
   Penchala Vishal — Data Analyst Portfolio
   
   A full-page layered visual field that behaves like a living data visualization.
   
   LAYERS (5 independent parallax depths):
   1. Grain          — subtle noise texture
   2. Grid/Coords    — faint graph axes, coordinate markings
   3. Data Field     — thousands of micro-glyphs, dots, short lines
   4. Signal Lines   — connection paths, traveling pulses, ripples, trails
   5. Floating Meta  — DOM-based interactive data chips
   
   INTERACTION:
   - Mouse: influence field, point reorganization, connection lines, ripples, trails
   - Scroll: section-based state evolution (HERO → WORK → METRICS → ...)
   - Hero hover: tech-specific field transformations
   
   PERFORMANCE:
   - requestAnimationFrame
   - IntersectionObserver for section detection
   - CSS transforms for DOM layer
   - Canvas 2D for visual layers
   - Reduced density on mobile
   - Pause when tab hidden
   - prefers-reduced-motion support
   ========================================================================== */

(function () {
  'use strict';

  // ──────────────────────────────────────────────────────────────────────
  // 0. ENVIRONMENT DETECTION & CONFIG
  // ──────────────────────────────────────────────────────────────────────
  const IS_MOBILE = window.innerWidth < 768;
  const IS_TOUCH = window.matchMedia('(hover: none)').matches;
  const PREFERS_REDUCED = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const COLORS = {
    bg: '#FAF9F5',
    bgSecondary: '#F5F2EB',
    ink: '18, 18, 18',
    accent: '200, 90, 50',
    muted: '140, 140, 140',
    cream: '250, 249, 245'
  };

  // Section states — each has a distinct visual character
  const SECTION_STATES = ['HERO', 'WORK', 'METRICS', 'SKILLS', 'EXPERIENCE', 'CREDENTIALS', 'LEADERSHIP', 'CONTACT'];
  const SECTION_IDS = ['top', 'projects', 'stats', 'skills', 'experience', 'certifications', 'leadership', 'contact'];

  // Floating metadata templates
  const FLOATING_LABELS = [
    { text: 'SIGNAL DETECTED', category: 'status', detail: 'Clustering algorithm flagged elevated attrition pressure at 2 organizations in Q3 2024 cohort.' },
    { text: 'ROW 00481', category: 'data', detail: 'Employee review log entry — JD-R framework score: 3.42 / 5.0 — tagged "high workload".' },
    { text: 'QUERY COMPLETE', category: 'status', detail: 'PostgreSQL aggregate returned in 47 ms. 9/9 IT companies mapped to valid burnout benchmarks.' },
    { text: '6,348 RECORDS', category: 'metric', detail: 'Synthesized employee review corpus anchored to verified company averages. 2019—2024 longitudinal window.' },
    { text: '9 COMPANIES', category: 'metric', detail: 'Top-tier Indian IT enterprises analyzed: TCS, Infosys, Wipro, Tech Mahindra, Mphasis, and 4 watchlist firms.' },
    { text: '2019—2024', category: 'date', detail: 'Longitudinal analysis period — 6 fiscal years of burnout signals cross-referenced with market returns.' },
    { text: 'SQL', category: 'skill', detail: 'PostgreSQL, CTEs, window functions, aggregations, joins — used for burnout dataset reconstruction.' },
    { text: 'PYTHON', category: 'skill', detail: 'Pandas, scikit-learn, FAISS, NumPy — used for modeling, clustering, and vector retrieval pipelines.' },
    { text: 'POWER BI', category: 'skill', detail: 'DAX measures, drill-throughs, scatter + line combo visuals, parameter-driven what-if analysis.' },
    { text: 'EXCEL', category: 'skill', detail: 'Pivot tables, Power Query cleaning, XLOOKUP chains, VBA automation for data reconciliation.' },
    { text: 'Δ +60%', category: 'metric', detail: 'FIFA finals vs group stage goal rate uplift — observed across 4 tournament iterations in Power BI analysis.' },
    { text: 'JD-R INDEX', category: 'method', detail: 'Job Demands-Resources theoretical framework applied to employee burnout scoring.' },
    { text: 'R² = 0.88', category: 'stat', detail: 'Goodness-of-fit on SecureInsight retrieval benchmark. Hybrid FAISS + BM25 pipeline on evaluation corpus.' },
    { text: 'TABLEAU', category: 'skill', detail: 'Interactive dashboards, calculated fields, LOD expressions for exploratory analysis.' },
    { text: 'CLUSTER 03', category: 'data', detail: 'K-means clustering identified 3 distinct burnout risk profiles across the 9-company cohort.' },
    { text: 'NODE 127', category: 'data', detail: 'Graph database node — represents a skill-to-project relationship in the knowledge network.' }
  ];

  // ──────────────────────────────────────────────────────────────────────
  // 1. CANVAS SETUP
  // ──────────────────────────────────────────────────────────────────────
  const canvas = document.getElementById('bg-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d', { alpha: true });

  let W = 0, H = 0, DPR = Math.min(window.devicePixelRatio || 1, 2);

  function resize() {
    W = window.innerWidth;
    H = document.documentElement.scrollHeight;
    canvas.width = W * DPR;
    canvas.height = H * DPR;
    canvas.style.width = W + 'px';
    canvas.style.height = H + 'px';
    ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
    initField();
  }

  // ──────────────────────────────────────────────────────────────────────
  // 2. STATE
  // ──────────────────────────────────────────────────────────────────────
  const mouse = {
    x: W / 2,
    y: H / 2,
    vx: 0, vy: 0,
    px: W / 2, py: H / 2,
    speed: 0,
    active: false,
    influenceRadius: IS_MOBILE ? 110 : 190,
    trail: [] // recent positions for directional distortion
  };

  const scroll = { y: 0, py: 0, vy: 0, velocity: 0 };
  const section = {
    current: 'HERO',
    index: 0,
    blend: 0,
    target: null,
    currentMix: null
  };

  const heroHover = { active: false, tech: null, intensity: 0 };
  const raf = { id: null, lastTime: 0, paused: false };
  const contentRects = [];

  // Data structures
  let points = [];       // micro-glyphs / dots / short lines
  let signals = [];      // traveling pulses
  let ripples = [];      // mouse ripples
  let trails = [];       // fast-move directional trails
  let floaters = [];     // canvas floaters (fallback)
  let coordMarks = [];   // coordinate axis markings
  let domChips = [];     // DOM-based interactive chips

  // ──────────────────────────────────────────────────────────────────────
  // 3. SECTION MIX PRESETS — each section has a distinct visual character
  // ──────────────────────────────────────────────────────────────────────
  function sectionMix(name) {
    switch (name) {
      case 'HERO':
        return {
          pointDensity: 1.0, glyphBias: 0.55, streamSpeed: 0.25,
          connectionChance: 0.015, clusterStrength: 0,
          lineBias: 0.25, numericBias: 0.3,
          networkPull: 0, timelinePull: 0,
          matrixPull: 0, convergePull: 0,
          gridAlpha: 0.55, coordAlpha: 0.4, grainAlpha: 0.5,
          signalRate: 0.002, floaterCount: 5,
          glyphSize: 1.0, dotSize: 1.0,
          connectionDist: 100, connectionAlpha: 0.05
        };
      case 'WORK':
        return {
          pointDensity: 1.1, glyphBias: 0.4, streamSpeed: 0.35,
          connectionChance: 0.07, clusterStrength: 0.3,
          lineBias: 0.5, numericBias: 0.3,
          networkPull: 0.2, timelinePull: 0,
          matrixPull: 0, convergePull: 0,
          gridAlpha: 0.75, coordAlpha: 0.6, grainAlpha: 0.4,
          signalRate: 0.008, floaterCount: 7,
          glyphSize: 1.1, dotSize: 1.0,
          connectionDist: 130, connectionAlpha: 0.08
        };
      case 'METRICS':
        return {
          pointDensity: 0.9, glyphBias: 0.3, streamSpeed: 1.2,
          connectionChance: 0.01, clusterStrength: 0,
          lineBias: 0.1, numericBias: 0.8,
          networkPull: 0, timelinePull: 0,
          matrixPull: 0, convergePull: 0,
          gridAlpha: 0.5, coordAlpha: 0.7, grainAlpha: 0.3,
          signalRate: 0.003, floaterCount: 8,
          glyphSize: 0.9, dotSize: 0.9,
          connectionDist: 80, connectionAlpha: 0.03
        };
      case 'SKILLS':
        return {
          pointDensity: 1.2, glyphBias: 0.4, streamSpeed: 0.3,
          connectionChance: 0.14, clusterStrength: 0.8,
          lineBias: 0.3, numericBias: 0.3,
          networkPull: 1, timelinePull: 0,
          matrixPull: 0, convergePull: 0,
          gridAlpha: 0.4, coordAlpha: 0.3, grainAlpha: 0.35,
          signalRate: 0.018, floaterCount: 9,
          glyphSize: 1.0, dotSize: 1.1,
          connectionDist: 150, connectionAlpha: 0.1
        };
      case 'EXPERIENCE':
        return {
          pointDensity: 0.95, glyphBias: 0.5, streamSpeed: 0.2,
          connectionChance: 0.04, clusterStrength: 0.1,
          lineBias: 0.7, numericBias: 0.2,
          networkPull: 0, timelinePull: 1,
          matrixPull: 0, convergePull: 0,
          gridAlpha: 0.5, coordAlpha: 0.8, grainAlpha: 0.4,
          signalRate: 0.004, floaterCount: 6,
          glyphSize: 1.0, dotSize: 0.9,
          connectionDist: 110, connectionAlpha: 0.06
        };
      case 'CREDENTIALS':
        return {
          pointDensity: 1.0, glyphBias: 0.4, streamSpeed: 0.25,
          connectionChance: 0.03, clusterStrength: 0,
          lineBias: 0.4, numericBias: 0.5,
          networkPull: 0, timelinePull: 0,
          matrixPull: 1, convergePull: 0,
          gridAlpha: 1, coordAlpha: 1, grainAlpha: 0.45,
          signalRate: 0.002, floaterCount: 5,
          glyphSize: 0.9, dotSize: 0.9,
          connectionDist: 90, connectionAlpha: 0.04
        };
      case 'LEADERSHIP':
        return {
          pointDensity: 0.85, glyphBias: 0.6, streamSpeed: 0.15,
          connectionChance: 0.02, clusterStrength: 0.2,
          lineBias: 0.8, numericBias: 0.2,
          networkPull: 0, timelinePull: 0.3,
          matrixPull: 0.5, convergePull: 0,
          gridAlpha: 0.7, coordAlpha: 0.6, grainAlpha: 0.4,
          signalRate: 0.003, floaterCount: 4,
          glyphSize: 1.1, dotSize: 1.0,
          connectionDist: 100, connectionAlpha: 0.05
        };
      case 'CONTACT':
        return {
          pointDensity: 1.05, glyphBias: 0.4, streamSpeed: 0.4,
          connectionChance: 0.09, clusterStrength: 0.5,
          lineBias: 0.3, numericBias: 0.3,
          networkPull: 0.3, timelinePull: 0,
          matrixPull: 0, convergePull: 1,
          gridAlpha: 0.6, coordAlpha: 0.5, grainAlpha: 0.35,
          signalRate: 0.012, floaterCount: 6,
          glyphSize: 1.0, dotSize: 1.0,
          connectionDist: 120, connectionAlpha: 0.07
        };
      default:
        return sectionMix('HERO');
    }
  }

  // Initialize current mix
  section.target = sectionMix('HERO');
  section.currentMix = { ...section.target };

  // ──────────────────────────────────────────────────────────────────────
  // 4. GLYPH DEFINITIONS — rich micro-glyph vocabulary
  // ──────────────────────────────────────────────────────────────────────
  const GLYPH_CHARS = [
    '·', '°', '+', '−', '×', '÷', '≈', '∑', '∆', '∇',
    '0', '1', '01', '10', '11', '■', '□', '│', '─', '┼',
    '∅', '∈', '∝', '√', 'π', 'λ', 'μ', 'σ', 'τ', 'φ',
    '◌', '◍', '◎', '◉', '○', '●', '◐', '◑', '◒', '◓',
    '⌀', '⌁', '⌂', '⌘', '⌥', '⌫', '⌬', '⌭', '⌮', '⌯'
  ];

  const NUMERIC_FRAGS = [
    '0.', '1.', '0.', '8', '3', '47', '2', '9.1', '6', '5.',
    '0.42', '1.7', '3.8', '0.9', '2.4', '7.2', '0.03', '1.2',
    'Δ', 'Σ', 'μ', 'σ', 'R²', 'p<0.05', 'n=348', 'CI 95%'
  ];

  const LINE_GLYPHS = ['│', '─', '┼', '╱', '╲', '╳', '║', '═', '╪', '╫'];

  // ──────────────────────────────────────────────────────────────────────
  // 5. FIELD INITIALIZATION
  // ──────────────────────────────────────────────────────────────────────
  function initField() {
    const baseCount = IS_MOBILE ? 320 : 900;

    // ---- Micro-glyph data points ----
    const pCount = Math.floor(baseCount * 1);
    points = new Array(pCount);
    for (let i = 0; i < pCount; i++) {
      const depth = Math.random();
      // 5 depth layers: 0-0.2 (far), 0.2-0.4, 0.4-0.6, 0.6-0.8, 0.8-1.0 (near)
      const depthLayer = Math.floor(depth * 5);
      const kindRoll = Math.random();
      let kind = 'dot';
      if (kindRoll < 0.35) kind = 'glyph';
      else if (kindRoll < 0.55) kind = 'tick';
      else if (kindRoll < 0.65) kind = 'numeric';
      else if (kindRoll < 0.75) kind = 'cross';
      else kind = 'dot';

      points[i] = {
        x: Math.random() * W,
        y: Math.random() * H,
        ox: 0, oy: 0,
        nx: Math.random() * 1000,
        ny: Math.random() * 1000,
        vx: (Math.random() - 0.5) * 0.25,
        vy: (Math.random() - 0.5) * 0.25,
        base: Math.random() * Math.PI * 2,
        size: (Math.random() * 1.1 + 0.5) * (0.7 + depthLayer * 0.15),
        alpha: (Math.random() * 0.12 + 0.05) * (0.6 + depthLayer * 0.2),
        depth: depth,
        depthLayer: depthLayer,
        kind: kind,
        glyph: GLYPH_CHARS[(Math.random() * GLYPH_CHARS.length) | 0],
        lineGlyph: LINE_GLYPHS[(Math.random() * LINE_GLYPHS.length) | 0],
        numeric: NUMERIC_FRAGS[(Math.random() * NUMERIC_FRAGS.length) | 0],
        isNumeric: kind === 'numeric',
        coordAnchor: i % 41 === 0,
        rotation: Math.random() * Math.PI * 2,
        rotSpeed: (Math.random() - 0.5) * 0.002,
        phase: Math.random() * Math.PI * 2,
        _glow: 0,
        _distort: 0
      };
      points[i].ox = points[i].x;
      points[i].oy = points[i].y;
    }

    // ---- Coordinate marks ----
    coordMarks = [];
    const cSpacingX = 220, cSpacingY = 220;
    for (let x = cSpacingX; x < W; x += cSpacingX) {
      for (let y = cSpacingY; y < H; y += cSpacingY) {
        if (Math.random() < 0.3) {
          coordMarks.push({
            x, y,
            label: `${(x / 10).toFixed(0)},${(y / 10).toFixed(0)}`,
            showAxis: Math.random() < 0.18,
            axisDir: Math.random() < 0.5 ? 'x' : 'y',
            depth: 0.3 + Math.random() * 0.4
          });
        }
      }
    }

    // ---- DOM chips ----
    initDomChips();
  }

  // ──────────────────────────────────────────────────────────────────────
  // 6. DOM CHIPS LAYER — interactive floating data objects
  // ──────────────────────────────────────────────────────────────────────
  const chipLayer = document.getElementById('data-chips-layer');

  function initDomChips() {
    if (!chipLayer) return;
    if (PREFERS_REDUCED) return;
    chipLayer.innerHTML = '';
    domChips = [];

    const count = IS_MOBILE ? 4 : 8;
    const templates = [...FLOATING_LABELS].sort(() => Math.random() - 0.5).slice(0, count);

    templates.forEach((t, i) => {
      const el = document.createElement('div');
      el.className = 'data-chip' + (t.category === 'metric' || t.category === 'stat' || t.category === 'skill' ? ' accent' : '');
      el.innerHTML = `<span class="chip-label">${t.text}</span><span class="chip-detail">${t.detail}</span>`;
      el.dataset.category = t.category;
      chipLayer.appendChild(el);

      // Position in viewport-relative space (fixed layer)
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const x = 40 + Math.random() * (vw - 280);
      const y = 100 + Math.random() * (vh - 200);

      domChips.push({
        el,
        ox: x,
        oy: y,
        x, y,
        phase: Math.random() * Math.PI * 2,
        speed: 0.0004 + Math.random() * 0.0006,
        drift: (Math.random() - 0.5) * 0.1,
        depth: 0.3 + Math.random() * 0.7,
        hovered: false
      });
    });
  }

  function updateDomChips() {
    if (!chipLayer || raf.paused) return;
    const time = performance.now() * 0.001;
    const vpH = window.innerHeight;

    for (let i = 0; i < domChips.length; i++) {
      const c = domChips[i];
      if (!c.el) continue;

      // Bobbing drift
      const bobX = Math.sin(time * c.speed * 1000 + c.phase) * 12;
      const bobY = Math.cos(time * c.speed * 1000 * 0.7 + c.phase * 1.3) * 8;

      // Mouse influence — push chip away softly
      const mx = mouse.x;
      const my = mouse.y;
      const dx = (c.ox + bobX) - mx;
      const dy = (c.oy + bobY) - my;
      const d = Math.hypot(dx, dy);
      let pushX = 0, pushY = 0;
      if (d < 90 && mouse.active) {
        const f = (1 - d / 90) * 14;
        pushX = (dx / (d + 0.1)) * f;
        pushY = (dy / (d + 0.1)) * f * 0.5;
      }

      c.x = c.ox + bobX + pushX;
      c.y = c.oy + bobY + pushY;

      // Apply transform
      c.el.style.transform = `translate3d(${c.x}px, ${c.y}px, 0)`;

      // Opacity: fade if outside viewport
      const inViewport = c.y > -120 && c.y < vpH + 120;
      let op = inViewport ? 0.85 : 0;

      // Fade when near content
      const worldX = c.x;
      const worldY = c.y + scroll.y;
      op *= contentAttenuation(worldX, worldY);

      // Fade in recruiter mode
      if (raf.paused) op = 0;

      c.el.style.opacity = op;
      c.el.style.pointerEvents = op > 0.3 ? 'auto' : 'none';
    }
  }

  // ──────────────────────────────────────────────────────────────────────
  // 7. INPUT LISTENERS
  // ──────────────────────────────────────────────────────────────────────
  window.addEventListener('pointermove', (e) => {
    mouse.px = mouse.x;
    mouse.py = mouse.y;
    mouse.x = e.clientX;
    mouse.y = e.clientY + scroll.y;
    mouse.vx = mouse.x - mouse.px;
    mouse.vy = mouse.y - mouse.py;
    mouse.speed = Math.min(1, Math.hypot(mouse.vx, mouse.vy) / 35);
    mouse.active = true;

    // Store recent positions for directional distortion
    mouse.trail.push({ x: mouse.x, y: mouse.y, t: performance.now() });
    if (mouse.trail.length > 12) mouse.trail.shift();

    // Spawn directional trails on fast movement
    if (mouse.speed > 0.45 && Math.random() < 0.35) {
      trails.push({
        x: mouse.x, y: mouse.y,
        dx: mouse.vx, dy: mouse.vy,
        life: 1, maxLife: 20 + Math.random() * 10
      });
    }
  }, { passive: true });

  window.addEventListener('pointerdown', () => {
    ripples.push({ x: mouse.x, y: mouse.y, r: 4, life: 1, maxLife: 48 });
  });

  // Scroll handling with velocity tracking
  let lastScrollTime = performance.now();
  window.addEventListener('scroll', () => {
    const now = performance.now();
    const dt = Math.max(1, now - lastScrollTime);
    lastScrollTime = now;
    scroll.py = scroll.y;
    scroll.y = window.scrollY;
    scroll.vy = (scroll.y - scroll.py) / dt * 16.67;
    scroll.velocity = scroll.vy;
  }, { passive: true });

  // ──────────────────────────────────────────────────────────────────────
  // 8. SECTION DETECTION — IntersectionObserver
  // ──────────────────────────────────────────────────────────────────────
  const sectionEls = [];
  SECTION_IDS.forEach(id => {
    const el = document.getElementById(id);
    if (el) sectionEls.push(el);
  });

  // Use IntersectionObserver for efficient section detection
  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const idx = sectionEls.indexOf(entry.target);
        if (idx >= 0 && SECTION_STATES[idx] !== section.current) {
          section.current = SECTION_STATES[idx];
          section.index = idx;
          section.target = { ...sectionMix(section.current) };
        }
      }
    });
  }, { rootMargin: '-30% 0px -50% 0px', threshold: 0 });

  sectionEls.forEach(el => sectionObserver.observe(el));

  // Fallback scroll-based detection for browsers without IO
  function updateSectionFromScroll() {
    const vpCenter = scroll.y + window.innerHeight * 0.4;
    let best = 0, bestDist = Infinity;
    sectionEls.forEach((el, i) => {
      const rect = el.getBoundingClientRect();
      const elCenter = rect.top + rect.height / 2 + scroll.y;
      const d = Math.abs(elCenter - vpCenter);
      if (d < bestDist) { bestDist = d; best = i; }
    });
    if (SECTION_STATES[best] !== section.current) {
      section.current = SECTION_STATES[best];
      section.index = best;
      section.target = { ...sectionMix(section.current) };
    }
  }

  if (!('IntersectionObserver' in window)) {
    window.addEventListener('scroll', updateSectionFromScroll, { passive: true });
  }

  // Tab visibility
  document.addEventListener('visibilitychange', () => {
    raf.paused = document.hidden || document.body.classList.contains('recruiter-mode-active');
    if (!raf.paused && raf.id === null) loop();
  });

  // Hero tech hover hooks
  document.querySelectorAll('.tech-hover').forEach(el => {
    el.addEventListener('mouseenter', () => {
      heroHover.active = true;
      heroHover.tech = el.dataset.tech;
    });
    el.addEventListener('mouseleave', () => {
      heroHover.active = false;
      heroHover.tech = null;
    });
  });

  // DATA ANALYST hero title
  const morph = document.getElementById('morphing-text');
  if (morph) {
    morph.addEventListener('mouseenter', () => { heroHover.active = true; heroHover.tech = 'data-analyst'; });
    morph.addEventListener('mouseleave', () => { heroHover.active = false; heroHover.tech = null; });
  }

  // ──────────────────────────────────────────────────────────────────────
  // 9. CONTENT READABILITY — collect text/card rects
  // ──────────────────────────────────────────────────────────────────────
  function collectContentRects() {
    contentRects.length = 0;
    const selectors = [
      'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'p',
      '.project-card-robust', '.metric-card-enhanced',
      '.timeline-item-enhanced', '.badge-live',
      '.marquee-container', '.btn-primary', '.btn-quiet',
      '.work-horizontal-viewport', '#oversized-burnout-viewport',
      '#skill-constellation-wrapper', '.nav-pill-link',
      '.navbar-pill', '.time-display-bar', 'section > div',
      'article', '.data-chip'
    ];
    selectors.forEach(sel => {
      document.querySelectorAll(sel).forEach(el => {
        const r = el.getBoundingClientRect();
        if (r.width < 30 || r.height < 20) return;
        contentRects.push({
          x: r.left, y: r.top + scroll.y,
          w: r.width, h: r.height,
          pad: 24
        });
      });
    });
  }

  // ──────────────────────────────────────────────────────────────────────
  // 10. UTILITIES
  // ──────────────────────────────────────────────────────────────────────
  function mix(a, b, t) { return a + (b - a) * t; }
  function clamp(v, a, b) { return v < a ? a : v > b ? b : v; }
  function smoothstep(e0, e1, x) { const t = clamp((x - e0) / (e1 - e0), 0, 1); return t * t * (3 - 2 * t); }
  function lerpAngle(a, b, t) {
    let d = b - a;
    while (d > Math.PI) d -= Math.PI * 2;
    while (d < -Math.PI) d += Math.PI * 2;
    return a + d * t;
  }

  function noise2(x, y) {
    return (Math.sin(x * 0.012 + y * 0.018) * 0.5 +
            Math.sin(x * 0.031 - y * 0.027) * 0.35 +
            Math.sin(x * 0.007 + y * 0.009) * 0.25) * 0.5 + 0.5;
  }

  // Check if point is behind text/card → return opacity attenuation factor
  function contentAttenuation(px, py) {
    for (let i = 0; i < contentRects.length; i++) {
      const r = contentRects[i];
      if (px > r.x - r.pad && px < r.x + r.w + r.pad &&
          py > r.y - r.pad && py < r.y + r.h + r.pad) {
        const dx = Math.min(Math.abs(px - r.x), Math.abs(px - (r.x + r.w)));
        const dy = Math.min(Math.abs(py - r.y), Math.abs(py - (r.y + r.h)));
        const inside = px > r.x && px < r.x + r.w && py > r.y && py < r.y + r.h;
        if (inside) return 0.06;
        const d = Math.min(dx, dy);
        return 0.06 + (1 - 0.06) * smoothstep(0, r.pad, d);
      }
    }
    return 1;
  }

  // ──────────────────────────────────────────────────────────────────────
  // 11. FRAME LOOP — UPDATE
  // ──────────────────────────────────────────────────────────────────────
  function tick(dt) {
    if (PREFERS_REDUCED) dt = Math.min(dt, 4);

    // Ease section mix toward target
    const keys = ['pointDensity', 'glyphBias', 'streamSpeed', 'connectionChance', 'clusterStrength',
      'lineBias', 'numericBias', 'networkPull', 'timelinePull', 'matrixPull', 'convergePull',
      'gridAlpha', 'coordAlpha', 'grainAlpha', 'signalRate', 'floaterCount',
      'glyphSize', 'dotSize', 'connectionDist', 'connectionAlpha'];
    keys.forEach(k => {
      section.currentMix[k] = mix(section.currentMix[k], section.target[k], 0.012);
    });

    // Hero hover intensity
    const targetHeroInt = heroHover.active ? 1 : 0;
    heroHover.intensity = mix(heroHover.intensity, targetHeroInt, targetHeroInt ? 0.08 : 0.025);

    // Spawn signals
    if (Math.random() < section.currentMix.signalRate * (dt / 16.67)) spawnSignal();

    // Decay mouse velocity
    mouse.vx *= 0.88; mouse.vy *= 0.88; mouse.speed *= 0.88;
    scroll.velocity *= 0.95;

    updatePoints(dt);
    updateSignals(dt);
    updateRipples(dt);
    updateTrails(dt);
  }

  // ──────────────────────────────────────────────────────────────────────
  // 12. UPDATE: POINTS — the core data field
  // ──────────────────────────────────────────────────────────────────────
  function updatePoints(dt) {
    const m = section.currentMix;
    const time = performance.now() * 0.001;
    const heroSection = section.current === 'HERO';
    const viewportTop = scroll.y - 100;
    const viewportBot = scroll.y + window.innerHeight + 100;

    // Pre-compute section anchors for pulls
    let skillsAnchor = null, contactAnchor = null;
    if (m.networkPull > 0.02) {
      const skillsEl = document.getElementById('skills');
      if (skillsEl) {
        const r = skillsEl.getBoundingClientRect();
        skillsAnchor = { x: W / 2, y: r.top + r.height / 2 + scroll.y };
      }
    }
    if (m.convergePull > 0.02) {
      const contactEl = document.getElementById('contact');
      if (contactEl) {
        const r = contactEl.getBoundingClientRect();
        contactAnchor = { x: W * 0.5, y: r.top + 160 + scroll.y };
      }
    }

    // Mouse influence field — precompute for performance
    const mInfluence = mouse.influenceRadius;
    const mActive = mouse.active;

    for (let i = 0; i < points.length; i++) {
      const p = points[i];

      // Early cull for offscreen-very-far
      if (p.y < viewportTop - 500 || p.y > viewportBot + 500) {
        p.x += p.vx * m.streamSpeed;
        continue;
      }

      // 1. Base drift + flow field noise
      const flowAngle = (noise2(p.nx + time * 10, p.ny + time * 7) - 0.5) * Math.PI * 2;
      const flowMag = 0.2 * m.streamSpeed * (0.5 + p.depth * 0.5);
      let tx = Math.cos(flowAngle) * flowMag + p.vx * 0.3;
      let ty = Math.sin(flowAngle) * flowMag + p.vy * 0.3;

      // 2. Section-specific pulls
      if (m.networkPull > 0.02 && skillsAnchor) {
        const dx = skillsAnchor.x - p.x, dy = skillsAnchor.y - p.y;
        const d = Math.hypot(dx, dy);
        const pull = Math.min(1, 500 / Math.max(1, d)) * m.networkPull * 0.5;
        tx += dx / d * pull;
        ty += dy / d * pull * 0.8;
      }
      if (m.timelinePull > 0.02) {
        tx += 0.3 * m.timelinePull;
        ty += Math.sin(p.ox * 0.006 + time * 0.5) * 0.06 * m.timelinePull;
      }
      if (m.matrixPull > 0.02) {
        const gridStep = 56;
        const gx = Math.round(p.ox / gridStep) * gridStep;
        const gy = Math.round(p.oy / gridStep) * gridStep;
        tx += (gx - p.x) * 0.006 * m.matrixPull;
        ty += (gy - p.y) * 0.006 * m.matrixPull;
      }
      if (m.convergePull > 0.02 && contactAnchor) {
        const dx = contactAnchor.x - p.x, dy = contactAnchor.y - p.y;
        const d = Math.hypot(dx, dy) + 1;
        const f = Math.min(1, 1000 / d) * m.convergePull * 0.3;
        tx += (dx / d) * f;
        ty += (dy / d) * f;
      }

      // 3. Hero hover transforms
      if (heroHover.intensity > 0.02 && heroSection) {
        const rect = document.getElementById('top')?.getBoundingClientRect();
        const inHero = p.y > scroll.y - 200 && p.y < scroll.y + (rect?.height || 700) + 200;
        if (inHero) {
          const app = applyHeroTransform(p, tx, ty, heroHover.tech, heroHover.intensity, time);
          tx = app.tx; ty = app.ty;
        }
      }

      // 4. Mouse influence — reorganize, brighten, distort
      const mdx = mouse.x - p.x;
      const mdy = mouse.y - p.y;
      const mdist = Math.hypot(mdx, mdy);
      if (mdist < mInfluence && mActive) {
        const f = 1 - mdist / mInfluence;
        const f2 = f * f;

        // Gentle "parting" — points move away from cursor
        const push = f2 * 1.4 * (0.5 + p.depth * 0.5);
        tx -= (mdx / (mdist + 0.1)) * push;
        ty -= (mdy / (mdist + 0.1)) * push;

        // Directional distortion — points behind cursor trail slightly
        if (mouse.speed > 0.15) {
          const trailFactor = f2 * mouse.speed * 0.8;
          tx += mouse.vx * trailFactor * 0.02;
          ty += mouse.vy * trailFactor * 0.02;
        }

        // Brightness
        p._glow = f;
        p._distort = f2;
      } else {
        p._glow = (p._glow || 0) * 0.88;
        p._distort = (p._distort || 0) * 0.9;
      }

      // 5. Parallax — depth-based scroll offset
      const parallaxOffset = scroll.y * (1 - p.depth) * -0.04;

      // 6. Apply
      p.x += tx;
      p.y += ty + parallaxOffset;

      // 7. Rotation for glyphs
      p.rotation += p.rotSpeed * (1 + p._glow * 2);

      // 8. Wrap/return
      if (p.x < -40) { p.x = W + 30; p.ox = p.x; }
      if (p.x > W + 40) { p.x = -30; p.ox = p.x; }
      if (p.y < -40) { p.y = H + 30; p.oy = p.y; }
      if (p.y > H + 40) { p.y = -30; p.oy = p.y; }

      // Occasionally re-anchor for stability
      if (Math.random() < 0.0006) {
        p.ox = p.x; p.oy = p.y;
      }
    }
  }

  // ──────────────────────────────────────────────────────────────────────
  // 13. HERO TRANSFORMATIONS — tech-specific field reorganizations
  // ──────────────────────────────────────────────────────────────────────
  function applyHeroTransform(p, tx, ty, tech, intensity, time) {
    const heroTop = scroll.y;
    const heroHeight = 700;

    if (tech === 'python') {
      // Curve — points form a smooth sine curve
      const band = (p.oy % 300) / 300;
      const curveY = 350 + heroTop + Math.sin((p.x / W) * Math.PI * 2 + time * 0.6) * 70;
      const curveTargetY = curveY + band * 16 - 8;
      const k = intensity * 0.04;
      tx += ((p.ox + Math.sin((p.oy * 0.01) + time) * 30) - p.x) * k;
      ty += (curveTargetY - p.y) * k;
    } else if (tech === 'sql') {
      // Relational / network — points form 4 interconnected clusters
      const clusterIdx = Math.floor((p.ox + p.oy) % 4);
      const clusterCx = [W * 0.25, W * 0.75, W * 0.35, W * 0.65][clusterIdx];
      const clusterCy = [heroTop + 280, heroTop + 280, heroTop + 420, heroTop + 420][clusterIdx];
      const k = intensity * 0.05;
      tx += (clusterCx - p.x) * k;
      ty += (clusterCy - p.y) * k;
      // Subtle orbit
      tx += Math.cos(time * 1.5 + p.base) * 0.4 * intensity;
      ty += Math.sin(time * 1.5 + p.base) * 0.4 * intensity;
    } else if (tech === 'power-bi') {
      // Mini dashboard geometry — 3 bars + line
      const mod = (p.ox + p.oy * 1.3) % 4;
      let tgx = p.ox, tgy = p.oy;
      if (mod < 1) { tgx = W * 0.28; tgy = heroTop + 420; }
      else if (mod < 2) { tgx = W * 0.44; tgy = heroTop + 380; }
      else if (mod < 3) { tgx = W * 0.6; tgy = heroTop + 340; }
      else { tgx = W * 0.75; tgy = heroTop + 370; }
      const jitter = Math.sin(p.base + time * 2.5) * 10;
      const k = intensity * 0.06;
      tx += (tgx + jitter - p.x) * k;
      ty += (tgy + jitter * 0.3 - p.y) * k;
    } else if (tech === 'excel') {
      // Grid / table geometry
      const step = 44;
      const tgx = Math.round((W * 0.25 + (p.ox % (W * 0.5))) / step) * step;
      const tgy = Math.round((heroTop + 300 + (p.oy % 220)) / step) * step;
      const k = intensity * 0.08;
      tx += (tgx - p.x) * k;
      ty += (tgy - p.y) * k;
    } else if (tech === 'data-analyst') {
      // Entire field reorganizes into analytical viz — left bars, right scatter arc
      const side = p.ox < W / 2 ? 'bar' : 'scatter';
      if (side === 'bar') {
        const bucket = Math.floor(p.ox / (W * 0.08)) % 5;
        const heights = [0.5, 0.8, 0.6, 0.9, 0.7];
        const topY = heroTop + 470 - heights[bucket] * 160;
        const targetX = W * 0.08 + bucket * (W * 0.07);
        const k = intensity * 0.04;
        tx += (targetX + (p.ox % 36) - p.x) * k;
        ty += (topY + (p.oy % 26) - p.y) * k;
      } else {
        const tNorm = (p.ox - W / 2) / (W / 2);
        const arc = Math.cos(tNorm * Math.PI / 2) * 120;
        const tgx = W / 2 + tNorm * W * 0.38;
        const tgy = heroTop + 400 - arc + (p.oy % 40);
        const k = intensity * 0.04;
        tx += (tgx - p.x) * k;
        ty += (tgy - p.y) * k;
      }
    }
    return { tx, ty };
  }

  // ──────────────────────────────────────────────────────────────────────
  // 14. SIGNALS — traveling pulses between nearby points
  // ──────────────────────────────────────────────────────────────────────
  function spawnSignal() {
    if (points.length < 2) return;
    const a = points[(Math.random() * points.length) | 0];
    let b = points[0], bestD = Infinity;
    for (let tries = 0; tries < 10; tries++) {
      const q = points[(Math.random() * points.length) | 0];
      const d = Math.hypot(a.x - q.x, a.y - q.y);
      if (d > 40 && d < 240 && d < bestD) { bestD = d; b = q; }
    }
    if (bestD === Infinity) return;
    signals.push({
      ax: a.x, ay: a.y, bx: b.x, by: b.y,
      t: 0, speed: 0.006 + Math.random() * 0.008,
      alpha: 0.5 + Math.random() * 0.3
    });
  }

  function updateSignals(dt) {
    for (let i = signals.length - 1; i >= 0; i--) {
      const s = signals[i];
      s.t += s.speed * (dt / 16.67);
      s.alpha *= 0.996;
      if (s.t >= 1 || s.alpha < 0.03) signals.splice(i, 1);
    }
  }

  // ──────────────────────────────────────────────────────────────────────
  // 15. RIPPLES & TRAILS
  // ──────────────────────────────────────────────────────────────────────
  function updateRipples(dt) {
    for (let i = ripples.length - 1; i >= 0; i--) {
      const r = ripples[i];
      r.r += 1.6;
      r.life -= 1 / r.maxLife;
      if (r.life <= 0 || r.r > 160) ripples.splice(i, 1);
    }
  }

  function updateTrails(dt) {
    for (let i = trails.length - 1; i >= 0; i--) {
      const t = trails[i];
      t.life -= 1 / t.maxLife;
      if (t.life <= 0) trails.splice(i, 1);
    }
    if (trails.length > 30) trails.splice(0, trails.length - 30);
  }

  // ──────────────────────────────────────────────────────────────────────
  // 16. RENDER — 5 visual layers
  // ──────────────────────────────────────────────────────────────────────
  function render() {
    ctx.clearRect(0, 0, W, H);

    const viewportTop = scroll.y - 60;
    const viewportBot = scroll.y + window.innerHeight + 60;

    // LAYER 1: Grain
    drawGrain();

    // LAYER 2: Grid & coordinates
    drawGridAndCoords();

    // LAYER 3: Data field (micro-glyphs)
    drawPoints(viewportTop, viewportBot);

    // LAYER 4: Signal lines, connections, ripples, trails
    drawConnectionsAndSignals(viewportTop, viewportBot);
    drawRipples();
    drawTrails();

    // Mouse influence aura
    if (mouse.active) drawMouseAura();
  }

  // ---- Layer 1: Grain ----
  function drawGrain() {
    const alpha = 0.02 * section.currentMix.grainAlpha;
    ctx.save();
    ctx.fillStyle = `rgba(${COLORS.ink}, ${alpha})`;
    const step = IS_MOBILE ? 9 : 6;
    const offset = (performance.now() * 0.002) % step;
    for (let y = -step; y < H + step; y += step) {
      for (let x = -step; x < W + step; x += step) {
        const n = ((x * 928371 + y * 12987) ^ (x * y * 13)) & 0xff;
        if (n < 14) {
          ctx.fillRect(x + (offset * ((y & 1) ? 1 : -1) * 0.2), y, 1, 1);
        }
      }
    }
    ctx.restore();
  }

  // ---- Layer 2: Grid & Coordinates ----
  function drawGridAndCoords() {
    const m = section.currentMix;
    ctx.save();

    // Major grid lines
    const majorSpacing = 300;
    ctx.strokeStyle = `rgba(${COLORS.ink}, ${0.015 * m.gridAlpha})`;
    ctx.lineWidth = 1;
    ctx.beginPath();
    for (let x = (scroll.y * 0.02 % majorSpacing); x < W; x += majorSpacing) {
      ctx.moveTo(x, 0); ctx.lineTo(x, H);
    }
    for (let y = 0; y < H; y += majorSpacing) {
      ctx.moveTo(0, y); ctx.lineTo(W, y);
    }
    ctx.stroke();

    // Fine tick marks
    const fine = 72;
    ctx.strokeStyle = `rgba(${COLORS.ink}, ${0.025 * m.gridAlpha})`;
    ctx.lineWidth = 1;
    for (let x = 0; x < W; x += fine) {
      for (let y = 0; y < H; y += fine) {
        if (y + 10 < scroll.y - 80 || y - 10 > scroll.y + window.innerHeight + 80) continue;
        if ((x / fine) % 4 === 0 && (y / fine) % 4 === 0) {
          ctx.beginPath();
          ctx.moveTo(x - 3, y); ctx.lineTo(x + 3, y);
          ctx.moveTo(x, y - 3); ctx.lineTo(x, y + 3);
          ctx.stroke();
        } else if ((x / fine) % 2 === 0 && (y / fine) % 2 === 0) {
          ctx.fillStyle = `rgba(${COLORS.ink}, ${0.035 * m.coordAlpha})`;
          ctx.fillRect(x - 0.5, y - 0.5, 1, 1);
        }
      }
    }

    // Coordinate labels
    ctx.fillStyle = `rgba(${COLORS.muted}, ${0.2 * m.coordAlpha})`;
    ctx.font = '7px JetBrains Mono, monospace';
    ctx.textAlign = 'left';
    for (let i = 0; i < coordMarks.length; i++) {
      const c = coordMarks[i];
      if (c.y < scroll.y - 80 || c.y > scroll.y + window.innerHeight + 80) continue;
      const atten = contentAttenuation(c.x, c.y);
      if (atten < 0.3) continue;
      ctx.globalAlpha = atten;
      ctx.fillText(c.label, c.x + 6, c.y - 4);
      if (c.showAxis) {
        ctx.strokeStyle = `rgba(${COLORS.accent}, ${0.1 * m.coordAlpha * atten})`;
        ctx.beginPath();
        if (c.axisDir === 'x') { ctx.moveTo(c.x - 14, c.y); ctx.lineTo(c.x + 14, c.y); }
        else { ctx.moveTo(c.x, c.y - 14); ctx.lineTo(c.x, c.y + 14); }
        ctx.stroke();
      }
    }
    ctx.globalAlpha = 1;
    ctx.restore();
  }

  // ---- Layer 3: Data Field (micro-glyphs) ----
  function drawPoints(vt, vb) {
    const m = section.currentMix;
    ctx.save();

    for (let i = 0; i < points.length; i++) {
      const p = points[i];
      if (p.y < vt - 50 || p.y > vb + 50) continue;

      const atten = contentAttenuation(p.x, p.y);
      if (atten < 0.03) continue;

      const glowBoost = 1 + (p._glow || 0) * 3;
      const baseAlpha = p.alpha * atten * glowBoost;
      const isNum = p.isNumeric && m.numericBias > 0.3;
      const isGlyph = p.kind === 'glyph';
      const isTick = p.kind === 'tick' && m.lineBias > 0.25;
      const isCross = p.kind === 'cross';

      // Size scaling by section
      const sizeScale = isNum ? m.glyphSize : isGlyph ? m.glyphSize : m.dotSize;

      if (isNum) {
        // Numeric fragments — accent colored
        ctx.fillStyle = `rgba(${COLORS.accent}, ${baseAlpha * 1.3})`;
        ctx.font = `${Math.floor(p.size * 4 * sizeScale + 5)}px JetBrains Mono, monospace`;
        ctx.fillText(p.numeric, p.x, p.y);
      } else if (isGlyph) {
        // Micro-glyph characters
        ctx.fillStyle = `rgba(${COLORS.ink}, ${baseAlpha * 1.1})`;
        ctx.font = `${Math.floor(p.size * 4 * sizeScale + 4)}px JetBrains Mono, monospace`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rotation * 0.3);
        ctx.fillText(p.glyph, 0, 0);
        ctx.restore();
      } else if (isTick) {
        // Short line segments
        const isHorizontal = (p.ox + p.oy) % 2 < 1;
        const len = p.size * (4 + m.lineBias * 10) * sizeScale;
        ctx.strokeStyle = `rgba(${COLORS.ink}, ${baseAlpha * 1.2})`;
        ctx.lineWidth = p.size * 0.5;
        ctx.beginPath();
        if (isHorizontal) { ctx.moveTo(p.x - len / 2, p.y); ctx.lineTo(p.x + len / 2, p.y); }
        else { ctx.moveTo(p.x, p.y - len / 2); ctx.lineTo(p.x, p.y + len / 2); }
        ctx.stroke();
      } else if (isCross) {
        // Tiny cross marks
        const len = p.size * 3 * sizeScale;
        ctx.strokeStyle = `rgba(${COLORS.ink}, ${baseAlpha * 1.1})`;
        ctx.lineWidth = 0.6;
        ctx.beginPath();
        ctx.moveTo(p.x - len, p.y); ctx.lineTo(p.x + len, p.y);
        ctx.moveTo(p.x, p.y - len); ctx.lineTo(p.x, p.y + len);
        ctx.stroke();
      } else {
        // Dot
        ctx.fillStyle = `rgba(${COLORS.ink}, ${baseAlpha})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size * sizeScale, 0, Math.PI * 2);
        ctx.fill();
      }

      // Mouse-glow ring for close points
      if ((p._glow || 0) > 0.25) {
        ctx.strokeStyle = `rgba(${COLORS.accent}, ${(p._glow - 0.25) * 0.5 * atten})`;
        ctx.lineWidth = 0.7;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size + 3 + p._glow * 4, 0, Math.PI * 2);
        ctx.stroke();
      }
    }
    ctx.restore();
  }

  // ---- Layer 4: Connections & Signals ----
  function drawConnectionsAndSignals(vt, vb) {
    const m = section.currentMix;
    ctx.save();

    // Proximity connections — sparse, subtle
    const connectDist = m.connectionDist;
    const connChance = m.connectionChance * 0.3;
    ctx.lineWidth = 0.5;
    for (let i = 0; i < points.length; i++) {
      const a = points[i];
      if (a.y < vt - 40 || a.y > vb + 40) continue;
      const step = 7;
      for (let j = i + 1; j < Math.min(points.length, i + 40); j += step) {
        const b = points[j];
        if (Math.abs(a.x - b.x) > connectDist || Math.abs(a.y - b.y) > connectDist) continue;
        const d = Math.hypot(a.x - b.x, a.y - b.y);
        if (d > connectDist) continue;
        if (Math.random() > connChance + 0.002) continue;

        const attenA = contentAttenuation(a.x, a.y);
        const attenB = contentAttenuation(b.x, b.y);
        const att = Math.min(attenA, attenB);
        if (att < 0.1) continue;

        const t = 1 - d / connectDist;
        const glow = Math.max(a._glow || 0, b._glow || 0);
        const useAccent = glow > 0.15 || Math.random() < 0.06;
        const color = useAccent ? COLORS.accent : COLORS.ink;
        const alpha = (m.connectionAlpha + glow * 0.2) * t * att;
        ctx.strokeStyle = `rgba(${color}, ${alpha})`;
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        const cx = (a.x + b.x) / 2 + (b.y - a.y) * 0.05;
        const cy = (a.y + b.y) / 2 + (a.x - b.x) * 0.05;
        ctx.quadraticCurveTo(cx, cy, b.x, b.y);
        ctx.stroke();
      }
    }

    // Traveling signals
    for (let i = 0; i < signals.length; i++) {
      const s = signals[i];
      const mx = s.ax + (s.bx - s.ax) * s.t;
      const my = s.ay + (s.by - s.ay) * s.t;
      const att = contentAttenuation(mx, my);
      if (att < 0.1) continue;

      // Faint trail line
      ctx.strokeStyle = `rgba(${COLORS.accent}, ${0.15 * s.alpha * att})`;
      ctx.lineWidth = 0.7;
      ctx.beginPath();
      const tailT = Math.max(0, s.t - 0.25);
      ctx.moveTo(s.ax + (s.bx - s.ax) * tailT, s.ay + (s.by - s.ay) * tailT);
      ctx.lineTo(mx, my);
      ctx.stroke();

      // Head pulse
      const pr = 2 + (1 - s.t) * 1.5;
      ctx.fillStyle = `rgba(${COLORS.accent}, ${0.6 * s.alpha * att})`;
      ctx.beginPath();
      ctx.arc(mx, my, pr, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = `rgba(${COLORS.accent}, ${0.3 * s.alpha * att})`;
      ctx.lineWidth = 0.5;
      ctx.beginPath();
      ctx.arc(mx, my, pr + 3, 0, Math.PI * 2);
      ctx.stroke();
    }

    ctx.restore();
  }

  // ---- Layer 4b: Ripples ----
  function drawRipples() {
    ctx.save();
    for (let i = 0; i < ripples.length; i++) {
      const r = ripples[i];
      const att = contentAttenuation(r.x, r.y);
      if (att < 0.2) continue;
      ctx.strokeStyle = `rgba(${COLORS.accent}, ${0.2 * r.life * att})`;
      ctx.lineWidth = 0.8;
      ctx.beginPath();
      ctx.arc(r.x, r.y, r.r, 0, Math.PI * 2);
      ctx.stroke();
    }
    ctx.restore();
  }

  // ---- Layer 4c: Directional Trails ----
  function drawTrails() {
    ctx.save();
    for (let i = 0; i < trails.length; i++) {
      const t = trails[i];
      const len = 20 + Math.min(70, Math.hypot(t.dx, t.dy) * 3.5);
      const nx = t.dx / (Math.hypot(t.dx, t.dy) + 0.001);
      const ny = t.dy / (Math.hypot(t.dx, t.dy) + 0.001);
      const grad = ctx.createLinearGradient(t.x, t.y, t.x - nx * len, t.y - ny * len);
      grad.addColorStop(0, `rgba(${COLORS.ink}, ${0.07 * t.life})`);
      grad.addColorStop(1, `rgba(${COLORS.ink}, 0)`);
      ctx.strokeStyle = grad;
      ctx.lineWidth = 0.8;
      ctx.beginPath();
      ctx.moveTo(t.x, t.y);
      ctx.lineTo(t.x - nx * len, t.y - ny * len);
      ctx.stroke();
    }
    ctx.restore();
  }

  // ---- Mouse influence aura ----
  function drawMouseAura() {
    const x = mouse.x;
    const y = mouse.y;
    const att = contentAttenuation(x, y);
    if (att < 0.05) return;
    const r = mouse.influenceRadius;

    ctx.save();
    const grad = ctx.createRadialGradient(x, y, 0, x, y, r);
    grad.addColorStop(0, `rgba(${COLORS.accent}, ${0.04 * att})`);
    grad.addColorStop(0.5, `rgba(${COLORS.accent}, ${0.012 * att})`);
    grad.addColorStop(1, `rgba(${COLORS.accent}, 0)`);
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();

    // Faint inner ring
    ctx.strokeStyle = `rgba(${COLORS.accent}, ${0.15 * att})`;
    ctx.lineWidth = 0.7;
    ctx.beginPath();
    ctx.arc(x, y, r * 0.3 + (Math.sin(performance.now() * 0.003) * 3), 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();
  }

  // ──────────────────────────────────────────────────────────────────────
  // 17. MAIN LOOP
  // ──────────────────────────────────────────────────────────────────────
  function loop(ts) {
    if (!raf.lastTime) raf.lastTime = ts || 0;
    let dt = (ts || 0) - raf.lastTime;
    if (dt > 80) dt = 80;
    raf.lastTime = ts || 0;

    if (!raf.paused) {
      tick(dt);
      render();
    }
    raf.id = requestAnimationFrame(loop);
  }

  // ──────────────────────────────────────────────────────────────────────
  // 18. DOM CHIP LOOP — separate rAF for DOM layer
  // ──────────────────────────────────────────────────────────────────────
  let lastDom = 0;
  function domLoop() {
    const now = performance.now();
    if (now - lastDom > 24) {  // ~40fps for DOM layer
      updateDomChips();
      lastDom = now;
    }
    requestAnimationFrame(domLoop);
  }

  // ──────────────────────────────────────────────────────────────────────
  // 19. BOOT
  // ──────────────────────────────────────────────────────────────────────
  resize();
  loop();
  requestAnimationFrame(domLoop);

  // Initial content rect scan after load
  setTimeout(collectContentRects, 1500);
  setInterval(collectContentRects, 4000);

  // Public API
  window.DataField = {
    getSection: () => section.current,
    pause: () => { raf.paused = true; },
    resume: () => { raf.paused = false; },
    refreshRects: collectContentRects
  };

  // Recruiter mode sync
  const body = document.body;
  const recruiterSync = new MutationObserver(() => {
    raf.paused = body.classList.contains('recruiter-mode-active');
  });
  recruiterSync.observe(body, { attributes: true, attributeFilter: ['class'] });

  // Resize handling
  window.addEventListener('resize', () => {
    resize();
    setTimeout(initDomChips, 200);
  });

})();