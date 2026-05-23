"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { HeroFloatingOrbs } from "@/components/heroes/HeroFloatingOrbs";
import { useConsultation } from "@/contexts/ConsultationContext";

const highlights = [
  {
    title: "Digital engineering",
    body: "Web platforms, APIs, and integrations built for scale and compliance.",
    href: "/solutions#digital-engineering",
  },
  {
    title: "Mobile & experience",
    body: "Android and iOS apps with shared cores, analytics, and release discipline.",
    href: "/solutions#mobile-experience",
  },
  {
    title: "AI & data",
    body: "Practical LLM workflows, retrieval, and evaluation tied to your governance.",
    href: "/solutions#ai-data",
  },
  {
    title: "Cloud & platforms",
    body: "Landing zones, platform engineering, and observability your teams can run.",
    href: "/solutions#cloud-platforms",
  },
];

type Props = { slide?: boolean };

export function HeroHomeSolutions({ slide = false }: Props) {
  const { openModal } = useConsultation();

  const shell = slide
    ? "relative h-full min-h-[min(58vh,480px)] overflow-y-auto overflow-x-hidden bg-gradient-to-b from-neutral-50 to-white dark:from-neutral-950 dark:to-neutral-950"
    : "relative overflow-hidden border-b border-neutral-200/80 bg-gradient-to-b from-neutral-50 to-white dark:border-neutral-800 dark:from-neutral-950 dark:to-neutral-950";

  return (
    <div className={shell}>
      <div
        className="pointer-events-none absolute inset-0 animate-hero-wash opacity-80"
        aria-hidden
      />
      <HeroFloatingOrbs variant="solutions" />
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-px overflow-hidden bg-gradient-to-r from-transparent via-zentise-red/25 to-transparent"
        aria-hidden
      >
        <div className="h-full w-[40%] animate-hero-border-flow bg-gradient-to-r from-transparent via-zentise-red/40 to-transparent" />
      </div>

      <div className="relative mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-3xl"
        >
          <p className="text-sm font-semibold uppercase tracking-widest text-zentise-red">
            Solutions
          </p>
          <h2 className="mt-4 text-3xl font-semibold tracking-tight text-neutral-900 dark:text-white sm:text-4xl lg:text-[2.75rem] lg:leading-tight">
            One partner for <span className="text-zentise-red">web, mobile, cloud, and AI</span>
          </h2>
          <p className="mt-6 text-lg leading-relaxed text-neutral-600 dark:text-neutral-300">
            Whether you are modernizing a core system or launching a new channel, we structure delivery
            the way global integrators do—clear phases, accountable squads, and outcomes you can
            measure. Explore each practice below or see the full solutions catalog.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/solutions"
              className="inline-flex items-center justify-center rounded-lg bg-zentise-red px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-qodamind-indigo"
            >
              View all solutions
            </Link>
            <button
              type="button"
              onClick={openModal}
              className="inline-flex items-center justify-center rounded-lg border border-neutral-200 bg-white px-5 py-3 text-sm font-semibold text-neutral-800 transition hover:border-zentise-red/35 hover:text-zentise-red dark:border-neutral-600 dark:bg-neutral-950 dark:text-neutral-100 dark:hover:border-zentise-red/45"
            >
              Talk to an architect
            </button>
          </div>
        </motion.div>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {highlights.map((item, i) => (
            <motion.div
              key={item.href}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ delay: i * 0.06, duration: 0.45 }}
            >
              <motion.div
                animate={{ y: [0, -4, 0] }}
                transition={{
                  duration: 6 + i * 0.5,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: i * 0.4,
                }}
              >
                <Link
                  href={item.href}
                  className="flex h-full flex-col rounded-2xl border border-neutral-200/90 bg-white p-5 shadow-sm transition-all duration-300 hover:border-zentise-red/35 hover:shadow-md dark:border-neutral-700 dark:bg-neutral-900"
                >
                  <span className="text-xs font-bold uppercase tracking-wide text-zentise-red">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-3 text-base font-semibold text-neutral-900 dark:text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-neutral-600 dark:text-neutral-300">
                    {item.body}
                  </p>
                  <span className="mt-4 text-sm font-semibold text-zentise-red">Learn more →</span>
                </Link>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
