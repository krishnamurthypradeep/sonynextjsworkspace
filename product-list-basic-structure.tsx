
"use client";

import { useMemo, useState } from "react";
import type { Product } from "@/lib/products";

export default function ProductTable({
  products,
}: {
  products: Product[];
}) {
  // TODO 1: Add state for filtering products

  // TODO 2: Add state for showing/hiding images

  // TODO 3: Implement filtering using useMemo

  return (
    <div className="overflow-hidden rounded-xl border border-sky-300 bg-white shadow-sm">

      {/* Header */}
      <div className="bg-sky-700 px-6 py-4">
        <h2 className="text-2xl font-semibold text-white">
          Product List
        </h2>
      </div>

      <div className="overflow-x-auto p-5">

        {/* TODO 4: Add filter input and image toggle button */}

        {/* Product Table */}
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="border-b text-sky-700">
              <th className="p-4">Product</th>
              <th className="p-4">Code</th>
              <th className="p-4">Available</th>
              <th className="p-4">Price</th>
              <th className="p-4">5 Star Rating</th>
            </tr>
          </thead>

          <tbody>
            {/* TODO 5: Display products using map() */}

            {/* TODO 6: Add conditional image column */}

            {/* TODO 7: Handle empty search results */}
          </tbody>
        </table>

        {/* TODO 8: Display total filtered products */}

      </div>
    </div>
  );
}
