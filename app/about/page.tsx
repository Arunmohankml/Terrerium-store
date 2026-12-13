"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, Compass, MapPin, Clock, Mail, Sprout, ShieldCheck, MessageCircle } from "lucide-react";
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

  return (
    <div className="bg-white">
      
      {/* 1. Editorial Hero & Visual Pair with Soft Pastel Wash */}
      <section
        className="relative overflow-hidden"
        style={{
          background:
            "linear-gradient(125deg, rgba(219, 234, 254, 0.52) 0%, rgba(237, 233, 254, 0.42) 50%, rgba(254, 215, 170, 0.48) 100%)",
        }}
      >
        <div
          className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-b from-transparent to-white pointer-events-none"
          aria-hidden="true"
        />

        <div className="relative z-10 max-w-[1720px] mx-auto px-5 sm:px-8 lg:px-12 py-10 sm:py-16 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-6">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-semibold text-zinc-950 tracking-tight leading-[1.08]">
              A living glass studio born in Bangalore.
            </h1>

            <p className="text-base sm:text-lg text-zinc-600 font-normal leading-relaxed max-w-xl">
              Started in 2024 in Koramangala, we craft self-sustaining closed terrariums and tabletop aquascapes built to thrive indoors without daily upkeep.
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-3.5">
              <AnimatedButton
                href="/shop"
                variant="dark"
                className="px-7 py-3.5 rounded-xl text-sm font-semibold shadow-xs"
              >
                <span>Explore Store</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </AnimatedButton>
              <AnimatedButton
                href="/build"
                variant="white"
                className="px-6 py-3.5 rounded-xl text-sm font-semibold"
              >
                <Compass className="w-4 h-4 transition-transform duration-300 group-hover:rotate-45" />
                <span>Build Custom</span>
              </AnimatedButton>
            </div>
          </div>

          <div className="lg:col-span-6 grid grid-cols-2 gap-4">
            <div className="aspect-[3/4] rounded-[24px] overflow-hidden relative bg-white/60 shadow-sm">
              <Image
                src="/images/owner-holding-a terrerium-in-hand.png"
                alt="AquaTerra founder holding handcrafted glass terrarium"
                fill
                priority
                sizes="(max-width: 1024px) 50vw, 25vw"
                className="object-cover"
              />
            </div>
            <div className="aspect-[3/4] rounded-[24px] overflow-hidden relative bg-white/60 shadow-sm mt-6">
              <Image
                src={resolveImageAsset(TERRARIUM_IMAGES.sunlightBowl)}
                alt="Sunlit Moss Bowl handcrafted in studio"
                fill
                priority
                sizes="(max-width: 1024px) 50vw, 25vw"
                className="object-cover"
              />
            </div>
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

        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
          {STUDIO_STANDARDS.map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.title} className="space-y-4 group">
                <div className="aspect-[4/4.5] rounded-[24px] overflow-hidden relative bg-zinc-100">
                  <Image
                    src={resolveImageAsset(item.image)}
                    alt={item.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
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

      {/* 5. Visit & Studio Details Split */}
      <section className="pt-10 border-t border-zinc-100 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
        <div className="lg:col-span-6">
          <div className="aspect-[16/10] rounded-[28px] overflow-hidden relative bg-zinc-100">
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
            <h2 className="text-3xl sm:text-4xl font-semibold text-zinc-950 tracking-tight leading-tight">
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
      </section>

      </div>
    </div>
  );
}
