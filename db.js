/**
 * Database Module for Fishing Supplies Inventory & Sales Tracking
 * Uses Node.js v24 native SQLite (node:sqlite) - zero external dependencies!
 */

const { DatabaseSync } = require('node:sqlite');
const path = require('node:path');

const DB_FILE = path.join(__dirname, 'fishing_inventory.db');
const db = new DatabaseSync(DB_FILE);

// Enable foreign keys
db.exec('PRAGMA foreign_keys = ON;');

/**
 * Initialize Tables
 */
function initDatabase() {
  db.exec(`
    CREATE TABLE IF NOT EXISTS products (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      category TEXT NOT NULL,
      unit TEXT NOT NULL,
      purchase_price REAL NOT NULL,
      selling_price REAL NOT NULL,
      stock_quantity REAL NOT NULL DEFAULT 0,
      min_stock_level REAL NOT NULL DEFAULT 5,
      supplier_name TEXT,
      created_at TEXT NOT NULL DEFAULT (datetime('now', 'localtime'))
    );

    CREATE TABLE IF NOT EXISTS purchases (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      product_id INTEGER NOT NULL REFERENCES products(id) ON DELETE CASCADE,
      date TEXT NOT NULL,
      quantity REAL NOT NULL,
      supplier TEXT,
      unit_cost REAL NOT NULL,
      total_cost REAL NOT NULL,
      notes TEXT,
      created_at TEXT NOT NULL DEFAULT (datetime('now', 'localtime'))
    );

    CREATE TABLE IF NOT EXISTS sales (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      product_id INTEGER NOT NULL REFERENCES products(id) ON DELETE CASCADE,
      date TEXT NOT NULL,
      quantity REAL NOT NULL,
      selling_price REAL NOT NULL,
      total_amount REAL NOT NULL,
      customer_name TEXT NOT NULL,
      customer_phone TEXT,
      payment_status TEXT NOT NULL CHECK(payment_status IN ('paid', 'partial', 'unpaid')),
      amount_paid REAL NOT NULL DEFAULT 0,
      amount_due REAL NOT NULL DEFAULT 0,
      notes TEXT,
      created_at TEXT NOT NULL DEFAULT (datetime('now', 'localtime'))
    );

    CREATE TABLE IF NOT EXISTS pending_items (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      type TEXT NOT NULL CHECK(type IN ('customer_order', 'customer_payment', 'supplier_delivery')),
      title TEXT NOT NULL,
      product_id INTEGER REFERENCES products(id) ON DELETE SET NULL,
      customer_name TEXT,
      customer_phone TEXT,
      supplier_name TEXT,
      quantity REAL DEFAULT 0,
      unit TEXT,
      amount REAL DEFAULT 0,
      amount_paid REAL DEFAULT 0,
      amount_due REAL DEFAULT 0,
      due_date TEXT,
      status TEXT NOT NULL DEFAULT 'pending' CHECK(status IN ('pending', 'completed', 'cancelled')),
      notes TEXT,
      related_sale_id INTEGER REFERENCES sales(id) ON DELETE SET NULL,
      created_at TEXT NOT NULL DEFAULT (datetime('now', 'localtime')),
      completed_at TEXT
    );
  `);

  // Check if sample data needs to be seeded
  const countRow = db.prepare('SELECT COUNT(*) as count FROM products').get();
  if (!countRow || countRow.count === 0) {
    seedSampleData();
  }
}

/**
 * Preload 10+ realistic sample products across all 4 requested categories
 */
