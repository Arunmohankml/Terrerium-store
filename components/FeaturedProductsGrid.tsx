"use client";

import React from "react";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { TERRARIUM_IMAGES, resolveImageAsset } from "@/lib/assets";
import { AnimatedButton } from "@/components/AnimatedButton";

interface SpaceSection {
  title: string;
  description: string;
  image: string;
  href: string;
  cta: string;
}

const SHOP_BY_NEED: SpaceSection[] = [
  {
    title: "For Living Rooms",
    description:
      "Sculptural bonsai domes and layered fern vessels designed to anchor coffee tables, credenzas, and sunlit shelves.",
    image: TERRARIUM_IMAGES.bonsaiDome,
    href: "/shop?category=Terrariums",
    cta: "Explore Living Room",
  },
  {
    title: "For Office Desks",
    description:
      "Compact moss bowls and quiet stone cubes built to bring calm greenery to workspaces with almost zero maintenance.",
    image: TERRARIUM_IMAGES.sunlightBowl,
    href: "/shop",
    cta: "Explore Desk Builds",
  },
  {
    title: "For Low-Light Corners",
    description:
      "Sealed woodland jars and shaded aquatic tanks crafted to flourish in bedrooms, hallways, and softly lit studios.",
    image: TERRARIUM_IMAGES.woodlandTank,
    href: "/shop?category=Aquascape%20Kits",
    cta: "Explore Shaded Builds",
  },
  {
    title: "For Thoughtful Gifting",
    description:
      "Self-watering story jars packed in custom shockproof foam so living greenery arrives ready to display.",
    image: TERRARIUM_IMAGES.bottleGarden,
    href: "/shop",
    cta: "Shop Giftable Jars",
  },
];

export const FeaturedProductsGrid: React.FC = () => {
  return (
    <section className="max-w-[1720px] mx-auto px-5 sm:px-8 lg:px-12 py-8 sm:py-10 space-y-10 sm:space-y-12">
      
      {/* Centered Section Heading */}
      <div className="text-center max-w-2xl mx-auto space-y-2">
        <h2 className="text-3xl sm:text-4xl font-semibold text-zinc-950 tracking-tight">
          Shop by Space
        </h2>
        <p className="text-xs sm:text-sm text-zinc-500 font-normal">
          Choose a living glass ecosystem matched to where you live, work, or unwind.
        </p>
      </div>

      {/* Alternating Left/Right Showcase Rows */}
      <div className="space-y-10 sm:space-y-14">
        {SHOP_BY_NEED.map((item, idx) => {
          const isReversed = idx % 2 === 1;
          return (
            <div
              key={item.title}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center"
            >
              {/* Photo */}
              <div
                className={`lg:col-span-6 ${
                  isReversed ? "lg:order-2" : "lg:order-1"
                }`}
              >
                <div className="aspect-[16/10] rounded-[28px] overflow-hidden relative bg-zinc-100 group">
                  <Image
                    src={resolveImageAsset(item.image)}
                    alt={item.title}
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
              </div>

              {/* Centered Text Block Beside Photo */}
              <div
                className={`lg:col-span-6 flex flex-col items-center text-center justify-center space-y-4 px-2 sm:px-8 ${
                  isReversed ? "lg:order-1" : "lg:order-2"
                }`}
              >
                <h3 className="text-2xl sm:text-3xl font-semibold text-zinc-950 tracking-tight">
                  {item.title}
                </h3>
                <p className="text-sm sm:text-base text-zinc-500 leading-relaxed max-w-md font-normal">
                  {item.description}
                </p>
                <div className="pt-1">
                  <AnimatedButton
                    href={item.href}
                    variant="dark"
                    className="px-6 py-3 rounded-xl text-xs sm:text-sm font-semibold"
                  >
                    <span>{item.cta}</span>
                    <ArrowRight className="w-4 h-4" />
                  </AnimatedButton>
                </div>
              </div>
            </div>
          );
        })}
      </div>

    </section>
  );
};
