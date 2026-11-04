"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import confetti from "canvas-confetti";
import { CheckCircle2, MessageCircle, ShoppingBag, Clock, MapPin, Sparkles } from "lucide-react";
import { formatPrice } from "@/lib/utils";

export function OrderSuccessContent() {
  const searchParams = useSearchParams();
  const orderId = searchParams.get("orderId") || "PH-849201";

  const [orderData, setOrderData] = useState<any>(null);

  useEffect(() => {
    // Fire celebratory confetti!
    confetti({
      particleCount: 80,
      spread: 70,
      origin: { y: 0.6 },
      colors: ["#F2D46F", "#633B29", "#DDA18A", "#FFD700"],
    });

    if (typeof window !== "undefined") {
      const saved = sessionStorage.getItem("pookie_last_order");
      if (saved) {
        try {
          setOrderData(JSON.parse(saved));
        } catch (e) {
          console.error(e);
        }
      }
    }
  }, []);

  return (
    <div className="py-16 sm:py-24 bg-[#FFFDF9]">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-8">
        {/* Success Icon */}
        <div className="w-20 h-20 rounded-full bg-[#F2D46F] text-[#633B29] flex items-center justify-center mx-auto shadow-md animate-bounce">
          <CheckCircle2 className="w-10 h-10 stroke-[2.5]" />
        </div>

        {/* Heading */}
        <div className="space-y-2">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FFF8E9] border border-[#633B29]/15 text-[#633B29] text-xs font-bold">
            <Sparkles className="w-3.5 h-3.5 text-[#F2D46F]" />
            <span>Order Confirmed!</span>
          </div>
          <h1
            className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#633B29] tracking-tight"
            style={{ fontFamily: "var(--font-fraunces), serif" }}
          >
            Thank you for ordering happiness!
          </h1>
          <p className="text-sm sm:text-base text-[#633B29]/75">
            Your fresh batch order has been received by our baking kitchen in Newtown.
          </p>
        </div>

        {/* Order Details Card */}
        <div className="bg-[#FFF8E9] rounded-3xl p-6 sm:p-8 border border-[#633B29]/15 shadow-sm text-left space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-[#633B29]/10 gap-2">
            <div>
              <p className="text-xs text-[#633B29]/60 font-bold uppercase">Order Reference</p>
              <p className="text-lg font-black text-[#633B29] font-mono">{orderId}</p>
            </div>
            <div className="sm:text-right">
              <p className="text-xs text-[#633B29]/60 font-bold uppercase">Estimated Baking & Arrival</p>
              <p className="text-sm font-bold text-emerald-700 flex items-center sm:justify-end gap-1">
                <Clock className="w-4 h-4" />
                <span>35 - 45 Minutes</span>
              </p>
            </div>
          </div>

          {orderData && (
            <div className="space-y-2 text-xs text-[#633B29]/80 py-2">
              <p><strong>Customer:</strong> {orderData.customer?.name} ({orderData.customer?.phone})</p>
              <p>
                <strong>Fulfillment:</strong>{" "}
                {orderData.deliveryType === "delivery"
                  ? `Delivery to ${orderData.customer?.address || "Newtown, Kolkata"}`
                  : "Pickup at Shop 148, NKDA Market, Newtown"}
              </p>
              <p><strong>Total Amount:</strong> {formatPrice(orderData.total)}</p>
            </div>
          )}

          <div className="p-4 rounded-2xl bg-white border border-[#633B29]/10 text-xs text-[#633B29]/80 flex items-start gap-3">
            <MapPin className="w-4 h-4 text-[#F2D46F] shrink-0 mt-0.5" />
            <p>
              Our baker in Newtown is preheating the oven and packaging your treats warm in insulated boxes.
            </p>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-4">
          <a
            href={`https://wa.me/918777413037?text=${encodeURIComponent(
              `🍪 *NEW ORDER PLACED!*\n\n` +
              `*Order Reference:* ${orderId}\n` +
              `*Customer:* ${orderData?.customer?.name || "Customer"} (${orderData?.customer?.phone || ""})\n` +
              `*Fulfillment:* ${orderData?.deliveryType === "delivery" ? "Delivery in Newtown" : "Pickup at Shop 148, NKDA Market"}\n` +
              `*Payment:* Cash on Pickup\n` +
              `*Total Amount:* ₹${orderData?.total || 0}\n\n` +
              (orderData?.items && orderData.items.length > 0
                ? `*Items:*\n` + orderData.items.map((it: any) => `• ${it.quantity}x ${it.product.name} (₹${it.itemTotal})`).join("\n") + "\n\n"
                : "") +
              `Please confirm when ready for pickup!`
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-[#F2D46F] hover:bg-[#E5B63E] text-[#633B29] font-bold text-xs sm:text-sm shadow-xs transition-colors"
          >
            <MessageCircle className="w-4 h-4" />
            <span>Send Order via WhatsApp (+91 8777413037)</span>
          </a>

          <Link
            href="/"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-[#633B29] hover:bg-[#402317] text-[#FFF8E9] font-bold text-xs sm:text-sm shadow-xs transition-colors"
          >
            <ShoppingBag className="w-4 h-4" />
            <span>Back to Home</span>
          </Link>
        </div>
      </div>
    </div>
  );
}

