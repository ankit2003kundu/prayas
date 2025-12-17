import React, { useEffect, useMemo, useRef } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";

/**
 * AURORA INK BACKDROP (World-class, no circles)
 * - Canvas: evolving calligraphy ribbons + editorial hatch lines
 * - Scroll effects: velocity -> dash speed + ribbon tension + parallax pull
 * - SVG overlay: ultra-thin “ink grid” strokes moving with scroll
 * - Performance: DPR clamp, visibility pause, offscreen pause
 */
export default function AuroraInkBackdrop({
  className = "",
  opacity = 0.95,
  ink = "0,0,0", // RGB string
  density = 1.15, // 0.8..1.6
}) {
  const canvasRef = useRef(null);
  const rafRef = useRef(0);
  const ioRef = useRef(null);
  const reduceMotion = useReducedMotion();

  // scroll-driven overlay motion (nice drama, cheap cost)
  const { scrollYProgress } = useScroll();
  const overlayY = useTransform(scrollYProgress, [0, 1], [0, -120]);
  const overlayOpacity = useTransform(
    scrollYProgress,
    [0, 0.2, 1],
    [0.16, 0.28, 0.22]
  );

  // deterministic seeds per mount
  const seeds = useMemo(
    () => Array.from({ length: 8 }, (_, i) => 1000 + i * 97.13),
    []
  );

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d", { alpha: true, desynchronized: true });
    if (!ctx) return;

    const mql = window.matchMedia("(prefers-reduced-motion: reduce)");
    const prefersReduced = () => !!reduceMotion || !!mql.matches;

    let dpr = Math.max(1, Math.min(2, window.devicePixelRatio || 1));
    let w = 0,
      h = 0;

    // scroll + velocity
    const sc = { y: window.scrollY || 0, ty: window.scrollY || 0, v: 0, pv: 0 };

    // pointer (subtle “ink follows you”)
    const pt = { x: 0, y: 0, tx: 0, ty: 0, active: false };

    // ---- utils ----
    const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
    const rand = (a, b) => a + Math.random() * (b - a);
    const fract = (x) => x - Math.floor(x);
    const hash2 = (x, y) =>
      fract(Math.sin(x * 127.1 + y * 311.7) * 43758.5453123);
    const smooth = (t) => t * t * (3 - 2 * t);

    // smooth value noise
    const noise2 = (x, y) => {
      const xi = Math.floor(x),
        yi = Math.floor(y);
      const xf = x - xi,
        yf = y - yi;
      const n00 = hash2(xi, yi);
      const n10 = hash2(xi + 1, yi);
      const n01 = hash2(xi, yi + 1);
      const n11 = hash2(xi + 1, yi + 1);
      const u = smooth(xf),
        v = smooth(yf);
      const x1 = n00 + u * (n10 - n00);
      const x2 = n01 + u * (n11 - n01);
      return x1 + v * (x2 - x1);
    };

    // “curl-ish” direction field
    const flow = (x, y, t, s) => {
      const k = 0.0021;
      const n1 = noise2(x * k + t * 0.00012 + s, y * k);
      const n2 = noise2(x * k, y * k + t * 0.00012 + s);
      const a = (n1 - n2) * Math.PI * 6.0;
      return { x: Math.cos(a), y: Math.sin(a) };
    };

    // ribbons (calligraphy strokes across screen)
    let ribbons = [];
    let hatch = [];

    const build = () => {
      const area = w * h;
      const base = (area / 180000) * density;

      const ribbonCount = clamp(Math.floor(base * 8), 8, 20);
      const hatchCount = clamp(Math.floor(base * 34), 24, 90);

      ribbons = Array.from({ length: ribbonCount }).map((_, i) => ({
        seed: seeds[i % seeds.length] + i * 13.7,
        y0: rand(h * 0.08, h * 0.92),
        amp: rand(28, 74),
        width: rand(1.1, 2.3),
        alpha: rand(0.05, 0.13),
        tight: rand(0.6, 1.15),
        drift: rand(-0.7, 0.7),
      }));

      hatch = Array.from({ length: hatchCount }).map(() => ({
        y: rand(-h * 0.2, h * 1.2),
        a: rand(0.014, 0.04),
        lw: rand(0.8, 1.3),
        f: rand(0.0032, 0.0062),
        s: rand(0.00035, 0.0009),
        phase: rand(0, 1000),
      }));
    };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      w = Math.max(1, Math.floor(rect.width));
      h = Math.max(1, Math.floor(rect.height));
      dpr = Math.max(1, Math.min(2, window.devicePixelRatio || 1));
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      pt.tx = w * 0.5;
      pt.ty = h * 0.35;

      build();
    };

    const clear = () => ctx.clearRect(0, 0, w, h);

    const gradStroke = (a) => {
      const g = ctx.createLinearGradient(0, 0, w, 0);
      g.addColorStop(0, `rgba(${ink},0)`);
      g.addColorStop(0.12, `rgba(${ink},${a})`);
      g.addColorStop(0.88, `rgba(${ink},${a})`);
      g.addColorStop(1, `rgba(${ink},0)`);
      return g;
    };

    // draw one ribbon as a thick polyline (ink ribbon)
    const drawRibbon = (r, t, scrollPhase, velBoost, px, py) => {
      const steps = Math.max(140, Math.floor(w / 7));
      const baseA = r.alpha * (0.92 + velBoost * 0.35);
      ctx.strokeStyle = gradStroke(baseA);

      // scroll velocity tightens ribbons (feels cinematic)
      const tension = r.tight + velBoost * 0.55;

      // dash speed reacts to scroll
      const dash = 18 + tension * 10;
      ctx.setLineDash([dash, dash * 1.1]);
      ctx.lineDashOffset = -(t * (0.35 + velBoost * 1.2) + scrollPhase * 80);

      ctx.lineWidth = r.width + velBoost * 1.0;
      ctx.lineCap = "round";
      ctx.lineJoin = "round";

      ctx.beginPath();

      // pointer subtle pull
      const pullX = (px - w * 0.5) * 0.02;
      const pullY = (py - h * 0.5) * 0.02;

      for (let i = 0; i <= steps; i++) {
        const x = (i / steps) * w;

        // combine flow + sine + noise to get “calligraphy”
        const f = flow(x, r.y0, t * 1000, r.seed);
        const n = noise2(x * 0.006 + r.seed, r.y0 * 0.004 + t * 0.09);
        const wave =
          Math.sin(
            x * 0.0022 * tension +
              t * (0.9 + r.drift) +
              scrollPhase * (6.0 + tension)
          ) *
          r.amp *
          (0.65 + n);

        const y =
          r.y0 +
          wave +
          f.y * 14 * tension +
          pullY +
          Math.sin((x + r.seed) * 0.0013 + t * 0.7) * 10 * (0.4 + velBoost);

        const xx = x + f.x * 10 * tension + pullX;

        if (i === 0) ctx.moveTo(xx, y);
        else ctx.lineTo(xx, y);
      }

      ctx.stroke();
      ctx.setLineDash([]);
    };

    // editorial hatch lines (super thin, adds “premium print” vibe)
    const drawHatch = (hline, t, scrollPhase, velBoost) => {
      ctx.strokeStyle = `rgba(${ink},${hline.a * (0.85 + velBoost * 0.45)})`;
      ctx.lineWidth = hline.lw;

      const steps = Math.max(90, Math.floor(w / 10));
      ctx.beginPath();

      for (let i = 0; i <= steps; i++) {
        const x = (i / steps) * w;
        const n = noise2(x * 0.01 + hline.phase, hline.y * 0.004 + t * 0.2);
        const y =
          hline.y +
          Math.sin(x * hline.f + t * (0.9 + hline.s) + scrollPhase * 10.0) *
            (6 + n * 10) +
          (n - 0.5) * (10 + velBoost * 16);

        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }

      ctx.stroke();
    };

    // animated grain (not static)
    const drawGrain = () => {
      for (let i = 0; i < 140; i++) {
        ctx.fillStyle = `rgba(${ink},${rand(0.002, 0.01)})`;
        ctx.fillRect(rand(0, w), rand(0, h), 1, 1);
      }
    };

    // runtime controls
    let running = false;
    let last = performance.now();
    let tt = 0;

    const step = (now) => {
      const dt = Math.min(34, now - last);
      last = now;
      tt += dt;

      // smooth scroll
      sc.y += (sc.ty - sc.y) * 0.12;

      // velocity (smoothed)
      const rawV = (sc.ty - sc.y) * 0.08;
      sc.v += (rawV - sc.v) * 0.14;
      sc.pv += (Math.abs(sc.v) - sc.pv) * 0.1;

      // pointer easing
      pt.x += (pt.tx - pt.x) * 0.12;
      pt.y += (pt.ty - pt.y) * 0.12;

      const t = tt * 0.001;
      const scrollPhase = (sc.y || 0) * 0.0006;

      // velocity boost normalized
      const velBoost = clamp(sc.pv * 0.03, 0, 1.2);

      clear();

      // draw order: hatch (base) -> ribbons (hero)
      for (const hl of hatch) drawHatch(hl, t, scrollPhase, velBoost);
      for (const r of ribbons)
        drawRibbon(r, t, scrollPhase, velBoost, pt.x, pt.y);

      drawGrain();

      if (running) rafRef.current = requestAnimationFrame(step);
    };

    const start = () => {
      // reduced-motion must win: keep it off (no static mode requested; we respect user preference)
      if (prefersReduced()) {
        running = false;
        cancelAnimationFrame(rafRef.current);
        clear();
        return;
      }
      if (!running) {
        running = true;
        last = performance.now();
        rafRef.current = requestAnimationFrame(step);
      }
    };

    const stop = () => {
      running = false;
      cancelAnimationFrame(rafRef.current);
    };

    const onVis = () => (document.hidden ? stop() : start());
    const onScroll = () => (sc.ty = window.scrollY || 0);

    const onMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      pt.tx = e.clientX - rect.left;
      pt.ty = e.clientY - rect.top;
      pt.active = true;
    };

    const onLeave = () => {
      pt.active = false;
      pt.tx = w * 0.5;
      pt.ty = h * 0.35;
    };

    // offscreen pause
    ioRef.current = new IntersectionObserver(
      (entries) => (entries?.[0]?.isIntersecting ? start() : stop()),
      { threshold: 0.01 }
    );
    ioRef.current.observe(canvas);

    resize();
    start();

    window.addEventListener("resize", resize, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerleave", onLeave, { passive: true });
    document.addEventListener("visibilitychange", onVis);
    mql.addEventListener?.("change", onVis);

    return () => {
      stop();
      ioRef.current?.disconnect?.();
      window.removeEventListener("resize", resize);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerleave", onLeave);
      document.removeEventListener("visibilitychange", onVis);
      mql.removeEventListener?.("change", onVis);
    };
  }, [density, ink, reduceMotion, seeds]);

  return (
    <div
      aria-hidden="true"
      className={[
        "pointer-events-none absolute inset-0 -z-10 overflow-hidden",
        className,
      ].join(" ")}
      style={{ opacity }}
    >
      {/* Canvas: living calligraphy */}
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />

      {/* Framer Motion overlay: editorial stroke lattice (scroll reactive) */}
      <motion.div
        className="absolute inset-0"
        style={{ y: overlayY, opacity: overlayOpacity }}
      >
        <motion.svg
          className="absolute inset-0 h-full w-full"
          viewBox="0 0 1200 700"
          preserveAspectRatio="none"
        >
          <defs>
            <linearGradient id="inkFade" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor={`rgba(${ink},0)`} />
              <stop offset="18%" stopColor={`rgba(${ink},0.12)`} />
              <stop offset="82%" stopColor={`rgba(${ink},0.12)`} />
              <stop offset="100%" stopColor={`rgba(${ink},0)`} />
            </linearGradient>
          </defs>

          {/* long kinetic strokes */}
          <motion.path
            d="M-120,130 C150,40 420,210 660,110 C880,22 1020,190 1210,116 C1320,76 1390,70 1460,90"
            fill="none"
            stroke="url(#inkFade)"
            strokeWidth="2"
            strokeLinecap="round"
            strokeDasharray="12 18"
            animate={reduceMotion ? {} : { strokeDashoffset: [0, -720] }}
            transition={
              reduceMotion
                ? {}
                : { duration: 12, repeat: Infinity, ease: "linear" }
            }
          />
          <motion.path
            d="M-160,560 C140,680 420,420 680,560 C920,690 1100,450 1320,560 C1440,620 1500,660 1600,640"
            fill="none"
            stroke={`rgba(${ink},0.08)`}
            strokeWidth="2"
            strokeLinecap="round"
            strokeDasharray="10 20"
            animate={reduceMotion ? {} : { strokeDashoffset: [0, 820] }}
            transition={
              reduceMotion
                ? {}
                : { duration: 14, repeat: Infinity, ease: "linear" }
            }
          />

          {/* ultra-thin lattice */}
          {Array.from({ length: 10 }).map((_, i) => (
            <motion.path
              key={i}
              d={`M-120,${160 + i * 44} C180,${130 + i * 44} 460,${
                190 + i * 44
              } 760,${150 + i * 44} C980,${120 + i * 44} 1140,${
                190 + i * 44
              } 1400,${150 + i * 44}`}
              fill="none"
              stroke={`rgba(${ink},0.04)`}
              strokeWidth="1.2"
              strokeLinecap="round"
              strokeDasharray="6 18"
              animate={
                reduceMotion
                  ? {}
                  : { strokeDashoffset: [0, i % 2 ? 520 : -520] }
              }
              transition={
                reduceMotion
                  ? {}
                  : { duration: 18 + i, repeat: Infinity, ease: "linear" }
              }
            />
          ))}
        </motion.svg>
      </motion.div>

      {/* crisp vignette to make foreground content feel “designed” */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(0,0,0,0.00)_0%,rgba(0,0,0,0.035)_70%,rgba(0,0,0,0.06)_100%)]" />
    </div>
  );
}
