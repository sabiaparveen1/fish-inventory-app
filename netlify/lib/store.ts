/**
 * Data access layer for the Fishing Supplies Inventory & Sales app.
 * Backed by Netlify Database (Postgres). Schema lives in db/schema.ts and is
 * applied through the migrations in netlify/database/migrations.
 */
import { getDatabase } from "@netlify/database";

type Row = Record<string, any>;

// Shop runs in India: "today" and timestamps use India time.
const TIME_ZONE = "Asia/Kolkata";
const SQL_TODAY = `(now() AT TIME ZONE '${TIME_ZONE}')::date`;
const SQL_NOW_TEXT = `to_char(now() AT TIME ZONE '${TIME_ZONE}', 'YYYY-MM-DD HH24:MI:SS')`;

export class ValidationError extends Error {}

function dateInIndia(offsetDays = 0): string {
  const d = new Date(Date.now() + offsetDays * 86400000);
  return new Intl.DateTimeFormat("en-CA", { timeZone: TIME_ZONE }).format(d);
}

function pool() {
  return getDatabase().pool;
}

interface Queryable {
  query: (text: string, params?: unknown[]) => Promise<{ rows: Row[]; rowCount?: number | null }>;
}

async function all(text: string, params: unknown[] = [], client: Queryable = pool() as unknown as Queryable) {
  const res = await client.query(text, params);
  return res.rows;
}

async function one(text: string, params: unknown[] = [], client?: Queryable) {
  const rows = await all(text, params, client);
  return rows[0];
}

async function transaction<T>(fn: (client: Queryable) => Promise<T>): Promise<T> {
  const client = await pool().connect();
  try {
    await client.query("BEGIN");
    const result = await fn(client as unknown as Queryable);
    await client.query("COMMIT");
    return result;
  } catch (err) {
    await client.query("ROLLBACK");
    throw err;
  } finally {
    client.release();
  }
}

const trimOr = (v: unknown, fallback = "") => (typeof v === "string" && v.trim() !== "" ? v.trim() : fallback);

/**
 * Dashboard Metrics
 */
export async function getDashboardMetrics() {
  const [stockRow, salesRow, pendingRow, lowStockProducts, recentSales] = await Promise.all([
    one(
      "SELECT COALESCE(SUM(stock_quantity), 0)::float8 AS total_stock_items, COALESCE(SUM(stock_quantity * purchase_price), 0)::float8 AS total_stock_value FROM products",
    ),
    one(
      "SELECT COALESCE(SUM(quantity), 0)::float8 AS total_sale_items, COALESCE(SUM(total_amount), 0)::float8 AS total_sales_revenue, COALESCE(SUM(amount_due), 0)::float8 AS total_udhaar_due FROM sales",
    ),
    one(
      "SELECT COUNT(*)::int AS total_pending_items, COALESCE(SUM(amount_due), 0)::float8 AS total_pending_amount FROM pending_items WHERE status = 'pending'",
    ),
    all(`
      SELECT id, name, category, unit, stock_quantity, min_stock_level, purchase_price, selling_price, supplier_name
      FROM products
      WHERE stock_quantity <= min_stock_level
      ORDER BY (stock_quantity - min_stock_level) ASC, stock_quantity ASC
    `),
    all(`
      SELECT s.*, p.name AS product_name, p.unit
      FROM sales s
      LEFT JOIN products p ON s.product_id = p.id
      ORDER BY s.date DESC, s.id DESC
      LIMIT 5
    `),
  ]);

  return {
    totals: {
      total_stock_items: stockRow.total_stock_items,
      total_stock_value: stockRow.total_stock_value,
      total_sale_items: salesRow.total_sale_items,
      total_sales_revenue: salesRow.total_sales_revenue,
      total_pending_items: pendingRow.total_pending_items,
      total_udhaar_due: salesRow.total_udhaar_due,
    },
    low_stock_products: lowStockProducts,
    recent_sales: recentSales,
  };
}

