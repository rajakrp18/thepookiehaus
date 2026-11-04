import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ProductCard } from "../shop/ProductCard";
import { SparkleDoodle, HeartDoodle } from "../decorative/BakeryDoodles";
import { PRODUCTS } from "@/data/products";

export const Bestsellers: React.FC = () => {
  // Grab the 4 iconic bestsellers matching the mockup
  const bestsellers = [
    PRODUCTS.find((p) => p.id === "cookie-classic-melt") || PRODUCTS[0],
    PRODUCTS.find((p) => p.id === "brownie-fudgy-chip") || PRODUCTS[5],
    PRODUCTS.find((p) => p.id === "tres-cookie-cream-cup") || PRODUCTS[10],
    PRODUCTS.find((p) => p.id === "cheesecake-classic-caramel") || PRODUCTS[11],
  ];

  return (
    <section id="bestsellers" className="py-14 sm:py-20 bg-[#FFFDF9] scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading matching Image 1: "- Made to make you smile -" */}
        <div className="text-center max-w-2xl mx-auto mb-12 relative">
          <div className="flex items-center justify-center gap-2 mb-2">
            <span className="text-[#F2D46F] text-2xl font-bold">~</span>
            <SparkleDoodle className="w-5 h-5 text-[#F2D46F]" />
            <h2
              className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#633B29] tracking-tight"
              style={{ fontFamily: "var(--font-fraunces), serif" }}
            >
              Made to make you smile
            </h2>
            <SparkleDoodle className="w-5 h-5 text-[#F2D46F]" />
            <span className="text-[#F2D46F] text-2xl font-bold">~</span>
          </div>

          <p className="text-sm sm:text-base text-[#633B29]/75 font-normal mt-2">
            The treats our Newtown regulars can&apos;t stop ordering. Freshly prepared, decadently rich.
          </p>

          {/* Hand drawn heart on side */}
          <div className="hidden sm:block absolute -right-6 top-0 text-[#DDA18A]">
            <HeartDoodle className="w-7 h-7 text-[#DDA18A]" />
          </div>
        </div>

        {/* 4 Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-6">
          {bestsellers.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        {/* View Full Menu Link */}
        <div className="text-center mt-12">
          <Link
            href="/shop"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#FFF8E9] hover:bg-[#F2D46F]/40 border border-[#633B29]/20 text-[#633B29] text-sm font-bold shadow-2xs transition-all duration-200 group"
          >
            <span>Explore all 20+ fresh bakery items</span>
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </section>
  );
};

