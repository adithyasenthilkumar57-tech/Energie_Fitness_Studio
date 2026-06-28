"use client";

import { useState, useEffect } from "react";
import HeroSection from "./sections/herosection";
import AboutSection from "./sections/about";
import ServicesSection from "./sections/services";
import TrimSection from "./sections/trim";
import PhysioSection from "./sections/physio";
import FaqSection from "./sections/faq";
import ContactSection from "./sections/contact";
import ScrollSequence from "./sections/scrollseqnce";

export default function Home() {
  const [isLight, setIsLight] = useState(false);
  const [isAutoScrolling, setIsAutoScrolling] = useState(false);

  // Sync theme-light class on body
  useEffect(() => {
    if (isLight) {
      document.body.classList.add("theme-light");
    } else {
      document.body.classList.remove("theme-light");
    }
  }, [isLight]);

  // Auto-scrolling logic
  useEffect(() => {
    if (!isAutoScrolling) return;

    let animationFrameId;
    const scrollSpeed = 0.95; // pixels per frame (about 57px per second at 60Hz)

    const performAutoScroll = () => {
      const currentScroll = window.scrollY;
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;

      if (currentScroll >= maxScroll - 1) {
        // Reached bottom: smooth scroll back to top and pause auto-scrolling
        window.scrollTo({ top: 0, behavior: "smooth" });
        setIsAutoScrolling(false);
      } else {
        window.scrollBy(0, scrollSpeed);
        animationFrameId = requestAnimationFrame(performAutoScroll);
      }
    };

    animationFrameId = requestAnimationFrame(performAutoScroll);

    return () => cancelAnimationFrame(animationFrameId);
  }, [isAutoScrolling]);

  // Scroll animations observer (IntersectionObserver)
  useEffect(() => {
    const fadeSections = document.querySelectorAll(".fade-in-section");
    
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
          }
        });
      },
      {
        threshold: 0.08,
        rootMargin: "0px 0px -60px 0px"
      }
    );

    fadeSections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, []);

  const toggleTheme = () => {
    setIsLight((prev) => !prev);
  };

  const toggleAutoScroll = () => {
    setIsAutoScrolling((prev) => !prev);
  };

  return (
    <main className="relative min-h-screen w-full overflow-hidden pb-12 z-10">
      
      {/* Scroll Sequence Dynamic Canvas Background */}
      <ScrollSequence />

      {/* Interactive Sections Layer */}
      <div className="relative z-10 flex flex-col gap-10 sm:gap-14 md:gap-20">
        <HeroSection 
          isLight={isLight} 
          toggleTheme={toggleTheme} 
          isAutoScrolling={isAutoScrolling} 
          toggleAutoScroll={toggleAutoScroll} 
        />
        <AboutSection />
        <ServicesSection />
        <TrimSection />
        <PhysioSection />
        <FaqSection />
        <ContactSection />
      </div>

    </main>
  );
}
