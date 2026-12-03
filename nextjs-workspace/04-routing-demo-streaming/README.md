# Streaming and Suspense Demo

Extends the Route Groups workspace. All original routes and product interactions remain.

## Run
Use Node 22 or 24 LTS. Run `npm ci`, then `npm run api` in terminal 1 and `npm run dev` in terminal 2. Open http://localhost:3000/products. Keep JSON Server running on port 4000.

## Demonstration
- `/products`: synchronous page shell with two independent Suspense boundaries. Summary waits 2 seconds, table waits 5 seconds, plus API and rendering overhead. The waits overlap rather than adding together. Footer is outside both boundaries.
- `/products-blocking`: awaits both simulated delays and API data before returning the page body; no local Suspense boundary. Shared layouts may still be visible on client navigation.
- `/products/GDN-0011`: existing dynamic detail route.
- Filter and image toggle remain client-side interactions in ProductsTable.

Use a hard reload for each comparison, preferably after warming up the dev server. For a production demonstration run `npm run build` then `npm run start` instead of dev. The routes are force-dynamic and API fetches are no-store. Actual timing varies with server, API, browser and buffering. Some browsers/proxies buffer small streamed chunks; use the network response or `curl -N http://localhost:3000/products` to inspect progressive output. No loading.tsx is added: this lesson focuses on explicit component-level Suspense.

Suspense does not make data fetching faster; it enables progressive rendering. Delays are artificial and should not be used in production. No authentication is implemented in the account group.
