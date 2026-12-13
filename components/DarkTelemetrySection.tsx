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

        {/* 3 Clean Editorial Blog Columns (Left-Aligned Copy + Rounded Photos) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
          {featuredBlogs.map((post) => (
            <Link
              key={post.id}
              href={`/blogs?post=${post.id}`}
              className="flex flex-col group space-y-4"
            >
              <div className="aspect-square rounded-[24px] overflow-hidden relative bg-zinc-100 flex-shrink-0">
                <Image
                  src={resolveImageAsset(post.image)}
                  alt={post.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>

              <div className="space-y-2 text-left">
                <h3 className="text-base sm:text-lg font-semibold uppercase tracking-tight text-zinc-950 group-hover:text-zinc-600 transition-colors leading-snug">
                  {post.title}
                </h3>
                <p className="text-xs sm:text-sm text-zinc-500 leading-relaxed">
                  {post.excerpt}
                </p>
                <span className="inline-block pt-1 text-xs font-medium text-zinc-900 underline underline-offset-4 group-hover:text-zinc-600 transition-colors">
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
