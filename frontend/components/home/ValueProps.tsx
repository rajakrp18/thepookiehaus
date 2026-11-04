import React from "react";
import { Leaf, Award, Bike } from "lucide-react";
import { WhiskBowlDoodle } from "../decorative/BakeryDoodles";

export const ValueProps: React.FC = () => {
  return (
    <section className="bg-[#F2D46F] text-[#633B29] py-12 md:py-16 border-y-2 border-[#633B29]/10 relative overflow-hidden">
      {/* Background soft polka dots / texture */}
      <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#633B29_1px,transparent_1px)] [background-size:16px_16px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-8 lg:gap-12">
          {/* Left: Whisk Bowl Doodle & Heading */}
          <div className="flex items-center gap-5 text-center lg:text-left">
            <div className="shrink-0">
              <WhiskBowlDoodle className="w-16 h-16 sm:w-20 sm:h-20 text-[#633B29]" />
            </div>
            <div>
              <h3
                className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-[#633B29] flex items-center gap-2 justify-center lg:justify-start"
                style={{ fontFamily: "var(--font-fraunces), serif" }}
              >
                <span>Baked fresh. Packed with love.</span>
                <span className="text-xl sm:text-2xl">♡</span>
              </h3>
              <p className="text-xs sm:text-sm text-[#633B29]/80 font-medium mt-1">
                Small-batch handcrafted goodness made with real butter, Belgian cocoa & heartfelt warmth.
              </p>
            </div>
          </div>

          {/* Right: 3 Pillars matching image 1 */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-8 w-full lg:w-auto">
            {/* Feature 1 */}
            <div className="flex flex-col items-center text-center p-3 rounded-2xl bg-[#FFF8E9]/60 border border-[#633B29]/10">
              <div className="w-12 h-12 rounded-full bg-[#FFF8E9] flex items-center justify-center text-[#633B29] mb-2 shadow-2xs">
                <Leaf className="w-6 h-6 stroke-[2]" />
              </div>
              <span className="font-serif font-bold text-sm text-[#633B29]">
                Homemade Goodness
              </span>
              <span className="text-[11px] text-[#633B29]/75 mt-0.5">
                Authentic small batches
              </span>
            </div>

            {/* Feature 2 */}
            <div className="flex flex-col items-center text-center p-3 rounded-2xl bg-[#FFF8E9]/60 border border-[#633B29]/10">
              <div className="w-12 h-12 rounded-full bg-[#FFF8E9] flex items-center justify-center text-[#633B29] mb-2 shadow-2xs">
                <Award className="w-6 h-6 stroke-[2]" />
              </div>
              <span className="font-serif font-bold text-sm text-[#633B29]">
                Premium Ingredients
              </span>
              <span className="text-[11px] text-[#633B29]/75 mt-0.5">
                Fine butter & Belgian cocoa
              </span>
            </div>

            {/* Feature 3 */}
            <div className="flex flex-col items-center text-center p-3 rounded-2xl bg-[#FFF8E9]/60 border border-[#633B29]/10">
              <div className="w-12 h-12 rounded-full bg-[#FFF8E9] flex items-center justify-center text-[#633B29] mb-2 shadow-2xs">
                <Bike className="w-6 h-6 stroke-[2]" />
              </div>
              <span className="font-serif font-bold text-sm text-[#633B29]">
                Delivery in Newtown
              </span>
              <span className="text-[11px] text-[#633B29]/75 mt-0.5">
                Quick, warm & fresh
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

