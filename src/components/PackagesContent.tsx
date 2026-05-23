"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { useConsultation } from "@/contexts/ConsultationContext";

const packages = [
  {
    id: "starter",
    name: "Starter",
    tagline: "Front-end sites with a steady monthly rhythm",
    items: [
      "Front-end engineered marketing and product sites—responsive, accessible, and built for performance",
      "Monthly update cadence: content and layout refinements, minor UI improvements, and agreed maintenance",
      "Component-driven structure and documentation so your team or ours can extend the site cleanly",
      "Deployment and hosting guidance; releases planned so you always know what ships each month",
    ],
  },
  {
    id: "pro",
    name: "Pro",
    tagline: "Full-stack web application",
    items: [
      "End-to-end web application: front end, APIs, authentication, and data layer tailored to your product",
      "Integrated delivery with QA, staging, and production releases plus observability hooks",
      "Operational basics: error handling, backups or restore strategy where applicable, and sensible security defaults",
      "Roadmap-friendly iterations—one accountable squad aligned to your milestones",
    ],
  },
  {
    id: "ultra",
    name: "Ultra",
    tagline: "Web app plus native iOS and Android",
    items: [
      "Full-stack web application as the core product surface, with scope aligned to your roadmap",
      "Companion iOS and Android apps—native or cross-platform—consistent with your brand and flows",
      "Mobile release support: store listings, build pipelines, and coordinated web + app ship plans",
      "Unified backlog across web and mobile so features stay in sync where it matters",
    ],
  },
] as const;

const aiUpgrade = {
  name: "AI upgrade",
  tagline: "Optional on Starter, Pro, or Ultra—quoted on top of your base package",
  items: [
    "Practical AI features: assistants, summarization, classification, or workflow automation grounded in your data",
    "Retrieval and knowledge wiring (RAG-style) with evaluation and guardrails suited to your risk profile",
    "Integration with the models and providers you approve—no surprise lock-in",
    "Priced separately: we scope the AI slice after your base package so costs stay transparent",
  ],
} as const;

const fade = {
  hidden: { opacity: 0, y: 14 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] as const },
  },
};

