import type { Metadata } from "next";
export const metadata: Metadata = { title: 'On-demand ISR — product catalogue', description: 'Browse our products. Prices update after a cache invalidation event.' };
import ProductsTable from "@/components/products-table";
import { getProducts } from "@/lib/product-api";
export default async function ProductsPage() {
const products =await getProducts();
const renderedAt = new Date().toISOString();
    return (    
<section className="space-y-6"><h1 className="text-2xl font-bold">On-demand ISR — product catalogue</h1><p className="text-slate-600">Browse our products. Prices update after a cache invalidation event.</p>
    <div>
       
         <p className="mt-2 rounded-md bg-sky-50 p-3 font-mono text-xs text-sky-900" data-testid="server-render-time">Server rendered at: {renderedAt}</p>
     
    </div>
    <ProductsTable products={products} basePath="/products" />
      
    </section>
  );

}