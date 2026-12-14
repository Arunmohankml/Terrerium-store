"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { BLOG_POSTS } from "@/lib/blogs";
import { resolveImageAsset } from "@/lib/assets";
import { AnimatedButton } from "@/components/AnimatedButton";

export const DarkTelemetrySection: React.FC = () => {
  const featuredBlogs = BLOG_POSTS.slice(0, 3);

  return (
    <section className="py-4 sm:py-6">
      <div className="max-w-[1720px] mx-auto px-5 sm:px-8 lg:px-12 space-y-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-zinc-950 leading-tight">
            From the Studio Journal
          </h2>
          <p className="text-xs sm:text-sm text-zinc-500 font-normal">
            Stories and practical notes on closed terrariums, moss care, and miniature hardscaping.
          </p>
        </div>

        {/* Blog Columns: 2 Side-by-Side on Mobile, 3 on Desktop */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3.5 sm:gap-6 lg:gap-8">
          {featuredBlogs.map((post, idx) => (
            <Link
              key={post.id}
              href={`/blogs?post=${post.id}`}
              className={`${idx === 2 ? "hidden md:flex" : "flex"} flex-col group space-y-2.5 sm:space-y-4`}
            >
              <div className="aspect-square rounded-[18px] sm:rounded-[24px] overflow-hidden relative bg-zinc-100 flex-shrink-0">
                <Image
                  src={resolveImageAsset(post.image)}
                  alt={post.title}
                  fill
                  sizes="(max-width: 768px) 50vw, 33vw"
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>

              <div className="space-y-1.5 sm:space-y-2 text-left">
                <h3 className="text-xs sm:text-base lg:text-lg font-semibold uppercase tracking-tight text-zinc-950 group-hover:text-zinc-600 transition-colors leading-snug line-clamp-2">
                  {post.title}
                </h3>
                <p className="text-[11px] sm:text-sm text-zinc-500 leading-relaxed line-clamp-2 sm:line-clamp-none">
                  {post.excerpt}
                </p>
                <span className="inline-block pt-0.5 sm:pt-1 text-[11px] sm:text-xs font-medium text-zinc-900 underline underline-offset-4 group-hover:text-zinc-600 transition-colors">
                  Read more
                </span>
              </div>
            </Link>
          ))}
        </div>

        {/* Centered Bottom CTA */}
        <div className="pt-2 flex justify-center">
          <AnimatedButton
            href="/blogs"
            variant="light"
            auraRing
            className="px-7 py-3 rounded-xl text-xs font-semibold uppercase tracking-wider"
          >
            <span>View All Articles</span>
            <ArrowRight className="w-4 h-4" />
          </AnimatedButton>
        </div>

      </div>
    </section>
  );
};
