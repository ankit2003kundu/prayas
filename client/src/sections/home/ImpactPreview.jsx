import React, { memo } from "react";
import Button from "../../components/ui/Button";
import UnknownPill from "../../components/ui/UnknownPill";

function ImpactPreview() {
  return (
    <section className="ink-border rounded-[var(--radius)] bg-[var(--surface)] p-6 shadow-ink md:p-10">
      <div className="flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
        <div>
          <div className="text-xs font-medium tracking-[0.22em] text-[var(--ink2)]">
            IMPACT
          </div>
          <h2 className="mt-2 text-2xl font-semibold tracking-tight">
            Recent activities
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-[var(--ink2)]">
            Verified activity cards will render here once structured activity
            data is provided.
          </p>
        </div>
        <div className="mt-4 md:mt-0">
          <Button to="/impact" accent="burgundy">
            Open Impact
          </Button>
        </div>
      </div>

      <div className="mt-8 ink-border rounded-[var(--radius)] bg-[var(--bg)] p-6">
        <div className="flex items-center justify-between gap-3">
          <div className="text-sm font-semibold">Activities feed</div>
          <UnknownPill />
        </div>
        <p className="mt-2 text-sm text-[var(--ink2)]">
          Current status: <span className="font-medium">UNKNOWN</span>.
        </p>
      </div>
    </section>
  );
}

export default memo(ImpactPreview);
