"use client";

import { motion } from "framer-motion";

const values = [
  {
    title: "Clarity over noise",
    body: "We translate complex technology choices into decisions your stakeholders can stand behind.",
  },
  {
    title: "Ownership end-to-end",
    body: "From first prototype to on-call—we stay accountable for reliability and user outcomes.",
  },
  {
    title: "Ethical AI by default",
    body: "Safety, privacy, and observability are built in—not bolted on after launch.",
  },
];

export function AboutContent() {
  return (
    <>
      <section className="border-b border-neutral-200 bg-white dark:border-neutral-800 dark:bg-neutral-950">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-3xl"
          >
            <h2 className="text-2xl font-semibold tracking-tight text-neutral-900 dark:text-white sm:text-3xl">
              Built for teams that cannot afford surprises
            </h2>
            <p className="mt-4 text-lg text-neutral-600 dark:text-neutral-300">
              qodamind was founded on a simple premise: enterprises should not juggle dozens of vendors
              to ship modern software. Our model brings product strategy, engineering, mobile, cloud,
              and AI under one accountable roof—similar to how global IT leaders run large programs,
              tuned for faster cycles.
            </p>
            <p className="mt-4 text-neutral-600 dark:text-neutral-300">
              Whether you are modernizing a revenue-critical workflow or launching a new digital
              channel, we embed with your teams and leave behind playbooks, not dependencies.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <h2 className="text-2xl font-semibold tracking-tight text-neutral-900 dark:text-white sm:text-3xl">
          How we work
        </h2>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {values.map((v, i) => (
            <motion.article
              key={v.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              whileHover={{ y: -3 }}
              className="rounded-2xl border border-neutral-200 bg-neutral-50/60 p-6 transition-shadow hover:shadow-md dark:border-neutral-700 dark:bg-neutral-900/60"
            >
              <h3 className="text-lg font-semibold text-zentise-red">{v.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-neutral-600 dark:text-neutral-300">
                {v.body}
              </p>
            </motion.article>
          ))}
        </div>
      </section>
    </>
  );
}
