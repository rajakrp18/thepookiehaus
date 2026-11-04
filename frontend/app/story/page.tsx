import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Sparkles, Heart, CheckCircle2, ShoppingBag } from "lucide-react";
import { WhiskBowlDoodle, SparkleDoodle } from "@/components/decorative/BakeryDoodles";

export const metadata = {
  title: "Our Story | The Pookie Haus",
  description: "Learn about The Pookie Haus - our homemade dessert philosophy and passion for small-batch baking in Newtown, Kolkata.",
};

export default function StoryPage() {
  return (
    <div className="py-12 sm:py-20 bg-[#FFFDF9]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Header */}
        <div className="text-center space-y-4">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#FFF8E9] border border-[#633B29]/15 text-[#633B29] text-xs font-bold">
            <Sparkles className="w-3.5 h-3.5 text-[#F2D46F]" />
            <span>Behind The Oven</span>
          </div>

          <h1
            className="text-4xl sm:text-5xl font-bold text-[#633B29] tracking-tight"
            style={{ fontFamily: "var(--font-fraunces), serif" }}
          >
            A Little Spot for Big Cravings
          </h1>

          <p className="text-base sm:text-lg text-[#633B29]/80 font-normal max-w-2xl mx-auto leading-relaxed">
            How a passion for thick gooey cookies and authentic homemade treats grew into Newtown&apos;s favourite dessert destination.
          </p>
        </div>

        {/* Feature Image with Arched frame */}
        <div className="relative aspect-[16/9] rounded-[36px] overflow-hidden shadow-xl border-4 border-[#FFF8E9]">
          <Image
            src="https://images.unsplash.com/photo-1558961363-fa8fdf82db35?auto=format&fit=crop&w=1200&q=85"
            alt="The Pookie Haus Baking Kitchen"
            fill
            className="object-cover"
          />
        </div>

        {/* Story Text */}
        <div className="prose prose-amber max-w-none space-y-6 text-[#633B29]/85 text-base sm:text-lg leading-relaxed">
          <p>
            Welcome to <strong>The Pookie Haus</strong>. If you&apos;ve ever craved a cookie that is crispy and golden on the rim, yet molten, soft, and bursting with rich chocolate on the inside, you understand why we exist.
          </p>
          <p>
            Operating out of Newtown, Kolkata, our bakery was founded on the belief that everyday moments deserve genuine celebration. We felt Kolkata was missing that intimate, boutique bakery touch — where desserts aren&apos;t sitting in a cold commercial display for days, but are baked fresh in small batches every morning.
          </p>

          <div className="my-8 p-6 sm:p-8 rounded-3xl bg-[#FFF8E9] border border-[#633B29]/15 flex items-start gap-4">
            <WhiskBowlDoodle className="w-16 h-16 shrink-0 text-[#633B29]" />
            <div>
              <h3 className="font-serif font-bold text-lg sm:text-xl text-[#633B29]">
                Our Kitchen Promise
              </h3>
              <p className="text-xs sm:text-sm text-[#633B29]/80 mt-1 leading-relaxed">
                We never cut corners with cheap vegetable fat, artificial essences, or pre-mix powders. Every cookie, brownie and Tres Leches cake is baked using real dairy butter, whole farm milk, and high-percentage Belgian cocoa.
              </p>
            </div>
          </div>

          <h3
            className="text-2xl sm:text-3xl font-bold text-[#633B29] pt-4"
            style={{ fontFamily: "var(--font-fraunces), serif" }}
          >
            What makes our bake special?
          </h3>
          <ul className="space-y-3 list-none pl-0 text-sm sm:text-base">
            <li className="flex items-center gap-2.5">
              <CheckCircle2 className="w-5 h-5 text-emerald-700 shrink-0" />
              <span><strong>NY-Style Dough Rest:</strong> Our cookie dough is chilled for 24 hours to develop rich caramel and brown-butter notes before baking.</span>
            </li>
            <li className="flex items-center gap-2.5">
              <CheckCircle2 className="w-5 h-5 text-emerald-700 shrink-0" />
              <span><strong>100% Eggless Options:</strong> Crafted with innovative techniques so vegetarians enjoy the same luscious, fudgy textures without compromise.</span>
            </li>
            <li className="flex items-center gap-2.5">
              <CheckCircle2 className="w-5 h-5 text-emerald-700 shrink-0" />
              <span><strong>Newtown Doorstep Delivery:</strong> Packed warm with insulated food-safe liners so that the cookies stay fresh and molten.</span>
            </li>
          </ul>
        </div>

        {/* CTA */}
        <div className="text-center pt-6">
          <Link
            href="/shop"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-[#633B29] text-[#FFF8E9] font-bold text-sm sm:text-base shadow-md hover:bg-[#402317] transition-all"
          >
            <ShoppingBag className="w-4 h-4" />
            <span>Taste the Happiness • Explore Menu</span>
          </Link>
        </div>
      </div>
    </div>
  );
}

