import { Suspense } from "react";
import { OrderSuccessContent } from "./OrderSuccessContent";

export const metadata = {
  title: "Order Confirmed | The Pookie Haus",
};

export default function OrderSuccessPage() {
  return (
    <Suspense fallback={<div className="py-24 text-center">Loading confirmation...</div>}>
      <OrderSuccessContent />
    </Suspense>
  );
}

