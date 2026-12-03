import { Suspense } from "react";
import ProductSummary from "@/components/product-summary";
import StreamedProducts from "@/components/streamed-products";

export const dynamic = "force-dynamic";

export default function ProductsPage() {
  return (
    <section className="space-y-4">
      <h1 className="text-2xl font-bold">Streaming product catalogue</h1>
      <p>The page shell is ready. The two sections load independently.</p>
      <Suspense fallback={<div role="status" className="animate-pulse rounded-xl bg-emerald-100 p-5">Loading summary (2 seconds)…</div>}>
        <ProductSummary />
      </Suspense>
      <Suspense fallback={<div role="status" className="animate-pulse rounded-xl bg-sky-100 p-8">Loading products (5 seconds)…</div>}>
        <StreamedProducts />
      </Suspense>
      <footer className="rounded-lg border p-4 text-sm">Catalogue footer — part of the immediate page shell.</footer>
    </section>
  );
}
