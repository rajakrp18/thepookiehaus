import React from "react";
import { SparkleDoodle } from "../decorative/BakeryDoodles";

export const AnnouncementBar: React.FC = () => {
  return (
    <div className="bg-[#F2D46F] text-[#633B29] font-medium text-[11px] sm:text-xs md:text-sm py-1.5 sm:py-2 px-3 sm:px-4 text-center border-b border-[#633B29]/10 relative z-40 select-none">
      <div className="max-w-7xl mx-auto flex items-center justify-center gap-1.5 sm:gap-2 tracking-wide font-sans">
        <SparkleDoodle className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-[#633B29] shrink-0 animate-pulse" />
        <span className="truncate sm:overflow-visible">
          Freshly baked happiness • <strong className="font-bold">Order online in Newtown, Kolkata</strong>
        </span>
        <SparkleDoodle className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-[#633B29] shrink-0 animate-pulse" />
      </div>
    </div>
  );
};

