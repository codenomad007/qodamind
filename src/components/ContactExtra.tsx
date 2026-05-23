"use client";

import { motion } from "framer-motion";
import { ContactEmailList } from "@/components/ContactEmailList";
import { CONTACT_LOCATION } from "@/lib/site-contact";

export function ContactExtra() {
  return (
    <section className="border-t border-neutral-200 bg-neutral-50/80 dark:border-neutral-800 dark:bg-neutral-900/40">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="grid gap-10 md:grid-cols-3"
        >
          <div>
            <h2 className="text-xl font-semibold text-neutral-900 dark:text-white">Direct contact</h2>
            <ContactEmailList className="mt-3 text-sm leading-relaxed text-neutral-600 dark:text-neutral-300" />
            <p className="mt-4 text-sm text-neutral-500 dark:text-neutral-400">
              Form submissions are sent to both addresses via FormSubmit. The first time each inbox
              receives a submission, check that inbox to activate FormSubmit for that address.
            </p>
          </div>
          <div>
            <h2 className="text-xl font-semibold text-neutral-900 dark:text-white">Locations</h2>
            <p className="mt-3 text-sm leading-relaxed text-neutral-600 dark:text-neutral-300">
              Presence in{" "}
              <span className="font-medium text-neutral-800 dark:text-neutral-200">
                {CONTACT_LOCATION}
              </span>
              . In-person workshops in Pune, Bengaluru, and Mumbai when it helps; remote-first delivery
              everywhere else.
            </p>
          </div>
          <div>
            <h2 className="text-xl font-semibold text-neutral-900 dark:text-white">Response times</h2>
            <ul className="mt-3 space-y-2 text-sm text-neutral-600 dark:text-neutral-300">
              <li>General inquiries: within 1 business day</li>
              <li>RFP &amp; procurement: within 2 business days</li>
              <li>Production incidents (existing clients): per SLA</li>
            </ul>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
