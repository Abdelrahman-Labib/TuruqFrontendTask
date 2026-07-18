/**
 * ProductCard — Server Component
 *
 * Displays a single product summary on the /products listing page.
 * Clicking it navigates to /products/[id].
 */

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Product } from "@/types/product";
import VariantBadge from "@/components/ui/VariantBadge";
import styles from "./ProductCard.module.css";

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const { id, productName, productVariant, productPrice } = product;

  return (
    <Link
      href={`/products/${id}`}
      className={styles.card}
      aria-label={`View details for ${productName}`}
    >
      {/* Header: ID tag + variant badge */}
      <div className={styles.header}>
        <span className={styles.idTag}>#{String(id).padStart(3, "0")}</span>
        <VariantBadge variant={productVariant} />
      </div>

      {/* Product name */}
      <h2 className={styles.name}>{productName}</h2>

      {/* Price */}
      <span className={styles.price}>
        ${productPrice.toFixed(2)}
      </span>

      {/* Animated CTA */}
      <span className={styles.cta} aria-hidden="true">
        View details <ArrowRight size={13} strokeWidth={2.5} />
      </span>
    </Link>
  );
}
