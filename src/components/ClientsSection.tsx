"use client";

import { motion } from "framer-motion";

const clients = [
  { name: "Satireshala", domain: "Media, Entertainment and ecommerce", href: "https://satireshala.com" },
  { name: "After Cricket", domain: "aftercricket.com", href: "https://aftercricket.com" },
  {
    name: "Medichalo",
    domain: "Medichalo",
    href: "https://Medichalo.com",
  },
] as const;

export function ClientsSection() {
  return (
    <section className="border-y border-neutral-200 bg-white dark:border-neutral-800 dark:bg-neutral-950">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-zentise-red">
            Trusted by teams
          </p>
          <h2 className="mt-2 text-2xl font-semibold tracking-tight text-neutral-900 dark:text-white sm:text-3xl">
            Clients who ship with qodamind
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm text-neutral-600 dark:text-neutral-300 sm:text-base">
            From media and sports communities to education—we partner across industries to launch and
            grow digital products with the same rigor you would expect from a global systems
            integrator.
          </p>
        </motion.div>

        <div className="mt-10 grid gap-4 sm:grid-cols-3">
          {clients.map((c, i) => (
            <motion.a
              key={c.domain}
              href={c.href}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.06 }}
              whileHover={{ y: -4, transition: { type: "spring", stiffness: 400, damping: 22 } }}
              className="group flex flex-col rounded-2xl border border-neutral-200 bg-neutral-50/50 px-6 py-8 text-center shadow-sm transition-shadow hover:border-zentise-red/35 hover:bg-white hover:shadow-md dark:border-neutral-700 dark:bg-neutral-900/50 dark:hover:bg-neutral-900"
            >
              <span className="text-sm font-semibold uppercase tracking-wide text-neutral-800 group-hover:text-zentise-red dark:text-neutral-100 dark:group-hover:text-zentise-red">
                {c.name}
              </span>
              <span className="mt-3 text-xs font-medium text-zentise-red underline-offset-4 group-hover:underline">
                {c.domain}
              </span>
              <span className="mt-4 text-xs text-neutral-500 dark:text-neutral-400">
                Web &amp; content platforms
              </span>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
