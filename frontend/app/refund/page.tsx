import React from "react";

export const metadata = {
  title: "Refund & Cancellation Policy | The Pookie Haus",
};

export default function RefundPage() {
  return (
    <div className="py-14 bg-[#FFFDF9]">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <h1
          className="text-3xl sm:text-4xl font-bold text-[#633B29] font-serif"
          style={{ fontFamily: "var(--font-fraunces), serif" }}
        >
          Refund & Cancellation Policy
        </h1>
        <p className="text-xs text-[#633B29]/60">Last updated: November 2026</p>

        <div className="prose text-sm text-[#633B29]/80 space-y-4 leading-relaxed font-sans">
          <p>
            Because our desserts are freshly baked and customized on demand, orders cannot be cancelled once baking has commenced.
          </p>
          <h3 className="font-bold text-base text-[#633B29]">1. Cancellations</h3>
          <p>
            You may request an immediate cancellation within 5 minutes of placing your order by contacting us on WhatsApp. Once the order status switches to &ldquo;Preparing / Baking&rdquo;, cancellations cannot be accepted.
          </p>
          <h3 className="font-bold text-base text-[#633B29]">2. Damaged or Incorrect Orders</h3>
          <p>
            If your order arrives damaged or with incorrect items, please take a quick photo and send it to our WhatsApp team (+91 98765 43210) within 1 hour of delivery. We will promptly arrange a fresh replacement or issue an instant refund to your original payment method.
          </p>
        </div>
      </div>
    </div>
  );
}

