"use client";

import React from "react";
import Image from "next/image";
import { TERRARIUM_IMAGES, resolveImageAsset } from "@/lib/assets";

const BENTO_CARDS = [
  {
    tag: "Self-Watering",
    title: "Self-contained rain cycle",
    desc: "Moisture condenses on the glass and waters the moss naturally for months.",
    image: TERRARIUM_IMAGES.bottleGarden,
  },
  {
    tag: "4 Living Layers",
    title: "Built by hand for balance",
    desc: "Volcanic leca, activated charcoal, and soil keep roots healthy and odor-free.",
    image: TERRARIUM_IMAGES.storyJar,
  },
  {
    tag: "Zero Fuss",
    title: "Made for indoor spaces",
    desc: "Thrives in soft indirect light on desks, shelves, and living room corners.",
    image: TERRARIUM_IMAGES.windowCloche,
  },
];

export const BentoFeatures: React.FC = () => {
  return (
    <section className="max-w-[1720px] mx-auto px-5 sm:px-8 lg:px-12 pt-8 pb-4 space-y-6">
      <div className="text-center max-w-2xl mx-auto space-y-1.5">
        <h2 className="text-3xl sm:text-4xl font-semibold text-zinc-950 tracking-tight">
          Living Worlds, Made Simple
        </h2>
        <p className="text-xs sm:text-sm text-zinc-500 font-normal">
          Closed-loop glass habitats crafted to thrive indoors with minimal care.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
        {BENTO_CARDS.map((card, idx) => (
          <div key={idx} className="group space-y-4">
            {/* Clean Rounded Photo on Top (No Outer Card Box) */}
            <div className="aspect-[4/3] rounded-[24px] overflow-hidden relative bg-zinc-100">
              <Image
                src={resolveImageAsset(card.image)}
                alt={card.title}
                fill
                sizes="(max-width: 768px) 100vw, 33vw"
                className="object-cover group-hover:scale-105 transition-transform duration-500"
              />
            </div>

            {/* Clean Centered Text Stack Below Photo */}
            <div className="text-center max-w-sm mx-auto space-y-1.5 px-2">
              <h3 className="text-lg sm:text-xl font-semibold text-zinc-950 tracking-tight">
                {card.title}
              </h3>
              <p className="text-xs sm:text-sm text-zinc-500 leading-relaxed font-normal">
                {card.desc}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
