import React, { memo } from "react";
import UnknownPill from "../../components/ui/UnknownPill";

function ValueCard({ title, accent }) {
  return (
    <div className="ink-border rounded-[var(--radius)] bg-[var(--surface)] p-6 shadow-ink">
      <div className="flex items-start justify-between gap-3">
        <h3 className="text-base font-semibold">{title}</h3>
        <UnknownPill />
      </div>
      <p className="mt-2 text-sm text-[var(--ink2)]">
        Value definition / principle will render here. Current:{" "}
        <span className="font-medium">UNKNOWN</span>.
      </p>
      <div className="mt-4 h-[1px] w-full bg-black/10" />
      <div className="mt-4 text-xs text-[var(--ink2)]">
        Accent:{" "}
        <span
          className="font-medium"
          style={{ color: `var(--accent-${accent})` }}
        >
          one solid
        </span>
      </div>
    </div>
  );
}

function AboutValues() {
  return (
    <section className="ink-border rounded-[var(--radius)] bg-[var(--surface)] p-6 shadow-ink md:p-10">
      <div className="text-xs font-medium tracking-[0.22em] text-[var(--ink2)]">
        PRINCIPLES
      </div>
      <h2 className="mt-2 text-2xl font-semibold tracking-tight">
        What guides our work
      </h2>
      <p className="mt-2 max-w-2xl text-sm text-[var(--ink2)]">
        These are placeholders until you provide the official value statements.
      </p>

      <div className="mt-8 grid gap-5 md:grid-cols-3">
        <ValueCard title="Community-first" accent="teal" />
        <ValueCard title="Technical rigor" accent="indigo" />
        <ValueCard title="Transparency" accent="burgundy" />
      </div>
    </section>
  );
}

export default memo(AboutValues);
