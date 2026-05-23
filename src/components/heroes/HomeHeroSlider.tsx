"use client";

import { useCallback, useEffect, useState } from "react";
import { motion } from "framer-motion";
import { HeroHome } from "@/components/heroes/HeroHome";
import { HeroHomeSolutions } from "@/components/heroes/HeroHomeSolutions";
import { HeroHomeContact } from "@/components/heroes/HeroHomeContact";

const SLIDE_COUNT = 3;
const AUTO_INTERVAL_MS = 7000;

const labels = ["Home", "Solutions", "Contact"] as const;

export function HomeHeroSlider() {
  const [index, setIndex] = useState(0);

  const go = useCallback((dir: number) => {
    setIndex((i) => (i + dir + SLIDE_COUNT) % SLIDE_COUNT);
  }, []);

  const goTo = useCallback((i: number) => {
    setIndex(i);
  }, []);

  useEffect(() => {
    const t = window.setInterval(() => {
      setIndex((i) => (i + 1) % SLIDE_COUNT);
    }, AUTO_INTERVAL_MS);
    return () => window.clearInterval(t);
  }, []);

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      const t = e.target;
      if (
        t instanceof HTMLElement &&
        (t.closest("input, textarea, select") || t.isContentEditable)
      ) {
        return;
      }
      if (e.key === "ArrowLeft") go(-1);
      if (e.key === "ArrowRight") go(1);
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [go]);

  const pct = (100 / SLIDE_COUNT) * index;

  return (
    <section
      className="relative border-b border-neutral-200/80 bg-white dark:border-neutral-800 dark:bg-neutral-950"
      aria-roledescription="carousel"
      aria-label="Featured"
    >
      <div className="relative overflow-hidden pb-24 sm:pb-20">
        <motion.div
          className="flex w-[300%] touch-pan-y"
          animate={{ x: `-${pct}%` }}
          transition={{ type: "tween", duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="min-w-0 shrink-0 basis-1/3">
            <HeroHome slide />
          </div>
          <div className="min-w-0 shrink-0 basis-1/3">
            <HeroHomeSolutions slide />
          </div>
          <div className="min-w-0 shrink-0 basis-1/3">
            <HeroHomeContact slide />
          </div>
        </motion.div>
      </div>

      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 flex items-end justify-center pb-4 pt-12">
        <div className="pointer-events-auto flex flex-col items-center gap-3 rounded-2xl border border-neutral-200/80 bg-white/90 px-4 py-3 shadow-sm ring-1 ring-neutral-200/80 backdrop-blur-sm dark:border-neutral-700 dark:bg-neutral-950/90 dark:ring-neutral-800 sm:flex-row sm:gap-4">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => go(-1)}
              className="rounded-lg border border-neutral-200 bg-white px-3 py-2 text-sm font-semibold text-neutral-700 transition hover:border-zentise-red/40 hover:text-zentise-red dark:border-neutral-600 dark:bg-neutral-900 dark:text-neutral-200 dark:hover:text-white"
              aria-label="Previous slide"
            >
              ←
            </button>
            <div className="flex gap-2" role="tablist" aria-label="Slide">
              {labels.map((label, i) => (
                <button
                  key={label}
                  type="button"
                  role="tab"
                  aria-selected={index === i}
                  aria-label={`${label} slide`}
                  onClick={() => goTo(i)}
                  className={`h-2.5 rounded-full transition-all ${
                    index === i
                      ? "w-8 bg-zentise-red"
                      : "w-2.5 bg-neutral-300 hover:bg-neutral-400 dark:bg-neutral-600 dark:hover:bg-neutral-500"
                  }`}
                />
              ))}
            </div>
            <button
              type="button"
              onClick={() => go(1)}
              className="rounded-lg border border-neutral-200 bg-white px-3 py-2 text-sm font-semibold text-neutral-700 transition hover:border-zentise-red/40 hover:text-zentise-red dark:border-neutral-600 dark:bg-neutral-900 dark:text-neutral-200 dark:hover:text-white"
              aria-label="Next slide"
            >
              →
            </button>
          </div>
          <p className="text-center text-[11px] text-neutral-500 dark:text-neutral-400 sm:border-l sm:border-neutral-200 sm:pl-4 dark:sm:border-neutral-700">
            <span className="font-medium text-neutral-600 dark:text-neutral-300">{labels[index]}</span>
          </p>
        </div>
      </div>
    </section>
  );
}
