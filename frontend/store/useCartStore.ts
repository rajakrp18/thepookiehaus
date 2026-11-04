import { create } from "zustand";
import { persist } from "zustand/middleware";
import { CartItem, Product, CartCustomization } from "@/types";

interface Coupon {
  code: string;
  type: "percentage" | "flat";
  value: number;
  minOrder: number;
}

const AVAILABLE_COUPONS: Record<string, Coupon> = {
  POOKIE10: { code: "POOKIE10", type: "percentage", value: 10, minOrder: 150 },
  SWEETTREAT: { code: "SWEETTREAT", type: "flat", value: 30, minOrder: 200 },
  NEWTOWNLOVE: { code: "NEWTOWNLOVE", type: "flat", value: 40, minOrder: 250 },
};

interface CartState {
  items: CartItem[];
  isCartOpen: boolean;
  deliveryType: "delivery" | "pickup";
  appliedCoupon: Coupon | null;
  couponError: string | null;

  // Actions
  openCart: () => void;
  closeCart: () => void;
  toggleCart: () => void;
  setDeliveryType: (type: "delivery" | "pickup") => void;

  addItem: (product: Product, quantity?: number, customization?: CartCustomization) => void;
  removeItem: (itemId: string) => void;
  updateQuantity: (itemId: string, quantity: number) => void;
  clearCart: () => void;

  applyCoupon: (code: string) => boolean;
  removeCoupon: () => void;

  // Computed
  getSubtotal: () => number;
  getDeliveryFee: () => number;
  getDiscount: () => number;
  getTotal: () => number;
  getTotalItems: () => number;
}

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],
      isCartOpen: false,
      deliveryType: "delivery",
      appliedCoupon: null,
      couponError: null,

      openCart: () => set({ isCartOpen: true }),
      closeCart: () => set({ isCartOpen: false }),
      toggleCart: () => set((state) => ({ isCartOpen: !state.isCartOpen })),
      setDeliveryType: (type) => set({ deliveryType: type }),

      addItem: (product, quantity = 1, customization) => {
        const state = get();
        // Generate a composite ID based on product ID and customization details
        const addonKey = (customization?.selectedAddons || [])
          .map((a) => a.id)
          .sort()
          .join("-");
        const compositeId = `${product.id}_${customization?.variantId || "default"}_${customization?.sweetness || "default"}_${addonKey}`;

        // Calculate unit price including addons and variants
        let unitPrice = product.price;
        if (customization?.variantName && product.variants) {
          const matchedVariant = product.variants.find((v) => v.id === customization.variantId);
          if (matchedVariant) unitPrice = matchedVariant.price;
        }
        if (customization?.selectedAddons) {
          const addonTotal = customization.selectedAddons.reduce((sum, a) => sum + a.price, 0);
          unitPrice += addonTotal;
        }

        const existingIndex = state.items.findIndex((item) => item.id === compositeId);

        if (existingIndex > -1) {
          const updatedItems = [...state.items];
          const currentItem = updatedItems[existingIndex];
          const newQty = currentItem.quantity + quantity;
          updatedItems[existingIndex] = {
            ...currentItem,
            quantity: newQty,
            itemTotal: newQty * currentItem.unitPrice,
          };
          set({ items: updatedItems, isCartOpen: true });
        } else {
          const newItem: CartItem = {
            id: compositeId,
            product,
            quantity,
            unitPrice,
            customization,
            itemTotal: unitPrice * quantity,
          };
          set({ items: [...state.items, newItem], isCartOpen: true });
        }
      },

      removeItem: (itemId) => {
        set((state) => ({
          items: state.items.filter((item) => item.id !== itemId),
        }));
      },

      updateQuantity: (itemId, quantity) => {
        if (quantity <= 0) {
          get().removeItem(itemId);
          return;
        }
        set((state) => ({
          items: state.items.map((item) =>
            item.id === itemId
              ? {
                  ...item,
                  quantity,
                  itemTotal: item.unitPrice * quantity,
                }
              : item
          ),
        }));
      },

      clearCart: () => {
        set({ items: [], appliedCoupon: null, couponError: null });
      },

      applyCoupon: (code) => {
        const normalized = code.trim().toUpperCase();
        const coupon = AVAILABLE_COUPONS[normalized];
        const subtotal = get().getSubtotal();

        if (!coupon) {
          set({ couponError: "Invalid coupon code. Try POOKIE10 or SWEETTREAT" });
          return false;
        }

        if (subtotal < coupon.minOrder) {
          set({
            couponError: `Minimum order of ₹${coupon.minOrder} required for ${normalized}`,
          });
          return false;
        }

        set({ appliedCoupon: coupon, couponError: null });
        return true;
      },

      removeCoupon: () => {
        set({ appliedCoupon: null, couponError: null });
      },

      getSubtotal: () => {
        return get().items.reduce((total, item) => total + item.itemTotal, 0);
      },

      getDeliveryFee: () => {
        const { deliveryType } = get();
        if (deliveryType === "pickup") return 0;
        const subtotal = get().getSubtotal();
        if (subtotal === 0) return 0;
        // Free delivery in Newtown above ₹399
        return subtotal >= 399 ? 0 : 40;
      },

      getDiscount: () => {
        const { appliedCoupon } = get();
        const subtotal = get().getSubtotal();
        if (!appliedCoupon || subtotal === 0) return 0;

        if (appliedCoupon.type === "percentage") {
          return Math.round((subtotal * appliedCoupon.value) / 100);
        }
        return Math.min(appliedCoupon.value, subtotal);
      },

      getTotal: () => {
        const subtotal = get().getSubtotal();
        const delivery = get().getDeliveryFee();
        const discount = get().getDiscount();
        return Math.max(0, subtotal + delivery - discount);
      },

      getTotalItems: () => {
        return get().items.reduce((total, item) => total + item.quantity, 0);
      },
    }),
    {
      name: "the-pookie-haus-cart-storage",
      partialize: (state) => ({
        items: state.items,
        deliveryType: state.deliveryType,
        appliedCoupon: state.appliedCoupon,
      }),
    }
  )
);

