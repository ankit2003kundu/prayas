import React from "react";
import HomeHero from "../sections/home/HomeHero";
import MissionVision from "../sections/home/MissionVision";
import ProgramsPreview from "../sections/home/ProgramsPreview";
import ImpactPreview from "../sections/home/ImpactPreview";
import HomeCTA from "../sections/home/HomeCTA";
import InkParticles from "../components/fx/InkParticles";

export function Component() {
  return (
    <div className="relative">
      {/* full-page background layer */}
      <div className="fixed inset-0 -z-20 bg-(--bg)" />
      <div className="fixed inset-0 -z-10">
        <InkParticles />
      </div>

      <div className="mx-auto w-full max-w-6xl px-4 py-10">
        <div className="flex flex-col gap-10">
          <HomeHero />
          <MissionVision />
          <ProgramsPreview />
          <ImpactPreview />
          <HomeCTA />
        </div>
      </div>
    </div>
  );
}
