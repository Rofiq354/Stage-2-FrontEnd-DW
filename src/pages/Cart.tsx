import { H2, H3 } from "@/components/typography/HeadingTags";
import { P } from "@/components/typography/Paragraph";
import { Button } from "@/components/ui/button";
import { useCart } from "@/hooks/useCart";
import { Trash2 } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";

export const CartPage = () => {
  const { cartItems, incrementQty, decrementQty, removeFromCart } = useCart();
  const [loading, setLoading] = useState(true);
  const [loadingItems, setLoadingItems] = useState<Record<number, boolean>>({});

  const SHIPPING_COST = 200;
  const TAX_RATE = 0.1; // 1%

  const orderSummary = useMemo(() => {
    const subtotal = cartItems.reduce(
      (acc, item) => acc + item.price * item.quantity,
      0
    );

    const tax = Math.round(subtotal * TAX_RATE);
    const shipping = cartItems.length > 0 ? SHIPPING_COST : 0;
    const total = subtotal + tax + shipping;

    return {
      subtotal,
      tax,
      shipping,
      total,
    };
  }, [cartItems]);

  const formatRupiah = (value: number) =>
    new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      minimumFractionDigits: 0,
    }).format(value);

  const handleIncrement = (id: number) => {
    setLoadingItems((prev) => ({ ...prev, [id]: true }));

    incrementQty(id);

    setTimeout(() => {
      setLoadingItems((prev) => ({ ...prev, [id]: false }));
    }, 500);
  };

  const handleDecrement = (id: number) => {
    setLoadingItems((prev) => ({ ...prev, [id]: true }));

    decrementQty(id);

    setTimeout(() => {
      setLoadingItems((prev) => ({ ...prev, [id]: false }));
    }, 500);
  };

  useEffect(() => {
    setTimeout(() => {
      setLoading(false);
      localStorage.setItem("cart", JSON.stringify(cartItems));
    }, 2000);
  });
  return (
    <>
      {(cartItems && cartItems.length > 0 && (
        <div className="container mx-auto px-4 py-12">
          {/* HEADER */}
          <div className="mb-10">
            <H2>Shopping Cart</H2>
            <P>Periksa kembali produk sebelum checkout.</P>
          </div>

          <div className="grid gap-8 lg:grid-cols-[1fr_360px]">
            {/* CART ITEMS */}
            {loading ? (
              <CartSkeleton />
            ) : (
              <section className="space-y-6">
                {cartItems.map((item) => (
                  <div
                    key={item.id}
                    className="flex gap-4 rounded-xl border p-4 hover:shadow-sm transition"
                  >
                    {/* IMAGE */}
                    <Link to={`/products/${item.id}`}>
                      <img
                        className="h-24 w-24 shrink-0 rounded-lg bg-muted object-cover"
                        src={item.image}
                        alt={item.title}
                      />
                    </Link>

                    {/* INFO */}
                    <div className="flex flex-1 flex-col">
                      <div className="flex items-start justify-between">
                        <div className="max-w-50 sm:max-w-[250px] md:max-w-[300px] text-start">
                          <H3 className="text-base font-medium line-clamp-2">
                            <Link to={`/products/${item.id}`}>
                              {item.title}
                            </Link>
                          </H3>
                          <P className="text-sm text-muted-foreground capitalize line-clamp-1">
                            {item.category}
                          </P>
                        </div>

                        <button
                          onClick={() => removeFromCart(item.id)}
                          className="flex items-center gap-1 text-sm text-destructive cursor-pointer hover:text-destructive/70"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>

                      <div className="mt-auto flex flex-col-reverse sm:flex-row items-center justify-between">
                        {/* QUANTITY */}
                        <div className="flex items-center gap-2">
                          <Button
                            size="icon"
                            variant="outline"
                            // onClick={() => decrementQty(item.id)}
                            onClick={() => handleDecrement(item.id)}
                            disabled={item.quantity === 1}
                            className="cursor-pointer"
                          >
                            -
                          </Button>
                          <span className="w-8 text-center text-sm font-medium">
                            {item.quantity}
                          </span>
                          <Button
                            size="icon"
                            variant="outline"
                            // onClick={() => incrementQty(item.id)}
                            onClick={() => handleIncrement(item.id)}
                            className="cursor-pointer"
                          >
                            +
                          </Button>
                        </div>

                        {/* PRICE */}
                        <P className="font-medium min-w-[80px] text-right">
                          {loadingItems[item.id] ? (
                            <span className="animate-pulse text-muted-foreground">
                              Updating...
                            </span>
                          ) : (
                            <>Rp {item.price * item.quantity}</>
                          )}
                        </P>
                      </div>
                    </div>
                  </div>
                ))}
              </section>
            )}

            {/* Order SUMMARY */}
            {(loading && <OrderSummarySkeleton />) || (
              <aside className="h-fit rounded-xl border p-6 space-y-6 sticky top-24">
                <H3 className="text-lg">Order Summary</H3>

                <div className="space-y-3 text-sm">
                  <div className="flex justify-between">
                    <span>Subtotal</span>
                    <span>{formatRupiah(orderSummary.subtotal)}</span>
                  </div>

                  <div className="flex justify-between">
                    <span>Ongkos kirim</span>
                    <span>{formatRupiah(orderSummary.shipping)}</span>
                  </div>

                  <div className="flex justify-between">
                    <span>Biaya admin</span>
                    <span>{formatRupiah(orderSummary.tax)}</span>
                  </div>

                  <div className="border-t pt-3 flex justify-between font-medium text-base">
                    <span>Total</span>
                    <span>{formatRupiah(orderSummary.total)}</span>
                  </div>
                </div>

                <Button className="w-full" disabled={cartItems.length === 0}>
                  Proceed to Checkout
                </Button>
              </aside>
            )}
          </div>
        </div>
      )) || <EmptyCart />}
    </>
  );
};

