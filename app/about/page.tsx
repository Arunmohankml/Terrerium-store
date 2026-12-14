"use client";

import React, { useState, useRef, useEffect } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  MapPin,
  Clock,
  Mail,
  Sprout,
  ShieldCheck,
  MessageCircle,
  Volume2,
  VolumeX,
} from "lucide-react";
import { resolveImageAsset, TERRARIUM_IMAGES } from "@/lib/assets";
import { AnimatedButton } from "@/components/AnimatedButton";

const BUILD_STEPS = [
  {
    title: "Drainage & Carbon",
    desc: "Volcanic clay leca and activated charcoal keep roots aerated and moisture clean.",
    image: "/images/hpbgimgscards/1.png",
  },
  {
    title: "Charcoal & Mesh",
    desc: "Activated carbon and fine mesh separate soil from water so the vessel stays fresh.",
    image: "/images/hpbgimgscards/2.png",
  },
  {
    title: "Flora & Springtails",
    desc: "Indoor-grown moss, ferns, and living springtails naturally prevent mold inside glass.",
    image: "/images/hpbgimgscards/4.png",
  },
  {
    title: "72-Hour Acclimation",
    desc: "Every build stabilizes under studio grow lights before custom foam dispatch.",
    image: "/images/hpbgimgscards/5.png",
  },
];

const STUDIO_STANDARDS = [
  {
    icon: Sprout,
    iconColor: "text-emerald-600",
    title: "Ethically Propagated",
    desc: "Every moss carpet and dwarf fern is cultivated in our indoor propagation trays.",
    image: TERRARIUM_IMAGES.bottleGarden,
  },
  {
    icon: ShieldCheck,
    iconColor: "text-blue-600",
    title: "Safe Glass Transit",
    desc: "Precision-molded foam cradles protect delicate glass vessels across every pin code.",
    image: TERRARIUM_IMAGES.mountainBowl,
  },
  {
    icon: MessageCircle,
    iconColor: "text-purple-600",
    title: "Lifetime Care Support",
    desc: "Send a photo anytime to our Bangalore team for free trimming and moisture advice.",
    image: TERRARIUM_IMAGES.windowCloche,
  },
];

