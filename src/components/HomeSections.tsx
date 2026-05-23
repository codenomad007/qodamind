"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { LeadForm } from "@/components/LeadForm";
import { useConsultation } from "@/contexts/ConsultationContext";

const services = [
  {
    roman: "I",
    title: "Web presence & portals",
    body: "Your digital storefront should do more than look good—it should perform. We build high-speed, SEO-optimized sites and secure client portals that act as the heartbeat of your online identity.",
    detail:
      "Corporate sites, e-commerce, customer portals, and CMS integration—paired with analytics, accessibility, and the operational rigor we bring to every engagement.",
    accent: "red" as const,
  },
  {
    roman: "II",
    title: "Full-stack development (FE / BE / DB)",
    body: "We handle the heavy lifting across the stack: responsive frontends, robust server-side logic, and scalable database design so your application stays fast, secure, and future-proof.",
    detail: "Typical stacks: React / Angular, Node.js / Python, SQL / NoSQL—with CI/CD, observability, and security reviews baked in.",
    accent: "blue" as const,
  },
  {
    roman: "III",
    title: "Mobile app engineering (Android & iOS)",
    body: "The world is mobile-first, and so are we. Native and cross-platform experiences that feel natural, look polished, and keep users coming back.",
    detail: "Native Android & iOS, Flutter & React Native, store readiness, analytics, and app store optimization.",
    accent: "red" as const,
  },
  {
    roman: "IV",
    title: "Custom ERP solutions",
    body: "Stop fighting fragmented tools. We design ERP-style systems around your workflows—resources, automation, and real-time insight in one accountable build.",
    detail: "Ideal when off-the-shelf ERPs miss your process: integrations, permissions, reporting, and phased rollout with your operations team.",
    accent: "blue" as const,
  },
  {
    roman: "V",
    title: "Generative AI & machine learning",
    body: "Don't just talk about the future—integrate it. LLMs and Gen AI for automation, support bots, and predictive insight—grounded in your data and governance.",
    detail: "LLM integration, custom prompt engineering, evaluation, logging, and AI-driven automation alongside your existing platforms.",
    accent: "red" as const,
  },
];

const industries = [
  {
    title: "Media & digital communities",
    body: "High-traffic publishing, engagement loops, and monetization experiments with resilient backends.",
    points: ["Content velocity", "Personalization", "Ad & subscription stacks"],
  },
  {
    title: "Sports & fan engagement",
    body: "Live scores, communities, and mobile experiences tuned for peak-event traffic and low latency.",
    points: ["Real-time data", "Mobile-first UX", "Operational runbooks"],
  },
  {
    title: "Education & academies",
    body: "Learning portals, assessments, and parent communication with accessibility and privacy in mind.",
    points: ["LMS integrations", "Secure access", "Analytics for outcomes"],
  },
];

const whyRows = [
  {
    feature: "End-to-end ownership",
    meaning:
      "From the first database schema to the final UI pixel, we stay accountable—similar to how global integrators run programs, tuned for faster cycles.",
  },
  {
    feature: "Scalable by design",
    meaning:
      "We architect for your 100th user and your millionth at the same time: performance budgets, caching, and cost-aware cloud patterns.",
  },
  {
    feature: "AI-integrated",
    meaning:
      "AI isn't a bolt-on brochure bullet—it's a core multiplier woven into workflows, support, and decisioning where it actually earns ROI.",
  },
  {
    feature: "Agile delivery",
    meaning:
      "Sprint-based execution with transparent updates—you see progress in weeks, with clear milestones and a single thread to leadership.",
  },
];

const qodaSteps = [
  {
    title: "Discover",
    body: "We dive deep into your business logic, constraints, and pain points—so scope reflects reality, not assumptions.",
  },
  {
    title: "Architect",
    body: "Blueprint time: full-stack, mobile, ERP, or AI—mapped to risk, compliance, and how your teams actually operate.",
  },
  {
    title: "Execute",
    body: "Sprint-based development with demos, backlog hygiene, and room to adapt without losing delivery predictability.",
  },
  {
    title: "Evolve",
    body: "Post-launch support, hardening, and AI-driven optimizations as usage and data teach us what to improve next.",
  },
];

