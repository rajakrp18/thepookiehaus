"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { X, Trash2, Plus, Minus, ShoppingBag, MessageCircle, ArrowRight, Tag, Bike, Store } from "lucide-react";
import { useCartStore } from "@/store/useCartStore";
import { formatPrice } from "@/lib/utils";

export const CartDrawer: React.FC = () => {
  const {
    items,
    isCartOpen,
    closeCart,
    updateQuantity,
    removeItem,
    deliveryType,
    setDeliveryType,
    getSubtotal,
    getDeliveryFee,
    getDiscount,
    getTotal,
    appliedCoupon,
    applyCoupon,
    removeCoupon,
    couponError,
  } = useCartStore();

  const [couponInput, setCouponInput] = useState("");

  if (!isCartOpen) return null;

  const subtotal = getSubtotal();
  const deliveryFee = getDeliveryFee();
  const discount = getDiscount();
  const total = getTotal();

  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    if (couponInput.trim()) {
      applyCoupon(couponInput);
    }
  };

  // Pre-generate WhatsApp Order Link
  const orderItemsSummary = items
    .map(
      (item) =>
        `• ${item.quantity}x ${item.product.name} ${item.customization?.variantName ? `(${item.customization.variantName})` : ""
        } ${item.customization?.sweetness ? `[${item.customization.sweetness}]` : ""
        } - ${formatPrice(item.itemTotal)}`
    )
    .join("%0A");

  const whatsappMessage = `*NEW ORDER - THE POOKIE HAUS*%0A%0A*Items:*%0A${orderItemsSummary}%0A%0A*Fulfillment:* ${deliveryType === "delivery" ? "Delivery in Newtown" : "Store Pickup"
    }%0A*Subtotal:* ${formatPrice(subtotal)}%0A*Delivery:* ${deliveryFee === 0 ? "FREE" : formatPrice(deliveryFee)
    }%0A${discount > 0 ? `*Discount:* -${formatPrice(discount)}%0A` : ""}*Total:* ${formatPrice(
      total
    )}%0A%0APlease confirm my order!`;

  return (
    <div className="fixed inset-0 z-50 flex justify-end animate-fadeIn">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/50 backdrop-blur-xs transition-opacity"
        onClick={closeCart}
      />

      {/* Drawer */}
      <div className="relative w-full max-w-md bg-[#FFFDF9] h-full shadow-2xl flex flex-col z-10 border-l border-[#633B29]/15">
        {/* Drawer Header */}
        <div className="p-5 bg-[#FFF8E9] border-b border-[#633B29]/15 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <ShoppingBag className="w-5 h-5 text-[#633B29]" />
            <h3
              className="text-lg font-bold text-[#633B29] font-serif"
              style={{ fontFamily: "var(--font-fraunces), serif" }}
            >
              Your Sweet Bag
            </h3>
            <span className="text-xs px-2 py-0.5 rounded-full bg-[#F2D46F] text-[#633B29] font-black">
              {items.reduce((s, i) => s + i.quantity, 0)}
            </span>
          </div>

          <button
            onClick={closeCart}
            className="p-1.5 rounded-full hover:bg-[#633B29]/10 text-[#633B29] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Fulfillment Switch: Delivery vs Pickup */}
        <div className="p-4 bg-[#FFF8E9]/50 border-b border-[#633B29]/10">
          <div className="grid grid-cols-2 gap-2 p-1 bg-white rounded-2xl border border-[#633B29]/15">
            <button
              type="button"
              onClick={() => setDeliveryType("delivery")}
              className={`flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl text-xs font-bold transition-all ${deliveryType === "delivery"
                ? "bg-[#633B29] text-[#FFF8E9] shadow-xs"
                : "text-[#633B29]/70 hover:text-[#633B29]"
                }`}
            >
              <Bike className="w-3.5 h-3.5" />
              <span>Delivery</span>
            </button>
            <button
              type="button"
              onClick={() => setDeliveryType("pickup")}
              className={`flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl text-xs font-bold transition-all ${deliveryType === "pickup"
                ? "bg-[#633B29] text-[#FFF8E9] shadow-xs"
                : "text-[#633B29]/70 hover:text-[#633B29]"
                }`}
            >
              <Store className="w-3.5 h-3.5" />
              <span>Pickup</span>
            </button>
          </div>
          {deliveryType === "delivery" && subtotal > 0 && subtotal < 399 && (
            <p className="text-[11px] text-[#633B29]/70 text-center mt-2 font-medium">
              Add {formatPrice(399 - subtotal)} more for <strong>FREE Delivery in Newtown</strong>!
            </p>
          )}
          {deliveryType === "delivery" && subtotal >= 399 && (
            <p className="text-[11px] text-emerald-700 font-bold text-center mt-2">
              🎉 Congratulations! You have unlocked FREE Delivery in Newtown!
            </p>
          )}
        </div>

        {/* Cart Item List */}
        <div className="flex-1 overflow-y-auto p-4 space-y-3">
          {items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center p-6 space-y-4">
              <div className="w-16 h-16 rounded-full bg-[#FFF8E9] flex items-center justify-center text-[#633B29] border border-[#633B29]/15">
                <ShoppingBag className="w-8 h-8 opacity-60" />
              </div>
              <div>
                <h4 className="font-serif font-bold text-lg text-[#633B29]">Your bag is empty</h4>
                <p className="text-xs text-[#633B29]/70 mt-1">
                  Warm cookies and fresh desserts are waiting for you!
                </p>
              </div>
              <button
                onClick={closeCart}
                className="px-5 py-2.5 rounded-full bg-[#F2D46F] text-[#633B29] font-bold text-xs shadow-xs"
              >
                Browse Menu
              </button>
            </div>
          ) : (
            items.map((item) => (
              <div
                key={item.id}
                className="flex gap-3 p-3 rounded-2xl bg-white border border-[#633B29]/10 shadow-2xs"
              >
                <div className="relative w-16 h-16 rounded-xl overflow-hidden bg-[#FFF8E9] shrink-0 border border-[#633B29]/10">
                  <Image
                    src={item.product.images[0]}
                    alt={item.product.name}
                    fill
                    className="object-cover"
                  />
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-1">
                    <h5 className="font-serif font-bold text-xs sm:text-sm text-[#633B29] truncate">
                      {item.product.name}
                    </h5>
                    <button
                      onClick={() => removeItem(item.id)}
                      className="text-[#633B29]/40 hover:text-rose-500 transition-colors p-0.5"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  {/* Customizations summary */}
                  <div className="text-[11px] text-[#633B29]/70 space-y-0.5 my-1">
                    {item.customization?.variantName && (
                      <p className="font-semibold text-[#633B29]">
                        Size: {item.customization.variantName}
                      </p>
                    )}
                    {item.customization?.sweetness && (
                      <p>{item.customization.sweetness}</p>
                    )}
                    {item.customization?.selectedAddons && (
                      <p className="text-emerald-700">
                        + {item.customization.selectedAddons.map((a) => a.name).join(", ")}
                      </p>
                    )}
                  </div>

                  {/* Quantity and Price */}
                  <div className="flex items-center justify-between mt-2 pt-1 border-t border-[#633B29]/5">
                    <div className="flex items-center bg-[#FFF8E9] rounded-full border border-[#633B29]/15 px-1 py-0.5">
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        className="w-5 h-5 rounded-full flex items-center justify-center text-[#633B29] hover:bg-[#F2D46F]/40"
                      >
                        <Minus className="w-2.5 h-2.5" />
                      </button>
                      <span className="w-6 text-center text-xs font-black text-[#633B29]">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        className="w-5 h-5 rounded-full flex items-center justify-center text-[#633B29] hover:bg-[#F2D46F]/40"
                      >
                        <Plus className="w-2.5 h-2.5" />
                      </button>
                    </div>

                    <span className="font-black text-xs sm:text-sm text-[#633B29]">
                      {formatPrice(item.itemTotal)}
                    </span>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Drawer Footer */}
        {items.length > 0 && (
          <div className="p-4 bg-[#FFF8E9] border-t border-[#633B29]/15 space-y-3 shrink-0">
            {/* Coupon Code Section */}
            {appliedCoupon ? (
              <div className="flex items-center justify-between p-2.5 rounded-xl bg-emerald-50 border border-emerald-200 text-xs">
                <div className="flex items-center gap-1.5 text-emerald-800 font-bold">
                  <Tag className="w-3.5 h-3.5" />
                  <span>Coupon {appliedCoupon.code} applied!</span>
                </div>
                <button
                  onClick={removeCoupon}
                  className="text-xs text-rose-600 font-bold hover:underline"
                >
                  Remove
                </button>
              </div>
            ) : (
              <form onSubmit={handleApplyCoupon} className="flex gap-2">
                <input
                  type="text"
                  value={couponInput}
                  onChange={(e) => setCouponInput(e.target.value)}
                  placeholder="Coupon code (e.g. POOKIE10)"
                  className="flex-1 text-xs px-3 py-2 rounded-xl bg-white border border-[#633B29]/20 text-[#633B29] uppercase font-bold placeholder:normal-case placeholder:font-normal focus:outline-none focus:border-[#633B29]"
                />
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-[#633B29] text-[#FFF8E9] text-xs font-bold hover:bg-[#402317] transition-colors"
                >
                  Apply
                </button>
              </form>
            )}
            {couponError && (
              <p className="text-[11px] text-rose-600 font-semibold">{couponError}</p>
            )}

            {/* Bill Summary */}
            <div className="space-y-1.5 text-xs text-[#633B29]/80 pt-1">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span className="font-bold text-[#633B29]">{formatPrice(subtotal)}</span>
              </div>
              <div className="flex justify-between">
                <span>Delivery Charge</span>
                <span className="font-bold text-[#633B29]">
                  {deliveryFee === 0 ? (
                    <span className="text-emerald-700">FREE</span>
                  ) : (
                    formatPrice(deliveryFee)
                  )}
                </span>
              </div>
              {discount > 0 && (
                <div className="flex justify-between text-emerald-700 font-bold">
                  <span>Discount</span>
                  <span>-{formatPrice(discount)}</span>
                </div>
              )}
              <div className="flex justify-between text-sm sm:text-base font-black text-[#633B29] pt-2 border-t border-[#633B29]/10">
                <span>Grand Total</span>
                <span>{formatPrice(total)}</span>
              </div>
            </div>

            {/* Actions: Checkout & WhatsApp */}
            <div className="space-y-2 pt-2">
              <Link
                href="/checkout"
                onClick={closeCart}
                className="w-full flex items-center justify-center gap-2 py-3 rounded-full bg-[#633B29] hover:bg-[#402317] text-[#FFF8E9] font-bold text-sm shadow-md transition-all text-center"
              >
                <span>Proceed to Checkout</span>
                <ArrowRight className="w-4 h-4" />
              </Link>

              <a
                href={`https://wa.me/918777413037?text=${whatsappMessage}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-center gap-2 py-2.5 rounded-full bg-[#F2D46F] hover:bg-[#E5B63E] text-[#633B29] font-bold text-xs shadow-2xs transition-all text-center"
              >
                <MessageCircle className="w-3.5 h-3.5" />
                <span>Order via WhatsApp (Instant Reply)</span>
              </a>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

