"use client";

import React, { useRef, useState } from "react";
import Image from "next/image";
import {
  motion,
  AnimatePresence,
  PanInfo,
  MotionValue,
  useMotionValue,
  useTransform,
  useMotionValueEvent,
  animate,
} from "framer-motion";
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

function wrapDelta(index: number, pos: number, total: number) {
  let d = (((index - pos) % total) + total) % total;
  if (d >= total / 2) d -= total;
  return d;
}

interface RotarySpaceCardProps {
  item: SpaceSection;
  index: number;
  total: number;
  position: MotionValue<number>;
  onTapDelta: (delta: number) => void;
}

const RotarySpaceCard: React.FC<RotarySpaceCardProps> = ({
  item,
  index,
  total,
  position,
  onTapDelta,
}) => {
  const RADIUS = 365;
  const STEP_RAD = 0.6; // ~34.4 deg along circle

  const x = useTransform(position, (pos) => {
    const d = wrapDelta(index, pos, total);
    return Math.sin(d * STEP_RAD) * RADIUS;
  });

  const y = useTransform(position, (pos) => {
    const d = wrapDelta(index, pos, total);
    return (1 - Math.cos(d * STEP_RAD)) * RADIUS;
  });

  const rotate = useTransform(position, (pos) => {
    const d = wrapDelta(index, pos, total);
    return d * 18;
  });

  const scale = useTransform(position, (pos) => {
    const absD = Math.abs(wrapDelta(index, pos, total));
    return Math.max(0.75, 1 - absD * 0.16);
  });

  const opacity = useTransform(position, (pos) => {
    const absD = Math.abs(wrapDelta(index, pos, total));
    if (absD <= 0.15) return 1;
    if (absD <= 1) return 1 - ((absD - 0.15) / 0.85) * 0.66; // fades smoothly to 0.34
    if (absD < 1.48) return Math.max(0, 0.34 * (1 - (absD - 1) / 0.48));
    return 0;
  });

  const zIndex = useTransform(position, (pos) => {
    const absD = Math.abs(wrapDelta(index, pos, total));
    return Math.round(30 - absD * 10);
  });

  return (
    <motion.div
      style={{
        x,
        y,
        rotate,
        scale,
        opacity,
        zIndex,
        transformOrigin: "center bottom",
      }}
      onClick={() => {
        const d = wrapDelta(index, position.get(), total);
        if (Math.abs(d) > 0.25) {
          onTapDelta(Math.round(d));
        }
      }}
      className="absolute top-2 left-1/2 -ml-[98px] sm:-ml-[116px] w-[196px] sm:w-[232px] select-none will-change-transform"
    >
      {/* Rounded Card Photo */}
      <div className="aspect-[4/3.6] w-full rounded-[24px] overflow-hidden relative bg-zinc-100 shadow-md border border-white/80">
        <Image
          src={resolveImageAsset(item.image)}
          alt={item.title}
          fill
          sizes="(max-width: 640px) 220px, 260px"
          className="object-cover pointer-events-none"
          priority={index === 0}
        />
      </div>

      {/* Card Title & Description Attached Along the Arc */}
      <div className="mt-3.5 text-center space-y-1 px-1">
        <h3 className="text-lg sm:text-xl font-semibold text-zinc-950 tracking-tight leading-snug">
          {item.title}
        </h3>
        <p className="text-xs text-zinc-500 leading-relaxed line-clamp-3 font-normal">
          {item.description}
        </p>
      </div>
    </motion.div>
  );
};

