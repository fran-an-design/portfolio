// WebGL1 24-Particle Spring-Damper Metaball (Log-Sum-Exp SDF) Liquid Tab Engine.
// Authentic organic fluid physics (zero stiff straight bars or uniform CSS scaling):
//   1. Organic Gather: 24 spring-driven liquid droplets peel inward from pill walls into a live central mercury cluster
//   2. Sinuous Slender Flow: staggered droplets stream smoothly from source center -> target center along organic fluid streamlines
//   3. Center-Outward Fluid Fill: droplets converge at target center, then spring outward organically to fill all 4 capsule walls
// Zero external dependencies, Safari/Chrome/iOS safe, 0% idle CPU/GPU, Canvas 2D fallback.
(function () {
  const MAX_SLOTS = 12;
  const DROP_COUNT = 24;
  const PAD = 18;
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  const VERT_SRC = `
    attribute vec2 aPos;
    varying vec2 vUv;
    void main() {
      vUv = aPos * 0.5 + 0.5;
      gl_Position = vec4(aPos, 0.0, 1.0);
    }
  `;

  const FRAG_SRC = `
    precision highp float;
    varying vec2 vUv;

    uniform vec2 uSize;
    uniform float uDpr;
    uniform int uSlotCount;
    uniform vec4 uSlots[${MAX_SLOTS}]; // cx, cy, halfW, halfH
    uniform int uHoverIdx;
    uniform vec4 uSlotColor;
    uniform vec4 uHoverColor;
    uniform vec4 uLiquidColor;

    // 24 live spring-driven liquid droplets: xy = center, z = radius
    uniform vec3 uDrops[${DROP_COUNT}];
    // Exponential smooth-min sharpness & volume-bloat compensation offset
    uniform float uExpK;
    uniform float uVolOffset;
    // Exact resting capsule SDF & blend weight (0 = pure particle fluid, 1 = exact crisp capsule)
    uniform vec4 uExactPill;
    uniform float uExactBlend;
    // Soft bounding mold during initial peel & final wall-settle
    uniform vec4 uClipMold;
    uniform float uClipStrength;
    uniform float uLiquidAlpha;

    float sdPill(vec2 p, vec2 c, vec2 h) {
      float r = min(h.x, h.y);
      vec2 q = abs(p - c) - (h - vec2(r));
      return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;
    }

    float sminPoly(float a, float b, float k) {
      if (k <= 0.001) return min(a, b);
      float h = max(k - abs(a - b), 0.0) / k;
      return min(a, b) - h * h * h * k * (1.0 / 6.0);
    }

    float smaxPoly(float a, float b, float k) {
      return -sminPoly(-a, -b, k);
    }

    void main() {
      vec2 p = vec2(vUv.x * uSize.x, (1.0 - vUv.y) * uSize.y);
      float aa = 0.75 / max(uDpr, 1.0);

      vec4 col = vec4(0.0);

      // 1. Optional faint backing pill slots (separated Works brand filter pills)
      if (uSlotCount > 0 && uSlotColor.a > 0.001) {
        float dSlot = 1e5;
        float dHover = 1e5;
        for (int i = 0; i < ${MAX_SLOTS}; i++) {
          if (i >= uSlotCount) break;
          float d = sdPill(p, uSlots[i].xy, uSlots[i].zw);
          dSlot = min(dSlot, d);
          if (i == uHoverIdx) dHover = d;
        }
        float mSlot = smoothstep(aa, -aa, dSlot);
        if (mSlot > 0.001) {
          vec4 baseCol = uSlotColor;
          if (uHoverIdx >= 0) {
            float mHover = smoothstep(aa, -aa, dHover);
            baseCol = mix(uSlotColor, uHoverColor, mHover);
          }
          col = vec4(baseCol.rgb, baseCol.a * mSlot);
        }
      }

      // 2. Active 24-particle organic metaball liquid field
      if (uLiquidAlpha > 0.001) {
        float d = 1e5;

        if (uExactBlend >= 0.999) {
          if (uExactPill.z > 0.01 && uExactPill.w > 0.01) {
            d = sdPill(p, uExactPill.xy, uExactPill.zw);
          }
        } else {
          // Stabilized Log-Sum-Exp SDF over all 24 circular droplets:
          // symmetric, order-independent, zero singularities, uniform Retina AA, natural liquid necks
          float m = 1e5;
          for (int i = 0; i < ${DROP_COUNT}; i++) {
            if (uDrops[i].z > 0.05) {
              float di = length(p - uDrops[i].xy) - uDrops[i].z;
              m = min(m, di);
            }
          }
          float sumExp = 0.0;
          float k = max(uExpK, 0.05);
          for (int i = 0; i < ${DROP_COUNT}; i++) {
            if (uDrops[i].z > 0.05) {
              float di = length(p - uDrops[i].xy) - uDrops[i].z;
              sumExp += exp(-k * (di - m));
            }
          }
          float dFluid = (sumExp > 0.0001) ? (m - log(sumExp) / k + uVolOffset) : 1e5;

          // Gently conform fluid to exact capsule rim while peeling off / settling in
          if (uClipStrength > 0.001 && uClipMold.z > 0.01 && uClipMold.w > 0.01) {
            float dMold = sdPill(p, uClipMold.xy, uClipMold.zw);
            float dClipped = smaxPoly(dMold, dFluid, 3.5);
            dFluid = mix(dFluid, dClipped, uClipStrength);
          }

          if (uExactBlend > 0.001 && uExactPill.z > 0.01 && uExactPill.w > 0.01) {
            float dExact = sdPill(p, uExactPill.xy, uExactPill.zw);
            d = mix(dFluid, dExact, uExactBlend);
          } else {
            d = dFluid;
          }
        }

        float mLiq = smoothstep(aa, -aa, d) * uLiquidAlpha;
        if (mLiq > 0.001) {
          float outA = mLiq + col.a * (1.0 - mLiq);
          vec3 outRgb = (uLiquidColor.rgb * mLiq + col.rgb * col.a * (1.0 - mLiq)) / max(outA, 0.0001);
          col = vec4(outRgb, outA);
        }
      }

      gl_FragColor = vec4(col.rgb * col.a, col.a);
    }
  `;

  const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));
  const lerp = (a, b, t) => a + (b - a) * t;
  const smootherstep = (e0, e1, x) => {
    const t = clamp((x - e0) / (e1 - e0), 0, 1);
    return t * t * t * (t * (t * 6 - 15) + 10);
  };
  const easeInOutSine = (t) => 0.5 - 0.5 * Math.cos(Math.PI * clamp(t, 0, 1));
  const easeInOutCubic = (t) => {
    const s = clamp(t, 0, 1);
    return s < 0.5 ? 4 * s * s * s : 1 - Math.pow(-2 * s + 2, 3) / 2;
  };
  const easeOutCubic = (t) => 1 - Math.pow(1 - clamp(t, 0, 1), 3);

  // Deterministic pseudo-random per particle so motion is organic yet repeatable
  function hash01(i, salt) {
    const x = Math.sin(i * 127.1 + salt * 311.7) * 43758.5453123;
    return x - Math.floor(x);
  }

  /**
   * Generate 24 arc-length-uniform fluid resting seats inside a rounded capsule (cx, cy, hw, hh).
   * Uniform perimeter spacing eliminates any scalloped top/bottom dents while peeling or settling.
   */
  function capsuleSeats(cap) {
    const seats = [];
    const { cx, cy, hw, hh } = cap;
    const flatHalf = Math.max(0, hw - hh);
    const rWall = Math.max(2, hh * 0.54);
    const straightLen = flatHalf * 2;
    const arcLen = Math.PI * rWall;
    const perim = 2 * straightLen + 2 * arcLen;

    // 16 outer perimeter droplets spaced uniformly by arc length
    const ringN = 16;
    for (let i = 0; i < ringN; i++) {
      let s = (i / ringN) * perim;
      let x = cx;
      let y = cy;
      if (s < straightLen) {
        // Top straight edge (left -> right)
        x = (cx - flatHalf) + s;
        y = cy - rWall;
      } else if ((s -= straightLen) < arcLen) {
        // Right semicircle (-PI/2 -> +PI/2)
        const a = -Math.PI * 0.5 + (s / arcLen) * Math.PI;
        x = (cx + flatHalf) + Math.cos(a) * rWall;
        y = cy + Math.sin(a) * rWall;
      } else if ((s -= arcLen) < straightLen) {
        // Bottom straight edge (right -> left)
        x = (cx + flatHalf) - s;
        y = cy + rWall;
      } else {
        // Left semicircle (+PI/2 -> +3PI/2)
        s -= straightLen;
        const a = Math.PI * 0.5 + (s / arcLen) * Math.PI;
        x = (cx - flatHalf) + Math.cos(a) * rWall;
        y = cy + Math.sin(a) * rWall;
      }
      seats.push({ x, y, r: hh * 0.30, ring: 1 });
    }

    // 8 inner core droplets evenly along the spine
    const coreN = DROP_COUNT - ringN;
    for (let j = 0; j < coreN; j++) {
      const u = coreN > 1 ? (j / (coreN - 1)) * 2 - 1 : 0;
      const span = Math.max(hh * 0.30, hw - hh * 0.65);
      seats.push({ x: cx + u * span, y: cy, r: hh * 0.32, ring: 0 });
    }
    return seats;
  }

  function compileShader(gl, type, src) {
    const sh = gl.createShader(type);
    gl.shaderSource(sh, src);
    gl.compileShader(sh);
    if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) {
      gl.deleteShader(sh);
      return null;
    }
    return sh;
  }

  function createWebGLRenderer(canvas) {
    const gl = canvas.getContext('webgl', {
      alpha: true,
      antialias: false,
      depth: false,
      stencil: false,
      premultipliedAlpha: true,
      powerPreference: 'high-performance'
    });
    if (!gl) return null;

    const vs = compileShader(gl, gl.VERTEX_SHADER, VERT_SRC);
    const fs = compileShader(gl, gl.FRAGMENT_SHADER, FRAG_SRC);
    if (!vs || !fs) return null;

    const prog = gl.createProgram();
    gl.attachShader(prog, vs);
    gl.attachShader(prog, fs);
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
      gl.deleteProgram(prog);
      return null;
    }

    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);

    const aPos = gl.getAttribLocation(prog, 'aPos');
    gl.enableVertexAttribArray(aPos);
    gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);

    const u = {
      size: gl.getUniformLocation(prog, 'uSize'),
      dpr: gl.getUniformLocation(prog, 'uDpr'),
      slotCount: gl.getUniformLocation(prog, 'uSlotCount'),
      slots: gl.getUniformLocation(prog, 'uSlots'),
      hoverIdx: gl.getUniformLocation(prog, 'uHoverIdx'),
      slotColor: gl.getUniformLocation(prog, 'uSlotColor'),
      hoverColor: gl.getUniformLocation(prog, 'uHoverColor'),
      liquidColor: gl.getUniformLocation(prog, 'uLiquidColor'),
      drops: gl.getUniformLocation(prog, 'uDrops'),
      expK: gl.getUniformLocation(prog, 'uExpK'),
      volOffset: gl.getUniformLocation(prog, 'uVolOffset'),
      exactPill: gl.getUniformLocation(prog, 'uExactPill'),
      exactBlend: gl.getUniformLocation(prog, 'uExactBlend'),
      clipMold: gl.getUniformLocation(prog, 'uClipMold'),
      clipStrength: gl.getUniformLocation(prog, 'uClipStrength'),
      liquidAlpha: gl.getUniformLocation(prog, 'uLiquidAlpha')
    };

    const slotArr = new Float32Array(MAX_SLOTS * 4);
    const dropArr = new Float32Array(DROP_COUNT * 3);

    return {
      draw(state) {
        const {
          width, height, dpr, slots, drawSlots, hoverIdx, colors,
          drops, expK, volOffset, exactPill, exactBlend, clipMold, clipStrength, liquidAlpha
        } = state;

        const pw = Math.max(1, Math.round(width * dpr));
        const ph = Math.max(1, Math.round(height * dpr));
        if (canvas.width !== pw || canvas.height !== ph) {
          canvas.width = pw;
          canvas.height = ph;
        }

        gl.viewport(0, 0, pw, ph);
        gl.clearColor(0, 0, 0, 0);
        gl.clear(gl.COLOR_BUFFER_BIT);
        gl.useProgram(prog);

        gl.uniform2f(u.size, width, height);
        gl.uniform1f(u.dpr, dpr);

        const count = drawSlots ? Math.min(slots.length, MAX_SLOTS) : 0;
        gl.uniform1i(u.slotCount, count);
        if (count > 0) {
          for (let i = 0; i < count; i++) {
            const s = slots[i];
            slotArr[i * 4] = s.cx;
            slotArr[i * 4 + 1] = s.cy;
            slotArr[i * 4 + 2] = s.hw;
            slotArr[i * 4 + 3] = s.hh;
          }
          gl.uniform4fv(u.slots, slotArr);
        }

        gl.uniform1i(u.hoverIdx, hoverIdx);
        gl.uniform4fv(u.slotColor, colors.slot);
        gl.uniform4fv(u.hoverColor, colors.hover);
        gl.uniform4fv(u.liquidColor, colors.liquid);

        for (let i = 0; i < DROP_COUNT; i++) {
          const d = drops[i];
          dropArr[i * 3] = d ? d.x : 0;
          dropArr[i * 3 + 1] = d ? d.y : 0;
          dropArr[i * 3 + 2] = d ? d.r : 0;
        }
        gl.uniform3fv(u.drops, dropArr);
        gl.uniform1f(u.expK, expK);
        gl.uniform1f(u.volOffset, volOffset || 0);
        gl.uniform4fv(u.exactPill, exactPill);
        gl.uniform1f(u.exactBlend, exactBlend);
        gl.uniform4fv(u.clipMold, clipMold);
        gl.uniform1f(u.clipStrength, clipStrength);
        gl.uniform1f(u.liquidAlpha, liquidAlpha);

        gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      },
      destroy() {
        gl.deleteBuffer(buf);
        gl.deleteProgram(prog);
        gl.deleteShader(vs);
        gl.deleteShader(fs);
      }
    };
  }

  function rgbaStr(c) {
    return `rgba(${Math.round(c[0] * 255)},${Math.round(c[1] * 255)},${Math.round(c[2] * 255)},${c[3]})`;
  }

  function roundPill2D(ctx, cx, cy, hw, hh) {
    if (hw <= 0.1 || hh <= 0.1) return;
    const r = Math.min(hw, hh);
    const x = cx - hw;
    const y = cy - hh;
    const w = hw * 2;
    const h = hh * 2;
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
    ctx.fill();
  }

  function createCanvas2DRenderer(canvas) {
    const ctx = canvas.getContext('2d');
    if (!ctx) return null;
    return {
      draw(state) {
        const { width, height, dpr, slots, drawSlots, hoverIdx, colors, drops, exactPill, exactBlend, liquidAlpha } = state;
        const pw = Math.max(1, Math.round(width * dpr));
        const ph = Math.max(1, Math.round(height * dpr));
        if (canvas.width !== pw || canvas.height !== ph) {
          canvas.width = pw;
          canvas.height = ph;
        }
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        ctx.clearRect(0, 0, width, height);

        if (drawSlots && colors.slot[3] > 0.001) {
          slots.forEach((s, i) => {
            ctx.fillStyle = rgbaStr(i === hoverIdx ? colors.hover : colors.slot);
            roundPill2D(ctx, s.cx, s.cy, s.hw, s.hh);
          });
        }
        if (liquidAlpha > 0.001) {
          ctx.save();
          ctx.globalAlpha = liquidAlpha;
          ctx.fillStyle = rgbaStr(colors.liquid);
          if (exactBlend >= 0.99 && exactPill[2] > 0.5) {
            roundPill2D(ctx, exactPill[0], exactPill[1], exactPill[2], exactPill[3]);
          } else {
            drops.forEach((d) => {
              if (d && d.r > 0.5) {
                ctx.beginPath();
                ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
                ctx.fill();
              }
            });
          }
          ctx.restore();
        }
      },
      destroy() {}
    };
  }

  function getThemeColors(drawSlots) {
    const dark = document.body.classList.contains('dark');
    if (dark) {
      return {
        slot: drawSlots ? [1, 1, 1, 0.12] : [0, 0, 0, 0],
        hover: drawSlots ? [1, 1, 1, 0.22] : [0, 0, 0, 0],
        liquid: [1, 1, 1, 1]
      };
    }
    return {
      slot: drawSlots ? [0, 0, 0, 0.06] : [0, 0, 0, 0],
      hover: drawSlots ? [0, 0, 0, 0.12] : [0, 0, 0, 0],
      liquid: drawSlots ? [0.02, 0.02, 0.02, 1] : [0.067, 0.067, 0.067, 1]
    };
  }

  const ZERO4 = [0, 0, 0, 0];

  function attachLiquidTabs(container, options = {}) {
    if (!container) return null;
    const itemSelector = options.itemSelector || 'button, a';
    const drawSlots = Boolean(options.drawSlots);
    const activeClass = options.activeClass || 'is-active';

    const canvas = document.createElement('canvas');
    canvas.className = 'liquid-pill-canvas';
    canvas.setAttribute('aria-hidden', 'true');
    container.prepend(canvas);
    container.classList.add('has-liquid-tabs');

    const renderer = createWebGLRenderer(canvas) || createCanvas2DRenderer(canvas);
    if (!renderer) {
      canvas.remove();
      container.classList.remove('has-liquid-tabs');
      return null;
    }

    let items = [];
    let slots = [];
    let width = 1;
    let height = 1;
    let activeIdx = -1;
    let hoverIdx = -1;
    let liquidAlpha = 0;
    let currentCapsule = null;
    let rafId = 0;

    // 24 live physical droplets with position, velocity, radius, and per-particle personality
    const particles = Array.from({ length: DROP_COUNT }, (_, i) => ({
      x: 0,
      y: 0,
      vx: 0,
      vy: 0,
      r: 0,
      vr: 0,
      // Smooth, coherent fluid personality (no noisy high-frequency bumps)
      stiffScale: 0.94 + hash01(i, 11) * 0.14,
      dampScale: 0.94 + hash01(i, 13) * 0.12,
      // Shared gentle fluid S-curve bias (coherent across stream, not alternating ±1)
      streamBias: Math.sin((i / DROP_COUNT) * Math.PI * 2) * 0.35,
      phase: (i / DROP_COUNT) * Math.PI * 2,
      rank01: 0,
      // Assigned per-transition seats & timing
      srcX: 0,
      srcY: 0,
      srcR: 0,
      dstX: 0,
      dstY: 0,
      dstR: 0,
      departDelay: 0,
      bloomDelay: 0,
      isTrailPearl: false
    }));

    let anim = null;
    let lastTime = 0;

    function measure() {
      items = [...container.querySelectorAll(itemSelector)];
      const cw = container.offsetWidth;
      const ch = container.offsetHeight;
      width = Math.max(1, cw + PAD * 2);
      height = Math.max(1, ch + PAD * 2);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;

      slots = items.map((el) => {
        const w = el.offsetWidth;
        const h = el.offsetHeight;
        return {
          cx: el.offsetLeft + w * 0.5 + PAD,
          cy: el.offsetTop + h * 0.5 + PAD,
          hw: w * 0.5,
          hh: h * 0.5
        };
      });

      if (activeIdx >= 0 && slots[activeIdx] && !anim) {
        currentCapsule = { ...slots[activeIdx] };
      }
    }

    function seatParticlesAt(cap) {
      if (!cap) return;
      const seats = capsuleSeats(cap);
      for (let i = 0; i < DROP_COUNT; i++) {
        const p = particles[i];
        const s = seats[i];
        p.x = p.srcX = p.dstX = s.x;
        p.y = p.srcY = p.dstY = s.y;
        p.r = p.srcR = p.dstR = s.r;
        p.vx = p.vy = p.vr = 0;
      }
    }

    function startTransition(fromCap, toCap, duration) {
      const hasFrom = Boolean(fromCap);
      const hasTo = Boolean(toCap);
      const dir = hasFrom && hasTo ? (toCap.cx >= fromCap.cx ? 1 : -1) : 1;
      const dist = hasFrom && hasTo ? Math.abs(toCap.cx - fromCap.cx) : 0;

      const srcSeats = hasFrom ? capsuleSeats(fromCap) : null;
      const dstSeats = hasTo ? capsuleSeats(toCap) : null;

      // Sort particle departure order naturally:
      // droplets closer to the exit side of Source A launch FIRST, far-side droplets peel in behind!
      const order = Array.from({ length: DROP_COUNT }, (_, i) => i);
      if (srcSeats) {
        order.sort((a, b) => (srcSeats[b].x - srcSeats[a].x) * dir);
      }

      // Pair source droplets with destination seats cleanly (preserve top/bottom & inner/outer flow)
      const dstOrder = Array.from({ length: DROP_COUNT }, (_, i) => i);
      if (dstSeats) {
        dstOrder.sort((a, b) => {
          // Core seats arrive & bloom slightly earlier than outer corners
          const da = Math.hypot((dstSeats[a].x - toCap.cx) / Math.max(toCap.hw, 1), (dstSeats[a].y - toCap.cy) / Math.max(toCap.hh, 1));
          const db = Math.hypot((dstSeats[b].x - toCap.cx) / Math.max(toCap.hw, 1), (dstSeats[b].y - toCap.cy) / Math.max(toCap.hh, 1));
          return da - db;
        });
      }

      const wasRunning = Boolean(anim);
      for (let rank = 0; rank < DROP_COUNT; rank++) {
        const pi = order[rank];
        const p = particles[pi];
        const rank01 = rank / (DROP_COUNT - 1);

        if (!wasRunning && srcSeats) {
          p.x = srcSeats[pi].x;
          p.y = srcSeats[pi].y;
          p.r = srcSeats[pi].r;
          p.vx = p.vy = p.vr = 0;
        } else if (!wasRunning && dstSeats) {
          // Entering from none (Home -> Work): start clustered right at target center!
          p.x = toCap.cx + (hash01(pi, 23) - 0.5) * 4;
          p.y = toCap.cy + (hash01(pi, 29) - 0.5) * 4;
          p.r = toCap.hh * 0.12;
          p.vx = p.vy = p.vr = 0;
        }

        p.srcX = p.x;
        p.srcY = p.y;
        p.srcR = p.r;

        if (dstSeats) {
          const di = dstOrder[rank];
          p.dstX = dstSeats[di].x;
          p.dstY = dstSeats[di].y;
          p.dstR = dstSeats[di].r;
        } else if (fromCap) {
          p.dstX = fromCap.cx;
          p.dstY = fromCap.cy;
          p.dstR = 0.01;
        }

        // Cohesive teardrop stream: stays 100% unbroken even across 4-pill jumps, with sleek tapered tail
        p.rank01 = rank01;
        const spreadScale = clamp(150 / Math.max(dist, 120), 0.38, 0.92);
        p.isTrailPearl = dist > 160 && rank === DROP_COUNT - 1;
        p.departDelay = p.isTrailPearl
          ? 0.095 * spreadScale + 0.032
          : rank01 * 0.088 * spreadScale;
        p.bloomDelay = rank01 * 0.06;
      }

      anim = {
        from: fromCap ? { ...fromCap } : null,
        to: toCap ? { ...toCap } : null,
        dir,
        dist,
        start: performance.now(),
        duration,
        fadeFrom: liquidAlpha,
        fadeTo: toCap ? 1 : 0
      };
      lastTime = anim.start;
    }

    function stepParticles(now) {
      const dtRaw = clamp((now - lastTime) / 1000, 0.001, 0.04);
      lastTime = now;

      const t = clamp((now - anim.start) / anim.duration, 0, 1);
      const { from, to, dir, dist } = anim;

      // Sub-step spring integration (2 substeps for rock-solid stability at 60Hz and 120Hz)
      const subSteps = 2;
      const dt = dtRaw / subSteps;

      for (let step = 0; step < subSteps; step++) {
        for (let i = 0; i < DROP_COUNT; i++) {
          const p = particles[i];
          let tx = p.dstX;
          let ty = p.dstY;
          let tr = p.dstR;
          let stiffness = 175 * p.stiffScale;
          let damping = 18.5 * p.dampScale;

          if (from && to) {
            const avgH = (from.hh + to.hh) * 0.5;
            // Per-droplet timeline across the 3 organic fluid acts:
            //  Act 1 (0.00 -> 0.26): Peel inward from Pill A perimeter toward Pill A center (聚合)
            //  Act 2 (0.18 + delay -> 0.58 + delay): Flow along slender undulating streamline to Pill B center (细丝流向中心)
            //  Act 3 (0.56 + bloom -> 1.00): Spring radially outward from Pill B center to fill all 4 walls (从中心向四周填满)
            const tGatherEnd = 0.25 + p.departDelay * 0.4;
            const tStreamStart = 0.14 + p.departDelay;
            const tStreamEnd = 0.56 + p.departDelay * 0.95;
            const tBloomStart = 0.54 + p.bloomDelay;

            // Act 1: glossy smooth inward gather toward Source Center (zero scalloped cloud bumps)
            const uGather = easeInOutCubic(clamp(t / Math.max(tGatherEnd, 0.01), 0, 1));
            const gatherX = lerp(p.srcX, from.cx + dir * from.hh * 0.10, uGather);
            const gatherY = lerp(p.srcY, from.cy, uGather);
            const gatherR = lerp(p.srcR, from.hh * 0.16, uGather);

            // Act 2: ONE cohesive, sleek, gently curving teardrop stream from Source Center -> Target Center
            const uStream = easeInOutSine(clamp((t - tStreamStart) / Math.max(tStreamEnd - tStreamStart, 0.01), 0, 1));
            const streamMid = Math.sin(uStream * Math.PI);
            const waveAmp = avgH * (0.08 + clamp(dist / 750, 0, 0.05));
            const flowCurveY = streamMid * Math.sin(uStream * Math.PI * 1.35) * waveAmp * dir;
            const streamX = lerp(gatherX, to.cx, uStream);
            const streamY = lerp(gatherY, to.cy, uStream) + flowCurveY;
            // Graceful teardrop profile: rounded droplet head -> sleek flowing waist -> fine tapering tail
            const headShape = Math.pow(1 - p.rank01, 1.6);
            const transitR = avgH * (p.isTrailPearl ? 0.11 : (0.12 + 0.14 * headShape)) * (1 - 0.12 * streamMid);
            const streamR = lerp(gatherR, transitR, smootherstep(0.0, 0.30, uStream));

            // Act 3: arrive cleanly at Target Center (to.cx, to.cy), then bloom smoothly outward to all 4 walls
            const uBloom = easeOutCubic(clamp((t - tBloomStart) / Math.max(0.90 - tBloomStart, 0.05), 0, 1));
            tx = lerp(streamX, p.dstX, uBloom);
            ty = lerp(streamY, p.dstY, uBloom);
            tr = lerp(streamR, p.dstR, smootherstep(0.0, 0.75, uBloom));

            // Smooth viscous spring feel
            if (t < tBloomStart) {
              stiffness = 150 * p.stiffScale;
              damping = 17.5 * p.dampScale;
            } else {
              stiffness = 185 * p.stiffScale;
              damping = 18.5 * p.dampScale;
            }
          } else if (to) {
            // Bloom outward from center (Home -> Work)
            const u = easeOutCubic(clamp((t - p.bloomDelay * 0.6) / 0.85, 0, 1));
            tx = lerp(to.cx, p.dstX, u);
            ty = lerp(to.cy, p.dstY, u);
            tr = lerp(to.hh * 0.15, p.dstR, u);
            stiffness = 210 * p.stiffScale;
            damping = 19 * p.dampScale;
          } else if (from) {
            // Gather inward & dissolve (Work -> Home)
            const u = easeInOutCubic(t);
            tx = lerp(p.srcX, from.cx, u);
            ty = lerp(p.srcY, from.cy, u);
            tr = lerp(p.srcR, 0.01, u);
            stiffness = 180 * p.stiffScale;
            damping = 20 * p.dampScale;
          }

          // Real Hooke's-law spring-damper integration
          const ax = (tx - p.x) * stiffness - p.vx * damping;
          const ay = (ty - p.y) * stiffness - p.vy * damping;
          const ar = (tr - p.r) * (stiffness * 1.1) - p.vr * (damping * 1.05);

          p.vx += ax * dt;
          p.vy += ay * dt;
          p.vr += ar * dt;

          p.x += p.vx * dt;
          p.y += p.vy * dt;
          p.r = Math.max(0.01, p.r + p.vr * dt);
        }
      }

      return t;
    }

    function drawFrame(now) {
      rafId = 0;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const colors = getThemeColors(drawSlots);

      let exactPill = ZERO4;
      let exactBlend = 1;
      let clipMold = ZERO4;
      let clipStrength = 0;
      let expK = 0.25;
      let volOffset = 0;

      if (anim) {
        const t = stepParticles(now);
        liquidAlpha = lerp(anim.fadeFrom, anim.fadeTo, smootherstep(0, 0.22, t));

        const refH = ((anim.from ? anim.from.hh : 0) + (anim.to ? anim.to.hh : 0)) / ((anim.from ? 1 : 0) + (anim.to ? 1 : 0)) || 24;
        // Smooth cohesive surface tension; apply gentle volume normalization ONLY while clustered mid-stream
        // (0 during gather & radial fill so perimeter never splits, ~7-8px mid-flight for a sleek ~24px teardrop!)
        const flowBell = Math.sin(clamp(t / 0.96, 0, 1) * Math.PI);
        const clusterBell = smootherstep(0.18, 0.36, t) * (1 - smootherstep(0.62, 0.80, t));
        expK = (4.2 / Math.max(refH, 12)) * lerp(1.14, 0.82, flowBell);
        volOffset = (Math.log(lerp(1.0, 3.35, clusterBell)) / Math.max(expK, 0.05));

        if (anim.from && anim.to) {
          if (t < 0.16) {
            // Seamless handoff from exact Source Pill -> glossy liquid gathering inward
            exactPill = [anim.from.cx, anim.from.cy, anim.from.hw, anim.from.hh];
            exactBlend = 1 - smootherstep(0.0, 0.12, t);
            clipMold = exactPill;
            clipStrength = 1 - smootherstep(0.08, 0.16, t);
          } else if (t > 0.76) {
            // Seamless glossy settle from expanding liquid pool -> exact Target Pill
            exactPill = [anim.to.cx, anim.to.cy, anim.to.hw, anim.to.hh];
            clipMold = exactPill;
            clipStrength = smootherstep(0.74, 0.88, t);
            exactBlend = smootherstep(0.84, 1.0, t);
          } else {
            exactBlend = 0;
            clipStrength = 0;
          }
          // Track visual center for smooth mid-flight interruption
          const u = easeInOutSine(t);
          currentCapsule = {
            cx: lerp(anim.from.cx, anim.to.cx, u),
            cy: lerp(anim.from.cy, anim.to.cy, u),
            hw: lerp(anim.from.hw, anim.to.hw, u),
            hh: lerp(anim.from.hh, anim.to.hh, u)
          };
        } else if (anim.to) {
          exactPill = [anim.to.cx, anim.to.cy, anim.to.hw, anim.to.hh];
          clipMold = exactPill;
          clipStrength = smootherstep(0.55, 0.85, t);
          exactBlend = smootherstep(0.78, 1.0, t);
          currentCapsule = { ...anim.to };
        } else if (anim.from) {
          exactPill = [anim.from.cx, anim.from.cy, anim.from.hw, anim.from.hh];
          exactBlend = 1 - smootherstep(0.0, 0.18, t);
          liquidAlpha = 1 - smootherstep(0.25, 1.0, t);
        }

        if (t < 1) {
          rafId = requestAnimationFrame(drawFrame);
        } else {
          if (anim.to) {
            currentCapsule = { ...anim.to };
            seatParticlesAt(currentCapsule);
            liquidAlpha = 1;
            exactPill = [currentCapsule.cx, currentCapsule.cy, currentCapsule.hw, currentCapsule.hh];
            exactBlend = 1;
          } else {
            currentCapsule = null;
            liquidAlpha = 0;
            exactPill = ZERO4;
            exactBlend = 1;
          }
          anim = null;
        }
      } else if (currentCapsule && liquidAlpha > 0.001) {
        exactPill = [currentCapsule.cx, currentCapsule.cy, currentCapsule.hw, currentCapsule.hh];
        exactBlend = 1;
      }

      renderer.draw({
        width,
        height,
        dpr,
        slots,
        drawSlots,
        hoverIdx,
        colors,
        drops: particles,
        expK,
        volOffset,
        exactPill,
        exactBlend,
        clipMold,
        clipStrength,
        liquidAlpha
      });
    }

    function scheduleDraw() {
      if (!rafId) rafId = requestAnimationFrame(drawFrame);
    }

    function setActive(elOrIndex, { animate = true } = {}) {
      measure();
      const nextIdx = typeof elOrIndex === 'number' ? elOrIndex : items.indexOf(elOrIndex);
      const nextSlot = nextIdx >= 0 ? slots[nextIdx] : null;
      const prevIdx = activeIdx;
      activeIdx = nextIdx;

      if (!animate || reducedMotion.matches) {
        anim = null;
        if (nextSlot) {
          currentCapsule = { ...nextSlot };
          seatParticlesAt(currentCapsule);
          liquidAlpha = 1;
        } else {
          currentCapsule = null;
          liquidAlpha = 0;
        }
        drawFrame(performance.now());
        return;
      }

      if (nextIdx === prevIdx && !anim) {
        if (nextSlot) {
          currentCapsule = { ...nextSlot };
          seatParticlesAt(currentCapsule);
          liquidAlpha = 1;
        }
        scheduleDraw();
        return;
      }

      const fromCapsule = currentCapsule ? { ...currentCapsule } : null;
      const dist = fromCapsule && nextSlot ? Math.abs(nextSlot.cx - fromCapsule.cx) : 0;
      // Silky unhurried fluid cadence: ~920ms adjacent, up to ~1220ms across 4 pills
      const duration = fromCapsule && nextSlot
        ? (drawSlots ? clamp(860 + dist * 0.56, 920, 1240) : clamp(760 + dist * 0.52, 800, 1020))
        : 500;

      startTransition(fromCapsule, nextSlot, duration);
      scheduleDraw();
    }

    function sync({ animate = false } = {}) {
      measure();
      const activeEl = container.querySelector(`.${activeClass}`);
      setActive(activeEl, { animate });
    }

    function onPointerMove(e) {
      if (!drawSlots || e.pointerType === 'touch') return;
      const target = e.target.closest(itemSelector);
      const idx = target ? items.indexOf(target) : -1;
      if (idx !== hoverIdx) {
        hoverIdx = idx;
        scheduleDraw();
      }
    }
    function onPointerLeave() {
      if (hoverIdx !== -1) {
        hoverIdx = -1;
        scheduleDraw();
      }
    }
    container.addEventListener('pointermove', onPointerMove);
    container.addEventListener('pointerleave', onPointerLeave);

    const onTheme = () => scheduleDraw();
    window.addEventListener('portfolio-theme-change', onTheme);

    const ro = new ResizeObserver(() => {
      measure();
      if (!anim && activeIdx >= 0 && slots[activeIdx]) {
        currentCapsule = { ...slots[activeIdx] };
        seatParticlesAt(currentCapsule);
      }
      scheduleDraw();
    });
    ro.observe(container);
    container.querySelectorAll(itemSelector).forEach((el) => ro.observe(el));

    sync({ animate: false });

    return {
      setActive,
      sync,
      destroy() {
        if (rafId) cancelAnimationFrame(rafId);
        ro.disconnect();
        container.removeEventListener('pointermove', onPointerMove);
        container.removeEventListener('pointerleave', onPointerLeave);
        window.removeEventListener('portfolio-theme-change', onTheme);
        renderer.destroy();
        canvas.remove();
        container.classList.remove('has-liquid-tabs');
      }
    };
  }

  window.attachLiquidTabs = attachLiquidTabs;
})();
