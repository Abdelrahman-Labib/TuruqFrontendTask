/**
 * Product Detail Page (/products/[id]) — Server Component shell
 *
 * 1. Fetches the product server-side using the dynamic `id` param.
 * 2. Passes the data as a prop to the <ProductDetail> Client Component,
 *    which handles the interactive edit form and live display update.
 *
 * This pattern keeps data fetching on the server while allowing
 * client-side interactivity only where it's actually needed.
 */

import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getProductById } from "@/lib/api";
import ProductDetail from "@/components/products/ProductDetail";
import styles from "./page.module.css";

interface ProductPageProps {
  params: Promise<{ id: string }>;
}

/** Dynamic metadata — sets page title to the product name */
export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
  const { id } = await params;
  const product = await getProductById(id);

  return {
    title: product ? product.productName : "Product Not Found",
    description: product
      ? `View and edit details for ${product.productName} — ${product.productVariant} variant.`
      : "Product not found in the warehouse inventory.",
  };
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { id } = await params;

  // Fetch product server-side
  const product = await getProductById(id);

  // Show 404-style UI if product doesn't exist
  if (!product) {
    return (
      <div className={styles.notFound}>
        <h1>Product Not Found</h1>
        <p>No product with ID #{id} exists in the inventory.</p>
        <Link href="/products" className={styles.backBtn}>
          ← Back to Products
        </Link>
      </div>
    );
  }

  // Pass initial product data to Client Component for interactivity
  return <ProductDetail initialProduct={product} />;
}
