import React from "react";
import { Star, Quote, CheckCircle } from "lucide-react";
import { TESTIMONIALS } from "@/data/products";
import { HeartDoodle } from "../decorative/BakeryDoodles";

export const Testimonials: React.FC = () => {
  return (
    <section className="py-16 sm:py-24 bg-[#FFF8E9]/60 border-t border-[#633B29]/10 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <div className="inline-flex items-center gap-1 text-[#DDA18A] mb-2 font-bold text-xs uppercase tracking-wider">
            <HeartDoodle className="w-4 h-4 text-[#DDA18A]" />
            <span>Community Love</span>
          </div>
          <h2
            className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#633B29] tracking-tight"
            style={{ fontFamily: "var(--font-fraunces), serif" }}
          >
            What Newtown says about us
          </h2>
          <p className="text-sm sm:text-base text-[#633B29]/75 mt-2">
            Real feedback from dessert lovers, Instagram visitors, and local neighbours in Newtown, Kolkata.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {TESTIMONIALS.map((review) => (
            <div
              key={review.id}
              className="bg-[#FFFDF9] rounded-3xl p-6 sm:p-8 border border-[#633B29]/10 shadow-xs hover:shadow-md transition-shadow relative flex flex-col justify-between"
            >
              <div>
                {/* Header: Stars & Tag */}
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-1 text-amber-500">
                    {[...Array(review.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-current" />
                    ))}
                  </div>
                  {review.tag && (
                    <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-[#F2D46F]/40 text-[#633B29] border border-[#633B29]/10">
                      {review.tag}
                    </span>
                  )}
                </div>

                {/* Review Text */}
                <p className="text-sm sm:text-base text-[#633B29]/85 leading-relaxed font-sans italic">
                  &ldquo;{review.comment}&rdquo;
                </p>
              </div>

              {/* Author Footer */}
              <div className="flex items-center justify-between pt-6 mt-6 border-t border-[#633B29]/10">
                <div>
                  <h4 className="font-serif font-bold text-sm text-[#633B29]">
                    {review.name}
                  </h4>
                  <p className="text-xs text-[#633B29]/60">{review.area}</p>
                </div>
                <div className="flex items-center gap-1 text-emerald-700 text-xs font-semibold">
                  <CheckCircle className="w-3.5 h-3.5" />
                  <span>Verified Guest</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

