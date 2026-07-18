/**
 * Product type definition — matches the shape returned by the mock API
 * @see https://6776992512a55a9a7d0c4868.mockapi.io/products
 */
export interface Product {
  id: number;
  productName: string;
  productVariant: "Small" | "Medium" | "Large" | "Extra Large";
  productPrice: number;
}
