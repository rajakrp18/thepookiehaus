import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ShoppingBag, ArrowRight } from "lucide-react";
import { HeartDoodle, SparkleDoodle, WavyUnderline } from "../decorative/BakeryDoodles";

export const Hero: React.FC = () => {
  return (
    <section className="relative overflow-hidden bg-[#FFFDF9] pt-8 pb-16 md:py-20 lg:py-24">
      {/* Decorative background aura blobs */}
      <div className="absolute top-12 left-1/4 w-96 h-96 bg-[#F2D46F]/20 rounded-full blur-3xl pointer-events-none -z-10" />
      <div className="absolute bottom-0 right-10 w-80 h-80 bg-[#DDA18A]/15 rounded-full blur-2xl pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Column: Typography & CTAs */}
          <div className="lg:col-span-7 space-y-6 lg:pr-6 text-center lg:text-left">
            {/* Sparkle badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#FFF8E9] border border-[#633B29]/15 text-[#633B29] text-xs font-bold shadow-2xs">
              <SparkleDoodle className="w-3.5 h-3.5 text-[#F2D46F]" />
              <span>Artisan Dessert Boutique • Newtown, Kolkata</span>
            </div>

            {/* Main Headline with expressive font & doodles */}
            <div className="relative">
              <h1
                className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-[#633B29] leading-[1.15]"
                style={{ fontFamily: "var(--font-fraunces), serif" }}
              >
                A little{" "}
                <span className="relative inline-block text-[#633B29]">
                  sweetness
                  <WavyUnderline className="absolute -bottom-2 left-0 w-full h-3 text-[#F2D46F]" />
                </span>{" "}
                goes a long way.
              </h1>
              {/* Floating cute heart doodle */}
              <div className="hidden sm:block absolute -top-4 right-12 lg:right-16 text-[#DDA18A] animate-bounce duration-1000">
                <HeartDoodle className="w-8 h-8 text-[#DDA18A]" />
              </div>
            </div>

            {/* Subtitle */}
            <p className="text-base sm:text-lg text-[#633B29]/80 font-normal max-w-xl mx-auto lg:mx-0 leading-relaxed font-sans">
              Freshly baked cookies, brownies & desserts, made with love.
              Warm chocolate pools, crinkly crusts, and heavenly spoonfuls delivered right to your doorstep in Newtown.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-4">
              <Link
                href="/shop"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-full bg-[#633B29] text-[#FFF8E9] text-sm sm:text-base font-bold shadow-md hover:bg-[#402317] hover:shadow-lg transition-all duration-200 group"
              >
                <ShoppingBag className="w-4 h-4 transition-transform group-hover:scale-110" />
                <span>Explore the menu</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </Link>

              <a
                href="#bestsellers"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-4 rounded-full bg-transparent border-2 border-[#633B29] text-[#633B29] text-sm sm:text-base font-bold hover:bg-[#FFF8E9] transition-all duration-200"
              >
                <span>Our bestsellers</span>
                <span className="text-[#DDA18A] font-normal text-lg">♡</span>
              </a>
            </div>

            {/* Real bakery quick highlights */}
            <div className="pt-4 flex items-center justify-center lg:justify-start gap-6 text-xs text-[#633B29]/75 font-semibold">
              <div className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-emerald-500" />
                <span>Baking Daily in Newtown</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-[#F2D46F]" />
                <span>100% Eggless Options</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-[#DDA18A]" />
                <span>Doorstep Delivery</span>
              </div>
            </div>
          </div>

          {/* Right Column: Arched Bakery Visual Composition */}
          <div className="lg:col-span-5 relative flex justify-center">
            {/* Arched Window Container with Soft Shadow */}
            <div className="relative w-full max-w-[420px] aspect-[4/5] rounded-[48px] overflow-hidden shadow-2xl border-4 border-[#FFF8E9] bg-[#FFF8E9]">
              <Image
                src="https://images.unsplash.com/photo-1499636136210-6f4ee915583e?auto=format&fit=crop&w=1000&q=85"
                alt="Freshly baked chocolate cookies and artisan brownies at The Pookie Haus"
                fill
                priority
                sizes="(max-width: 768px) 100vw, 500px"
                className="object-cover transition-transform duration-700 hover:scale-105"
              />

              {/* Floating Dessert Badge Card */}
              <div className="absolute bottom-4 left-4 right-4 bg-white/90 backdrop-blur-md rounded-2xl p-4 shadow-lg border border-[#633B29]/10 flex items-center justify-between">
                <div>
                  <div className="flex items-center gap-1 text-[#633B29] font-bold text-sm font-serif">
                    <span>Gooey NY Cookie</span>
                    <span className="text-[#DDA18A]">★ 4.9</span>
                  </div>
                  <p className="text-xs text-[#633B29]/70">Fresh out of the oven</p>
                </div>
                <div className="bg-[#F2D46F] text-[#633B29] font-black text-sm px-3 py-1.5 rounded-full shadow-2xs">
                  From ₹70
                </div>
              </div>
            </div>

            {/* Decorative background sunburst doodle */}
            <div className="absolute -top-6 -right-6 text-[#F2D46F] -z-10 hidden sm:block">
              <SparkleDoodle className="w-12 h-12 text-[#F2D46F]" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

