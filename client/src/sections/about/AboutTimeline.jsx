import React, { memo } from "react";
import { motion, useReducedMotion } from "framer-motion";
import UnknownPill from "../../components/ui/UnknownPill";

function TimelineItem({ year }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      initial={reduce ? false : { opacity: 0, y: 10 }}
      whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.5 }}
      className="relative pl-7"
    >
      <span className="absolute left-0 top-2 h-3 w-3 rounded-full bg-black/70" />
      <div className="ink-border rounded-[var(--radius)] bg-[var(--bg)] p-6">
        <div className="flex items-center justify-between gap-3">
          <div className="text-sm font-semibold">
            {year}{" "}
            <span className="ml-2">
              <UnknownPill />
            </span>
          </div>
          <div className="text-xs text-[var(--ink2)]">Timeline</div>
        </div>
        <p className="mt-2 text-sm text-[var(--ink2)]">
          Verified milestone description will appear here. Current:{" "}
          <span className="font-medium">UNKNOWN</span>.
        </p>
      </div>
    </motion.div>
  );
}

function AboutTimeline() {
  return (
    <section className="ink-border rounded-[var(--radius)] bg-[var(--surface)] p-6 shadow-ink md:p-10">
      <div className="text-xs font-medium tracking-[0.22em] text-[var(--ink2)]">
        HISTORY
      </div>
      <h2 className="mt-2 text-2xl font-semibold tracking-tight">Timeline</h2>
      <p className="mt-2 max-w-2xl text-sm text-[var(--ink2)]">
        This timeline becomes factual once you provide verified entries.
      </p>

      <div className="mt-8 border-l border-black/15 pl-6">
        <TimelineItem year="2016" />
        <div className="h-6" />
        <TimelineItem year="2025" />
      </div>
    </section>
  );
}

export default memo(AboutTimeline);
