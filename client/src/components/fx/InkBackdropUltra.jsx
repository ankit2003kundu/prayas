import React, { useEffect, useRef } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";

/**
 * InkLinesBackdrop — ultra premium abstract line background (NO circles, NO static mode)
 * - Canvas: flowing "ink ribbons" + topographic threads + kinetic dashed strokes
 * - Scroll-driven: phase shift, parallax drift, dash speed, subtle intensity lift
 * - Framer Motion: SVG line layer reacts to scroll for extra "editorial" feel
 */
export default function InkLinesBackdrop({
  className = "",
  opacity = 0.9,
  density = 1.15, // 0.8..1.6
  ink = "0,0,0",
}) {
  const canvasRef = useRef(null);
  const rafRef = useRef(0);
  const reduceMotion = useReducedMotion();

  // Framer Motion scroll layer (very light, just for “scroll drama”)
  const { scrollYProgress } = useScroll();
  const svgY = useTransform(scrollYProgress, [0, 1], [0, -60]);
  const svgOpacity = useTransform(
    scrollYProgress,
    [0, 0.25, 1],
    [0.18, 0.28, 0.22]
  );

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d", { alpha: true, desynchronized: true });
    if (!ctx) return;

    const mql = window.matchMedia("(prefers-reduced-motion: reduce)");
    const prefersReduced = () => !!mql.matches || !!reduceMotion;

    let dpr = Math.max(1, Math.min(2, window.devicePixelRatio || 1));
    let w = 0,
      h = 0;

    // smooth scroll driver
    const sc = { y: window.scrollY || 0, ty: window.scrollY || 0 };

    // utils
    const rand = (a, b) => a + Math.random() * (b - a);
    const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

    // fast noise
    const fract = (x) => x - Math.floor(x);
    const hash2 = (x, y) =>
      fract(Math.sin(x * 127.1 + y * 311.7) * 43758.5453123);
    const smooth = (t) => t * t * (3 - 2 * t);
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

    // ribbon model (no circles, only long lines)
    let ribbons = [];
    let threads = [];
    let scratches = [];

    const build = () => {
      const area = w * h;
      const base = (area / 150000) * density;

      const ribbonCount = clamp(Math.floor(base * 6), 6, 18);
      const threadCount = clamp(Math.floor(base * 24), 24, 70);
      const scratchCount = clamp(Math.floor(base * 14), 10, 42);

      ribbons = Array.from({ length: ribbonCount }).map(() => ({
        y: rand(h * 0.08, h * 0.92),
        amp: rand(14, 46),
        freq: rand(0.0012, 0.0026),
        speed: rand(0.00065, 0.00125),
        wob: rand(0.002, 0.006),
        lw: rand(1.2, 2.6),
        a: rand(0.05, 0.12),
        phase: rand(0, 1000),
      }));

      threads = Array.from({ length: threadCount }).map(() => ({
        y: rand(0, h),
        amp: rand(5, 18),
        freq: rand(0.0022, 0.0045),
        speed: rand(0.00045, 0.00095),
        lw: rand(0.8, 1.4),
        a: rand(0.02, 0.06),
        phase: rand(0, 1000),
      }));

      scratches = Array.from({ length: scratchCount }).map(() => ({
        x: rand(-w * 0.2, w * 1.2),
        y: rand(-h * 0.2, h * 1.2),
        ang: rand(-0.9, 0.9),
        len: rand(w * 0.22, w * 0.55),
        dash: rand(10, 26),
        gap: rand(10, 30),
        lw: rand(0.8, 1.8),
        a: rand(0.02, 0.06),
        drift: rand(-0.1, 0.1),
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
      build();
    };

    const onScroll = () => {
      sc.ty = window.scrollY || 0;
    };

    // perf pauses
    let running = false;
    let last = performance.now();
    let t = 0;

    const clear = () => {
      ctx.clearRect(0, 0, w, h);
    };

    const strokeGradient = (alpha) => {
      const g = ctx.createLinearGradient(0, 0, w, 0);
      g.addColorStop(0, `rgba(${ink},0)`);
      g.addColorStop(0.12, `rgba(${ink},${alpha})`);
      g.addColorStop(0.88, `rgba(${ink},${alpha})`);
      g.addColorStop(1, `rgba(${ink},0)`);
      return g;
    };

    const drawRibbon = (r, scrollPhase, intensity, time) => {
      const g = strokeGradient(r.a * intensity);
      ctx.strokeStyle = g;
      ctx.lineWidth = r.lw;

      // subtle dash movement that accelerates with scroll
      const dashLen = 26 + r.lw * 8;
      ctx.setLineDash([dashLen, dashLen * 0.9]);
      ctx.lineDashOffset = -(time * 0.08 + scrollPhase * 18);

      ctx.beginPath();
      const steps = Math.max(120, Math.floor(w / 8));
      for (let i = 0; i <= steps; i++) {
        const x = (i / steps) * w;
        const n = noise2(x * 0.006 + r.phase, r.y * 0.003 + time * r.wob);
        const wave =
          Math.sin(x * r.freq + time * (0.8 + r.speed) + scrollPhase * 6.0) *
          r.amp *
          (0.55 + n);
        const y = r.y + wave;
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();
      ctx.setLineDash([]);
    };

    const drawThread = (tr, scrollPhase, intensity, time) => {
      ctx.strokeStyle = `rgba(${ink},${tr.a * intensity})`;
      ctx.lineWidth = tr.lw;

      ctx.beginPath();
      const steps = Math.max(90, Math.floor(w / 10));
      for (let i = 0; i <= steps; i++) {
        const x = (i / steps) * w;
        const n = noise2(x * 0.01 + tr.phase, tr.y * 0.004 + time * 0.001);
        const y =
          tr.y +
          Math.sin(x * tr.freq + time * tr.speed + scrollPhase * 9.0) *
            tr.amp *
            (0.8 + n);
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();
    };

    const drawScratch = (s, scrollPhase, intensity, time) => {
      const ca = Math.cos(s.ang);
      const sa = Math.sin(s.ang);

      const dx = ca * s.len;
      const dy = sa * s.len;

      // scroll-driven drift (feels “attached” to the page)
      const drift = (scrollPhase * 240 + time * s.drift) % (w * 0.6);

      const x1 = s.x - dx * 0.5 + drift;
      const y1 = s.y - dy * 0.5;
      const x2 = s.x + dx * 0.5 + drift;
      const y2 = s.y + dy * 0.5;

      ctx.strokeStyle = `rgba(${ink},${s.a * intensity})`;
      ctx.lineWidth = s.lw;
      ctx.setLineDash([s.dash, s.gap]);
      ctx.lineDashOffset = -(time * 0.18 + scrollPhase * 220);

      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.lineTo(x2, y2);
      ctx.stroke();

      ctx.setLineDash([]);
    };

    const step = (now) => {
      const dt = Math.min(34, now - last);
      last = now;
      t += dt;

      // smooth scroll
      sc.y += (sc.ty - sc.y) * 0.1;

      // scroll phase is the main “engine”
      const scrollPhase = (sc.y || 0) * 0.00055;
      const time = t * 0.001;

      // intensity breathing with scroll (subtle)
      const intensity = 0.92 + 0.18 * Math.sin(scrollPhase * 1.4);

      clear();

      // draw order: threads -> ribbons -> scratches
      for (const tr of threads) drawThread(tr, scrollPhase, intensity, time);
      for (const r of ribbons) drawRibbon(r, scrollPhase, intensity, time);
      for (const s of scratches) drawScratch(s, scrollPhase, intensity, time);

      // micro-grain (not static, changes each frame)
      for (let i = 0; i < 120; i++) {
        ctx.fillStyle = `rgba(${ink},${rand(0.002, 0.009)})`;
        ctx.fillRect(rand(0, w), rand(0, h), 1, 1);
      }

      if (running) rafRef.current = requestAnimationFrame(step);
    };

    const start = () => {
      if (prefersReduced()) {
        // accessibility: stop animations (user asked no static mode, but reduced-motion must win)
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

    // offscreen pause
    const io = new IntersectionObserver(
      (entries) => (entries?.[0]?.isIntersecting ? start() : stop()),
      { threshold: 0.01 }
    );
    io.observe(canvas);

    // init
    resize();
    start();

    window.addEventListener("resize", resize, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    document.addEventListener("visibilitychange", onVis);
    mql.addEventListener?.("change", onVis);

    return () => {
      stop();
      io.disconnect();
      window.removeEventListener("resize", resize);
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("visibilitychange", onVis);
      mql.removeEventListener?.("change", onVis);
    };
  }, [density, ink, reduceMotion]);

  return (
    <div
      aria-hidden="true"
      className={[
        "pointer-events-none absolute inset-0 -z-10 overflow-hidden",
        className,
      ].join(" ")}
      style={{ opacity }}
    >
      {/* Canvas layer (abstract lines) */}
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />

      {/* Framer Motion SVG line layer (scroll-reactive) */}
      <motion.div
        className="absolute inset-0"
        style={{ y: svgY, opacity: svgOpacity }}
      >
        <motion.svg
          className="absolute inset-0 h-full w-full"
          viewBox="0 0 1200 700"
          preserveAspectRatio="none"
        >
          <defs>
            <linearGradient id="inkLineFade" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor={`rgba(${ink},0)`} />
              <stop offset="18%" stopColor={`rgba(${ink},0.12)`} />
              <stop offset="82%" stopColor={`rgba(${ink},0.12)`} />
              <stop offset="100%" stopColor={`rgba(${ink},0)`} />
            </linearGradient>
          </defs>

          {/* long editorial strokes */}
          <motion.path
            d="M-80,120 C120,60 320,170 520,110 C720,50 880,180 1060,120 C1160,86 1260,78 1320,94"
            fill="none"
            stroke="url(#inkLineFade)"
            strokeWidth="2"
            strokeLinecap="round"
            strokeDasharray="12 16"
            animate={reduceMotion ? {} : { strokeDashoffset: [0, -520] }}
            transition={
              reduceMotion
                ? {}
                : { duration: 14, repeat: Infinity, ease: "linear" }
            }
          />

          <motion.path
            d="M-120,520 C160,620 380,420 590,520 C790,616 940,430 1120,520 C1220,570 1300,612 1380,600"
            fill="none"
            stroke={`rgba(${ink},0.08)`}
            strokeWidth="2"
            strokeLinecap="round"
            strokeDasharray="10 18"
            animate={reduceMotion ? {} : { strokeDashoffset: [0, 560] }}
            transition={
              reduceMotion
                ? {}
                : { duration: 16, repeat: Infinity, ease: "linear" }
            }
          />

          {/* thin “map” contour accents */}
          <motion.path
            d="M-60,300 C120,240 260,340 440,300 C620,260 760,340 940,300 C1080,268 1180,280 1260,292"
            fill="none"
            stroke={`rgba(${ink},0.06)`}
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeDasharray="6 14"
            animate={reduceMotion ? {} : { strokeDashoffset: [0, -420] }}
            transition={
              reduceMotion
                ? {}
                : { duration: 18, repeat: Infinity, ease: "linear" }
            }
          />
        </motion.svg>
      </motion.div>

      {/* subtle editorial vignette (no blobs, no circles) */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(0,0,0,0.00)_0%,rgba(0,0,0,0.035)_70%,rgba(0,0,0,0.055)_100%)]" />
    </div>
  );
}
