/**
 * REST API for the Fishing Supplies Inventory app, served at /api/*.
 * Mirrors the routes of the original server.js, backed by Netlify Database.
 */
import type { Config } from "@netlify/functions";
import * as store from "../lib/store.js";

const json = (data: unknown, status = 200) => Response.json(data, { status });
const error = (message: string, status: number) => json({ error: message }, status);

async function readBody(req: Request): Promise<Record<string, any>> {
  const text = await req.text();
  if (!text) return {};
  try {
    const parsed = JSON.parse(text);
    return parsed && typeof parsed === "object" ? parsed : {};
  } catch {
    throw new store.ValidationError("Invalid JSON");
  }
}

async function route(req: Request): Promise<Response> {
  const url = new URL(req.url);
  const pathname = url.pathname.replace(/\/+$/, "");
  const method = req.method.toUpperCase();
  const query = Object.fromEntries(url.searchParams);

  // 1. Dashboard metrics
  if (pathname === "/api/dashboard" && method === "GET") {
    return json(await store.getDashboardMetrics());
  }

  // 2. Products
  if (pathname === "/api/products") {
    if (method === "GET") {
      return json(await store.getProducts(query.search, query.category));
    }
    if (method === "POST") {
      const body = await readBody(req);
      if (!body.name || !body.category || !body.unit) {
        return error("Product name, category, and unit are required", 400);
      }
      return json(await store.addProduct(body), 201);
    }
  }

  const productMatch = pathname.match(/^\/api\/products\/(\d+)$/);
  if (productMatch) {
    const id = Number(productMatch[1]);
    if (method === "GET") {
      const product = await store.getProductById(id);
      return product ? json(product) : error("Product not found", 404);
    }
    if (method === "PUT") {
      const body = await readBody(req);
      if (!body.name || !body.category || !body.unit) {
        return error("Product name, category, and unit are required", 400);
      }
      const updated = await store.updateProduct(id, body);
      return updated ? json(updated) : error("Product not found", 404);
    }
    if (method === "DELETE") {
      return json({ success: await store.deleteProduct(id) });
    }
  }

  // 3. Stock entry / purchases (आवक)
  if (pathname === "/api/purchases") {
    if (method === "GET") {
      return json(await store.getPurchases(Number(query.limit) || 100));
    }
    if (method === "POST") {
      return json(await store.addPurchase(await readBody(req)), 201);
    }
  }

  // 4. Sales (बिक्री)
  if (pathname === "/api/sales") {
    if (method === "GET") {
      return json(await store.getSales(Number(query.limit) || 100));
    }
    if (method === "POST") {
      return json(await store.addSale(await readBody(req)), 201);
    }
  }

  // 5. Pending items (उधार और बकाया / orders & deliveries)
  if (pathname === "/api/pending") {
    if (method === "GET") {
      return json(await store.getPendingItems(query.type, query.status || "pending"));
    }
    if (method === "POST") {
      return json(await store.addPendingItem(await readBody(req)), 201);
    }
  }

  const completeMatch = pathname.match(/^\/api\/pending\/(\d+)\/complete$/);
  if (completeMatch && (method === "POST" || method === "PATCH")) {
    return json(await store.completePendingItem(Number(completeMatch[1])));
  }

  // 6. Reports
  if (pathname === "/api/reports" && method === "GET") {
    return json(await store.getReports(query));
  }

  // 7. CSV export
  const exportMatch = pathname.match(/^\/api\/export\/([a-zA-Z_-]+)$/);
  if (exportMatch && method === "GET") {
    const type = exportMatch[1];
    const csv = await store.getExportCsv(type);
    const filename = `fishing_${type}_${store.dateInIndia()}.csv`;
    return new Response(csv, {
      headers: {
        "Content-Type": "text/csv; charset=utf-8",
        "Content-Disposition": `attachment; filename="${filename}"`,
      },
    });
  }

  return error("API endpoint not found", 404);
}

export default async (req: Request) => {
  try {
    return await route(req);
  } catch (err) {
    if (err instanceof store.ValidationError) {
      return error(err.message, 400);
    }
    console.error("API error:", err);
    return error("Internal Server Error", 500);
  }
};

export const config: Config = {
  path: "/api/*",
};