/**
 * Product Management
 */
export async function getProducts(search = "", category = "") {
  let query = "SELECT * FROM products WHERE 1=1";
  const params: unknown[] = [];

  if (search && search.trim() !== "") {
    params.push(`%${search.trim()}%`);
    query += ` AND (name ILIKE $${params.length} OR supplier_name ILIKE $${params.length})`;
  }

  if (category && category.trim() !== "" && category !== "All") {
    params.push(category.trim());
    query += ` AND category = $${params.length}`;
  }

  query += " ORDER BY name ASC";
  return all(query, params);
}

export async function getProductById(id: number) {
  return one("SELECT * FROM products WHERE id = $1", [id]);
}

function productValues(data: Row) {
  return [
    String(data.name).trim(),
    String(data.category).trim(),
    String(data.unit).trim(),
    Number(data.purchase_price) || 0,
    Number(data.selling_price) || 0,
    Number(data.stock_quantity) || 0,
    Number(data.min_stock_level) || 0,
    data.supplier_name ? String(data.supplier_name).trim() : "",
  ];
}

export async function addProduct(data: Row) {
  return one(
    `INSERT INTO products (name, category, unit, purchase_price, selling_price, stock_quantity, min_stock_level, supplier_name)
     VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
     RETURNING *`,
    productValues(data),
  );
}

export async function updateProduct(id: number, data: Row) {
  return one(
    `UPDATE products
     SET name = $1, category = $2, unit = $3, purchase_price = $4, selling_price = $5, stock_quantity = $6, min_stock_level = $7, supplier_name = $8
     WHERE id = $9
     RETURNING *`,
    [...productValues(data), id],
  );
}

export async function deleteProduct(id: number) {
  const res = await pool().query("DELETE FROM products WHERE id = $1", [id]);
  return (res.rowCount ?? 0) > 0;
}

/**
 * Stock Entry (Purchases / आवक)
 */
export async function getPurchases(limit = 100) {
  return all(
    `SELECT p.*, pr.name AS product_name, pr.unit, pr.category
     FROM purchases p
     LEFT JOIN products pr ON p.product_id = pr.id
     ORDER BY p.date DESC, p.id DESC
     LIMIT $1`,
    [limit],
  );
}

export async function addPurchase(data: Row) {
  const productId = Number(data.product_id);
  const qty = Number(data.quantity);
  const unitCost = Number(data.unit_cost) || 0;
  const totalCost = Number(data.total_cost) || qty * unitCost;
  const supplier = trimOr(data.supplier);
  const date = data.date || dateInIndia();
  const notes = trimOr(data.notes);

  if (!productId || !(qty > 0)) {
    throw new ValidationError("Valid product and positive quantity are required");
  }

  return transaction(async (client) => {
    const product = await one("SELECT * FROM products WHERE id = $1 FOR UPDATE", [productId], client);
    if (!product) {
      throw new ValidationError("Product not found");
    }

    const inserted = await one(
      `INSERT INTO purchases (product_id, date, quantity, supplier, unit_cost, total_cost, notes)
       VALUES ($1, $2, $3, $4, $5, $6, $7)
       RETURNING id`,
      [productId, date, qty, supplier || product.supplier_name, unitCost, totalCost, notes],
      client,
    );

    // Update stock quantity and latest purchase price
    const updated = await one(
      "UPDATE products SET stock_quantity = stock_quantity + $1, purchase_price = $2 WHERE id = $3 RETURNING stock_quantity",
      [qty, unitCost, productId],
      client,
    );

    return {
      id: inserted.id,
      product_id: productId,
      product_name: product.name,
      new_stock: updated.stock_quantity,
      quantity: qty,
      total_cost: totalCost,
    };
  });
}

/**
 * Sales Entry (बिक्री)
 */
export async function getSales(limit = 100) {
  return all(
    `SELECT s.*, p.name AS product_name, p.unit, p.category
     FROM sales s
     LEFT JOIN products p ON s.product_id = p.id
     ORDER BY s.date DESC, s.id DESC
     LIMIT $1`,
    [limit],
  );
}

