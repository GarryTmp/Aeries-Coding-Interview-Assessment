# Aeries Product Detail Page

E-commerce product detail page for an Australian pharmacy platform. Built as part of the Aeries technical assessment.

## Quick Start

```bash
cd frontend
pnpm install
pnpm run dev
```

Open http://localhost:8080 in your browser.

**Run tests:**

```bash
pnpm run test
```

## Tech Stack

| Layer | Choice |
|-------|--------|
| Framework | React 19 + TanStack Start (Vite-based) |
| Language | TypeScript (strict mode) |
| Styling | Tailwind v4 + shadcn/ui |
| State | Zustand (cart count) |
| Icons | Lucide React |
| Package Manager | pnpm |

## Features

### Product Display
- Product image gallery with thumbnail navigation
- Product name, price, and real-time stock status
- Expandable product details via accordion (Details / Dimensions / Care / Shipping & Returns)
- Dark mode support with system preference detection and manual toggle

### Variant Selection
- Two variant dimensions: **Color** (Black / White) and **Storage** (128GB / 256GB)
- Color swatch squares with visual selection ring
- Storage capacity text pills
- Out-of-stock variants are visually disabled with strikethrough and cross mark
- Price and stock status update immediately on variant change

### Quantity Control
- Minimum quantity: 1
- Maximum quantity: available stock for the selected SKU
- Increase button disabled at stock limit
- Real-time total price display

### Add to Cart
- Dual CTA layout: "Buy Now" + "Add to Cart"
- Add to Cart shows loading spinner during async operation
- Success: toast notification + cart badge counter increment
- Failure: error toast with message, cart badge unchanged
- Out-of-stock: button disabled and labeled "Sold Out"

### States Handled
| State | Implementation |
|-------|---------------|
| Loading | Skeleton screen matching final page layout |
| API Error | Error card with message + "Try Again" button |
| Product Not Found | Centered 404 message |
| Out of Stock (variant) | Disabled option + CTA button shows "Sold Out" |
| Empty State | Appropriate messaging when no product data exists |

## Project Structure

```
src/
├── api/product.ts              Mock API: getProductDetail, addToCart
├── types/index.ts              Product, Sku, AddToCartResponse types
├── store/cart.ts               Zustand cart count store
├── hooks/
│   ├── useProduct.ts           Data fetching hook with retry support
│   ├── useTheme.ts             Dark mode toggle (localStorage + system preference)
│   └── use-mobile.ts           Responsive breakpoint detection
├── components/
│   ├── Header.tsx              Sticky header: logo, nav, theme toggle, cart badge
│   ├── ProductDetail.tsx       Main page: useReducer for SKU+qty, variant selection, CTA
│   ├── ProductGallery.tsx      Main image + vertical thumbnail rail with crossfade
│   ├── ProductSkeleton.tsx     Loading skeleton matching final layout
│   ├── ErrorBoundary.tsx       Class-based render error boundary
│   └── ui/                     shadcn/ui component library
├── routes/
│   ├── __root.tsx              Root layout: fonts, meta tags, dark mode init
│   └── index.tsx               Home route: page assembly with all state branches
├── styles.css                  Design tokens (OKLCH), animations, noise texture
└── router.tsx                  TanStack Router configuration
```

## Mock API

Two async functions in `src/api/product.ts`:

### `getProductDetail(productId)`
Returns a `Product` object with 4 SKUs (Black/White × 128GB/256GB). Simulates 600ms latency. One SKU (White 128GB) has stock = 0 to exercise the out-of-stock path.

### `addToCart({ productId, skuId, quantity })`
Returns `{ success: true, cartCount }` (90% probability) or `{ success: false, message }` (10% probability). Simulates 500ms latency.

## Testing

14 unit tests with Vitest covering the two core logic surfaces:

| Suite | Tests | Coverage |
|-------|-------|----------|
| `api/__tests__/product.test.ts` | 6 | `getProductDetail`: correct shape, 4 SKUs, OOS variant, error for unknown ID. `addToCart`: success path, failure path with 10% probability. |
| `components/__tests__/reducer.test.ts` | 8 | `setSku`: switch and preserve qty, clamp qty to new stock, qty→1 on OOS. `setQty`: within limits, min clamp (0, negative), max clamp, stock=0 clamp. |

The `skuReducer` is extracted to `src/lib/reducer.ts` so it can be tested independently of React components.

## Design System

| Token | Light Mode | Dark Mode |
|-------|-----------|-----------|
| Background | slate-50 `#F8FAFC` | slate-950 `#020617` |
| Card | white `#FFFFFF` | slate-900 `#0F172A` |
| Accent | teal-600 `#0D9488` | teal-500 `#0AB6AB` |
| Text Primary | slate-900 `#0F172A` | slate-100 `#F1F5F9` |
| Text Secondary | slate-500 `#64748B` | slate-400 `#94A3B8` |
| Headings | Rubik (700) | — |
| Body | Nunito Sans (400, 600) | — |

The teal accent reflects the Australian pharmacy context: health, trust, and coastal identity.

## Assumptions

- A single product page is sufficient for this assessment. No product listing, multi-route navigation, or checkout flow is implemented.
- Mock API functions simulate network latency but do not make real HTTP requests.
- The "Buy Now" button shows an informational toast since no checkout flow exists.
- URL-based variant pre-selection (`?skuId=`) was intentionally removed to avoid a scroll position reset conflict with TanStack Router's `scrollRestoration` feature.
- Product images are sourced from Unsplash and loaded over HTTPS.
- The page is designed for modern browsers (Chrome, Firefox, Safari, Edge).
- Dark mode follows system preference by default, with manual toggle persisted to localStorage.
- All animations respect `prefers-reduced-motion`.
- The noise grain texture overlay uses a fixed pseudo-element positioned behind all content to avoid scroll interference.
