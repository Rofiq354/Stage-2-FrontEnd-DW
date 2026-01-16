import { ProductData } from "@/api/productAxios";
import { H1, H2, H3 } from "@/components/typography/HeadingTags";
import { P } from "@/components/typography/Paragraph";
import { Button } from "@/components/ui/button";
import type ProductsType from "@/types/ProductType";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const categories: string[] = [
  "Electronics",
  "Fashion",
  "Shoes",
  "Accessories",
  "Home Living",
];

// const products = [
//   { id: 1, name: "Wireless Headphone", price: "Rp 499.000" },
//   { id: 2, name: "Smart Watch", price: "Rp 799.000" },
//   { id: 3, name: "Sneakers Casual", price: "Rp 699.000" },
//   { id: 4, name: "Leather Backpack", price: "Rp 899.000" },
// ];

export default function Home() {
  const [products, setProducts] = useState<ProductsType[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadProducts = async () => {
      setLoading(true);
      setError(null);

      if (categories.length === 0) {
        setLoading(false);
        setError("category not found");
      }

      try {
        const result = await ProductData.get<ProductsType[]>("/products"); // ambil semua
        setTimeout(() => {
          setProducts(result.data);
        }, 1000);
      } catch (err) {
        setError(`Failed to load products, ${err}`);
        setProducts([]);
      } finally {
        setTimeout(() => {
          setLoading(false);
        }, 1000);
      }
    };

    loadProducts();
  }, []);
  return (
    <div className="space-y-24">
      {/* HERO */}
      <section className="container mx-auto px-4 pt-24 text-center">
        <H1>Mini Store</H1>
        <P className="mx-auto max-w-xl">
          Temukan produk pilihan terbaik dengan kualitas premium dan harga
          terjangkau.
        </P>

        <div className="mt-8 flex justify-center gap-4">
          <Button size="lg">
            <Link to="/products/cart">Belanja Sekarang</Link>
          </Button>
          <Button asChild size="lg" variant="outline">
            <Link to="/products">Lihat Produk</Link>
          </Button>
        </div>
      </section>

      {/* CATEGORIES */}
      <section className="container mx-auto px-4">
        <H2>Categories</H2>
        <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-5">
          {(loading &&
            [1, 2, 3, 4, 5].map((i) => <CategorySkeleton key={i} />)) ||
            categories.map((cat) => (
              <div
                key={cat}
                className="flex h-24 items-center justify-center rounded-xl border bg-background text-sm font-medium hover:bg-muted cursor-pointer transition"
              >
                {cat}
              </div>
            )) ||
            (error && <p>{error}</p>)}
        </div>
      </section>

      {/* FEATURED PRODUCTS */}
      <section className="container mx-auto px-4">
        <H2>Featured Products</H2>

        {(loading && <ProductSkeleton />) || (
          <div className="mt-8 grid gap-6 sm:grid-cols-2 md:grid-cols-4">
            {products.slice(0, 4).map((product) => (
              <div
                key={product.id}
                className="flex h-full flex-col rounded-xl border p-4 transition hover:shadow-md"
              >
                {/* IMAGE */}
                <img
                  className="mb-4 h-40 rounded-lg bg-muted object-cover"
                  src={product.image}
                  alt={product.title}
                />

                {/* CONTENT */}
                <div className="flex flex-1 flex-col">
                  <H3 className="line-clamp-2 text-base mb-5">{product.title}</H3>

                  {/* BUTTON */}
                  <Button className="mt-auto w-full">Add to Cart</Button>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* CTA */}
      <section className="container mx-auto px-4">
        <div className="rounded-2xl bg-primary px-6 py-16 text-center text-primary-foreground">
          <H2 className="text-primary-foreground">Siap mulai belanja?</H2>
          <P className="mx-auto max-w-xl text-primary-foreground/80">
            Daftar sekarang dan dapatkan promo menarik khusus pengguna baru.
          </P>

          <Button size="lg" variant="secondary" className="mt-8">
            Daftar Sekarang
          </Button>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t py-8 text-center text-sm text-muted-foreground">
        © 2026 Mini Store. All rights reserved.
      </footer>
    </div>
  );
}

const CategorySkeleton = () => {
  return (
    <div className="flex h-24 items-center justify-center rounded-xl border bg-muted animate-pulse"></div>
  );
};

const ProductSkeleton = () => {
  return (
    <div className="mt-8 grid gap-6 sm:grid-cols-2 md:grid-cols-4">
      {[1, 2, 3, 4].map((i) => (
        <div
          key={i}
          className="h-56 animate-pulse rounded-xl bg-slate-200"
        ></div>
      ))}
    </div>
  );
};
