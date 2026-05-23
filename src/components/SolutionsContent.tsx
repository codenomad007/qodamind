"use client";

import { motion } from "framer-motion";

type AccordionBlock = {
  id: string;
  title: string;
  intro: string;
  bullets: string[];
  detail: string;
};

const accordions: AccordionBlock[] = [
  {
    id: "digital-engineering",
    title: "DIGITAL ENGINEERING",
    intro:
      "End-to-end product and platform engineering—front-end experiences, APIs, and integration layers that behave as one system.",
    bullets: [
      "Design systems and component libraries for consistent UX at scale",
      "Microservices and modular monoliths matched to your org structure",
      "CI/CD, feature flags, and progressive delivery for safer releases",
      "Quality engineering: automation, performance budgets, and accessibility",
    ],
    detail:
      "We structure work in discovery spikes, incremental releases, and hardening phases—so stakeholders see progress weekly while risk is managed like a tier-one SI program.",
  },
  {
    id: "mobile-experience",
    title: "MOBILE & EXPERIENCE",
    intro:
      "Native and cross-platform apps with shared domain models, analytics, and release trains across Android and iOS.",
    bullets: [
      "Offline-first patterns and sync where field teams need reliability",
      "Push, deep links, and attribution wired to your marketing stack",
      "Store readiness: reviews, crash analytics, and phased rollouts",
      "Shared cores with web where it reduces duplication and cost",
    ],
    detail:
      "Experience reviews cover navigation models, performance on mid-tier devices, and accessibility—so your brand feels premium on every screen.",
  },
  {
    id: "ai-data",
    title: "AI & DATA",
    intro:
      "Applied AI with retrieval, guardrails, and observability—grounded in your documents and workflows, not generic demos.",
    bullets: [
      "LLM orchestration with policy checks and human-in-the-loop handoffs",
      "Search and RAG over approved corpora with citation and audit trails",
      "Feature stores and batch/stream pipelines for decisioning systems",
      "Evaluation harnesses: regression sets, safety tests, and drift signals",
    ],
    detail:
      "We align model choices to latency, cost, and compliance constraints—then prove value in pilots before broader rollout.",
  },
  {
    id: "cloud-platforms",
    title: "CLOUD & PLATFORMS",
    intro:
      "Landing zones, platform engineering, and FinOps-aware operations so teams self-serve safely.",
    bullets: [
      "Multi-account structures, IAM baselines, and secrets management",
      "Kubernetes or serverless patterns matched to your skill mix",
      "Observability: SLOs, tracing, and incident response playbooks",
      "Cost visibility, tagging, and right-sizing as usage grows",
    ],
    detail:
      "Platform work is staged: foundation, developer experience, then optimization—mirroring how global integrators de-risk cloud adoption.",
  },
];

export function SolutionsContent() {
  return (
    <>
      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-3xl"
        >
          <h2 className="text-2xl font-semibold tracking-tight text-neutral-900 dark:text-white sm:text-3xl">
            How programs are structured
          </h2>
          <p className="mt-4 text-neutral-600 dark:text-neutral-300">
            We align delivery to your operating model—whether you need a product squad, a platform
            team, or a time-boxed transformation wave. Expand each area for scope, deliverables, and
            how we typically phase work.
          </p>
        </motion.div>

        <div className="mt-10 space-y-3">
          {accordions.map((block, i) => (
            <motion.div
              key={block.id}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.04 }}
            >
            <details
              id={block.id}
              className="group overflow-hidden rounded-2xl border border-neutral-200 bg-white shadow-sm open:border-zentise-red/35 open:shadow-md dark:border-neutral-700 dark:bg-neutral-900 dark:open:border-zentise-red/40"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 text-sm font-bold uppercase tracking-wide text-neutral-900 marker:hidden dark:text-white [&::-webkit-details-marker]:hidden">
                <span>{block.title}</span>
                <span className="text-zentise-red transition group-open:rotate-180" aria-hidden>
                  ▼
                </span>
              </summary>
              <div className="border-t border-neutral-100 px-5 pb-5 pt-0 dark:border-neutral-800">
                <p className="pt-4 text-sm leading-relaxed text-neutral-700 dark:text-neutral-300">
                  {block.intro}
                </p>
                <ul className="mt-4 space-y-2 text-sm text-neutral-600 dark:text-neutral-400">
                  {block.bullets.map((b) => (
                    <li key={b} className="flex gap-2">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-zentise-red" />
                      {b}
                    </li>
                  ))}
                </ul>
                <p className="mt-4 rounded-xl bg-neutral-50 px-4 py-3 text-sm leading-relaxed text-neutral-600 dark:bg-neutral-950 dark:text-neutral-300">
                  {block.detail}
                </p>
              </div>
            </details>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="border-t border-neutral-200 bg-neutral-50/90 dark:border-neutral-800 dark:bg-neutral-900/50">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="grid gap-8 lg:grid-cols-3"
          >
            <motion.div
              whileHover={{ y: -4 }}
              className="rounded-2xl border border-neutral-200 bg-white p-6 shadow-sm dark:border-neutral-700 dark:bg-neutral-950"
            >
              <h3 className="text-sm font-bold uppercase tracking-wide text-zentise-red">
                Experience layer
              </h3>
              <p className="mt-3 text-sm text-neutral-600 dark:text-neutral-300">
                Design systems, responsive web, and accessibility baked into definition of done.
              </p>
            </motion.div>
            <motion.div
              whileHover={{ y: -4 }}
              className="rounded-2xl border border-neutral-200 bg-white p-6 shadow-sm dark:border-neutral-700 dark:bg-neutral-950"
            >
              <h3 className="text-sm font-bold uppercase tracking-wide text-zentise-red">
                Core systems
              </h3>
              <p className="mt-3 text-sm text-neutral-600 dark:text-neutral-300">
                APIs, integrations, and data movement with clear ownership and runbooks.
              </p>
            </motion.div>
            <motion.div
              whileHover={{ y: -4 }}
              className="rounded-2xl border border-neutral-200 bg-white p-6 shadow-sm dark:border-neutral-700 dark:bg-neutral-950"
            >
              <h3 className="text-sm font-bold uppercase tracking-wide text-zentise-red">
                Intelligence
              </h3>
              <p className="mt-3 text-sm text-neutral-600 dark:text-neutral-300">
                Models and automation with monitoring, safety, and continuous evaluation.
              </p>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </>
  );
}
