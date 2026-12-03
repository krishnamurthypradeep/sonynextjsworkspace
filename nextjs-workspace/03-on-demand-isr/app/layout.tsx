import type { Metadata } from 'next';
import Link from 'next/link';
import './globals.css';
export const metadata: Metadata = { title: { default: 'Everyday Tools', template: '%s | Everyday Tools' }, description: 'Tools, garden supplies and everyday essentials.' };
export default function RootLayout({children}: {children: React.ReactNode}) {
 return <html lang="en"><body className="min-h-screen bg-slate-50 text-slate-900"><header className="border-b bg-white"><nav className="mx-auto flex max-w-6xl flex-wrap items-center gap-5 p-6 text-sm"><Link href="/" className="mr-auto text-xl font-bold text-sky-800">Everyday Tools</Link><Link href="/about">About</Link><Link href="/buying-guide">Buying guide</Link><Link href="/products" prefetch={false}>Shop</Link></nav></header><main className="mx-auto max-w-6xl p-6">{children}</main><footer className="mx-auto max-w-6xl border-t p-6 text-sm text-slate-500">Everyday Tools · Training storefront</footer></body></html>;
}
