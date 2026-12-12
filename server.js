/**
 * HTTP Server and REST API for Fishing Supplies Inventory
 * Built with Node.js standard library - zero external dependencies!
 */

const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const url = require('node:url');
const db = require('./db.js');

const PORT = process.env.PORT || 3000;
const PUBLIC_DIR = path.join(__dirname, 'public');

// MIME types dictionary
const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
  '.csv': 'text/csv; charset=utf-8'
};

/**
 * Helper to parse JSON body from incoming request
 */
function parseJsonBody(req) {
  return new Promise((resolve, reject) => {
    let body = '';
    req.on('data', chunk => {
      body += chunk.toString();
      // Guard against huge payload
      if (body.length > 2 * 1024 * 1024) {
        reject(new Error('Payload too large'));
      }
    });
    req.on('end', () => {
      if (!body) {
        resolve({});
        return;
      }
      try {
        const parsed = JSON.parse(body);
        resolve(parsed);
      } catch (err) {
        reject(new Error('Invalid JSON'));
      }
    });
    req.on('error', reject);
  });
}

/**
 * Helper to send JSON responses
 */
function sendJson(res, statusCode, data) {
  res.writeHead(statusCode, {
    'Content-Type': 'application/json; charset=utf-8',
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'GET, POST, PUT, PATCH, DELETE, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type'
  });
  res.end(JSON.stringify(data));
}

/**
 * Helper to send Error response
 */
function sendError(res, statusCode, message) {
  sendJson(res, statusCode, { error: message });
}

/**
 * Serve static files from /public directory
 */
function serveStaticFile(res, filePath) {
  fs.stat(filePath, (err, stats) => {
    if (err || !stats.isFile()) {
      res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
      res.end('404 Not Found');
      return;
    }

    const ext = path.extname(filePath).toLowerCase();
    const contentType = MIME_TYPES[ext] || 'application/octet-stream';

    res.writeHead(200, {
      'Content-Type': contentType,
      'Content-Length': stats.size,
      'Cache-Control': 'no-cache'
    });

    const stream = fs.createReadStream(filePath);
    stream.pipe(res);
  });
}

/**
 * HTTP Request Handler
 */
