import { revalidateTag } from "next/cache";
import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  const secret = process.env.REVALIDATE_SECRET;
  if (!secret || request.headers.get("x-revalidate-secret") !== secret) {
    return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
  }
  const body = await request.json().catch(() => null);
  const tag = body?.tag;
  if (typeof tag !== "string" || (tag !== "products" && !/^product:[A-Z0-9-]+$/.test(tag))) {
    return NextResponse.json({ message: "Invalid tag" }, { status: 400 });
  }
  // Webhook-style immediate expiration; next request fetches fresh data.
  revalidateTag(tag, { expire: 0 });
  return NextResponse.json({ revalidated: true, tag });
}
