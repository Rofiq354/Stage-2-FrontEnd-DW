import type ProductsType from "@/types/ProductType";

export const DUMMY_DATA: ProductsType[] = [
  {
    id: 1,
    title: "Wireless Headphone",
    price: "Rp 499.000",
    category: "Electronics",
  },
  { id: 2, title: "Smart Watch", price: "Rp 799.000", category: "Electronics" },
  { id: 3, title: "Sneakers Casual", price: "Rp 699.000", category: "Shoes" },
  {
    id: 4,
    title: "Leather Backpack",
    price: "Rp 899.000",
    category: "Accessories",
  },
  {
    id: 5,
    title: "T-Shirt Oversize",
    price: "Rp 199.000",
    category: "Fashion",
  },
  { id: 6, title: "Hoodie Premium", price: "Rp 399.000", category: "Fashion" },
];

export const fetchProducts = (category: string): Promise<ProductsType> => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const result = DUMMY_DATA.find(
        (item) => item.category.toLowerCase() === category.toLowerCase()
      );

      if (!result) {
        reject(new Error("Product not found"));
        return;
      }

      resolve({ ...result });
    }, 1000);
  });
};

export const isCategoryExist = (category: string) => {
  return DUMMY_DATA.some((item) => item.category === category.toLowerCase());
};
