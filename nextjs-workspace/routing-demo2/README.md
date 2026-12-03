# Routing demo 2 — corrected parallel and catch-all routes

Run your existing JSON Server on port 4000 (GET /products). This archive includes sample db.json if needed: `npx json-server db.json --port 4000` in a separate terminal.

```sh
npm ci
npm run build
npm run start
```

Or use `npm run dev`. Open /products, click a product code, then choose details, reviews or availability. Refresh the nested URL to verify both slots resolve. Invalid views or product codes return not found. The root layout only receives children; the products layout receives both named slots. The implicit catch-all page returns null because the details are rendered by the productInfo slot.

Google fonts and original package versions are retained. Build requires dependencies and may require network access for fonts. Production build not verified in the editing environment.