function seedSampleData() {
  console.log('Seeding initial sample data for fishing supplies business...');

  const insertProduct = db.prepare(`
    INSERT INTO products (name, category, unit, purchase_price, selling_price, stock_quantity, min_stock_level, supplier_name)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?)
  `);

  const sampleProducts = [
    // 1. Fish Feed
    ['Floating Pellets 28% Protein (20kg Bag)', 'Fish Feed', 'bag', 1200, 1450, 25, 5, 'AquaKing Feeds'],
    ['Sinking Pellets 32% Protein (30kg Bag)', 'Fish Feed', 'bag', 1650, 1980, 18, 4, 'AquaKing Feeds'],
    ['Nursery Starter Feed Crumbles', 'Fish Feed', 'kg', 65, 85, 80, 20, 'NutriFish India'],
    ['Grower Feed Pellets 4mm', 'Fish Feed', 'kg', 55, 72, 120, 25, 'NutriFish India'],

    // 2. Fishing Gear
    ['Carbon Fiber Spinning Rod 7ft', 'Fishing Gear', 'piece', 750, 1200, 8, 2, 'GoldenCatch Tackle'],
    ['Heavy Duty Spinning Reel 4000', 'Fishing Gear', 'piece', 850, 1350, 6, 2, 'GoldenCatch Tackle'],
    ['Nylon Cast Net (Mahajal) 8ft', 'Fishing Gear', 'piece', 450, 750, 2, 5, 'Bengal Net Works'], // Low stock on purpose
    ['Carbon Steel Fishing Hooks (Pack of 50)', 'Fishing Gear', 'packet', 45, 80, 45, 10, 'Mustad Distributor'],
    ['Braided Fishing Line 300m (30lb)', 'Fishing Gear', 'piece', 280, 450, 14, 4, 'GoldenCatch Tackle'],

    // 3. Pond and Aquaculture Supplies
    ['Paddle Wheel Aerator 1HP (4 Impeller)', 'Pond & Aquaculture', 'piece', 14000, 18500, 2, 1, 'Delta Aero Tech'],
    ['Aquaculture Water Test Kit (pH/DO/Ammonia)', 'Pond & Aquaculture', 'packet', 950, 1400, 7, 3, 'Hanna Labs India'],
    ['Agricultural Lime (Chuna) 50kg Bag', 'Pond & Aquaculture', 'bag', 280, 380, 35, 10, 'Kisan Lime Depot'],
    ['Pond Probiotics & Bio-Enzyme Cleaner', 'Pond & Aquaculture', 'packet', 380, 580, 16, 5, 'AquaBio Solutions'],

    // 4. Other Related Items
    ['Waterproof Heavy Duty Gumboots (Size 9)', 'Other Supplies', 'piece', 320, 520, 12, 4, 'SafetyFirst Footwear'],
    ['Insulated Fish Storage Ice Box 50L', 'Other Supplies', 'piece', 1100, 1650, 4, 2, 'CoolCraft Plastics'],
    ['Heavy Duty Pond Tarpaulin Sheet 24x18ft', 'Other Supplies', 'piece', 1450, 2100, 5, 2, 'Ganga Tarps Ltd']
  ];

  for (const p of sampleProducts) {
    insertProduct.run(...p);
  }

  // Preload a few initial sales transactions
  const today = new Date().toISOString().split('T')[0];
  const yesterday = new Date(Date.now() - 86400000).toISOString().split('T')[0];
  const twoDaysAgo = new Date(Date.now() - 172800000).toISOString().split('T')[0];

  const insertSale = db.prepare(`
    INSERT INTO sales (product_id, date, quantity, selling_price, total_amount, customer_name, customer_phone, payment_status, amount_paid, amount_due, notes)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);

  // Sale 1: Paid sale of 2 bags floating pellets
  insertSale.run(1, twoDaysAgo, 2, 1450, 2900, 'Rajesh Kumar', '9876543210', 'paid', 2900, 0, 'Cash sale');

  // Sale 2: Fishing rod & reel combo (partial udhaar)
  const sale2 = insertSale.run(5, yesterday, 1, 1200, 1200, 'Vikram Singh', '9812345678', 'partial', 500, 700, 'Advance ₹500 given, ₹700 balance');

  // Sale 3: Water test kit (paid)
  insertSale.run(11, today, 1, 1400, 1400, 'Anita Roy (Pond Owner)', '9845123456', 'paid', 1400, 0, 'UPI payment');

  // Preload initial pending items
  const insertPending = db.prepare(`
    INSERT INTO pending_items (type, title, product_id, customer_name, customer_phone, supplier_name, quantity, unit, amount, amount_paid, amount_due, due_date, status, notes, related_sale_id)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'pending', ?, ?)
  `);

  // 1. Pending payment (Udhaar from Vikram Singh's purchase)
  insertPending.run(
    'customer_payment',
    'Pending Udhaar Balance: Vikram Singh',
    5,
    'Vikram Singh',
    '9812345678',
    null,
    1,
    'piece',
    1200,
    500,
    700,
    new Date(Date.now() + 86400000 * 3).toISOString().split('T')[0],
    'Balance for Carbon Fiber Spinning Rod 7ft',
    Number(sale2.lastInsertRowid)
  );

  // 2. Pending customer order (Ramesh Fish Farm booked 5 bags of Floating Pellets)
  insertPending.run(
    'customer_order',
    'Customer Pre-Order: 5 Bags Floating Pellets',
    1,
    'Ramesh Fish Farm',
    '9765432190',
    null,
    5,
    'bag',
    7250,
    2000,
    5250,
    new Date(Date.now() + 86400000).toISOString().split('T')[0],
    'Booked for delivery tomorrow morning',
    null
  );

  // 3. Pending supplier delivery (AquaBio Solutions delivering 10 packets of Probiotics)
  insertPending.run(
    'supplier_delivery',
    'Incoming Supplier Stock: Probiotics (10 pkts)',
    13,
    null,
    null,
    'AquaBio Solutions',
    10,
    'packet',
    3800,
    0,
    3800,
    new Date(Date.now() + 86400000 * 2).toISOString().split('T')[0],
    'Dispatched via V-Trans, expected in 2 days',
    null
  );

  // Preload an initial purchase
  const insertPurchase = db.prepare(`
    INSERT INTO purchases (product_id, date, quantity, supplier, unit_cost, total_cost, notes)
    VALUES (?, ?, ?, ?, ?, ?, ?)
  `);
  insertPurchase.run(1, twoDaysAgo, 10, 'AquaKing Feeds', 1200, 12000, 'Batch #AK-892 Restock');

  console.log('Sample data seeding completed successfully.');
}

/**
 * Dashboard Metrics
 */
function getDashboardMetrics() {
  // 1. Total stock items (total quantity currently available in store)
  const stockRow = db.prepare('SELECT COALESCE(SUM(stock_quantity), 0) as total_stock_items, COALESCE(SUM(stock_quantity * purchase_price), 0) as total_stock_value FROM products').get();

  // 2. Total sale items (quantity sold)
  const salesRow = db.prepare('SELECT COALESCE(SUM(quantity), 0) as total_sale_items, COALESCE(SUM(total_amount), 0) as total_sales_revenue, COALESCE(SUM(amount_due), 0) as total_udhaar_due FROM sales').get();

  // 3. Total pending items (ordered by customers not delivered/paid, or incoming from suppliers)
  const pendingRow = db.prepare("SELECT COUNT(*) as total_pending_items, COALESCE(SUM(amount_due), 0) as total_pending_amount FROM pending_items WHERE status = 'pending'").get();

  // Low stock alert list (items where current stock <= minimum stock level)
  const lowStockProducts = db.prepare(`
    SELECT id, name, category, unit, stock_quantity, min_stock_level, purchase_price, selling_price, supplier_name
    FROM products
    WHERE stock_quantity <= min_stock_level
    ORDER BY (stock_quantity - min_stock_level) ASC, stock_quantity ASC
  `).all();

  // Recent 5 sales
  const recentSales = db.prepare(`
    SELECT s.*, p.name as product_name, p.unit
    FROM sales s
    LEFT JOIN products p ON s.product_id = p.id
    ORDER BY s.date DESC, s.id DESC
    LIMIT 5
  `).all();

  return {
    totals: {
      total_stock_items: stockRow.total_stock_items,
      total_stock_value: stockRow.total_stock_value,
      total_sale_items: salesRow.total_sale_items,
      total_sales_revenue: salesRow.total_sales_revenue,
      total_pending_items: pendingRow.total_pending_items,
      total_udhaar_due: salesRow.total_udhaar_due
    },
    low_stock_products: lowStockProducts,
    recent_sales: recentSales
  };
}

/**
 * Product Management
 */
function getProducts(search = '', category = '') {
  let query = 'SELECT * FROM products WHERE 1=1';
  const params = [];

  if (search && search.trim() !== '') {
    query += ' AND (name LIKE ? OR supplier_name LIKE ?)';
    params.push(`%${search.trim()}%`, `%${search.trim()}%`);
  }

  if (category && category.trim() !== '' && category !== 'All') {
    query += ' AND category = ?';
    params.push(category.trim());
  }

  query += ' ORDER BY name ASC';
  return db.prepare(query).all(...params);
}

function getProductById(id) {
  return db.prepare('SELECT * FROM products WHERE id = ?').get(id);
}

function addProduct(data) {
  const stmt = db.prepare(`
    INSERT INTO products (name, category, unit, purchase_price, selling_price, stock_quantity, min_stock_level, supplier_name)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?)
  `);

  const info = stmt.run(
    data.name.trim(),
    data.category.trim(),
    data.unit.trim(),
    Number(data.purchase_price) || 0,
    Number(data.selling_price) || 0,
    Number(data.stock_quantity) || 0,
    Number(data.min_stock_level) || 0,
    data.supplier_name ? data.supplier_name.trim() : ''
  );

  return getProductById(info.lastInsertRowid);
}

function updateProduct(id, data) {
  const stmt = db.prepare(`
    UPDATE products
    SET name = ?, category = ?, unit = ?, purchase_price = ?, selling_price = ?, stock_quantity = ?, min_stock_level = ?, supplier_name = ?
    WHERE id = ?
  `);

  stmt.run(
    data.name.trim(),
    data.category.trim(),
    data.unit.trim(),
    Number(data.purchase_price) || 0,
    Number(data.selling_price) || 0,
    Number(data.stock_quantity) || 0,
    Number(data.min_stock_level) || 0,
    data.supplier_name ? data.supplier_name.trim() : '',
    id
  );

  return getProductById(id);
}

function deleteProduct(id) {
  const stmt = db.prepare('DELETE FROM products WHERE id = ?');
  const res = stmt.run(id);
  return res.changes > 0;
}

/**
 * Stock Entry (Purchases / आवक)
 */
function getPurchases(limit = 100) {
  return db.prepare(`
    SELECT p.*, pr.name as product_name, pr.unit, pr.category
    FROM purchases p
    LEFT JOIN products pr ON p.product_id = pr.id
    ORDER BY p.date DESC, p.id DESC
    LIMIT ?
  `).all(limit);
}

function addPurchase(data) {
  const productId = Number(data.product_id);
  const qty = Number(data.quantity);
  const unitCost = Number(data.unit_cost);
  const totalCost = Number(data.total_cost) || (qty * unitCost);
  const supplier = data.supplier ? data.supplier.trim() : '';
  const date = data.date || new Date().toISOString().split('T')[0];
  const notes = data.notes ? data.notes.trim() : '';

  if (!productId || qty <= 0) {
    throw new Error('Valid product and positive quantity are required');
  }

  const product = getProductById(productId);
  if (!product) {
    throw new Error('Product not found');
  }

  // Atomic transaction: Insert purchase and increment stock
  db.exec('BEGIN TRANSACTION;');
  try {
    const insertStmt = db.prepare(`
      INSERT INTO purchases (product_id, date, quantity, supplier, unit_cost, total_cost, notes)
      VALUES (?, ?, ?, ?, ?, ?, ?)
    `);
    const res = insertStmt.run(productId, date, qty, supplier || product.supplier_name, unitCost, totalCost, notes);

    // Update stock quantity and purchase price in product
    db.prepare(`
      UPDATE products 
      SET stock_quantity = stock_quantity + ?, purchase_price = ?
      WHERE id = ?
    `).run(qty, unitCost, productId);

    db.exec('COMMIT;');

    return {
      id: Number(res.lastInsertRowid),
      product_id: productId,
      product_name: product.name,
      new_stock: product.stock_quantity + qty,
      quantity: qty,
      total_cost: totalCost
    };
  } catch (err) {
    db.exec('ROLLBACK;');
    throw err;
  }
}

/**
 * Sales Entry (बिक्री)
 */
function getSales(limit = 100) {
  return db.prepare(`
    SELECT s.*, p.name as product_name, p.unit, p.category
    FROM sales s
    LEFT JOIN products p ON s.product_id = p.id
    ORDER BY s.date DESC, s.id DESC
    LIMIT ?
  `).all(limit);
}

function addSale(data) {
  const productId = Number(data.product_id);
  const qty = Number(data.quantity);
  const sellingPrice = Number(data.selling_price);
  const totalAmount = Number(data.total_amount) || (qty * sellingPrice);
  const customerName = data.customer_name ? data.customer_name.trim() : 'Walk-in Customer';
  const customerPhone = data.customer_phone ? data.customer_phone.trim() : '';
  const paymentStatus = ['paid', 'partial', 'unpaid'].includes(data.payment_status) ? data.payment_status : 'paid';
  const date = data.date || new Date().toISOString().split('T')[0];
  const notes = data.notes ? data.notes.trim() : '';

  let amountPaid = Number(data.amount_paid) || 0;
  if (paymentStatus === 'paid') {
    amountPaid = totalAmount;
  } else if (paymentStatus === 'unpaid') {
    amountPaid = 0;
  }
  const amountDue = Math.max(0, totalAmount - amountPaid);

  if (!productId || qty <= 0) {
    throw new Error('Valid product and positive quantity are required');
  }

  const product = getProductById(productId);
  if (!product) {
    throw new Error('Product not found');
  }

  // BLOCK SALES THAT EXCEED AVAILABLE STOCK
  if (qty > product.stock_quantity) {
    throw new Error(`Insufficient stock for "${product.name}". Available: ${product.stock_quantity} ${product.unit}, Requested: ${qty} ${product.unit}`);
  }

  // Atomic transaction
  db.exec('BEGIN TRANSACTION;');
  try {
    // 1. Insert sale record
    const insertSaleStmt = db.prepare(`
      INSERT INTO sales (product_id, date, quantity, selling_price, total_amount, customer_name, customer_phone, payment_status, amount_paid, amount_due, notes)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);
    const saleRes = insertSaleStmt.run(
      productId, date, qty, sellingPrice, totalAmount,
      customerName, customerPhone, paymentStatus, amountPaid, amountDue, notes
    );
    const saleId = Number(saleRes.lastInsertRowid);

    // 2. Decrement product stock
    db.prepare('UPDATE products SET stock_quantity = stock_quantity - ? WHERE id = ?').run(qty, productId);

    // 3. If there is pending udhaar (unpaid or partial), auto-create a pending item
    if (amountDue > 0) {
      const pendingStmt = db.prepare(`
        INSERT INTO pending_items (type, title, product_id, customer_name, customer_phone, quantity, unit, amount, amount_paid, amount_due, due_date, status, notes, related_sale_id)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'pending', ?, ?)
      `);
      pendingStmt.run(
        'customer_payment',
        `Udhaar: ${customerName} (${product.name})`,
        productId,
        customerName,
        customerPhone,
        qty,
        product.unit,
        totalAmount,
        amountPaid,
        amountDue,
        data.due_date || new Date(Date.now() + 7 * 86400000).toISOString().split('T')[0],
        `Pending payment of ₹${amountDue} for sale #${saleId}`,
        saleId
      );
    }

    db.exec('COMMIT;');

    return {
      sale_id: saleId,
      product_id: productId,
      product_name: product.name,
      remaining_stock: product.stock_quantity - qty,
      quantity_sold: qty,
      total_amount: totalAmount,
      amount_due: amountDue
    };
  } catch (err) {
    db.exec('ROLLBACK;');
    throw err;
  }
}

