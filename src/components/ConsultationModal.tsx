"use client";

import { useEffect } from "react";
import { createPortal } from "react-dom";
import { motion, AnimatePresence } from "framer-motion";
import { LeadForm } from "./LeadForm";
import { useConsultation } from "@/contexts/ConsultationContext";

export function ConsultationModal() {
  const { isOpen, closeModal } = useConsultation();

  useEffect(() => {
    if (!isOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [isOpen]);

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") closeModal();
    }
    if (isOpen) window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isOpen, closeModal]);

  if (typeof document === "undefined") return null;

  return createPortal(
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 z-[100] flex items-center justify-center p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          role="dialog"
          aria-modal="true"
          aria-labelledby="consultation-modal-title"
        >
          <button
            type="button"
            className="absolute inset-0 bg-neutral-950/70 backdrop-blur-sm dark:bg-neutral-950/85"
            onClick={closeModal}
            aria-label="Close dialog"
          />
          <motion.div
            className="relative z-[101] w-full max-w-lg"
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.98 }}
            transition={{ type: "spring", stiffness: 320, damping: 28 }}
          >
            <div className="rounded-2xl border border-neutral-200 bg-white p-6 shadow-2xl shadow-neutral-900/15 dark:border-neutral-700 dark:bg-neutral-900 dark:shadow-black/40">
              <div className="mb-4 flex items-start justify-between gap-4">
                <div>
                  <h2
                    id="consultation-modal-title"
                    className="text-xl font-semibold text-neutral-900 dark:text-white"
                  >
                    Share your requirements
                  </h2>
                  <p className="mt-1 text-sm text-neutral-600 dark:text-neutral-300">
                    Tell us goals, timeline, and constraints—we route this to the right lead and follow
                    up with next steps.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={closeModal}
                  className="rounded-lg p-2 text-neutral-500 transition hover:bg-neutral-100 hover:text-neutral-800 dark:hover:bg-neutral-800 dark:hover:text-neutral-100"
                  aria-label="Close"
                >
                  <span aria-hidden className="text-xl leading-none">
                    ×
                  </span>
                </button>
              </div>
              <LeadForm
                variant="full"
                idPrefix="modal"
                embedded
                onSuccess={() => {
                  window.setTimeout(closeModal, 1800);
                }}
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  );
}
