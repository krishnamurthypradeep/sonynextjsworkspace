import type { ReactNode } from "react";
import Link from "next/link";
export default function Layout({children}: {children: ReactNode}) {
 return <section className="space-y-4"><header className="rounded-lg bg-emerald-100 p-4"><p className="font-semibold">(marketing) layout — Marketing</p><nav className="mt-2 flex flex-wrap gap-4"><Link className="underline" href="/">Home</Link><Link className="underline" href="/about">About</Link><Link className="underline" href="/contact">Contact</Link></nav></header>{children}</section>;
}
