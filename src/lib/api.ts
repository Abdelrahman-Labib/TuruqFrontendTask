import { Product } from "@/types/product";

const API_BASE = "https://6776992512a55a9a7d0c4868.mockapi.io";

/**
 * Fetches all products from the mock API.
 * Used in Server Components for the /products listing page.
 * Revalidates every 60 seconds.
 */
export async function getProducts(): Promise<Product[]> {
  const res = await fetch(`${API_BASE}/products`, {
    next: { revalidate: 60 },
  });

  if (!res.ok) {
    throw new Error(`Failed to fetch products: ${res.status}`);
  }

  return res.json();
}

/**
 * Fetches a single product by its ID.
 *
 * NOTE: The mock API's individual /products/:id endpoint is unreliable
 * (returns "Not found" even for valid IDs). As a workaround, we fetch
 * the full list and find the product by ID — the list endpoint is stable.
 *
 * @param id - Product ID from the route params (string)
 */
export async function getProductById(id: string): Promise<Product | null> {
  try {
    const products = await getProducts();
    const numericId = parseInt(id, 10);
    return products.find((p) => p.id === numericId) ?? null;
  } catch {
    return null;
  }
}
