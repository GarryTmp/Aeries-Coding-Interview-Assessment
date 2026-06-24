import { useMemo, useReducer, useState } from "react";
import { Loader2, Minus, Plus } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { ProductGallery } from "./ProductGallery";
import { cn } from "@/lib/utils";
import { addToCart } from "@/api/product";
import { useCart } from "@/store/cart";
import { skuReducer, formatPrice } from "@/lib/reducer";
import type { Product, Sku } from "@/types";

const COLOR_SWATCH: Record<Sku["color"], string> = {
  Black: "#1a1a1a",
  White: "#ece8df",
};

export function ProductDetail({ product }: { product: Product }) {
  const initialSkuId = useMemo(() => {
    if (typeof window !== "undefined") {
      const url = new URL(window.location.href);
      const fromUrl = url.searchParams.get("skuId");
      if (fromUrl && product.skus.some((s) => s.id === fromUrl)) return fromUrl;
    }
    return (product.skus.find((s) => s.stock > 0) ?? product.skus[0]).id;
  }, [product]);

  const [state, dispatch] = useReducer(skuReducer, { skuId: initialSkuId, qty: 1 });
  const sku = product.skus.find((s) => s.id === state.skuId) ?? product.skus[0];

  const [adding, setAdding] = useState(false);
  const addCart = useCart((s) => s.add);

  const colors: Sku["color"][] = ["Black", "White"];
  const sizes: Sku["size"][] = ["128GB", "256GB"];

  const findSku = (color: Sku["color"], size: Sku["size"]) =>
    product.skus.find((s) => s.color === color && s.size === size);

  async function handleAdd() {
    if (sku.stock === 0 || adding) return;
    setAdding(true);
    const res = await addToCart({ productId: product.id, skuId: sku.id, quantity: state.qty });
    setAdding(false);
    if (res.success) {
      addCart(state.qty);
      toast.success("Added to cart", {
        description: `${state.qty} x ${product.name} - ${sku.color} - ${sku.size}`,
      });
    } else {
      toast.error("Could not add to cart", { description: res.message });
    }
  }

  return (
    <div className="mx-auto max-w-[1400px] px-4 py-10 lg:py-16">
      {/* Breadcrumb */}
      <nav className="mb-8 flex items-center gap-2 text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
        <a href="#" className="transition-colors hover:text-foreground">Shop</a>
        <span>/</span>
        <a href="#" className="transition-colors hover:text-foreground">Devices</a>
        <span>/</span>
        <span className="text-foreground">{product.name}</span>
      </nav>

      <div className="grid animate-page-in grid-cols-1 gap-12 motion-reduce:animate-none lg:grid-cols-12 lg:gap-16">
        {/* Gallery */}
        <div className="lg:col-span-7">
          <ProductGallery images={product.images} alt={product.name} />
        </div>

        {/* Info column */}
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-24 lg:pr-1">
            <h1 className="font-heading text-5xl leading-[1.05] text-foreground lg:text-[3.5rem]">
              {product.name}
            </h1>

            <div className="mt-7 flex items-baseline gap-3">
              <span className="font-heading text-4xl text-foreground">
                {formatPrice(sku.price)}
              </span>
              <StockInline stock={sku.stock} />
            </div>

            {/* Color — square swatches */}
            <div className="mt-9 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-medium uppercase tracking-[0.18em] text-muted-foreground">
                  Color
                </span>
                <span className="text-sm text-foreground">{sku.color}</span>
              </div>
              <div className="flex gap-2.5">
                {colors.map((c) => {
                  const peer = findSku(c, sku.size);
                  const oos = !peer || peer.stock === 0;
                  const selected = c === sku.color;
                  return (
                    <button
                      key={c}
                      onClick={() => {
                        const t = findSku(c, sku.size);
                        if (t) dispatch({ type: "setSku", skuId: t.id, stock: t.stock });
                      }}
                      disabled={oos}
                      aria-pressed={selected}
                      aria-label={c}
                      className={cn(
                        "relative size-12 transition-all duration-300 ease-enter active:scale-[0.94] motion-reduce:transition-none",
                        selected
                          ? "ring-1 ring-foreground ring-offset-[3px] ring-offset-background shadow-[inset_0_1px_2px_rgba(255,255,255,0.2)]"
                          : "ring-1 ring-border hover:ring-foreground/40 hover:scale-110",
                        oos && "cursor-not-allowed opacity-40 hover:scale-100 hover:ring-border",
                      )}
                      style={{ backgroundColor: COLOR_SWATCH[c] }}
                    >
                      {oos && (
                        <svg viewBox="0 0 24 24" className="absolute inset-0 size-full text-foreground/60" stroke="currentColor" strokeWidth={1.5} fill="none">
                          <line x1="3" y1="3" x2="21" y2="21" />
                        </svg>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Storage */}
            <div className="mt-7 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-medium uppercase tracking-[0.18em] text-muted-foreground">
                  Storage
                </span>
                <span className="text-sm text-foreground">{sku.size}</span>
              </div>
              <div className="flex gap-2.5">
                {sizes.map((sz) => {
                  const peer = findSku(sku.color, sz);
                  const oos = !peer || peer.stock === 0;
                  const selected = sz === sku.size;
                  return (
                    <button
                      key={sz}
                      onClick={() => {
                        const t = findSku(sku.color, sz);
                        if (t) dispatch({ type: "setSku", skuId: t.id, stock: t.stock });
                      }}
                      disabled={oos}
                      aria-pressed={selected}
                      className={cn(
                        "h-11 min-w-[88px] border px-4 text-sm transition-all duration-300 ease-enter active:scale-[0.96] motion-reduce:transition-none",
                        selected
                          ? "border-foreground bg-foreground text-background shadow-soft"
                          : "border-border bg-transparent text-foreground hover:border-foreground hover:scale-[1.03]",
                        oos &&
                          "cursor-not-allowed border-border bg-transparent text-muted-foreground line-through opacity-50 hover:border-border hover:scale-100",
                      )}
                    >
                      {sz}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Quantity + price line */}
            <div className="mt-9 flex items-center justify-between border-y border-border py-4">
              <div className="inline-flex items-center">
                <button
                  aria-label="Decrease quantity"
                  onClick={() => dispatch({ type: "setQty", qty: state.qty - 1, stock: sku.stock })}
                  disabled={state.qty <= 1 || sku.stock === 0}
                  className="grid size-9 place-items-center text-foreground transition-colors hover:bg-muted disabled:opacity-25"
                >
                  <Minus className="size-4" strokeWidth={1.5} />
                </button>
                <input
                  type="number"
                  min={1}
                  max={sku.stock || 1}
                  value={state.qty}
                  onChange={(e) =>
                    dispatch({ type: "setQty", qty: parseInt(e.target.value || "1"), stock: sku.stock })
                  }
                  className="w-10 bg-transparent text-center text-sm font-medium text-foreground outline-none [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
                />
                <button
                  aria-label="Increase quantity"
                  onClick={() => dispatch({ type: "setQty", qty: state.qty + 1, stock: sku.stock })}
                  disabled={state.qty >= sku.stock || sku.stock === 0}
                  className="grid size-9 place-items-center text-foreground transition-colors hover:bg-muted disabled:opacity-25"
                >
                  <Plus className="size-4" strokeWidth={1.5} />
                </button>
              </div>
              <span className="font-heading text-xl text-foreground">
                {formatPrice(sku.price * state.qty)}
              </span>
            </div>

            {/* Dual CTAs */}
            <div className="mt-5 grid grid-cols-2 gap-3">
              <Button variant="outline" size="xl" disabled={sku.stock === 0 || adding} onClick={() => toast.info("Checkout coming soon")}>
                Buy Now
              </Button>
              <Button
                variant="accent"
                size="xl"
                onClick={handleAdd}
                disabled={sku.stock === 0 || adding}
              >
                {adding ? (
                  <>
                    <Loader2 className="size-4 animate-spin" strokeWidth={1.5} />
                    Adding
                  </>
                ) : sku.stock === 0 ? (
                  "Sold Out"
                ) : (
                  "Add to Cart"
                )}
              </Button>
            </div>

            <p className="mt-4 text-xs text-muted-foreground">
              Free shipping over $500 - 30-day returns - 2-year warranty
            </p>

            {/* Accordion stack */}
            <div className="mt-10 border-t border-border">
              <Accordion title="Details" defaultOpen>
                <p>{product.description}</p>
              </Accordion>
              <Accordion title="Dimensions">
                <ul className="space-y-1.5">
                  <li className="flex justify-between"><span>Height</span><span className="text-foreground">45mm</span></li>
                  <li className="flex justify-between"><span>Width</span><span className="text-foreground">38mm</span></li>
                  <li className="flex justify-between"><span>Depth</span><span className="text-foreground">10.7mm</span></li>
                  <li className="flex justify-between"><span>Weight</span><span className="text-foreground">36.4 g</span></li>
                </ul>
              </Accordion>
              <Accordion title="Care">
                <p>
                  Clean with a soft, lint-free cloth. Avoid harsh chemicals and prolonged exposure to extreme temperatures.
                  The silicone band can be rinsed with fresh water after exercise. The sapphire crystal display is scratch-resistant
                  but should not be cleaned with abrasive materials or sharp objects.
                </p>
              </Accordion>
              <Accordion title="Shipping & Returns">
                <p>
                  Free express shipping on all orders over $500. Standard shipping delivered within 5-7 business days.
                  30-day hassle-free returns for all items in original condition. 2-year limited warranty covering
                  manufacturer defects. Extended warranty options available at checkout.
                </p>
              </Accordion>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function StockInline({ stock }: { stock: number }) {
  const dot = "size-1.5 rounded-full";
  if (stock === 0) {
    return (
      <span className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-destructive">
        <span className={cn(dot, "bg-destructive")} /> Sold Out
      </span>
    );
  }
  if (stock <= 5) {
    return (
      <span className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-foreground">
        <span className={cn(dot, "bg-foreground")} /> Only {stock} left
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-muted-foreground">
      <span className={cn(dot, "bg-success")} /> In Stock
    </span>
  );
}

function Accordion({
  title,
  children,
  defaultOpen = false,
}: {
  title: string;
  children: React.ReactNode;
  defaultOpen?: boolean;
}) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className="border-b border-border">
      <button
        onClick={() => setOpen((o) => !o)}
        className="flex w-full items-center justify-between py-5 text-left"
        aria-expanded={open}
      >
        <span className="text-sm font-medium uppercase tracking-[0.16em] text-foreground">
          {title}
        </span>
        <span className="relative size-4 shrink-0">
          {/* Horizontal line — always visible */}
          <span className="absolute left-0 top-1/2 h-px w-4 -translate-y-1/2 bg-current" />
          {/* Vertical line — rotates 90° to merge with horizontal */}
          <span
            className={cn(
              "absolute left-1/2 top-0 h-4 w-px -translate-x-1/2 bg-current transition-transform duration-300 ease-enter motion-reduce:transition-none",
              open && "rotate-90",
            )}
          />
        </span>
      </button>
      <div
        className={cn(
          "grid transition-all duration-300 ease-enter motion-reduce:transition-none",
          open ? "grid-rows-[1fr] pb-5 opacity-100" : "grid-rows-[0fr] opacity-0",
        )}
      >
        <div className="overflow-hidden">
          <div className="text-sm leading-relaxed text-muted-foreground">{children}</div>
        </div>
      </div>
    </div>
  );
}