/**
 * Pending Items
 */
function getPendingItems(type = '', status = 'pending') {
  let query = `
    SELECT pi.*, p.name as product_name, p.stock_quantity as current_stock
    FROM pending_items pi
    LEFT JOIN products p ON pi.product_id = p.id
    WHERE 1=1
  `;
  const params = [];

  if (status && status !== 'all') {
    query += ' AND pi.status = ?';
    params.push(status);
  }

  if (type && type !== 'all') {
    query += ' AND pi.type = ?';
    params.push(type);
  }

  query += ' ORDER BY pi.status ASC, pi.id DESC';
  return db.prepare(query).all(...params);
}

function addPendingItem(data) {
  const type = data.type; // 'customer_order' | 'customer_payment' | 'supplier_delivery'
  const title = data.title ? data.title.trim() : (data.customer_name || data.supplier_name || 'Pending Item');
  const productId = data.product_id ? Number(data.product_id) : null;
  const qty = Number(data.quantity) || 0;
  const unit = data.unit ? data.unit.trim() : '';
  const amount = Number(data.amount) || 0;
  const amountPaid = Number(data.amount_paid) || 0;
  const amountDue = Math.max(0, amount - amountPaid);
  const customerName = data.customer_name ? data.customer_name.trim() : '';
  const customerPhone = data.customer_phone ? data.customer_phone.trim() : '';
  const supplierName = data.supplier_name ? data.supplier_name.trim() : '';
  const dueDate = data.due_date || '';
  const notes = data.notes ? data.notes.trim() : '';

  const stmt = db.prepare(`
    INSERT INTO pending_items (type, title, product_id, customer_name, customer_phone, supplier_name, quantity, unit, amount, amount_paid, amount_due, due_date, status, notes)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'pending', ?)
  `);

  const res = stmt.run(type, title, productId, customerName, customerPhone, supplierName, qty, unit, amount, amountPaid, amountDue, dueDate, notes);
  return db.prepare('SELECT * FROM pending_items WHERE id = ?').get(res.lastInsertRowid);
}

