import React, { useEffect, useRef } from "react";

export default function InkParticles() {
  const canvasRef = useRef(null);
  const rafRef = useRef(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    const mql = window.matchMedia("(prefers-reduced-motion: reduce)");
    const prefersReduced = () => !!mql.matches;

    let dpr = Math.max(1, Math.min(2, window.devicePixelRatio || 1));
    let w = 0,
      h = 0;

    // Particles
    let particles = [];
    const rand = (a, b) => a + Math.random() * (b - a);

    const buildParticles = () => {
      const area = w * h;
      const base = Math.floor(area / 22000); // density
      const count = Math.max(28, Math.min(90, base)); // cap
      particles = Array.from({ length: count }).map(() => ({
        x: rand(0, w),
        y: rand(0, h),
        r: rand(0.6, 2.2),
        vx: rand(-0.18, 0.18),
        vy: rand(-0.12, 0.12),
        a: rand(0.03, 0.09),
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
      buildParticles();
    };

    const drawStatic = () => {
      ctx.clearRect(0, 0, w, h);
      // very subtle static grain
      for (let i = 0; i < 60; i++) {
        ctx.beginPath();
        ctx.fillStyle = `rgba(0,0,0,${rand(0.02, 0.05)})`;
        ctx.arc(rand(0, w), rand(0, h), rand(0.8, 2.0), 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const step = () => {
      ctx.clearRect(0, 0, w, h);

      // particles
      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;

        // wrap
        if (p.x < -10) p.x = w + 10;
        if (p.x > w + 10) p.x = -10;
        if (p.y < -10) p.y = h + 10;
        if (p.y > h + 10) p.y = -10;

        ctx.beginPath();
        ctx.fillStyle = `rgba(0,0,0,${p.a})`;
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      }

      rafRef.current = requestAnimationFrame(step);
    };

    const onVis = () => {
      // pause on hidden tabs
      if (document.hidden) {
        cancelAnimationFrame(rafRef.current);
      } else {
        if (prefersReduced()) drawStatic();
        else {
          cancelAnimationFrame(rafRef.current);
          rafRef.current = requestAnimationFrame(step);
        }
      }
    };

    resize();

    if (prefersReduced()) drawStatic();
    else rafRef.current = requestAnimationFrame(step);

    window.addEventListener("resize", resize, { passive: true });
    document.addEventListener("visibilitychange", onVis);
    mql.addEventListener?.("change", onVis);

    return () => {
      cancelAnimationFrame(rafRef.current);
      window.removeEventListener("resize", resize);
      document.removeEventListener("visibilitychange", onVis);
      mql.removeEventListener?.("change", onVis);
    };
  }, []);

  return (
    <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      {/* canvas particles */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 h-full w-full opacity-70"
        aria-hidden="true"
      />

      {/* floating ink shapes (CSS only, reduced-motion safe) */}
      <div className="absolute -left-24 top-16 h-72 w-72 rounded-full bg-black/10 blur-3xl motion-safe:animate-[float_12s_ease-in-out_infinite]" />
      <div className="absolute right-[-90px] top-[35%] h-80 w-80 rounded-full bg-black/8 blur-3xl motion-safe:animate-[float_16s_ease-in-out_infinite]" />
      <div className="absolute left-[25%] bottom-[-110px] h-96 w-96 rounded-full bg-black/7 blur-3xl motion-safe:animate-[float_18s_ease-in-out_infinite]" />

      {/* keyframes */}
      <style>{`
        @keyframes float {
          0%, 100% { transform: translate3d(0,0,0) scale(1); }
          50% { transform: translate3d(18px,-14px,0) scale(1.03); }
        }
      `}</style>
    </div>
  );
}
