"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { StatsBar } from "@/components/StatsBar";
import { HeroFloatingOrbs } from "@/components/heroes/HeroFloatingOrbs";
import { useConsultation } from "@/contexts/ConsultationContext";

type Props = { slide?: boolean };

export function HeroHome({ slide = false }: Props) {
  const { openModal } = useConsultation();

  const shell =
    slide
      ? "relative h-full min-h-[min(58vh,480px)] overflow-hidden bg-white dark:bg-neutral-950"
      : "relative overflow-hidden border-b border-neutral-200/80 bg-white dark:border-neutral-800 dark:bg-neutral-950";

  return (
    <div className={shell}>
      <div
        className="pointer-events-none absolute inset-0 animate-shimmer-line opacity-70"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute inset-0 animate-hero-wash opacity-90"
        aria-hidden
      />
      <HeroFloatingOrbs variant="primary" />

      <div className="relative mx-auto max-w-6xl px-4 pb-12 pt-12 sm:px-6 lg:px-8 lg:pb-16 lg:pt-16">
        <div className="grid gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:items-start lg:gap-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="text-sm font-semibold uppercase tracking-widest text-zentise-red">
              One partner · Web, mobile, AI &amp; ERP
            </p>
            <h1 className="mt-4 text-4xl font-semibold tracking-tight text-neutral-900 dark:text-white sm:text-5xl lg:text-[3.25rem] lg:leading-[1.1]">
              Where code meets{" "}
              <span className="text-zentise-red">intelligence</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-neutral-600 dark:text-neutral-300">
              We don&apos;t just build software—we engineer digital evolution. From intuitive mobile
              apps to sophisticated Gen AI integrations, qodamind turns your &quot;what if&quot; into
              &quot;what&apos;s next&quot;—with the same accountable delivery model enterprises expect
              from a serious engineering partner.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={openModal}
                className="inline-flex items-center justify-center rounded-lg bg-zentise-red px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-qodamind-indigo"
              >
                Get a free consultation
              </button>
              <Link
                href="/#tech-stack"
                className="inline-flex items-center justify-center rounded-lg border border-neutral-200 bg-white px-5 py-3 text-sm font-semibold text-neutral-900 transition hover:border-zentise-red/40 hover:text-zentise-red dark:border-neutral-600 dark:bg-neutral-950 dark:text-white dark:hover:border-zentise-red/50"
              >
                View our tech stack
              </Link>
            </div>

            <div className="mt-8">
              <p className="text-xs font-semibold uppercase tracking-wider text-neutral-500 dark:text-neutral-400">
                Trusted delivery metrics
              </p>
              <div className="mt-4">
                <StatsBar />
              </div>
            </div>
          </motion.div>

          <motion.div
            className="lg:pt-1"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="rounded-2xl border border-neutral-200/90 bg-neutral-50/80 p-6 shadow-sm dark:border-neutral-700 dark:bg-neutral-900/60">
              <p className="text-sm font-semibold text-neutral-900 dark:text-white">
                How we work with you
              </p>
              <ul className="mt-4 space-y-3 text-sm leading-relaxed text-neutral-600 dark:text-neutral-300">
                <li className="flex gap-2">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-zentise-red" />
                  Discovery and a clear proposal—timeline, scope, and ownership spelled out up front.
                </li>
                <li className="flex gap-2">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-neutral-400 dark:bg-neutral-500" />
                  Dedicated squads with visible progress: demos, metrics, and no black-box delivery.
                </li>
                <li className="flex gap-2">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-neutral-400 dark:bg-neutral-500" />
                  Long-term support options when you want us to run, improve, and scale what we ship.
                </li>
              </ul>
              <p className="mt-5 text-sm text-neutral-600 dark:text-neutral-400">
                Ready when you are—use{" "}
                <button
                  type="button"
                  onClick={openModal}
                  className="font-semibold text-zentise-red underline-offset-2 hover:underline"
                >
                  free consultation
                </button>{" "}
                or{" "}
                <Link
                  href="/contact"
                  className="font-semibold text-zentise-red underline-offset-2 hover:underline"
                >
                  contact us
                </Link>{" "}
                with a brief.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
