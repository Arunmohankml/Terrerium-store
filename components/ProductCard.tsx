"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Heart, Bookmark } from "lucide-react";
import { StoreProduct } from "@/lib/catalog";
import { resolveImageAsset } from "@/lib/assets";
import { useWishlist } from "@/context/WishlistContext";

interface ProductCardProps {
  product: StoreProduct;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { toggleWishlist, isInWishlist, toggleSaved, isInSaved } = useWishlist();

  const isLiked = isInWishlist(product.id);
  const isSaved = isInSaved(product.id);

  const handleLike = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    toggleWishlist({
      id: product.id,
      name: product.name,
      price: product.price,
      image_url: product.image_url,
      stock: product.stock,
    });
  };

  const handleSave = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    toggleSaved({
      id: product.id,
      name: product.name,
      price: product.price,
      image_url: product.image_url,
      stock: product.stock,
    });
  };

  return (
    <div className="flex flex-col group">
      {/* Clean Rounded Photo Directly on Page */}
      <Link
        href={`/shop/${product.id}`}
        className="aspect-square rounded-[20px] overflow-hidden relative bg-zinc-100 mb-3.5 block"
      >
        <Image
          src={resolveImageAsset(product.image_url)}
          alt={product.name}
          fill
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
          className="object-cover group-hover:scale-105 transition-transform duration-500"
        />
      </Link>

      {/* Centered Title, Price & Icon-Only Save/Like */}
      <div className="text-center space-y-1.5 px-1">
        <Link href={`/shop/${product.id}`} className="block">
          <h3 className="text-sm sm:text-base font-semibold text-zinc-950 tracking-tight group-hover:text-zinc-600 transition-colors">
            {product.name}
          </h3>
        </Link>

        <div className="flex items-center justify-center gap-2.5">
          <p className="text-sm font-medium text-zinc-700 font-mono">
            ₹{product.price.toLocaleString("en-IN")}
          </p>

          <div className="flex items-center gap-1">
            {/* Save Button (Icon Only) */}
            <button
              type="button"
              onClick={handleSave}
              className={`w-7 h-7 rounded-lg flex items-center justify-center transition-colors cursor-pointer ${
                isSaved
                  ? "text-zinc-950"
                  : "text-zinc-400 hover:text-zinc-950"
              }`}
              title={isSaved ? "Saved" : "Save"}
              aria-label={isSaved ? "Remove from saved" : "Save specimen"}
            >
              <Bookmark className={`w-3.5 h-3.5 ${isSaved ? "fill-current" : ""}`} />
            </button>

            {/* Like Button (Icon Only) */}
            <button
              type="button"
              onClick={handleLike}
              className={`w-7 h-7 rounded-lg flex items-center justify-center transition-colors cursor-pointer ${
                isLiked
                  ? "text-[#f87171]"
                  : "text-zinc-400 hover:text-[#f87171]"
              }`}
              title={isLiked ? "Liked" : "Like"}
              aria-label={isLiked ? "Unlike specimen" : "Like specimen"}
            >
              <Heart className={`w-3.5 h-3.5 ${isLiked ? "fill-current" : ""}`} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
