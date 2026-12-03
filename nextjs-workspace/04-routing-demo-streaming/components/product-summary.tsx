import { delay } from "@/lib/delay";
import { getProducts } from "@/lib/product-api";

export default async function ProductSummary() {
  await delay(2000);
  const products = await getProducts();
  return (
    <section className="rounded-xl border border-emerald-300 bg-emerald-50 p-5">
      <h2 className="font-semibold">Product summary</h2>
      <p>{products.length} products in the catalogue</p>
      <p className="text-sm">Ready after approximately 2 seconds + API time.</p>
    </section>
  );
}
