/**
 * Automated Verification Test Suite for Fishing Supplies Inventory
 */

const http = require('node:http');
const assert = require('node:assert');

const BASE_URL = 'http://localhost:3000';

function makeRequest(method, path, body = null) {
  return new Promise((resolve, reject) => {
    const url = new URL(path, BASE_URL);
    const options = {
      method,
      hostname: url.hostname,
      port: url.port,
      path: url.pathname + url.search,
      headers: {}
    };

    let payload = null;
    if (body) {
      payload = JSON.stringify(body);
      options.headers['Content-Type'] = 'application/json';
      options.headers['Content-Length'] = Buffer.byteLength(payload);
    }

    const req = http.request(options, (res) => {
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => {
        let json = null;
        try {
          json = JSON.parse(data);
        } catch (e) {
          json = data;
        }
        resolve({ status: res.statusCode, headers: res.headers, body: json });
      });
    });

    req.on('error', reject);
    if (payload) req.write(payload);
    req.end();
  });
}

async function runTests() {
  console.log('🧪 Starting Fishing Inventory Automated Verification Suite...\n');

  // Test 1: Dashboard API
  console.log('1. Checking Dashboard API & Core Totals...');
  const dashRes = await makeRequest('GET', '/api/dashboard');
  assert.strictEqual(dashRes.status, 200, 'Dashboard should return 200 OK');
  assert(dashRes.body.totals, 'Dashboard must have totals');
  assert(dashRes.body.totals.total_stock_items > 0, 'Total stock items must be > 0');
  assert(dashRes.body.totals.total_sale_items >= 0, 'Total sale items must be >= 0');
  assert(dashRes.body.totals.total_pending_items > 0, 'Total pending items must be > 0');
  assert(Array.isArray(dashRes.body.low_stock_products), 'Low stock list must be an array');
  console.log(`   ✅ Dashboard OK: Stock Items=${dashRes.body.totals.total_stock_items}, Sale Items=${dashRes.body.totals.total_sale_items}, Pending Items=${dashRes.body.totals.total_pending_items}`);

  // Test 2: Products API & Categories
  console.log('\n2. Checking Preloaded Products & Categories...');
  const prodRes = await makeRequest('GET', '/api/products');
  assert.strictEqual(prodRes.status, 200);
  assert(prodRes.body.length >= 10, 'Should have at least 10 sample products');
  const categories = new Set(prodRes.body.map(p => p.category));
  assert(categories.has('Fish Feed'), 'Must contain Fish Feed');
  assert(categories.has('Fishing Gear'), 'Must contain Fishing Gear');
  assert(categories.has('Pond & Aquaculture'), 'Must contain Pond & Aquaculture');
  assert(categories.has('Other Supplies'), 'Must contain Other Supplies');
  console.log(`   ✅ Preloaded Products OK: ${prodRes.body.length} products found across ${categories.size} categories.`);

  // Test 3: Add New Product
  console.log('\n3. Testing Product Creation...');
  const newProduct = {
    name: 'Automatic Pond Fish Feeder 10kg',
    category: 'Pond & Aquaculture',
    unit: 'piece',
    purchase_price: 3200,
    selling_price: 4500,
    stock_quantity: 5,
    min_stock_level: 2,
    supplier_name: 'SolarAqua Devices'
  };
  const addProdRes = await makeRequest('POST', '/api/products', newProduct);
  assert.strictEqual(addProdRes.status, 201);
  const createdProdId = addProdRes.body.id;
  assert(createdProdId, 'Product ID should be returned');
  console.log(`   ✅ Product Created: ID #${createdProdId} (${addProdRes.body.name})`);

  // Test 4: Stock In (Purchase) -> Verify stock increases
  console.log('\n4. Testing Stock Entry (Purchases / आवक)...');
  const initialStock = addProdRes.body.stock_quantity;
  const purchasePayload = {
    product_id: createdProdId,
    quantity: 10,
    unit_cost: 3200,
    supplier: 'SolarAqua Devices',
    date: new Date().toISOString().split('T')[0],
    notes: 'Batch #SAF-101 Verification Test'
  };
  const purchaseRes = await makeRequest('POST', '/api/purchases', purchasePayload);
  assert.strictEqual(purchaseRes.status, 201);
  assert.strictEqual(purchaseRes.body.new_stock, initialStock + 10, 'Stock must increase by 10');
  console.log(`   ✅ Stock Entry OK: Stock increased from ${initialStock} to ${purchaseRes.body.new_stock}`);

  // Test 5: Sales Entry - Block sale exceeding available stock
  console.log('\n5. Testing Stock Blocking on Excess Sale...');
  const excessSale = {
    product_id: createdProdId,
    quantity: 9999, // Exceeds available stock of 15
    selling_price: 4500,
    customer_name: 'Test Excess Buyer',
    payment_status: 'paid',
    date: new Date().toISOString().split('T')[0]
  };
  const excessRes = await makeRequest('POST', '/api/sales', excessSale);
  assert.strictEqual(excessRes.status, 400, 'Sale exceeding stock must return 400 Bad Request');
  assert(excessRes.body.error.includes('Insufficient stock'), 'Error message must mention Insufficient stock');
  console.log(`   ✅ Stock Blocking OK: Server rejected sale with error: "${excessRes.body.error}"`);

  // Test 6: Valid Sale Entry with Udhaar (Partial Payment)
  console.log('\n6. Testing Valid Sale & Udhaar Tracking...');
  const validSale = {
    product_id: createdProdId,
    quantity: 2,
    selling_price: 4500,
    total_amount: 9000,
    customer_name: 'Prakash Aquaculture Farm',
    customer_phone: '9988776655',
    payment_status: 'partial',
    amount_paid: 4000,
    date: new Date().toISOString().split('T')[0],
    notes: 'Advance ₹4000, balance ₹5000 udhaar'
  };
  const saleRes = await makeRequest('POST', '/api/sales', validSale);
  assert.strictEqual(saleRes.status, 201);
  assert.strictEqual(saleRes.body.remaining_stock, purchaseRes.body.new_stock - 2, 'Stock should decrease by 2');
  assert.strictEqual(saleRes.body.amount_due, 5000, 'Balance due must be 5000');
  console.log(`   ✅ Valid Sale OK: Stock decreased to ${saleRes.body.remaining_stock}, Udhaar logged: ₹${saleRes.body.amount_due}`);

  // Test 7: Pending Items & Fulfill
  console.log('\n7. Testing Pending Items & Completion...');
  const pendingRes = await makeRequest('GET', '/api/pending?type=all&status=pending');
  assert.strictEqual(pendingRes.status, 200);
  assert(pendingRes.body.length > 0, 'Should have pending items');
  const targetPending = pendingRes.body[0];
  console.log(`   Completing Pending Item #${targetPending.id} (${targetPending.type} - "${targetPending.title}")...`);
  const completeRes = await makeRequest('POST', `/api/pending/${targetPending.id}/complete`);
  assert.strictEqual(completeRes.status, 200);
  assert(completeRes.body.success, 'Pending item completion must succeed');
  console.log(`   ✅ Pending Completion OK: ${completeRes.body.message}`);

  // Test 8: Reports API
  console.log('\n8. Checking Reports & Profit Calculations...');
  const repRes = await makeRequest('GET', '/api/reports?period=all');
  assert.strictEqual(repRes.status, 200);
  assert(repRes.body.summary, 'Report summary required');
  assert(repRes.body.summary.total_revenue > 0, 'Total revenue should be > 0');
  assert(repRes.body.summary.total_profit > 0, 'Total profit should be > 0');
  assert(Array.isArray(repRes.body.profit_per_product), 'Profit per product must be array');
  assert(Array.isArray(repRes.body.best_sellers), 'Best sellers must be array');
  console.log(`   ✅ Reports OK: Total Revenue=₹${repRes.body.summary.total_revenue}, Total Profit=₹${repRes.body.summary.total_profit}`);

  // Test 9: CSV Export
  console.log('\n9. Checking CSV Export...');
  const csvRes = await makeRequest('GET', '/api/export/products');
  assert.strictEqual(csvRes.status, 200);
  assert(csvRes.headers['content-type'].includes('text/csv'), 'Should return text/csv');
  assert(csvRes.body.includes('Product Name'), 'CSV must contain headers');
  console.log('   ✅ CSV Export OK: UTF-8 BOM CSV received.');

  // Clean up test product
  await makeRequest('DELETE', `/api/products/${createdProdId}`);

  console.log('\n🎉 ALL 9 AUTOMATED VERIFICATION TESTS PASSED SUCCESSFULLY! 🚀\n');
}

runTests().catch(err => {
  console.error('\n❌ Test suite failed:', err);
  process.exit(1);
});
