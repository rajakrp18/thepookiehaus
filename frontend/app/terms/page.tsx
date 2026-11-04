import React from "react";

export const metadata = {
  title: "Terms and Conditions | The Pookie Haus",
};

export default function TermsPage() {
  return (
    <div className="py-14 bg-[#FFFDF9]">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <h1
          className="text-3xl sm:text-4xl font-bold text-[#633B29] font-serif"
          style={{ fontFamily: "var(--font-fraunces), serif" }}
        >
          Terms & Conditions
        </h1>
        <p className="text-xs text-[#633B29]/60">Last updated: November 2026</p>

        <div className="prose text-sm text-[#633B29]/80 space-y-4 leading-relaxed font-sans">
          <p>
            Welcome to The Pookie Haus website and online ordering platform. By accessing or purchasing from our bakery, you agree to these terms.
          </p>
          <h3 className="font-bold text-base text-[#633B29]">1. Fresh Perishable Goods</h3>
          <p>
            All cookies, brownies, cheesecakes, and Tres Leches cakes are freshly prepared perishable foods. They should be stored as recommended (cookies in an airtight container at room temperature for up to 3 days or microwaved for 10-15s for optimal gooeyness; cheesecakes and Tres Leches refrigerated).
          </p>
          <h3 className="font-bold text-base text-[#633B29]">2. Delivery Area</h3>
          <p>
            Doorstep deliveries are currently serviced across Newtown, Kolkata, and surrounding regions. Please ensure your delivery phone number and address are accurate.
          </p>
        </div>
      </div>
    </div>
  );
}

