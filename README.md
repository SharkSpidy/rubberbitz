# Rubber Bits NZ — E-Commerce Storefront

> **Demo shop for `shop.rubberbitsnz.com`**
> Built with React 18 · TypeScript · Vite 5 · React Router 6

---

## Quick Start

```bash
# Install dependencies
npm install

# Start the development server (opens at http://localhost:3000)
npm run dev

# Type-check the project
npx tsc --noEmit

# Production build → ./dist
npm run build

# Preview the production build locally
npm run preview
```

---

## Project Structure

```
rubberbitsnz-shop/
├── index.html                   # Entry HTML
├── vite.config.ts               # Vite config
├── tsconfig.json                # TypeScript config
├── package.json
└── src/
    ├── main.tsx                 # React entry point
    ├── App.tsx                  # Root layout (Header + Sidebar + Router + CartDrawer)
    ├── styles/
    │   └── index.css            # All styles (CSS custom properties, no Tailwind)
    ├── context/
    │   └── CartContext.tsx      # Global cart state (localStorage-persisted)
    ├── data/
    │   └── products.ts          # 50+ mock products across 11 categories + helpers
    ├── components/
    │   ├── TopBar.tsx           # Utility bar (phone, email, promo notice)
    │   ├── Header.tsx           # Sticky header (logo, search, cart, account)
    │   ├── Sidebar.tsx          # Persistent left category nav with subcategories
    │   ├── CartDrawer.tsx       # Slide-out cart panel
    │   ├── Footer.tsx           # Full-width footer
    │   ├── Breadcrumbs.tsx      # Context-aware breadcrumb trail
    │   ├── ProductCard.tsx      # Grid card with add-to-cart
    │   └── ProductSwatch.tsx    # SVG product illustration (no photos needed)
    └── pages/
        ├── HomePage.tsx         # Hero + trust strip + category grid + featured products
        ├── CategoryPage.tsx     # Filtered/sorted product grid + subcategory chips
        ├── ProductDetailPage.tsx# Full product info + spec table + related products
        ├── SearchPage.tsx       # Live search results
        ├── CartPage.tsx         # Full cart table + order summary
        ├── CheckoutPage.tsx     # Multi-field checkout form (demo, no payment)
        ├── ContactPage.tsx      # Contact form + info panel
        ├── AccountPage.tsx      # Sign-in + account feature highlights
        └── NotFoundPage.tsx     # 404 page
```

---

## Product Categories

All 11 categories from the reference image are implemented with full subcategory trees:

| # | Category | Subcategories |
|---|----------|--------------|
| 1 | Rubber Sheets | EPDM, Insertion, Neoprene, Nitrile, Silicone, Foam, Viton, Adhesive, Natural |
| 2 | Rubber Tubes | Non-Toxic, Silicone, Automotive Hoses |
| 3 | Rubber Mats | Tube, Corrugated Wide Rib, Cushioned Bevelled, Foot Viper, Industrial, Horse/Cow, Ute/Truck, Marine, Playground |
| 4 | PVC Strip Curtains | Made to Order (Assembled), Replacement Strips |
| 5 | Custom Rubber Strips | EPDM, Neoprene, Nitrile, Insertion, Adhesive |
| 6 | Rubber Gaskets and Seals | EPDM, Neoprene, Silicone, Nitrile, Foam |
| 7 | Rubber Extrusions | E-Shape, P-Shape, Sponge, Channel, D-Fenders, Gunwale, Hatch, Window, Wedge |
| 8 | Rubber and Foam Pads | Bridge, Elastomeric, Rubber, Seismic, Foam |
| 9 | Mouldings | Bungs, Anti-Vib Mounts, Grommets, Door Stop, Chair Tips, Wheel Chocks, Tie-Down, Caster |
| 10 | Automotive Products | Anti-Vib, Hoses, Body Plugs, Glass Door Seals, Grommets, Pinch Weld, Sponge Seals |
| 11 | Boat Window Rubber | Rollers, Hatch Seals, Window Seals, Gunwale Seals |

---

## Key Features

- **Persistent sidebar** — sticky category nav with expandable subcategory trees
- **Live search** — instant results page across name, description, SKU, tags
- **Cart** — add/remove/update quantities; persisted to `localStorage`; slide-out drawer + full cart page
- **Checkout** — mock multi-step form with demo success screen
- **Filters & sort** — in-stock filter + sort by featured / price / name on category pages
- **Breadcrumbs** — on all inner pages
- **Product swatches** — SVG illustrations per category (no external images required)
- **Responsive** — mobile hamburger menu, collapsing sidebar overlay, 2-column product grid on small screens
- **TypeScript strict mode** — 0 type errors

---

## Customisation Notes

### Replacing mock products
Edit `src/data/products.ts`. Each `Product` object supports:
- `badge`: `'new' | 'popular' | 'sale'`
- `salePrice`: optional reduced price (shows original crossed out)
- `specifications`: key-value pairs shown in the detail page spec table

### Swapping SVG swatches for real photos
In `ProductSwatch.tsx`, replace the `<svg>` return with an `<img>` tag pointing to your image URL or import. The parent containers are already sized correctly.

### Connecting a real backend
The cart currently uses `localStorage`. To connect to an API:
1. Replace the cart `useState` logic in `CartContext.tsx` with API calls.
2. Replace the `CheckoutPage` form submit handler with a real payment provider (Stripe, PaymentExpress/Windcave, etc.).

### Payment integration (NZ)
Recommended NZ payment gateways:
- **Windcave (Payment Express)** — most common NZ merchant
- **Stripe** — global, excellent React SDK
- **Afterpay** — buy now pay later popular in NZ

---

## Technology

| Tool | Version | Purpose |
|------|---------|---------|
| React | 18.2 | UI framework |
| TypeScript | 5.2 | Type safety |
| Vite | 5.2 | Build tool & dev server |
| React Router | 6.22 | Client-side routing |
| Lucide React | 0.363 | Icons |
| CSS Custom Properties | — | Design tokens, no Tailwind needed |

---

*Demo storefront — no real payments processed. Contact info and branding © Rubber Bits NZ / Sigmma Engineering Ltd.*
