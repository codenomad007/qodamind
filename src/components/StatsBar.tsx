"use client";

import { motion } from "framer-motion";

const stats = [
  { label: "Average sales uplift for clients", value: "38%", suffix: "" },
  { label: "Customer satisfaction score", value: "97", suffix: "%" },
  { label: "Digital products delivered", value: "120", suffix: "+" },
  { label: "Enterprise programs live", value: "15", suffix: "+" },
];

export function StatsBar() {
  return (
    <motion.div
      className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4"
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-40px" }}
      variants={{
        hidden: {},
        show: {
          transition: { staggerChildren: 0.08 },
        },
      }}
    >
      {stats.map((s) => (
        <motion.div
          key={s.label}
          variants={{
            hidden: { opacity: 0, y: 12 },
            show: { opacity: 1, y: 0 },
          }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          whileHover={{ scale: 1.02 }}
          className="rounded-xl border border-neutral-200/80 bg-white px-5 py-4 shadow-sm dark:border-qodamind-violet/12 dark:bg-qodamind-indigo/[0.05]"
        >
          <p className="text-3xl font-semibold tracking-tight text-neutral-900 dark:text-white">
            {s.value}
            <span className="text-zentise-red">{s.suffix}</span>
          </p>
          <p className="mt-2 text-sm leading-snug text-neutral-600 dark:text-neutral-400">{s.label}</p>
        </motion.div>
      ))}
    </motion.div>
  );
}
