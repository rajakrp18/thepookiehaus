"use client";

import React, { useState } from "react";
import { MapPin, Phone, MessageCircle, Clock, Send, CheckCircle2 } from "lucide-react";
import { InstagramIcon } from "@/components/decorative/BakeryDoodles";

export default function ContactPage() {
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (typeof window !== "undefined") {
      try {
        const existing = JSON.parse(localStorage.getItem("pookie_inquiries") || "[]");
        const newInq = {
          id: "INQ-" + Math.floor(1000 + Math.random() * 9000),
          ...formData,
          createdAt: new Date().toISOString(),
        };
        localStorage.setItem("pookie_inquiries", JSON.stringify([newInq, ...existing]));
      } catch (err) {
        console.error(err);
      }
    }
    setFormSubmitted(true);
  };

  return (
    <div className="py-12 sm:py-20 bg-[#FFFDF9]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <h1
            className="text-4xl sm:text-5xl font-bold text-[#633B29] tracking-tight"
            style={{ fontFamily: "var(--font-fraunces), serif" }}
          >
            Say Hello & Visit Us
          </h1>
          <p className="text-sm sm:text-base text-[#633B29]/75 mt-2">
            Have a party order, special craving, or dessert query? We&apos;d love to hear from you.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Column: Contact Cards & Location */}
          <div className="lg:col-span-5 space-y-6">
            {/* Location Card */}
            <div className="p-6 rounded-3xl bg-[#FFF8E9] border border-[#633B29]/15 shadow-xs space-y-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-[#F2D46F] flex items-center justify-center text-[#633B29]">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-serif font-bold text-base text-[#633B29]">
                    The Pookie Haus
                  </h3>
                  <p className="text-xs text-[#633B29]/70">Newtown, Kolkata</p>
                </div>
              </div>
              <p className="text-sm text-[#633B29]/80 pl-1">
                Shop 148, NKDA Market, Newtown, Kolkata – 700156 (West Bengal, India)
              </p>
              <p className="text-xs text-[#633B29]/60 pl-1">
                Near Eco Park & Action Area 1. Walk-ins and direct pickups welcome!
              </p>
            </div>

            {/* Timings */}
            <div className="p-6 rounded-3xl bg-[#FFF8E9] border border-[#633B29]/15 shadow-xs space-y-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-[#F2D46F] flex items-center justify-center text-[#633B29]">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-serif font-bold text-base text-[#633B29]">
                    Baking & Delivery Hours
                  </h3>
                  <p className="text-xs text-[#633B29]/70">Open Every Day</p>
                </div>
              </div>
              <div className="text-xs space-y-1 text-[#633B29]/80 pl-1">
                <p><strong>Daily:</strong> 12:00 PM – 11:30 PM</p>
                <p><strong>Fresh Oven Batches:</strong> 1:00 PM, 4:30 PM & 8:00 PM</p>
              </div>
            </div>

            {/* Quick Contact Buttons */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <a
                href="https://wa.me/918777413037"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 p-3.5 rounded-2xl bg-[#F2D46F] text-[#633B29] font-bold text-xs shadow-xs hover:bg-[#E5B63E] transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                <span>WhatsApp Us</span>
              </a>

              <a
                href="https://www.instagram.com/thepookiehaus/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 p-3.5 rounded-2xl bg-[#633B29] text-[#FFF8E9] font-bold text-xs shadow-xs hover:bg-[#402317] transition-colors"
              >
                <InstagramIcon className="w-4 h-4 text-[#F2D46F]" />
                <span>Instagram DM</span>
              </a>
            </div>
          </div>

          {/* Right Column: Interactive Contact / Inquiry Form */}
          <div className="lg:col-span-7 bg-white rounded-3xl p-8 border border-[#633B29]/15 shadow-sm">
            {formSubmitted ? (
              <div className="py-10 text-center space-y-4">
                <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h3 className="font-serif font-bold text-2xl text-[#633B29]">
                  Message Received with Love!
                </h3>
                <p className="text-sm text-[#633B29]/75 max-w-sm mx-auto">
                  Thank you for reaching out, <strong>{formData.name || "friend"}</strong>! For the fastest response, send this inquiry directly to our Newtown kitchen on WhatsApp.
                </p>

                <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
                  <a
                    href={`https://wa.me/918777413037?text=${encodeURIComponent(
                      `Hi The Pookie Haus! My name is ${formData.name} (${formData.phone}).\n\n${
                        formData.email ? `Email: ${formData.email}\n` : ""
                      }Inquiry:\n"${formData.message}"`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-[#F2D46F] hover:bg-[#E5B63E] text-[#633B29] text-xs sm:text-sm font-bold shadow-xs transition-colors"
                  >
                    <MessageCircle className="w-4 h-4 text-[#633B29]" />
                    <span>Send to WhatsApp (+91 8777413037)</span>
                  </a>

                  <button
                    type="button"
                    onClick={() => {
                      setFormData({ name: "", phone: "", email: "", message: "" });
                      setFormSubmitted(false);
                    }}
                    className="px-5 py-3 rounded-full bg-[#FFF8E9] hover:bg-[#F2D46F]/40 border border-[#633B29]/20 text-[#633B29] text-xs font-bold transition-all"
                  >
                    Send another message
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <h3
                  className="text-2xl font-bold text-[#633B29] font-serif mb-4"
                  style={{ fontFamily: "var(--font-fraunces), serif" }}
                >
                  Send us a message
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-[#633B29] uppercase tracking-wider">
                      Your Name *
                    </label>
                    <input
                      required
                      type="text"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="e.g. Ananya Roy"
                      className="w-full p-3 rounded-xl bg-[#FFF8E9] border border-[#633B29]/15 text-sm text-[#633B29] focus:outline-none focus:border-[#633B29]"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-[#633B29] uppercase tracking-wider">
                      Phone Number (WhatsApp) *
                    </label>
                    <input
                      required
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="e.g. 98301 23456"
                      className="w-full p-3 rounded-xl bg-[#FFF8E9] border border-[#633B29]/15 text-sm text-[#633B29] focus:outline-none focus:border-[#633B29]"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-[#633B29] uppercase tracking-wider">
                    Email Address (Optional)
                  </label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="e.g. ananya@example.com"
                    className="w-full p-3 rounded-xl bg-[#FFF8E9] border border-[#633B29]/15 text-sm text-[#633B29] focus:outline-none focus:border-[#633B29]"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-[#633B29] uppercase tracking-wider">
                    Your Message / Party Inquiry *
                  </label>
                  <textarea
                    required
                    rows={4}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Tell us about your celebration, quantity, or favourite flavours..."
                    className="w-full p-3 rounded-xl bg-[#FFF8E9] border border-[#633B29]/15 text-sm text-[#633B29] focus:outline-none focus:border-[#633B29]"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 px-6 rounded-full bg-[#633B29] hover:bg-[#402317] text-[#FFF8E9] font-bold text-sm flex items-center justify-center gap-2 shadow-md transition-all cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  <span>Send to The Pookie Haus</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
