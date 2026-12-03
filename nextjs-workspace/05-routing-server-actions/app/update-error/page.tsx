import Link from "next/link";
export default function UpdateError() {
  return <main className="space-y-4"><h1 className="text-xl font-bold">Price update failed</h1><p>Check the price and ensure JSON Server is running.</p><Link className="underline" href="/products">Return to products</Link></main>;
}
