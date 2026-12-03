# Server Actions Fundamentals — Products

Based on the on-demand ISR workspace. Original Next.js/React/Tailwind versions, JSON Server and tagged fetches retained. Cache Components disabled for the traditional caching model.

## Run
Use a supported Node LTS version. Run `npm ci`, then `npm run api` in terminal 1. In terminal 2 run `npm run build` and `npm run start`. Open http://localhost:3000/products/GDN-0011.

## Demo
1. Observe initial price and generation timestamp. Enter 29.95 in the inline form and submit. Inspect db.json and the product list. No custom mutation API or manual Postman call is needed.
2. Use the second form to save 39.95. Observe pending state (network throttling can help), success message, and updated price. The client imports a file-level Server Action; useActionState handles the result and useFormStatus tracks submission. Invalid input is checked on the server as well as by HTML constraints.
3. Disable JavaScript and reload the detail page. Submit the inline Server Component form to demonstrate progressive enhancement. Re-enable JavaScript afterwards.
4. Inspect Network in browser devtools: Next.js sends a framework-managed POST for the action. The server sends PATCH to JSON Server, then updateTag('products') expires both catalogue and detail caches. The existing /api/revalidate Route Handler remains for external webhooks, not for form submissions. To test it, copy .env.example to .env.local before starting.

## Files
- app/products/[code]/page.tsx: inline action, form and redirect
- app/actions/products.ts: file-level action
- components/price-form.tsx: client form, useActionState, useFormStatus
- lib/product-mutations.ts: shared validation, PATCH and updateTag

## Security
Local classroom demo, no login. Server Actions are remotely callable and require authentication and authorization for real admin mutations. JSON Server is an unauthenticated mock backend; never expose it publicly. The server-only marker prevents accidental client imports, not unauthorized action calls. Do not deploy this as a production admin application.

Archive checked; production build/runtime not tested in the generation environment.
