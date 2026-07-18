"use client";

/**
 * ProductDetail — Client Component
 *
 * PURPOSE:
 * 1. Display the product's ID, Name, Variant, and Price at the top.
 * 2. Provide an edit form at the bottom with all 4 fields.
 * 3. When the form is submitted, immediately update the display at the top.
 *
 * Since the mock API is read-only, all changes are local (React state).
 * The parent Server Component fetches the initial data and passes it here.
 */

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, CheckCircle } from "lucide-react";
import { Product } from "@/types/product";
import styles from "./ProductDetail.module.css";

const VARIANTS: Product["productVariant"][] = [
  "Small",
  "Medium",
  "Large",
  "Extra Large",
];

interface ProductDetailProps {
  initialProduct: Product;
}

export default function ProductDetail({ initialProduct }: ProductDetailProps) {
  /**
   * `product` — what is shown in the detail display (top section).
   * Updated when the form is submitted.
   */
  const [product, setProduct] = useState<Product>(initialProduct);

  /**
   * `draft` — tracks the current values inside the form inputs.
   * Updated on every keystroke / selection change.
   */
  const [draft, setDraft] = useState<Product>(initialProduct);

  /** Shown briefly after a successful form submission */
  const [saved, setSaved] = useState(false);

  /**
   * Form submit handler.
   * Copies draft → product, which re-renders the detail section above
   * with the new values.
   */
  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setProduct({ ...draft });
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  }

  return (
    <>
      {/* ── Back link ──────────────────────────────────────────── */}
      <Link href="/products" className={styles.backLink} id="back-to-products">
        <ArrowLeft size={14} strokeWidth={2.5} />
        Back to Products
      </Link>

      {/* ════════════════════════════════════════════════════════
          SECTION 1 — PRODUCT DETAILS (live — updates on submit)
          Shows: ID · Name · Variant · Price
         ════════════════════════════════════════════════════════ */}
      <section className={styles.detailCard} aria-label="Product details">
        <h1 className={styles.sectionTitle}>Product Details</h1>
        <p className={styles.sectionHint}>
          This section updates when you submit the form below.
        </p>

        <div className={styles.fieldsDisplay}>
          {/* ID */}
          <div className={styles.fieldRow}>
            <span className={styles.fieldLabel}>ID</span>
            <span className={styles.fieldValue} id="display-id">
              {product.id}
            </span>
          </div>

          {/* Name */}
          <div className={styles.fieldRow}>
            <span className={styles.fieldLabel}>Name</span>
            <span className={styles.fieldValue} id="display-name">
              {product.productName}
            </span>
          </div>

          {/* Variant */}
          <div className={styles.fieldRow}>
            <span className={styles.fieldLabel}>Variant</span>
            <span
              className={`${styles.fieldValue} ${styles.variantValue} ${
                styles[`variant${product.productVariant.replace(" ", "")}`]
              }`}
              id="display-variant"
            >
              {product.productVariant}
            </span>
          </div>

          {/* Price */}
          <div className={styles.fieldRow}>
            <span className={styles.fieldLabel}>Price</span>
            <span className={`${styles.fieldValue} ${styles.priceValue}`} id="display-price">
              ${product.productPrice.toFixed(2)}
            </span>
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════
          SECTION 2 — EDIT FORM
          Fields: ID (read-only) · Name · Variant · Price
          On submit → updates the display section above
         ════════════════════════════════════════════════════════ */}
      <section className={styles.formCard} aria-label="Edit product details">
        <h2 className={styles.sectionTitle}>Edit Product Details</h2>
        <p className={styles.sectionHint}>
          Changes are reflected in the product details above upon submission.
        </p>

        {/* Success confirmation */}
        {saved && (
          <div className={styles.toast} role="status" aria-live="polite">
            <CheckCircle size={15} strokeWidth={2.5} />
            Product details updated successfully
          </div>
        )}

        <form className={styles.form} onSubmit={handleSubmit} id="product-edit-form">
          {/* ── ID (read-only) ─────────────────────────────────── */}
          <div className={styles.fieldGroup}>
            <label htmlFor="edit-id" className={styles.label}>
              ID
            </label>
            <input
              id="edit-id"
              type="text"
              className={`${styles.input} ${styles.readOnly}`}
              value={draft.id}
              readOnly
              aria-readonly="true"
              title="Product ID cannot be changed"
            />
          </div>

          {/* ── Name ───────────────────────────────────────────── */}
          <div className={styles.fieldGroup}>
            <label htmlFor="edit-name" className={styles.label}>
              Name
            </label>
            <input
              id="edit-name"
              type="text"
              className={styles.input}
              value={draft.productName}
              onChange={(e) =>
                setDraft((d) => ({ ...d, productName: e.target.value }))
              }
              required
              aria-required="true"
              placeholder="Product name"
            />
          </div>

          {/* ── Variant ────────────────────────────────────────── */}
          <div className={styles.fieldGroup}>
            <label htmlFor="edit-variant" className={styles.label}>
              Variant
            </label>
            <select
              id="edit-variant"
              className={styles.select}
              value={draft.productVariant}
              onChange={(e) =>
                setDraft((d) => ({
                  ...d,
                  productVariant: e.target.value as Product["productVariant"],
                }))
              }
              aria-required="true"
            >
              {VARIANTS.map((v) => (
                <option key={v} value={v}>
                  {v}
                </option>
              ))}
            </select>
          </div>

          {/* ── Price ──────────────────────────────────────────── */}
          <div className={styles.fieldGroup}>
            <label htmlFor="edit-price" className={styles.label}>
              Price ($)
            </label>
            <input
              id="edit-price"
              type="number"
              min="0"
              step="0.01"
              className={styles.input}
              value={draft.productPrice}
              onChange={(e) =>
                setDraft((d) => ({
                  ...d,
                  productPrice: parseFloat(e.target.value) || 0,
                }))
              }
              required
              aria-required="true"
              placeholder="0.00"
            />
          </div>

          <button
            type="submit"
            className={styles.submitBtn}
            id="save-product-btn"
          >
            Save Changes
          </button>
        </form>
      </section>
    </>
  );
}
