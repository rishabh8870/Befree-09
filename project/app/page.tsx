"use client";

import { Header } from "@/components/sections/Header";
import { FloatingDockNav, FloatingDockMobileNav } from "@/components/sections/FloatingDockNav";
import { HeroSection } from "@/components/sections/HeroSection";
import { LiveEventsSection } from "@/components/sections/LiveEventsSection";
import { MeetupsSection } from "@/components/sections/MeetupsSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { AppShowcaseSection } from "@/components/sections/AppShowcaseSection";
import { HowBeFreeWorksSection } from "@/components/sections/HowBeFreeWorksSection";
import { Footer } from "@/components/sections/Footer";

export default function Home() {
  return (
    <div className="bg-black text-white min-h-screen">
      <Header />
      <FloatingDockNav />
      <FloatingDockMobileNav />
      
      <main>
        <HeroSection />
        <LiveEventsSection />
        <MeetupsSection />
        <AboutSection />
        <AppShowcaseSection />
        <HowBeFreeWorksSection />
      </main>
      
      <Footer />
    </div>
  );
}