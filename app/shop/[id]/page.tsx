"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useParams } from "next/navigation";
import {
  ArrowLeft,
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
  Bookmark,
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
  const { toggleWishlist, isInWishlist, toggleSaved, isInSaved } = useWishlist();
  const isLiked = isInWishlist(product.id);
  const isSaved = isInSaved(product.id);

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
      title: "PRODUCT DETAILS",
      content: `Dimensions: ${product.size}. Built with a four-layer substrate of volcanic clay leca, activated carbon, fine mesh, and tropical moss soil. Care complexity: ${product.care_level}.`,
    },
    {
      id: "care",
      title: "WATERING & CARE",
      content:
        "Place in bright, indirect light for 4–6 hours daily away from harsh afternoon sun. Closed vessels recycle moisture naturally and only need light distilled-water misting every 3 to 6 months.",
    },
    {
      id: "shipping",
      title: "SHIPPING & RETURNS",
      content:
        "Free express delivery across India inside precision-molded foam and thermal liners. Backed by our 100% Live Arrival Guarantee with free replacement if any glass or plant arrives stressed.",
    },
    {
      id: "about",
      title: "ABOUT THIS BUILD",
      content:
        "Hand-assembled to order in our Koramangala, Bangalore workshop using 100% indoor-propagated mosses and seeded with beneficial springtails, then acclimated for 72 hours under studio grow lights.",
    },
  ];

  return (
    <div className="max-w-[1720px] mx-auto px-5 sm:px-8 lg:px-12 py-8 sm:py-12 space-y-16">
      
      {/* Back button */}
      <div>
        <Link
          href="/shop"
          className="inline-flex items-center space-x-2 text-xs font-semibold text-zinc-500 hover:text-zinc-950 transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to Catalog</span>
        </Link>
      </div>

      {/* Main Showcase Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
        
        {/* Left Column: Image Directly on Page */}
        <div className="lg:col-span-6 sticky top-20 space-y-3">
          <div className="aspect-square rounded-[28px] overflow-hidden relative bg-zinc-100">
            <Image
              src={resolveImageAsset(product.image_url)}
              alt={product.name}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>

          <div className="pt-1 flex items-center justify-between text-xs font-mono text-zinc-400">
            <span>Dimensions: {product.size}</span>
            <span>Care: {product.care_level}</span>
          </div>
        </div>

        {/* Right Column: Specimen Details & Accordion */}
        <div className="lg:col-span-6 space-y-8">
          
          {/* Header */}
          <div className="space-y-3 pb-6 border-b border-zinc-100">
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-zinc-950 leading-tight">
              {product.name}
            </h1>

            <p className="text-base text-zinc-500 leading-relaxed font-normal">
              {product.description}
            </p>

            <div className="pt-2 flex items-baseline space-x-4">
              <span className="text-2xl sm:text-3xl font-bold text-zinc-950 tracking-tight">
                ₹{product.price.toLocaleString("en-IN")}
              </span>
              <span className="text-xs text-zinc-400">Tax included · Free delivery across India</span>
            </div>
          </div>

          {/* Add to Cart Actions */}
          <div className="flex items-center space-x-3">
            <div className="flex items-center rounded-xl bg-zinc-100 border border-zinc-200 p-1">
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                className="w-9 h-9 rounded-lg flex items-center justify-center text-zinc-600 hover:bg-white transition-colors cursor-pointer"
              >
                <Minus className="w-4 h-4" />
              </button>
              <span className="w-10 text-center text-sm font-mono font-bold text-zinc-900">
                {quantity}
              </span>
              <button
                type="button"
                onClick={() => setQuantity((q) => q + 1)}
                className="w-9 h-9 rounded-lg flex items-center justify-center text-zinc-600 hover:bg-white transition-colors cursor-pointer"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>

            {added ? (
              <button
                type="button"
                disabled
                className="flex-1 py-3.5 px-6 rounded-xl text-[15px] font-semibold bg-emerald-600 text-white shadow-xs flex items-center justify-center space-x-2 cursor-default transition-all"
              >
                <Check className="w-4 h-4" />
                <span>Added {quantity} to Bag!</span>
              </button>
            ) : (
              <AnimatedButton
                onClick={handleAddToCart}
                variant="dark"
                className="flex-1 py-3.5 px-6 rounded-xl text-[15px] font-semibold"
              >
                <ShoppingBag className="w-4 h-4" />
                <span>Add to Bag</span>
              </AnimatedButton>
            )}

            <button
              type="button"
              onClick={() =>
                toggleSaved({
                  id: product.id,
                  name: product.name,
                  price: product.price,
                  image_url: product.image_url,
                  stock: product.stock,
                })
              }
              className={`p-3.5 rounded-xl border transition-all cursor-pointer ${
                isSaved
                  ? "bg-zinc-900 border-zinc-900 text-white"
                  : "bg-zinc-50 border-zinc-200 text-zinc-600 hover:text-zinc-950"
              }`}
              title={isSaved ? "Saved" : "Save"}
              aria-label="Save specimen"
            >
              <Bookmark className={`w-5 h-5 ${isSaved ? "fill-current" : ""}`} />
            </button>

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
              className={`p-3.5 rounded-xl border transition-all cursor-pointer ${
                isLiked
                  ? "bg-red-50 border-red-200 text-[#f87171]"
                  : "bg-zinc-50 border-zinc-200 text-zinc-600 hover:text-[#f87171]"
              }`}
              title={isLiked ? "Liked" : "Like"}
              aria-label="Like specimen"
            >
              <Heart className={`w-5 h-5 ${isLiked ? "fill-current" : ""}`} />
            </button>
          </div>

          {/* Expandable Accordion Rows (Matching Reference) */}
          <div className="divide-y divide-zinc-200/80 border-t border-b border-zinc-200/80">
            {accordionItems.map((item) => {
              const isOpen = openSection === item.id;
              return (
                <div key={item.id}>
                  <button
                    type="button"
                    onClick={() => setOpenSection(isOpen ? null : item.id)}
                    className="w-full py-4 flex items-center justify-between text-left cursor-pointer group"
                  >
                    <span className="text-xs sm:text-sm font-semibold tracking-wider text-zinc-900 group-hover:text-zinc-600 transition-colors">
                      {item.title}
                    </span>
                    {isOpen ? (
                      <Minus className="w-4 h-4 text-zinc-500 flex-shrink-0" />
                    ) : (
                      <Plus className="w-4 h-4 text-zinc-500 flex-shrink-0" />
                    )}
                  </button>
                  {isOpen && (
                    <p className="pb-4 text-xs sm:text-sm text-zinc-500 leading-relaxed">
                      {item.content}
                    </p>
                  )}
                </div>
              );
            })}
          </div>

        </div>
      </div>

      {/* 3-Icon Studio Trust Strip */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 py-8 border-t border-b border-zinc-100 text-center">
        <div className="flex items-center justify-center space-x-3 text-zinc-700">
          <Sprout className="w-6 h-6 text-zinc-800 stroke-[1.5]" />
          <span className="text-sm font-medium">Sustainable Lab-Grown Flora</span>
        </div>
        <div className="flex items-center justify-center space-x-3 text-zinc-700">
          <Sparkles className="w-6 h-6 text-zinc-800 stroke-[1.5]" />
          <span className="text-sm font-medium">Handcrafted in Bangalore</span>
        </div>
        <div className="flex items-center justify-center space-x-3 text-zinc-700">
          <ShieldCheck className="w-6 h-6 text-zinc-800 stroke-[1.5]" />
          <span className="text-sm font-medium">100% Live Arrival Guarantee</span>
        </div>
      </div>

      {/* Editorial Section 1: Crafted in Bangalore */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
        <div className="lg:col-span-6 space-y-5">
          <h2 className="text-2xl sm:text-3xl font-semibold text-zinc-950 tracking-tight">
            Crafted by Studio Botanists
          </h2>
          <p className="text-sm sm:text-base text-zinc-500 leading-relaxed max-w-xl">
            Every AquaTerra vessel is layered and planted by hand in our Koramangala workshop. We cultivate our mosses and dwarf ferns in controlled indoor trays so wild forest carpets remain untouched.
          </p>

          <div className="flex flex-wrap gap-6 pt-1 text-xs font-medium text-zinc-800">
            <span className="inline-flex items-center space-x-2">
              <Sprout className="w-4 h-4 text-zinc-600" />
              <span>Zero Wild Harvest</span>
            </span>
            <span className="inline-flex items-center space-x-2">
              <Sparkles className="w-4 h-4 text-zinc-600" />
              <span>72-Hr Light Acclimation</span>
            </span>
            <span className="inline-flex items-center space-x-2">
              <ShieldCheck className="w-4 h-4 text-zinc-600" />
              <span>Lifetime Care Help</span>
            </span>
          </div>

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
            Bringing a living ecosystem indoors is simple. Natural clay drainage, activated carbon, and living springtails work together to recycle moisture and keep the glass clear with minimal effort.
          </p>

          <div className="grid grid-cols-2 gap-5 pt-1 text-xs font-medium text-zinc-800 max-w-md">
            <div className="flex items-center space-x-2.5">
              <Droplets className="w-4 h-4 text-zinc-600 flex-shrink-0" />
              <span>SELF-WATERING CYCLE</span>
            </div>
            <div className="flex items-center space-x-2.5">
              <Sparkles className="w-4 h-4 text-zinc-600 flex-shrink-0" />
              <span>SPRINGTAIL BIO-CLEAN</span>
            </div>
            <div className="flex items-center space-x-2.5">
              <Truck className="w-4 h-4 text-zinc-600 flex-shrink-0" />
              <span>MOLDED FOAM TRANSIT</span>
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
