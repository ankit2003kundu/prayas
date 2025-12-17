import React, { memo } from "react";
import { motion, useReducedMotion } from "framer-motion";
import Button from "../../components/ui/Button";
import GrayscaleImage from "../../components/media/GrayscaleImage";
import UnknownPill from "../../components/ui/UnknownPill";

function HomeHero() {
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
            FRONTEND ONLY • FACTS ONLY • BW UI
          </motion.p>

          <motion.h1
            initial={reduce ? false : { opacity: 0, y: 10 }}
            animate={reduce ? undefined : { opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.05 }}
            className="mt-3 text-3xl font-semibold tracking-tight md:text-5xl"
          >
            <span className="mr-2">Prayas</span>
            <UnknownPill />
          </motion.h1>

          <motion.p
            initial={reduce ? false : { opacity: 0, y: 10 }}
            animate={reduce ? undefined : { opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.12 }}
            className="mt-4 max-w-xl text-sm leading-relaxed text-[var(--ink2)] md:text-base"
          >
            This hero summary will render verified facts once a content source
            is provided. For now: <span className="font-medium">UNKNOWN</span>.
          </motion.p>

          <motion.div
            initial={reduce ? false : { opacity: 0, y: 10 }}
            animate={reduce ? undefined : { opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.18 }}
            className="mt-6 flex flex-wrap gap-3"
          >
            <Button to="/about" accent="indigo">
              About
            </Button>
            <Button to="/programs" accent="teal">
              Programs
            </Button>
            <Button to="/impact" accent="burgundy">
              Impact
            </Button>
            <Button to="/donate" accent="emerald">
              Donate
            </Button>
          </motion.div>

          <div className="mt-6 flex flex-wrap gap-2 text-xs text-[var(--ink2)]">
            <span className="inline-flex items-center gap-2">
              Founded <UnknownPill />
            </span>
            <span className="inline-flex items-center gap-2">
              Location <UnknownPill />
            </span>
          </div>
        </div>

        <div className="md:col-span-5">
          <GrayscaleImage
            className="h-[280px] md:h-[360px]"
            src="https://images.unsplash.com/photo-1520975916090-3105956dac38?auto=format&fit=crop&w=1600&q=80"
            alt="NGO work (illustrative image)"
          />
          <p className="mt-2 text-[11px] tracking-wide text-[var(--ink2)]">
            Images are illustrative. Facts will be injected later.
          </p>
        </div>
      </div>
    </section>
  );
}

export default memo(HomeHero);
