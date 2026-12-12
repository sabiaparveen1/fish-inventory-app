-- Preload realistic sample data for the fishing supplies business (same data the
-- original SQLite version seeded on first run). Dates are relative to the day the
-- migration runs, in India time.

INSERT INTO "products" ("name", "category", "unit", "purchase_price", "selling_price", "stock_quantity", "min_stock_level", "supplier_name") VALUES
  ('Floating Pellets 28% Protein (20kg Bag)', 'Fish Feed', 'bag', 1200, 1450, 25, 5, 'AquaKing Feeds'),
  ('Sinking Pellets 32% Protein (30kg Bag)', 'Fish Feed', 'bag', 1650, 1980, 18, 4, 'AquaKing Feeds'),
  ('Nursery Starter Feed Crumbles', 'Fish Feed', 'kg', 65, 85, 80, 20, 'NutriFish India'),
  ('Grower Feed Pellets 4mm', 'Fish Feed', 'kg', 55, 72, 120, 25, 'NutriFish India'),
  ('Carbon Fiber Spinning Rod 7ft', 'Fishing Gear', 'piece', 750, 1200, 8, 2, 'GoldenCatch Tackle'),
  ('Heavy Duty Spinning Reel 4000', 'Fishing Gear', 'piece', 850, 1350, 6, 2, 'GoldenCatch Tackle'),
  ('Nylon Cast Net (Mahajal) 8ft', 'Fishing Gear', 'piece', 450, 750, 2, 5, 'Bengal Net Works'),
  ('Carbon Steel Fishing Hooks (Pack of 50)', 'Fishing Gear', 'packet', 45, 80, 45, 10, 'Mustad Distributor'),
  ('Braided Fishing Line 300m (30lb)', 'Fishing Gear', 'piece', 280, 450, 14, 4, 'GoldenCatch Tackle'),
  ('Paddle Wheel Aerator 1HP (4 Impeller)', 'Pond & Aquaculture', 'piece', 14000, 18500, 2, 1, 'Delta Aero Tech'),
  ('Aquaculture Water Test Kit (pH/DO/Ammonia)', 'Pond & Aquaculture', 'packet', 950, 1400, 7, 3, 'Hanna Labs India'),
  ('Agricultural Lime (Chuna) 50kg Bag', 'Pond & Aquaculture', 'bag', 280, 380, 35, 10, 'Kisan Lime Depot'),
  ('Pond Probiotics & Bio-Enzyme Cleaner', 'Pond & Aquaculture', 'packet', 380, 580, 16, 5, 'AquaBio Solutions'),
  ('Waterproof Heavy Duty Gumboots (Size 9)', 'Other Supplies', 'piece', 320, 520, 12, 4, 'SafetyFirst Footwear'),
  ('Insulated Fish Storage Ice Box 50L', 'Other Supplies', 'piece', 1100, 1650, 4, 2, 'CoolCraft Plastics'),
  ('Heavy Duty Pond Tarpaulin Sheet 24x18ft', 'Other Supplies', 'piece', 1450, 2100, 5, 2, 'Ganga Tarps Ltd');
--> statement-breakpoint
INSERT INTO "sales" ("product_id", "date", "quantity", "selling_price", "total_amount", "customer_name", "customer_phone", "payment_status", "amount_paid", "amount_due", "notes")
SELECT p."id", to_char((now() AT TIME ZONE 'Asia/Kolkata')::date - v.days_ago, 'YYYY-MM-DD'), v.quantity, v.price, v.total, v.customer, v.phone, v.status, v.paid, v.due, v.notes
FROM (VALUES
  ('Floating Pellets 28% Protein (20kg Bag)', 2, 2.0, 1450.0, 2900.0, 'Rajesh Kumar', '9876543210', 'paid', 2900.0, 0.0, 'Cash sale'),
  ('Carbon Fiber Spinning Rod 7ft', 1, 1.0, 1200.0, 1200.0, 'Vikram Singh', '9812345678', 'partial', 500.0, 700.0, 'Advance ₹500 given, ₹700 balance'),
  ('Aquaculture Water Test Kit (pH/DO/Ammonia)', 0, 1.0, 1400.0, 1400.0, 'Anita Roy (Pond Owner)', '9845123456', 'paid', 1400.0, 0.0, 'UPI payment')
) AS v(product_name, days_ago, quantity, price, total, customer, phone, status, paid, due, notes)
JOIN "products" p ON p."name" = v.product_name
ORDER BY v.days_ago DESC;
--> statement-breakpoint
INSERT INTO "pending_items" ("type", "title", "product_id", "customer_name", "customer_phone", "supplier_name", "quantity", "unit", "amount", "amount_paid", "amount_due", "due_date", "status", "notes", "related_sale_id")
SELECT v.type, v.title, p."id", v.customer, v.phone, v.supplier, v.quantity, v.unit, v.amount, v.paid, v.due,
  to_char((now() AT TIME ZONE 'Asia/Kolkata')::date + v.due_in_days, 'YYYY-MM-DD'), 'pending', v.notes,
  (SELECT s."id" FROM "sales" s WHERE s."product_id" = p."id" AND s."customer_name" = v.sale_customer LIMIT 1)
FROM (VALUES
  (1, 'customer_payment', 'Pending Udhaar Balance: Vikram Singh', 'Carbon Fiber Spinning Rod 7ft', 'Vikram Singh', '9812345678', NULL, 1.0, 'piece', 1200.0, 500.0, 700.0, 3, 'Balance for Carbon Fiber Spinning Rod 7ft', 'Vikram Singh'),
  (2, 'customer_order', 'Customer Pre-Order: 5 Bags Floating Pellets', 'Floating Pellets 28% Protein (20kg Bag)', 'Ramesh Fish Farm', '9765432190', NULL, 5.0, 'bag', 7250.0, 2000.0, 5250.0, 1, 'Booked for delivery tomorrow morning', NULL),
  (3, 'supplier_delivery', 'Incoming Supplier Stock: Probiotics (10 pkts)', 'Pond Probiotics & Bio-Enzyme Cleaner', NULL, NULL, 'AquaBio Solutions', 10.0, 'packet', 3800.0, 0.0, 3800.0, 2, 'Dispatched via V-Trans, expected in 2 days', NULL)
) AS v(seq, type, title, product_name, customer, phone, supplier, quantity, unit, amount, paid, due, due_in_days, notes, sale_customer)
JOIN "products" p ON p."name" = v.product_name
ORDER BY v.seq;
--> statement-breakpoint
INSERT INTO "purchases" ("product_id", "date", "quantity", "supplier", "unit_cost", "total_cost", "notes")
SELECT p."id", to_char((now() AT TIME ZONE 'Asia/Kolkata')::date - 2, 'YYYY-MM-DD'), 10, 'AquaKing Feeds', 1200, 12000, 'Batch #AK-892 Restock'
FROM "products" p WHERE p."name" = 'Floating Pellets 28% Protein (20kg Bag)';
