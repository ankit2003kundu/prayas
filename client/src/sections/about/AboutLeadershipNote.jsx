import React, { memo } from "react";
import GrayscaleImage from "../../components/media/GrayscaleImage";
import UnknownPill from "../../components/ui/UnknownPill";

function AboutLeadershipNote() {
  return (
    <section className="grid gap-6 md:grid-cols-12 md:items-stretch">
      <div className="md:col-span-7 ink-border rounded-[var(--radius)] bg-[var(--surface)] p-6 shadow-ink md:p-10">
        <div className="text-xs font-medium tracking-[0.22em] text-[var(--ink2)]">
          LEADERSHIP
        </div>
        <h2 className="mt-2 text-2xl font-semibold tracking-tight">
          Message from leadership{" "}
          <span className="ml-2 align-middle">
            <UnknownPill />
          </span>
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-[var(--ink2)]">
          Leadership message will be displayed here once verified text is
          provided. Current: <span className="font-medium">UNKNOWN</span>.
        </p>

        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          <div className="ink-border rounded-[var(--radius)] bg-[var(--bg)] p-5">
            <div className="text-xs tracking-[0.22em] text-[var(--ink2)]">
              NAME
            </div>
            <div className="mt-2 text-sm font-semibold">
              <UnknownPill />
            </div>
          </div>
          <div className="ink-border rounded-[var(--radius)] bg-[var(--bg)] p-5">
            <div className="text-xs tracking-[0.22em] text-[var(--ink2)]">
              ROLE
            </div>
            <div className="mt-2 text-sm font-semibold">
              <UnknownPill />
            </div>
          </div>
        </div>
      </div>

      <div className="md:col-span-5">
        <GrayscaleImage
          className="h-full min-h-[320px]"
          src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=1600&q=80"
          alt="Leadership and teamwork (illustrative image)"
        />
      </div>
    </section>
  );
}

export default memo(AboutLeadershipNote);
