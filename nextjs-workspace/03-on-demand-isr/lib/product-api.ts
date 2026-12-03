import type { Product } from "@/lib/products";
const API = process.env.PRODUCT_API_URL ?? "http://localhost:4000/products";

export async function getProducts(): Promise<Product[]> {
  const response = await fetch(API, { cache: "force-cache", next: { tags: ["products"] } });
  if (!response.ok) throw new Error(`Products API: ${response.status}`);
  return response.json();
}

export async function getProductByCode(code: string): Promise<Product | undefined> {
  const response = await fetch(`${API}?code=${encodeURIComponent(code)}`, { cache: "force-cache", next: { tags: [ `product:${code}`] } });
  if (!response.ok) throw new Error(`Products API: ${response.status}`);
  const products: Product[] = await response.json();
  return products[0];
}
