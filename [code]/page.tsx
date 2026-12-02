"use cache";
import { getProducts, getProductByCode } from "@/lib/product-api";
import Link from "next/link";
import { notFound } from "next/navigation";
type Props = { params: Promise<{ code: string }> };
export async function generateStaticParams() {
  const products = await getProducts();
  return products.map(({ code }) => ({ code }));
}

export default async function ProductsDetailPage({ params }: Props) {
const {code} = await params;
const product = await getProductByCode(code);
if (!product) notFound();

return <section className="max-w-xl rounded-xl border bg-white p-8">
    <p className="text-sm font-semibold uppercase text-sky-700">Dynamic segment: [code]</p>
    <div className="mt-4 text-5xl">{product.image}</div><h1 className="mt-3 text-3xl font-bold">{product.name}</h1><p className="mt-2 text-slate-500">{product.code}</p><p className="mt-5 text-xl font-semibold">${product.price.toFixed(2)}</p><Link href="/products" className="mt-6 inline-block text-sky-700 underline">Back to products</Link></section>;

}