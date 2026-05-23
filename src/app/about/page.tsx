import type { Metadata } from "next";
import { AboutHero } from "@/components/heroes/AboutHero";
import { AboutContent } from "@/components/AboutContent";

export const metadata: Metadata = {
  title: "About us",
  description:
    "Learn how qodamind partners with enterprises to deliver web, mobile, cloud, and AI programs with clarity and accountability.",
};

export default function AboutPage() {
  return (
    <>
      <AboutHero />
      <AboutContent />
    </>
  );
}
