# Turuq WMS — Warehouse Moderator App

A **Next.js 14** warehouse management application built for the Turuq Frontend Technical Assessment.

## Tech Stack

| Layer | Choice |
|-------|--------|
| Framework | Next.js 14 (App Router) |
| Language | TypeScript |
| Styling | CSS Modules + CSS Custom Properties |
| Icons | Lucide React |
| Theme | next-themes (persisted to localStorage) |

## Features

- ✅ **5 Profile Cards** — personal info displayed on the root page
- ✅ **Persistent Sidebar** — navigation across all routes
- ✅ **Products Listing** (`/products`) — server-fetched from mock API, 100 products
- ✅ **Product Detail** (`/products/[id]`) — shows ID, name, variant, price + edit form
- ✅ **Live Form Updates** — form edits immediately reflect in the product display
- ✅ **Dark/Light Mode Toggle** — persisted across sessions via localStorage
- ✅ **Server Components** — used for all data fetching (layout, products, detail)
- ✅ **Dynamic Metadata** — each page has its own SEO title/description

## Project Structure

```
src/
├── app/
│   ├── layout.tsx                  # Root layout (ThemeProvider + Sidebar)
│   ├── page.tsx                    # / (5 profile cards)
│   ├── products/
│   │   ├── page.tsx                # /products (product grid)
│   │   └── [id]/
│   │       └── page.tsx            # /products/[id] (detail + form)
│   └── globals.css                 # Design tokens, CSS variables
├── components/
│   ├── layout/
│   │   ├── Sidebar.tsx             # Side navigation (Client)
│   │   ├── ThemeToggle.tsx         # Dark/light toggle (Client)
│   │   └── ThemeProvider.tsx       # next-themes wrapper (Client)
│   ├── profile/
│   │   └── ProfileCard.tsx         # Info card (Server)
│   ├── products/
│   │   ├── ProductCard.tsx         # Product listing card (Server)
│   │   └── ProductDetail.tsx       # Detail + edit form (Client)
│   └── ui/
│       └── VariantBadge.tsx        # Colour-coded size badge (Server)
├── lib/
│   └── api.ts                      # getProducts / getProductById
└── types/
    └── product.ts                  # Product interface
```

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## API

Products are fetched from: `https://6776992512a55a9a7d0c4868.mockapi.io/products`
