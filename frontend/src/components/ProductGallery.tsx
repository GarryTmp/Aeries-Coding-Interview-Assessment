import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

export function ProductGallery({ images, alt }: { images: string[]; alt: string }) {
  const [active, setActive] = useState(0);
  const [fading, setFading] = useState(false);

  useEffect(() => {
    setFading(true);
    const t = setTimeout(() => setFading(false), 150);
    return () => clearTimeout(t);
  }, [active]);

  return (
    <div className="flex flex-col-reverse gap-4 md:flex-row md:gap-5">
      {/* Vertical thumbnail rail */}
      <div className="flex shrink-0 gap-3 md:flex-col">
        {images.map((img, i) => (
          <button
            key={img}
            onClick={() => setActive(i)}
            aria-label={`View image ${i + 1}`}
            aria-pressed={active === i}
            className={cn(
              "group relative size-16 overflow-hidden md:size-20 transition-all duration-300 ease-enter motion-reduce:transition-none",
              "ring-1 ring-border/60 hover:ring-foreground/30",
              active === i
                ? "opacity-100 ring-1 ring-foreground ring-offset-2 ring-offset-background shadow-soft"
                : "opacity-60 hover:opacity-90",
            )}
          >
            <img src={img} alt="" className="size-full object-cover" />
            {/* Selected highlight bead */}
            {active === i && (
              <span className="absolute top-1.5 right-1.5 size-2 rounded-full bg-accent shadow-[0_0_6px_var(--color-accent)]" />
            )}
          </button>
        ))}
      </div>

      {/* Main image — Double-Bezel frame */}
      <div className="relative flex-1">
        {/* Outer tray */}
        <div className="overflow-hidden rounded-2xl bg-black/5 ring-1 ring-black/[0.04] dark:bg-white/5 dark:ring-white/[0.06] p-1.5 shadow-soft">
          {/* Inner core */}
          <div className="relative aspect-[4/5] overflow-hidden rounded-[calc(1rem-0.125rem)] bg-muted shadow-[inset_0_1px_1px_rgba(255,255,255,0.12)] dark:shadow-[inset_0_1px_1px_rgba(255,255,255,0.04)]">
            <img
              key={images[active]}
              src={images[active]}
              alt={alt}
              className={cn(
                "size-full object-cover transition-opacity duration-500 ease-enter motion-reduce:transition-none",
                fading ? "opacity-0 scale-105" : "opacity-100 scale-100",
              )}
            />
            {/* Subtle vignette overlay */}
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,transparent_60%,rgba(0,0,0,0.06))]" />
          </div>
        </div>
      </div>
    </div>
  );
}
