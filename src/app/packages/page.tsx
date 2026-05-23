import type { Metadata } from "next";
import { PackagesContent } from "@/components/PackagesContent";

export const metadata: Metadata = {
  title: "Packages",
  description:
    "Starter (front-end sites and monthly updates), Pro (full-stack web app), and Ultra (web plus iOS and Android), with an optional AI upgrade—scoped after we understand your requirements.",
};

export default function PackagesPage() {
  return <PackagesContent />;
}