/**
 * Mark pending item completed with automatic stock and financial updates
 */
function completePendingItem(id) {
  const item = db.prepare('SELECT * FROM pending_items WHERE id = ?').get(id);
  if (!item) {
    throw new Error('Pending item not found');
  }
  if (item.status === 'completed') {
    return { success: true, message: 'Item already completed' };
  }

  db.exec('BEGIN TRANSACTION;');
  try {
    const today = new Date().toISOString().split('T')[0];

    if (item.type === 'customer_order') {
      // Complete order -> deliver stock to customer and record sale
      if (item.product_id && item.quantity > 0) {
        const product = getProductById(item.product_id);
        if (!product) {
          throw new Error('Product in this order does not exist');
        }
        if (item.quantity > product.stock_quantity) {
          throw new Error(`Cannot fulfill order! Insufficient stock for "${product.name}". Available: ${product.stock_quantity}, Required: ${item.quantity}`);
        }

        // Deduct stock
        db.prepare('UPDATE products SET stock_quantity = stock_quantity - ? WHERE id = ?').run(item.quantity, item.product_id);

        // Record sale
        const unitPrice = item.amount > 0 && item.quantity > 0 ? (item.amount / item.quantity) : product.selling_price;
        const totalAmount = item.amount || (item.quantity * product.selling_price);
        db.prepare(`
          INSERT INTO sales (product_id, date, quantity, selling_price, total_amount, customer_name, customer_phone, payment_status, amount_paid, amount_due, notes)
          VALUES (?, ?, ?, ?, ?, ?, ?, 'paid', ?, 0, ?)
        `).run(
          item.product_id,
          today,
          item.quantity,
          unitPrice,
          totalAmount,
          item.customer_name || 'Customer',
          item.customer_phone || '',
          totalAmount,
          `Fulfilled from Pending Order #${item.id}`
        );
      }
    } else if (item.type === 'supplier_delivery') {
      // Complete incoming delivery -> add to inventory and record purchase
      if (item.product_id && item.quantity > 0) {
        const product = getProductById(item.product_id);
        if (product) {
          db.prepare('UPDATE products SET stock_quantity = stock_quantity + ? WHERE id = ?').run(item.quantity, item.product_id);

          const unitCost = item.amount > 0 && item.quantity > 0 ? (item.amount / item.quantity) : product.purchase_price;
          const totalCost = item.amount || (item.quantity * unitCost);

          db.prepare(`
            INSERT INTO purchases (product_id, date, quantity, supplier, unit_cost, total_cost, notes)
            VALUES (?, ?, ?, ?, ?, ?, ?)
          `).run(
            item.product_id,
            today,
            item.quantity,
            item.supplier_name || product.supplier_name || 'Supplier',
            unitCost,
            totalCost,
            `Received from Supplier Delivery #${item.id}`
          );
        }
      }
    } else if (item.type === 'customer_payment') {
      // Mark udhaar as settled
      if (item.related_sale_id) {
        db.prepare(`
          UPDATE sales
          SET payment_status = 'paid', amount_paid = total_amount, amount_due = 0
          WHERE id = ?
        `).run(item.related_sale_id);
      }
    }

    // Mark pending item as completed
    db.prepare(`
      UPDATE pending_items
      SET status = 'completed', completed_at = datetime('now', 'localtime')
      WHERE id = ?
    `).run(id);

    db.exec('COMMIT;');
    return { success: true, message: `Pending item #${id} (${item.type}) successfully completed` };
  } catch (err) {
    db.exec('ROLLBACK;');
    throw err;
  }
}

