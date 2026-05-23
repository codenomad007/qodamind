"use client";

import { motion } from "framer-motion";
import { LeadForm } from "@/components/LeadForm";
import { ContactEmailList } from "@/components/ContactEmailList";

export function HeroContact() {
  return (
    <section className="relative overflow-hidden border-b border-neutral-200/80 bg-white dark:border-neutral-800 dark:bg-neutral-950">
      <div className="pointer-events-none absolute right-0 top-1/2 h-64 w-64 -translate-y-1/2 rounded-full bg-zentise-red/5 blur-3xl dark:bg-zentise-red/10" />
      <div className="relative mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-[1fr_1fr] lg:items-start">
          <motion.div
            initial={{ opacity: 0, x: -12 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
          >
            <p className="text-sm font-semibold uppercase tracking-widest text-zentise-red">
              Contact
            </p>
            <h1 className="mt-4 text-4xl font-semibold tracking-tight text-neutral-900 dark:text-white sm:text-5xl">
              Let&apos;s build what&apos;s next
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-neutral-600 dark:text-neutral-300">
              Tell us about your product goals, timelines, and constraints. Our team responds within
              one business day with clear next steps.
            </p>
            <div className="mt-6" id="emails">
              <p className="text-sm font-semibold text-neutral-900 dark:text-white">Email</p>
              <ContactEmailList className="mt-2 text-sm text-neutral-700 dark:text-neutral-300" />
            </div>
            <ul className="mt-8 space-y-3 text-sm text-neutral-700 dark:text-neutral-300">
              <li className="flex gap-2">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-zentise-red" />
                Dedicated solution architects for complex programs
              </li>
              <li className="flex gap-2">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-neutral-400 dark:bg-neutral-500" />
                Secure collaboration with transparent milestones
              </li>
              <li className="flex gap-2">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-zentise-red" />
                Global delivery with timezone-friendly standups
              </li>
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.06 }}
          >
            <LeadForm variant="full" idPrefix="hero-contact" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