export async function addSale(data: Row) {
  const productId = Number(data.product_id);
  const qty = Number(data.quantity);
  const sellingPrice = Number(data.selling_price) || 0;
  const totalAmount = Number(data.total_amount) || qty * sellingPrice;
  const customerName = trimOr(data.customer_name, "Walk-in Customer");
  const customerPhone = trimOr(data.customer_phone);
  const paymentStatus = ["paid", "partial", "unpaid"].includes(data.payment_status) ? data.payment_status : "paid";
  const date = data.date || dateInIndia();
  const notes = trimOr(data.notes);

  let amountPaid = Number(data.amount_paid) || 0;
  if (paymentStatus === "paid") {
    amountPaid = totalAmount;
  } else if (paymentStatus === "unpaid") {
    amountPaid = 0;
  }
  const amountDue = Math.max(0, totalAmount - amountPaid);

  if (!productId || !(qty > 0)) {
    throw new ValidationError("Valid product and positive quantity are required");
  }

  return transaction(async (client) => {
    const product = await one("SELECT * FROM products WHERE id = $1 FOR UPDATE", [productId], client);
    if (!product) {
      throw new ValidationError("Product not found");
    }

    // Block sales that exceed available stock
    if (qty > product.stock_quantity) {
      throw new ValidationError(
        `Insufficient stock for "${product.name}". Available: ${product.stock_quantity} ${product.unit}, Requested: ${qty} ${product.unit}`,
      );
    }

    const sale = await one(
      `INSERT INTO sales (product_id, date, quantity, selling_price, total_amount, customer_name, customer_phone, payment_status, amount_paid, amount_due, notes)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11)
       RETURNING id`,
      [productId, date, qty, sellingPrice, totalAmount, customerName, customerPhone, paymentStatus, amountPaid, amountDue, notes],
      client,
    );
    const saleId = sale.id;

    const updated = await one(
      "UPDATE products SET stock_quantity = stock_quantity - $1 WHERE id = $2 RETURNING stock_quantity",
      [qty, productId],
      client,
    );

    // Unpaid or partial sale: create an udhaar entry in the pending ledger
    if (amountDue > 0) {
      await client.query(
        `INSERT INTO pending_items (type, title, product_id, customer_name, customer_phone, quantity, unit, amount, amount_paid, amount_due, due_date, status, notes, related_sale_id)
         VALUES ('customer_payment', $1, $2, $3, $4, $5, $6, $7, $8, $9, $10, 'pending', $11, $12)`,
        [
          `Udhaar: ${customerName} (${product.name})`,
          productId,
          customerName,
          customerPhone,
          qty,
          product.unit,
          totalAmount,
          amountPaid,
          amountDue,
          data.due_date || dateInIndia(7),
          `Pending payment of ₹${amountDue} for sale #${saleId}`,
          saleId,
        ],
      );
    }

    return {
      sale_id: saleId,
      product_id: productId,
      product_name: product.name,
      remaining_stock: updated.stock_quantity,
      quantity_sold: qty,
      total_amount: totalAmount,
      amount_due: amountDue,
    };
  });
}

/**
 * Pending Items
 */
export async function getPendingItems(type = "", status = "pending") {
  let query = `
    SELECT pi.*, p.name AS product_name, p.stock_quantity AS current_stock
    FROM pending_items pi
    LEFT JOIN products p ON pi.product_id = p.id
    WHERE 1=1
  `;
  const params: unknown[] = [];

  if (status && status !== "all") {
    params.push(status);
    query += ` AND pi.status = $${params.length}`;
  }

  if (type && type !== "all") {
    params.push(type);
    query += ` AND pi.type = $${params.length}`;
  }

  query += " ORDER BY pi.status ASC, pi.id DESC";
  return all(query, params);
}

