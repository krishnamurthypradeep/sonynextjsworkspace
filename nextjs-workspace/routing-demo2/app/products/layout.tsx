import type { ReactNode } from "react";

export default function ProductsLayout({ children, productList, productInfo }: {
  children: ReactNode; productList: ReactNode; productInfo: ReactNode;
}) {
  return (
    <main className="mx-auto max-w-7xl space-y-4 p-6">
      <h1 className="text-2xl font-bold">Parallel product routes</h1>
      {children}
      <div className="grid gap-4 lg:grid-cols-[2fr_1fr]">
        <div className="min-w-0">{productList}</div>
        <div className="min-w-0">{productInfo}</div>
      </div>
    </main>
  );
}
