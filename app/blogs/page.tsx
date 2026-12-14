"use client";

import React, { useState, useMemo, useEffect, Suspense } from "react";
import Image from "next/image";
import { useSearchParams } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { X, Clock } from "lucide-react";
import { BLOG_POSTS, BlogPost } from "@/lib/blogs";
import { resolveImageAsset } from "@/lib/assets";

type BlogCategory = "All" | "Terrariums" | "Design" | "Care";
const CATEGORIES: BlogCategory[] = ["All", "Terrariums", "Design", "Care"];

function BlogsContent() {
  const searchParams = useSearchParams();
  const postParam = searchParams.get("post");

  const [activeCategory, setActiveCategory] = useState<BlogCategory>("All");
  const [selectedPost, setSelectedPost] = useState<BlogPost | null>(null);

  useEffect(() => {
    if (postParam) {
      const found = BLOG_POSTS.find((p) => p.id === postParam);
      if (found) setSelectedPost(found);
    }
  }, [postParam]);

  const filteredPosts = useMemo(() => {
    if (activeCategory === "All") return BLOG_POSTS;
    return BLOG_POSTS.filter((post) => post.category === activeCategory);
  }, [activeCategory]);

  return (
    <div className="max-w-[1720px] mx-auto px-5 sm:px-8 lg:px-12 py-8 sm:py-12 space-y-10">
      
      {/* Header & Category Filter Pills */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 border-b border-zinc-100">
        <div className="max-w-2xl space-y-2">
          <h1 className="text-3xl sm:text-5xl font-semibold text-zinc-950 tracking-tight leading-tight">
            Studio Journal &amp; Blogs
          </h1>
          <p className="text-sm sm:text-base text-zinc-500 font-normal leading-relaxed">
            Notes on closed-loop botany, miniature hardscaping, and keeping indoor glass worlds thriving.
          </p>
        </div>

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
                    layoutId="activeBlogPill"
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

      {/* Borderless Blog Grid: 2 Side-by-Side on Mobile, 3 on Desktop */}
      <div className="grid grid-cols-2 lg:grid-cols-3 gap-3.5 sm:gap-8 lg:gap-10">
        {filteredPosts.map((post) => (
          <article
            key={post.id}
            onClick={() => setSelectedPost(post)}
            className="flex flex-col space-y-2.5 sm:space-y-4 group cursor-pointer"
          >
            <div className="aspect-[16/10] rounded-[18px] sm:rounded-[24px] overflow-hidden relative bg-zinc-100">
              <Image
                src={resolveImageAsset(post.image)}
                alt={post.title}
                fill
                sizes="(max-width: 768px) 50vw, (max-width: 1200px) 50vw, 33vw"
                className="object-cover group-hover:scale-105 transition-transform duration-500"
              />
            </div>

            <div className="text-center max-w-sm mx-auto space-y-1 sm:space-y-1.5 px-1 sm:px-2">
              <h2 className="text-xs sm:text-lg lg:text-xl font-semibold text-zinc-950 tracking-tight leading-snug group-hover:text-zinc-600 transition-colors line-clamp-2">
                {post.title}
              </h2>
              <p className="text-[11px] sm:text-sm text-zinc-500 leading-relaxed line-clamp-2 sm:line-clamp-none">
                {post.excerpt}
              </p>
            </div>
          </article>
        ))}
      </div>

      {/* Clean Article Reader Modal */}
      <AnimatePresence>
        {selectedPost && (
          <div className="fixed inset-0 z-50 overflow-y-auto">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedPost(null)}
              className="fixed inset-0 bg-zinc-950/40 backdrop-blur-xs"
            />

            <div className="relative min-h-screen flex items-center justify-center p-4 sm:p-6 pointer-events-none">
              <motion.div
                initial={{ opacity: 0, scale: 0.97, y: 16 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.97, y: 16 }}
                transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                className="w-full max-w-2xl bg-white rounded-[28px] border border-zinc-200/80 shadow-2xl overflow-hidden pointer-events-auto flex flex-col max-h-[88vh]"
              >
                <div className="px-6 sm:px-8 py-4 border-b border-zinc-100 flex items-center justify-between">
                  <div className="flex items-center space-x-3 text-xs text-zinc-500 font-mono">
                    <span className="font-semibold text-zinc-900">{selectedPost.category}</span>
                    <span>·</span>
                    <span>{selectedPost.date}</span>
                    <span>·</span>
                    <span className="inline-flex items-center space-x-1">
                      <Clock className="w-3.5 h-3.5" />
                      <span>{selectedPost.readTime}</span>
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() => setSelectedPost(null)}
                    className="p-2 rounded-xl text-zinc-400 hover:text-zinc-900 hover:bg-zinc-100 transition-colors cursor-pointer"
                    aria-label="Close article"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <div className="p-6 sm:p-8 overflow-y-auto space-y-6">
                  <h2 className="text-2xl sm:text-3xl font-semibold text-zinc-950 tracking-tight leading-snug">
                    {selectedPost.title}
                  </h2>

                  <div className="aspect-[16/9] rounded-2xl overflow-hidden relative bg-zinc-100">
                    <Image
                      src={resolveImageAsset(selectedPost.image)}
                      alt={selectedPost.title}
                      fill
                      className="object-cover"
                    />
                  </div>

                  <div className="space-y-4 text-sm sm:text-base text-zinc-600 leading-relaxed">
                    {selectedPost.paragraphs.map((para, idx) => (
                      <p key={idx}>{para}</p>
                    ))}
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}

export default function BlogsPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen max-w-[1720px] mx-auto px-5 sm:px-8 lg:px-12 py-12 text-zinc-400 font-mono text-xs">
          Loading Blogs...
        </div>
      }
    >
      <BlogsContent />
    </Suspense>
  );
}
