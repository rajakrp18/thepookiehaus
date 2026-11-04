"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { Bike, Store, ShieldCheck, ArrowLeft, Check, Sparkles, CreditCard, Banknote } from "lucide-react";
import { useCartStore } from "@/store/useCartStore";
import { formatPrice } from "@/lib/utils";

export default function CheckoutPage() {
  const router = useRouter();
  const {
    items,
    deliveryType,
    setDeliveryType,
    getSubtotal,
    getDeliveryFee,
    getDiscount,
    getTotal,
    clearCart,
  } = useCartStore();

  const [paymentMethod] = useState<"cod">("cod"); // Only cash for now
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Form State
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    address: "",
    landmark: "",
    timeSlot: "asap",
    notes: "",
  });

  const subtotal = getSubtotal();
  const deliveryFee = getDeliveryFee();
  const discount = getDiscount();
  const total = getTotal();

  if (items.length === 0) {
    return (
      <div className="py-24 text-center max-w-md mx-auto px-4 space-y-4">
        <h2 className="font-serif font-bold text-2xl text-[#633B29]">Your cart is empty</h2>
        <p className="text-sm text-[#633B29]/70">
          Please add some delicious items from our menu before proceeding to checkout.
        </p>
        <Link
          href="/shop"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#633B29] text-[#FFF8E9] font-bold text-sm"
        >
          Browse Bakery Menu
        </Link>
      </div>
    );
  }

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate backend order creation & dispatch
    const fakeOrderId = "PH-" + Math.floor(100000 + Math.random() * 900000);

    setTimeout(() => {
      const orderPayload = {
        orderId: fakeOrderId,
        customer: formData,
        deliveryType,
        paymentMethod,
        total,
        items,
        createdAt: new Date().toISOString(),
      };

      // Store in browser storage for receipt and admin dashboard
      if (typeof window !== "undefined") {
        sessionStorage.setItem("pookie_last_order", JSON.stringify(orderPayload));

        // Append to orders list for Admin view (/admin)
        try {
          const existingOrders = JSON.parse(localStorage.getItem("pookie_all_orders") || "[]");
          const itemsSummary = items
            .map((i) => `${i.quantity}x ${i.product.name}${i.customization?.variantName ? ` (${i.customization.variantName})` : ""}`)
            .join(", ");

          const newAdminOrder = {
            id: fakeOrderId,
            customer: formData.name,
            phone: formData.phone,
            items: itemsSummary,
            total,
            status: "PREPARING",
            type: deliveryType.toUpperCase(),
            address: deliveryType === "pickup" ? "Shop 148, NKDA Market" : (formData.address || "Newtown, Kolkata"),
            time: "Just now",
          };

          localStorage.setItem("pookie_all_orders", JSON.stringify([newAdminOrder, ...existingOrders]));
        } catch (err) {
          console.error("Failed to store order in localStorage", err);
        }
      }
      clearCart();
      router.push(`/order-success?orderId=${fakeOrderId}`);
    }, 1200);
  };

  return (
    <div className="py-10 sm:py-16 bg-[#FFFDF9]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Back Link */}
        <div className="mb-6">
          <Link
            href="/shop"
            className="inline-flex items-center gap-2 text-xs font-bold text-[#633B29] hover:text-[#402317]"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Continue Shopping</span>
          </Link>
        </div>

        <h1
          className="text-3xl sm:text-4xl font-bold text-[#633B29] tracking-tight mb-8"
          style={{ fontFamily: "var(--font-fraunces), serif" }}
        >
          Checkout & Delivery
        </h1>

        <form onSubmit={handlePlaceOrder} className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Left Column: Customer & Delivery Details */}
          <div className="lg:col-span-7 space-y-6">
            {/* Fulfillment Selector */}
            <div className="bg-white rounded-3xl p-6 border border-[#633B29]/15 shadow-2xs space-y-4">
              <h3 className="font-serif font-bold text-lg text-[#633B29]">
                1. Fulfillment Option
              </h3>
              <div className="grid grid-cols-2 gap-3">
                {/* Delivery — disabled until further notice */}
                <div
                  className="p-4 rounded-2xl border flex flex-col items-center gap-2 opacity-40 cursor-not-allowed border-[#633B29]/15 text-[#633B29]/50 relative"
                  title="Home delivery coming soon"
                >
                  <Bike className="w-6 h-6" />
                  <span className="font-bold text-xs sm:text-sm">Delivery in Newtown</span>
                  <span className="text-[10px] text-[#633B29]/50 bg-[#F2D46F]/40 px-2 py-0.5 rounded-full font-semibold">Coming Soon</span>
                </div>

                {/* Pickup — only option */}
                <button
                  type="button"
                  onClick={() => setDeliveryType("pickup")}
                  className="p-4 rounded-2xl border flex flex-col items-center gap-2 transition-all bg-[#FFF8E9] border-[#633B29] text-[#633B29] shadow-xs"
                >
                  <Store className="w-6 h-6" />
                  <span className="font-bold text-xs sm:text-sm">Pickup at Shop 148</span>
                  <span className="text-[10px] text-[#633B29]/60">NKDA Market, Newtown</span>
                </button>
              </div>
              <p className="text-[11px] text-[#633B29]/60 flex items-center gap-1.5 pt-1">
                <Store className="w-3.5 h-3.5 shrink-0" />
                Walk-in & self-pickup only. Shop 148, NKDA Market, Newtown – 700156.
              </p>
            </div>

            {/* Customer Contact Details */}
            <div className="bg-white rounded-3xl p-6 border border-[#633B29]/15 shadow-2xs space-y-4">
              <h3 className="font-serif font-bold text-lg text-[#633B29]">
                2. Contact Details
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-xs font-bold text-[#633B29] uppercase">Full Name *</label>
                  <input
                    required
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="e.g. Swati Mukherjee"
                    className="w-full p-3 rounded-xl bg-[#FFF8E9] border border-[#633B29]/15 text-xs text-[#633B29] focus:outline-none focus:border-[#633B29]"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-bold text-[#633B29] uppercase">Phone (WhatsApp) *</label>
                  <input
                    required
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="e.g. 98301 23456"
                    className="w-full p-3 rounded-xl bg-[#FFF8E9] border border-[#633B29]/15 text-xs text-[#633B29] focus:outline-none focus:border-[#633B29]"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-[#633B29] uppercase">Email (Optional)</label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="For automated invoice & receipt"
                  className="w-full p-3 rounded-xl bg-[#FFF8E9] border border-[#633B29]/15 text-xs text-[#633B29] focus:outline-none focus:border-[#633B29]"
                />
              </div>

              {deliveryType === "delivery" && (
                <>
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-[#633B29] uppercase">
                      Newtown Delivery Address *
                    </label>
                    <textarea
                      required
                      rows={2}
                      value={formData.address}
                      onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                      placeholder="Flat/Tower number, Society / Complex name, Newtown, Kolkata..."
                      className="w-full p-3 rounded-xl bg-[#FFF8E9] border border-[#633B29]/15 text-xs text-[#633B29] focus:outline-none focus:border-[#633B29]"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-bold text-[#633B29] uppercase">Landmark</label>
                    <input
                      type="text"
                      value={formData.landmark}
                      onChange={(e) => setFormData({ ...formData, landmark: e.target.value })}
                      placeholder="e.g. Near Axis Mall, Beside City Centre 2, Eco Space..."
                      className="w-full p-3 rounded-xl bg-[#FFF8E9] border border-[#633B29]/15 text-xs text-[#633B29] focus:outline-none focus:border-[#633B29]"
                    />
                  </div>
                </>
              )}

              {/* Time Slot */}
              <div className="space-y-1 pt-1">
                <label className="text-xs font-bold text-[#633B29] uppercase">
                  Preferred Time Slot
                </label>
                <select
                  value={formData.timeSlot}
                  onChange={(e) => setFormData({ ...formData, timeSlot: e.target.value })}
                  className="w-full p-3 rounded-xl bg-[#FFF8E9] border border-[#633B29]/15 text-xs text-[#633B29] font-bold focus:outline-none"
                >
                  <option value="asap">Freshly Baked ASAP (35 - 50 mins)</option>
                  <option value="evening-4">Today Afternoon (4:00 PM – 6:00 PM)</option>
                  <option value="evening-7">Tonight Prime Craving (7:30 PM – 9:30 PM)</option>
                  <option value="night-10">Late Night Sweet Tooth (10:00 PM – 11:30 PM)</option>
                </select>
              </div>

              {/* Order Notes */}
              <div className="space-y-1">
                <label className="text-xs font-bold text-[#633B29] uppercase">
                  Notes for the Baker / Rider
                </label>
                <input
                  type="text"
                  value={formData.notes}
                  onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                  placeholder="e.g. Please ring doorbell twice, birthday gift tag..."
                  className="w-full p-3 rounded-xl bg-[#FFF8E9] border border-[#633B29]/15 text-xs text-[#633B29] focus:outline-none focus:border-[#633B29]"
                />
              </div>
            </div>

            {/* Payment Method Selection */}
            <div className="bg-white rounded-3xl p-6 border border-[#633B29]/15 shadow-2xs space-y-4">
              <h3 className="font-serif font-bold text-lg text-[#633B29]">
                3. Payment Method
              </h3>
              <div className="space-y-2">
                {/* Cash on Pickup — only active option */}
                <div className="flex items-center justify-between p-4 rounded-2xl border bg-[#FFF8E9] border-[#633B29] text-[#633B29]">
                  <div className="flex items-center gap-3">
                    <Banknote className="w-5 h-5 text-[#633B29]" />
                    <div>
                      <p className="font-bold text-xs sm:text-sm text-[#633B29]">
                        Cash on Pickup
                      </p>
                      <p className="text-[11px] text-[#633B29]/60">
                        Pay cash when you collect your order at Shop 148.
                      </p>
                    </div>
                  </div>
                  <div className="w-4 h-4 rounded-full border border-[#633B29] bg-[#633B29] flex items-center justify-center shrink-0">
                    <div className="w-1.5 h-1.5 rounded-full bg-white" />
                  </div>
                </div>

                {/* UPI / Online — disabled, coming soon */}
                <div className="flex items-center justify-between p-4 rounded-2xl border border-[#633B29]/15 opacity-45 cursor-not-allowed">
                  <div className="flex items-center gap-3">
                    <CreditCard className="w-5 h-5 text-[#633B29]/50" />
                    <div>
                      <p className="font-bold text-xs sm:text-sm text-[#633B29]/60 flex items-center gap-2">
                        UPI / Cards / Online Payment
                        <span className="text-[10px] bg-[#F2D46F]/60 text-[#633B29] px-2 py-0.5 rounded-full font-semibold">Coming Soon</span>
                      </p>
                      <p className="text-[11px] text-[#633B29]/50">
                        Razorpay, Google Pay, PhonePe — available shortly.
                      </p>
                    </div>
                  </div>
                  <div className="w-4 h-4 rounded-full border border-gray-300 shrink-0" />
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Order Summary & Place Order */}
          <div className="lg:col-span-5">
            <div className="bg-[#FFF8E9] rounded-3xl p-6 border border-[#633B29]/15 shadow-sm sticky top-28 space-y-6">
              <h3 className="font-serif font-bold text-xl text-[#633B29]">
                Order Summary
              </h3>

              {/* Items List */}
              <div className="space-y-3 max-h-72 overflow-y-auto pr-1">
                {items.map((item) => (
                  <div key={item.id} className="flex gap-3 text-xs pb-3 border-b border-[#633B29]/10">
                    <div className="relative w-12 h-12 rounded-xl overflow-hidden shrink-0 bg-white">
                      <Image
                        src={item.product.images[0]}
                        alt={item.product.name}
                        fill
                        className="object-cover"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-bold text-[#633B29] truncate">{item.product.name}</p>
                      <p className="text-[#633B29]/70 text-[11px]">
                        Qty: {item.quantity} {item.customization?.variantName ? `• ${item.customization.variantName}` : ""}
                      </p>
                    </div>
                    <span className="font-black text-[#633B29] shrink-0">
                      {formatPrice(item.itemTotal)}
                    </span>
                  </div>
                ))}
              </div>

              {/* Price breakdown */}
              <div className="space-y-2 text-xs text-[#633B29]/80 pt-2">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span className="font-bold text-[#633B29]">{formatPrice(subtotal)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Delivery ({deliveryType === "delivery" ? "Newtown" : "Pickup"})</span>
                  <span className="font-bold text-[#633B29]">
                    {deliveryFee === 0 ? <span className="text-emerald-700">FREE</span> : formatPrice(deliveryFee)}
                  </span>
                </div>
                {discount > 0 && (
                  <div className="flex justify-between text-emerald-700 font-bold">
                    <span>Discount</span>
                    <span>-{formatPrice(discount)}</span>
                  </div>
                )}
                <div className="flex justify-between text-base font-black text-[#633B29] pt-3 border-t border-[#633B29]/15">
                  <span>Total Payable</span>
                  <span>{formatPrice(total)}</span>
                </div>
              </div>

              {/* Security badge */}
              <div className="flex items-center gap-2 text-[11px] text-[#633B29]/70 pt-2">
                <ShieldCheck className="w-4 h-4 text-emerald-700 shrink-0" />
                <span>100% Secure Checkout & Food-Grade Insulated Packaging</span>
              </div>

              {/* Submit CTA */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-4 rounded-full bg-[#633B29] hover:bg-[#402317] text-[#FFF8E9] font-bold text-sm shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
              >
                {isSubmitting ? (
                  <span>Securing your order...</span>
                ) : (
                  <span>
                    Confirm & Place Order • {formatPrice(total)}
                  </span>
                )}
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}

