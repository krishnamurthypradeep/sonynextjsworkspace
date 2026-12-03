import ProductsTable from "@/components/products-table";
import { getProducts } from "@/lib/product-api";
export default async function Page() { return <ProductsTable products={await getProducts()} />; }
