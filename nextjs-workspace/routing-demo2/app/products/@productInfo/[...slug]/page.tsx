import ProductDetail from "@/components/product-details";
import Link from "next/link";
import { notFound } from "next/navigation";
export default async function Page({params}: {params: Promise<{slug: string[]}>}) {
 const {slug} = await params;
 const [code, view = "details"] = slug;
 if (slug.length > 2 || !["details", "reviews", "availability"].includes(view)) notFound();
 return <section className="mx-auto max-w-2xl space-y-4">
 <h1 className="text-2xl font-bold">Catch-all segment: [...slug]</h1>
 <pre className="rounded bg-sky-100 p-3">{JSON.stringify(slug)}</pre>
 <nav className="flex flex-wrap gap-4 text-sky-700 underline">
 <Link href="/products">All products</Link>
 { ["details", "reviews", "availability"].map(v => <Link key={v} href={`/products/${code}/${v}`}>{v}</Link>) }
 </nav><ProductDetail code={code} view={view}/></section>;
}