export async function addPendingItem(data: Row) {
  const type = data.type;
  if (!["customer_order", "customer_payment", "supplier_delivery"].includes(type)) {
    throw new ValidationError("Invalid pending item type");
  }
  const title = trimOr(data.title, data.customer_name || data.supplier_name || "Pending Item");
  const productId = data.product_id ? Number(data.product_id) : null;
  const qty = Number(data.quantity) || 0;
  const unit = trimOr(data.unit);
  const amount = Number(data.amount) || 0;
  const amountPaid = Number(data.amount_paid) || 0;
  const amountDue = Math.max(0, amount - amountPaid);
  const customerName = trimOr(data.customer_name);
  const customerPhone = trimOr(data.customer_phone);
  const supplierName = trimOr(data.supplier_name);
  const dueDate = data.due_date || "";
  const notes = trimOr(data.notes);

  return one(
    `INSERT INTO pending_items (type, title, product_id, customer_name, customer_phone, supplier_name, quantity, unit, amount, amount_paid, amount_due, due_date, status, notes)
     VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, 'pending', $13)
     RETURNING *`,
    [type, title, productId, customerName, customerPhone, supplierName, qty, unit, amount, amountPaid, amountDue, dueDate, notes],
  );
}

/**
 * Mark pending item completed with automatic stock and financial updates
 */
export async function completePendingItem(id: number) {
  return transaction(async (client) => {
    const item = await one("SELECT * FROM pending_items WHERE id = $1 FOR UPDATE", [id], client);
    if (!item) {
      throw new ValidationError("Pending item not found");
    }
    if (item.status === "completed") {
      return { success: true, message: "Item already completed" };
    }

    const today = dateInIndia();
    const quantity = Number(item.quantity) || 0;
    const amount = Number(item.amount) || 0;

    if (item.type === "customer_order") {
      // Complete order: deliver stock to customer and record sale
      if (item.product_id && quantity > 0) {
        const product = await one("SELECT * FROM products WHERE id = $1 FOR UPDATE", [item.product_id], client);
        if (!product) {
          throw new ValidationError("Product in this order does not exist");
        }
        if (quantity > product.stock_quantity) {
          throw new ValidationError(
            `Cannot fulfill order! Insufficient stock for "${product.name}". Available: ${product.stock_quantity}, Required: ${quantity}`,
          );
        }

        await client.query("UPDATE products SET stock_quantity = stock_quantity - $1 WHERE id = $2", [quantity, item.product_id]);

        const unitPrice = amount > 0 ? amount / quantity : product.selling_price;
        const totalAmount = amount || quantity * product.selling_price;
        await client.query(
          `INSERT INTO sales (product_id, date, quantity, selling_price, total_amount, customer_name, customer_phone, payment_status, amount_paid, amount_due, notes)
           VALUES ($1, $2, $3, $4, $5, $6, $7, 'paid', $8, 0, $9)`,
          [
            item.product_id,
            today,
            quantity,
            unitPrice,
            totalAmount,
            item.customer_name || "Customer",
            item.customer_phone || "",
            totalAmount,
            `Fulfilled from Pending Order #${item.id}`,
          ],
        );
      }
    } else if (item.type === "supplier_delivery") {
      // Complete incoming delivery: add to inventory and record purchase
      if (item.product_id && quantity > 0) {
        const product = await one("SELECT * FROM products WHERE id = $1 FOR UPDATE", [item.product_id], client);
        if (product) {
          await client.query("UPDATE products SET stock_quantity = stock_quantity + $1 WHERE id = $2", [quantity, item.product_id]);

          const unitCost = amount > 0 ? amount / quantity : product.purchase_price;
          const totalCost = amount || quantity * unitCost;
          await client.query(
            `INSERT INTO purchases (product_id, date, quantity, supplier, unit_cost, total_cost, notes)
             VALUES ($1, $2, $3, $4, $5, $6, $7)`,
            [
              item.product_id,
              today,
              quantity,
              item.supplier_name || product.supplier_name || "Supplier",
              unitCost,
              totalCost,
              `Received from Supplier Delivery #${item.id}`,
            ],
          );
        }
      }
    } else if (item.type === "customer_payment") {
      // Mark udhaar as settled
      if (item.related_sale_id) {
        await client.query(
          "UPDATE sales SET payment_status = 'paid', amount_paid = total_amount, amount_due = 0 WHERE id = $1",
          [item.related_sale_id],
        );
      }
    }

    await client.query(`UPDATE pending_items SET status = 'completed', completed_at = ${SQL_NOW_TEXT} WHERE id = $1`, [id]);

    return { success: true, message: `Pending item #${id} (${item.type}) successfully completed` };
  });
}

