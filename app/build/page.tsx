"use client";

import React, { useState } from "react";
import Image from "next/image";
import confetti from "canvas-confetti";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  ArrowLeft,
  Check,
  ShoppingBag,
} from "lucide-react";
import { useCart } from "@/context/CartContext";
import { resolveImageAsset, TERRARIUM_IMAGES } from "@/lib/assets";
import { AnimatedButton } from "@/components/AnimatedButton";

const VESSELS = [
  {
    id: "v-cloche",
    name: "Premium Cloche Dome",
    price: 2499,
    size: "28 x 40 cm",
    desc: "Hand-blown bell dome with a walnut base for closed humidity recycling.",
    image: TERRARIUM_IMAGES.windowCloche,
  },
  {
    id: "v-bowl",
    name: "Sunlit Open Bowl",
    price: 1899,
    size: "28 cm bowl",
    desc: "Low-profile open bowl made for cushion moss carpets and desktop stone.",
    image: TERRARIUM_IMAGES.sunlightBowl,
  },
  {
    id: "v-tank",
    name: "Waterfall Frame Tank",
    price: 3999,
    size: "32 x 42 cm",
    desc: "Integrated reservoir chamber with a silent recirculating watercourse.",
    image: TERRARIUM_IMAGES.waterfallTank,
  },
  {
    id: "v-jar",
    name: "Airtight Story Jar",
    price: 2199,
    size: "19 x 32 cm",
    desc: "Cylindrical sealed vessel with cork closure for self-sustaining moisture.",
    image: TERRARIUM_IMAGES.jarLandscape,
  },
];

const HARDSCAPES = [
  {
    id: "h-dragon",
    name: "Dragon Stone Outcrop",
    price: 799,
    desc: "Clay-textured crevice stones ideal for rooting moss and micro-vines.",
  },
  {
    id: "h-river",
    name: "Polished River Pebbles & Slate",
    price: 599,
    desc: "Smooth volcanic river pebbles, slate chips, and sterilised bark.",
  },
  {
    id: "h-lava",
    name: "Porous Black Lava Rock",
    price: 899,
    desc: "Mineral-rich lava stone offering natural biological filtration.",
  },
];

const FLORA = [
  {
    id: "f-cushion",
    name: "Living Cushion & Sheet Moss",
    price: 899,
    desc: "Dense emerald mounds of Leucobryum glaucum and tropical sheet moss.",
  },
  {
    id: "f-ferns",
    name: "Miniature Ferns & Ficus Vines",
    price: 1299,
    desc: "Micro-button ferns and Ficus pumila vines that climb glass walls.",
  },
  {
    id: "f-botanical",
    name: "Tropical Clubmoss & Fittonia",
    price: 1099,
    desc: "Vibrant nerve plants with delicate veining and lush spike clubmoss.",
  },
];

const INHABITANTS = [
  {
    id: "i-figures",
    name: "Miniature Bench & Figures",
    price: 399,
    desc: "Tiny sculpted bench and wanderer figurines for whimsical scale.",
  },
  {
    id: "i-springtails",
    name: "Active Springtail Colony",
    price: 499,
    desc: "Beneficial microfauna that prevent mold and keep the glass clean.",
  },
  {
    id: "i-none",
    name: "Pure Plant & Stone Only",
    price: 0,
    desc: "Minimalist Japanese nature style without miniature accents.",
  },
];

const CUSTOM_QUALITY_PILLARS = [
  {
    title: "Hand-Selected Hardscape",
    desc: "Every dragon stone and driftwood piece is scrubbed, balanced, and anchored for natural depth.",
    image: "/images/hpbgimgscards/1.png",
  },
  {
    title: "Indoor-Grown Botanicals",
    desc: "Mosses and miniature ferns are propagated in our own trays so they adapt effortlessly indoors.",
    image: "/images/hpbgimgscards/4.png",
  },
  {
    title: "Safe Molded-Foam Transit",
    desc: "Precision-cut thermal liners and foam cradles keep your custom glass ecosystem safe across India.",
    image: "/images/hpbgimgscards/5.png",
  },
];