const insights = [
  {
    title: "Why enterprises consolidate vendors",
    excerpt:
      "Fragmented delivery slows releases. A single accountable partner reduces handoffs, clarifies ownership, and speeds audits.",
    tag: "Strategy",
  },
  {
    title: "Shipping AI without shadow IT",
    excerpt:
      "Ground models in approved data, trace prompts, and measure quality—before scale—so compliance stays aligned.",
    tag: "AI",
  },
  {
    title: "Mobile as a growth channel",
    excerpt:
      "When web and app share a domain model, analytics stay consistent and experiments compound across surfaces.",
    tag: "Engineering",
  },
];

const fade = {
  hidden: { opacity: 0, y: 16 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] as const },
  },
};

export function HomeSections() {
  const { openModal } = useConsultation();

  return (
    <>
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
          variants={{ show: { transition: { staggerChildren: 0.06 } } }}
          className="max-w-3xl"
        >
          <motion.p
            variants={fade}
            className="text-sm font-semibold uppercase tracking-widest text-zentise-red"
          >
            About qodamind
          </motion.p>
          <motion.h2
            variants={fade}
            className="mt-3 text-2xl font-semibold tracking-tight text-neutral-900 dark:text-white sm:text-3xl"
          >
            Great code is a given. Great thinking is our difference.
          </motion.h2>
          <motion.p variants={fade} className="mt-4 text-lg text-neutral-600 dark:text-neutral-300">
            At qodamind, we believe technology should be an invisible engine driving your success.
            Founded by engineers who care about outcomes—not just tickets—we bridge complex backend
            architecture and seamless user experiences. Whether you need your first MVP or you are
            scaling with custom ERP and AI, we bring the{" "}
            <span className="font-semibold text-neutral-900 dark:text-white">mind</span> to your{" "}
            <span className="font-semibold text-neutral-900 dark:text-white">code</span>—with
            roadmaps, accountable squads, and measurable value like you would expect from a tier-one
            delivery partner.
          </motion.p>
        </motion.div>
      </section>

      <section
        id="tech-stack"
        className="scroll-mt-24 border-y border-neutral-200 bg-neutral-50/90 dark:border-neutral-800 dark:bg-neutral-900/50"
      >
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-80px" }}
            variants={{ show: { transition: { staggerChildren: 0.06 } } }}
            className="max-w-2xl"
          >
            <motion.p
              variants={fade}
              className="text-sm font-semibold uppercase tracking-widest text-zentise-red"
            >
              Our services
            </motion.p>
            <motion.h2
              variants={fade}
              className="mt-3 text-3xl font-semibold tracking-tight text-neutral-900 dark:text-white sm:text-4xl"
            >
              Core offerings—from web and ERP to Gen AI
            </motion.h2>
            <motion.p variants={fade} className="mt-4 text-lg text-neutral-600 dark:text-neutral-300">
              A practical menu aligned to how teams buy work today. Each line blends product craft with
              engineering depth; we phase scope so you see progress early and scale investment with
              proof.
            </motion.p>
          </motion.div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2">
            {services.map((s, i) => (
              <motion.article
                key={s.title}
                initial={{ opacity: 0, y: 24, rotateX: -6 }}
                whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                whileHover={{
                  y: -6,
                  transition: { type: "spring", stiffness: 420, damping: 20 },
                }}
                style={{ transformPerspective: 900 }}
                className="card-red-hue-left flex flex-col rounded-2xl border border-neutral-200/90 p-6 shadow-sm transition-[box-shadow,border-color] duration-300 hover:border-zentise-red/30 hover:shadow-lg hover:shadow-zentise-red/5 dark:border-neutral-700 dark:hover:border-zentise-red/35"
              >
                <div className="mb-3 flex items-center gap-3">
                  <span className="text-xs font-bold tabular-nums text-zentise-red">{s.roman}</span>
                  <motion.div
                    className={`h-1 flex-1 max-w-[3rem] rounded-full ${
                      s.accent === "blue" ? "bg-zentise-blue" : "bg-zentise-red"
                    }`}
                    initial={{ scaleX: 0.6, opacity: 0.8 }}
                    whileInView={{ scaleX: 1, opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.06 + 0.15, duration: 0.45 }}
                  />
                </div>
                <h3 className="text-lg font-semibold text-neutral-900 dark:text-white">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-neutral-600 dark:text-neutral-300">
                  {s.body}
                </p>
                <p className="mt-3 border-t border-neutral-100 pt-3 text-sm leading-relaxed text-neutral-500 dark:border-neutral-800 dark:text-neutral-400">
                  {s.detail}
                </p>
                <Link
                  href="/solutions"
                  className="mt-4 inline-flex text-sm font-semibold text-zentise-red transition hover:underline"
                >
                  Map to solutions →
                </Link>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-3xl"
        >
          <p className="text-sm font-semibold uppercase tracking-widest text-zentise-red">
            Industries
          </p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-neutral-900 dark:text-white sm:text-4xl">
            Where we create impact
          </h2>
          <p className="mt-4 text-lg text-neutral-600 dark:text-neutral-300">
            Domain context plus engineering depth—so solutions fit how your business runs, not how a
            generic playbook says it should.
          </p>
        </motion.div>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {industries.map((ind, i) => (
            <motion.div
              key={ind.title}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.06 }}
              whileHover={{ scale: 1.02 }}
              className="rounded-2xl border border-neutral-200 bg-white p-6 shadow-sm transition-shadow duration-300 hover:shadow-md dark:border-neutral-700 dark:bg-neutral-950"
            >
              <h3 className="text-lg font-semibold text-zentise-red">{ind.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-neutral-600 dark:text-neutral-300">
                {ind.body}
              </p>
              <ul className="mt-4 space-y-2 border-t border-neutral-100 pt-4 text-xs font-medium uppercase tracking-wide text-neutral-500 dark:border-neutral-800 dark:text-neutral-400">
                {ind.points.map((p) => (
                  <li key={p}>• {p}</li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="border-y border-neutral-200 bg-neutral-50/80 dark:border-neutral-800 dark:bg-neutral-900/40">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-2xl"
          >
            <p className="text-sm font-semibold uppercase tracking-widest text-zentise-red">
              Why choose qodamind?
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-neutral-900 dark:text-white sm:text-4xl">
              What it means for you
            </h2>
            <p className="mt-4 text-lg text-neutral-600 dark:text-neutral-300">
              Principles we operate on—so you get clarity, velocity, and an honest path from prototype
              to production.
            </p>
          </motion.div>

          <div className="mt-10 overflow-hidden rounded-2xl border border-neutral-200 dark:border-neutral-700">
            <div className="hidden grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)] gap-0 bg-neutral-900 text-xs font-bold uppercase tracking-wider text-white dark:bg-neutral-800 md:grid">
              <div className="border-b border-neutral-700 px-5 py-4 dark:border-neutral-600">Feature</div>
              <div className="border-b border-l border-neutral-700 px-5 py-4 dark:border-neutral-600">
                What it means for you
              </div>
            </div>
            <div className="divide-y divide-neutral-200 dark:divide-neutral-700">
              {whyRows.map((row, i) => (
                <motion.div
                  key={row.feature}
                  initial={{ opacity: 0, x: -8 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.05 }}
                  className="grid gap-4 p-5 md:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)] md:gap-0 md:p-0"
                >
                  <div className="font-semibold text-neutral-900 dark:text-white md:border-r md:border-neutral-200 md:px-5 md:py-4 dark:md:border-neutral-700">
                    <span className="md:hidden text-xs font-bold uppercase tracking-wider text-zentise-red">
                      Feature ·{" "}
                    </span>
                    {row.feature}
                  </div>
                  <div className="text-sm leading-relaxed text-neutral-600 dark:text-neutral-300 md:px-5 md:py-4">
                    {row.meaning}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-2xl"
        >
          <p className="text-sm font-semibold uppercase tracking-widest text-zentise-red">
            The Qoda process
          </p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-neutral-900 dark:text-white sm:text-4xl">
            From discovery to evolution
          </h2>
          <p className="mt-4 text-lg text-neutral-600 dark:text-neutral-300">
            A simple spine you can explain to stakeholders—without hiding the rigor underneath.
          </p>
        </motion.div>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {qodaSteps.map((step, i) => (
            <motion.div
              key={step.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.07 }}
              whileHover={{ y: -4 }}
              className="relative rounded-2xl border border-neutral-200 bg-white p-6 shadow-sm dark:border-neutral-700 dark:bg-neutral-950"
            >
              <span className="text-3xl font-semibold tabular-nums text-zentise-red/30 dark:text-zentise-red/40">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-2 text-lg font-semibold text-neutral-900 dark:text-white">
                {step.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-neutral-600 dark:text-neutral-300">
                {step.body}
              </p>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-3xl"
        >
          <p className="text-sm font-semibold uppercase tracking-widest text-zentise-red">
            Perspectives
          </p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-neutral-900 dark:text-white sm:text-4xl">
            Ideas for builders and buyers
          </h2>
          <p className="mt-4 text-lg text-neutral-600 dark:text-neutral-300">
            Short reads on strategy, AI, and mobile—grounded in delivery reality, not slide-deck hype.
          </p>
        </motion.div>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {insights.map((card, i) => (
            <motion.article
              key={card.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              whileHover={{ y: -4 }}
              className="card-red-hue-left flex flex-col rounded-2xl border border-neutral-200 p-6 shadow-sm transition-shadow hover:shadow-md dark:border-neutral-700"
            >
              <span className="text-[10px] font-bold uppercase tracking-widest text-zentise-red">
                {card.tag}
              </span>
              <h3 className="mt-3 text-lg font-semibold text-neutral-900 dark:text-white">
                {card.title}
              </h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-neutral-600 dark:text-neutral-300">
                {card.excerpt}
              </p>
              <button
                type="button"
                onClick={openModal}
                className="mt-6 text-left text-sm font-semibold text-zentise-red hover:underline"
              >
                Discuss with us →
              </button>
            </motion.article>
          ))}
        </div>
      </section>

      <section className="border-y border-neutral-200 bg-neutral-50/80 dark:border-neutral-800 dark:bg-neutral-900/40">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
          <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
            <div className="max-w-xl">
              <h2 className="text-2xl font-semibold tracking-tight text-neutral-900 dark:text-white sm:text-3xl">
                Ready to build something brilliant?
              </h2>
              <p className="mt-3 text-neutral-600 dark:text-neutral-300">
                Let&apos;s talk about your project—scope, stack, and timeline. We combine enterprise-grade
                practices with startup speed: fixed-scope programs, pods, or outcome-aligned milestones.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={openModal}
                className="rounded-lg bg-zentise-red px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-qodamind-indigo"
              >
                Get a free consultation
              </button>
              <Link
                href="/contact"
                className="rounded-lg border border-neutral-200 bg-white px-5 py-3 text-sm font-semibold text-neutral-800 transition hover:border-zentise-red/35 dark:border-neutral-600 dark:bg-neutral-950 dark:text-neutral-100 dark:hover:border-zentise-red/40"
              >
                Contact us
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:items-start">
          <motion.div
            initial={{ opacity: 0, x: -8 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <p className="text-sm font-semibold uppercase tracking-widest text-zentise-red">
              Contact us
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-neutral-900 dark:text-white">
              Tell us what success looks like
            </h2>
            <p className="mt-4 text-neutral-600 dark:text-neutral-300">
              Send a detailed brief below—we route it to the right practice lead. Prefer a quick
              conversation first? Use{" "}
              <strong className="font-semibold text-neutral-900 dark:text-white">Requirements</strong>{" "}
              in the header anytime.
            </p>
            <p className="mt-4 text-sm text-neutral-500 dark:text-neutral-400">
              Expect a practical reply: scope outline, timeline bands, recommended team shape, and a
              suggested next workshop—without enterprise paperwork drag.
            </p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <LeadForm variant="full" idPrefix="home-bottom" />
          </motion.div>
        </div>
      </section>
    </>
  );
}
