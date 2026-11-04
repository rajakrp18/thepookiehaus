import React from "react";
import Link from "next/link";
import { MapPin, MessageCircle, Clock, Heart, ShieldCheck, Sparkles } from "lucide-react";
import { BrandLogo } from "../decorative/BrandLogo";
import { InstagramIcon } from "../decorative/BakeryDoodles";

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#402317] text-[#FFF8E9] pt-16 pb-10 border-t-4 border-[#F2D46F]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-10 pb-12 border-b border-[#FFF8E9]/15">
          {/* Brand Info */}
          <div className="lg:col-span-4 space-y-4">
            <BrandLogo variant="light" />
            <p className="text-sm text-[#FFF8E9]/80 leading-relaxed pt-2 max-w-sm">
              Boutique home bakery in Newtown, Kolkata. Specializing in warm NY-style gooey cookies, fudgy Belgian brownies, and artisan Tres Leches bowls.
            </p>
            <div className="flex items-center gap-2 pt-1 text-xs text-[#F2D46F] font-semibold">
              <Sparkles className="w-4 h-4 shrink-0" />
              <span>Baked fresh in small batches daily</span>
            </div>
          </div>

          {/* Quick Categories */}
          <div className="lg:col-span-3">
            <h4 className="font-serif text-lg font-bold text-[#F2D46F] mb-4">
              Explore Desserts
            </h4>
            <ul className="space-y-2.5 text-sm text-[#FFF8E9]/80">
              <li>
                <Link href="/shop?category=cookies" className="hover:text-[#F2D46F] transition-colors">
                  NY-Style Chunky Cookies
                </Link>
              </li>
              <li>
                <Link href="/shop?category=brownies" className="hover:text-[#F2D46F] transition-colors">
                  Fudgy Belgian Brownies
                </Link>
              </li>
              <li>
                <Link href="/shop?category=tres-leches" className="hover:text-[#F2D46F] transition-colors">
                  Artisan Tres Leches Bowls
                </Link>
              </li>
              <li>
                <Link href="/shop?category=cheesecakes" className="hover:text-[#F2D46F] transition-colors">
                  Baked NY Cheesecakes
                </Link>
              </li>
              <li>
                <Link href="/shop?category=spoonfuls" className="hover:text-[#F2D46F] transition-colors">
                  Tres Cookie Cream Cups & Tubs
                </Link>
              </li>
            </ul>
          </div>

          {/* Newtown Location & Hours */}
          <div className="lg:col-span-3">
            <h4 className="font-serif text-lg font-bold text-[#F2D46F] mb-4">
              Visit & Delivery
            </h4>
            <ul className="space-y-3 text-sm text-[#FFF8E9]/80">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-5 h-5 text-[#F2D46F] shrink-0 mt-0.5" />
                <span>
                  Shop 148, NKDA Market, Newtown, Kolkata – 700156 (West Bengal)
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <Clock className="w-4 h-4 text-[#F2D46F] shrink-0" />
                <span>Open Daily: 12:00 PM – 11:30 PM</span>
              </li>
              <li className="flex items-center gap-2.5">
                <ShieldCheck className="w-4 h-4 text-[#F2D46F] shrink-0" />
                <span>100% Eggless Gourmet Options</span>
              </li>
            </ul>
          </div>

          {/* Connect & Order Direct */}
          <div className="lg:col-span-2">
            <h4 className="font-serif text-lg font-bold text-[#F2D46F] mb-4">
              Connect With Us
            </h4>
            <p className="text-xs text-[#FFF8E9]/75 mb-4">
              Got a custom celebration box, party craving or special request? DM or WhatsApp us directly!
            </p>
            <div className="flex flex-col gap-2.5">
              <a
                href="https://www.instagram.com/thepookiehaus/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 px-4 py-2.5 rounded-full bg-[#FFF8E9]/10 hover:bg-[#FFF8E9]/20 text-[#FFF8E9] text-xs font-bold transition-colors border border-[#FFF8E9]/15"
              >
                <InstagramIcon className="w-4 h-4 text-[#F2D46F]" />
                <span>@thepookiehaus on Instagram</span>
              </a>

              <a
                href="https://wa.me/918777413037?text=Hi%20The%20Pookie%20Haus!%20I'd%20like%20to%20place%20an%20order."
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 px-4 py-2.5 rounded-full bg-[#F2D46F] hover:bg-[#E5B63E] text-[#633B29] text-xs font-bold transition-colors shadow-xs"
              >
                <MessageCircle className="w-4 h-4 text-[#633B29]" />
                <span>Chat & Order on WhatsApp</span>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar matching Mockup */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between text-xs text-[#FFF8E9]/60 gap-4">
          <div className="flex items-center gap-1">
            <span>© {new Date().getFullYear()} The Pookie Haus. Handcrafted with</span>
            <Heart className="w-3.5 h-3.5 text-[#F2D46F] fill-current" />
            <span>in Newtown, Kolkata. Developed by</span>
            <a
              href="https://zewardesk.com"
              target="_blank"
              rel="noopener noreferrer"
              className="font-bold text-[#F2D46F] hover:underline underline-offset-2 transition-all ml-0.5"
            >
              Zewardesk
            </a>
          </div>

          <div className="flex items-center gap-5">
            <Link href="/privacy" className="hover:text-[#F2D46F] transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-[#F2D46F] transition-colors">
              Terms & Conditions
            </Link>
            <Link href="/refund" className="hover:text-[#F2D46F] transition-colors">
              Refund Policy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
