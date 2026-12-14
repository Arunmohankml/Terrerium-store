"use client";

import React, { useState, useMemo } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, Compass } from "lucide-react";
import { TERRARIUM_IMAGES, resolveImageAsset } from "@/lib/assets";
import { AnimatedButton } from "@/components/AnimatedButton";

type ProjectCategory = "All" | "Hospitality" | "Offices" | "Residential" | "Cafés";

interface StudioProject {
  id: string;
  title: string;
  category: Exclude<ProjectCategory, "All">;
  location: string;
  year: string;
  summary: string;
  image: string;
}

const PROJECTS: StudioProject[] = [
  {
    id: "indiranagar-roastery-wall",
    title: "Moss & Driftwood Bar Installation",
    category: "Cafés",
    location: "Indiranagar, Bangalore",
    year: "2025",
    summary: "Three interconnected open-glass moss bowls sculpted around aged driftwood for a specialty coffee bar.",
    image: TERRARIUM_IMAGES.woodlandTank,
  },
  {
    id: "koramangala-design-studio",
    title: "Studio Reception Waterfall Tank",
    category: "Offices",
    location: "Koramangala, Bangalore",
    year: "2025",
    summary: "A silent recirculating paludarium centerpiece crafted for an architecture firm lobby.",
    image: TERRARIUM_IMAGES.waterfallTank,
  },
  {
    id: "sadashivanagar-residence",
    title: "Bonsai Cloche Dining Series",
    category: "Residential",
    location: "Sadashivanagar, Bangalore",
    year: "2025",
    summary: "Pair of tall hand-blown bonsai domes balanced for soft morning skylight in a private home.",
    image: TERRARIUM_IMAGES.bonsaiDome,
  },
  {
    id: "lavelle-boutique-hotel",
    title: "Suite Tabletop Bottle Gardens",
    category: "Hospitality",
    location: "Lavelle Road, Bangalore",
    year: "2024",
    summary: "Twelve sealed story jars seeded with cushion moss and springtails for zero-maintenance guest suites.",
    image: TERRARIUM_IMAGES.bottleGarden,
  },
  {
    id: "hsr-founder-workspace",
    title: "Stone Garden Desk Cube",
    category: "Offices",
    location: "HSR Layout, Bangalore",
    year: "2024",
    summary: "Minimalist dragon stone aquascape cube designed to bring quiet focus to an executive desk.",
    image: TERRARIUM_IMAGES.stoneTank,
  },
  {
    id: "jayanagar-sunroom-bowl",
    title: "Sunlit Cushion Moss Bowl",
    category: "Residential",
    location: "Jayanagar, Bangalore",
    year: "2024",
    summary: "Wide open-top glass vessel planted with layered ferns and river pebbles for a shaded veranda.",
    image: TERRARIUM_IMAGES.sunlightBowl,
  },
  {
    id: "church-street-bistro",
    title: "Window Sill Cloche Trio",
    category: "Cafés",
    location: "Church Street, Bangalore",
    year: "2024",
    summary: "Compact closed terrariums arranged along warm timber window ledges with minimal upkeep.",
    image: TERRARIUM_IMAGES.windowCloche,
  },
  {
    id: "ub-city-lounge",
    title: "Mountain Slate Lounge Bowl",
    category: "Hospitality",
    location: "Vittal Mallya Road, Bangalore",
    year: "2024",
    summary: "Dramatic slate rockwork and emerald sheet moss tailored for a quiet members lounge.",
    image: TERRARIUM_IMAGES.mountainBowl,
  },
];

const CATEGORIES: ProjectCategory[] = ["All", "Hospitality", "Offices", "Residential", "Cafés"];

export default function ProjectsPage() {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>("All");

  const filteredProjects = useMemo(() => {
    if (activeCategory === "All") return PROJECTS;
    return PROJECTS.filter((p) => p.category === activeCategory);
  }, [activeCategory]);

  return (
    <div className="max-w-[1720px] mx-auto px-5 sm:px-8 lg:px-12 py-8 sm:py-12 space-y-10">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 border-b border-zinc-100">
        <div className="max-w-2xl space-y-2">
          <h1 className="text-3xl sm:text-5xl font-semibold text-zinc-950 tracking-tight leading-tight">
            Past builds &amp; custom spaces
          </h1>
          <p className="text-sm sm:text-base text-zinc-500 font-normal leading-relaxed">
            Selected closed terrariums and living installations created for homes, studios, and cafés.
          </p>
        </div>

        {/* Category Filter Pills */}
        <div className="bg-[#f4f4f6] p-1.5 rounded-full border border-zinc-200/80 inline-flex items-center gap-1 overflow-x-auto max-w-full scrollbar-none shadow-2xs">
          {CATEGORIES.map((cat) => {
            const isActive = activeCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className="relative px-4 sm:px-5 py-2 text-xs font-semibold rounded-full transition-colors cursor-pointer select-none whitespace-nowrap"
              >
                {isActive && (
                  <motion.div
                    layoutId="activeProjectPill"
                    className="absolute inset-0 bg-[#18181b] rounded-full shadow-xs"
                    transition={{ type: "spring", stiffness: 450, damping: 35 }}
                  />
                )}
                <span
                  className={`relative z-10 transition-colors ${
                    isActive ? "text-white font-medium" : "text-zinc-600 hover:text-zinc-950"
                  }`}
                >
                  {cat}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Projects Grid (Clean Borderless Editorial Layout) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 sm:gap-8">
        {filteredProjects.map((project) => (
          <article
            key={project.id}
            className="flex flex-col space-y-3.5 group"
          >
            <div className="aspect-[4/3] rounded-[20px] overflow-hidden relative bg-zinc-100">
              <Image
                src={resolveImageAsset(project.image)}
                alt={project.title}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                className="object-cover group-hover:scale-105 transition-transform duration-500"
              />
            </div>

            <div className="text-center space-y-1 px-2">
              <h2 className="text-base font-semibold text-zinc-950 tracking-tight">
                {project.title}
              </h2>
              <p className="text-xs text-zinc-500 leading-relaxed">
                {project.summary}
              </p>
            </div>
          </article>
        ))}
      </div>

      {/* Commission Strip with Signature Pastel Aura Frame */}
      <div className="-mx-5 sm:mx-0 pastel-aura-canvas rounded-none sm:rounded-[28px] p-4 sm:p-5 shadow-2xs">
        <div className="bg-white rounded-[22px] p-6 sm:p-8 border border-white/80 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div className="space-y-1">
            <h3 className="text-xl sm:text-2xl font-semibold text-zinc-950 tracking-tight">
              Planning a living piece for your space?
            </h3>
            <p className="text-xs sm:text-sm text-zinc-500">
              Configure your own glass build or speak directly with our Bangalore workshop.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 flex-shrink-0">
            <AnimatedButton
              href="/build"
              variant="white"
              className="px-5 py-3 rounded-xl text-xs font-semibold"
            >
              <Compass className="w-4 h-4 transition-transform duration-300 group-hover:rotate-45" />
              <span>Custom Builder</span>
            </AnimatedButton>
            <AnimatedButton
              href="/contact"
              variant="dark"
              auraRing
              className="px-6 py-3 rounded-xl text-xs font-semibold"
            >
              <span>Commission a Project</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
            </AnimatedButton>
          </div>
        </div>
      </div>

    </div>
  );
}
