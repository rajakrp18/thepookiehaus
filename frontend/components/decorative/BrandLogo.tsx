import React from "react";
import Link from "next/link";
import Image from "next/image";

interface BrandLogoProps {
  variant?: "light" | "dark";
  className?: string;
  showText?: boolean;
  size?: "sm" | "md" | "lg";
}

export const BrandLogo: React.FC<BrandLogoProps> = ({
  variant = "dark",
  className = "",
  showText = true,
  size = "md",
}) => {
  const isLight = variant === "light";

  const sizeClasses = {
    sm: "w-9 h-9",
    md: "w-11 h-11 md:w-12 md:h-12",
    lg: "w-16 h-16 md:w-20 md:h-20",
  };

  return (
    <Link href="/" className={`inline-flex items-center gap-3 group ${className}`}>
      {/* Official The Pookie Haus circular logo */}
      <div
        className={`relative ${sizeClasses[size]} rounded-full overflow-hidden shadow-sm transition-transform duration-300 group-hover:scale-105 shrink-0 border-2 ${
          isLight ? "border-[#F2D46F] bg-white" : "border-[#633B29]/20 bg-[#FFF8E9]"
        }`}
      >
        <Image
          src="/logo.png"
          alt="The Pookie Haus Official Logo"
          fill
          sizes="80px"
          priority
          className="object-cover"
        />
      </div>

      {showText && (
        <div className="flex flex-col">
          <div className="flex items-center gap-1.5">
            <span
              className={`font-serif text-xl md:text-2xl font-bold tracking-tight ${
                isLight ? "text-[#FFF8E9]" : "text-[#633B29]"
              }`}
              style={{ fontFamily: "var(--font-fraunces), serif" }}
            >
              The Pookie Haus
            </span>
            {/* Cute hand-drawn heart next to title */}
            <svg
              className={`w-4 h-4 ${isLight ? "text-[#F2D46F]" : "text-[#DDA18A]"} fill-none stroke-current stroke-2`}
              viewBox="0 0 24 24"
            >
              <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
            </svg>
          </div>
          <span
            className={`text-[10px] tracking-wider uppercase font-semibold -mt-1 ${
              isLight ? "text-[#F2D46F]" : "text-[#633B29]/75"
            }`}
          >
            Every Bite Feels Home
          </span>
        </div>
      )}
    </Link>
  );
};
