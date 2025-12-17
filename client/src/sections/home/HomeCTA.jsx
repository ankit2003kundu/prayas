import React, { memo } from "react";
import Button from "../../components/ui/Button";
import UnknownPill from "../../components/ui/UnknownPill";

function HomeCTA() {
  return (
    <section className="ink-border rounded-[var(--radius)] bg-[var(--surface)] p-6 shadow-ink md:p-10">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h2 className="text-xl font-semibold tracking-tight">Get involved</h2>
          <p className="mt-2 text-sm text-[var(--ink2)]">
            Donation workflow is frontend-only. Donation details:{" "}
            <UnknownPill />.
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Button to="/contact" accent="indigo">
            Contact
          </Button>
          <Button to="/donate" accent="emerald">
            Donate
          </Button>
        </div>
      </div>
    </section>
  );
}

export default memo(HomeCTA);