/**
 * Reports & Analytics
 */
function getReports(filters = {}) {
  const period = filters.period || 'all'; // 'today', 'week', 'month', 'all'
  const category = filters.category || 'all';

  let dateCondition = '';
  if (period === 'today') {
    dateCondition = " AND s.date = date('now', 'localtime')";
  } else if (period === 'week') {
    dateCondition = " AND s.date >= date('now', 'localtime', '-7 days')";
  } else if (period === 'month') {
    dateCondition = " AND s.date >= date('now', 'localtime', '-30 days')";
  } else if (filters.startDate && filters.endDate) {
    dateCondition = ` AND s.date BETWEEN '${filters.startDate}' AND '${filters.endDate}'`;
  }

  let catCondition = '';
  const params = [];
  if (category && category !== 'all' && category !== 'All') {
    catCondition = ' AND p.category = ?';
    params.push(category);
  }

  // Summary Metrics
  const summaryQuery = `
    SELECT 
      COUNT(s.id) as total_sales_count,
      COALESCE(SUM(s.quantity), 0) as total_units_sold,
      COALESCE(SUM(s.total_amount), 0) as total_revenue,
      COALESCE(SUM(s.quantity * p.purchase_price), 0) as total_cost,
      COALESCE(SUM(s.total_amount - (s.quantity * p.purchase_price)), 0) as total_profit
    FROM sales s
    JOIN products p ON s.product_id = p.id
    WHERE 1=1 ${dateCondition} ${catCondition}
  `;
  const summary = db.prepare(summaryQuery).get(...params);

  // Profit per product
  const profitQuery = `
    SELECT 
      p.id as product_id,
      p.name as product_name,
      p.category,
      p.unit,
      p.purchase_price,
      p.selling_price,
      COALESCE(SUM(s.quantity), 0) as units_sold,
      COALESCE(SUM(s.total_amount), 0) as total_revenue,
      COALESCE(SUM(s.quantity * p.purchase_price), 0) as total_cost,
      COALESCE(SUM(s.total_amount - (s.quantity * p.purchase_price)), 0) as net_profit,
      CASE 
        WHEN SUM(s.total_amount) > 0 
        THEN ROUND(((SUM(s.total_amount) - SUM(s.quantity * p.purchase_price)) / SUM(s.total_amount)) * 100, 1)
        ELSE 0 
      END as margin_percent
    FROM products p
    JOIN sales s ON p.id = s.product_id
    WHERE 1=1 ${dateCondition} ${catCondition}
    GROUP BY p.id
    ORDER BY net_profit DESC
  `;
  const profitPerProduct = db.prepare(profitQuery).all(...params);

  // Best selling items by quantity
  const bestSellersQuery = `
    SELECT 
      p.name as product_name,
      p.category,
      p.unit,
      SUM(s.quantity) as total_quantity,
      SUM(s.total_amount) as total_revenue
    FROM sales s
    JOIN products p ON s.product_id = p.id
    WHERE 1=1 ${dateCondition} ${catCondition}
    GROUP BY p.id
    ORDER BY total_quantity DESC
    LIMIT 10
  `;
  const bestSellers = db.prepare(bestSellersQuery).all(...params);

  // Daily sales breakdown
  const dailyQuery = `
    SELECT 
      s.date,
      COUNT(s.id) as orders_count,
      SUM(s.quantity) as units_sold,
      SUM(s.total_amount) as revenue
    FROM sales s
    JOIN products p ON s.product_id = p.id
    WHERE 1=1 ${dateCondition} ${catCondition}
    GROUP BY s.date
    ORDER BY s.date DESC
    LIMIT 30
  `;
  const dailySales = db.prepare(dailyQuery).all(...params);

  return {
    period,
    category,
    summary,
    profit_per_product: profitPerProduct,
    best_sellers: bestSellers,
    daily_sales: dailySales
  };
}

