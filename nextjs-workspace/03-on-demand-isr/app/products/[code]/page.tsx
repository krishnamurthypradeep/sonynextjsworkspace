import type { Metadata } from "next";
import { getProducts, getProductByCode } from "@/lib/product-api";
import Link from "next/link";
import { notFound } from "next/navigation";
export async function generateStaticParams() {
  const products = await getProducts();
  return products.map(product => ({ code: product.code }));
}
type Props = { params: Promise<{ code: string }> };
export default async function ProductsDetailPage({ params }: Props) {
const {code} = await params;
const product = await getProductByCode(code);
if (!product) notFound();
const renderedAt = new Date().toISOString();

return <section className="max-w-xl rounded-xl border bg-white p-8">
    <p className="text-sm font-semibold uppercase text-sky-700">Dynamic segment: [code]</p>
    <p className="mt-2 rounded-md bg-sky-50 p-3 font-mono text-xs text-sky-900" data-testid="server-render-time">Server rendered at: {renderedAt}</p>
    <div className="mt-4 text-5xl">{product.image}</div><h1 className="mt-3 text-3xl font-bold">{product.name}</h1><p className="mt-2 text-slate-500">{product.code}</p><p className="mt-5 text-xl font-semibold">${product.price.toFixed(2)}</p><Link href="/products" className="mt-6 inline-block text-sky-700 underline">Back to products</Link></section>;

}
export async function generateMetadata({params}: Props): Promise<Metadata> {
 const {code} = await params;
 const product = await getProductByCode(code);
 return product ? {title: product.name, description: `${product.name} (${product.code}) — browse specifications and catalogue pricing.`} : {title: "Product not found"};
}
