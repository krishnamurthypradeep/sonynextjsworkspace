import Link from "next/link";
export default function Home() {
 return <main className="mx-auto max-w-3xl p-8 space-y-4"><h1 className="text-3xl font-bold">Products — Server Actions</h1><p>Open a product detail page to edit its price using either Server Action form.</p><Link className="text-sky-600 underline" href="/products">View products</Link></main>;
}
