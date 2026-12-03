import "server-only";
import { updateTag } from "next/cache";
import { getProductByCode } from "@/lib/product-api";

const API = process.env.PRODUCT_API_URL ?? "http://localhost:4000/products";

export async function savePrice(code: string, formData: FormData) {
  const raw = formData.get("price");
  if (typeof raw !== "string" || !/^\d+(\.\d{1,2})?$/.test(raw.trim())) {
    throw new Error("Enter a valid non-negative price with up to two decimals.");
  }
  const price = Number(raw);
  if (!Number.isFinite(price) || price > 1000000) throw new Error("Price is out of range.");
  // Local classroom demo only. Authenticate and authorize the editor here in production.
  const product = await getProductByCode(code);
  if (!product) throw new Error("Product not found.");
  const response = await fetch(`${API}/${encodeURIComponent(product.id)}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ price }),
    cache: "no-store",
  });
  if (!response.ok) throw new Error("Unable to update product.");
  updateTag("products");
}
