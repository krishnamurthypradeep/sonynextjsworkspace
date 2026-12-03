import type { ReactNode } from "react";
import Link from "next/link";
export default function Layout({children}: {children: ReactNode}) {
 return <section className="space-y-4"><header className="rounded-lg bg-sky-100 p-4"><p className="font-semibold">(shop) layout — Shop</p><nav className="mt-2 flex flex-wrap gap-4"><Link className="underline" href="/products" prefetch={false}>Streaming products</Link><Link className="underline" href="/products-blocking" prefetch={false}>Blocking comparison</Link></nav></header>{children}</section>;
}
