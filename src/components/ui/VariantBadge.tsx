/**
 * VariantBadge — Server Component
 *
 * Colour-coded pill badge for product variant sizes.
 */

import { Product } from "@/types/product";
import styles from "./VariantBadge.module.css";

const VARIANT_CLASS: Record<Product["productVariant"], string> = {
  Small: styles.small,
  Medium: styles.medium,
  Large: styles.large,
  "Extra Large": styles.xl,
};

interface VariantBadgeProps {
  variant: Product["productVariant"];
}

export default function VariantBadge({ variant }: VariantBadgeProps) {
  return (
    <span className={`${styles.badge} ${VARIANT_CLASS[variant] ?? ""}`}>
      {variant}
    </span>
  );
}
