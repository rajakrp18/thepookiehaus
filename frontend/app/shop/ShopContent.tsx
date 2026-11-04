"use client";

import React, { useState, useMemo } from "react";
import { useSearchParams } from "next/navigation";
import { Search, SlidersHorizontal, Sparkles } from "lucide-react";
import { PRODUCTS, CATEGORIES } from "@/data/products";
import { ProductCard } from "@/components/shop/ProductCard";

export function ShopContent() {
  const searchParams = useSearchParams();
  const initialCategory = searchParams.get("category") || "all";

  const [selectedCategory, setSelectedCategory] = useState<string>(initialCategory);
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState<"featured" | "price-asc" | "price-desc" | "rating">("featured");
  const [onlyEggless, setOnlyEggless] = useState(false);

  // Filter and sort products
  const filteredProducts = useMemo(() => {
    return PRODUCTS.filter((item) => {
      // Category filter
      if (selectedCategory !== "all" && item.category !== selectedCategory) {
        return false;
      }
      // Eggless filter
      if (onlyEggless && !item.isEggless) {
        return false;
      }
      // Search query
      if (searchQuery.trim()) {
        const query = searchQuery.toLowerCase();
        const matchesName = item.name.toLowerCase().includes(query);
        const matchesDesc = item.description.toLowerCase().includes(query);
        const matchesCat = item.categoryName.toLowerCase().includes(query);
        if (!matchesName && !matchesDesc && !matchesCat) return false;
      }
      return true;
    }).sort((a, b) => {
      if (sortBy === "price-asc") return a.price - b.price;
      if (sortBy === "price-desc") return b.price - a.price;
      if (sortBy === "rating") return (b.rating || 0) - (a.rating || 0);
      // Default: featured/bestseller first
      if (a.isBestseller && !b.isBestseller) return -1;
      if (!a.isBestseller && b.isBestseller) return 1;
      return 0;
    });
  }, [selectedCategory, searchQuery, sortBy, onlyEggless]);

  return (
    <div className="py-10 sm:py-16 bg-[#FFFDF9]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Page Header */}
        <div className="text-center max-w-2xl mx-auto mb-10">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FFF8E9] border border-[#633B29]/15 text-[#633B29] text-xs font-bold mb-3">
            <Sparkles className="w-3.5 h-3.5 text-[#F2D46F]" />
            <span>Freshly Baked in Newtown</span>
          </div>
          <h1
            className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#633B29] tracking-tight"
            style={{ fontFamily: "var(--font-fraunces), serif" }}
          >
            Our Dessert Boutique
          </h1>
          <p className="text-sm sm:text-base text-[#633B29]/75 mt-2">
            Explore our complete handcrafted menu. All desserts are prepared daily using real butter and premium chocolate.
          </p>
        </div>

        {/* Filter & Controls Toolbar */}
        <div className="space-y-4 mb-8">
          {/* Search & Sort Row */}
          <div className="flex flex-col sm:flex-row items-center gap-3">
            {/* Search Input */}
            <div className="relative flex-1 w-full">
              <Search className="w-4 h-4 text-[#633B29]/50 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search cookies, brownies, cheesecakes, thecha..."
                className="w-full pl-10 pr-4 py-2.5 rounded-full bg-[#FFF8E9] border border-[#633B29]/15 text-sm text-[#633B29] placeholder:text-[#633B29]/40 focus:outline-none focus:border-[#633B29]"
              />
            </div>

            {/* Sort Dropdown */}
            <div className="flex items-center gap-2 w-full sm:w-auto shrink-0 justify-between sm:justify-start">
              <div className="flex items-center gap-1 text-xs font-bold text-[#633B29]">
                <SlidersHorizontal className="w-3.5 h-3.5" />
                <span>Sort by:</span>
              </div>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as any)}
                className="px-3 py-2 rounded-xl bg-[#FFF8E9] border border-[#633B29]/15 text-xs font-bold text-[#633B29] focus:outline-none"
              >
                <option value="featured">Featured & Bestsellers</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="rating">Top Rated</option>
              </select>

              {/* Eggless toggle */}
              <button
                type="button"
                onClick={() => setOnlyEggless(!onlyEggless)}
                className={`px-3 py-2 rounded-xl text-xs font-bold border transition-colors flex items-center gap-1.5 ${
                  onlyEggless
                    ? "bg-[#633B29] text-[#FFF8E9] border-[#633B29]"
                    : "bg-[#FFF8E9] text-[#633B29] border-[#633B29]/15 hover:bg-[#F2D46F]/30"
                }`}
              >
                <span className="w-2 h-2 rounded-full bg-emerald-500" />
                <span>Eggless Only</span>
              </button>
            </div>
          </div>

          {/* Category Tabs */}
          <div className="flex items-center gap-2 overflow-x-auto pb-2 no-scrollbar">
            <button
              onClick={() => setSelectedCategory("all")}
              className={`px-4 py-2 rounded-full text-xs font-bold whitespace-nowrap transition-all ${
                selectedCategory === "all"
                  ? "bg-[#633B29] text-[#FFF8E9] shadow-xs"
                  : "bg-[#FFF8E9] text-[#633B29]/80 hover:bg-[#F2D46F]/40 border border-[#633B29]/10"
              }`}
            >
              All Items ({PRODUCTS.length})
            </button>
            {CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.slug)}
                className={`px-4 py-2 rounded-full text-xs font-bold whitespace-nowrap transition-all ${
                  selectedCategory === cat.slug
                    ? "bg-[#633B29] text-[#FFF8E9] shadow-xs"
                    : "bg-[#FFF8E9] text-[#633B29]/80 hover:bg-[#F2D46F]/40 border border-[#633B29]/10"
                }`}
              >
                {cat.name}
              </button>
            ))}
          </div>
        </div>

        {/* Product Grid */}
        {filteredProducts.length === 0 ? (
          <div className="py-20 text-center bg-[#FFF8E9]/50 rounded-3xl border border-[#633B29]/10">
            <p className="text-base font-serif font-bold text-[#633B29]">
              No desserts found matching your criteria.
            </p>
            <p className="text-xs text-[#633B29]/70 mt-1">
              Try searching for something else or clearing filters.
            </p>
            <button
              onClick={() => {
                setSelectedCategory("all");
                setSearchQuery("");
                setOnlyEggless(false);
              }}
              className="mt-4 px-4 py-2 rounded-full bg-[#F2D46F] text-[#633B29] text-xs font-bold"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

