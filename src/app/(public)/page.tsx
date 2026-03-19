import type { Metadata } from "next";
import HeroSection from "@/components/home/HeroSection";
import FeatureBlock from "@/components/home/FeatureBlock";
import ServicesGrid from "@/components/home/ServicesGrid";
import AboutSection from "@/components/home/AboutSection";
import OnlineTherapySection from "@/components/home/OnlineTherapySection";
import FeesSection from "@/components/home/FeesSection";
import ContactMapSection from "@/components/home/ContactMapSection";

export const metadata: Metadata = {
  title: "GrowChangeStriveThrive | Counselling Psychology",
  description: "Registered Counselling Psychologist offering therapy in Malvern and online. Specialising in anxiety, depression, trauma, and personal growth.",
  openGraph: {
    title: "GrowChangeStriveThrive | Counselling Psychology",
    description: "Registered Counselling Psychologist offering therapy in Malvern and online.",
    images: ["/images/hero.jpg"],
  },
};

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <FeatureBlock />
      <ServicesGrid />
      <AboutSection />
      <OnlineTherapySection />
      <FeesSection />
      <ContactMapSection />
    </>
  );
}
