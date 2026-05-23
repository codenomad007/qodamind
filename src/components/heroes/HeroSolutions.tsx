"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { useConsultation } from "@/contexts/ConsultationContext";

export function HeroSolutions() {
  const { openModal } = useConsultation();

  return (
    <section className="relative overflow-hidden border-b border-neutral-200/80 bg-white dark:border-neutral-800 dark:bg-neutral-950">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-zentise-red/30 to-transparent" />
      <div className="relative mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="max-w-3xl">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-sm font-semibold uppercase tracking-widest text-zentise-red"
          >
            Solutions
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.05 }}
            className="mt-4 text-4xl font-semibold tracking-tight text-neutral-900 dark:text-white sm:text-5xl"
          >
            End-to-end delivery for{" "}
            <span className="text-zentise-red">web, mobile, and AI</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="mt-6 text-lg leading-relaxed text-neutral-600 dark:text-neutral-300"
          >
            From discovery to production, we align product, engineering, and AI so you scale with
            confidence—whether you are modernizing legacy systems or launching net-new experiences.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 }}
            className="mt-10 flex flex-wrap gap-3"
          >
            <button
              type="button"
              onClick={openModal}
              className="inline-flex items-center justify-center rounded-lg bg-zentise-red px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-qodamind-indigo"
            >
              Plan your roadmap
            </button>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center rounded-lg border border-neutral-200 bg-white px-5 py-3 text-sm font-semibold text-neutral-800 transition hover:border-zentise-red/35 hover:text-zentise-red dark:border-neutral-600 dark:bg-neutral-950 dark:text-neutral-100 dark:hover:border-zentise-red/45"
            >
              Contact the team
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
