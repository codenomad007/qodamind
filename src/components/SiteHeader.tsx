"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { BrandLockup } from "@/components/BrandLockup";
import { SolutionsNavDropdown, SOLUTION_ANCHORS } from "@/components/SolutionsNavDropdown";
import { useConsultation } from "@/contexts/ConsultationContext";

const navBase =
  "relative rounded-lg px-3 py-2 text-xs font-semibold uppercase tracking-wider transition-colors duration-200";

function NavLink({
  href,
  active,
  children,
}: {
  href: string;
  active: boolean;
  children: React.ReactNode;
}) {
  return (
    <Link href={href} className={`${navBase} group inline-flex flex-col`}>
      <span
        className={
          active
            ? "text-zentise-red"
            : "text-neutral-700 dark:text-neutral-200 group-hover:text-neutral-900 dark:group-hover:text-qodamind-violet-soft"
        }
      >
        {children}
      </span>
      <motion.span
        className="mt-0.5 h-0.5 w-full rounded-full bg-zentise-red"
        initial={false}
        animate={{ scaleX: active ? 1 : 0, opacity: active ? 1 : 0 }}
        whileHover={{ scaleX: 1, opacity: 0.85 }}
        transition={{ type: "spring", stiffness: 380, damping: 28 }}
        style={{ originX: 0 }}
      />
    </Link>
  );
}

export function SiteHeader() {
  const pathname = usePathname();
  const { openModal } = useConsultation();

  return (
    <motion.header
      initial={{ y: -12, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className="sticky top-0 z-50 border-b border-neutral-200/80 bg-white/90 backdrop-blur-md dark:border-qodamind-violet/15 dark:bg-neutral-950/85"
    >
      <div className="mx-auto flex h-[4.25rem] max-w-6xl items-center justify-between gap-3 px-4 sm:gap-4 sm:px-6 lg:px-8">
        <div className="flex min-w-0 flex-1 items-center gap-2 sm:gap-3">
          <BrandLockup className="min-w-0" />
        </div>
        <nav className="hidden items-center gap-0.5 md:flex" aria-label="Primary">
          <NavLink href="/" active={pathname === "/"}>
            Home
          </NavLink>
          <SolutionsNavDropdown />
          <NavLink href="/packages" active={pathname === "/packages"}>
            Packages
          </NavLink>
          <NavLink href="/about" active={pathname === "/about"}>
            About us
          </NavLink>
          <NavLink href="/contact" active={pathname === "/contact"}>
            Contact us
          </NavLink>
        </nav>
        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            onClick={openModal}
            className="hidden rounded-lg border border-zentise-red/35 bg-zentise-red px-3 py-2 text-xs font-semibold uppercase tracking-wider text-white shadow-sm transition hover:bg-qodamind-indigo sm:inline-flex"
          >
            Requirements
          </button>
          <MobileNav pathname={pathname} openModal={openModal} />
        </div>
      </div>
    </motion.header>
  );
}

function MobileNav({
  pathname,
  openModal,
}: {
  pathname: string | null;
  openModal: () => void;
}) {
  return (
    <details className="relative md:hidden">
      <summary className="list-none rounded-lg border border-neutral-200 bg-neutral-50 px-3 py-2 text-xs font-semibold uppercase tracking-wider text-neutral-800 dark:border-neutral-700 dark:bg-neutral-900 dark:text-neutral-100 [&::-webkit-details-marker]:hidden">
        Menu
      </summary>
      <div className="absolute right-0 z-50 mt-2 max-h-[min(70vh,420px)] w-64 overflow-y-auto rounded-xl border border-neutral-200 bg-white py-2 shadow-lg dark:border-neutral-700 dark:bg-neutral-950">
        <Link
          href="/"
          className={`block px-4 py-2.5 text-xs font-semibold uppercase tracking-wider ${
            pathname === "/" ? "text-zentise-red" : "text-neutral-700 dark:text-neutral-200"
          }`}
        >
          Home
        </Link>
        <div className="border-t border-neutral-100 px-2 py-2 dark:border-neutral-800">
          <p className="px-2 pb-1 text-[10px] font-semibold uppercase tracking-widest text-neutral-400">
            Solutions
          </p>
          <Link
            href="/solutions"
            className={`block rounded-lg px-2 py-2 text-xs font-semibold uppercase tracking-wider ${
              pathname === "/solutions" ? "text-zentise-red" : "text-neutral-700 dark:text-neutral-200"
            }`}
          >
            All solutions
          </Link>
          {SOLUTION_ANCHORS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="block rounded-lg px-2 py-2 text-xs font-semibold uppercase tracking-wider text-neutral-600 hover:bg-neutral-50 hover:text-zentise-red dark:text-neutral-300 dark:hover:bg-neutral-900 dark:hover:text-white"
            >
              {item.label}
            </Link>
          ))}
        </div>
        <Link
          href="/packages"
          className={`block px-4 py-2.5 text-xs font-semibold uppercase tracking-wider ${
            pathname === "/packages" ? "text-zentise-red" : "text-neutral-700 dark:text-neutral-200"
          }`}
        >
          Packages
        </Link>
        <Link
          href="/about"
          className={`block px-4 py-2.5 text-xs font-semibold uppercase tracking-wider ${
            pathname === "/about" ? "text-zentise-red" : "text-neutral-700 dark:text-neutral-200"
          }`}
        >
          About us
        </Link>
        <Link
          href="/contact"
          className={`block px-4 py-2.5 text-xs font-semibold uppercase tracking-wider ${
            pathname === "/contact" ? "text-zentise-red" : "text-neutral-700 dark:text-neutral-200"
          }`}
        >
          Contact us
        </Link>
        <button
          type="button"
          onClick={openModal}
          className="mt-1 w-full border-t border-neutral-100 px-4 py-2.5 text-left text-xs font-semibold uppercase tracking-wider text-zentise-red dark:border-neutral-800"
        >
          Requirements
        </button>
      </div>
    </details>
  );
}
