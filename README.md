# 🐟 AquaTrack - Fishing Supplies Inventory & Sales Management

A simple, mobile-friendly inventory and sales tracking web application built specifically for a fishing supplies business selling fish feed, fishing gear, pond & aquaculture supplies, and related equipment.

---

## 🌟 Key Features

1. **Top 3 Dashboard Totals**:
   - 📦 **Total Stock Items**: Live sum of all physical units available in the shop.
   - 🛒 **Total Sale Items**: Live count of total product units sold.
   - ⏳ **Total Pending Items**: Total count of active pending items (undelivered customer orders, customer udhaar balances, incoming supplier shipments).
   - Plus: Total stock valuation (₹), total sales revenue (₹), total customer credit due (₹), and real-time **Low Stock Alerts**.

2. **Product Management**:
   - Add, edit, view, and delete products with automatic margin % calculation.
   - Fields: Name, Category, Unit (`kg`, `bag`, `piece`, `packet`), Purchase Price, Selling Price, Current Stock Quantity, Minimum Stock Alert Level, and Supplier.
   - Instant search and category filter pills.

3. **Stock Entry (Purchases / आवक)**:
   - Record new incoming stock with date, quantity, supplier name, and unit cost.
   - **Automatic Stock Increase**: Inventory updates automatically upon submission.

4. **Sales Entry (बिक्री पर्ची)**:
   - Fast counter billing designed for 10-second entries on mobile phones.
   - Select product with live stock indicators.
   - **Strict Stock Blocking**: Real-time validation visually warns and blocks any sale attempt where quantity exceeds available stock.
   - Payment Status selector: **Full Paid (🟢)**, **Partial (🟡)**, or **Udhaar / Unpaid (🔴)**.
   - Auto-decrements inventory and automatically creates an entry in the Pending Udhaar ledger for unpaid balances.

5. **Pending Items & Udhaar Ledger (उधार और बकाया खाता)**:
   - Filter by Customer Orders, Customer Udhaar (credit), or Supplier Deliveries.
   - Clickable `tel:` links to call customers directly from phone.
   - **One-click "Mark Completed"**:
     - Customer Order: fulfills order, decreases inventory, records sale.
     - Supplier Delivery: confirms delivery, increases inventory, records purchase.
     - Customer Udhaar: records payment received and clears customer debt.

6. **Reports & Profit Analytics**:
   - Presets for Today, This Week, This Month, and All Time.
   - Category filtering.
   - Financial summaries: Total Revenue, Estimated Net Profit, Cost of Goods Sold, Net Margin %.
   - **Top Best-Selling Items** ranked by quantity and revenue.
   - **Profit Per Product Table** detailing cost, revenue, profit, and margin % for every item.
   - **Export to CSV**: Instant downloads for Products, Sales, and Udhaar ledgers formatted for Excel/Sheets.

7. **Bilingual Support (English + हिन्दी)**:
   - One-tap switch at the top between **Bilingual (English + हिन्दी)**, **English**, and **हिन्दी**.

---

## 🚀 Setup & Running Instructions

### Prerequisites
- **Node.js** (v22+ or v24+ recommended; uses Node's built-in `node:sqlite`).
- **Zero external npm dependencies required!** No `npm install` needed.

### Running the App
1. Open PowerShell or Command Prompt in the project folder:
   ```powershell
   cd C:\Users\SabiaParveen\.gemini\antigravity\scratch\fish-inventory-app
   ```
2. Start the server:
   ```powershell
   node server.js
   ```
3. Open your browser or phone browser on the same Wi-Fi network:
   ```
   http://localhost:3000
   ```

### Running Automated Verification Tests
To run the automated verification test suite:
```powershell
node test.js
```

---

## 📱 Screen-by-Screen Walkthrough

### 1. 📊 Dashboard (`/` -> Dashboard)
- **Top 3 Cards**: Shows your current physical inventory quantity, total units sold, and active pending items at a glance.
- **Financial Row**: Real-time valuation of your shop's inventory, lifetime revenue, and outstanding customer credit (Udhaar).
- **Low Stock Banner**: Appears whenever any product is at or below its minimum stock level. Has an instant **"Restock"** button that opens Stock In with that product pre-selected.
- **Quick Actions**: Large buttons to quickly jump into a **New Customer Sale** or **Receive New Stock**.

### 2. 📦 Products Screen (`Products` tab)
- Browse all 16 preloaded products across the 4 categories (*Fish Feed, Fishing Gear, Pond & Aquaculture, Other Supplies*).
- Search by product name or supplier, or filter with one tap using category pills.
- Tap **"Add New Product"** to register a new item.
- Edit any item's price or minimum stock, or restock directly.

### 3. 🛒 Sales Entry (`Sale` tab)
- Select the product: the live badge immediately tells you how many are in stock (e.g., `Stock Available: 25 bags`).
- Enter quantity: if you enter a number higher than what's available in stock, the input turns red, displays a warning, and disables the submit button.
- Choose Payment Status:
  - **Full Paid**: Settled immediately with cash or UPI.
  - **Partial**: Enter the cash advance given; the remaining balance is calculated and logged to customer Udhaar.
  - **Udhaar**: 100% credit balance logged to customer Udhaar with an optional repayment due date.
- Tap **"Confirm & Record Sale"**: stock is automatically deducted and transaction is recorded.

### 4. 📥 Stock In / Purchases (`Stock In` tab)
- Used when a supplier delivers new feed bags, rods, chemicals, or equipment.
- Select the product: purchase cost and supplier name auto-fill.
- Enter arriving quantity and verify total cost.
- Tap **"Add Stock to Inventory"**: current stock increases immediately and purchase receipt is logged in the ledger below.

### 5. ⏳ Pending & Udhaar Ledger (`Pending` tab)
- Segmented into 3 categories:
  - **Customer Orders**: Orders booked by customers that haven't been delivered yet.
  - **Customer Udhaar**: Credit balance owed by customers. Shows phone number for easy WhatsApp/call reminders.
  - **Supplier Deliveries**: Shipments dispatched by suppliers on their way to your shop.
- Tap **"✓ Mark as Completed"** to fulfill an order, mark udhaar as paid, or receive a shipment. Stock and financials update automatically.

### 6. 📈 Reports & Analytics (`Reports` tab)
- Filter by Today, This Week, This Month, or All Time.
- Review total revenue, goods cost, and net profit.
- Check the **Top Best-Selling Items** leaderboard.
- Inspect the **Profit & Margin Per Product** table.
- Click **"Sales CSV"**, **"Products CSV"**, or **"Udhaar CSV"** to download spreadsheets for accounting or tax filing.

---

## 🗄️ Database Architecture
- Database file: `fishing_inventory.db` (SQLite)
- Tables:
  - `products`: Product catalog with stock and reorder thresholds.
  - `purchases`: Ledger of all incoming stock purchases.
  - `sales`: Ledger of all customer sales transactions with payment statuses.
  - `pending_items`: Universal tracking for customer orders, udhaar receivables, and incoming supplier deliveries.
