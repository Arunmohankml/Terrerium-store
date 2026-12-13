"use client";

import React, { useState, useEffect, useMemo } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  Menu,
  X,
  ArrowRight,
  ShoppingBag,
  Heart,
  User,
  ShieldCheck,
  Compass,
  BookOpen,
  Sparkles,
  MessageSquare,
  Store,
  FolderKanban,
} from "lucide-react";
import { useCart } from "@/context/CartContext";
import { useWishlist } from "@/context/WishlistContext";
import { CartDrawer } from "@/components/CartDrawer";
import { WishlistDrawer } from "@/components/WishlistDrawer";
import { auth } from "@/lib/firebase";
import { onAuthStateChanged } from "firebase/auth";
import { AnimatedButton } from "@/components/AnimatedButton";
import { TERRARIUM_IMAGES, resolveImageAsset } from "@/lib/assets";

const ADMIN_EMAIL = "arunmohankrl@gmail.com";

type NavId = "shop" | "about" | "build" | "projects" | "guide" | "blogs" | "contact";

interface NavItem {
  id: NavId;
  label: string;
  href: string;
}

const NAV_ITEMS: NavItem[] = [
  { id: "shop", label: "Store", href: "/shop" },
  { id: "about", label: "About", href: "/about" },
  { id: "build", label: "Build", href: "/build" },
  { id: "projects", label: "Projects", href: "/projects" },
  { id: "guide", label: "Guide", href: "/guide" },
  { id: "blogs", label: "Blogs", href: "/blogs" },
  { id: "contact", label: "Contact", href: "/contact" },
];