export function PackagesContent() {
  const { openModal } = useConsultation();

  return (
    <>
      <section className="relative overflow-hidden border-b border-neutral-200/80 bg-white dark:border-neutral-800 dark:bg-neutral-950">
        <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-zentise-red/40 to-transparent" />
        <div className="relative mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="max-w-3xl"
          >
            <p className="text-sm font-semibold uppercase tracking-widest text-zentise-red">
              Packages
            </p>
            <h1 className="mt-4 text-4xl font-semibold tracking-tight text-neutral-900 dark:text-white sm:text-5xl">
              Engagement shapes that scale with you
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-neutral-600 dark:text-neutral-300">
              Every package is scoped after we understand your goals—we do not publish fixed fees here.
              Choose a base line—Starter (front-end sites with monthly updates), Pro (full-stack web
              app), or Ultra (web plus iOS and Android). Add an optional AI upgrade on any tier; we
              quote it as an extra layer on top of your base scope.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={openModal}
                className="inline-flex items-center justify-center rounded-lg bg-zentise-red px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-qodamind-indigo"
              >
                Discuss requirements
              </button>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center rounded-lg border border-neutral-200 bg-white px-5 py-3 text-sm font-semibold text-neutral-800 transition hover:border-zentise-red/40 hover:text-zentise-red dark:border-neutral-600 dark:bg-neutral-900 dark:text-neutral-100 dark:hover:border-zentise-red/50"
              >
                Contact form
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-60px" }}
          variants={{ show: { transition: { staggerChildren: 0.07 } } }}
          className="max-w-2xl"
        >
          <motion.p variants={fade} className="text-sm font-semibold uppercase tracking-widest text-zentise-red">
            What we include
          </motion.p>
          <motion.h2
            variants={fade}
            className="mt-3 text-3xl font-semibold tracking-tight text-neutral-900 dark:text-white sm:text-4xl"
          >
            Three base packages plus an optional AI add-on
          </motion.h2>
          <motion.p variants={fade} className="mt-4 text-lg text-neutral-600 dark:text-neutral-300">
            Details below describe how we typically work—investment is always confirmed after a short
            requirements pass so numbers reflect your stack, regions, and risk profile. AI upgrade is
            always quoted in addition to the package you pick.
          </motion.p>
        </motion.div>

        <div className="mt-14 grid gap-8 lg:grid-cols-3">
          {packages.map((pkg, i) => (
            <motion.article
              key={pkg.id}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ delay: i * 0.06, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{
                y: -6,
                transition: { type: "spring", stiffness: 400, damping: 22 },
              }}
              className="group relative flex flex-col overflow-hidden rounded-2xl border border-neutral-200 bg-white p-8 shadow-sm transition-shadow duration-300 hover:border-zentise-red/35 hover:shadow-lg hover:shadow-zentise-red/5 dark:border-neutral-700 dark:bg-neutral-900 dark:hover:border-zentise-red/40 dark:hover:shadow-qodamind-indigo/30"
            >
              <div className="pointer-events-none absolute -right-20 -top-20 h-40 w-40 rounded-full bg-zentise-red/5 blur-3xl transition-opacity group-hover:opacity-100 dark:bg-zentise-red/10" />
              <div className="relative">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-zentise-red">
                  {String(i + 1).padStart(2, "0")}
                </p>
                <h3 className="mt-3 text-2xl font-semibold tracking-tight text-neutral-900 dark:text-white">
                  {pkg.name}
                </h3>
                <p className="mt-2 text-sm font-medium text-neutral-600 dark:text-neutral-400">
                  {pkg.tagline}
                </p>
                <ul className="mt-6 space-y-3 text-sm leading-relaxed text-neutral-600 dark:text-neutral-300">
                  {pkg.items.map((line) => (
                    <li key={line} className="flex gap-2">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-zentise-red" />
                      {line}
                    </li>
                  ))}
                </ul>
                <p className="mt-8 border-t border-neutral-100 pt-6 text-sm font-semibold text-neutral-900 dark:border-neutral-800 dark:text-white">
                  Investment: on request — tailored to your brief
                </p>
                <button
                  type="button"
                  onClick={openModal}
                  className="mt-4 text-left text-sm font-semibold text-zentise-red transition hover:underline"
                >
                  Get a tailored quote →
                </button>
              </div>
            </motion.article>
          ))}
        </div>

        <motion.article
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ delay: 0.12, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          whileHover={{
            y: -4,
            transition: { type: "spring", stiffness: 400, damping: 22 },
          }}
          className="group relative mt-10 flex flex-col overflow-hidden rounded-2xl border border-dashed border-zentise-red/35 bg-gradient-to-br from-white to-neutral-50 p-8 shadow-sm transition-shadow duration-300 hover:border-zentise-red/50 hover:shadow-lg hover:shadow-zentise-red/5 dark:from-neutral-950 dark:to-neutral-950 dark:hover:border-zentise-red/45 dark:hover:shadow-qodamind-indigo/30"
        >
          <div className="pointer-events-none absolute -right-16 -top-16 h-36 w-36 rounded-full bg-zentise-red/10 blur-3xl dark:bg-zentise-red/15" />
          <div className="relative">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-zentise-red">Add-on</p>
            <h3 className="mt-3 text-2xl font-semibold tracking-tight text-neutral-900 dark:text-white">
              {aiUpgrade.name}
            </h3>
            <p className="mt-2 text-sm font-medium text-neutral-600 dark:text-neutral-400">
              {aiUpgrade.tagline}
            </p>
            <ul className="mt-6 space-y-3 text-sm leading-relaxed text-neutral-600 dark:text-neutral-300">
              {aiUpgrade.items.map((line) => (
                <li key={line} className="flex gap-2">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-zentise-red" />
                  {line}
                </li>
              ))}
            </ul>
            <p className="mt-8 border-t border-neutral-100 pt-6 text-sm font-semibold text-neutral-900 dark:border-neutral-800 dark:text-white">
              Additional investment: on request — layered on your chosen package
            </p>
            <button
              type="button"
              onClick={openModal}
              className="mt-4 text-left text-sm font-semibold text-zentise-red transition hover:underline"
            >
              Discuss AI scope →
            </button>
          </div>
        </motion.article>
      </section>
    </>
  );
}
