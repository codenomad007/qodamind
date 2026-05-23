"use client";

import dynamic from "next/dynamic";
import { ConsultationProvider } from "@/contexts/ConsultationContext";

const ConsultationModal = dynamic(
  () =>
    import("@/components/ConsultationModal").then((m) => ({
      default: m.ConsultationModal,
    })),
  { ssr: false },
);

export function AppProviders({ children }: { children: React.ReactNode }) {
  return (
    <ConsultationProvider>
      {children}
      <ConsultationModal />
    </ConsultationProvider>
  );
}
