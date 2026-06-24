import { createFileRoute } from "@tanstack/react-router";
import { Toaster } from "@/components/ui/sonner";
import { Header } from "@/components/Header";
import { ProductDetail } from "@/components/ProductDetail";
import { ProductSkeleton } from "@/components/ProductSkeleton";
import { ErrorBoundary } from "@/components/ErrorBoundary";
import { useProduct } from "@/hooks/useProduct";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Aeries Vital Monitor - Aeries Health" },
      {
        name: "description",
        content:
          "Aeries Vital Monitor - TGA-registered health smartwatch. Clinical-grade heart rate, SpO2, and temperature tracking. Configure colour and storage, check stock, add to cart.",
      },
      { property: "og:title", content: "Aeries Vital Monitor - Aeries Health" },
      {
        property: "og:description",
        content: "TGA-registered health smartwatch with clinical-grade monitoring. Designed in Melbourne.",
      },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="min-h-[100dvh] bg-background">
      <Header />
      <ErrorBoundary>
        <ProductView />
      </ErrorBoundary>
      <Toaster position="top-right" richColors closeButton />
    </div>
  );
}

function ProductView() {
  const { product, loading, error, retry } = useProduct("aeries-vital-monitor");

  if (loading) return <ProductSkeleton />;

  if (error) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center px-4">
        <div className="max-w-md rounded-2xl border border-border bg-card p-8 text-center shadow-soft">
          <h2 className="font-heading text-2xl font-bold text-foreground">
            Failed to load product
          </h2>
          <p className="mt-2 text-sm text-muted-foreground">{error.message}</p>
          <Button variant="accent" className="mt-6" onClick={retry}>
            Try Again
          </Button>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center px-4">
        <div className="max-w-md text-center">
          <h2 className="font-heading text-2xl font-bold text-foreground">Product not found</h2>
          <p className="mt-2 text-sm text-muted-foreground">
            The product you're looking for doesn't exist.
          </p>
        </div>
      </div>
    );
  }

  return <ProductDetail product={product} />;
}
