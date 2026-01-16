import { createContext } from "react";
import type ProductsType from "@/types/ProductType";
import type { CartItem } from "@/types/CartType";

type CartContextType = {
  cartItems: CartItem[];
  addToCart: (product: ProductsType) => void;
  incrementQty: (id: number) => void;
  decrementQty: (id: number) => void;
  removeFromCart: (id: number) => void;
  clearCart: () => void;
  cartCount: number;
};

export const CartContext = createContext<CartContextType | null>(null);