/**
 * Reports & Analytics
 */
export async function getReports(filters: Record<string, string | undefined> = {}) {
  const period = filters.period || "all"; // 'today', 'week', 'month', 'all'
  const category = filters.category || "all";

  const params: unknown[] = [];
  let dateCondition = "";
  if (period === "today") {
    dateCondition = ` AND s.date = to_char(${SQL_TODAY}, 'YYYY-MM-DD')`;
  } else if (period === "week") {
    dateCondition = ` AND s.date >= to_char(${SQL_TODAY} - 7, 'YYYY-MM-DD')`;
  } else if (period === "month") {
    dateCondition = ` AND s.date >= to_char(${SQL_TODAY} - 30, 'YYYY-MM-DD')`;
  } else if (filters.startDate && filters.endDate) {
    params.push(filters.startDate, filters.endDate);
    dateCondition = ` AND s.date BETWEEN $${params.length - 1} AND $${params.length}`;
  }

  let catCondition = "";
  if (category && category !== "all" && category !== "All") {
    params.push(category);
    catCondition = ` AND p.category = $${params.length}`;
  }

  const where = `WHERE 1=1 ${dateCondition} ${catCondition}`;

  const [summary, profitPerProduct, bestSellers, dailySales] = await Promise.all([
    one(
      `SELECT
        COUNT(s.id)::int AS total_sales_count,
        COALESCE(SUM(s.quantity), 0)::float8 AS total_units_sold,
        COALESCE(SUM(s.total_amount), 0)::float8 AS total_revenue,
        COALESCE(SUM(s.quantity * p.purchase_price), 0)::float8 AS total_cost,
        COALESCE(SUM(s.total_amount - (s.quantity * p.purchase_price)), 0)::float8 AS total_profit
      FROM sales s
      JOIN products p ON s.product_id = p.id
      ${where}`,
      params,
    ),
    all(
      `SELECT
        p.id AS product_id,
        p.name AS product_name,
        p.category,
        p.unit,
        p.purchase_price,
        p.selling_price,
        COALESCE(SUM(s.quantity), 0)::float8 AS units_sold,
        COALESCE(SUM(s.total_amount), 0)::float8 AS total_revenue,
        COALESCE(SUM(s.quantity * p.purchase_price), 0)::float8 AS total_cost,
        COALESCE(SUM(s.total_amount - (s.quantity * p.purchase_price)), 0)::float8 AS net_profit,
        CASE
          WHEN SUM(s.total_amount) > 0
          THEN ROUND((((SUM(s.total_amount) - SUM(s.quantity * p.purchase_price)) / SUM(s.total_amount)) * 100)::numeric, 1)::float8
          ELSE 0
        END AS margin_percent
      FROM products p
      JOIN sales s ON p.id = s.product_id
      ${where}
      GROUP BY p.id
      ORDER BY net_profit DESC`,
      params,
    ),
    all(
      `SELECT
        p.name AS product_name,
        p.category,
        p.unit,
        SUM(s.quantity)::float8 AS total_quantity,
        SUM(s.total_amount)::float8 AS total_revenue
      FROM sales s
      JOIN products p ON s.product_id = p.id
      ${where}
      GROUP BY p.id
      ORDER BY total_quantity DESC
      LIMIT 10`,
      params,
    ),
    all(
      `SELECT
        s.date,
        COUNT(s.id)::int AS orders_count,
        SUM(s.quantity)::float8 AS units_sold,
        SUM(s.total_amount)::float8 AS revenue
      FROM sales s
      JOIN products p ON s.product_id = p.id
      ${where}
      GROUP BY s.date
      ORDER BY s.date DESC
      LIMIT 30`,
      params,
    ),
  ]);

  return {
    period,
    category,
    summary,
    profit_per_product: profitPerProduct,
    best_sellers: bestSellers,
    daily_sales: dailySales,
  };
}

