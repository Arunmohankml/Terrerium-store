"use client";

import React, { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, ArrowRight } from "lucide-react";
import { AnimatedButton } from "@/components/AnimatedButton";

interface HeroSlide {
  image: string;
  subtitle: string;
  title: string;
  ctaLabel: string;
  ctaHref: string;
}

const HERO_SLIDES: HeroSlide[] = [
  {
    image: "/images/banner-owner building a terrerium-2.png",
    subtitle: "Handcrafted in Bangalore",
    title: "LIVING GLASS WORLDS",
    ctaLabel: "SHOP NOW",
    ctaHref: "/shop",
  },
  {
    image: "/images/hpbgimgscards/5.png",
    subtitle: "Self-Sustaining Rain Cycle",
    title: "CLOSED TERRARIUMS",
    ctaLabel: "EXPLORE COLLECTION",
    ctaHref: "/shop?category=Terrariums",
  },
  {
    image: "/images/banner-owner sitting near a terrerium-2.png",
    subtitle: "Designed for Your Space",
    title: "CUSTOM BIOTOPE STUDIO",
    ctaLabel: "BUILD YOUR OWN",
    ctaHref: "/build",
  },
  {
    image: "/images/hpbgimgscards/4.png",
    subtitle: "Zero Wild Harvesting",
    title: "LAB-GROWN MOSS & FLORA",
    ctaLabel: "OUR STORY",
    ctaHref: "/about",
  },
];

export const HeroSection: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const goNext = useCallback(() => {
    setCurrentIndex((prev) => (prev + 1) % HERO_SLIDES.length);
  }, []);

  const goPrev = useCallback(() => {
    setCurrentIndex((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  }, []);

  useEffect(() => {
    const timer = setInterval(goNext, 5500);
    return () => clearInterval(timer);
  }, [goNext, currentIndex]);

  const activeSlide = HERO_SLIDES[currentIndex];

  return (
    <section className="relative w-full h-screen min-h-[560px] overflow-hidden bg-zinc-900 select-none">
      {/* Horizontal Sliding Photo Track */}
      <div
        className="flex h-full w-full transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform"
        style={{ transform: `translate3d(-${currentIndex * 100}%, 0, 0)` }}
      >
        {HERO_SLIDES.map((slide, idx) => (
          <div key={slide.image} className="relative w-full h-full flex-shrink-0">
            <Image
              src={slide.image}
              alt={slide.title}
              fill
              priority={idx === 0}
              sizes="100vw"
              className="object-cover object-center"
            />
          </div>
        ))}
      </div>

      {/* Left-Side Scrim for High-Contrast Text Legibility */}
      <div
        className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/30 to-black/10 z-10 pointer-events-none"
        aria-hidden="true"
      />
      {/* Top Scrim for Transparent Resting Navbar */}
      <div
        className="absolute top-0 inset-x-0 h-24 bg-gradient-to-b from-black/50 to-transparent z-10 pointer-events-none"
        aria-hidden="true"
      />

      {/* Left-Aligned Overlay Text & CTA */}
      <div className="absolute inset-0 z-20 pointer-events-none">
        <div className="h-full w-full max-w-[1720px] mx-auto px-14 sm:px-20 lg:px-24 flex items-center pt-10">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeSlide.title}
              initial={{ opacity: 0, x: -16 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 16 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="max-w-xl space-y-3 sm:space-y-4 pointer-events-auto"
            >
              <p className="text-xs sm:text-sm md:text-base font-medium text-white/90 tracking-wide">
                {activeSlide.subtitle}
              </p>

              <h1 className="text-3xl sm:text-5xl lg:text-6xl font-bold uppercase tracking-tight text-white leading-[1.06] drop-shadow-sm">
                {activeSlide.title}
              </h1>

              <div className="pt-2">
                <AnimatedButton
                  href={activeSlide.ctaHref}
                  variant="light"
                  className="px-6 py-3 rounded-xl text-xs sm:text-sm font-semibold !bg-white/95 hover:!bg-white"
                >
                  <span>{activeSlide.ctaLabel}</span>
                  <ArrowRight className="w-4 h-4" />
                </AnimatedButton>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Left Circular Arrow (Low Opacity Glass) */}
      <button
        type="button"
        onClick={goPrev}
        aria-label="Previous slide"
        className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 z-30 w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-white/20 hover:bg-white/60 text-white/85 hover:text-zinc-950 backdrop-blur-xs border border-white/25 flex items-center justify-center transition-all cursor-pointer"
      >
        <ChevronLeft className="w-4 h-4 sm:w-5 sm:h-5" />
      </button>

      {/* Right Circular Arrow (Low Opacity Glass) */}
      <button
        type="button"
        onClick={goNext}
        aria-label="Next slide"
        className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 z-30 w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-white/20 hover:bg-white/60 text-white/85 hover:text-zinc-950 backdrop-blur-xs border border-white/25 flex items-center justify-center transition-all cursor-pointer"
      >
        <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5" />
      </button>

      {/* Bottom Center Dot Indicators */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-30 flex items-center gap-2.5">
        {HERO_SLIDES.map((slide, idx) => {
          const isActive = idx === currentIndex;
          return (
            <button
              key={slide.title}
              type="button"
              onClick={() => setCurrentIndex(idx)}
              aria-label={`Go to slide ${idx + 1}`}
              className={`rounded-full transition-all cursor-pointer ${
                isActive
                  ? "w-2.5 h-2.5 bg-white shadow-xs"
                  : "w-2 h-2 border border-white/80 bg-transparent hover:bg-white/40"
              }`}
            />
          );
        })}
      </div>
    </section>
  );
};
