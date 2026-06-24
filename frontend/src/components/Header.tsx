import { Moon, Search, ShoppingBag, Sun } from "lucide-react";
import { useCart } from "@/store/cart";
import { useTheme } from "@/hooks/useTheme";

export function Header() {
  const count = useCart((s) => s.count);
  const { dark, toggle } = useTheme();

  const nav = ["Health", "Personal Care", "Devices", "Wellness"];

  return (
    <header className="sticky top-0 z-40 border-b border-border/60 bg-background/80 backdrop-blur-2xl shadow-[0_1px_3px_rgba(15,23,42,0.04)] dark:shadow-[0_1px_3px_rgba(0,0,0,0.3)]">
      <div className="mx-auto flex h-16 max-w-[1400px] items-center justify-between gap-8 px-4">
        <div className="flex items-center gap-10">
          <a href="/" className="font-heading text-2xl leading-none tracking-tight text-foreground">
            Aeries
          </a>
          <nav className="hidden items-center gap-7 md:flex">
            {nav.map((n) => (
              <a
                key={n}
                href="#"
                className="text-[11px] font-medium uppercase tracking-[0.18em] text-muted-foreground transition-colors hover:text-foreground"
              >
                {n}
              </a>
            ))}
          </nav>
        </div>
        <div className="flex items-center gap-1">
          <button
            aria-label="Search"
            className="grid size-10 place-items-center rounded-full text-foreground transition-colors hover:bg-muted"
          >
            <Search className="size-[18px]" strokeWidth={1.5} />
          </button>
          <button
            onClick={toggle}
            aria-label="Toggle theme"
            className="grid size-10 place-items-center rounded-full text-foreground transition-colors hover:bg-muted"
          >
            {dark ? (
              <Sun className="size-[18px]" strokeWidth={1.5} />
            ) : (
              <Moon className="size-[18px]" strokeWidth={1.5} />
            )}
          </button>
          <button
            aria-label={`Cart, ${count} items`}
            className="relative grid size-10 place-items-center rounded-full text-foreground transition-colors hover:bg-muted"
          >
            <ShoppingBag className="size-[18px]" strokeWidth={1.5} />
            {count > 0 && (
              <span
                key={count}
                className="absolute right-1 top-1.5 grid min-w-[16px] animate-press-in place-items-center rounded-full bg-foreground px-1 text-[9px] font-bold leading-[16px] text-background motion-reduce:animate-none"
              >
                {count}
              </span>
            )}
          </button>
        </div>
      </div>
    </header>
  );
}
