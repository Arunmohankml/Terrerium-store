"use client";

import React, { useState } from "react";
import { Play, X, Volume2, VolumeX, ArrowUpRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { AnimatedButton } from "@/components/AnimatedButton";

interface StudioReel {
  id: string;
  src: string;
  caption: string;
}

const STUDIO_REELS: StudioReel[] = [
  {
    id: "reel-1",
    src: "/videos/makingvideo1.mp4",
    caption: "Layering leca, charcoal, and fresh moss",
  },
  {
    id: "reel-2",
    src: "/videos/goingintoterrworld1.mp4",
    caption: "Inside a sealed miniature forest",
  },
  {
    id: "reel-3",
    src: "/videos/makingvideo2.mp4",
    caption: "Sculpting dragon stone & fern canopies",
  },
  {
    id: "reel-4",
    src: "/videos/makingvideo3.mp4",
    caption: "72-hour studio light acclimation",
  },
];

export const StudioReviewsSection: React.FC = () => {
  const [activeReel, setActiveReel] = useState<StudioReel | null>(null);
  const [muted, setMuted] = useState(false);

  return (
    <section className="max-w-[1720px] mx-auto px-5 sm:px-8 lg:px-12 py-4 sm:py-6 space-y-6">
      
      {/* Centered Heading */}
      <div className="text-center max-w-xl mx-auto space-y-2">
        <h2 className="text-3xl sm:text-4xl font-semibold text-zinc-950 tracking-tight">
          On Instagram
        </h2>
        <p className="text-xs sm:text-sm text-zinc-500">
          A sneak peek of daily builds, moss care, and studio reels from @aquaterra.studio.
        </p>
      </div>

      {/* 4 Borderless Vertical Reel Previews */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        {STUDIO_REELS.map((reel) => (
          <button
            key={reel.id}
            type="button"
            onClick={() => {
              setMuted(false);
              setActiveReel(reel);
            }}
            className="group relative aspect-[9/14] rounded-[24px] overflow-hidden bg-zinc-900 text-left cursor-pointer"
          >
            <video
              src={reel.src}
              autoPlay
              loop
              muted
              playsInline
              preload="metadata"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
            />

            {/* Subtle Bottom Scrim for Caption */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/15 pointer-events-none" />

            {/* Top-Right Reel Icon */}
            <div className="absolute top-3.5 right-3.5 w-8 h-8 rounded-full bg-black/35 backdrop-blur-xs text-white flex items-center justify-center">
              <Play className="w-3.5 h-3.5 fill-current ml-0.5" />
            </div>

            {/* Bottom Caption */}
            <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5">
              <p className="text-xs sm:text-sm font-medium text-white leading-snug">
                {reel.caption}
              </p>
            </div>
          </button>
        ))}
      </div>

      {/* Instagram Account & Videos Invite + Follow CTA */}
      <div className="pt-2 text-center max-w-xl mx-auto space-y-4">
        <div className="space-y-1.5">
          <p className="text-lg sm:text-xl font-semibold text-zinc-950 tracking-tight">
            See more daily builds &amp; reels on Instagram
          </p>
          <p className="text-xs sm:text-sm text-zinc-500 leading-relaxed">
            Follow @aquaterra.studio for behind-the-scenes terrarium layering, moss care tips, and fresh studio clips every week.
          </p>
        </div>

        <div className="flex justify-center">
          <AnimatedButton
            href="https://www.instagram.com"
            target="_blank"
            rel="noopener noreferrer"
            variant="light"
            auraRing
            className="px-6 py-3 rounded-xl text-xs sm:text-sm font-semibold"
          >
            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
              <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
              <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
            </svg>
            <span>Follow @aquaterra.studio</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </AnimatedButton>
        </div>
      </div>

      {/* Reel Lightbox Player */}
      <AnimatePresence>
        {activeReel && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setActiveReel(null)}
              className="fixed inset-0 bg-zinc-950/75 backdrop-blur-xs"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.2 }}
              className="relative z-10 w-full max-w-sm aspect-[9/16] rounded-[28px] overflow-hidden bg-black shadow-2xl"
            >
              <video
                src={activeReel.src}
                autoPlay
                loop
                muted={muted}
                playsInline
                className="w-full h-full object-cover"
              />

              <div className="absolute top-4 right-4 flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setMuted((m) => !m)}
                  aria-label={muted ? "Unmute" : "Mute"}
                  className="w-9 h-9 rounded-full bg-black/50 hover:bg-black/70 text-white flex items-center justify-center cursor-pointer transition-colors"
                >
                  {muted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
                </button>
                <button
                  type="button"
                  onClick={() => setActiveReel(null)}
                  aria-label="Close reel"
                  className="w-9 h-9 rounded-full bg-black/50 hover:bg-black/70 text-white flex items-center justify-center cursor-pointer transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="absolute inset-x-0 bottom-0 p-5 bg-gradient-to-t from-black/80 to-transparent">
                <p className="text-sm font-medium text-white">{activeReel.caption}</p>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </section>
  );
};