export default function AboutPage() {
  const [activeLayer, setActiveLayer] = useState(0);
  const [isMuted, setIsMuted] = useState(false);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const muteBtnRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    let unlocked = false;
    let cleanupListeners: (() => void) | null = null;

    const tryPlayUnmuted = async () => {
      try {
        video.muted = false;
        await video.play();
        setIsMuted(false);
        unlocked = true;
      } catch {
        // Browser blocked unmuted autoplay on fresh load; keep playing muted until first interaction
        video.muted = true;
        setIsMuted(true);
        video.play().catch(() => {});

        const unlockOnGesture = (e: Event) => {
          if (unlocked) return;
          if (muteBtnRef.current && muteBtnRef.current.contains(e.target as Node)) {
            return;
          }
          unlocked = true;
          video.muted = false;
          video.play().catch(() => {});
          setIsMuted(false);
          cleanupListeners?.();
        };

        window.addEventListener("pointerdown", unlockOnGesture, { once: true });
        window.addEventListener("keydown", unlockOnGesture, { once: true });
        cleanupListeners = () => {
          window.removeEventListener("pointerdown", unlockOnGesture);
          window.removeEventListener("keydown", unlockOnGesture);
        };
      }
    };

    tryPlayUnmuted();

    return () => {
      cleanupListeners?.();
    };
  }, []);

  const toggleMute = () => {
    const video = videoRef.current;
    if (!video) return;
    const nextMuted = !isMuted;
    video.muted = nextMuted;
    if (!nextMuted) {
      video.play().catch(() => {});
    }
    setIsMuted(nextMuted);
  };

  return (
    <div className="bg-white">
      
      {/* 1. Full-Viewport Rain-Glass Video Hero */}
      <section className="relative w-full h-screen min-h-[600px] overflow-hidden bg-zinc-950 flex items-center">
        <video
          ref={videoRef}
          autoPlay
          loop
          muted={isMuted}
          playsInline
          preload="auto"
          className="absolute inset-0 w-full h-full object-cover scale-[1.02]"
        >
          <source src="/videos/about-hero.mp4" type="video/mp4" />
        </video>

        {/* Balanced readability scrim */}
        <div
          className="absolute inset-0 bg-black/45 pointer-events-none"
          aria-hidden="true"
        />
        {/* Top scrim for transparent resting navbar */}
        <div
          className="absolute top-0 inset-x-0 h-28 bg-gradient-to-b from-black/55 to-transparent pointer-events-none"
          aria-hidden="true"
        />

        {/* Top-Right Transparent Sound Toggle */}
        <button
          ref={muteBtnRef}
          type="button"
          onClick={toggleMute}
          aria-label={isMuted ? "Unmute background video" : "Mute background video"}
          title={isMuted ? "Turn sound on" : "Mute sound"}
          className="absolute top-20 right-5 sm:right-8 lg:right-12 z-20 w-9 h-9 rounded-full bg-white/15 hover:bg-white/25 backdrop-blur-md border border-white/25 text-white flex items-center justify-center transition-all cursor-pointer"
        >
          {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
        </button>

        <div className="relative z-10 max-w-[1720px] w-full mx-auto px-5 sm:px-8 lg:px-12 pt-14">
          <div className="max-w-3xl mx-auto text-center space-y-5">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-semibold text-white tracking-tight leading-[1.08]">
              A living glass studio born in Bangalore.
            </h1>

            <p className="text-base sm:text-lg text-white/85 font-normal leading-relaxed max-w-2xl mx-auto">
              Started in 2024 in Koramangala, we craft self-sustaining closed terrariums and tabletop aquascapes built to thrive indoors without daily upkeep.
            </p>
          </div>
        </div>
      </section>

      <div className="max-w-[1720px] mx-auto px-5 sm:px-8 lg:px-12 pb-12 space-y-12 sm:space-y-14">

      {/* 2. Combined Studio Story: Heading + Wide Image + Narrative Text */}
      <section className="pt-8 border-t border-zinc-100 space-y-8">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl sm:text-4xl font-semibold text-zinc-950 tracking-tight leading-snug">
            Grown from a small propagation bench in Koramangala.
          </h2>
        </div>

        <div className="w-full h-[260px] sm:h-[380px] lg:h-[440px] rounded-[28px] overflow-hidden relative bg-zinc-100">
          <Image
            src="/images/banner-owner building a terrerium.png"
            alt="Hand-assembling a living terrarium in our Bangalore studio"
            fill
            sizes="100vw"
            className="object-cover object-center"
          />
        </div>

        <div className="max-w-3xl mx-auto text-center">
          <p className="text-sm sm:text-base text-zinc-500 leading-relaxed">
            Started in 2024 to bring calm greenery into city apartments, our Bangalore workshop propagates 100% of our mosses and ferns indoors without touching wild forests. We have hand-assembled and shipped over 1,200 living ecosystems across India with a 99.8% live arrival rate in custom molded foam, and our earliest sealed builds are still thriving over three years later.
          </p>
        </div>
      </section>

      {/* 3. How Every Ecosystem Is Built (Interactive Split Layer Showcase) */}
      <section className="pt-8 border-t border-zinc-100 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
        <div className="lg:col-span-5 space-y-6">
          <div className="space-y-2">
            <h2 className="text-3xl sm:text-4xl font-semibold text-zinc-950 tracking-tight">
              How every ecosystem comes together
            </h2>
            <p className="text-sm text-zinc-500">
              Select a layer to see how each glass habitat is built in our workshop.
            </p>
          </div>

          <div className="divide-y divide-zinc-200/80 border-t border-b border-zinc-200/80">
            {BUILD_STEPS.map((step, idx) => {
              const isActive = activeLayer === idx;
              return (
                <button
                  key={step.title}
                  type="button"
                  onMouseEnter={() => setActiveLayer(idx)}
                  onClick={() => setActiveLayer(idx)}
                  className="w-full py-4 text-left transition-colors duration-300 cursor-pointer group flex items-start justify-between gap-4"
                >
                  <div className="flex-1 min-w-0">
                    <h3
                      className={`text-base sm:text-lg font-semibold tracking-tight transition-colors duration-300 ${
                        isActive ? "text-zinc-950" : "text-zinc-400 group-hover:text-zinc-700"
                      }`}
                    >
                      {step.title}
                    </h3>
                    <AnimatePresence initial={false}>
                      {isActive && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                          className="overflow-hidden"
                        >
                          <p className="pt-1.5 text-xs sm:text-sm text-zinc-500 leading-relaxed">
                            {step.desc}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                  <ArrowRight
                    className={`w-4 h-4 mt-1 flex-shrink-0 transition-all duration-300 ${
                      isActive
                        ? "text-zinc-950 translate-x-0 opacity-100"
                        : "text-zinc-300 -translate-x-1 opacity-0 group-hover:opacity-60"
                    }`}
                  />
                </button>
              );
            })}
          </div>
        </div>

        <div className="lg:col-span-7">
          <div className="aspect-[16/10] rounded-[28px] overflow-hidden relative bg-zinc-900">
            {BUILD_STEPS.map((step, idx) => {
              const isActive = activeLayer === idx;
              return (
                <div
                  key={step.image}
                  className={`absolute inset-0 transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    isActive
                      ? "opacity-100 scale-100 z-10"
                      : "opacity-0 scale-[1.03] z-0 pointer-events-none"
                  }`}
                >
                  <Image
                    src={step.image}
                    alt={step.title}
                    fill
                    priority={idx === 0}
                    sizes="(max-width: 1024px) 100vw, 58vw"
                    className="object-cover"
                  />
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. Three Studio Standards (Aligned Compact Portrait Row) */}
      <section className="pt-8 border-t border-zinc-100 space-y-10">
        <div className="max-w-xl mx-auto text-center space-y-2">
          <h2 className="text-3xl sm:text-4xl font-semibold text-zinc-950 tracking-tight">
            What we stand by
          </h2>
          <p className="text-xs sm:text-sm text-zinc-500">
            Responsible indoor cultivation paired with guaranteed safe delivery across India.
          </p>
        </div>

        {/* Mobile Zig-Zag Alternating Rows (< md) */}
        <div className="md:hidden space-y-6">
          {STUDIO_STANDARDS.map((item, idx) => {
            const Icon = item.icon;
            const isReversed = idx % 2 === 1;
            return (
              <div
                key={`mobile-${item.title}`}
                className="grid grid-cols-2 gap-4 items-center group"
              >
                <div
                  className={`aspect-[4/3.6] rounded-[18px] overflow-hidden relative bg-zinc-100 ${
                    isReversed ? "order-2" : "order-1"
                  }`}
                >
                  <Image
                    src={resolveImageAsset(item.image)}
                    alt={item.title}
                    fill
                    sizes="50vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>

                <div
                  className={`space-y-1.5 text-center px-1 ${
                    isReversed ? "order-1" : "order-2"
                  }`}
                >
                  <div className="inline-flex items-center justify-center space-x-1.5">
                    <Icon className={`w-3.5 h-3.5 flex-shrink-0 ${item.iconColor}`} />
                    <h3 className="text-sm font-semibold text-zinc-950 tracking-tight leading-snug">
                      {item.title}
                    </h3>
                  </div>
                  <p className="text-[11px] text-zinc-500 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Desktop 3-Column Row (>= md) */}
        <div className="hidden md:grid max-w-5xl mx-auto md:grid-cols-3 gap-6 sm:gap-8">
          {STUDIO_STANDARDS.map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.title} className="space-y-4 group">
                <div className="aspect-[4/4.5] rounded-[24px] overflow-hidden relative bg-zinc-100">
                  <Image
                    src={resolveImageAsset(item.image)}
                    alt={item.title}
                    fill
                    sizes="33vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>

                <div className="space-y-1.5 text-center px-2">
                  <div className="inline-flex items-center justify-center space-x-2">
                    <Icon className={`w-4 h-4 ${item.iconColor}`} />
                    <h3 className="text-base sm:text-lg font-semibold text-zinc-950 tracking-tight">
                      {item.title}
                    </h3>
                  </div>
                  <p className="text-xs sm:text-sm text-zinc-500 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 5. Visit & Studio Details Split Inside Unified Pastel Aura Frame */}
      <section className="pt-8 border-t border-zinc-100">
        <div className="-mx-5 sm:mx-0 pastel-aura-canvas rounded-none sm:rounded-[32px] p-4 sm:p-6 shadow-2xs">
          <div className="bg-white rounded-[24px] p-5 sm:p-8 lg:p-10 border border-white/80 shadow-sm grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-6">
              <div className="aspect-[16/10] rounded-[20px] overflow-hidden relative bg-zinc-100">
                <Image
                  src="/images/banner-owner sitting near a terrerium-2.png"
                  alt="AquaTerra Studio in Koramangala, Bangalore"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-6 space-y-6">
              <div className="space-y-2.5">
                <h2 className="text-2xl sm:text-3xl lg:text-4xl font-semibold text-zinc-950 tracking-tight leading-tight">
                  Built in Koramangala, shipped nationwide.
                </h2>
                <p className="text-sm sm:text-base text-zinc-500 leading-relaxed max-w-lg">
                  Visit our Bangalore workshop to see living builds in person, or reach out for custom dimensions and care advice.
                </p>
              </div>

              <div className="space-y-3 pt-1 text-xs sm:text-sm text-zinc-700">
                <div className="flex items-center space-x-3">
                  <MapPin className="w-4 h-4 text-zinc-500 flex-shrink-0" />
                  <span>Koramangala 4th Block, Bangalore 560034</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Clock className="w-4 h-4 text-zinc-500 flex-shrink-0" />
                  <span>Mon – Sat · 10:00 AM – 7:00 PM IST</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Mail className="w-4 h-4 text-zinc-500 flex-shrink-0" />
                  <span>care@aquaterra.in</span>
                </div>
              </div>

              <div className="pt-2 flex flex-wrap items-center gap-3.5">
                <AnimatedButton
                  href="/contact"
                  variant="dark"
                  auraRing
                  className="px-6 py-3 rounded-xl text-xs sm:text-sm font-semibold"
                >
                  <span>Contact Our Studio</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </AnimatedButton>
                <AnimatedButton
                  href="/projects"
                  variant="light"
                  className="px-6 py-3 rounded-xl text-xs sm:text-sm font-semibold"
                >
                  <span>View Past Projects</span>
                </AnimatedButton>
              </div>
            </div>
          </div>
        </div>
      </section>

      </div>
    </div>
  );
}
