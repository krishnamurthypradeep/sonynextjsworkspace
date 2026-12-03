import type { ReactNode } from "react";
import Link from "next/link";
import "./globals.css";
export default function RootLayout({children}: {children: ReactNode}) {
 return <html lang="en"><body className="min-h-screen bg-slate-50 p-6 text-slate-900"><main className="mx-auto max-w-6xl space-y-5"><header className="rounded-lg bg-slate-900 p-4 text-white"><h1 className="text-xl font-bold">Route Groups & Streaming Demo</h1><nav className="mt-3 flex flex-wrap gap-4"><Link href="/">Home</Link><Link href="/about">About</Link><Link href="/contact">Contact</Link><Link href="/products" prefetch={false}>Products</Link><Link href="/dashboard">Dashboard</Link><Link href="/settings">Settings</Link></nav></header>{children}</main></body></html>;
}
