"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ShoppingBag, Menu, X, PhoneCall, Sparkles } from "lucide-react";
import { BrandLogo } from "../decorative/BrandLogo";
import { useCartStore } from "@/store/useCartStore";

export const Navbar: React.FC = () => {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const totalItems = useCartStore((state) => state.getTotalItems());
  const openCart = useCartStore((state) => state.openCart);

  // Prevent hydration mismatch: Zustand persist reads localStorage only on client
  useEffect(() => { setMounted(true); }, []);

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "Shop", href: "/shop" },
    { name: "Our Story", href: "/story" },
    { name: "Contact", href: "/contact" },
  ];

  return (
    <header className="sticky top-0 z-30 bg-[#FFFDF9]/95 backdrop-blur-md border-b border-[#633B29]/10 transition-all duration-200">
      <div className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          {/* Logo on the left */}
          <div className="flex-shrink-0">
            <BrandLogo size="sm" className="sm:hidden" />
            <BrandLogo size="md" className="hidden sm:inline-flex" />
          </div>

          {/* Center Navigation Links (Desktop) */}
          <nav className="hidden md:flex items-center gap-1.5 lg:gap-2 bg-[#FFF8E9] p-1.5 rounded-full border border-[#633B29]/10 shadow-xs">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  className={`px-4 lg:px-5 py-2 rounded-full text-sm font-semibold transition-all duration-200 ${isActive
                    ? "bg-[#F2D46F] text-[#633B29] shadow-xs"
                    : "text-[#633B29]/80 hover:text-[#633B29] hover:bg-[#F2D46F]/30"
                    }`}
                >
                  {link.name}
                </Link>
              );
            })}
          </nav>

          {/* Right Action Icons: WhatsApp & Cart */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* Direct WhatsApp Quick Order */}
            <a
              href="https://wa.me/918777413037?text=Hi%20The%20Pookie%20Haus!%20I'd%20like%20to%20order%20some%20fresh%20desserts%20in%20Newtown."
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold text-[#633B29] bg-[#F2D46F]/40 hover:bg-[#F2D46F] border border-[#633B29]/15 transition-all duration-200"
              title="Order directly on WhatsApp"
            >
              <PhoneCall className="w-3.5 h-3.5 text-[#633B29]" />
              <span>WhatsApp</span>
            </a>

            {/* Shopping Cart Button */}
            <button
              onClick={openCart}
              type="button"
              className="relative p-2 sm:px-4 sm:py-2.5 rounded-full bg-[#633B29] text-[#FFF8E9] hover:bg-[#402317] transition-all duration-200 flex items-center gap-1.5 sm:gap-2 shadow-sm group cursor-pointer"
              aria-label="Open Shopping Cart"
            >
              <ShoppingBag className="w-4 h-4 sm:w-5 sm:h-5 transition-transform group-hover:scale-110" />
              <span className="hidden sm:inline text-xs font-bold tracking-wide">Cart</span>
              <span className="w-4 h-4 sm:w-5 sm:h-5 rounded-full bg-[#F2D46F] text-[#633B29] text-[10px] sm:text-xs font-black flex items-center justify-center transition-transform group-hover:scale-110">
                {mounted ? totalItems : 0}
              </span>
            </button>

            {/* Mobile Hamburger Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              type="button"
              className="md:hidden p-2 rounded-full bg-[#FFF8E9] text-[#633B29] hover:bg-[#F2D46F]/50 border border-[#633B29]/15 transition-colors"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#FFF8E9] border-b border-[#633B29]/15 px-6 py-5 shadow-lg animate-fadeIn">
          <div className="flex flex-col gap-2">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`px-4 py-3 rounded-xl text-base font-bold transition-colors ${isActive
                    ? "bg-[#F2D46F] text-[#633B29]"
                    : "text-[#633B29]/80 hover:bg-[#F2D46F]/30"
                    }`}
                >
                  {link.name}
                </Link>
              );
            })}
            <a
              href="https://wa.me/918777413037?text=Hi%20The%20Pookie%20Haus!%20I'd%20like%20to%20order%20desserts%20in%20Newtown."
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-[#F2D46F] text-[#633B29] font-bold text-sm"
            >
              <PhoneCall className="w-4 h-4" />
              <span>Order via WhatsApp in Newtown</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
};