export const EmptyCart = () => {
  return (
    <div className="text-center py-24">
      <div className="mx-auto mb-4 h-24 w-24 rounded-full bg-muted" />
      <H3>Your cart is empty</H3>
      <P className="mt-2 text-muted-foreground">
        Yuk, cari produk favoritmu sekarang.
      </P>

      <Button asChild className="mt-6">
        <Link to="/products">Back to Products</Link>
      </Button>
    </div>
  );
};

const CartSkeleton = () => {
  return (
    <section className="space-y-6 animate-pulse">
      {[1, 2, 3].map((i) => (
        <div key={i} className="flex gap-4 rounded-xl border p-4">
          {/* IMAGE */}
          <div className="h-24 w-24 shrink-0 rounded-lg bg-slate-200" />

          {/* INFO */}
          <div className="flex flex-1 flex-col gap-3">
            {/* TITLE + DELETE */}
            <div className="flex items-start justify-between">
              <div className="space-y-2">
                <div className="h-4 w-48 rounded bg-slate-200" />
                <div className="h-3 w-24 rounded bg-slate-200" />
              </div>

              <div className="h-4 w-4 rounded bg-slate-200" />
            </div>

            {/* QTY + PRICE */}
            <div className="mt-auto flex items-center justify-between">
              {/* QUANTITY */}
              <div className="flex items-center gap-2">
                <div className="h-8 w-8 rounded-md bg-slate-200" />
                <div className="h-4 w-6 rounded bg-slate-200" />
                <div className="h-8 w-8 rounded-md bg-slate-200" />
              </div>

              {/* PRICE */}
              <div className="h-4 w-16 rounded bg-slate-200" />
            </div>
          </div>
        </div>
      ))}
    </section>
  );
};

const OrderSummarySkeleton = () => {
  return (
    <aside className="h-fit rounded-xl border p-6 space-y-6 sticky top-24 animate-pulse">
      {/* TITLE */}
      <div className="h-5 w-40 rounded bg-slate-200" />

      {/* SUMMARY LINES */}
      <div className="space-y-3 text-sm">
        <div className="flex justify-between">
          <div className="h-4 w-20 rounded bg-slate-200" />
          <div className="h-4 w-24 rounded bg-slate-200" />
        </div>

        <div className="flex justify-between">
          <div className="h-4 w-24 rounded bg-slate-200" />
          <div className="h-4 w-20 rounded bg-slate-200" />
        </div>

        <div className="flex justify-between">
          <div className="h-4 w-12 rounded bg-slate-200" />
          <div className="h-4 w-16 rounded bg-slate-200" />
        </div>

        {/* TOTAL */}
        <div className="border-t pt-3 flex justify-between">
          <div className="h-5 w-16 rounded bg-slate-200" />
          <div className="h-5 w-28 rounded bg-slate-200" />
        </div>
      </div>

      {/* BUTTON */}
      <div className="h-10 w-full rounded-md bg-slate-200" />
    </aside>
  );
};
