import React, { memo } from "react";
import { motion, useReducedMotion } from "framer-motion";
import GrayscaleImage from "../../components/media/GrayscaleImage";
import Button from "../../components/ui/Button";
import UnknownPill from "../../components/ui/UnknownPill";

function AboutHero() {
  const reduce = useReducedMotion();

  return (
    <section className="ink-border rounded-[var(--radius)] bg-[var(--surface)] p-6 shadow-ink md:p-10">
      <div className="grid gap-8 md:grid-cols-12 md:items-center">
        <div className="md:col-span-7">
          <motion.p
            initial={reduce ? false : { opacity: 0, y: 8 }}
            animate={reduce ? undefined : { opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-xs font-medium tracking-[0.22em] text-[var(--ink2)]"
          >
            ABOUT PRAYAS • FACTS-READY TEMPLATE
          </motion.p>

          <motion.h1
            initial={reduce ? false : { opacity: 0, y: 10 }}
            animate={reduce ? undefined : { opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.05 }}
            className="mt-3 text-3xl font-semibold tracking-tight md:text-5xl"
          >
            Who we are{" "}
            <span className="ml-2 align-middle">
              <UnknownPill />
            </span>
          </motion.h1>

          <motion.p
            initial={reduce ? false : { opacity: 0, y: 10 }}
            animate={reduce ? undefined : { opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.12 }}
            className="mt-4 max-w-xl text-sm leading-relaxed text-[var(--ink2)] md:text-base"
          >
            This section will display verified background, registration, and
            story once you provide the content source. Current details:{" "}
            <span className="font-medium">UNKNOWN</span>.
          </motion.p>

          <motion.div
            initial={reduce ? false : { opacity: 0, y: 10 }}
            animate={reduce ? undefined : { opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.18 }}
            className="mt-6 flex flex-wrap gap-3"
          >
            <Button to="/programs" accent="teal">
              Programs
            </Button>
            <Button to="/impact" accent="burgundy">
              Impact
            </Button>
            <Button to="/team" accent="indigo">
              Team
            </Button>
          </motion.div>

          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            <div className="ink-border rounded-[var(--radius)] bg-[var(--bg)] p-5">
              <div className="text-xs tracking-[0.22em] text-[var(--ink2)]">
                FOUNDED
              </div>
              <div className="mt-2 flex items-center gap-2 text-sm font-semibold">
                <UnknownPill />
              </div>
            </div>
            <div className="ink-border rounded-[var(--radius)] bg-[var(--bg)] p-5">
              <div className="text-xs tracking-[0.22em] text-[var(--ink2)]">
                REGISTERED UNDER
              </div>
              <div className="mt-2 flex items-center gap-2 text-sm font-semibold">
                <UnknownPill />
              </div>
            </div>
          </div>
        </div>

        <div className="md:col-span-5">
          <GrayscaleImage
            className="h-[320px] md:h-[420px]"
            src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1600&q=80"
            alt="Team and collaboration (illustrative image)"
          />
          <p className="mt-2 text-[11px] tracking-wide text-[var(--ink2)]">
            Illustrative image • BW by default • color on hover
          </p>
        </div>
      </div>
    </section>
  );
}

export default memo(AboutHero);
