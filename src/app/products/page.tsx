/**
 * Products Page (/products) — Server Component
 *
 * Fetches all products server-side from the mock API,
 * then renders each as a ProductCard in a responsive grid.
 *
 * Using a Server Component here means:
 * - No client-side fetch waterfall
 * - Data is streamed/rendered on the server
 * - Smaller JS bundle sent to the browser
 */

import type { Metadata } from "next";
import { getProducts } from "@/lib/api";
import ProductCard from "@/components/products/ProductCard";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Products",
  description: "Browse all warehouse products — view stock, variants, and pricing.",
};

export default async function ProductsPage() {
  let products;

  try {
    // Server-side data fetch — runs at request time
    products = await getProducts();
  } catch {
    return (
      <div className={styles.errorBox}>
        <h2>⚠ Failed to load products</h2>
        <p>Could not reach the inventory API. Please try again later.</p>
      </div>
    );
  }

  return (
    <>
      {/* ── Page header ─────────────────────────────── */}
      <header>
        <h1 className="page-title">Product Inventory</h1>
        <p className="page-subtitle">
          Browse and manage all warehouse products
        </p>
      </header>

      {/* ── Toolbar ─────────────────────────────────── */}
      <div className={styles.toolbar}>
        <span className={styles.count}>
          {products.length} products
        </span>
      </div>

      {/* ── Products grid ───────────────────────────── */}
      <section aria-label="Product listing">
        <div className={styles.grid}>
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>
    </>
  );
}
