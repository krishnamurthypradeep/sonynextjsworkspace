import ProductDetail from "@/components/product-detail";
import Link from "next/link";
export default async function Page({params}: {params: Promise<{code: string}>}) {
 const {code} = await params;
 return <><ProductDetail code={code}/><Link className="mt-4 inline-block underline" href="/products">Back to products</Link></>;
}
