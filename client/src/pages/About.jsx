import React from "react";
import InkParticles from "../components/fx/InkParticles";
import AboutHero from "../sections/about/AboutHero";
import AboutSnapshot from "../sections/about/AboutSnapshot";
import AboutTimeline from "../sections/about/AboutTimeline";
import AboutValues from "../sections/about/AboutValues";
import AboutLeadershipNote from "../sections/about/AboutLeadershipNote";
import AboutCTA from "../sections/about/AboutCTA";

export function Component() {
  return (
    <div className="relative">
      {/* full background */}
      <div className="fixed inset-0 -z-20 bg-[var(--bg)]" />
      <div className="fixed inset-0 -z-10">
        <InkParticles />
      </div>

      <div className="mx-auto w-full max-w-6xl px-4 py-10">
        <div className="flex flex-col gap-10">
          <AboutHero />
          <AboutSnapshot />
          <AboutTimeline />
          <AboutValues />
          <AboutLeadershipNote />
          <AboutCTA />
        </div>
      </div>
    </div>
  );
}
