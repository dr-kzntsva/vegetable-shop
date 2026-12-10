import type { Product } from "../types/product";

const PRODUCTS_URL =
  "https://res.cloudinary.com/sivadass/raw/upload/v1535817394/json/products.json";

export async function getProducts(signal?: AbortSignal): Promise<Product[]> {
  const response = await fetch(PRODUCTS_URL, { signal });

  if (!response.ok) {
    throw new Error("Failed to load products");
  }

  const data: Product[] = await response.json();

  return data;
}
