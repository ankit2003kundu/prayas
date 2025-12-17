import React, { useEffect, useRef } from "react";
import { motion, useReducedMotion } from "framer-motion";

/**
 * CinematicGodBackdrop (B: CINEMATIC INTENSE)
 * - No circles / particles / obvious lines
 * - Organic “ink-in-paper” diffusion via SVG turbulence + displacement
 * - Scroll velocity = cinematic surge (stronger distortion + contrast + light sweep)
 * - Reduced motion respected (minimal, calm)
 */
export default function CinematicGodBackdrop({
  className = "",
  opacity = 0.95,
  ink = "0,0,0",
  intensity = 1.25, // 1.0 normal, 1.4+ very intense
}) {
  const reduce = useReducedMotion();

  const turbA = useRef(null);
  const turbB = useRef(null);
  const turbC = useRef(null);
  const dispA = useRef(null);
  const dispB = useRef(null);

  const filmRef = useRef(null);
  const sweepRef = useRef(null);

  useEffect(() => {
    if (reduce) return;

    let raf = 0;
    let t = 0;

    let lastY = window.scrollY || 0;
    let vel = 0; // raw velocity
    let energy = 0; // cinematic energy envelope

    const docMax = () =>
      Math.max(
        1,
        (document.documentElement.scrollHeight || 1) - window.innerHeight
      );

    const tick = () => {
      t += 1;

      const y = window.scrollY || 0;
      const dy = y - lastY;
      lastY = y;

      // velocity + “energy” envelope (scroll makes it surge, then decay slowly)
      vel += (Math.abs(dy) - vel) * 0.14;
      const v = Math.min(2.0, vel / 40); // normalized 0..2
      energy += (v - energy) * 0.08;

      // slow breathing + cinematic energy
      const breathe = 0.5 + 0.5 * Math.sin(t * 0.013);
      const k = (0.75 + 1.35 * energy) * intensity;

      // scroll progress influences phase subtly (feels “page-attached”)
      const p = y / docMax();
      const phase = 0.6 + p * 0.9;

      // turbulence frequencies (higher = finer texture)
      const fA = (0.01 + 0.012 * breathe) * k * phase;
      const fB = (0.003 + 0.007 * (1 - breathe)) * k * (0.95 + phase * 0.12);
      const fC = (0.0015 + 0.004 * (0.6 + 0.4 * Math.sin(t * 0.007))) * k;

      // displacement scales (higher = more distortion)
      const sA = 18 + 44 * energy * intensity;
      const sB = 10 + 32 * energy * intensity;

      // film contrast and sweep intensity
      const contrast = 1 + energy * 0.35 * intensity;
      const brightness = 1 - energy * 0.08 * intensity;

      if (turbA.current)
        turbA.current.setAttribute("baseFrequency", `${fA} ${fA * 0.9}`);
      if (turbB.current)
        turbB.current.setAttribute("baseFrequency", `${fB} ${fB * 0.95}`);
      if (turbC.current)
        turbC.current.setAttribute("baseFrequency", `${fC} ${fC * 0.85}`);
      if (dispA.current) dispA.current.setAttribute("scale", `${sA}`);
      if (dispB.current) dispB.current.setAttribute("scale", `${sB}`);

      if (filmRef.current) {
        filmRef.current.style.filter = `contrast(${contrast.toFixed(
          3
        )}) brightness(${brightness.toFixed(3)})`;
        filmRef.current.style.opacity = String(0.75 + energy * 0.25);
      }

      if (sweepRef.current) {
        // diagonal “light pressure” sweep gets stronger when scrolling
        sweepRef.current.style.opacity = String(0.12 + energy * 0.22);
        sweepRef.current.style.transform = `translate3d(${(-p * 120).toFixed(
          1
        )}px, ${(p * 80).toFixed(1)}px, 0) rotate(-12deg)`;
      }

      raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [reduce, intensity]);

  return (
    <motion.div
      aria-hidden="true"
      className={[
        "pointer-events-none absolute inset-0 -z-10 overflow-hidden",
        className,
      ].join(" ")}
      style={{ opacity }}
      initial={{ opacity: 0 }}
      animate={{ opacity }}
      transition={{ duration: 1.0, ease: [0.22, 1, 0.36, 1] }}
    >
      {/* PAPER MICROFIBERS (matte) */}
      <div className="absolute inset-0 mix-blend-multiply opacity-[0.45]">
        <div className="absolute inset-0 bg-[repeating-linear-gradient(0deg,rgba(0,0,0,0.018)_0px,rgba(0,0,0,0.018)_1px,rgba(0,0,0,0)_2px,rgba(0,0,0,0)_9px)]" />
        <div className="absolute inset-0 bg-[repeating-linear-gradient(90deg,rgba(0,0,0,0.012)_0px,rgba(0,0,0,0.012)_1px,rgba(0,0,0,0)_2px,rgba(0,0,0,0)_11px)]" />
      </div>

      {/* CINEMATIC INK FIELD (organic diffusion; no shapes) */}
      <div ref={filmRef} className="absolute inset-0 will-change-transform">
        <svg
          className="absolute inset-0 h-full w-full"
          preserveAspectRatio="none"
        >
          <defs>
            {/* Layer A: thick diffusion */}
            <filter id="inkA" x="-25%" y="-25%" width="150%" height="150%">
              <feTurbulence
                ref={turbA}
                type="fractalNoise"
                baseFrequency="0.016 0.014"
                numOctaves="3"
                seed="17"
              />
              <feDisplacementMap
                ref={dispA}
                in="SourceGraphic"
                scale="18"
                xChannelSelector="R"
                yChannelSelector="G"
              />
              <feGaussianBlur stdDeviation="12" />
              <feColorMatrix
                type="matrix"
                values="
                  1 0 0 0 0
                  0 1 0 0 0
                  0 0 1 0 0
                  0 0 0 .26 0"
              />
            </filter>

            {/* Layer B: mid texture */}
            <filter id="inkB" x="-25%" y="-25%" width="150%" height="150%">
              <feTurbulence
                ref={turbB}
                type="turbulence"
                baseFrequency="0.006 0.005"
                numOctaves="2"
                seed="29"
              />
              <feDisplacementMap
                ref={dispB}
                in="SourceGraphic"
                scale="10"
                xChannelSelector="B"
                yChannelSelector="R"
              />
              <feGaussianBlur stdDeviation="18" />
              <feColorMatrix
                type="matrix"
                values="
                  1 0 0 0 0
                  0 1 0 0 0
                  0 0 1 0 0
                  0 0 0 .18 0"
              />
            </filter>

            {/* Layer C: very fine “bloom” grain */}
            <filter id="inkC" x="-25%" y="-25%" width="150%" height="150%">
              <feTurbulence
                ref={turbC}
                type="fractalNoise"
                baseFrequency="0.003 0.003"
                numOctaves="2"
                seed="7"
              />
              <feGaussianBlur stdDeviation="10" />
              <feColorMatrix
                type="matrix"
                values="
                  1 0 0 0 0
                  0 1 0 0 0
                  0 0 1 0 0
                  0 0 0 .12 0"
              />
            </filter>
          </defs>

          <rect
            width="100%"
            height="100%"
            fill={`rgba(${ink},1)`}
            opacity="0.12"
            filter="url(#inkA)"
          />
          <rect
            width="100%"
            height="100%"
            fill={`rgba(${ink},1)`}
            opacity="0.10"
            filter="url(#inkB)"
          />
          <rect
            width="100%"
            height="100%"
            fill={`rgba(${ink},1)`}
            opacity="0.08"
            filter="url(#inkC)"
          />
        </svg>
      </div>

      {/* CINEMATIC DIAGONAL PRESSURE SWEEP (not a circle; just light) */}
      <div
        ref={sweepRef}
        className="absolute -inset-[20%] opacity-20 will-change-transform"
        style={{
          background:
            "linear-gradient(90deg, rgba(0,0,0,0.00) 0%, rgba(0,0,0,0.06) 45%, rgba(0,0,0,0.00) 80%)",
        }}
      />

      {/* EDITORIAL VIGNETTE (locks composition) */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(0,0,0,0.00)_0%,rgba(0,0,0,0.03)_68%,rgba(0,0,0,0.07)_100%)]" />

      {/* Reduced motion: keep it clean */}
      {reduce && (
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(0,0,0,0.00)_0%,rgba(0,0,0,0.028)_70%,rgba(0,0,0,0.055)_100%)]" />
      )}
    </motion.div>
  );
}
