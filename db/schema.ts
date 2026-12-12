import { sql } from "drizzle-orm";
import { check, doublePrecision, integer, pgTable, serial, text } from "drizzle-orm/pg-core";

// Dates are stored as 'YYYY-MM-DD' text and timestamps as 'YYYY-MM-DD HH24:MI:SS' text
// (India time), matching the format the frontend already expects.
const localTimestamp = sql`to_char(now() AT TIME ZONE 'Asia/Kolkata', 'YYYY-MM-DD HH24:MI:SS')`;

export const products = pgTable("products", {
  id: serial().primaryKey(),
  name: text().notNull(),
  category: text().notNull(),
  unit: text().notNull(),
  purchasePrice: doublePrecision("purchase_price").notNull(),
  sellingPrice: doublePrecision("selling_price").notNull(),
  stockQuantity: doublePrecision("stock_quantity").notNull().default(0),
  minStockLevel: doublePrecision("min_stock_level").notNull().default(5),
  supplierName: text("supplier_name"),
  createdAt: text("created_at").notNull().default(localTimestamp),
});

export const purchases = pgTable("purchases", {
  id: serial().primaryKey(),
  productId: integer("product_id").notNull().references(() => products.id, { onDelete: "cascade" }),
  date: text().notNull(),
  quantity: doublePrecision().notNull(),
  supplier: text(),
  unitCost: doublePrecision("unit_cost").notNull(),
  totalCost: doublePrecision("total_cost").notNull(),
  notes: text(),
  createdAt: text("created_at").notNull().default(localTimestamp),
});

export const sales = pgTable(
  "sales",
  {
    id: serial().primaryKey(),
    productId: integer("product_id").notNull().references(() => products.id, { onDelete: "cascade" }),
    date: text().notNull(),
    quantity: doublePrecision().notNull(),
    sellingPrice: doublePrecision("selling_price").notNull(),
    totalAmount: doublePrecision("total_amount").notNull(),
    customerName: text("customer_name").notNull(),
    customerPhone: text("customer_phone"),
    paymentStatus: text("payment_status").notNull(),
    amountPaid: doublePrecision("amount_paid").notNull().default(0),
    amountDue: doublePrecision("amount_due").notNull().default(0),
    notes: text(),
    createdAt: text("created_at").notNull().default(localTimestamp),
  },
  (t) => [check("sales_payment_status_check", sql`${t.paymentStatus} IN ('paid', 'partial', 'unpaid')`)],
);

export const pendingItems = pgTable(
  "pending_items",
  {
    id: serial().primaryKey(),
    type: text().notNull(),
    title: text().notNull(),
    productId: integer("product_id").references(() => products.id, { onDelete: "set null" }),
    customerName: text("customer_name"),
    customerPhone: text("customer_phone"),
    supplierName: text("supplier_name"),
    quantity: doublePrecision().default(0),
    unit: text(),
    amount: doublePrecision().default(0),
    amountPaid: doublePrecision("amount_paid").default(0),
    amountDue: doublePrecision("amount_due").default(0),
    dueDate: text("due_date"),
    status: text().notNull().default("pending"),
    notes: text(),
    relatedSaleId: integer("related_sale_id").references(() => sales.id, { onDelete: "set null" }),
    createdAt: text("created_at").notNull().default(localTimestamp),
    completedAt: text("completed_at"),
  },
  (t) => [
    check("pending_items_type_check", sql`${t.type} IN ('customer_order', 'customer_payment', 'supplier_delivery')`),
    check("pending_items_status_check", sql`${t.status} IN ('pending', 'completed', 'cancelled')`),
  ],
);
