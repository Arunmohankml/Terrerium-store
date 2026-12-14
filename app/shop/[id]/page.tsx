"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useParams } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  ShoppingBag,
  Heart,
  Check,
  ShieldCheck,
  Truck,
  Droplets,
  Sprout,
  Sparkles,
  Plus,
  Minus,
  ChevronRight,
} from "lucide-react";
import { getLocalProduct, LOCAL_CATALOG } from "@/lib/catalog";
import { resolveImageAsset } from "@/lib/assets";
import { useCart } from "@/context/CartContext";
import { useWishlist } from "@/context/WishlistContext";
import { ProductCard } from "@/components/ProductCard";
import { AnimatedButton } from "@/components/AnimatedButton";

export default function ProductDetailPage() {
  const params = useParams();
  const id = Array.isArray(params?.id) ? params.id[0] : (params?.id as string);

  const product = getLocalProduct(id) || LOCAL_CATALOG[0];
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);
  const [openSection, setOpenSection] = useState<string | null>("details");

  const { addToCart } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();
  const isLiked = isInWishlist(product.id);

  const handleAddToCart = () => {
    addToCart(
      {
        id: product.id,
        name: product.name,
        price: product.price,
        image_url: product.image_url,
        stock: product.stock,
      },
      quantity
    );
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  const relatedProducts = LOCAL_CATALOG.filter(
    (item) => item.id !== product.id && item.category === product.category
  ).slice(0, 4);

  const accordionItems = [
    {
      id: "details",
      title: "Product Details & Substrate",
      content: `Dimensions: ${product.size}. Built with a four-layer substrate of volcanic clay leca, activated carbon, fine mesh, and tropical moss soil. Care complexity: ${product.care_level}.`,
    },
    {
      id: "care",
      title: "Watering & Care",
      content: `Keep in ${(product.light_requirement || "bright indirect light").toLowerCase()} for 4–6 hours daily away from harsh sun. Closed vessels recycle moisture naturally and only need light distilled misting every few months.`,
    },
    {
      id: "shipping",
      title: "Shipping & Live Arrival",
      content:
        "Free express delivery across India inside precision-molded foam and thermal liners. Backed by our 100% Live Arrival Guarantee with free replacement if any glass or plant arrives stressed.",
    },
    {
      id: "about",
      title: "About This Build",
      content:
        "Hand-assembled to order in our Koramangala, Bangalore workshop using 100% indoor-propagated mosses and seeded with beneficial springtails, then acclimated for 72 hours under studio lights.",
    },
  ];

  return (
    <div className="max-w-[1720px] mx-auto px-5 sm:px-8 lg:px-12 pt-6 sm:pt-10 pb-16 space-y-16">
      {/* Main Split Showcase: Sticky Image Left, Details Right */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-start">
        {/* Left Column: Sticky Product Image (No Back Button) */}
        <div className="lg:col-span-6 lg:sticky lg:top-20 self-start">
          <div className="aspect-[4/4.4] sm:aspect-square rounded-[24px] overflow-hidden relative bg-zinc-100">
            <Image
              src={resolveImageAsset(product.image_url)}
              alt={product.name}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />

            <span className="absolute bottom-4 left-4 rounded-full bg-white/95 backdrop-blur-xs px-3.5 py-1.5 text-xs font-medium text-zinc-900 shadow-xs">
              {product.series}
            </span>
          </div>
        </div>

        {/* Right Column: Breadcrumb, Title/Price, Specs, Actions, Description & Smooth Accordions */}
        <div className="lg:col-span-6 lg:pl-4 space-y-6">
          {/* Minimal Breadcrumb */}
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-1.5 text-xs text-zinc-500 flex-wrap"
          >
            <Link href="/shop" className="hover:text-zinc-950 transition-colors">
              Store
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-zinc-300" />
            <Link
              href={`/shop?category=${encodeURIComponent(product.category)}`}
              className="hover:text-zinc-950 transition-colors"
            >
              {product.category}
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-zinc-300" />
            <span className="text-zinc-900 font-medium">{product.series}</span>
          </nav>

          {/* Title & Price Header */}
          <div className="space-y-1.5">
            <div className="flex items-baseline justify-between gap-4">
              <h1 className="text-2xl sm:text-3xl lg:text-[34px] font-semibold tracking-tight text-zinc-950 leading-tight">
                {product.name}
              </h1>
              <span className="text-xl sm:text-2xl font-semibold text-zinc-950 tracking-tight whitespace-nowrap">
                ₹{product.price.toLocaleString("en-IN")}
              </span>
            </div>

            <p className="text-xs text-zinc-500">
              Tax included · Free delivery across India
            </p>
          </div>

          {/* Clean Bordered Vessel Spec Tiles */}
          <div className="grid grid-cols-2 gap-2.5">
            <div className="rounded-xl border border-zinc-200 px-3.5 py-2.5">
              <span className="block text-[11px] text-zinc-400">Dimensions</span>
              <span className="text-xs sm:text-sm font-medium text-zinc-900">
                {product.size}
              </span>
            </div>
            <div className="rounded-xl border border-zinc-200 px-3.5 py-2.5">
              <span className="block text-[11px] text-zinc-400">Care Level</span>
              <span className="text-xs sm:text-sm font-medium text-zinc-900">
                {product.care_level}
              </span>
            </div>
            <div className="rounded-xl border border-zinc-200 px-3.5 py-2.5">
              <span className="block text-[11px] text-zinc-400">Light</span>
              <span className="text-xs sm:text-sm font-medium text-zinc-900">
                {product.light_requirement || "Bright Indirect"}
              </span>
            </div>
            <div className="rounded-xl border border-zinc-200 px-3.5 py-2.5">
              <span className="block text-[11px] text-zinc-400">Best For</span>
              <span className="text-xs sm:text-sm font-medium text-zinc-900">
                {product.placement || "Desk & Living Room"}
              </span>
            </div>
          </div>

          {/* Pill Add to Bag + Quantity + Like */}
          <div className="space-y-3 pt-1">
            <div className="flex items-center gap-3">
              <div className="flex items-center rounded-full bg-zinc-100 border border-zinc-200 h-12 px-1.5">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  className="w-8 h-8 rounded-full flex items-center justify-center text-zinc-600 hover:bg-white transition-colors cursor-pointer"
                  aria-label="Decrease quantity"
                >
                  <Minus className="w-3.5 h-3.5" />
                </button>
                <span className="w-8 text-center text-sm font-mono font-semibold text-zinc-900">
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => q + 1)}
                  className="w-8 h-8 rounded-full flex items-center justify-center text-zinc-600 hover:bg-white transition-colors cursor-pointer"
                  aria-label="Increase quantity"
                >
                  <Plus className="w-3.5 h-3.5" />
                </button>
              </div>

              {added ? (
                <button
                  type="button"
                  disabled
                  className="flex-1 h-12 px-6 rounded-full text-sm font-semibold bg-emerald-600 text-white flex items-center justify-center gap-2 cursor-default transition-all"
                >
                  <Check className="w-4 h-4" />
                  <span>Added {quantity} to Bag</span>
                </button>
              ) : (
                <AnimatedButton
                  onClick={handleAddToCart}
                  variant="dark"
                  className="flex-1 h-12 px-6 rounded-full text-sm font-semibold"
                >
                  <ShoppingBag className="w-4 h-4" />
                  <span>Add to Bag</span>
                </AnimatedButton>
              )}

              <button
                type="button"
                onClick={() =>
                  toggleWishlist({
                    id: product.id,
                    name: product.name,
                    price: product.price,
                    image_url: product.image_url,
                    stock: product.stock,
                  })
                }
                className={`w-12 h-12 rounded-full border flex items-center justify-center transition-all cursor-pointer flex-shrink-0 ${
                  isLiked
                    ? "bg-red-50 border-red-200 text-[#f87171]"
                    : "bg-zinc-950 border-zinc-950 text-white hover:bg-zinc-800"
                }`}
                title={isLiked ? "Liked" : "Like"}
                aria-label="Like specimen"
              >
                <Heart className={`w-4 h-4 ${isLiked ? "fill-current" : ""}`} />
              </button>
            </div>

            <p className="text-xs text-zinc-500">
              Free insulated express shipping across India · {product.stock} ready in studio
            </p>
          </div>

          {/* Studio Availability Row */}
          <Link
            href="/contact"
            className="border-t border-b border-zinc-200/80 py-3.5 flex items-center justify-between text-xs sm:text-sm font-medium text-zinc-900 hover:text-zinc-600 transition-colors group"
          >
            <span>Check Studio Availability or Request Custom Size</span>
            <ChevronRight className="w-4 h-4 text-zinc-400 group-hover:translate-x-0.5 transition-transform" />
          </Link>

          {/* Editorial Product Description */}
          <div className="space-y-3">
            <p className="text-sm sm:text-[15px] text-zinc-700 leading-relaxed font-normal">
              {product.long_description || product.description}
            </p>
            <p className="text-xs font-mono text-zinc-400">
              {product.series} &nbsp;|&nbsp; {product.size} &nbsp;|&nbsp; {product.care_level} Care
            </p>
          </div>

          {/* Smooth Expandable Accordion Rows */}
          <div className="divide-y divide-zinc-200/80 border-t border-b border-zinc-200/80">
            {accordionItems.map((item) => {
              const isOpen = openSection === item.id;
              return (
                <div key={item.id}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenSection(isOpen ? null : item.id)}
                    className="w-full py-4 flex items-center justify-between text-left cursor-pointer group"
                  >
                    <span className="text-xs sm:text-sm font-semibold text-zinc-900 group-hover:text-zinc-600 transition-colors">
                      {item.title}
                    </span>
                    {isOpen ? (
                      <Minus className="w-4 h-4 text-zinc-500 flex-shrink-0" />
                    ) : (
                      <Plus className="w-4 h-4 text-zinc-500 flex-shrink-0" />
                    )}
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <p className="pb-4 text-xs sm:text-sm text-zinc-500 leading-relaxed">
                          {item.content}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* 3-Icon Studio Trust Strip with Signature Pastel Aura Frame */}
      <div className="-mx-5 sm:mx-0 pastel-aura-canvas rounded-none sm:rounded-[24px] p-4 sm:p-4 shadow-2xs">
        <div className="bg-white rounded-[18px] py-6 px-6 border border-white/80 shadow-sm grid grid-cols-1 sm:grid-cols-3 gap-6 text-center">
          <div className="flex items-center justify-center space-x-3 text-zinc-700">
            <Sprout className="w-5 h-5 text-zinc-800 stroke-[1.5]" />
            <span className="text-sm font-medium">Sustainable Lab-Grown Flora</span>
          </div>
          <div className="flex items-center justify-center space-x-3 text-zinc-700">
            <Sparkles className="w-5 h-5 text-zinc-800 stroke-[1.5]" />
            <span className="text-sm font-medium">Handcrafted in Bangalore</span>
          </div>
          <div className="flex items-center justify-center space-x-3 text-zinc-700">
            <ShieldCheck className="w-5 h-5 text-zinc-800 stroke-[1.5]" />
            <span className="text-sm font-medium">100% Live Arrival Guarantee</span>
          </div>
        </div>
      </div>

      {/* Editorial Section 1: Crafted in Bangalore */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
        <div className="lg:col-span-6 space-y-5">
          <h2 className="text-2xl sm:text-3xl font-semibold text-zinc-950 tracking-tight">
            Crafted by Studio Botanists
          </h2>
          <p className="text-sm sm:text-base text-zinc-500 leading-relaxed max-w-xl">
            Every AquaTerra vessel is layered and planted by hand in our Koramangala workshop using indoor-propagated mosses so wild forest carpets remain untouched.
          </p>

          <div className="pt-1">
            <Link
              href="/about"
              className="inline-flex items-center space-x-2 text-xs font-semibold text-zinc-950 hover:text-zinc-600 transition-colors"
            >
              <span>Learn more about our studio</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>

        <div className="lg:col-span-6">
          <div className="aspect-[16/10] rounded-[24px] overflow-hidden relative bg-zinc-100">
            <Image
              src="/images/banner-owner building a terrerium-2.png"
              alt="AquaTerra Bangalore Workshop"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
        </div>
      </div>

      {/* Editorial Section 2: How It Thrives */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
        <div className="lg:col-span-6 lg:order-1 order-2">
          <div className="aspect-[16/10] rounded-[24px] overflow-hidden relative bg-zinc-100">
            <Image
              src="/images/hpbgimgscards/5.png"
              alt="Self-sustaining moisture cycle inside glass"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
        </div>

        <div className="lg:col-span-6 lg:order-2 order-1 space-y-5">
          <h2 className="text-2xl sm:text-3xl font-semibold text-zinc-950 tracking-tight">
            How it Thrives
          </h2>
          <p className="text-sm sm:text-base text-zinc-500 leading-relaxed max-w-xl">
            Natural clay drainage, activated carbon, and living springtails work together to recycle moisture and keep the glass clear with minimal effort.
          </p>

          <div className="grid grid-cols-2 gap-5 pt-1 text-xs font-medium text-zinc-800 max-w-md">
            <div className="flex items-center space-x-2.5">
              <Droplets className="w-4 h-4 text-zinc-600 flex-shrink-0" />
              <span>Self-Watering Cycle</span>
            </div>
            <div className="flex items-center space-x-2.5">
              <Sparkles className="w-4 h-4 text-zinc-600 flex-shrink-0" />
              <span>Springtail Bio-Clean</span>
            </div>
            <div className="flex items-center space-x-2.5">
              <Truck className="w-4 h-4 text-zinc-600 flex-shrink-0" />
              <span>Molded Foam Transit</span>
            </div>
          </div>
        </div>
      </div>

      {/* Related Specimens Section */}
      {relatedProducts.length > 0 && (
        <div className="space-y-6 pt-10 border-t border-zinc-100">
          <div>
            <h2 className="text-2xl font-bold text-zinc-950 tracking-tight">
              Similar Living Ecosystems
            </h2>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {relatedProducts.map((rel) => (
              <ProductCard key={rel.id} product={rel} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
