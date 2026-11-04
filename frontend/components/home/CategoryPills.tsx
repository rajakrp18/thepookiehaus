import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ChevronRight } from "lucide-react";
import { CATEGORIES } from "@/data/products";

export const CategoryPills: React.FC = () => {
  return (
    <section className="py-6 bg-[#FFFDF9]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-3.5 overflow-x-auto pb-4 pt-1 no-scrollbar sm:grid sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-6 sm:overflow-visible">
          {CATEGORIES.map((cat) => (
            <Link
              key={cat.id}
              href={`/shop?category=${cat.slug}`}
              className="group flex-shrink-0 flex items-center gap-3 px-3.5 py-2.5 rounded-2xl bg-[#FFF8E9] hover:bg-[#F2D46F]/40 border border-[#633B29]/10 shadow-2xs hover:shadow-xs transition-all duration-200"
            >
              {/* Circular product preview */}
              <div className="relative w-11 h-11 rounded-full overflow-hidden shrink-0 border border-[#633B29]/15 shadow-2xs">
                <Image
                  src={cat.image}
                  alt={cat.name}
                  fill
                  sizes="48px"
                  className="object-cover group-hover:scale-110 transition-transform duration-300"
                />
              </div>

              {/* Category Name & arrow */}
              <div className="flex items-center gap-1 min-w-0 pr-1">
                <span className="text-xs sm:text-sm font-bold text-[#633B29] whitespace-nowrap group-hover:text-[#402317]">
                  {cat.name}
                </span>
                <ChevronRight className="w-3.5 h-3.5 text-[#633B29]/60 group-hover:translate-x-0.5 group-hover:text-[#633B29] transition-all" />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

