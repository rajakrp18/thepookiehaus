import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Sparkles, Heart, CheckCircle2 } from "lucide-react";

export const BrandStory: React.FC = () => {
  return (
    <section className="py-16 sm:py-24 bg-[#FFFDF9] overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column: Image collage */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-sm sm:max-w-md aspect-[4/5] rounded-[40px] overflow-hidden shadow-xl border-4 border-[#FFF8E9]">
              <Image
                src="https://images.unsplash.com/photo-1558961363-fa8fdf82db35?auto=format&fit=crop&w=800&q=80"
                alt="Baking gourmet cookies fresh at The Pookie Haus"
                fill
                sizes="(max-width: 768px) 100vw, 400px"
                className="object-cover"
              />
            </div>

            {/* Overlapping small accent card */}
            <div className="absolute -bottom-6 -right-2 sm:right-4 bg-[#FFF8E9] p-4 rounded-2xl shadow-lg border border-[#633B29]/15 max-w-[200px]">
              <div className="flex items-center gap-1.5 text-xs font-black text-[#633B29]">
                <Heart className="w-4 h-4 text-[#DDA18A] fill-current" />
                <span>Made With Love</span>
              </div>
              <p className="text-[11px] text-[#633B29]/75 mt-1 leading-snug">
                Every batch hand-rolled & baked fresh in Newtown.
              </p>
            </div>
          </div>

          {/* Right Column: Story content */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#FFF8E9] border border-[#633B29]/15 text-[#633B29] text-xs font-bold">
              <Sparkles className="w-3.5 h-3.5 text-[#F2D46F]" />
              <span>Our Homemade Philosophy</span>
            </div>

            <h2
              className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#633B29] tracking-tight leading-[1.2]"
              style={{ fontFamily: "var(--font-fraunces), serif" }}
            >
              Little bites. Big happiness.
            </h2>

            <p className="text-base text-[#633B29]/80 leading-relaxed font-sans">
              At <strong>The Pookie Haus</strong>, we believe the world doesn&apos;t need another factory-made bakery box. We started with a very simple conviction: that a genuinely great dessert comes from uncompromising ingredients, honest small batches, and the warmth of a homemade kitchen.
            </p>

            <p className="text-base text-[#633B29]/80 leading-relaxed font-sans">
              From our thick NY-style cookies filled with molten chocolate centers to our slow-baked fudgy brownies and light-as-air Tres Leches, each recipe has been tested and perfected right here in Newtown, Kolkata. When you order from us, your treats are baked for your order, packaged with love, and sent to bring an immediate smile to your day.
            </p>

            {/* Quality checklist */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              <div className="flex items-center gap-2 text-xs font-bold text-[#633B29]">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>Pure dairy butter & Belgian chocolate</span>
              </div>
              <div className="flex items-center gap-2 text-xs font-bold text-[#633B29]">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>Zero artificial preservatives</span>
              </div>
              <div className="flex items-center gap-2 text-xs font-bold text-[#633B29]">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>Freshly baked daily in Newtown</span>
              </div>
              <div className="flex items-center gap-2 text-xs font-bold text-[#633B29]">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>Catered for house parties & birthdays</span>
              </div>
            </div>

            <div className="pt-4">
              <Link
                href="/story"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#633B29] text-[#FFF8E9] font-bold text-xs sm:text-sm hover:bg-[#402317] transition-colors"
              >
                <span>Read our full journey</span>
                <span className="text-[#F2D46F]">→</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

