import { fetchProductsByCategory } from "@/api/productAxios";
import { H2, H3 } from "@/components/typography/HeadingTags";
import { P } from "@/components/typography/Paragraph";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useCart } from "@/hooks/useCart";
// import { useDebounce } from "@/hooks/debounce";
import type ProductsType from "@/types/ProductType";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

export default function ProductLists() {
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState<string | null>(null);

  const [allProducts, setAllProducts] = useState<ProductsType[]>([]);
  const [products, setProducts] = useState<ProductsType[]>([]);
  const [filtered, setFilterd] = useState<ProductsType[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [isFocused, setIsFocused] = useState(false);

  const { addToCart, cartItems } = useCart();

  // const debounceCategory = useDebounce(search, 1000);

  // const pr = fetchProducts(debounceCategory);

  // console.log(pr)

  // Debounce Search By Category
  useEffect(() => {
    if (!activeCategory) {
      setProducts(allProducts);
      return;
    }

    const result = allProducts.filter(
      (item) => item.category === activeCategory.toLowerCase()
    );

    setProducts(result);
  }, [activeCategory, allProducts]);

  useEffect(() => {
    if (!search.trim()) {
      setFilterd([]);
      return;
    }

    const keyword = search.toLowerCase();

    const uniqueCategories = Array.from(
      new Map(
        allProducts
          .filter((item) => item.category?.toLowerCase().includes(keyword))
          .map((item) => [item.category, item])
      ).values()
    );

    setFilterd(uniqueCategories);
  }, [search, allProducts]);

  useEffect(() => {
    const loadProducts = async () => {
      setLoading(true);
      setError(null);

      try {
        const data = await fetchProductsByCategory(null); // ambil semua
        setAllProducts(data);
        setProducts(data);
      } catch (err) {
        setError(`Failed to load products, ${err}`);
        setAllProducts([]);
        setProducts([]);
      } finally {
        setTimeout(() => {
          setLoading(false);
        }, 2000);
      }
    };

    loadProducts();
  }, [activeCategory]);

  // simpan ke localStorage tiap cart berubah
  // Simulasi side effect (misal: localStorage atau API)
  useEffect(() => {
    try {
      setTimeout(() => {
        localStorage.setItem("cart", JSON.stringify(cartItems));
      }, 5000);
    } catch (err) {
      console.error("Failed to add to cart:", err);
    }
  }, [cartItems]);

  const handleAddToCart = (product: ProductsType) => {
    // Ambil cart lama dari localStorage
    const storedCart = localStorage.getItem("cart");
    const cartItems: (ProductsType & { quantity: number })[] = storedCart
      ? JSON.parse(storedCart)
      : [];

    // Cek apakah product sudah ada
    const existingItem = cartItems.find((item) => item.id === product.id);

    let updatedCart;

    if (existingItem) {
      updatedCart = cartItems.map((item) =>
        item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
      );
    } else {
      updatedCart = [...cartItems, { ...product, quantity: 1 }];
    }

    // Simpan ke localStorage
    setTimeout(() => {
      localStorage.setItem("cart", JSON.stringify(updatedCart));
    }, 5000);

    // Update global state
    addToCart(product);
  };

  return (
    <div className="container mx-auto px-4 py-12">
      {/* HEADER */}
      <div className="mb-12">
        <H2>Products</H2>
        <P>Temukan product sesuai pilihanmu.</P>
      </div>

      <div className="grid gap-8 md:grid-cols-[240px_1fr]">
        {/* FILTER */}
        <aside className="space-y-4">
          <H3 className="text-lg">Category</H3>

          {/* ACTIVE CATEGORY */}
          {activeCategory && !loading && (
            <div className="inline-flex items-center gap-2 rounded-full border px-3 py-1 text-sm">
              <span className="ml-1 font-medium capitalize">
                {activeCategory}
              </span>

              <button
                type="button"
                onClick={() => setActiveCategory(null)}
                className="ml-1 cursor-pointer inline-flex h-4 w-4 items-center justify-center rounded-full text-muted-foreground hover:bg-muted hover:text-foreground transition"
                aria-label="Clear category"
              >
                ✕
              </button>
            </div>
          )}

          <div className="flex flex-col gap-2">
            <Input
              placeholder="Search category (ex: electronics)"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              onFocus={() => setIsFocused(true)}
              onBlur={() => setIsFocused(false)}
            />

            {isFocused && search && filtered.length > 0 && (
              <div className="mt-0 w-full rounded-md border bg-gray-200 shadow-lg">
                <ul className="max-h-48 overflow-y-auto">
                  {filtered.map((item) => (
                    <li
                      key={item.id}
                      onMouseDown={() => {
                        setActiveCategory(item.category ? item.category : null);
                        setSearch("");
                        setFilterd([]);
                        setIsFocused(false);
                      }}
                      className="cursor-pointer px-4 py-2 my-1 text-sm hover:bg-gray-100 capitalize border-y border-black/15"
                    >
                      {item.category}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </aside>

        {/* PRODUCT LIST */}
        {loading ? (
          <section className="grid gap-6 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3">
            {[1, 2, 3].map((i) => (
              <div
                key={i}
                className="h-56 animate-pulse rounded-xl bg-slate-200"
              />
            ))}
          </section>
        ) : products.length > 0 ? (
          <section className="grid gap-6 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3">
            {products.map((product) => (
              <div
                key={product.id}
                className="flex h-full flex-col rounded-xl border p-4 transition hover:shadow-md"
              >
                {/* IMAGE */}
                <Link to={`/products/${product.id}`}>
                  <img
                    src={product.image}
                    alt={product.title}
                    className="mb-4 h-40 w-full rounded-lg bg-muted object-cover"
                  />
                </Link>

                {/* CONTENT */}
                <div className="flex flex-1 flex-col">
                  <H3 className="text-base line-clamp-2">
                    <Link to={`/products/${product.id}`}>{product.title}</Link>
                  </H3>

                  <P className="mt-1 text-sm text-muted-foreground capitalize">
                    {product.category}
                  </P>

                  {/* PUSH PRICE + BUTTON KE BAWAH */}
                  <div className="mt-auto">
                    <P className="mt-3 font-medium text-foreground">
                      ${product.price}
                    </P>

                    <Button
                      className="mt-4 w-full cursor-pointer"
                      onClick={handleAddToCart.bind(null, product)}
                    >
                      Add to Cart
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </section>
        ) : (
          <section className="mt-12 text-center text-muted-foreground">
            {error}
          </section>
        )}
      </div>
    </div>
  );
}

// <section className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
//   {products.map((product) => (
//     <div
//       key={product.id}
//       className="rounded-xl border p-4 hover:shadow-md transition"
//     >
//       {/* Image Placeholder */}
//       <div className="mb-4 h-40 rounded-lg bg-muted" />

//       <H3 className="text-base">{product.name}</H3>
//       <P className="mt-2 font-medium text-foreground">
//         {product.price}
//       </P>

//       <Button className="mt-4 w-full">Add to Cart</Button>
//     </div>
//   ))}
// </section>
