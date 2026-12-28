(() => {
  'use strict';

  const EYE_THEMES = {
    'ocean-gold': {
      limbal: [18, 42, 58],
      outer: [42, 126, 158],
      mid: [64, 168, 174],
      inner: [212, 152, 62],
      fiberHighlight: [120, 212, 224],
    },
    'emerald-hazel': {
      limbal: [16, 44, 30],
      outer: [46, 122, 82],
      mid: [92, 156, 86],
      inner: [204, 146, 52],
      fiberHighlight: [152, 218, 142],
    },
    'arctic-sapphire': {
      limbal: [14, 28, 56],
      outer: [44, 96, 178],
      mid: [78, 156, 222],
      inner: [180, 216, 248],
      fiberHighlight: [176, 228, 255],
    },
    'amber-crimson': {
      limbal: [48, 18, 22],
      outer: [148, 56, 42],
      mid: [198, 112, 52],
      inner: [236, 186, 84],
      fiberHighlight: [255, 204, 136],
    },
  };

  /**
   * Realistic Multi-Color ASCII Eye Shader
   */
  class RealisticEyeRenderer {
    constructor(canvas, options = {}) {
      this.canvas = canvas;
      this.ctx = canvas.getContext('2d', { alpha: false });
      this.pointer = { x: 0, y: 0, smoothX: 0, smoothY: 0, active: false };
      this.RAMP = " .'`^\",:;Il!i><~+_-?][}{1)(|\\/tfjrxnuvczXYUJCLQ0OZmwqpdbkhao*#MW&8%B@$";
      this.RAMP_MAX = this.RAMP.length - 1;

      this.themeKey = options.themeKey || 'ocean-gold';
      this.gazeEnabled = options.gazeEnabled !== false;
      this.bgHex = options.bgHex || '#0e141b';
      this.bgRgb = options.bgRgb || [14, 20, 27];

      this.cols = 0;
      this.rows = 0;
      this.cw = 7.2;
      this.ch = 13.0;
      this.fontSize = options.fontSize || 11.5;
      this.viewW = 1;
      this.viewH = 1;
      this.dpr = 1;
      this.cellChar = [];
      this.cellColor = [];

      this.startTime = performance.now();
      this.nextBlinkAt = 3.6;
      this.blinkProgress = -1;

      this.bindEvents();
      this.resize();
    }

    setTheme(themeKey) {
      if (EYE_THEMES[themeKey]) this.themeKey = themeKey;
    }

    setBackgroundColor(hex, rgbArray) {
      if (hex) this.bgHex = hex;
      if (Array.isArray(rgbArray) && rgbArray.length === 3) this.bgRgb = rgbArray;
    }

    setGazeEnabled(enabled) {
      this.gazeEnabled = Boolean(enabled);
    }

    bindEvents() {
      window.addEventListener('resize', () => this.resize());
      window.addEventListener('mousemove', (e) => {
        this.pointer.active = true;
        this.pointer.x = (e.clientX / Math.max(1, window.innerWidth)) * 2 - 1;
        this.pointer.y = (e.clientY / Math.max(1, window.innerHeight)) * 2 - 1;
      });
    }

    resize() {
      const rect = this.canvas.getBoundingClientRect();
      this.viewW = Math.max(1, rect.width);
      this.viewH = Math.max(1, rect.height);
      this.dpr = Math.min(window.devicePixelRatio || 1, 2);

      this.canvas.width = Math.round(this.viewW * this.dpr);
      this.canvas.height = Math.round(this.viewH * this.dpr);

      this.fontSize = this.viewW < 640 ? 9.5 : 11.5;
      this.cw = this.fontSize * 0.61;
      this.ch = this.fontSize * 1.12;
      this.cols = Math.max(32, Math.floor(this.viewW / this.cw));
      this.rows = Math.max(12, Math.floor(this.viewH / this.ch));

      const total = this.cols * this.rows;
      this.cellChar = new Array(total).fill(' ');
      this.cellColor = new Array(total).fill(this.bgHex);

      this.ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
      this.ctx.font = `500 ${this.fontSize}px "JetBrains Mono", "Consolas", monospace`;
      this.ctx.textAlign = 'center';
      this.ctx.textBaseline = 'middle';
    }

    clamp(v, lo, hi) {
      return v < lo ? lo : v > hi ? hi : v;
    }
    lerp(a, b, t) {
      return a + (b - a) * t;
    }
    smoothstep(e0, e1, x) {
      const t = this.clamp((x - e0) / (e1 - e0), 0, 1);
      return t * t * (3 - 2 * t);
    }
    mixRgb(c1, c2, t) {
      const f = this.clamp(t, 0, 1);
      return [
        Math.round(c1[0] + (c2[0] - c1[0]) * f),
        Math.round(c1[1] + (c2[1] - c1[1]) * f),
        Math.round(c1[2] + (c2[2] - c1[2]) * f),
      ];
    }
    quantRgb(r, g, b) {
      const qr = Math.min(255, (r + 2) & ~3);
      const qg = Math.min(255, (g + 2) & ~3);
      const qb = Math.min(255, (b + 2) & ~3);
      return `rgb(${qr},${qg},${qb})`;
    }

    render(nowMs, override = null) {
      const t = (nowMs - this.startTime) / 1000;
      const targetX = this.gazeEnabled && this.pointer.active ? this.pointer.x : Math.sin(t * 0.55) * 0.22;
      const targetY = this.gazeEnabled && this.pointer.active ? this.pointer.y : Math.cos(t * 0.42) * 0.12;
      this.pointer.smoothX = this.lerp(this.pointer.smoothX, targetX, 0.08);
      this.pointer.smoothY = this.lerp(this.pointer.smoothY, targetY, 0.08);

      let openAmt = this.smoothstep(0.15, 1.85, t);
      let zoomFactor = 1.0;

      if (override) {
        openAmt = override.openAmt;
        zoomFactor = override.zoomFactor || 1.0;
      } else {
        if (t >= this.nextBlinkAt && this.blinkProgress < 0) {
          this.blinkProgress = 0;
          this.nextBlinkAt = t + 3.8 + (Math.sin(t * 1.7) * 0.5 + 0.5) * 2.6;
        }
        if (this.blinkProgress >= 0) {
          this.blinkProgress += 0.055;
          if (this.blinkProgress >= 1) {
            this.blinkProgress = -1;
          } else {
            openAmt *= 1 - 0.92 * Math.sin(this.blinkProgress * Math.PI);
          }
        }
      }

      const gazeX = override ? 0 : this.pointer.smoothX * 0.24;
      const gazeY = override ? 0 : this.pointer.smoothY * 0.14;

      const palette = EYE_THEMES[this.themeKey] || EYE_THEMES['ocean-gold'];
      const BG_SLATE = this.bgRgb;
      const SKIN_SHADOW = [52, 30, 26];
      const SKIN_MID = [142, 86, 68];
      const SKIN_WARM = [208, 146, 118];
      const SKIN_HIGHLIGHT = [242, 202, 182];
      const CARUNCLE_PINK = [184, 88, 92];
      const SCLERA_SHADOW = [156, 174, 192];
      const SCLERA_WHITE = [238, 244, 250];
      const PUPIL_DARK = [8, 11, 16];
      const SPECULAR_WHITE = [248, 252, 255];

      const aspect = this.viewW / this.viewH;
      const eyeScale = 1.15;

      for (let r = 0; r < this.rows; r++) {
        const ny = ((r + 0.5) / this.rows) * 2 - 1;
        const uy = (-ny * eyeScale) / zoomFactor;

        for (let c = 0; c < this.cols; c++) {
          const nx = ((c + 0.5) / this.cols) * 2 - 1;
          const ux = (nx * aspect * eyeScale) / zoomFactor;
          const idx = r * this.cols + c;

          const edgeFade = override ? 1.0 : this.smoothstep(1.0, 0.72, Math.abs(nx));
          if (edgeFade <= 0.01) {
            this.cellChar[idx] = ' ';
            this.cellColor[idx] = this.bgHex;
            continue;
          }

          const eyeWidth = 1.05;
          const ax = Math.abs(ux);
          const lidCurve = ax < eyeWidth ? Math.cos((ax / eyeWidth) * Math.PI * 0.5) : 0;
          const yUpper = (0.014 + 0.42 * openAmt) * lidCurve;
          const yLower = -(0.014 + 0.34 * openAmt) * lidCurve;

          const bx = ux - gazeX;
          const by = uy - gazeY;
          const bDist = Math.hypot(bx, by);

          let rgb = BG_SLATE;
          let lum = 0;

          if (uy > yLower && uy < yUpper && ax < eyeWidth) {
            const pupilR = 0.165;
            const irisR = 0.39;

            if (bDist < pupilR) {
              const spec1 = this.smoothstep(0.068, 0.0, Math.hypot(bx + 0.065, by - 0.065));
              const spec2 = this.smoothstep(0.036, 0.0, Math.hypot(bx - 0.055, by + 0.045)) * 0.55;
              const spec = Math.max(spec1, spec2) * (1 - this.smoothstep(1.8, 4.5, zoomFactor));
              rgb = this.mixRgb(PUPIL_DARK, SPECULAR_WHITE, spec);
              lum = 0.12 + 0.88 * spec;
            } else if (bDist < irisR) {
              const normR = (bDist - pupilR) / (irisR - pupilR);
              const angle = Math.atan2(by, bx);
              const fiber1 = 0.5 + 0.5 * Math.sin(angle * 32 + Math.sin(bDist * 34) * 1.6);
              const fiber2 = 0.5 + 0.5 * Math.cos(angle * 19 - bDist * 22);
              const fiber = 0.65 * fiber1 + 0.35 * fiber2;

              let irisColor = this.mixRgb(palette.inner, palette.mid, this.smoothstep(0.05, 0.42, normR));
              irisColor = this.mixRgb(irisColor, palette.outer, this.smoothstep(0.38, 0.82, normR));
              irisColor = this.mixRgb(irisColor, palette.fiberHighlight, fiber * 0.35 * (1 - normR * 0.5));
              const limbal = this.smoothstep(0.76, 0.99, normR);
              irisColor = this.mixRgb(irisColor, palette.limbal, limbal * 0.88);

              const lidShadow = this.smoothstep(yUpper - 0.16, yUpper, uy) * 0.58;
              irisColor = this.mixRgb(irisColor, [14, 22, 30], lidShadow);

              const specIris = this.smoothstep(0.07, 0.0, Math.hypot(bx + 0.08, by - 0.08)) * 0.72;
              rgb = this.mixRgb(irisColor, SPECULAR_WHITE, specIris);
              lum = this.clamp(0.36 + 0.48 * fiber * (1 - limbal * 0.5) - lidShadow * 0.35 + specIris, 0.14, 0.98);
            } else {
              const zSphere = Math.sqrt(Math.max(0.04, 1.0 - this.clamp(ux * ux * 0.7 + uy * uy * 1.4, 0, 0.92)));
              const topShadow = this.smoothstep(yUpper - 0.17, yUpper, uy) * 0.52;
              const cornerRatio = this.smoothstep(0.62, eyeWidth, ax);
              let scleraColor = this.mixRgb(SCLERA_SHADOW, SCLERA_WHITE, zSphere * 0.92 - topShadow * 0.55);
              const caruncle = ux < -0.68 ? this.smoothstep(-0.68, -0.98, ux) * 0.65 : cornerRatio * 0.25;
              scleraColor = this.mixRgb(scleraColor, CARUNCLE_PINK, caruncle);
              rgb = scleraColor;
              lum = this.clamp(0.55 + 0.38 * zSphere - topShadow - cornerRatio * 0.25, 0.22, 0.96);
            }

            const lowerWaterline = Math.exp(-Math.pow((uy - yLower) / 0.025, 2)) * lidCurve;
            if (lowerWaterline > 0.25) {
              rgb = this.mixRgb(rgb, SKIN_HIGHLIGHT, lowerWaterline * 0.62);
              lum = Math.max(lum, 0.78 * lowerWaterline);
            }
          } else {
            const distLower = Math.abs(uy - yLower);
            const socketDist = Math.hypot(ux * 0.68, uy * 1.35);
            const baseField = Math.exp(-socketDist * socketDist * 0.88);
            const upperCreaseY = yUpper + 0.105 * lidCurve + 0.028;
            const upperCrease =
              Math.exp(-Math.pow((uy - upperCreaseY) / 0.036, 2)) * this.smoothstep(eyeWidth + 0.15, 0.08, ax);
            const lashLine =
              uy >= yUpper - 0.015 && uy <= yUpper + 0.045
                ? Math.exp(-Math.pow((uy - (yUpper + 0.012)) / 0.022, 2)) * lidCurve
                : 0;
            const lowerRim = Math.exp(-Math.pow(distLower / 0.032, 2)) * lidCurve;
            const skinTone = this.clamp(baseField * 0.72 + upperCrease * 0.35 + lowerRim * 0.32, 0, 1);

            let skinRgb = this.mixRgb(BG_SLATE, SKIN_SHADOW, this.smoothstep(0.05, 0.25, skinTone));
            skinRgb = this.mixRgb(skinRgb, SKIN_MID, this.smoothstep(0.20, 0.55, skinTone));
            skinRgb = this.mixRgb(skinRgb, SKIN_WARM, this.smoothstep(0.50, 0.82, skinTone));
            skinRgb = this.mixRgb(skinRgb, SKIN_HIGHLIGHT, this.smoothstep(0.78, 1.0, skinTone));
            skinRgb = this.mixRgb(skinRgb, [22, 16, 18], lashLine * 0.78);
            rgb = this.mixRgb(BG_SLATE, skinRgb, this.smoothstep(0.04, 0.36, baseField + lowerRim * 0.4 + upperCrease * 0.4));
            lum = this.clamp(skinTone * 0.82 + lashLine * 0.35, 0, 0.94);
          }

          rgb = this.mixRgb(BG_SLATE, rgb, edgeFade);
          lum *= edgeFade;

          if (lum < 0.055) {
            this.cellChar[idx] = ' ';
            this.cellColor[idx] = this.bgHex;
          } else {
            const charIdx = Math.min(this.RAMP_MAX, Math.max(1, Math.floor(lum * this.RAMP_MAX)));
            this.cellChar[idx] = this.RAMP[charIdx];
            this.cellColor[idx] = this.quantRgb(rgb[0], rgb[1], rgb[2]);
          }
        }
      }

      this.ctx.fillStyle = this.bgHex;
      this.ctx.fillRect(0, 0, this.viewW, this.viewH);

      let lastColor = '';
      const total = this.cols * this.rows;
      for (let idx = 0; idx < total; idx++) {
        const chGlyph = this.cellChar[idx];
        if (chGlyph === ' ') continue;
        const colStr = this.cellColor[idx];
        if (colStr !== lastColor) {
          this.ctx.fillStyle = colStr;
          lastColor = colStr;
        }
        const r = (idx / this.cols) | 0;
        const c = idx - r * this.cols;
        this.ctx.fillText(chGlyph, (c + 0.5) * this.cw, (r + 0.5) * this.ch);
      }
    }
  }

  /**
   * Intro Sequence Controller:
   * Phase 1 (0..0.8s): Eyes shutting (eyelids closing completely)
   * Phase 2 (0.8..1.7s): Eye opens cleanly
   * Phase 3 (1.7..2.9s): Camera zooms rapidly into the pupil/iris to reveal homepage
   */
  class IntroSequence {
    constructor(overlayEl, canvasEl, lidTopEl, lidBottomEl) {
      this.overlay = overlayEl;
      this.lidTop = lidTopEl;
      this.lidBottom = lidBottomEl;
      this.renderer = new RealisticEyeRenderer(canvasEl, {
        bgHex: '#06090e',
        bgRgb: [6, 9, 14],
        fontSize: 13,
      });
      this.running = false;
      this.rafId = null;
      this.onFinish = null;
    }

    play(themeKey, onFinish) {
      this.onFinish = onFinish;
      this.renderer.setTheme(themeKey || 'ocean-gold');
      this.overlay.hidden = false;
      this.overlay.style.opacity = '1';
      this.overlay.classList.remove('zoom-fade');
      this.lidTop.style.transform = 'translateY(-100%)';
      this.lidBottom.style.transform = 'translateY(100%)';

      this.running = true;
      const start = performance.now();
      this.renderer.resize();

      // Safety watchdog: never allow the intro overlay to stay stuck
      if (this.watchdog) clearTimeout(this.watchdog);
      this.watchdog = setTimeout(() => {
        if (this.running) this.finish();
      }, 3600);

      const step = (now) => {
        if (!this.running) return;
        const elapsed = (now - start) / 1000;

        // 0.00..0.40s: Eyes shutting completely
        // 0.40..0.55s: Brief closed beat
        // 0.55..1.15s: Eyelids part & open realistic eye
        // 1.15..1.95s: Zoom into pupil & dissolve into homepage
        let shutFrac = 0;
        if (elapsed < 0.40) {
          shutFrac = Math.min(1, elapsed / 0.40);
        } else if (elapsed < 0.55) {
          shutFrac = 1;
        } else if (elapsed < 1.15) {
          shutFrac = 1 - Math.min(1, (elapsed - 0.55) / 0.60);
        } else {
          shutFrac = 0;
        }

        const easeShut = shutFrac * shutFrac * (3 - 2 * shutFrac);
        this.lidTop.style.transform = `translateY(${(-100 + easeShut * 102).toFixed(1)}%)`;
        this.lidBottom.style.transform = `translateY(${(100 - easeShut * 102).toFixed(1)}%)`;

        const eyeOpen = Math.max(0.05, 1 - easeShut * 0.96);
        const zoomP = Math.max(0, Math.min(1, (elapsed - 1.15) / 0.80));
        const zoomFactor = 1.0 + Math.pow(zoomP, 2.1) * 10.5;

        this.renderer.render(now, { openAmt: eyeOpen, zoomFactor });

        if (elapsed >= 1.50) {
          const fadeOut = Math.max(0, 1 - (elapsed - 1.50) / 0.48);
          this.overlay.style.opacity = fadeOut.toFixed(3);
        }

        if (elapsed >= 1.98) {
          this.finish();
          return;
        }
        this.rafId = requestAnimationFrame(step);
      };

      this.rafId = requestAnimationFrame(step);
    }

    finish() {
      this.running = false;
      if (this.watchdog) clearTimeout(this.watchdog);
      if (this.rafId) cancelAnimationFrame(this.rafId);
      this.overlay.hidden = true;
      this.overlay.style.opacity = '1';
      if (typeof this.onFinish === 'function') this.onFinish();
    }
  }

  /**
   * Interactive Background for the Login / Registration Screen:
   * Cursor-reactive concentric iris rings, floating multi-hue neural nodes,
   * and pointer ripple waves.
   */
  class AuthInteractiveBg {
    constructor(canvas) {
      this.canvas = canvas;
      this.ctx = canvas.getContext('2d');
      this.pointer = { x: 0.5, y: 0.5, tx: 0.5, ty: 0.5 };
      this.ripples = [];
      this.nodes = [];
      this.active = false;
      this.rafId = null;

      for (let i = 0; i < 48; i++) {
        this.nodes.push({
          x: Math.random(),
          y: Math.random(),
          vx: (Math.random() - 0.5) * 0.00045,
          vy: (Math.random() - 0.5) * 0.00045,
          r: 1.5 + Math.random() * 2.5,
          hue: [196, 175, 38, 212][i % 4],
        });
      }

      window.addEventListener('resize', () => this.resize());
      window.addEventListener('mousemove', (e) => {
        this.pointer.tx = e.clientX / Math.max(1, window.innerWidth);
        this.pointer.ty = e.clientY / Math.max(1, window.innerHeight);
      });
      this.canvas.addEventListener('click', (e) => {
        this.ripples.push({ x: e.clientX, y: e.clientY, r: 8, alpha: 0.75 });
      });
    }

    resize() {
      const w = window.innerWidth;
      const h = window.innerHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      this.w = w;
      this.h = h;
      this.canvas.width = Math.round(w * dpr);
      this.canvas.height = Math.round(h * dpr);
      this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    start() {
      if (this.active) return;
      this.active = true;
      this.resize();
      const tick = (now) => {
        if (!this.active) return;
        this.draw(now / 1000);
        this.rafId = requestAnimationFrame(tick);
      };
      this.rafId = requestAnimationFrame(tick);
    }

    stop() {
      this.active = false;
      if (this.rafId) cancelAnimationFrame(this.rafId);
    }

    draw(t) {
      const { ctx, w, h } = this;
      this.pointer.x += (this.pointer.tx - this.pointer.x) * 0.08;
      this.pointer.y += (this.pointer.ty - this.pointer.y) * 0.08;

      const px = this.pointer.x * w;
      const py = this.pointer.y * h;

      // Deep realistic radial iris backdrop following cursor
      const bg = ctx.createRadialGradient(px, py, 20, w * 0.5, h * 0.5, Math.max(w, h) * 0.85);
      bg.addColorStop(0, '#1e3a52');
      bg.addColorStop(0.45, '#132030');
      bg.addColorStop(1, '#090e15');
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, w, h);

      // Subtle concentric iris rings centered gently toward cursor
      const cx = w * 0.5 + (this.pointer.x - 0.5) * 90;
      const cy = h * 0.5 + (this.pointer.y - 0.5) * 70;
      for (let i = 1; i <= 5; i++) {
        const rad = 85 * i + Math.sin(t * 0.9 + i) * 10;
        ctx.beginPath();
        ctx.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx.strokeStyle = i === 2 ? 'rgba(212, 152, 62, 0.14)' : 'rgba(102, 192, 244, 0.11)';
        ctx.lineWidth = 1.2;
        ctx.stroke();
      }

      // Interactive neural iris nodes & connections
      for (let i = 0; i < this.nodes.length; i++) {
        const n = this.nodes[i];
        n.x = (n.x + n.vx + 1) % 1;
        n.y = (n.y + n.vy + 1) % 1;
        const nx = n.x * w;
        const ny = n.y * h;

        const dCursor = Math.hypot(nx - px, ny - py);
        if (dCursor < 210) {
          ctx.beginPath();
          ctx.moveTo(nx, ny);
          ctx.lineTo(px, py);
          ctx.strokeStyle = `hsla(${n.hue}, 78%, 64%, ${(1 - dCursor / 210) * 0.32})`;
          ctx.lineWidth = 1;
          ctx.stroke();
        }

        for (let j = i + 1; j < this.nodes.length; j++) {
          const m = this.nodes[j];
          const mx = m.x * w;
          const my = m.y * h;
          const d = Math.hypot(nx - mx, ny - my);
          if (d < 135) {
            ctx.beginPath();
            ctx.moveTo(nx, ny);
            ctx.lineTo(mx, my);
            ctx.strokeStyle = `rgba(102, 192, 244, ${(1 - d / 135) * 0.14})`;
            ctx.lineWidth = 0.8;
            ctx.stroke();
          }
        }

        ctx.beginPath();
        ctx.arc(nx, ny, n.r, 0, Math.PI * 2);
        ctx.fillStyle = `hsla(${n.hue}, 82%, 68%, 0.72)`;
        ctx.fill();
      }

      // Click ripples
      for (let i = this.ripples.length - 1; i >= 0; i--) {
        const rp = this.ripples[i];
        rp.r += 4.5;
        rp.alpha *= 0.955;
        ctx.beginPath();
        ctx.arc(rp.x, rp.y, rp.r, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(102, 192, 244, ${rp.alpha.toFixed(3)})`;
        ctx.lineWidth = 1.5;
        ctx.stroke();
        if (rp.alpha < 0.02) this.ripples.splice(i, 1);
      }
    }
  }

  window.EYE_THEMES = EYE_THEMES;
  window.RealisticEyeRenderer = RealisticEyeRenderer;
  window.IntroSequence = IntroSequence;
  window.AuthInteractiveBg = AuthInteractiveBg;
})();
