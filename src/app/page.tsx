import { HomeHeroSlider } from "@/components/heroes/HomeHeroSlider";
import { ClientsSection } from "@/components/ClientsSection";
import { HomeSections } from "@/components/HomeSections";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Home",
  description:
    "Mindful ideas. Intelligent solutions. qodamind engineers web, mobile, full-stack, custom ERP, and Gen AI—free consultation, agile delivery, end-to-end ownership.",
};

export default function Home() {
  return (
    <>
      <HomeHeroSlider />
      <ClientsSection />
      <HomeSections />
    </>
  );
}
