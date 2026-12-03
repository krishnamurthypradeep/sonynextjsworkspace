"use client";
import type { Product } from "@/lib/products";
import Link from "next/link";
import { useMemo, useState } from "react";

export default function ProductsTable({products, basePath}: {products: Product[]; basePath: string}) {
            const [filter, setFilter] = useState("");
            const [showImage, setShowImage] = useState(true);
            const filteredProducts = useMemo(()=>{
               return products.filter((product) =>
                product.name.toLowerCase().includes(filter.toLowerCase()) ||
                product.code.toLowerCase().includes(filter.toLowerCase())
                )}     , [filter, products]);  
    return (

     <div className="overflow-hidden rounded-xl border border-sky-300 bg-white shadow-sm">

      {/* Header */}
      <div className="bg-sky-700 px-6 py-4">
        <h2 className="text-2xl font-semibold text-white">
          Product List
        </h2>
      </div>

      <div className="overflow-x-auto p-5">
<div className="mb-5 flex flex-wrap items-center gap-4">
          <label htmlFor="filter" className="text-sm font-medium">Filter by:</label>
          <input id="filter" type="search" value={filter} onChange={(e) => setFilter(e.target.value)} placeholder="Product name or code" className="w-full max-w-xs rounded-md border border-slate-300 px-3 py-2 text-sm focus:border-sky-600 focus:outline-none" />
          <button onClick={() => setShowImage((v) => !v)} className="rounded-md bg-sky-600 px-3 py-2 text-sm font-medium text-white hover:bg-sky-700 focus:outline-none focus:ring-2 focus:ring-sky-500 focus:ring-offset-2">{showImage ? "Hide Image" : "Show Image"}</button>
        </div>
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="border-b text-sky-700">
              {showImage && <th className="p-4">Image</th>}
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

            {filteredProducts.map((product) => (
              <tr key={product.id} className="border-b">
                {showImage && <td className="p-4">{product.image}</td>}
                <td className="p-4">{product.name}</td>
                <td className="p-4">
                  <Link prefetch={false} className="text-sky-700 underline" href={`${basePath}/${product.code}`}>{product.code}</Link></td>
                <td className="p-4">{product.availableOn}</td>
                <td className="p-4">${product.price.toFixed(2)}</td>
                <td className="p-4">{product.rating}</td>
              </tr>
            ))}
          
          </tbody>
        </table>

        {/* TODO 8: Display total filtered products */}

      </div>
    </div>
  )
}

/*


useState and useEffect
onCLick or onChange
browser api's like cookies, local storage, session storage
3rd party libraries that depend on the browser like react-slick, react-datepicker, react-tooltip, react-modal, react-select, etc.
*/