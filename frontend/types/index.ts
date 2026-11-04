export interface Category {
  id: string;
  name: string;
  slug: string;
  description?: string;
  image: string;
  itemCount?: number;
}

export interface CustomizationOption {
  id: string;
  name: string;
  type: "sweetness" | "flavour" | "topping" | "variant" | "addon";
  priceDelta?: number;
}

export interface ProductAddon {
  id: string;
  name: string;
  price: number;
}

export interface Product {
  id: string;
  name: string;
  slug: string;
  category: string; // 'cookies' | 'brownies' | 'tres-leches' | 'cheesecakes' | 'spoonfuls' | 'beverages'
  categoryName: string;
  price: number;
  originalPrice?: number;
  description: string;
  detailedDescription?: string;
  images: string[];
  isBestseller?: boolean;
  isEggless?: boolean;
  isAvailable?: boolean;
  rating?: number;
  ratingCount?: number;
  badge?: string;
  servingSize?: string;
  sweetnessLevels?: string[]; // e.g., ["Regular Sweetness", "Less Sweet"]
  addons?: ProductAddon[];
  variants?: {
    id: string;
    name: string;
    price: number;
  }[];
}

export interface CartCustomization {
  sweetness?: string;
  variantId?: string;
  variantName?: string;
  selectedAddons?: ProductAddon[];
  specialInstructions?: string;
}

export interface CartItem {
  id: string; // unique cart item id (product id + serialized customizations)
  product: Product;
  quantity: number;
  unitPrice: number;
  customization?: CartCustomization;
  itemTotal: number;
}

export interface CustomerDetails {
  name: string;
  phone: string;
  email?: string;
  fulfillmentType: "delivery" | "pickup";
  address?: string;
  landmark?: string;
  deliverySlot?: string;
  notes?: string;
}

export interface Testimonial {
  id: string;
  name: string;
  area: string;
  comment: string;
  rating: number;
  verified: boolean;
  tag?: string;
  avatar?: string;
}

