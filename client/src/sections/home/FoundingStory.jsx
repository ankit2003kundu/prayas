import React, { memo } from "react";
import { safeText } from "../../lib/safe";
import GrayscaleImage from "../../components/media/GrayscaleImage";

function FoundingStory({ data }) {
  const org = data?.org ?? {};
  const motivation = data?.motivation ?? {};

  return (
    <section className="grid gap-6 md:grid-cols-12 md:items-stretch">
      <div className="md:col-span-5">
        <GrayscaleImage
          className="h-full min-h-[280px]"
          src="https://images.unsplash.com/photo-1526256262350-7da7584cf5eb?auto=format&fit=crop&w=1600&q=80"
          alt="Community work (illustrative image)"
        />
      </div>

      <div className="md:col-span-7 ink-border rounded-[var(--radius)] bg-[var(--surface)] p-6 shadow-ink md:p-10">
        <div className="text-xs font-medium tracking-[0.22em] text-[var(--ink2)]">
          FOUNDATION
        </div>
        <h2 className="mt-2 text-2xl font-semibold tracking-tight">
          Why Prayas began
        </h2>

        <p className="mt-3 text-sm leading-relaxed text-[var(--ink2)]">
          {safeText(motivation.text)}
        </p>

        <div className="mt-6 grid gap-4 md:grid-cols-2">
          <div className="ink-border rounded-[var(--radius)] bg-[var(--bg)] p-5">
            <div className="text-xs tracking-[0.22em] text-[var(--ink2)]">
              FOUNDER
            </div>
            <div className="mt-2 text-sm font-semibold">
              {safeText(org.founder)}
            </div>
          </div>
          <div className="ink-border rounded-[var(--radius)] bg-[var(--bg)] p-5">
            <div className="text-xs tracking-[0.22em] text-[var(--ink2)]">
              REGISTERED UNDER
            </div>
            <div className="mt-2 text-sm font-semibold">
              {safeText(org.registeredUnder)}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default memo(FoundingStory);
