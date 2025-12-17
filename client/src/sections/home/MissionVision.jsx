import React, { memo } from "react";
import { motion, useReducedMotion } from "framer-motion";
import UnknownPill from "../../components/ui/UnknownPill";

function Block({ title }) {
  const reduce = useReducedMotion();

  return (
    <motion.div
      initial={reduce ? false : { opacity: 0, y: 8 }}
      whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.5 }}
      className="ink-border rounded-[var(--radius)] bg-[var(--surface)] p-6 shadow-ink"
    >
      <div className="flex items-center justify-between gap-3">
        <div className="text-xs font-medium tracking-[0.22em] text-[var(--ink2)]">
          {title.toUpperCase()}
        </div>
        <UnknownPill />
      </div>

      <p className="mt-3 text-sm leading-relaxed text-[var(--ink2)]">
        {title} statement will appear here. Current status:{" "}
        <span className="font-medium">UNKNOWN</span>.
      </p>

      <div className="mt-4 h-[1px] w-full bg-black/10" />
      <div className="mt-4 text-xs text-[var(--ink2)]">
        BW by default • single-accent interactions • reduced-motion aware
      </div>
    </motion.div>
  );
}

function MissionVision() {
  return (
    <section className="grid gap-6 md:grid-cols-2">
      <Block title="Mission" />
      <Block title="Vision" />
    </section>
  );
}

export default memo(MissionVision);
