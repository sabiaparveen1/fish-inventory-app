CREATE TABLE "pending_items" (
	"id" serial PRIMARY KEY,
	"type" text NOT NULL,
	"title" text NOT NULL,
	"product_id" integer,
	"customer_name" text,
	"customer_phone" text,
	"supplier_name" text,
	"quantity" double precision DEFAULT 0,
	"unit" text,
	"amount" double precision DEFAULT 0,
	"amount_paid" double precision DEFAULT 0,
	"amount_due" double precision DEFAULT 0,
	"due_date" text,
	"status" text DEFAULT 'pending' NOT NULL,
	"notes" text,
	"related_sale_id" integer,
	"created_at" text DEFAULT to_char(now() AT TIME ZONE 'Asia/Kolkata', 'YYYY-MM-DD HH24:MI:SS') NOT NULL,
	"completed_at" text,
	CONSTRAINT "pending_items_type_check" CHECK ("type" IN ('customer_order', 'customer_payment', 'supplier_delivery')),
	CONSTRAINT "pending_items_status_check" CHECK ("status" IN ('pending', 'completed', 'cancelled'))
);
--> statement-breakpoint
CREATE TABLE "products" (
	"id" serial PRIMARY KEY,
	"name" text NOT NULL,
	"category" text NOT NULL,
	"unit" text NOT NULL,
	"purchase_price" double precision NOT NULL,
	"selling_price" double precision NOT NULL,
	"stock_quantity" double precision DEFAULT 0 NOT NULL,
	"min_stock_level" double precision DEFAULT 5 NOT NULL,
	"supplier_name" text,
	"created_at" text DEFAULT to_char(now() AT TIME ZONE 'Asia/Kolkata', 'YYYY-MM-DD HH24:MI:SS') NOT NULL
);
--> statement-breakpoint
CREATE TABLE "purchases" (
	"id" serial PRIMARY KEY,
	"product_id" integer NOT NULL,
	"date" text NOT NULL,
	"quantity" double precision NOT NULL,
	"supplier" text,
	"unit_cost" double precision NOT NULL,
	"total_cost" double precision NOT NULL,
	"notes" text,
	"created_at" text DEFAULT to_char(now() AT TIME ZONE 'Asia/Kolkata', 'YYYY-MM-DD HH24:MI:SS') NOT NULL
);
--> statement-breakpoint
CREATE TABLE "sales" (
	"id" serial PRIMARY KEY,
	"product_id" integer NOT NULL,
	"date" text NOT NULL,
	"quantity" double precision NOT NULL,
	"selling_price" double precision NOT NULL,
	"total_amount" double precision NOT NULL,
	"customer_name" text NOT NULL,
	"customer_phone" text,
	"payment_status" text NOT NULL,
	"amount_paid" double precision DEFAULT 0 NOT NULL,
	"amount_due" double precision DEFAULT 0 NOT NULL,
	"notes" text,
	"created_at" text DEFAULT to_char(now() AT TIME ZONE 'Asia/Kolkata', 'YYYY-MM-DD HH24:MI:SS') NOT NULL,
	CONSTRAINT "sales_payment_status_check" CHECK ("payment_status" IN ('paid', 'partial', 'unpaid'))
);
--> statement-breakpoint
ALTER TABLE "pending_items" ADD CONSTRAINT "pending_items_product_id_products_id_fkey" FOREIGN KEY ("product_id") REFERENCES "products"("id") ON DELETE SET NULL;--> statement-breakpoint
ALTER TABLE "pending_items" ADD CONSTRAINT "pending_items_related_sale_id_sales_id_fkey" FOREIGN KEY ("related_sale_id") REFERENCES "sales"("id") ON DELETE SET NULL;--> statement-breakpoint
ALTER TABLE "purchases" ADD CONSTRAINT "purchases_product_id_products_id_fkey" FOREIGN KEY ("product_id") REFERENCES "products"("id") ON DELETE CASCADE;--> statement-breakpoint
ALTER TABLE "sales" ADD CONSTRAINT "sales_product_id_products_id_fkey" FOREIGN KEY ("product_id") REFERENCES "products"("id") ON DELETE CASCADE;