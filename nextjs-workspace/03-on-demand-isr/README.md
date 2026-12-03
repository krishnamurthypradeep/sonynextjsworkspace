# On-demand ISR — Everyday Tools

Independent workspace. Next.js 16, TypeScript, Tailwind, App Router. Cache Components disabled. Original dependency versions and lockfile retained.

## Run (one workspace at a time)

1. `npm ci`
2. Terminal 1: `npm run api` (port 4000)
3. Terminal 2: `npm run build` then `npm run start` (port 3000)
4. Open http://localhost:3000/products and http://localhost:3000/products/GDN-0011.
5. Change Leaf Rake price from 19.95 to 29.95 in db.json; verify http://localhost:4000/products/1.

Use production mode, not next dev. Hard refresh to avoid client router caching. Stop both servers before switching workspaces.

## Key code
`lib/product-api.ts`: `{ cache: "force-cache", next: { tags: ["products"] } }`

Before building, copy `.env.example` to `.env.local`. Use a strong private secret in production.
After changing db.json, refresh: old price remains. Simulate a CMS webhook:

```bash
curl -X POST http://localhost:3000/api/revalidate -H 'Content-Type: application/json' -H 'x-revalidate-secret: everyday-tools-demo-secret' -d '{"tag":"products"}'
```

Hard refresh catalogue and detail. The next server access should fetch fresh data. `product:GDN-0011` targets detail only; `products` targets catalogue and all details. No timer is configured. Try `revalidateTag(tag, "max")` for stale-while-revalidate instead. JSON Server does not send webhooks automatically.

Build/runtime not tested in the packaging environment.
