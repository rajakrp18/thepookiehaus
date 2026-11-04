"use client";

import React, { useState } from "react";
import Image from "next/image";
import { X, Plus, Minus, Check, ShoppingBag, Sparkles } from "lucide-react";
import { Product, ProductAddon } from "@/types";
import { formatPrice } from "@/lib/utils";
import { useCartStore } from "@/store/useCartStore";

interface CustomizerModalProps {
  product: Product | null;
  isOpen: boolean;
  onClose: () => void;
}

export const CustomizerModal: React.FC<CustomizerModalProps> = ({
  product,
  isOpen,
  onClose,
}) => {
  const addItem = useCartStore((state) => state.addItem);

  const [quantity, setQuantity] = useState(1);
  const [selectedSweetness, setSelectedSweetness] = useState<string>("Regular Sweetness");
  const [selectedVariantId, setSelectedVariantId] = useState<string>("");
  const [selectedAddons, setSelectedAddons] = useState<ProductAddon[]>([]);
  const [specialInstructions, setSpecialInstructions] = useState("");

  if (!isOpen || !product) return null;

  // Initialize or calculate price
  let basePrice = product.price;
  if (selectedVariantId && product.variants) {
    const v = product.variants.find((v) => v.id === selectedVariantId);
    if (v) basePrice = v.price;
  }
  const addonsTotal = selectedAddons.reduce((sum, a) => sum + a.price, 0);
  const unitPrice = basePrice + addonsTotal;
  const totalPrice = unitPrice * quantity;

  const handleToggleAddon = (addon: ProductAddon) => {
    if (selectedAddons.some((a) => a.id === addon.id)) {
      setSelectedAddons(selectedAddons.filter((a) => a.id !== addon.id));
    } else {
      setSelectedAddons([...selectedAddons, addon]);
    }
  };

  const handleAddToCart = () => {
    addItem(product, quantity, {
      sweetness: selectedSweetness,
      variantId: selectedVariantId || undefined,
      variantName: product.variants?.find((v) => v.id === selectedVariantId)?.name,
      selectedAddons: selectedAddons.length > 0 ? selectedAddons : undefined,
      specialInstructions: specialInstructions.trim() || undefined,
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs animate-fadeIn">
      <div className="relative w-full max-w-lg bg-[#FFFDF9] rounded-3xl shadow-2xl border border-[#633B29]/15 overflow-hidden max-h-[90vh] flex flex-col">
        {/* Modal Header */}
        <div className="relative h-48 sm:h-56 w-full bg-[#FFF8E9] shrink-0">
          <Image
            src={product.images[0]}
            alt={product.name}
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#FFFDF9] via-transparent to-black/20" />

          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 rounded-full bg-white/80 hover:bg-white text-[#633B29] transition-all shadow-md cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Product Badge */}
          {product.badge && (
            <div className="absolute top-4 left-4 px-3 py-1 rounded-full bg-[#F2D46F] text-[#633B29] text-xs font-black shadow-xs">
              {product.badge}
            </div>
          )}
        </div>

        {/* Modal Body / Scrollable Area */}
        <div className="p-6 overflow-y-auto space-y-6">
          <div>
            <h3
              className="text-2xl font-bold text-[#633B29] font-serif"
              style={{ fontFamily: "var(--font-fraunces), serif" }}
            >
              {product.name}
            </h3>
            <p className="text-sm text-[#633B29]/80 mt-1">{product.description}</p>
            <div className="flex items-center gap-2 mt-2">
              <span className="text-xl font-black text-[#633B29]">
                {formatPrice(unitPrice)}
              </span>
              {product.servingSize && (
                <span className="text-xs text-[#633B29]/60 font-medium bg-[#FFF8E9] px-2.5 py-1 rounded-full border border-[#633B29]/10">
                  {product.servingSize}
                </span>
              )}
            </div>
          </div>

          {/* Bundle / Variant Selector (e.g. Any 3 @ ₹149, Box of 4) */}
          {product.variants && product.variants.length > 0 && (
            <div className="space-y-2.5">
              <label className="text-xs font-bold uppercase tracking-wider text-[#633B29]">
                Choose Quantity / Bundle
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {product.variants.map((v) => {
                  const isSelected = selectedVariantId === v.id || (!selectedVariantId && v.price === product.price);
                  return (
                    <button
                      key={v.id}
                      type="button"
                      onClick={() => setSelectedVariantId(v.id)}
                      className={`flex items-center justify-between p-3 rounded-xl border text-left text-xs font-bold transition-all ${isSelected
                        ? "bg-[#F2D46F]/30 border-[#633B29] text-[#633B29]"
                        : "bg-[#FFF8E9] border-[#633B29]/15 text-[#633B29]/80 hover:border-[#633B29]/40"
                        }`}
                    >
                      <span>{v.name}</span>
                      <span>{formatPrice(v.price)}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Sweetness Preference */}
          {product.sweetnessLevels && product.sweetnessLevels.length > 0 && (
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-wider text-[#633B29]">
                Sweetness Preference
              </label>
              <div className="flex flex-wrap gap-2">
                {product.sweetnessLevels.map((level) => (
                  <button
                    key={level}
                    type="button"
                    onClick={() => setSelectedSweetness(level)}
                    className={`px-3.5 py-2 rounded-xl text-xs font-bold border transition-all ${selectedSweetness === level
                      ? "bg-[#633B29] text-[#FFF8E9] border-[#633B29]"
                      : "bg-[#FFF8E9] text-[#633B29] border-[#633B29]/15 hover:border-[#633B29]/40"
                      }`}
                  >
                    {level}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Add-on Toppings (Ice cream scoop, chocolate drizzle) */}
          {product.addons && product.addons.length > 0 && (
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <label className="text-xs font-bold uppercase tracking-wider text-[#633B29]">
                  Delightful Add-Ons
                </label>
                <span className="text-[11px] text-[#DDA18A] font-bold">Optional</span>
              </div>
              <div className="space-y-2">
                {product.addons.map((addon) => {
                  const isChecked = selectedAddons.some((a) => a.id === addon.id);
                  return (
                    <button
                      key={addon.id}
                      type="button"
                      onClick={() => handleToggleAddon(addon)}
                      className={`w-full flex items-center justify-between p-3 rounded-xl border text-xs font-bold transition-all ${isChecked
                        ? "bg-[#FFF8E9] border-[#633B29] text-[#633B29]"
                        : "bg-white border-[#633B29]/15 text-[#633B29]/80 hover:border-[#633B29]/40"
                        }`}
                    >
                      <div className="flex items-center gap-2.5">
                        <div
                          className={`w-4 h-4 rounded-md border flex items-center justify-center ${isChecked
                            ? "bg-[#633B29] border-[#633B29] text-white"
                            : "border-[#633B29]/30"
                            }`}
                        >
                          {isChecked && <Check className="w-3 h-3 stroke-[3]" />}
                        </div>
                        <span>{addon.name}</span>
                      </div>
                      <span className="text-[#633B29]">+{formatPrice(addon.price)}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Baking notes or special instructions */}
          <div className="space-y-1.5">
            <label className="text-xs font-bold uppercase tracking-wider text-[#633B29]">
              Special Requests or Message
            </label>
            <input
              type="text"
              value={specialInstructions}
              onChange={(e) => setSpecialInstructions(e.target.value)}
              placeholder="e.g. Extra warm if possible, birthday candle..."
              className="w-full text-xs p-3 rounded-xl bg-[#FFF8E9] border border-[#633B29]/15 text-[#633B29] focus:outline-none focus:border-[#633B29]"
            />
          </div>
        </div>

        {/* Modal Footer with Quantity and Add Button */}
        <div className="p-4 sm:p-6 bg-[#FFF8E9] border-t border-[#633B29]/10 flex items-center justify-between gap-4 shrink-0">
          {/* Quantity Controls */}
          <div className="flex items-center bg-white rounded-full border border-[#633B29]/20 p-1 shadow-2xs">
            <button
              type="button"
              onClick={() => setQuantity(Math.max(1, quantity - 1))}
              className="w-8 h-8 rounded-full flex items-center justify-center text-[#633B29] hover:bg-[#F2D46F]/40 transition-colors cursor-pointer"
            >
              <Minus className="w-3.5 h-3.5" />
            </button>
            <span className="w-8 text-center text-sm font-black text-[#633B29]">
              {quantity}
            </span>
            <button
              type="button"
              onClick={() => setQuantity(quantity + 1)}
              className="w-8 h-8 rounded-full flex items-center justify-center text-[#633B29] hover:bg-[#F2D46F]/40 transition-colors cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Add to Cart CTA */}
          <button
            type="button"
            onClick={handleAddToCart}
            className="flex-1 inline-flex items-center justify-center gap-2 py-3.5 px-6 rounded-full bg-[#633B29] hover:bg-[#402317] text-[#FFF8E9] font-bold text-sm shadow-md transition-all cursor-pointer"
          >
            <ShoppingBag className="w-4 h-4" />
            <span>Add to Cart • {formatPrice(totalPrice)}</span>
          </button>
        </div>
      </div>
    </div>
  );
};

