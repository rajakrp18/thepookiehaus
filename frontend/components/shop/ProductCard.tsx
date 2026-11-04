"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Heart, ShoppingBag, Star, Check } from "lucide-react";
import { Product } from "@/types";
import { formatPrice } from "@/lib/utils";
import { useCartStore } from "@/store/useCartStore";
import { CustomizerModal } from "./CustomizerModal";

interface ProductCardProps {
  product: Product;
  onOpenQuickView?: (product: Product) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const [isLiked, setIsLiked] = useState(false);
  const [isCustomizing, setIsCustomizing] = useState(false);
  const [addedAnimation, setAddedAnimation] = useState(false);
  const addItem = useCartStore((state) => state.addItem);

  const hasOptions =
    (product.addons && product.addons.length > 0) ||
    (product.variants && product.variants.length > 0) ||
    (product.sweetnessLevels && product.sweetnessLevels.length > 0);

  const handleAction = () => {
    if (hasOptions) {
      setIsCustomizing(true);
    } else {
      addItem(product, 1);
      setAddedAnimation(true);
      setTimeout(() => setAddedAnimation(false), 1500);
    }
  };

  return (
    <>
      <div className="group relative bg-[#FFFDF9] rounded-3xl border border-[#633B29]/10 p-3 sm:p-4 shadow-sm hover:shadow-md transition-all duration-300 flex flex-col justify-between">
        {/* Top Product Image Container */}
        <div className="relative aspect-square w-full rounded-2xl overflow-hidden bg-[#FFF8E9] mb-3.5">
          <Image
            src={product.images[0]}
            alt={product.name}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
            className="object-cover group-hover:scale-105 transition-transform duration-500"
          />

          {/* Badges on Top */}
          <div className="absolute top-3 left-3 flex flex-col gap-1 z-10">
            {product.isBestseller && (
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#F2D46F] text-[#633B29] text-[11px] font-black shadow-xs">
                <Star className="w-3 h-3 fill-current" />
                <span>Bestseller</span>
              </span>
            )}
            {product.badge && !product.isBestseller && (
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#DDA18A] text-white text-[11px] font-bold shadow-xs">
                <span>{product.badge}</span>
              </span>
            )}
          </div>

          {/* Wishlist Heart Button */}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setIsLiked(!isLiked);
            }}
            className="absolute top-3 right-3 p-2 rounded-full bg-white/80 hover:bg-white text-[#633B29] transition-all shadow-xs cursor-pointer z-10"
            aria-label="Save to favorites"
          >
            <Heart
              className={`w-4 h-4 transition-colors ${isLiked ? "fill-rose-500 text-rose-500" : "text-[#633B29]"
                }`}
            />
          </button>
        </div>

        {/* Product Details */}
        <div className="flex-1 flex flex-col justify-between">
          <div>
            <h3 className="font-serif font-bold text-base sm:text-lg text-[#633B29] line-clamp-1 group-hover:text-[#402317] transition-colors">
              {product.name}
            </h3>

            <p className="text-xs text-[#633B29]/70 line-clamp-2 mt-1 leading-relaxed">
              {product.description}
            </p>
          </div>

          {/* Price and Add to Cart Section */}
          <div className="mt-4 pt-2">
            <div className="flex items-baseline gap-2 mb-3">
              <span className="text-xl sm:text-2xl font-black text-[#633B29]">
                {formatPrice(product.price)}
              </span>
              {product.originalPrice && (
                <span className="text-xs text-[#633B29]/50 line-through">
                  {formatPrice(product.originalPrice)}
                </span>
              )}
            </div>

            {/* Add to Cart button matching exact image mockup */}
            <button
              type="button"
              onClick={handleAction}
              className={`w-full py-2.5 sm:py-3 px-4 rounded-full font-bold text-xs sm:text-sm flex items-center justify-center gap-2 transition-all duration-200 cursor-pointer shadow-xs ${addedAnimation
                ? "bg-emerald-600 text-white"
                : "bg-[#633B29] hover:bg-[#402317] text-[#FFF8E9] hover:shadow-md"
                }`}
            >
              {addedAnimation ? (
                <>
                  <Check className="w-4 h-4 stroke-[3]" />
                  <span>Added!</span>
                </>
              ) : (
                <>
                  <ShoppingBag className="w-4 h-4" />
                  <span>{hasOptions ? "Customize & Add" : "Add to cart"}</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Modal for options/customization */}
      <CustomizerModal
        product={product}
        isOpen={isCustomizing}
        onClose={() => setIsCustomizing(false)}
      />
    </>
  );
};

