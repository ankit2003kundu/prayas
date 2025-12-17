import React, { memo } from "react";
import Button from "../../components/ui/Button";

function AboutCTA() {
  return (
    <section className="ink-border rounded-[var(--radius)] bg-[var(--surface)] p-6 shadow-ink md:p-10">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h2 className="text-xl font-semibold tracking-tight">
            Want to work with us?
          </h2>
          <p className="mt-2 text-sm text-[var(--ink2)]">
            Reach out for partnerships, volunteering, or collaborations.
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Button to="/contact" accent="indigo">
            Contact
          </Button>
          <Button to="/programs" accent="teal">
            Explore Programs
          </Button>
        </div>
      </div>
    </section>
  );
}

export default memo(AboutCTA);
