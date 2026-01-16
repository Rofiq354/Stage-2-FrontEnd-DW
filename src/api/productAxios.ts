import type ProductsType from "@/types/ProductType";
import axios from "axios";

export const ProductData = axios.create({
  baseURL: "https://fakestoreapi.com/",
});

export const fetchProductsByCategory = async (category: string | null) => {
  const result = await ProductData.get<ProductsType[]>("/products");

  if (!category) return result.data;

  return result.data.filter((item) => item.category === category.toLowerCase());
};
