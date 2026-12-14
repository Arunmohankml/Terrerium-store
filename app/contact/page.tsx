"use client";

import React, { useState } from "react";
import { Mail, Phone, MapPin, Clock, Send, Check, MessageSquare, ChevronDown } from "lucide-react";
import { AnimatedButton } from "@/components/AnimatedButton";

const FAQS = [
  {
    q: "How are living terrariums shipped safely without shifting?",
    a: "Every terrarium is cradled inside a precision-molded high-density foam insert with damp thermal insulation around the vessel. Containers are double-boxed and shipped via express logistics with fragile and live-plant labeling.",
  },
  {
    q: "Do closed terrariums really need zero regular watering?",
    a: "Yes! A sealed ecosystem operates on a continuous natural water cycle. Moisture evaporates from the soil, condenses on the cool glass, and precipitates back into the root substrate. They only need a misting once every 3 to 6 months.",
  },
  {
    q: "Can I commission custom terrarium or aquascape dimensions?",
    a: "Absolutely. We build bespoke paludariums, bioactive vivariums, and desk biotope cubes tailored to homes and commercial studios. Use the form on this page or visit our custom builder.",
  },
  {
    q: "What happens if a plant arrives stressed or damaged?",
    a: "We guarantee 100% Live Arrival. If any glass breaks or any flora is stressed upon arrival, message us within 24 hours of delivery with a photo, and we will send a free replacement or instant refund.",
  },
];

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "Terrarium Consultation",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ name: "", email: "", phone: "", subject: "Terrarium Consultation", message: "" });
    }, 4000);
  };

  return (
    <div className="max-w-[1720px] mx-auto px-5 sm:px-8 lg:px-12 py-8 sm:py-12 space-y-12">
      
      {/* Header */}
      <div className="max-w-3xl space-y-3">
        <h1 className="text-3xl sm:text-5xl font-semibold text-zinc-950 tracking-tight">
          Connect with Our Botanical Team
        </h1>
        <p className="text-base text-zinc-500 font-normal leading-relaxed">
          Reach out for custom builds, plant health advice, or shipping updates—we reply within 4 business hours.
        </p>
      </div>

      {/* 2-Column Contact Section */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start pt-8 border-t border-zinc-100">
        
        {/* Left Column: Pastel Aura Framed Form Card */}
        <div className="lg:col-span-7 -mx-5 sm:mx-0 pastel-aura-canvas rounded-none sm:rounded-[30px] p-4 sm:p-6 shadow-2xs">
          <div className="bg-white rounded-[22px] p-6 sm:p-8 shadow-sm border border-white/80 space-y-6">
            <div>
              <h2 className="text-xl font-semibold text-zinc-950 tracking-tight">Send a Studio Message</h2>
              <p className="text-sm text-zinc-500 mt-1">We treat every inquiry with personalized care.</p>
            </div>

            {submitted ? (
              <div className="p-8 rounded-2xl border border-emerald-200 bg-emerald-50/50 text-emerald-900 space-y-2 text-center">
                <div className="w-10 h-10 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto">
                  <Check className="w-5 h-5" />
                </div>
                <h3 className="font-semibold text-sm">Message Transmitted Successfully</h3>
                <p className="text-xs text-emerald-700">Our botanical specialists will review your note and respond shortly.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-xs font-medium text-zinc-600 mb-1.5">
                      Full Name
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="e.g. Maya Sharma"
                      className="w-full bg-zinc-50/70 border border-zinc-200 rounded-xl px-4 py-3 text-sm text-zinc-900 placeholder:text-zinc-400 focus:outline-none focus:bg-white focus:border-zinc-900 transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-zinc-600 mb-1.5">
                      Email Address
                    </label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="maya@example.com"
                      className="w-full bg-zinc-50/70 border border-zinc-200 rounded-xl px-4 py-3 text-sm text-zinc-900 placeholder:text-zinc-400 focus:outline-none focus:bg-white focus:border-zinc-900 transition-colors"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-xs font-medium text-zinc-600 mb-1.5">
                      Phone Number (Optional)
                    </label>
                    <input
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="+91 98765 43210"
                      className="w-full bg-zinc-50/70 border border-zinc-200 rounded-xl px-4 py-3 text-sm text-zinc-900 placeholder:text-zinc-400 focus:outline-none focus:bg-white focus:border-zinc-900 transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-zinc-600 mb-1.5">
                      Inquiry Topic
                    </label>
                    <select
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      className="w-full bg-zinc-50/70 border border-zinc-200 rounded-xl px-4 py-3 text-sm text-zinc-900 focus:outline-none focus:bg-white focus:border-zinc-900 transition-colors cursor-pointer"
                    >
                      <option value="Terrarium Consultation">Terrarium Consultation</option>
                      <option value="Custom Installation">Custom Installation</option>
                      <option value="Order & Shipping">Order & Shipping Status</option>
                      <option value="Care Troubleshooting">Care Troubleshooting</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-zinc-600 mb-1.5">
                    Your Message
                  </label>
                  <textarea
                    required
                    rows={4}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Tell us about your room, lighting, or specific terrarium ideas..."
                    className="w-full bg-zinc-50/70 border border-zinc-200 rounded-xl p-4 text-sm text-zinc-900 placeholder:text-zinc-400 focus:outline-none focus:bg-white focus:border-zinc-900 transition-colors resize-y"
                  />
                </div>

                <AnimatedButton
                  type="submit"
                  variant="dark"
                  className="w-full sm:w-auto py-3.5 px-8 rounded-full text-sm font-medium"
                >
                  <Send className="w-4 h-4" />
                  <span>Send Message</span>
                </AnimatedButton>
              </form>
            )}
          </div>
        </div>

        {/* Right Column: Contact Details Directly on Page */}
        <div className="lg:col-span-5 flex flex-col justify-start space-y-8 lg:pl-6 lg:border-l lg:border-zinc-100">
          <div className="space-y-6">
            <h3 className="text-xl font-semibold text-zinc-950 tracking-tight">Studio Information</h3>
            
            <div className="space-y-5 text-xs sm:text-sm">
              <div className="flex items-start space-x-3.5">
                <MapPin className="w-5 h-5 text-zinc-700 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="font-bold text-zinc-900">Botanical Lab Studio</p>
                  <p className="text-zinc-500">Koramangala 4th Block, Bangalore, Karnataka 560034</p>
                </div>
              </div>

              <div className="flex items-start space-x-3.5">
                <Mail className="w-5 h-5 text-zinc-700 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="font-bold text-zinc-900">Direct Email</p>
                  <p className="text-zinc-500">care@aquaterra.in</p>
                </div>
              </div>

              <div className="flex items-start space-x-3.5">
                <Clock className="w-5 h-5 text-zinc-700 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="font-bold text-zinc-900">Dispatch & Consultation Hours</p>
                  <p className="text-zinc-500">Monday – Saturday: 10:00 AM – 7:00 PM IST</p>
                </div>
              </div>
            </div>
          </div>

          <div className="pt-6 border-t border-zinc-200/80 space-y-2">
            <h4 className="text-base font-bold text-zinc-950">Have a transit emergency?</h4>
            <p className="text-xs sm:text-sm text-zinc-500 leading-relaxed">
              Message our priority desk on WhatsApp at <span className="font-mono font-bold text-zinc-900">+91 91234 56789</span> for immediate transit support.
            </p>
          </div>
        </div>

      </div>

      {/* FAQ Accordion Section */}
      <div className="space-y-6 pt-6">
        <div>
          <h2 className="text-2xl sm:text-3xl font-bold text-zinc-950 tracking-tight">
            Frequently Asked Questions
          </h2>
        </div>

        <div className="divide-y divide-zinc-200/80 border-t border-b border-zinc-200/80">
          {FAQS.map((faq, idx) => (
            <div key={idx} className="transition-all">
              <button
                type="button"
                onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                className="w-full py-5 text-left flex items-center justify-between text-sm sm:text-base font-semibold text-zinc-900 cursor-pointer"
              >
                <span>{faq.q}</span>
                <ChevronDown
                  className={`w-4 h-4 text-zinc-400 transition-transform duration-200 flex-shrink-0 ml-4 ${
                    openFaq === idx ? "rotate-180 text-zinc-900" : ""
                  }`}
                />
              </button>
              {openFaq === idx && (
                <div className="pb-5 text-xs sm:text-sm text-zinc-500 leading-relaxed max-w-3xl">
                  {faq.a}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}
