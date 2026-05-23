import Link from "next/link";
import { BrandLockup } from "@/components/BrandLockup";
import { CONTACT_LOCATION, SOCIAL_LINKEDIN, SOCIAL_X } from "@/lib/site-contact";

export function SiteFooter() {
  const hasSocial = Boolean(SOCIAL_LINKEDIN || SOCIAL_X);

  return (
    <footer className="mt-auto border-t border-neutral-200 bg-white dark:border-qodamind-indigo-muted/30 dark:bg-neutral-950/80">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="rounded-2xl border border-neutral-200 bg-neutral-50/80 px-6 py-10 dark:border-qodamind-violet/15 dark:bg-qodamind-indigo/[0.06] sm:px-10">
          <h2 className="text-xl font-semibold tracking-tight text-neutral-900 dark:text-white sm:text-2xl">
            Ready to build something brilliant?
          </h2>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-neutral-600 dark:text-neutral-300">
            Let&apos;s talk about your project—scope, stack, and how we work. Reach us by email or the
            contact page; we typically respond within one business day.
          </p>
          <ul className="mt-6 flex flex-col gap-2 text-sm text-neutral-700 dark:text-neutral-300 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-6 sm:gap-y-2">
            <li>
              <span className="text-neutral-500 dark:text-neutral-500" aria-hidden>
                📍{" "}
              </span>
              {CONTACT_LOCATION}
            </li>
            <li>
              <span className="text-neutral-500 dark:text-neutral-500" aria-hidden>
                📧{" "}
              </span>
              <Link href="/contact#emails" className="font-medium text-zentise-red hover:underline">
                Email us (contact page)
              </Link>
            </li>
            {hasSocial && (
              <li className="flex flex-wrap gap-4">
                {SOCIAL_LINKEDIN ? (
                  <a
                    href={SOCIAL_LINKEDIN}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-zentise-red hover:underline"
                  >
                    LinkedIn
                  </a>
                ) : null}
                {SOCIAL_X ? (
                  <a
                    href={SOCIAL_X}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-zentise-red hover:underline"
                  >
                    X (Twitter)
                  </a>
                ) : null}
              </li>
            )}
          </ul>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/contact"
              className="inline-flex rounded-lg bg-zentise-red px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-qodamind-indigo"
            >
              Contact us
            </Link>
            <Link
              href="/packages"
              className="inline-flex rounded-lg border border-neutral-200 bg-white px-5 py-2.5 text-sm font-semibold text-neutral-800 transition hover:border-zentise-red/35 dark:border-neutral-600 dark:bg-neutral-950 dark:text-neutral-100"
            >
              View packages
            </Link>
          </div>
        </div>

        <div className="mt-12 grid gap-10 md:grid-cols-4">
          <div>
            <BrandLockup size="footer" />
            <p className="mt-4 text-sm leading-relaxed text-neutral-600 dark:text-neutral-400">
              Mindful ideas. Intelligent solutions.—web, mobile, ERP, and Gen AI—with structured
              delivery and outcomes you can measure.
            </p>
          </div>
          <div>
            <p className="text-sm font-semibold text-neutral-900 dark:text-white">Company</p>
            <ul className="mt-4 space-y-2 text-sm text-neutral-600 dark:text-neutral-400">
              <li>
                <Link href="/about" className="hover:text-zentise-red">
                  About us
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-zentise-red">
                  Contact
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <p className="text-sm font-semibold text-neutral-900 dark:text-white">Offerings</p>
            <ul className="mt-4 space-y-2 text-sm text-neutral-600 dark:text-neutral-400">
              <li>
                <Link href="/solutions" className="hover:text-zentise-red">
                  Solutions
                </Link>
              </li>
              <li>
                <Link href="/packages" className="hover:text-zentise-red">
                  Packages
                </Link>
              </li>
              <li>
                <Link href="/#tech-stack" className="hover:text-zentise-red">
                  Tech stack &amp; services
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <p className="text-sm font-semibold text-neutral-900 dark:text-white">Connect</p>
            <p className="mt-4 text-sm text-neutral-600 dark:text-neutral-400">
              <Link href="/contact#emails" className="hover:text-zentise-red">
                Email addresses &amp; form →
              </Link>
            </p>
            <p className="mt-2 text-xs text-neutral-500 dark:text-neutral-500">{CONTACT_LOCATION}</p>
          </div>
        </div>
        <p className="mt-12 border-t border-neutral-200 pt-8 text-center text-xs text-neutral-500 dark:border-neutral-800 dark:text-neutral-500">
          © {new Date().getFullYear()} qodamind. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
