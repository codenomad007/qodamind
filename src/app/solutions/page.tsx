import { HeroSolutions } from "@/components/heroes/HeroSolutions";
import { SolutionsContent } from "@/components/SolutionsContent";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Solutions",
  description:
    "End-to-end solutions for web, full-stack, mobile, cloud, and AI—from discovery through production operations.",
};

export default function SolutionsPage() {
  return (
    <>
      <HeroSolutions />
      <SolutionsContent />
    </>
  );
}
