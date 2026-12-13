"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";

export const Footer: React.FC = () => {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setSubscribed(true);
    setTimeout(() => {
      setEmail("");
      setSubscribed(false);
    }, 4000);
  };

  return (
    <div className="bg-white pt-4">
      <footer className="bg-[#111113] text-zinc-400 rounded-t-[36px] sm:rounded-t-[48px] overflow-hidden">
        <div className="max-w-[1720px] mx-auto px-5 sm:px-8 lg:px-12 py-12 sm:py-16 space-y-12">
          
          {/* Main Multi-Column Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-12 gap-8 lg:gap-10">
            
            {/* Brand Info */}
            <div className="col-span-2 md:col-span-4 lg:col-span-3 space-y-4">
              <Link href="/" className="flex items-center space-x-2.5 group select-none">
                <div className="relative w-9 h-9 rounded-full bg-white/95 p-0.5 flex items-center justify-center flex-shrink-0 transition-transform duration-300 group-hover:scale-105">
                  <Image
                    src="/logo.png"
                    alt="AquaTerra Logo"
                    width={36}
                    height={36}
                    className="w-full h-full object-contain"
                  />
                </div>
                <div className="flex items-center space-x-2">
                  <span className="font-bold text-lg tracking-tight text-white">AquaTerra</span>
                  <span className="text-[10px] font-semibold text-zinc-300 bg-zinc-800 px-2 py-0.5 rounded-full">
                    STUDIO
                  </span>
                </div>
              </Link>

              <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed max-w-xs">
                Handcrafted closed terrariums and tabletop ecosystems built in our Bangalore studio and shipped across India.
              </p>
            </div>

            {/* Collections */}
            <div className="lg:col-span-2 space-y-3.5 text-xs sm:text-[13px]">
              <p className="text-[11px] font-bold uppercase tracking-wider text-white">
                Collections
              </p>
              <ul className="space-y-2.5">
                <li><Link href="/shop?category=Terrariums" className="hover:text-white transition-colors">Closed Terrariums</Link></li>
                <li><Link href="/shop?category=Aquascape%20Kits" className="hover:text-white transition-colors">Aquascape Kits</Link></li>
                <li><Link href="/shop?category=Aquatic%20Plants" className="hover:text-white transition-colors">Aquatic Plants</Link></li>
                <li><Link href="/build" className="hover:text-white transition-colors">Custom Builder</Link></li>
                <li><Link href="/shop" className="hover:text-white transition-colors">All Specimens</Link></li>
              </ul>
            </div>

            {/* Studio */}
            <div className="lg:col-span-2 space-y-3.5 text-xs sm:text-[13px]">
              <p className="text-[11px] font-bold uppercase tracking-wider text-white">
                Studio
              </p>
              <ul className="space-y-2.5">
                <li><Link href="/about" className="hover:text-white transition-colors">About Us</Link></li>
                <li><Link href="/projects" className="hover:text-white transition-colors">Past Projects</Link></li>
                <li><Link href="/blogs" className="hover:text-white transition-colors">Blogs</Link></li>
                <li><Link href="/guide" className="hover:text-white transition-colors">Care Guide</Link></li>
                <li><Link href="/contact" className="hover:text-white transition-colors">Contact</Link></li>
              </ul>
            </div>

            {/* Guides & Policies */}
            <div className="lg:col-span-2 space-y-3.5 text-xs sm:text-[13px]">
              <p className="text-[11px] font-bold uppercase tracking-wider text-white">
                Policies
              </p>
              <ul className="space-y-2.5">
                <li><Link href="/returns" className="hover:text-white transition-colors">Live Arrival Guarantee</Link></li>
                <li><Link href="/returns" className="hover:text-white transition-colors">Safe Glass Packaging</Link></li>
                <li><Link href="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link></li>
                <li><Link href="/account" className="hover:text-white transition-colors">Order History</Link></li>
                <li><Link href="/contact" className="hover:text-white transition-colors">Help &amp; FAQ</Link></li>
              </ul>
            </div>

            {/* Newsletter & Contact Details (Right Column) */}
            <div className="col-span-2 md:col-span-4 lg:col-span-3 space-y-6">
              <div className="space-y-3">
                <p className="text-[11px] font-bold uppercase tracking-wider text-white">
                  Subscribe to Newsletter
                </p>

                {subscribed ? (
                  <div className="p-3.5 rounded-xl bg-emerald-950/60 border border-emerald-800 text-emerald-300 text-xs font-medium flex items-center space-x-2">
                    <Check className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                    <span>Subscribed to our studio drop list.</span>
                  </div>
                ) : (
                  <form onSubmit={handleSubscribe} className="space-y-2">
                    <div className="flex items-center bg-zinc-900 border border-zinc-800 rounded-xl overflow-hidden focus-within:border-zinc-500 transition-colors">
                      <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="Enter your email address"
                        className="flex-1 bg-transparent px-4 py-3 text-xs sm:text-sm text-white placeholder:text-zinc-500 focus:outline-none"
                        required
                      />
                      <button
                        type="submit"
                        aria-label="Subscribe"
                        className="px-4 py-3 text-zinc-400 hover:text-white transition-colors cursor-pointer"
                      >
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    </div>
                    <p className="text-[11px] text-zinc-500">
                      Seasonal terrarium drops &amp; studio notes. Zero spam.
                    </p>
                  </form>
                )}
              </div>

              <div className="space-y-1.5 text-xs text-zinc-400 pt-2 border-t border-zinc-800/80">
                <p className="text-[11px] font-bold uppercase tracking-wider text-white pb-1">
                  Contact Us
                </p>
                <p className="font-mono text-zinc-300">+91 91234 56789</p>
                <p>Mon – Sat · 10:00 AM – 7:00 PM IST</p>
                <p className="text-zinc-300">care@aquaterra.in</p>
                <p className="text-zinc-500">Koramangala 4th Block, Bangalore</p>
              </div>
            </div>

          </div>

          {/* Bottom Bar */}
          <div className="pt-8 border-t border-zinc-800/80 flex flex-col sm:flex-row items-center justify-between text-xs text-zinc-500 gap-4">
            <p>© 2026 AquaTerra Living Ecosystems Studio. All rights reserved.</p>
            <p className="font-mono text-[11px] text-zinc-500">
              India · UPI &amp; Cash on Delivery
            </p>
          </div>

        </div>
      </footer>
    </div>
  );
};
