import React, { memo } from "react";
import { motion, useReducedMotion } from "framer-motion";
import Button from "../../components/ui/Button";
import UnknownPill from "../../components/ui/UnknownPill";

function ProgramCard() {
  const reduce = useReducedMotion();

  return (
    <motion.article
      initial={reduce ? false : { opacity: 0, y: 10 }}
      whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.5 }}
      className="ink-border rounded-[var(--radius)] bg-[var(--bg)] p-6"
    >
      <div className="flex items-center justify-between gap-3">
        <h3 className="text-base font-semibold">Program</h3>
        <UnknownPill />
      </div>
      <p className="mt-2 text-sm leading-relaxed text-[var(--ink2)]">
        Verified program name + description will render here. Current:{" "}
        <span className="font-medium">UNKNOWN</span>.
      </p>
      <div className="mt-4">
        <Button to="/programs" accent="teal" size="sm" className="bg-white">
          Learn more
        </Button>
      </div>
    </motion.article>
  );
}

function ProgramsPreview() {
  return (
    <section className="ink-border rounded-[var(--radius)] bg-[var(--surface)] p-6 shadow-ink md:p-10">
      <div className="flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
        <div>
          <div className="text-xs font-medium tracking-[0.22em] text-[var(--ink2)]">
            PROGRAMS
          </div>
          <h2 className="mt-2 text-2xl font-semibold tracking-tight">
            Initiatives
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-[var(--ink2)]">
            Programs list will be injected later (facts-only). For now
            placeholders show UNKNOWN.
          </p>
        </div>
        <div className="mt-4 md:mt-0">
          <Button to="/programs" accent="teal">
            View all programs
          </Button>
        </div>
      </div>

      <div className="mt-8 grid gap-5 md:grid-cols-2">
        <ProgramCard />
        <ProgramCard />
        <ProgramCard />
        <ProgramCard />
      </div>
    </section>
  );
}

export default memo(ProgramsPreview);