export const FeaturedProductsGrid: React.FC = () => {
  const total = SHOP_BY_NEED.length;
  const position = useMotionValue(0);
  const animRef = useRef<ReturnType<typeof animate> | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  useMotionValueEvent(position, "change", (latest) => {
    const normalized = ((Math.round(latest) % total) + total) % total;
    setActiveIndex((prev) => (prev === normalized ? prev : normalized));
  });

  const snapTo = (targetPos: number, velocity = 0) => {
    animRef.current?.stop();
    animRef.current = animate(position, targetPos, {
      type: "spring",
      stiffness: 240,
      damping: 28,
      mass: 0.9,
      velocity,
    });
  };

  const handlePanStart = () => {
    animRef.current?.stop();
  };

  const handlePan = (_: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    position.set(position.get() - info.delta.x / 200);
  };

  const handlePanEnd = (_: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    const current = position.get();
    const velUnits = -info.velocity.x / 200;
    const projected = current + velUnits * 0.16;
    snapTo(Math.round(projected), velUnits * 0.35);
  };

  const shiftBy = (delta: number) => {
    const base = Math.round(position.get());
    snapTo(base + delta);
  };

  const jumpToIndex = (targetIdx: number) => {
    const current = position.get();
    const delta = wrapDelta(targetIdx, Math.round(current), total);
    snapTo(Math.round(current) + delta);
  };

  const activeItem = SHOP_BY_NEED[activeIndex];

  return (
    <section className="max-w-[1720px] mx-auto px-5 sm:px-8 lg:px-12 py-8 sm:py-10 space-y-6 sm:space-y-12 overflow-x-clip">
      {/* Centered Section Heading */}
      <div className="text-center max-w-2xl mx-auto space-y-2">
        <h2 className="text-3xl sm:text-4xl font-semibold text-zinc-950 tracking-tight">
          Shop by Space
        </h2>
        <p className="text-xs sm:text-sm text-zinc-500 font-normal">
          Choose a living glass ecosystem matched to where you live, work, or unwind.
        </p>
      </div>

      {/* ======================================================== */}
      {/* MOBILE / TABLET ROTARY CIRCULAR ARC CAROUSEL (< lg)      */}
      {/* ======================================================== */}
      <div className="lg:hidden space-y-3 -mx-5 sm:-mx-8">
        {/* Rotary Arc Stage with Continuous Hand Swipe */}
        <motion.div
          onPanStart={handlePanStart}
          onPan={handlePan}
          onPanEnd={handlePanEnd}
          className="relative h-[355px] sm:h-[395px] w-full overflow-hidden touch-pan-y cursor-grab active:cursor-grabbing"
        >
          {SHOP_BY_NEED.map((item, idx) => (
            <RotarySpaceCard
              key={item.title}
              item={item}
              index={idx}
              total={total}
              position={position}
              onTapDelta={shiftBy}
            />
          ))}

          {/* Left & Right Soft White Fade Edge Masks (Focus on Center) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 w-16 sm:w-24 bg-gradient-to-r from-white via-white/80 to-transparent z-40"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 w-16 sm:w-24 bg-gradient-to-l from-white via-white/80 to-transparent z-40"
          />
        </motion.div>

        {/* Pagination Dots */}
        <div className="flex items-center justify-center gap-2 pt-1">
          {SHOP_BY_NEED.map((item, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={item.title}
                type="button"
                onClick={() => jumpToIndex(idx)}
                aria-label={`Show ${item.title}`}
                className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                  isActive ? "w-6 bg-zinc-950" : "w-1.5 bg-zinc-300 hover:bg-zinc-400"
                }`}
              />
            );
          })}
        </div>

        {/* Centered Synced CTA Button */}
        <div className="flex justify-center pt-2 px-5">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeItem.cta}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            >
              <AnimatedButton
                href={activeItem.href}
                variant="dark"
                auraRing
                className="px-6 py-3 rounded-full text-xs font-semibold shadow-xs"
              >
                <span>{activeItem.cta}</span>
                <ArrowRight className="w-4 h-4" />
              </AnimatedButton>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* ======================================================== */}
      {/* DESKTOP ALTERNATING SHOWCASE ROWS (>= lg)                */}
      {/* ======================================================== */}
      <div className="hidden lg:block space-y-14">
        {SHOP_BY_NEED.map((item, idx) => {
          const isReversed = idx % 2 === 1;
          return (
            <div
              key={item.title}
              className="grid grid-cols-12 gap-12 items-center"
            >
              {/* Photo */}
              <div
                className={`col-span-6 ${
                  isReversed ? "order-2" : "order-1"
                }`}
              >
                <div className="aspect-[16/10] rounded-[28px] overflow-hidden relative bg-zinc-100 group">
                  <Image
                    src={resolveImageAsset(item.image)}
                    alt={item.title}
                    fill
                    sizes="50vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
              </div>

              {/* Centered Text Block Beside Photo */}
              <div
                className={`col-span-6 flex flex-col items-center text-center justify-center space-y-4 px-8 ${
                  isReversed ? "order-1" : "order-2"
                }`}
              >
                <h3 className="text-3xl font-semibold text-zinc-950 tracking-tight">
                  {item.title}
                </h3>
                <p className="text-base text-zinc-500 leading-relaxed max-w-md font-normal">
                  {item.description}
                </p>
                <div className="pt-1">
                  <AnimatedButton
                    href={item.href}
                    variant="dark"
                    auraRing
                    className="px-6 py-3 rounded-xl text-sm font-semibold"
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
