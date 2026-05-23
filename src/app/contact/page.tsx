import type { Metadata } from "next";
import { HeroContact } from "@/components/heroes/HeroContact";
import { ContactExtra } from "@/components/ContactExtra";

export const metadata: Metadata = {
  title: "Contact us",
  description:
    "Reach the qodamind team for web, mobile, cloud, and AI engagements. We respond within one business day.",
};

export default function ContactPage() {
  return (
    <>
      <HeroContact />
      <ContactExtra />
    </>
  );
}
