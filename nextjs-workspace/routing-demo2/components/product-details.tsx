import { getProductByCode } from "@/lib/product-api";
import { notFound } from "next/navigation";
export default async function ProductDetail({code, view = "details"}: {code: string; view?: string}) {
 const product = await getProductByCode(code);
 if (!product) notFound();
 return <section className="space-y-3 rounded-xl border bg-white p-6">
 <div className="text-4xl">{product.image}</div><h2 className="text-2xl font-bold">{product.name}</h2><p>{product.code}</p>
 {view === "details" && <p>Price: ${product.price.toFixed(2)}</p>}
 {view === "reviews" && <p>Rating: {product.rating} / 5</p>}
 {view === "availability" && <p>Available: {product.availableOn}</p>}
 </section>;
}
