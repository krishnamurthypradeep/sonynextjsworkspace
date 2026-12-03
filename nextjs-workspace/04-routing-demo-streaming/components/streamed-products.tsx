import { delay } from "@/lib/delay";
import { getProducts } from "@/lib/product-api";
import ProductsTable from "@/components/products-table";

export default async function StreamedProducts() {
  await delay(5000);
  const products = await getProducts();
  return <ProductsTable products={products} />;
}


// k_pradeep@live.com