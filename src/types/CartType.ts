import type ProductsType from "./ProductType";

export type CartItem = ProductsType & {
  quantity: number;
};
