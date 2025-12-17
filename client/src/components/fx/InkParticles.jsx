import React, { useEffect, useRef } from "react";

/**
 * ULTRA PRO MAX: Ethereal Kinetic Mesh (Light Theme)
 * * Layers:
 * 1. Ambient shifting gradients (CSS)
 * 2. Canvas Physics Grid (Interactive particles)
 * 3. Dynamic Triangulation (Lines appear on interaction)
 * 4. Analog Noise Overlay
 */
export default function InkParticles() {
  const canvasRef = useRef(null);
  const containerRef = useRef(null);
  const animationRef = useRef(null);

  // Physics Parameters
  const config = {
    particleColor: "rgba(15, 23, 42, 0.4)", // Slate-900 with opacity
    lineColor: "rgba(15, 23, 42, 0.15)",
    particleRadius: 1.5,
    gridSpacing: 40, // Distance between dots
    mouseRadius: 180, // Influence area
    cursorEase: 0.12, // Mouse smoothing
    elasticity: 0.08, // Return speed
    friction: 0.92, // Damping
  };

  // State
  const mouse = useRef({ x: -1000, y: -1000, tx: -1000, ty: -1000 });
  const particles = useRef([]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");

    // Check Reduced Motion
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    // --- 1. Initialization ---
    let width, height;

    const initParticles = () => {
      particles.current = [];
      const cols = Math.ceil(width / config.gridSpacing) + 1;
      const rows = Math.ceil(height / config.gridSpacing) + 1;

      for (let i = 0; i < cols * rows; i++) {
        const col = i % cols;
        const row = Math.floor(i / cols);
        const originX = col * config.gridSpacing;
        const originY = row * config.gridSpacing;

        particles.current.push({
          x: originX,
          y: originY,
          originX,
          originY,
          vx: 0,
          vy: 0,
        });
      }
    };

    const handleResize = () => {
      const rect = containerRef.current.getBoundingClientRect();
      width = rect.width;
      height = rect.height;

      const dpr = window.devicePixelRatio || 1;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.scale(dpr, dpr);

      initParticles();
    };

    // --- 2. Interaction ---
    const handleMouseMove = (e) => {
      if (prefersReducedMotion) return;
      const rect = canvas.getBoundingClientRect();
      mouse.current.tx = e.clientX - rect.left;
      mouse.current.ty = e.clientY - rect.top;
    };

    const handleMouseLeave = () => {
      mouse.current.tx = -1000;
      mouse.current.ty = -1000;
    };

    // --- 3. Animation Loop ---
    const render = () => {
      if (!ctx) return;
      ctx.clearRect(0, 0, width, height);

      // Smooth mouse movement
      const dxMouse = mouse.current.tx - mouse.current.x;
      const dyMouse = mouse.current.ty - mouse.current.y;
      mouse.current.x += dxMouse * config.cursorEase;
      mouse.current.y += dyMouse * config.cursorEase;

      // Update & Draw Particles
      particles.current.forEach((p, i) => {
        // Physics: Distance from mouse
        const dx = mouse.current.x - p.x;
        const dy = mouse.current.y - p.y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (!prefersReducedMotion) {
          // Repulsion Force
          if (dist < config.mouseRadius) {
            const angle = Math.atan2(dy, dx);
            const force = (config.mouseRadius - dist) / config.mouseRadius;
            const push = force * 6; // Push strength

            p.vx -= Math.cos(angle) * push;
            p.vy -= Math.sin(angle) * push;
          }

          // Spring Force (Return to origin)
          const ox = p.originX - p.x;
          const oy = p.originY - p.y;
          p.vx += ox * config.elasticity;
          p.vy += oy * config.elasticity;

          // Friction
          p.vx *= config.friction;
          p.vy *= config.friction;

          // Update position
          p.x += p.vx;
          p.y += p.vy;
        }

        // Draw Dot
        ctx.fillStyle = config.particleColor;
        ctx.beginPath();
        // Dynamic radius based on velocity (subtle pulse)
        const speed = Math.abs(p.vx) + Math.abs(p.vy);
        const radius = config.particleRadius + speed * 0.5;
        ctx.arc(p.x, p.y, radius > 4 ? 4 : radius, 0, Math.PI * 2);
        ctx.fill();

        // --- 4. Dynamic Triangulation (The "Web" Effect) ---
        // Only check right and bottom neighbors to save performance (optimization)
        // Only draw lines if particles are displaced
        if (speed > 0.1) {
          particles.current.forEach((p2, j) => {
            if (i === j) return;
            const distPoints = Math.hypot(p.x - p2.x, p.y - p2.y);
            // Connect if close enough and near mouse influence
            if (distPoints < config.gridSpacing * 1.4) {
              ctx.strokeStyle = config.lineColor;
              ctx.lineWidth = 1;
              ctx.beginPath();
              ctx.moveTo(p.x, p.y);
              ctx.lineTo(p2.x, p2.y);
              ctx.stroke();
            }
          });
        }
      });

      animationRef.current = requestAnimationFrame(render);
    };

    // Boot
    handleResize();
    window.addEventListener("resize", handleResize);
    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mouseleave", handleMouseLeave);

    if (!prefersReducedMotion) {
      render();
    } else {
      // Static render for reduced motion
      particles.current.forEach((p) => {
        ctx.fillStyle = config.particleColor;
        ctx.beginPath();
        ctx.arc(p.x, p.y, config.particleRadius, 0, Math.PI * 2);
        ctx.fill();
      });
    }

    return () => {
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseleave", handleMouseLeave);
      cancelAnimationFrame(animationRef.current);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 -z-10 overflow-hidden bg-[#Fdfdfd]" // Ultra light gray base
    >
      {/* 1. Ambient Moving Gradients (Deep Atmosphere) */}
      <div className="absolute inset-0 opacity-40 blur-[100px] pointer-events-none">
        <div className="absolute top-[-20%] left-[-10%] w-[60%] h-[60%] rounded-full bg-gradient-to-r from-blue-100 to-indigo-100 mix-blend-multiply animate-float-slow" />
        <div className="absolute bottom-[-20%] right-[-10%] w-[50%] h-[50%] rounded-full bg-gradient-to-l from-purple-100 to-pink-100 mix-blend-multiply animate-float-medium" />
        <div className="absolute top-[40%] left-[40%] w-[40%] h-[40%] rounded-full bg-gradient-to-tr from-gray-100 to-slate-200 mix-blend-multiply animate-float-fast" />
      </div>

      {/* 2. Interactive Canvas */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full opacity-60 mix-blend-multiply"
      />

      {/* 3. Noise Texture (The "Paper" Feel) */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none mix-blend-multiply bg-[url('https://grainy-gradients.vercel.app/noise.svg')] bg-repeat" />

      {/* 4. Vignette for focus */}
      <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(circle_at_center,transparent_50%,rgba(255,255,255,0.8)_100%)]" />

      {/* Tailwind Config for Animations */}
      <style>{`
        @keyframes float {
          0%, 100% { transform: translate(0, 0) scale(1); }
          33% { transform: translate(30px, -50px) scale(1.1); }
          66% { transform: translate(-20px, 20px) scale(0.9); }
        }
        .animate-float-slow { animation: float 15s ease-in-out infinite; }
        .animate-float-medium { animation: float 10s ease-in-out infinite; }
        .animate-float-fast { animation: float 8s ease-in-out infinite; }
      `}</style>
    </div>
  );
}
