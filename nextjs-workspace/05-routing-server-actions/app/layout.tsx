import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = { title: "Products demo", description: "Product catalogue rendering demonstration" };
export default function RootLayout({children}: {children: React.ReactNode}) {
 return <html lang="en"><body className="min-h-screen antialiased p-6">{children}</body></html>;
}