export const Navbar: React.FC = () => {
  const pathname = usePathname();
  const { itemCount, cartTotal, isCartOpen, setIsCartOpen } = useCart();
  const { wishlist, saved } = useWishlist();
  const [wishlistOpen, setWishlistOpen] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);
  const [hoveredNav, setHoveredNav] = useState<string | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  const savedAndLikedCount = useMemo(() => {
    const ids = new Set<string>([...wishlist.map((i) => i.id), ...saved.map((i) => i.id)]);
    return ids.size;
  }, [wishlist, saved]);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 24);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
    setHoveredNav(null);
    window.scrollTo({ top: 0, left: 0, behavior: "auto" });
    const raf = requestAnimationFrame(() => {
      window.scrollTo({ top: 0, left: 0, behavior: "auto" });
    });
    return () => cancelAnimationFrame(raf);
  }, [pathname]);

  const activeNav = useMemo(() => {
    if (!pathname) return null;
    if (pathname.startsWith("/shop")) return "shop";
    if (pathname === "/about") return "about";
    if (pathname === "/build") return "build";
    if (pathname.startsWith("/projects")) return "projects";
    if (pathname.startsWith("/guide") || pathname.startsWith("/care")) return "guide";
    if (pathname.startsWith("/blogs")) return "blogs";
    if (pathname === "/contact") return "contact";
    if (pathname.startsWith("/admin")) return "admin";
    return null;
  }, [pathname]);

  const currentIndicator = hoveredNav || activeNav;

  useEffect(() => {
    try {
      const localAdmin = localStorage.getItem("aquaterra_admin_auth");
      if (localAdmin?.toLowerCase().trim() === ADMIN_EMAIL.toLowerCase()) {
        setIsAdmin(true);
      }
    } catch {}

    const unsub = onAuthStateChanged(auth, (user) => {
      if (user?.email?.toLowerCase().trim() === ADMIN_EMAIL.toLowerCase()) {
        setIsAdmin(true);
      }
    });

    return () => unsub();
  }, []);

  const showMegaMenu = hoveredNav === "shop" || hoveredNav === "about" || hoveredNav === "guide";

  const hasTransparentHero = pathname === "/" || pathname === "/about";
  const isTransparent = hasTransparentHero && !isScrolled && !showMegaMenu && !mobileMenuOpen;

  return (
    <>
      <CartDrawer isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
      <WishlistDrawer isOpen={wishlistOpen} onClose={() => setWishlistOpen(false)} />

      <header
        onMouseLeave={() => setHoveredNav(null)}
        className={`${
          hasTransparentHero ? "fixed top-0 left-0 right-0" : "sticky top-0"
        } z-40 transition-colors duration-200 ${
          isTransparent
            ? "bg-transparent border-b border-transparent text-white"
            : showMegaMenu
            ? "bg-white border-b border-transparent text-zinc-900"
            : "bg-white/95 backdrop-blur-md border-b border-zinc-100/90 text-zinc-900"
        }`}
      >
        <div className="max-w-[1720px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="flex items-center justify-between h-14">
            
            {/* Left Area: Mobile Burger Toggle + Logo */}
            <div className="flex items-center space-x-2">
              <button
                type="button"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className={`md:hidden p-1.5 -ml-1.5 rounded-lg transition-colors cursor-pointer select-none ${
                  isTransparent
                    ? "text-white hover:bg-white/15"
                    : "text-zinc-700 hover:text-zinc-950 hover:bg-zinc-100"
                }`}
                aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
              >
                {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
              </button>

              <Link
                href="/"
                className="flex items-center space-x-2 cursor-pointer select-none group"
              >
                <div
                  className={`relative w-8 h-8 flex items-center justify-center flex-shrink-0 transition-transform duration-300 group-hover:scale-105 ${
                    isTransparent ? "rounded-full bg-white/90 p-0.5 shadow-2xs" : ""
                  }`}
                >
                  <Image
                    src="/logo.png"
                    alt="AquaTerra Logo"
                    width={32}
                    height={32}
                    className="w-full h-full object-contain"
                    priority
                  />
                </div>

                <div className="flex items-center space-x-1.5">
                  <span
                    className={`font-bold text-lg tracking-tight transition-colors ${
                      isTransparent ? "text-white" : "text-zinc-900"
                    }`}
                  >
                    AquaTerra
                  </span>
                  <span
                    className={`hidden sm:inline-block text-[10px] font-semibold px-1.5 py-0.5 rounded-full transition-colors ${
                      isTransparent ? "text-white/90 bg-white/15" : "text-zinc-400 bg-zinc-100"
                    }`}
                  >
                    STUDIO
                  </span>
                </div>
              </Link>
            </div>

            {/* Desktop Center Navigation Links */}
            <nav className="hidden md:flex items-center space-x-7 lg:space-x-8 text-sm font-medium relative">
              {NAV_ITEMS.map((item) => {
                const isActive = activeNav === item.id;
                const isHovered = hoveredNav === item.id;
                const showIndicator = currentIndicator === item.id;

                return (
                  <Link
                    key={item.id}
                    href={item.href}
                    onMouseEnter={() => setHoveredNav(item.id)}
                    onClick={() => setHoveredNav(null)}
                    className={`py-2 flex items-center transition-colors duration-200 cursor-pointer ${
                      isTransparent
                        ? isActive || isHovered
                          ? "text-white font-semibold"
                          : "text-white/85 hover:text-white"
                        : isActive || isHovered
                        ? "text-zinc-950 font-semibold"
                        : "text-zinc-600 hover:text-zinc-950"
                    }`}
                  >
                    <span className="relative inline-block">
                      {item.label}
                      {showIndicator && (
                        <motion.div
                          layoutId="navbarActiveLine"
                          className={`absolute -bottom-1.5 inset-x-0 h-[2px] rounded-full shadow-xs ${
                            isTransparent ? "bg-white" : "bg-[#18181b]"
                          }`}
                          transition={{ type: "spring", stiffness: 450, damping: 35 }}
                        />
                      )}
                    </span>
                  </Link>
                );
              })}

              {isAdmin && (
                <Link
                  href="/admin"
                  onMouseEnter={() => setHoveredNav("admin")}
                  className={`relative py-1 px-2.5 rounded-full bg-zinc-900 text-white text-[11px] font-mono font-bold flex items-center space-x-1 cursor-pointer transition-all ${
                    activeNav === "admin" ? "ring-2 ring-emerald-400" : ""
                  }`}
                >
                  <ShieldCheck className="w-3 h-3 text-emerald-400" />
                  <span>Admin Hub</span>
                  {currentIndicator === "admin" && (
                    <motion.div
                      layoutId="navbarActiveLine"
                      className="absolute -bottom-1.5 inset-x-2 h-[2px] bg-[#18181b] rounded-full shadow-xs"
                      transition={{ type: "spring", stiffness: 450, damping: 35 }}
                    />
                  )}
                </Link>
              )}
            </nav>

            {/* Right Action Icons */}
            <div className="flex items-center space-x-1.5 sm:space-x-2.5">
              <button
                onClick={() => setWishlistOpen(true)}
                className={`p-2 rounded-lg transition-colors relative cursor-pointer ${
                  isTransparent
                    ? "bg-white/15 hover:bg-white/25 text-white"
                    : "bg-zinc-50 hover:bg-zinc-100 text-zinc-600 hover:text-zinc-950"
                }`}
                title="Saved & Liked Specimens"
                aria-label="Saved & Liked"
              >
                <Heart className="w-4 h-4" />
                {savedAndLikedCount > 0 && (
                  <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-[#f87171] text-white text-[10px] font-bold flex items-center justify-center font-mono">
                    {savedAndLikedCount}
                  </span>
                )}
              </button>

              <Link
                href="/account"
                className={`p-2 rounded-lg transition-colors cursor-pointer flex ${
                  isTransparent
                    ? "bg-white/15 hover:bg-white/25 text-white"
                    : "bg-zinc-50 hover:bg-zinc-100 text-zinc-600 hover:text-zinc-950"
                }`}
                title="Account"
                aria-label="Account"
              >
                <User className="w-4 h-4" />
              </Link>

              <button
                onClick={() => setIsCartOpen(true)}
                className={`hidden md:flex items-center space-x-1.5 px-3 py-1.5 rounded-lg transition-colors cursor-pointer ${
                  isTransparent
                    ? "bg-white/15 hover:bg-white/25 text-white"
                    : "bg-zinc-100 hover:bg-zinc-200 text-zinc-800"
                }`}
                title="View Cart"
              >
                <ShoppingBag className={`w-3.5 h-3.5 ${isTransparent ? "text-white" : "text-zinc-700"}`} />
                <span className={`text-xs font-bold font-mono ${isTransparent ? "text-white" : "text-zinc-900"}`}>
                  {itemCount}
                </span>
                {cartTotal > 0 && (
                  <span className={`text-xs font-mono font-medium ${isTransparent ? "text-white/80" : "text-zinc-500"}`}>
                    · ₹{cartTotal.toLocaleString("en-IN")}
                  </span>
                )}
              </button>

              <AnimatedButton
                href="/shop"
                variant={isTransparent ? "light" : "dark"}
                className={`hidden md:inline-flex px-4 py-2 rounded-lg text-[13px] font-semibold ${
                  isTransparent ? "!bg-white/95 border-transparent" : ""
                }`}
              >
                <span>Shop Now</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
              </AnimatedButton>
            </div>
          </div>
        </div>

        {/* ======================================================== */}
        {/* DESKTOP HOVER MEGA-MENU PANEL (Store, About & Guide)     */}
        {/* ======================================================== */}
        <AnimatePresence>
          {showMegaMenu && (
            <motion.div
              key="megaMenu"
              initial={{ opacity: 0, y: -4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
              className="hidden md:block absolute top-full left-0 right-0 z-50 bg-white border-b border-zinc-200/80 shadow-lg"
            >
              <div className="max-w-[1720px] mx-auto px-5 sm:px-8 lg:px-12 py-6">

                {/* STORE MEGA MENU */}
                {hoveredNav === "shop" && (
                  <div className="grid grid-cols-12 gap-8 lg:gap-10 items-start">
                    <div className="col-span-8 grid grid-cols-4 gap-6">
                      <div className="space-y-3">
                        <p className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
                          Collections
                        </p>
                        <ul className="space-y-2.5 text-sm text-zinc-700 font-medium">
                          <li><Link href="/shop?category=Terrariums" onClick={() => setHoveredNav(null)} className="hover:text-zinc-950 transition-colors block">Closed Terrariums</Link></li>
                          <li><Link href="/shop?category=Aquascape%20Kits" onClick={() => setHoveredNav(null)} className="hover:text-zinc-950 transition-colors block">Aquascape Kits</Link></li>
                          <li><Link href="/shop?category=Aquatic%20Plants" onClick={() => setHoveredNav(null)} className="hover:text-zinc-950 transition-colors block">Aquatic Plants</Link></li>
                          <li><Link href="/shop" onClick={() => setHoveredNav(null)} className="hover:text-zinc-950 transition-colors block">All Specimens</Link></li>
                        </ul>
                      </div>

                      <div className="space-y-3">
                        <p className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
                          Vessel Style
                        </p>
                        <ul className="space-y-2.5 text-sm text-zinc-700 font-medium">
                          <li><Link href="/shop/sunlit-moss-bowl" onClick={() => setHoveredNav(null)} className="hover:text-zinc-950 transition-colors block">Open Moss Bowls</Link></li>
                          <li><Link href="/shop/bonsai-waterfall-dome" onClick={() => setHoveredNav(null)} className="hover:text-zinc-950 transition-colors block">Cloche Domes</Link></li>
                          <li><Link href="/shop/stairway-bottle-garden" onClick={() => setHoveredNav(null)} className="hover:text-zinc-950 transition-colors block">Story Jars</Link></li>
                          <li><Link href="/shop/fern-fall-terrarium" onClick={() => setHoveredNav(null)} className="hover:text-zinc-950 transition-colors block">Waterfall Tanks</Link></li>
                        </ul>
                      </div>

                      <div className="space-y-3">
                        <p className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
                          Featured
                        </p>
                        <ul className="space-y-2.5 text-sm text-zinc-700 font-medium">
                          <li><Link href="/shop/sunlit-moss-bowl" onClick={() => setHoveredNav(null)} className="hover:text-zinc-950 transition-colors block">Sunlit Moss Bowl</Link></li>
                          <li><Link href="/shop/woodland-lamp-terrarium" onClick={() => setHoveredNav(null)} className="hover:text-zinc-950 transition-colors block">Woodland Lamp</Link></li>
                          <li><Link href="/shop/stone-garden-cube" onClick={() => setHoveredNav(null)} className="hover:text-zinc-950 transition-colors block">Stone Garden Cube</Link></li>
                          <li><Link href="/shop/mountain-glass-bowl" onClick={() => setHoveredNav(null)} className="hover:text-zinc-950 transition-colors block">Mountain Glass Bowl</Link></li>
                        </ul>
                      </div>

                      <div className="space-y-3">
                        <p className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
                          More
                        </p>
                        <ul className="space-y-2.5 text-sm text-zinc-700 font-medium">
                          <li><Link href="/shop" onClick={() => setHoveredNav(null)} className="hover:text-zinc-950 transition-colors block">Beginner Friendly</Link></li>
                          <li><Link href="/build" onClick={() => setHoveredNav(null)} className="hover:text-zinc-950 transition-colors block">Custom Builder</Link></li>
                          <li><Link href="/returns" onClick={() => setHoveredNav(null)} className="hover:text-zinc-950 transition-colors block">Live Arrival Guarantee</Link></li>
                        </ul>
                        <div className="pt-1">
                          <Link
                            href="/shop"
                            onClick={() => setHoveredNav(null)}
                            className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-zinc-950 underline underline-offset-4 hover:text-zinc-600 transition-colors"
                          >
                            <span>View All</span>
                            <ArrowRight className="w-3.5 h-3.5" />
                          </Link>
                        </div>
                      </div>
                    </div>

                    <Link
                      href="/shop/sunlit-moss-bowl"
                      onClick={() => setHoveredNav(null)}
                      className="col-span-4 group block space-y-2"
                    >
                      <div className="aspect-[16/9] rounded-2xl overflow-hidden relative bg-zinc-100">
                        <Image
                          src={resolveImageAsset(TERRARIUM_IMAGES.sunlightBowl)}
                          alt="Curated Terrarium Collection"
                          fill
                          sizes="420px"
                          className="object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                      </div>
                      <div className="flex items-center justify-between text-xs px-0.5">
                        <span className="font-semibold text-zinc-900">Sunlit Moss Bowl</span>
                        <span className="text-zinc-400 font-mono">₹3,499</span>
                      </div>
                    </Link>
                  </div>
                )}

                {/* ABOUT MEGA MENU */}
                {hoveredNav === "about" && (
                  <div className="grid grid-cols-4 gap-6 lg:gap-8">
                    {[
                      {
                        label: "The Founder",
                        sub: "Started in Koramangala in 2024",
                        img: "/images/owner-holding-a terrerium-in-hand.png",
                      },
                      {
                        label: "Our Studio",
                        sub: "Inside our Bangalore workshop",
                        img: "/images/banner-owner building a terrerium-2.png",
                      },
                      {
                        label: "The Craft",
                        sub: "Four-layer closed-loop builds",
                        img: "/images/hpbgimgscards/5.png",
                      },
                      {
                        label: "Sustainability",
                        sub: "100% indoor-grown moss & flora",
                        img: "/images/hpbgimgscards/4.png",
                      },
                    ].map((card) => (
                      <Link
                        key={card.label}
                        href="/about"
                        onClick={() => setHoveredNav(null)}
                        className="group space-y-3 block"
                      >
                        <div className="aspect-[16/10] rounded-2xl overflow-hidden relative bg-zinc-100">
                          <Image
                            src={card.img}
                            alt={card.label}
                            fill
                            sizes="360px"
                            className="object-cover group-hover:scale-105 transition-transform duration-500"
                          />
                        </div>
                        <div className="space-y-0.5 text-center px-1">
                          <p className="text-sm font-semibold text-zinc-950 tracking-tight group-hover:text-zinc-600 transition-colors">
                            {card.label}
                          </p>
                          <p className="text-xs text-zinc-500">
                            {card.sub}
                          </p>
                        </div>
                      </Link>
                    ))}
                  </div>
                )}

                {/* GUIDE MEGA MENU */}
                {hoveredNav === "guide" && (
                  <div className="grid grid-cols-12 gap-8 lg:gap-10 items-start">
                    <div className="col-span-4 space-y-3.5 border-r border-zinc-100 pr-6">
                      <p className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
                        Care Manuals
                      </p>
                      <ul className="space-y-2.5 text-sm text-zinc-700 font-medium">
                        <li>
                          <Link
                            href="/guide"
                            onClick={() => setHoveredNav(null)}
                            className="hover:text-zinc-950 transition-colors block"
                          >
                            Closed Terrarium Moisture Cycle
                          </Link>
                        </li>
                        <li>
                          <Link
                            href="/guide"
                            onClick={() => setHoveredNav(null)}
                            className="hover:text-zinc-950 transition-colors block"
                          >
                            Freshwater Nano Aquascapes
                          </Link>
                        </li>
                        <li>
                          <Link
                            href="/guide"
                            onClick={() => setHoveredNav(null)}
                            className="hover:text-zinc-950 transition-colors block"
                          >
                            Glass Cleaning &amp; Bio-Hygiene
                          </Link>
                        </li>
                      </ul>
                    </div>

                    <div className="col-span-4 space-y-3.5">
                      <p className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
                        Botanicals &amp; Troubleshooting
                      </p>
                      <ul className="space-y-2.5 text-sm text-zinc-700 font-medium">
                        <li>
                          <Link
                            href="/guide"
                            onClick={() => setHoveredNav(null)}
                            className="hover:text-zinc-950 transition-colors block"
                          >
                            Cushion Moss &amp; Epiphytes
                          </Link>
                        </li>
                        <li>
                          <Link
                            href="/guide"
                            onClick={() => setHoveredNav(null)}
                            className="hover:text-zinc-950 transition-colors block"
                          >
                            Springtail Bio-Cleaners
                          </Link>
                        </li>
                        <li>
                          <Link
                            href="/guide"
                            onClick={() => setHoveredNav(null)}
                            className="hover:text-zinc-950 transition-colors block"
                          >
                            Diagnostic Signal Matrix
                          </Link>
                        </li>
                      </ul>
                      <div className="pt-1">
                        <Link
                          href="/guide"
                          onClick={() => setHoveredNav(null)}
                          className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-zinc-950 underline underline-offset-4 hover:text-zinc-600 transition-colors"
                        >
                          <span>Explore All Guides</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </Link>
                      </div>
                    </div>

                    <Link
                      href="/guide"
                      onClick={() => setHoveredNav(null)}
                      className="col-span-4 group block space-y-2.5"
                    >
                      <div className="aspect-[16/9] rounded-2xl overflow-hidden relative bg-zinc-100">
                        <Image
                          src={resolveImageAsset(TERRARIUM_IMAGES.bonsaiDome)}
                          alt="Botanical Care Manuals"
                          fill
                          sizes="480px"
                          className="object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                      </div>
                      <div className="flex items-center justify-between text-xs px-0.5">
                        <span className="font-semibold text-zinc-900">Featured Care Protocol</span>
                        <span className="text-zinc-400 font-mono">6 min read</span>
                      </div>
                    </Link>
                  </div>
                )}

              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* ======================================================== */}
        {/* MOBILE BURGER OVERLAY MENU (Overlaps page content)      */}
        {/* ======================================================== */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
                onClick={() => setMobileMenuOpen(false)}
                className="md:hidden fixed inset-0 top-14 bg-zinc-950/25 backdrop-blur-xs z-40"
                aria-hidden="true"
              />

              <motion.div
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                className="md:hidden absolute top-full left-0 right-0 z-50 bg-white/98 backdrop-blur-xl border-b border-zinc-200/80 shadow-2xl max-h-[calc(100vh-3.5rem)] overflow-y-auto overscroll-contain"
              >
                <div className="max-w-[1720px] mx-auto px-5 sm:px-8 py-4 space-y-3.5">
                  <div className="grid grid-cols-2 gap-2.5">
                    
                    <Link
                      href="/shop"
                      onClick={() => setMobileMenuOpen(false)}
                      className={`p-3.5 rounded-2xl border transition-all active:scale-[0.98] flex flex-col justify-between space-y-2.5 ${
                        activeNav === "shop"
                          ? "bg-zinc-900 text-white border-zinc-900 shadow-xs"
                          : "bg-[#f4f4f6] text-zinc-800 border-zinc-200/70 hover:bg-zinc-200"
                      }`}
                    >
                      <div className={`w-8 h-8 rounded-xl flex items-center justify-center shadow-2xs ${
                        activeNav === "shop" ? "bg-zinc-800 text-white" : "bg-white text-zinc-900"
                      }`}>
                        <Store className="w-4 h-4" />
                      </div>
                      <div>
                        <p className="text-xs font-bold">Store</p>
                        <p className={`text-[10px] font-mono ${activeNav === "shop" ? "text-zinc-300" : "text-zinc-500"}`}>
                          Living Collection
                        </p>
                      </div>
                    </Link>

                    <Link
                      href="/about"
                      onClick={() => setMobileMenuOpen(false)}
                      className={`p-3.5 rounded-2xl border transition-all active:scale-[0.98] flex flex-col justify-between space-y-2.5 ${
                        activeNav === "about"
                          ? "bg-zinc-900 text-white border-zinc-900 shadow-xs"
                          : "bg-[#f4f4f6] text-zinc-800 border-zinc-200/70 hover:bg-zinc-200"
                      }`}
                    >
                      <div className={`w-8 h-8 rounded-xl flex items-center justify-center shadow-2xs ${
                        activeNav === "about" ? "bg-zinc-800 text-white" : "bg-white text-zinc-900"
                      }`}>
                        <Sparkles className="w-4 h-4" />
                      </div>
                      <div>
                        <p className="text-xs font-bold">About</p>
                        <p className={`text-[10px] font-mono ${activeNav === "about" ? "text-zinc-300" : "text-zinc-500"}`}>
                          Our Studio
                        </p>
                      </div>
                    </Link>

                    <Link
                      href="/build"
                      onClick={() => setMobileMenuOpen(false)}
                      className={`p-3.5 rounded-2xl border transition-all active:scale-[0.98] flex flex-col justify-between space-y-2.5 ${
                        activeNav === "build"
                          ? "bg-zinc-900 text-white border-zinc-900 shadow-xs"
                          : "bg-[#f4f4f6] text-zinc-800 border-zinc-200/70 hover:bg-zinc-200"
                      }`}
                    >
                      <div className={`w-8 h-8 rounded-xl flex items-center justify-center shadow-2xs ${
                        activeNav === "build" ? "bg-zinc-800 text-white" : "bg-white text-zinc-900"
                      }`}>
                        <Compass className="w-4 h-4" />
                      </div>
                      <div>
                        <p className="text-xs font-bold">Build</p>
                        <p className={`text-[10px] font-mono ${activeNav === "build" ? "text-zinc-300" : "text-zinc-500"}`}>
                          Custom Studio
                        </p>
                      </div>
                    </Link>

                    <Link
                      href="/projects"
                      onClick={() => setMobileMenuOpen(false)}
                      className={`p-3.5 rounded-2xl border transition-all active:scale-[0.98] flex flex-col justify-between space-y-2.5 ${
                        activeNav === "projects"
                          ? "bg-zinc-900 text-white border-zinc-900 shadow-xs"
                          : "bg-[#f4f4f6] text-zinc-800 border-zinc-200/70 hover:bg-zinc-200"
                      }`}
                    >
                      <div className={`w-8 h-8 rounded-xl flex items-center justify-center shadow-2xs ${
                        activeNav === "projects" ? "bg-zinc-800 text-white" : "bg-white text-zinc-900"
                      }`}>
                        <FolderKanban className="w-4 h-4" />
                      </div>
                      <div>
                        <p className="text-xs font-bold">Projects</p>
                        <p className={`text-[10px] font-mono ${activeNav === "projects" ? "text-zinc-300" : "text-zinc-500"}`}>
                          Past Installations
                        </p>
                      </div>
                    </Link>

                    <Link
                      href="/guide"
                      onClick={() => setMobileMenuOpen(false)}
                      className={`p-3.5 rounded-2xl border transition-all active:scale-[0.98] flex flex-col justify-between space-y-2.5 ${
                        activeNav === "guide"
                          ? "bg-zinc-900 text-white border-zinc-900 shadow-xs"
                          : "bg-[#f4f4f6] text-zinc-800 border-zinc-200/70 hover:bg-zinc-200"
                      }`}
                    >
                      <div className={`w-8 h-8 rounded-xl flex items-center justify-center shadow-2xs ${
                        activeNav === "guide" ? "bg-zinc-800 text-white" : "bg-white text-zinc-900"
                      }`}>
                        <BookOpen className="w-4 h-4" />
                      </div>
                      <div>
                        <p className="text-xs font-bold">Guide</p>
                        <p className={`text-[10px] font-mono ${activeNav === "guide" ? "text-zinc-300" : "text-zinc-500"}`}>
                          Care Manuals
                        </p>
                      </div>
                    </Link>

                    <Link
                      href="/blogs"
                      onClick={() => setMobileMenuOpen(false)}
                      className={`p-3.5 rounded-2xl border transition-all active:scale-[0.98] flex flex-col justify-between space-y-2.5 ${
                        activeNav === "blogs"
                          ? "bg-zinc-900 text-white border-zinc-900 shadow-xs"
                          : "bg-[#f4f4f6] text-zinc-800 border-zinc-200/70 hover:bg-zinc-200"
                      }`}
                    >
                      <div className={`w-8 h-8 rounded-xl flex items-center justify-center shadow-2xs ${
                        activeNav === "blogs" ? "bg-zinc-800 text-white" : "bg-white text-zinc-900"
                      }`}>
                        <BookOpen className="w-4 h-4" />
                      </div>
                      <div>
                        <p className="text-xs font-bold">Blogs</p>
                        <p className={`text-[10px] font-mono ${activeNav === "blogs" ? "text-zinc-300" : "text-zinc-500"}`}>
                          Studio Journal
                        </p>
                      </div>
                    </Link>

                    <Link
                      href="/contact"
                      onClick={() => setMobileMenuOpen(false)}
                      className={`p-3.5 rounded-2xl border transition-all active:scale-[0.98] flex flex-col justify-between space-y-2.5 ${
                        activeNav === "contact"
                          ? "bg-zinc-900 text-white border-zinc-900 shadow-xs"
                          : "bg-[#f4f4f6] text-zinc-800 border-zinc-200/70 hover:bg-zinc-200"
                      }`}
                    >
                      <div className={`w-8 h-8 rounded-xl flex items-center justify-center shadow-2xs ${
                        activeNav === "contact" ? "bg-zinc-800 text-white" : "bg-white text-zinc-900"
                      }`}>
                        <MessageSquare className="w-4 h-4" />
                      </div>
                      <div>
                        <p className="text-xs font-bold">Contact</p>
                        <p className={`text-[10px] font-mono ${activeNav === "contact" ? "text-zinc-300" : "text-zinc-500"}`}>
                          Studio Support
                        </p>
                      </div>
                    </Link>

                    <button
                      type="button"
                      onClick={() => {
                        setMobileMenuOpen(false);
                        setIsCartOpen(true);
                      }}
                      className="col-span-2 p-3.5 rounded-2xl bg-[#f4f4f6] hover:bg-zinc-200 border border-zinc-200/70 text-zinc-800 transition-all active:scale-[0.98] flex items-center justify-between text-left cursor-pointer"
                    >
                      <div className="flex items-center space-x-3">
                        <div className="w-8 h-8 rounded-xl bg-white flex items-center justify-center text-zinc-900 shadow-2xs relative">
                          <ShoppingBag className="w-4 h-4" />
                          {itemCount > 0 && (
                            <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-[#18181b] text-white text-[9px] font-bold flex items-center justify-center font-mono">
                              {itemCount}
                            </span>
                          )}
                        </div>
                        <div>
                          <p className="text-xs font-bold">Shopping Bag ({itemCount})</p>
                          <p className="text-[10px] text-zinc-500 font-mono">
                            {cartTotal > 0 ? `₹${cartTotal.toLocaleString("en-IN")}` : "0 items"}
                          </p>
                        </div>
                      </div>
                      <ArrowRight className="w-4 h-4 text-zinc-400" />
                    </button>

                    {isAdmin && (
                      <Link
                        href="/admin"
                        onClick={() => setMobileMenuOpen(false)}
                        className="col-span-2 p-3.5 rounded-2xl bg-zinc-900 text-white flex items-center justify-between shadow-xs transition-all active:scale-[0.98]"
                      >
                        <div className="flex items-center space-x-2.5">
                          <ShieldCheck className="w-4 h-4 text-emerald-400" />
                          <span className="text-xs font-bold">Admin Hub</span>
                        </div>
                        <ArrowRight className="w-4 h-4 text-zinc-400" />
                      </Link>
                    )}

                  </div>

                  <Link
                    href="/shop"
                    onClick={() => setMobileMenuOpen(false)}
                    className="w-full py-3.5 px-4 rounded-xl bg-[#18181b] hover:bg-zinc-800 text-white text-xs font-bold flex items-center justify-center space-x-2 shadow-xs transition-colors"
                  >
                    <span>Shop All Living Specimens</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </motion.div>
            </>
          )}
        </AnimatePresence>
      </header>
    </>
  );
};
