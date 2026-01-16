import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { H1 } from "@/components/typography/HeadingTags";
import { P } from "@/components/typography/Paragraph";
import { Button } from "@/components/ui/button";
import { fetchProductsByCategory } from "@/api/productAxios"; // sesuaikan path
import type ProductsType from "@/types/ProductType";

type ProductDetailProps = {
  handleAddToCart: (product: ProductsType) => void;
};

export const ProductDetail = ({ handleAddToCart }: ProductDetailProps) => {
  const { productId } = useParams();
  const [product, setProduct] = useState<ProductsType | null>(null);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadProduct = async () => {
      setLoading(true);
      try {
        const allProducts = await fetchProductsByCategory(null); // ambil semua
        const found = allProducts.find((p) => p.id === Number(productId));
        if (!found) {
          setError("Product not found");
          setProduct(null);
        } else {
          setProduct(found);
        }
      } catch (err) {
        setError("Failed to load product: " + err);
      } finally {
        setTimeout(() => {
          setLoading(false);
        }, 500);
      }
    };

    if (productId) loadProduct();
  }, [productId]);

  if (loading) return <ProductDetailSkeleton />;
  if (error) return <ProductNotFound message={error} />;
  if (!product) return <ProductNotFound message="Product not found" />;

  return (
    <section className="container mx-auto px-4 py-12">
      <div className="grid gap-8 md:grid-cols-2">
        {/* IMAGE */}
        <div className="flex items-center justify-center">
          <img
            src={product.image}
            alt={product.title}
            className="w-full max-w-md rounded-xl bg-muted object-cover shadow-lg"
          />
        </div>

        {/* DETAILS */}
        <div className="flex flex-col">
          <div>
            <H1 className="text-2xl md:text-3xl">{product.title}</H1>
            <P className="mt-2 text-sm text-muted-foreground capitalize">
              {product.category}
            </P>
            <P className="mt-4 text-gray-700">{product.description}</P>
          </div>

          <div className="mt-6 flex flex-col gap-4">
            <P className="text-xl font-semibold text-foreground">
              ${product.price}
            </P>
            <Button className="w-full" onClick={() => handleAddToCart(product)}>
              Add to Cart
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

const ProductDetailSkeleton = () => {
  return (
    <section className="container mx-auto px-4 py-12">
      <div className="grid gap-8 md:grid-cols-2 animate-pulse">
        {/* IMAGE SKELETON */}
        <div className="flex items-center justify-center">
          <div className="h-80 w-full max-w-md rounded-xl bg-slate-200" />
        </div>

        {/* DETAILS SKELETON */}
        <div className="flex flex-col gap-4">
          {/* TITLE */}
          <div className="h-8 w-3/4 rounded bg-slate-200" />

          {/* CATEGORY */}
          <div className="h-4 w-1/4 rounded bg-slate-200" />

          {/* DESCRIPTION */}
          <div className="space-y-2 pt-2">
            <div className="h-4 w-full rounded bg-slate-200" />
            <div className="h-4 w-11/12 rounded bg-slate-200" />
            <div className="h-4 w-5/6 rounded bg-slate-200" />
          </div>

          {/* PRICE */}
          <div className="mt-4 h-6 w-24 rounded bg-slate-200" />

          {/* BUTTON */}
          <div className="mt-2 h-10 w-full rounded bg-slate-200" />
        </div>
      </div>
    </section>
  );
};

const ProductNotFound = ({ message }: { message: string }) => {
  return (
    <section className="container mx-auto px-4 py-20">
      <div className="mx-auto max-w-md text-center">
        {/* ICON */}
        <div className="mx-auto mb-6 flex h-24 w-24 items-center justify-center rounded-full bg-muted">
          <span className="text-4xl">📦</span>
        </div>

        <H1 className="text-2xl">{message}</H1>

        <P className="mt-3 text-muted-foreground">
          Produk yang kamu cari tidak tersedia atau sudah dihapus.
        </P>

        <div className="mt-6 flex justify-center gap-3">
          <Button asChild variant="outline">
            <Link to="/products">Back to Products</Link>
          </Button>
        </div>
      </div>
    </section>
  );
};