const server = http.createServer(async (req, res) => {
  const parsedUrl = url.parse(req.url, true);
  const pathname = parsedUrl.pathname;
  const method = req.method.toUpperCase();

  // Handle CORS preflight
  if (method === 'OPTIONS') {
    res.writeHead(204, {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'GET, POST, PUT, PATCH, DELETE, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type'
    });
    res.end();
    return;
  }

  try {
    // ==========================================
    // API ROUTES
    // ==========================================
    if (pathname.startsWith('/api/')) {

      // 1. Dashboard Metrics
      if (pathname === '/api/dashboard' && method === 'GET') {
        const metrics = db.getDashboardMetrics();
        sendJson(res, 200, metrics);
        return;
      }

      // 2. Product Management
      if (pathname === '/api/products') {
        if (method === 'GET') {
          const { search, category } = parsedUrl.query;
          const products = db.getProducts(search, category);
          sendJson(res, 200, products);
          return;
        }

        if (method === 'POST') {
          const body = await parseJsonBody(req);
          if (!body.name || !body.category || !body.unit) {
            sendError(res, 400, 'Product name, category, and unit are required');
            return;
          }
          const created = db.addProduct(body);
          sendJson(res, 201, created);
          return;
        }
      }

      // Single Product (PUT, DELETE, GET)
      const productMatch = pathname.match(/^\/api\/products\/(\d+)$/);
      if (productMatch) {
        const id = Number(productMatch[1]);

        if (method === 'GET') {
          const product = db.getProductById(id);
          if (!product) return sendError(res, 404, 'Product not found');
          sendJson(res, 200, product);
          return;
        }

        if (method === 'PUT') {
          const body = await parseJsonBody(req);
          const updated = db.updateProduct(id, body);
          sendJson(res, 200, updated);
          return;
        }

        if (method === 'DELETE') {
          const success = db.deleteProduct(id);
          sendJson(res, 200, { success });
          return;
        }
      }

      // 3. Stock Entry / Purchases (आवक)
      if (pathname === '/api/purchases') {
        if (method === 'GET') {
          const purchases = db.getPurchases(Number(parsedUrl.query.limit) || 100);
          sendJson(res, 200, purchases);
          return;
        }

        if (method === 'POST') {
          const body = await parseJsonBody(req);
          try {
            const result = db.addPurchase(body);
            sendJson(res, 201, result);
          } catch (err) {
            sendError(res, 400, err.message);
          }
          return;
        }
      }

      // 4. Sales Entry (बिक्री)
      if (pathname === '/api/sales') {
        if (method === 'GET') {
          const sales = db.getSales(Number(parsedUrl.query.limit) || 100);
          sendJson(res, 200, sales);
          return;
        }

        if (method === 'POST') {
          const body = await parseJsonBody(req);
          try {
            const result = db.addSale(body);
            sendJson(res, 201, result);
          } catch (err) {
            // Insufficient stock or validation error returns 400
            sendError(res, 400, err.message);
          }
          return;
        }
      }

      // 5. Pending Items (उधार और बकाया / Orders & Deliveries)
      if (pathname === '/api/pending') {
        if (method === 'GET') {
          const { type, status } = parsedUrl.query;
          const items = db.getPendingItems(type, status || 'pending');
          sendJson(res, 200, items);
          return;
        }

        if (method === 'POST') {
          const body = await parseJsonBody(req);
          const item = db.addPendingItem(body);
          sendJson(res, 201, item);
          return;
        }
      }

      // Mark Pending Item Completed (POST or PATCH /api/pending/:id/complete)
      const completeMatch = pathname.match(/^\/api\/pending\/(\d+)\/complete$/);
      if (completeMatch && (method === 'POST' || method === 'PATCH')) {
        const id = Number(completeMatch[1]);
        try {
          const result = db.completePendingItem(id);
          sendJson(res, 200, result);
        } catch (err) {
          sendError(res, 400, err.message);
        }
        return;
      }

      // 6. Reports & Analytics
      if (pathname === '/api/reports' && method === 'GET') {
        const reports = db.getReports(parsedUrl.query);
        sendJson(res, 200, reports);
        return;
      }

      // 7. CSV Export
      const exportMatch = pathname.match(/^\/api\/export\/([a-zA-Z_-]+)$/);
      if (exportMatch && method === 'GET') {
        const type = exportMatch[1];
        try {
          const csv = db.getExportCsv(type);
          const filename = `fishing_${type}_${new Date().toISOString().split('T')[0]}.csv`;
          res.writeHead(200, {
            'Content-Type': 'text/csv; charset=utf-8',
            'Content-Disposition': `attachment; filename="${filename}"`,
            'Access-Control-Allow-Origin': '*'
          });
          res.end(csv);
        } catch (err) {
          sendError(res, 400, 'Export failed: ' + err.message);
        }
        return;
      }

      // Unmatched API route
      sendError(res, 404, 'API endpoint not found');
      return;
    }

    // ==========================================
    // STATIC FILE SERVING
    // ==========================================
    let reqPath = pathname === '/' ? '/index.html' : pathname;
    // Prevent directory traversal attacks
    const safePath = path.normalize(reqPath).replace(/^(\.\.[\/\\])+/, '');
    const absolutePath = path.join(PUBLIC_DIR, safePath);

    if (fs.existsSync(absolutePath) && fs.statSync(absolutePath).isFile()) {
      serveStaticFile(res, absolutePath);
    } else {
      // Fallback for SPA or 404
      const indexPath = path.join(PUBLIC_DIR, 'index.html');
      if (fs.existsSync(indexPath)) {
        serveStaticFile(res, indexPath);
      } else {
        res.writeHead(404, { 'Content-Type': 'text/plain' });
        res.end('Not Found');
      }
    }

  } catch (err) {
    console.error('Server error:', err);
    sendError(res, 500, 'Internal Server Error: ' + err.message);
  }
});

server.listen(PORT, () => {
  console.log(`===================================================`);
  console.log(`🎣 Fishing Supplies Inventory & Sales App running!`);
  console.log(`📍 Web Interface: http://localhost:${PORT}`);
  console.log(`===================================================`);
});
