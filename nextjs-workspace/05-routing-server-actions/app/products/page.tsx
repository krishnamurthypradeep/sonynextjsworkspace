import ProductsTable from "@/components/products-table";
import { getProducts } from "@/lib/product-api";
export default async function ProductsPage() {
const products =await getProducts();
const renderedAt = new Date().toISOString();
    return (    
<section className="space-y-6">
    <div>
<h1 className="text-2xl font-bold">Products — Server Actions</h1>
       
         <p className="mt-2 rounded-md bg-sky-50 p-3 font-mono text-xs text-sky-900" data-testid="server-render-time">Server rendered at: {renderedAt}</p>
     
    </div>
    <ProductsTable products={products} />
      
    </section>
  );

}