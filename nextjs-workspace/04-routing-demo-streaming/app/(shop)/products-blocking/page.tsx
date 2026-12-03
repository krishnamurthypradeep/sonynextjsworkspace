import { delay } from "@/lib/delay";
import { getProducts } from "@/lib/product-api";
import ProductsTable from "@/components/products-table";

export const dynamic = "force-dynamic";

export default async function BlockingProductsPage() {
  const [, , products] = await Promise.all([delay(2000), delay(5000), getProducts()]);
  return <section className="space-y-4"><h1 className="text-2xl font-bold">Blocking product catalogue</h1><p>{products.length} products in the catalogue</p><ProductsTable products={products} /><footer className="rounded-lg border p-4 text-sm">Catalogue footer</footer></section>;
}
