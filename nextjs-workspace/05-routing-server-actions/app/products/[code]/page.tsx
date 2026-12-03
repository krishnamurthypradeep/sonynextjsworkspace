import { getProducts, getProductByCode } from "@/lib/product-api";
import Link from "next/link";
import { redirect } from "next/navigation";
import { savePrice } from "@/lib/product-mutations";
import PriceForm from "@/components/price-form";
import { notFound } from "next/navigation";
type Props = { params: Promise<{ code: string }> };
export const dynamicParams = false;
export async function generateStaticParams() {
  const products = await getProducts();
  return products.map(({ code }) => ({ code }));
}

export default async function ProductsDetailPage({ params }: Props) {
const {code} = await params;
const product = await getProductByCode(code);
if (!product) notFound();

async function updateInline(formData: FormData) {
  "use server";
  try {
    await savePrice(code, formData);
  } catch {
    redirect("/update-error");
  }
  redirect(`/products/${encodeURIComponent(code)}`);
}

const renderedAt = new Date().toISOString();
return <section className="max-w-xl rounded-xl border bg-white p-8">
    <p className="text-sm font-semibold uppercase text-sky-700">Dynamic segment: [code] — On-demand ISR</p><p className="text-xs font-mono">Server rendered at: {renderedAt}</p>
    <div className="mt-4 text-5xl">{product.image}</div><h1 className="mt-3 text-3xl font-bold">{product.name}</h1><p className="mt-2 text-slate-500">{product.code}</p><p className="mt-5 text-xl font-semibold">${product.price.toFixed(2)}</p><div className="mt-6 space-y-6">
      <section className="rounded border p-4"><h2 className="mb-3 font-bold">1. Inline Server Action</h2>
      <form action={updateInline} className="space-y-3">
        <label className="block">New price ($)<input name="price" type="number" min="0" max="1000000" step="0.01" required defaultValue={product.price} className="ml-2 rounded border p-2" /></label>
        <button className="rounded bg-sky-700 px-4 py-2 text-white">Save price (inline)</button>
      </form></section>
      <section className="rounded border p-4"><h2 className="mb-3 font-bold">2. File-level Server Action + Client Component</h2><PriceForm key={product.code} code={product.code} price={product.price} /></section>
    </div><Link href="/products" className="mt-6 inline-block text-sky-700 underline">Back to products</Link></section>;

}