/**
 * Export CSV Helper
 */
function getExportCsv(type) {
  let rows = [];
  let headers = [];

  if (type === 'products') {
    headers = ['ID', 'Product Name', 'Category', 'Unit', 'Purchase Price (INR)', 'Selling Price (INR)', 'Current Stock', 'Min Stock Level', 'Supplier'];
    const products = db.prepare('SELECT * FROM products ORDER BY id ASC').all();
    rows = products.map(p => [
      p.id,
      `"${p.name.replace(/"/g, '""')}"`,
      `"${p.category}"`,
      p.unit,
      p.purchase_price,
      p.selling_price,
      p.stock_quantity,
      p.min_stock_level,
      `"${(p.supplier_name || '').replace(/"/g, '""')}"`
    ]);
  } else if (type === 'sales') {
    headers = ['Sale ID', 'Date', 'Product', 'Quantity', 'Unit', 'Selling Price (INR)', 'Total Amount (INR)', 'Customer Name', 'Customer Phone', 'Payment Status', 'Amount Paid', 'Amount Due', 'Notes'];
    const sales = db.prepare(`
      SELECT s.*, p.name as product_name, p.unit
      FROM sales s
      LEFT JOIN products p ON s.product_id = p.id
      ORDER BY s.date DESC, s.id DESC
    `).all();
    rows = sales.map(s => [
      s.id,
      s.date,
      `"${(s.product_name || '').replace(/"/g, '""')}"`,
      s.quantity,
      s.unit || '',
      s.selling_price,
      s.total_amount,
      `"${s.customer_name.replace(/"/g, '""')}"`,
      `"${s.customer_phone || ''}"`,
      s.payment_status,
      s.amount_paid,
      s.amount_due,
      `"${(s.notes || '').replace(/"/g, '""')}"`
    ]);
  } else if (type === 'purchases') {
    headers = ['Purchase ID', 'Date', 'Product', 'Quantity', 'Unit', 'Supplier', 'Unit Cost (INR)', 'Total Cost (INR)', 'Notes'];
    const purchases = db.prepare(`
      SELECT pu.*, p.name as product_name, p.unit
      FROM purchases pu
      LEFT JOIN products p ON pu.product_id = p.id
      ORDER BY pu.date DESC, pu.id DESC
    `).all();
    rows = purchases.map(pu => [
      pu.id,
      pu.date,
      `"${(pu.product_name || '').replace(/"/g, '""')}"`,
      pu.quantity,
      pu.unit || '',
      `"${(pu.supplier || '').replace(/"/g, '""')}"`,
      pu.unit_cost,
      pu.total_cost,
      `"${(pu.notes || '').replace(/"/g, '""')}"`
    ]);
  } else if (type === 'pending' || type === 'udhaar') {
    headers = ['ID', 'Type', 'Title', 'Product', 'Customer / Supplier', 'Phone', 'Quantity', 'Amount (INR)', 'Paid (INR)', 'Due (INR)', 'Due Date', 'Status', 'Notes'];
    const pending = db.prepare(`
      SELECT pi.*, p.name as product_name
      FROM pending_items pi
      LEFT JOIN products p ON pi.product_id = p.id
      ORDER BY pi.status ASC, pi.id DESC
    `).all();
    rows = pending.map(pi => [
      pi.id,
      pi.type,
      `"${pi.title.replace(/"/g, '""')}"`,
      `"${(pi.product_name || '').replace(/"/g, '""')}"`,
      `"${(pi.customer_name || pi.supplier_name || '').replace(/"/g, '""')}"`,
      `"${pi.customer_phone || ''}"`,
      pi.quantity,
      pi.amount,
      pi.amount_paid,
      pi.amount_due,
      pi.due_date || '',
      pi.status,
      `"${(pi.notes || '').replace(/"/g, '""')}"`
    ]);
  }

  // Prepend UTF-8 BOM so Excel opens Hindi and symbols without encoding glitches
  const csvContent = '\uFEFF' + [headers.join(','), ...rows.map(r => r.join(','))].join('\r\n');
  return csvContent;
}

// Initialize tables and seed on module load
initDatabase();

module.exports = {
  db,
  getDashboardMetrics,
  getProducts,
  getProductById,
  addProduct,
  updateProduct,
  deleteProduct,
  getPurchases,
  addPurchase,
  getSales,
  addSale,
  getPendingItems,
  addPendingItem,
  completePendingItem,
  getReports,
  getExportCsv
};
