"use client";

import { useActionState } from "react";
import { useFormStatus } from "react-dom";
import { updatePrice } from "@/app/actions/products";

function SubmitButton() {
  const { pending } = useFormStatus();
  return <button disabled={pending} className="rounded bg-sky-700 px-4 py-2 text-white disabled:opacity-50">{pending ? "Saving..." : "Save price"}</button>;
}

export default function PriceForm({ code, price }: { code: string; price: number }) {
  const [state, action] = useActionState(updatePrice.bind(null, code), { message: "", ok: false });
  return <form action={action} className="space-y-3">
    <label className="block">New price ($)<input name="price" type="number" min="0" max="1000000" step="0.01" required defaultValue={price} className="ml-2 rounded border p-2" /></label>
    <SubmitButton />
    <p aria-live="polite" className={state.ok ? "text-green-700" : "text-red-700"}>{state.message}</p>
  </form>;
}
