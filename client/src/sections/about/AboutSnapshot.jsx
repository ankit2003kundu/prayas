import React, { memo } from "react";
import UnknownPill from "../../components/ui/UnknownPill";
import Button from "../../components/ui/Button";

function StatCard({ label }) {
  return (
    <div className="ink-border rounded-[var(--radius)] bg-[var(--surface)] p-6 shadow-ink">
      <div className="text-xs font-medium tracking-[0.22em] text-[var(--ink2)]">
        {label}
      </div>
      <div className="mt-3 text-2xl font-semibold tracking-tight">
        <UnknownPill />
      </div>
      <div className="mt-2 text-sm text-[var(--ink2)]">
        Verified value will appear here.
      </div>
    </div>
  );
}

function AboutSnapshot() {
  return (
    <section className="grid gap-6">
      <div className="ink-border rounded-[var(--radius)] bg-[var(--surface)] p-6 shadow-ink md:p-10">
        <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div>
            <div className="text-xs font-medium tracking-[0.22em] text-[var(--ink2)]">
              SNAPSHOT
            </div>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight">
              At a glance
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-[var(--ink2)]">
              These KPIs will render from verified data. Right now:{" "}
              <span className="font-medium">UNKNOWN</span>.
            </p>
          </div>
          <div className="mt-2 md:mt-0">
            <Button to="/contact" accent="teal">
              Partner with us
            </Button>
          </div>
        </div>

        <div className="mt-8 grid gap-5 md:grid-cols-3">
          <StatCard label="YEARS OF WORK" />
          <StatCard label="PROJECTS / DRIVES" />
          <StatCard label="BENEFICIARIES" />
        </div>
      </div>
    </section>
  );
}

export default memo(AboutSnapshot);
