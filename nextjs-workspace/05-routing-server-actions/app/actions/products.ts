"use server";

import { savePrice } from "@/lib/product-mutations";

export async function updatePrice(code: string, _previous: { message: string; ok: boolean }, formData: FormData) {
  try {
    await savePrice(code, formData);
    return { message: "Price saved and cache refreshed.", ok: true };
  } catch (error) {
    return { message: error instanceof Error ? error.message : "Update failed.", ok: false };
  }
}
