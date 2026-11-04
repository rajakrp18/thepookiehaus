import React from "react";

export const metadata = {
  title: "Privacy Policy | The Pookie Haus",
};

export default function PrivacyPage() {
  return (
    <div className="py-14 bg-[#FFFDF9]">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <h1
          className="text-3xl sm:text-4xl font-bold text-[#633B29] font-serif"
          style={{ fontFamily: "var(--font-fraunces), serif" }}
        >
          Privacy Policy
        </h1>
        <p className="text-xs text-[#633B29]/60">Last updated: November 2026</p>

        <div className="prose text-sm text-[#633B29]/80 space-y-4 leading-relaxed font-sans">
          <p>
            At <strong>The Pookie Haus</strong> (Newtown, Kolkata), we respect your privacy and are committed to safeguarding the personal details you share with us when ordering our artisanal desserts.
          </p>
          <h3 className="font-bold text-base text-[#633B29]">1. Information We Collect</h3>
          <p>
            When placing an order, we collect only necessary delivery and communication details including your name, delivery address in Newtown/Kolkata, phone number (for WhatsApp/SMS order notifications), and email (for digital tax receipts).
          </p>
          <h3 className="font-bold text-base text-[#633B29]">2. Payment Processing</h3>
          <p>
            We never store your credit/debit card credentials or UPI PINs. All online payments are securely processed by authorized Indian payment gateways (such as Razorpay) complying with RBI security protocols.
          </p>
          <h3 className="font-bold text-base text-[#633B29]">3. Contact & Inquiries</h3>
          <p>
            If you have questions about your personal data, reach out directly at <strong className="text-[#633B29]">orders@thepookiehaus.com</strong> or visit us at Shop 148, NKDA Market, Newtown, Kolkata.
          </p>
        </div>
      </div>
    </div>
  );
}

