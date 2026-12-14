"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Check, ShoppingBag, ArrowRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { LOCAL_CATALOG, StoreProduct } from "@/lib/catalog";
import { resolveImageAsset } from "@/lib/assets";
import { useCart } from "@/context/CartContext";
import { AnimatedButton } from "@/components/AnimatedButton";

export const PastelAuraSection: React.FC = () => {
  const { addToCart } = useCart();
  const [selectedRoom, setSelectedRoom] = useState("Office Desk");
  const [selectedLight, setSelectedLight] = useState("Bright Indirect");
  const [selectedCare, setSelectedCare] = useState("Beginner");
  const [added, setAdded] = useState(false);

  // Dynamic recommendation based on selection
  const matchedProduct: StoreProduct = React.useMemo(() => {
    if (selectedCare === "Beginner") {
      return LOCAL_CATALOG.find((p) => p.id === "sunlit-moss-bowl") || LOCAL_CATALOG[0];
    }
    if (selectedLight === "Low Ambient") {
      return LOCAL_CATALOG.find((p) => p.id === "woodland-lamp-terrarium") || LOCAL_CATALOG[1];
    }
    if (selectedRoom === "Living Room") {
      return LOCAL_CATALOG.find((p) => p.id === "fern-fall-terrarium") || LOCAL_CATALOG[4];
    }
    return LOCAL_CATALOG.find((p) => p.id === "bonsai-waterfall-dome") || LOCAL_CATALOG[0];
  }, [selectedRoom, selectedLight, selectedCare]);

  const handleQuickAdd = () => {
    addToCart({
      id: matchedProduct.id,
      name: matchedProduct.name,
      price: matchedProduct.price,
      image_url: matchedProduct.image_url,
      stock: matchedProduct.stock,
    });
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <section className="max-w-[1720px] mx-auto px-5 sm:px-8 lg:px-12 py-10 sm:py-12 border-t border-b border-zinc-100">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        
        {/* Left Column: Centered Heading, Subtext & CTA */}
        <div className="lg:col-span-6 flex flex-col items-center text-center space-y-4">
          <h2 className="text-3xl sm:text-4xl font-semibold text-zinc-950 tracking-tight leading-tight max-w-lg">
            Find the right living ecosystem for your room
          </h2>

          <p className="text-sm sm:text-base text-zinc-500 leading-relaxed font-normal max-w-md">
            Pick your placement, natural light, and care preference to match with a vessel built to thrive in your space.
          </p>

          <div className="pt-2">
            <AnimatedButton
              href="/shop"
              variant="light"
              auraRing
              className="px-5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold"
            >
              <span>Browse All Specimens</span>
              <ArrowRight className="w-4 h-4" />
            </AnimatedButton>
          </div>
        </div>

        {/* Right Column: Pastel Aura Framed Biotope Matcher */}
        <div className="lg:col-span-6 sm:flex sm:justify-center">
          <div className="-mx-5 sm:mx-0 sm:w-full sm:max-w-xl pastel-aura-canvas rounded-none sm:rounded-[30px] p-4 sm:p-6 shadow-2xs">
            <div className="bg-white rounded-[22px] p-6 sm:p-8 shadow-sm border border-white/80 space-y-6">
              <div className="pb-4 border-b border-zinc-100">
                <h3 className="text-lg sm:text-xl font-semibold text-zinc-950 tracking-tight">
                  Ecosystem Matcher
                </h3>
                <p className="text-xs text-zinc-500 mt-0.5">
                  Select your environment to see the best match.
                </p>
              </div>

            {/* Selectors */}
            <div className="space-y-4">
              <div>
                <label className="block text-[11px] font-semibold text-zinc-500 uppercase tracking-wider mb-1.5">
                  Placement
                </label>
                <div className="p-1 bg-zinc-50 rounded-xl border border-zinc-200/70 grid grid-cols-3 relative">
                  {["Office Desk", "Bedroom", "Living Room"].map((rm) => {
                    const isSelected = selectedRoom === rm;
                    return (
                      <button
                        key={rm}
                        type="button"
                        onClick={() => setSelectedRoom(rm)}
                        className="relative py-2 px-2 rounded-lg text-xs font-medium text-center cursor-pointer select-none transition-colors"
                      >
                        {isSelected && (
                          <motion.div
                            layoutId="activeRoomBg"
                            className="absolute inset-0 bg-[#18181b] rounded-lg"
                            transition={{ type: "spring", stiffness: 450, damping: 35 }}
                          />
                        )}
                        <span
                          className={`relative z-10 block truncate transition-colors duration-200 ${
                            isSelected ? "text-white font-semibold" : "text-zinc-600 hover:text-zinc-950"
                          }`}
                        >
                          {rm}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-zinc-500 uppercase tracking-wider mb-1.5">
                  Light Exposure
                </label>
                <div className="p-1 bg-zinc-50 rounded-xl border border-zinc-200/70 grid grid-cols-3 relative">
                  {["Bright Indirect", "Low Ambient", "Direct Window"].map((lt) => {
                    const isSelected = selectedLight === lt;
                    return (
                      <button
                        key={lt}
                        type="button"
                        onClick={() => setSelectedLight(lt)}
                        className="relative py-2 px-2 rounded-lg text-xs font-medium text-center cursor-pointer select-none transition-colors"
                      >
                        {isSelected && (
                          <motion.div
                            layoutId="activeLightBg"
                            className="absolute inset-0 bg-[#18181b] rounded-lg"
                            transition={{ type: "spring", stiffness: 450, damping: 35 }}
                          />
                        )}
                        <span
                          className={`relative z-10 block truncate transition-colors duration-200 ${
                            isSelected ? "text-white font-semibold" : "text-zinc-600 hover:text-zinc-950"
                          }`}
                        >
                          {lt}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-zinc-500 uppercase tracking-wider mb-1.5">
                  Care Level
                </label>
                <div className="p-1 bg-zinc-50 rounded-xl border border-zinc-200/70 grid grid-cols-3 relative">
                  {["Beginner", "Easy", "Moderate"].map((cr) => {
                    const isSelected = selectedCare === cr;
                    return (
                      <button
                        key={cr}
                        type="button"
                        onClick={() => setSelectedCare(cr)}
                        className="relative py-2 px-2 rounded-lg text-xs font-medium text-center cursor-pointer select-none transition-colors"
                      >
                        {isSelected && (
                          <motion.div
                            layoutId="activeCareBg"
                            className="absolute inset-0 bg-[#18181b] rounded-lg"
                            transition={{ type: "spring", stiffness: 450, damping: 35 }}
                          />
                        )}
                        <span
                          className={`relative z-10 block truncate transition-colors duration-200 ${
                            isSelected ? "text-white font-semibold" : "text-zinc-600 hover:text-zinc-950"
                          }`}
                        >
                          {cr}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Matched Specimen Row */}
            <AnimatePresence mode="wait">
              <motion.div
                key={matchedProduct.id}
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.2 }}
                className="pt-4 border-t border-zinc-100 flex items-center justify-between gap-4"
              >
                <Link
                  href={`/shop/${matchedProduct.id}`}
                  className="flex items-center space-x-3.5 min-w-0 group"
                >
                  <div className="w-14 h-14 rounded-xl overflow-hidden relative bg-zinc-100 flex-shrink-0">
                    <Image
                      src={resolveImageAsset(matchedProduct.image_url)}
                      alt={matchedProduct.name}
                      fill
                      sizes="56px"
                      className="object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <div className="min-w-0">
                    <p className="text-[11px] font-medium text-zinc-400">Recommended Match</p>
                    <h4 className="text-sm font-semibold text-zinc-950 truncate group-hover:text-zinc-600 transition-colors">
                      {matchedProduct.name}
                    </h4>
                  </div>
                </Link>

                {added ? (
                  <button
                    type="button"
                    disabled
                    className="px-4 py-2.5 rounded-xl text-xs font-semibold bg-emerald-600 text-white flex items-center space-x-1.5 flex-shrink-0 cursor-default"
                  >
                    <Check className="w-3.5 h-3.5" />
                    <span>Added</span>
                  </button>
                ) : (
                  <AnimatedButton
                    onClick={handleQuickAdd}
                    variant="dark"
                    className="px-4 py-2.5 rounded-xl text-xs font-semibold flex-shrink-0"
                  >
                    <ShoppingBag className="w-3.5 h-3.5" />
                    <span>Add to Bag</span>
                  </AnimatedButton>
                )}
              </motion.div>
            </AnimatePresence>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};
