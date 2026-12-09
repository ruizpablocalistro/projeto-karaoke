"use client";

import React, { useState } from "react";
import { MotionConfig } from "framer-motion";
import { VIDEOS } from "@/data/site-data";
import { ScrollProgress } from "@/components/motion/ScrollProgress";
import { Navbar } from "@/components/sections/Navbar";
import { HeroSection } from "@/components/sections/HeroSection";
import { SponsorsMarquee } from "@/components/sponsors/SponsorsMarquee";
import { AboutSection } from "@/components/sections/AboutSection";
import { ImpactNumbersSection } from "@/components/sections/ImpactNumbersSection";
import { ExperiencesSection } from "@/components/sections/ExperiencesSection";
import { CinemaSection } from "@/components/sections/CinemaSection";
import { GallerySection } from "@/components/sections/GallerySection";
import { TestimonialsSection } from "@/components/sections/TestimonialsSection";
import { InstagramSection } from "@/components/sections/InstagramSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { Footer } from "@/components/sections/Footer";
import { VideoModal } from "@/components/sections/VideoModal";
import { WhatsAppButton } from "@/components/sections/WhatsAppButton";

export function HomeExperience() {
  const [trailerOpen, setTrailerOpen] = useState(false);

  return (
    <MotionConfig reducedMotion="user">
      {/* WCAG Skip Link */}
      <a
        href="#conteudo-principal"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-[#FFC400] focus:px-5 focus:py-3 focus:text-sm focus:font-bold focus:text-black"
      >
        Pular para o conteúdo principal
      </a>

      <ScrollProgress />
      <Navbar onOpenTrailer={() => setTrailerOpen(true)} />

      <main id="conteudo-principal" className="relative bg-black">
        <HeroSection onWatchTrailer={() => setTrailerOpen(true)} />
        <SponsorsMarquee />
        <AboutSection />
        <ImpactNumbersSection />
        <ExperiencesSection />
        <CinemaSection />
        <GallerySection />
        <TestimonialsSection />
        <InstagramSection />
        <ContactSection />
      </main>

      <Footer />
      <WhatsAppButton />

      <VideoModal
        open={trailerOpen}
        onOpenChange={setTrailerOpen}
        videoId={VIDEOS.trailer.id}
        title={VIDEOS.trailer.title}
        description={VIDEOS.trailer.description}
      />
    </MotionConfig>
  );
}
