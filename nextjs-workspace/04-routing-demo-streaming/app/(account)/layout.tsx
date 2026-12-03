import type { ReactNode } from "react";
import Link from "next/link";
export default function Layout({children}: {children: ReactNode}) {
 return <section className="space-y-4"><header className="rounded-lg bg-violet-100 p-4"><p className="font-semibold">(account) layout — Account</p><nav className="mt-2 flex flex-wrap gap-4"><Link className="underline" href="/dashboard">Dashboard</Link><Link className="underline" href="/settings">Settings</Link></nav></header>{children}</section>;
}