/**
 * CSV export
 */
const q = (v: unknown) => `"${String(v ?? "").replace(/"/g, '""')}"`;

export async function getExportCsv(type: string) {
  let rows: unknown[][] = [];
  let headers: string[] = [];

  if (type === "products") {
    headers = ["ID", "Product Name", "Category", "Unit", "Purchase Price (INR)", "Selling Price (INR)", "Current Stock", "Min Stock Level", "Supplier"];
    const products = await all("SELECT * FROM products ORDER BY id ASC");
    rows = products.map((p) => [p.id, q(p.name), q(p.category), p.unit, p.purchase_price, p.selling_price, p.stock_quantity, p.min_stock_level, q(p.supplier_name)]);
  } else if (type === "sales") {
    headers = ["Sale ID", "Date", "Product", "Quantity", "Unit", "Selling Price (INR)", "Total Amount (INR)", "Customer Name", "Customer Phone", "Payment Status", "Amount Paid", "Amount Due", "Notes"];
    const sales = await all(`
      SELECT s.*, p.name AS product_name, p.unit
      FROM sales s
      LEFT JOIN products p ON s.product_id = p.id
      ORDER BY s.date DESC, s.id DESC
    `);
    rows = sales.map((s) => [
      s.id, s.date, q(s.product_name), s.quantity, s.unit || "", s.selling_price, s.total_amount,
      q(s.customer_name), q(s.customer_phone), s.payment_status, s.amount_paid, s.amount_due, q(s.notes),
    ]);
  } else if (type === "purchases") {
    headers = ["Purchase ID", "Date", "Product", "Quantity", "Unit", "Supplier", "Unit Cost (INR)", "Total Cost (INR)", "Notes"];
    const purchases = await all(`
      SELECT pu.*, p.name AS product_name, p.unit
      FROM purchases pu
      LEFT JOIN products p ON pu.product_id = p.id
      ORDER BY pu.date DESC, pu.id DESC
    `);
    rows = purchases.map((pu) => [pu.id, pu.date, q(pu.product_name), pu.quantity, pu.unit || "", q(pu.supplier), pu.unit_cost, pu.total_cost, q(pu.notes)]);
  } else if (type === "pending" || type === "udhaar") {
    headers = ["ID", "Type", "Title", "Product", "Customer / Supplier", "Phone", "Quantity", "Amount (INR)", "Paid (INR)", "Due (INR)", "Due Date", "Status", "Notes"];
    const pending = await all(`
      SELECT pi.*, p.name AS product_name
      FROM pending_items pi
      LEFT JOIN products p ON pi.product_id = p.id
      ORDER BY pi.status ASC, pi.id DESC
    `);
    rows = pending.map((pi) => [
      pi.id, pi.type, q(pi.title), q(pi.product_name), q(pi.customer_name || pi.supplier_name), q(pi.customer_phone),
      pi.quantity, pi.amount, pi.amount_paid, pi.amount_due, pi.due_date || "", pi.status, q(pi.notes),
    ]);
  } else {
    throw new ValidationError(`Unknown export type: ${type}`);
  }

  // Prepend UTF-8 BOM so Excel opens Hindi and symbols without encoding glitches
  return "﻿" + [headers.join(","), ...rows.map((r) => r.join(","))].join("\r\n");
}

export { dateInIndia };
