"use client";

import React from "react";
import Link from "next/link";
import { ArrowLeft, ShieldCheck, CheckCircle2 } from "lucide-react";

export default function ReturnsPage() {
  return (
    <div className="max-w-[1720px] mx-auto px-5 sm:px-8 lg:px-12 py-10 sm:py-16 space-y-10">
      <Link
        href="/"
        className="inline-flex items-center space-x-2 text-xs font-semibold text-zinc-500 hover:text-zinc-950 transition-colors"
      >
        <ArrowLeft className="w-3.5 h-3.5" />
        <span>Return to Home</span>
      </Link>

      <div className="space-y-2 pb-6 border-b border-zinc-100">
        <h1 className="text-3xl sm:text-4xl font-semibold text-zinc-950 tracking-tight">
          100% Live Arrival Guarantee & Shipping Terms
        </h1>
        <p className="text-sm text-zinc-500">Every handcrafted living build is fully backed by our studio</p>
      </div>

      <div className="max-w-3xl space-y-8 text-sm text-zinc-600 leading-relaxed font-normal">
        <div className="space-y-2">
          <h2 className="text-lg font-bold text-zinc-950">1. 100% Live Arrival Guarantee</h2>
          <p>
            Because living mosses, tropical plants, and glass vessels require specialized care during shipping, we take full responsibility for transit. If any glass cracks, or if your plants arrive wilted or damaged, we replace the entire ecosystem completely free of charge.
          </p>
        </div>

        <div className="space-y-2">
          <h2 className="text-lg font-bold text-zinc-950">2. Claim Procedure (24-Hour Notification)</h2>
          <p>
            Share two clear photos of the shipping box and vessel with your Order ID at <strong className="text-zinc-900">care@aquaterra.in</strong> or WhatsApp <strong className="text-zinc-900">+91 91234 56789</strong> within 24 hours of delivery, and we will dispatch a free replacement within 48 hours or issue an instant refund.
          </p>
        </div>

        <div className="space-y-2">
          <h2 className="text-lg font-bold text-zinc-950">3. Non-Returnable Living Flora</h2>
          <p>
            Because sealed terrariums develop customized internal micro-climates, shipped healthy living specimens cannot be returned for buyer's remorse once opened. However, our botanical team provides lifetime guidance to ensure your plants thrive.
          </p>
        </div>
      </div>
    </div>
  );
}
