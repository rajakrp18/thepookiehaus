import { Suspense } from "react";
import { ShopContent } from "./ShopContent";

export const metadata = {
  title: "Shop Desserts | The Pookie Haus, Newtown Kolkata",
  description: "Browse our menu of NY Cookies, Brownies, Tres Leches, Cheesecakes and Spoonfuls.",
};

export default function ShopPage() {
  return (
    <Suspense
      fallback={
        <div className="py-24 text-center text-[#633B29] font-serif font-bold">
          Loading gourmet menu...
        </div>
      }
    >
      <ShopContent />
    </Suspense>
  );
}