export default function BuildPage() {
  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);
  const [vessel, setVessel] = useState(VESSELS[0]);
  const [hardscape, setHardscape] = useState(HARDSCAPES[0]);
  const [flora, setFlora] = useState(FLORA[0]);
  const [inhabitant, setInhabitant] = useState(INHABITANTS[1]);
  const [added, setAdded] = useState(false);

  const { addToCart } = useCart();

  const totalPrice = vessel.price + hardscape.price + flora.price + inhabitant.price;

  const handleCompleteBuild = () => {
    const buildId = `custom-${vessel.id}-${hardscape.id}-${flora.id}`;
    const customName = `Custom Build: ${vessel.name}`;

    addToCart({
      id: buildId,
      name: customName,
      price: totalPrice,
      image_url: vessel.image,
      stock: 10,
    });

    try {
      confetti({ particleCount: 100, spread: 70, origin: { y: 0.6 } });
    } catch {}

    setAdded(true);
    setTimeout(() => setAdded(false), 3000);
  };

  return (
    <div className="max-w-[1720px] mx-auto px-5 sm:px-8 lg:px-12 py-8 sm:py-12 space-y-16">
      
      {/* Main Configurator Block */}
      <div className="space-y-8">
        {/* Hero Banner with Background Image */}
        <div className="relative w-full h-[250px] sm:h-[310px] lg:h-[340px] rounded-[28px] overflow-hidden bg-zinc-900">
          <Image
            src="/images/banner-owner building a terrerium-2.png"
            alt="Handcrafted custom biotope ecosystem studio bench"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/45 to-black/25" />

          <div className="relative z-10 h-full flex flex-col md:flex-row md:items-end justify-between p-6 sm:p-10 lg:p-12 gap-6">
            <div className="max-w-2xl space-y-2">
              <h1 className="text-3xl sm:text-5xl font-semibold text-white tracking-tight leading-[1.08]">
                Custom Biotope Ecosystem Builder
              </h1>
              <p className="text-sm sm:text-base text-white/80 font-normal leading-relaxed">
                Pick your vessel, stone, living moss, and bio-guard in four quick steps.
              </p>
            </div>

            <div className="self-start md:self-end backdrop-blur-md bg-white/10 border border-white/20 rounded-2xl px-5 py-3.5 text-white shrink-0">
              <div className="text-[11px] font-mono text-white/70">Build Total</div>
              <div className="text-2xl sm:text-3xl font-bold font-mono tracking-tight">
                ₹{totalPrice.toLocaleString("en-IN")}
              </div>
            </div>
          </div>
        </div>

        {/* Stepper Pills */}
        <div>
          <div className="bg-zinc-100/90 p-1 rounded-2xl sm:rounded-full border border-zinc-200/70 inline-flex items-center gap-1 overflow-x-auto max-w-full scrollbar-none">
            {[
              { num: 1, label: "1. Vessel" },
              { num: 2, label: "2. Hardscape" },
              { num: 3, label: "3. Botanicals" },
              { num: 4, label: "4. Bio-Accents" },
            ].map((s) => {
              const isActive = step === s.num;
              return (
                <button
                  key={s.num}
                  type="button"
                  onClick={() => setStep(s.num as 1 | 2 | 3 | 4)}
                  className="relative px-4 sm:px-5 py-2 rounded-xl sm:rounded-full text-xs font-semibold transition-colors cursor-pointer select-none whitespace-nowrap flex items-center"
                >
                  {isActive && (
                    <motion.div
                      layoutId="activeBuilderStepPill"
                      className="absolute inset-0 bg-[#18181b] rounded-xl sm:rounded-full"
                      transition={{ type: "spring", stiffness: 450, damping: 35 }}
                    />
                  )}
                  <span
                    className={`relative z-10 transition-colors ${
                      isActive ? "text-white font-medium" : "text-zinc-600 hover:text-zinc-950"
                    }`}
                  >
                    {s.label}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Builder Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          
          {/* Left Column: Borderless Step Options */}
          <div className="lg:col-span-7 space-y-6">
            <AnimatePresence mode="wait">
              <motion.div
                key={step}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                className="space-y-5"
              >
                {/* STEP 1: VESSELS (Borderless Photo Grid) */}
                {step === 1 && (
                  <div className="space-y-4">
                    <h2 className="text-lg font-semibold text-zinc-950">
                      Select Glass Vessel
                    </h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-8">
                      {VESSELS.map((v) => {
                        const isSelected = vessel.id === v.id;
                        return (
                          <div
                            key={v.id}
                            onClick={() => setVessel(v)}
                            className="cursor-pointer group space-y-3"
                          >
                            <div
                              className={`aspect-[4/3] rounded-[20px] overflow-hidden relative bg-zinc-100 transition-all duration-300 ${
                                isSelected
                                  ? "ring-2 ring-zinc-950 ring-offset-2"
                                  : "opacity-90 group-hover:opacity-100"
                              }`}
                            >
                              <Image
                                src={resolveImageAsset(v.image)}
                                alt={v.name}
                                fill
                                sizes="(max-width: 640px) 100vw, 360px"
                                className="object-cover group-hover:scale-105 transition-transform duration-500"
                              />
                            </div>

                            <div className="space-y-1 px-0.5">
                              <div className="flex items-center justify-between gap-2">
                                <h3 className="text-sm sm:text-base font-semibold text-zinc-950">
                                  {v.name}
                                </h3>
                                <span className="text-xs font-mono font-semibold text-zinc-900">
                                  ₹{v.price.toLocaleString("en-IN")}
                                </span>
                              </div>
                              <p className="text-xs text-zinc-500 leading-relaxed">
                                {v.desc}
                              </p>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* STEP 2: HARDSCAPE */}
                {step === 2 && (
                  <div className="space-y-3">
                    <h2 className="text-lg font-semibold text-zinc-950">
                      Select Mineral Hardscape
                    </h2>
                    <div className="divide-y divide-zinc-200/80 border-t border-b border-zinc-200/80">
                      {HARDSCAPES.map((h) => {
                        const isSelected = hardscape.id === h.id;
                        return (
                          <button
                            key={h.id}
                            type="button"
                            onClick={() => setHardscape(h)}
                            className="w-full py-5 text-left flex items-center justify-between gap-4 cursor-pointer group"
                          >
                            <div className="flex items-start space-x-3.5">
                              <span
                                className={`mt-0.5 w-5 h-5 rounded-full border flex items-center justify-center flex-shrink-0 transition-colors ${
                                  isSelected
                                    ? "bg-zinc-950 border-zinc-950 text-white"
                                    : "border-zinc-300 group-hover:border-zinc-500"
                                }`}
                              >
                                {isSelected && <Check className="w-3 h-3" />}
                              </span>
                              <div className="space-y-1">
                                <h3 className="text-sm sm:text-base font-semibold text-zinc-950">
                                  {h.name}
                                </h3>
                                <p className="text-xs sm:text-sm text-zinc-500">{h.desc}</p>
                              </div>
                            </div>
                            <span className="text-sm font-mono font-semibold text-zinc-900 whitespace-nowrap">
                              +₹{h.price}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* STEP 3: FLORA */}
                {step === 3 && (
                  <div className="space-y-3">
                    <h2 className="text-lg font-semibold text-zinc-950">
                      Select Living Flora
                    </h2>
                    <div className="divide-y divide-zinc-200/80 border-t border-b border-zinc-200/80">
                      {FLORA.map((f) => {
                        const isSelected = flora.id === f.id;
                        return (
                          <button
                            key={f.id}
                            type="button"
                            onClick={() => setFlora(f)}
                            className="w-full py-5 text-left flex items-center justify-between gap-4 cursor-pointer group"
                          >
                            <div className="flex items-start space-x-3.5">
                              <span
                                className={`mt-0.5 w-5 h-5 rounded-full border flex items-center justify-center flex-shrink-0 transition-colors ${
                                  isSelected
                                    ? "bg-zinc-950 border-zinc-950 text-white"
                                    : "border-zinc-300 group-hover:border-zinc-500"
                                }`}
                              >
                                {isSelected && <Check className="w-3 h-3" />}
                              </span>
                              <div className="space-y-1">
                                <h3 className="text-sm sm:text-base font-semibold text-zinc-950">
                                  {f.name}
                                </h3>
                                <p className="text-xs sm:text-sm text-zinc-500">{f.desc}</p>
                              </div>
                            </div>
                            <span className="text-sm font-mono font-semibold text-zinc-900 whitespace-nowrap">
                              +₹{f.price}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* STEP 4: INHABITANTS */}
                {step === 4 && (
                  <div className="space-y-3">
                    <h2 className="text-lg font-semibold text-zinc-950">
                      Select Bio-Inhabitants &amp; Accents
                    </h2>
                    <div className="divide-y divide-zinc-200/80 border-t border-b border-zinc-200/80">
                      {INHABITANTS.map((i) => {
                        const isSelected = inhabitant.id === i.id;
                        return (
                          <button
                            key={i.id}
                            type="button"
                            onClick={() => setInhabitant(i)}
                            className="w-full py-5 text-left flex items-center justify-between gap-4 cursor-pointer group"
                          >
                            <div className="flex items-start space-x-3.5">
                              <span
                                className={`mt-0.5 w-5 h-5 rounded-full border flex items-center justify-center flex-shrink-0 transition-colors ${
                                  isSelected
                                    ? "bg-zinc-950 border-zinc-950 text-white"
                                    : "border-zinc-300 group-hover:border-zinc-500"
                                }`}
                              >
                                {isSelected && <Check className="w-3 h-3" />}
                              </span>
                              <div className="space-y-1">
                                <h3 className="text-sm sm:text-base font-semibold text-zinc-950">
                                  {i.name}
                                </h3>
                                <p className="text-xs sm:text-sm text-zinc-500">{i.desc}</p>
                              </div>
                            </div>
                            <span className="text-sm font-mono font-semibold text-zinc-900 whitespace-nowrap">
                              {i.price === 0 ? "FREE" : `+₹${i.price}`}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}
              </motion.div>
            </AnimatePresence>

            {/* Step Navigation Controls */}
            <div className="flex items-center justify-between pt-4 border-t border-zinc-100">
              {step > 1 ? (
                <button
                  type="button"
                  onClick={() => setStep((s) => (s - 1) as 1 | 2 | 3 | 4)}
                  className="px-5 py-2.5 rounded-xl bg-zinc-100 hover:bg-zinc-200 text-zinc-800 text-xs font-semibold transition-all flex items-center space-x-1.5 cursor-pointer"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  <span>Previous Step</span>
                </button>
              ) : (
                <div />
              )}

              {step < 4 ? (
                <AnimatedButton
                  onClick={() => setStep((s) => (s + 1) as 1 | 2 | 3 | 4)}
                  variant="dark"
                  className="px-6 py-2.5 rounded-xl text-xs font-semibold"
                >
                  <span>Continue to Step {step + 1}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </AnimatedButton>
              ) : (
                <AnimatedButton
                  onClick={handleCompleteBuild}
                  variant="dark"
                  className="px-7 py-3 rounded-xl text-xs font-semibold"
                >
                  <Check className="w-4 h-4" />
                  <span>Finalize &amp; Add to Bag</span>
                </AnimatedButton>
              )}
            </div>
          </div>

          {/* Right Column: Pastel Aura Framed Active Recipe Card */}
          <div className="lg:col-span-5 sticky top-20">
            <div className="-mx-5 sm:mx-0 pastel-aura-canvas rounded-none sm:rounded-[30px] p-4 sm:p-5 shadow-2xs">
              <div className="bg-white rounded-[22px] p-6 sm:p-7 shadow-sm border border-white/80 space-y-5">
              <div className="flex items-center justify-between pb-3 border-b border-zinc-100">
                <span className="text-xs font-semibold uppercase tracking-wider text-zinc-500">
                  Your Custom Recipe
                </span>
                <span className="text-xs font-mono text-zinc-400">{vessel.size}</span>
              </div>

              <div className="aspect-[16/10] rounded-2xl overflow-hidden relative bg-zinc-100">
                <Image
                  src={resolveImageAsset(vessel.image)}
                  alt={vessel.name}
                  fill
                  sizes="440px"
                  className="object-cover"
                />
              </div>

              <div className="space-y-2.5 text-xs font-mono">
                <div className="flex items-center justify-between gap-4 text-zinc-500">
                  <span className="flex-shrink-0">Vessel</span>
                  <span className="text-zinc-950 font-semibold text-right truncate">
                    {vessel.name} (₹{vessel.price})
                  </span>
                </div>
                <div className="flex items-center justify-between gap-4 text-zinc-500">
                  <span className="flex-shrink-0">Hardscape</span>
                  <span className="text-zinc-950 font-semibold text-right truncate">
                    {hardscape.name} (₹{hardscape.price})
                  </span>
                </div>
                <div className="flex items-center justify-between gap-4 text-zinc-500">
                  <span className="flex-shrink-0">Botanicals</span>
                  <span className="text-zinc-950 font-semibold text-right truncate">
                    {flora.name} (₹{flora.price})
                  </span>
                </div>
                <div className="flex items-center justify-between gap-4 text-zinc-500">
                  <span className="flex-shrink-0">Bio-Accents</span>
                  <span className="text-zinc-950 font-semibold text-right truncate">
                    {inhabitant.name} ({inhabitant.price === 0 ? "Free" : `₹${inhabitant.price}`})
                  </span>
                </div>
              </div>

              <div className="pt-4 border-t border-zinc-100 flex items-center justify-between">
                <span className="text-sm font-semibold text-zinc-900">Total Price</span>
                <span className="text-2xl font-bold font-mono text-zinc-950">
                  ₹{totalPrice.toLocaleString("en-IN")}
                </span>
              </div>

              {added ? (
                <button
                  type="button"
                  disabled
                  className="w-full py-3.5 px-6 rounded-xl text-sm font-semibold bg-emerald-600 text-white flex items-center justify-center space-x-2 cursor-default"
                >
                  <Check className="w-4 h-4" />
                  <span>Custom Build Added to Bag</span>
                </button>
              ) : (
                <AnimatedButton
                  onClick={handleCompleteBuild}
                  variant="dark"
                  className="w-full py-3.5 px-6 rounded-xl text-sm font-semibold"
                >
                  <ShoppingBag className="w-4 h-4" />
                  <span>Add Custom Build to Bag</span>
                </AnimatedButton>
              )}
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* Editorial Section 1: How Custom Builds Are Made */}
      <section className="pt-12 border-t border-zinc-100 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
        <div className="lg:col-span-6">
          <div className="aspect-[16/10] rounded-[28px] overflow-hidden relative bg-zinc-100">
            <Image
              src="/images/banner-owner building a terrerium.png"
              alt="Botanist assembling a custom terrarium in Bangalore"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
        </div>

        <div className="lg:col-span-6 flex flex-col items-center text-center space-y-4 px-2 sm:px-6">
          <h2 className="text-3xl sm:text-4xl font-semibold text-zinc-950 tracking-tight leading-tight max-w-lg">
            Every custom order is built to order by hand
          </h2>
          <p className="text-sm sm:text-base text-zinc-500 leading-relaxed max-w-xl">
            Once you choose your glass vessel, stone, and moss, our Koramangala workshop assembles your ecosystem from scratch—layering volcanic clay leca and activated charcoal, sculpting the hardscape, seeding live springtails, and acclimating the finished build for 72 hours under studio grow lights before shipping.
          </p>
        </div>
      </section>

      {/* Editorial Section 2: Why Custom Builds Last */}
      <section className="pt-10 border-t border-zinc-100 space-y-8">
        <div className="text-center max-w-xl mx-auto space-y-2">
          <h2 className="text-3xl sm:text-4xl font-semibold text-zinc-950 tracking-tight">
            Crafted to stay balanced for years
          </h2>
          <p className="text-xs sm:text-sm text-zinc-500">
            Three details inside every custom AquaTerra build that keep glass clear and moss thriving.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
          {CUSTOM_QUALITY_PILLARS.map((item) => (
            <div key={item.title} className="space-y-4 group">
              <div className="aspect-[16/10] rounded-[24px] overflow-hidden relative bg-zinc-100">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>

              <div className="text-center max-w-sm mx-auto space-y-1.5 px-2">
                <h3 className="text-lg font-semibold text-zinc-950 tracking-tight">
                  {item.title}
                </h3>
                <p className="text-xs sm:text-sm text-zinc-500 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

    </div>
  );
}
