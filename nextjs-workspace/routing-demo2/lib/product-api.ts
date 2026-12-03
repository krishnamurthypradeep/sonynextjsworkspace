import type { Product } from "@/lib/products";

const API = process.env.PRODUCT_API_URL ?? "http://localhost:4000/products";

// const options = { next: { revalidate: 60 } };

const options = {cache: "no-store" as const} ;
export async function getProducts(): Promise<Product[]> {
  const response = await fetch(API, options);
  if (!response.ok) throw new Error(`Products API: ${response.status}`);
  return response.json();
}

export async function getProductByCode(code: string): Promise<Product | undefined> {
  const response = await fetch(`${API}?code=${encodeURIComponent(code)}`, options);
  if (!response.ok) throw new Error(`Products API: ${response.status}`);
  const products: Product[] = await response.json();
  return products[0];
}
