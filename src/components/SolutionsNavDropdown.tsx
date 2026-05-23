"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export const SOLUTION_ANCHORS = [
  {
    href: "/solutions#digital-engineering",
    label: "Digital engineering",
  },
  {
    href: "/solutions#mobile-experience",
    label: "Mobile & experience",
  },
  {
    href: "/solutions#ai-data",
    label: "AI & data",
  },
  {
    href: "/solutions#cloud-platforms",
    label: "Cloud & platforms",
  },
] as const;

export function SolutionsNavDropdown() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const active = pathname === "/solutions";

  useEffect(() => {
    function handle(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    }
    document.addEventListener("click", handle);
    return () => document.removeEventListener("click", handle);
  }, []);

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        aria-expanded={open}
        aria-haspopup="true"
        onClick={() => setOpen((o) => !o)}
        className={`flex items-center gap-1 rounded-lg px-3 py-2 text-xs font-semibold uppercase tracking-wider transition-colors ${
          active || open
            ? "text-zentise-red"
            : "text-neutral-700 hover:text-neutral-900 dark:text-neutral-200 dark:hover:text-white"
        }`}
      >
        Solutions
        <motion.span
          animate={{ rotate: open ? 180 : 0 }}
          transition={{ duration: 0.2 }}
          className="text-[10px] opacity-70"
          aria-hidden
        >
          ▾
        </motion.span>
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -6, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -4, scale: 0.98 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="absolute left-0 top-full z-50 mt-1 min-w-[240px] rounded-xl border border-neutral-200 bg-white py-2 shadow-lg dark:border-neutral-700 dark:bg-neutral-950"
            role="menu"
          >
            <Link
              href="/solutions"
              role="menuitem"
              className="block border-b border-neutral-100 px-4 py-2.5 text-[11px] font-semibold uppercase tracking-wider text-zentise-red hover:bg-neutral-50 dark:border-neutral-800 dark:hover:bg-neutral-900"
              onClick={() => setOpen(false)}
            >
              All solutions
            </Link>
            {SOLUTION_ANCHORS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                role="menuitem"
                className="block px-4 py-2.5 text-[11px] font-semibold uppercase tracking-wider text-neutral-700 hover:bg-neutral-50 hover:text-zentise-red dark:text-neutral-200 dark:hover:bg-neutral-900 dark:hover:text-white"
                onClick={() => setOpen(false)}
              >
                {item.label}
              </Link>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
