"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { HeroFloatingOrbs } from "@/components/heroes/HeroFloatingOrbs";
import { useConsultation } from "@/contexts/ConsultationContext";

type Props = { slide?: boolean };

export function HeroHomeContact({ slide = false }: Props) {
  const { openModal } = useConsultation();

  const shell = slide
    ? "relative h-full min-h-[min(58vh,480px)] overflow-y-auto overflow-x-hidden bg-white dark:bg-neutral-950"
    : "relative overflow-hidden border-b border-neutral-200/80 bg-white dark:border-neutral-800 dark:bg-neutral-950";

  return (
    <div className={shell}>
      <div
        className="pointer-events-none absolute inset-0 animate-hero-wash opacity-75"
        aria-hidden
      />
      <HeroFloatingOrbs variant="contact" />

      <div className="relative mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid gap-8 lg:grid-cols-[1fr_1.05fr] lg:items-start lg:gap-10">
          <motion.div
            initial={{ opacity: 0, x: -12 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5 }}
          >
            <p className="text-sm font-semibold uppercase tracking-widest text-zentise-red">
              Get in touch
            </p>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight text-neutral-900 dark:text-white sm:text-4xl lg:text-[2.75rem] lg:leading-tight">
              Ready to build something{" "}
              <span className="text-zentise-red">brilliant</span>?
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-neutral-600 dark:text-neutral-300">
              Let&apos;s talk about your project—goals, timeline, and constraints. We route every
              submission to the right practice lead and respond with clear next steps, usually within
              one business day. For our direct email addresses, visit the{" "}
              <a href="/contact" className="font-semibold text-zentise-red hover:underline">
                contact us
              </a>{" "}
              page.
            </p>
            <ul className="mt-8 space-y-3 text-sm text-neutral-700 dark:text-neutral-300">
              <li className="flex gap-2">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-zentise-red" />
                Full project briefs welcome—scope, budget band, and success metrics.
              </li>
              <li className="flex gap-2">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-neutral-400 dark:bg-neutral-500" />
                Prefer a call first? Use &quot;Requirements&quot; in the header anytime.
              </li>
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.55, delay: 0.05 }}
          >
            <div className="rounded-2xl border border-neutral-200/90 bg-neutral-50/80 p-6 shadow-sm dark:border-neutral-700 dark:bg-neutral-900/60">
              <p className="text-sm font-semibold text-neutral-900 dark:text-white">Start here</p>
              <p className="mt-3 text-sm leading-relaxed text-neutral-600 dark:text-neutral-300">
                Share goals, timeline, and constraints on our contact page—we route every message to
                the right practice lead and usually reply within one business day.
              </p>
              <ul className="mt-5 space-y-2.5 text-sm text-neutral-700 dark:text-neutral-300">
                <li className="flex gap-2">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-zentise-red" />
                  Full briefs welcome: scope, budget band, and success metrics.
                </li>
                <li className="flex gap-2">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-neutral-400 dark:bg-neutral-500" />
                  Prefer a quick call first? Open requirements from the header anytime.
                </li>
              </ul>
              <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center rounded-lg bg-zentise-red px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-qodamind-indigo"
                >
                  Go to contact page
                </Link>
                <button
                  type="button"
                  onClick={openModal}
                  className="inline-flex items-center justify-center rounded-lg border border-neutral-200 bg-white px-5 py-3 text-sm font-semibold text-neutral-800 transition hover:border-zentise-red/35 hover:text-zentise-red dark:border-neutral-600 dark:bg-neutral-950 dark:text-neutral-100 dark:hover:border-zentise-red/45"
                >
                  Free consultation
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
