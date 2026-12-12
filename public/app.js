/**
 * AquaTrack - Frontend Application Logic
 * Modern, Mobile-First, Touch-Optimized with Bilingual Support
 */

const i18nData = {
  en: {
    app_title: "AquaTrack",
    app_subtitle: "Fishing & Aquaculture Supplies",
    nav_dashboard: "Dashboard",
    nav_products: "Products",
    nav_sales: "New Sale",
    nav_stockin: "Stock In",
    nav_pending: "Pending & Udhaar",
    nav_reports: "Reports & Profit",
    dash_stock_items: "Total Stock Items",
    dash_stock_items_sub: "Units currently in shop",
    dash_sale_items: "Total Sale Items",
    dash_sale_items_sub: "Units sold to date",
    dash_pending_items: "Total Pending Items",
    dash_pending_items_sub: "Orders, udhaar & shipments",
    dash_stock_value: "Total Stock Valuation:",
    dash_sales_revenue: "Total Sales Revenue:",
    dash_udhaar_due: "Customer Udhaar / Due:",
    dash_low_stock_title: "⚠️ Low Stock Alert",
    dash_recent_sales: "Recent Sales Transactions",
    btn_view_all: "View All",
    quick_new_sale: "New Customer Sale",
    quick_stock_in: "Receive New Stock",
    products_title: "Product Management",
    products_subtitle: "Manage inventory, prices, minimum stock alerts and suppliers",
    btn_add_product: "Add New Product",
    ph_search_products: "Search product name or supplier...",
    cat_all: "All",
    cat_feed: "Fish Feed",
    cat_gear: "Fishing Gear",
    cat_pond: "Pond & Aquaculture",
    cat_other: "Other Supplies",
    stockin_title: "Stock Entry (Purchases)",
    stockin_subtitle: "Record incoming stock from suppliers; inventory increases automatically",
    lbl_date: "Date",
    lbl_product: "Select Product",
    opt_select_product: "-- Select Product --",
    lbl_quantity: "Quantity",
    lbl_unit_cost: "Purchase Cost Per Unit (₹)",
    lbl_supplier: "Supplier Name",
    lbl_total_cost: "Total Purchase Cost (₹)",
    lbl_notes: "Notes / Batch (Optional)",
    btn_add_to_stock: "Add Stock to Inventory",
    stockin_recent_history: "Recent Stock Receipts History",
    sales_title: "Sales Entry (Billing)",
    sales_subtitle: "Instant counter billing; validates stock & tracks cash and udhaar",
    lbl_sale_quantity: "Quantity to Sell",
    lbl_selling_price: "Selling Price Per Unit (₹)",
    lbl_customer_name: "Customer / Farmer Name",
    lbl_customer_phone: "Customer Mobile Number",
    lbl_total_bill: "Total Bill Amount:",
    lbl_payment_status: "Payment Status",
    pay_paid: "Full Paid",
    pay_paid_sub: "Cash / UPI / Online",
    pay_partial: "Partial Paid",
    pay_partial_sub: "Advance + Udhaar",
    pay_unpaid: "Full Udhaar",
    pay_unpaid_sub: "Zero advance",
    lbl_amount_paid: "Amount Paid Now (₹)",
    lbl_amount_due: "Balance Udhaar Due (₹)",
    lbl_due_date: "Expected Repayment Date",
    btn_complete_sale: "Confirm & Record Sale",
    sales_history_title: "Recent Sales Ledger",
    pending_title: "Pending Items & Udhaar Ledger",
    pending_subtitle: "Track undelivered customer orders, credit/udhaar balances, and supplier shipments",
    btn_new_pending: "Book Order / Pending Item",
    filter_all: "All Pending",
    filter_orders: "📦 Customer Orders",
    filter_udhaar: "💳 Customer Udhaar",
    filter_deliveries: "🚚 Supplier Deliveries",
    reports_title: "Sales & Profit Reports",
    reports_subtitle: "Daily, weekly, monthly sales insights, best sellers and profitability",
    btn_export_sales: "Sales CSV",
    btn_export_products: "Products CSV",
    btn_export_udhaar: "Udhaar CSV",
    period_today: "Today",
    period_week: "This Week",
    period_month: "This Month",
    period_all: "All Time",
    lbl_category: "Category:",
    rep_revenue: "Total Sales Revenue",
    rep_net_profit: "Estimated Net Profit",
    rep_cost: "Cost of Goods Sold",
    rep_cost_sub: "Based on purchase cost",
    rep_best_sellers_title: "🏆 Top Best-Selling Items",
    rep_profit_per_product_title: "📊 Profit & Margin Per Product",
    th_date: "Date",
    th_product: "Product",
    th_quantity: "Qty",
    th_customer: "Customer",
    th_supplier: "Supplier",
    th_unit_cost: "Cost/Unit",
    th_total_cost: "Total Cost",
    th_amount: "Total Amount",
    th_status: "Status",
    th_notes: "Notes",
    th_payment: "Payment Status",
    th_due: "Balance Due",
    th_rank: "Rank",
    th_category: "Category",
    th_quantity_sold: "Quantity Sold",
    th_revenue: "Total Revenue",
    th_cost: "Cost",
    th_profit: "Net Profit",
    th_margin: "Margin %",
    modal_add_product: "Add New Product",
    modal_edit_product: "Edit Product",
    lbl_product_name: "Product Name",
    lbl_unit: "Selling Unit",
    unit_kg: "kg (Kilogram)",
    unit_bag: "bag (20kg-50kg)",
    unit_piece: "piece (Item)",
    unit_packet: "packet (Pouch)",
    lbl_purchase_price: "Purchase Price (₹)",
    lbl_current_stock: "Current Stock Quantity",
    lbl_min_stock: "Minimum Stock Alert Level",
    lbl_supplier_name: "Supplier / Distributor Name",
    btn_cancel: "Cancel",
    btn_save_product: "Save Product",
    modal_new_pending: "Book Order / Pending Item",
    lbl_pending_type: "Item Type",
    type_customer_order: "📦 Customer Advance Order (not delivered yet)",
    type_customer_payment: "💳 Customer Pending Payment (Udhaar)",
    type_supplier_delivery: "🚚 Supplier Delivery (Incoming Stock)",
    lbl_title: "Title / Description",
    lbl_related_product: "Related Product (Optional)",
    lbl_phone: "Phone Number",
    lbl_total_amount: "Total Amount (₹)",
    btn_create_pending: "Save Pending Item"
  },
  hi: {
    app_title: "मत्स्य व्यापार",
    app_subtitle: "मछली चारा, गियर एवं तालाब सामग्री",
    nav_dashboard: "डैशबोर्ड",
    nav_products: "सामान सूची",
    nav_sales: "बिक्री पर्ची",
    nav_stockin: "स्टॉक आवक",
    nav_pending: "उधार व बकाया",
    nav_reports: "मुनाफा रिपोर्ट",
    dash_stock_items: "कुल उपलब्ध स्टॉक",
    dash_stock_items_sub: "दुकान में मौजूद कुल संख्या",
    dash_sale_items: "कुल बिक्री संख्या",
    dash_sale_items_sub: "अब तक बिका हुआ सामान",
    dash_pending_items: "कुल बकाया व ऑर्डर",
    dash_pending_items_sub: "ऑर्डर, उधार और सप्लायर आवक",
    dash_stock_value: "कुल स्टॉक का मूल्य:",
    dash_sales_revenue: "कुल बिक्री आय:",
    dash_udhaar_due: "ग्राहकों का बकाया उधार:",
    dash_low_stock_title: "⚠️ कम स्टॉक चेतावनी",
    dash_recent_sales: "हाल की बिक्री लेन-देन",
    btn_view_all: "सभी देखें",
    quick_new_sale: "नई ग्राहक बिक्री",
    quick_stock_in: "नया स्टॉक दर्ज करें",
    products_title: "उत्पाद प्रबंधन (सामान)",
    products_subtitle: "सामान, भाव, न्यूनतम स्टॉक चेतावनी और सप्लायर प्रबंधित करें",
    btn_add_product: "नया सामान जोड़ें",
    ph_search_products: "सामान या सप्लायर का नाम खोजें...",
    cat_all: "सभी",
    cat_feed: "मछली चारा (Feed)",
    cat_gear: "मछली पकड़ने का सामान (Gear)",
    cat_pond: "तालाब व जल सामग्री",
    cat_other: "अन्य जरूरी सामान",
    stockin_title: "स्टॉक आवक (खरीद)",
    stockin_subtitle: "सप्लायर से आया नया माल दर्ज करें; स्टॉक अपने आप बढ़ जाएगा",
    lbl_date: "दिनांक",
    lbl_product: "सामान चुनें",
    opt_select_product: "-- सामान चुनें --",
    lbl_quantity: "आवक मात्रा",
    lbl_unit_cost: "खरीद दर प्रति यूनिट (₹)",
    lbl_supplier: "सप्लायर का नाम",
    lbl_total_cost: "कुल खरीद मूल्य (₹)",
    lbl_notes: "बैच / विवरण (ऐच्छिक)",
    btn_add_to_stock: "स्टॉक में जोड़ें",
    stockin_recent_history: "हाल की खरीद (आवक) का इतिहास",
    sales_title: "बिक्री पर्ची (बिलिंग)",
    sales_subtitle: "त्वरित काउंटर बिलिंग; स्टॉक जांचें और नकद/उधार दर्ज करें",
    lbl_sale_quantity: "बेचने की मात्रा",
    lbl_selling_price: "बिक्री दर प्रति यूनिट (₹)",
    lbl_customer_name: "ग्राहक / किसान का नाम",
    lbl_customer_phone: "ग्राहक मोबाइल नंबर",
    lbl_total_bill: "कुल बिल राशि:",
    lbl_payment_status: "भुगतान की स्थिति",
    pay_paid: "पूरा नकद/UPI",
    pay_paid_sub: "पूरा भुगतान प्राप्त",
    pay_partial: "आंशिक भुगतान",
    pay_partial_sub: "एडवांस + शेष उधार",
    pay_unpaid: "पूरा उधार",
    pay_unpaid_sub: "शून्य एडवांस",
    lbl_amount_paid: "अभी प्राप्त राशि (₹)",
    lbl_amount_due: "शेष उधार राशि (₹)",
    lbl_due_date: "उधार वापसी की संभावित तिथि",
    btn_complete_sale: "बिक्री पक्की करें",
    sales_history_title: "हाल की बिक्री बहीखाता",
    pending_title: "उधार और बकाया खाता",
    pending_subtitle: "अवितरित ग्राहक ऑर्डर, उधारी खाता और सप्लायर डिलीवरी",
    btn_new_pending: "नया ऑर्डर/उधार जोड़ें",
    filter_all: "सभी बकाया",
    filter_orders: "📦 ग्राहक ऑर्डर",
    filter_udhaar: "💳 ग्राहक उधारी",
    filter_deliveries: "🚚 सप्लायर आवक",
    reports_title: "बिक्री और मुनाफा रिपोर्ट",
    reports_subtitle: "दैनिक, साप्ताहिक, मासिक बिक्री एवं मुनाफे का विश्लेषण",
    btn_export_sales: "बिक्री CSV",
    btn_export_products: "सामान CSV",
    btn_export_udhaar: "उधार CSV",
    period_today: "आज",
    period_week: "इस सप्ताह",
    period_month: "इस महीने",
    period_all: "शुरू से अब तक",
    lbl_category: "श्रेणी:",
    rep_revenue: "कुल बिक्री आय",
    rep_net_profit: "अनुमानित शुद्ध मुनाफा",
    rep_cost: "माल की लागत",
    rep_cost_sub: "खरीद दर अनुसार",
    rep_best_sellers_title: "🏆 सबसे ज्यादा बिकने वाले सामान",
    rep_profit_per_product_title: "📊 प्रत्येक सामान का मुनाफा व मार्जिन",
    th_date: "दिनांक",
    th_product: "सामान का नाम",
    th_quantity: "मात्रा",
    th_customer: "ग्राहक",
    th_supplier: "सप्लायर",
    th_unit_cost: "खरीद दर",
    th_total_cost: "कुल लागत",
    th_amount: "कुल राशि",
    th_status: "स्थिति",
    th_notes: "विवरण",
    th_payment: "भुगतान स्थिति",
    th_due: "उधार बकाया",
    th_rank: "क्रमांक",
    th_category: "श्रेणी",
    th_quantity_sold: "बिक्री मात्रा",
    th_revenue: "बिक्री राशि",
    th_cost: "लागत",
    th_profit: "शुद्ध मुनाफा",
    th_margin: "मार्जिन %",
    modal_add_product: "नया सामान जोड़ें",
    modal_edit_product: "सामान का विवरण बदलें",
    lbl_product_name: "सामान का नाम",
    lbl_unit: "माप की इकाई",
    unit_kg: "किलोग्राम (kg)",
    unit_bag: "बोरी/बैग (bag)",
    unit_piece: "नग/पीस (piece)",
    unit_packet: "पैकेट (packet)",
    lbl_purchase_price: "खरीद मूल्य (₹)",
    lbl_current_stock: "वर्तमान स्टॉक मात्रा",
    lbl_min_stock: "कम से कम चेतावनी स्तर",
    lbl_supplier_name: "सप्लायर / कंपनी का नाम",
    btn_cancel: "रद्द करें",
    btn_save_product: "सामान सहेजें",
    modal_new_pending: "नया ऑर्डर / उधार जोड़ें",
    lbl_pending_type: "प्रकार चुनें",
    type_customer_order: "📦 ग्राहक अग्रिम ऑर्डर (डिलीवरी बाकी)",
    type_customer_payment: "💳 ग्राहक बकाया (उधारी)",
    type_supplier_delivery: "🚚 सप्लायर से आने वाला माल",
    lbl_title: "शीर्षक / विवरण",
    lbl_related_product: "संबंधित सामान (ऐच्छिक)",
    lbl_phone: "मोबाइल नंबर",
    lbl_total_amount: "कुल राशि (₹)",
    btn_create_pending: "बकाया आइटम सहेजें"
  },
  bilingual: {
    app_title: "AquaTrack (मत्स्य व्यापार)",
    app_subtitle: "Fishing & Aquaculture Supplies / मछली चारा व सामग्री",
    nav_dashboard: "Dashboard (डैशबोर्ड)",
    nav_products: "Products (सामान)",
    nav_sales: "New Sale (बिक्री)",
    nav_stockin: "Stock In (आवक)",
    nav_pending: "Pending (उधार/बकाया)",
    nav_reports: "Reports (रिपोर्ट्स)",
    dash_stock_items: "Total Stock (उपलब्ध स्टॉक)",
    dash_stock_items_sub: "Available quantity in shop",
    dash_sale_items: "Total Sold (कुल बिक्री)",
    dash_sale_items_sub: "Quantity sold to date",
    dash_pending_items: "Pending (बकाया व ऑर्डर)",
    dash_pending_items_sub: "Orders, udhaar & shipments",
    dash_stock_value: "Total Stock Value / स्टॉक मूल्य:",
    dash_sales_revenue: "Sales Revenue / बिक्री आय:",
    dash_udhaar_due: "Customer Udhaar / बकाया:",
    dash_low_stock_title: "⚠️ Low Stock Alert (कम स्टॉक चेतावनी)",
    dash_recent_sales: "Recent Sales / हाल की बिक्री",
    btn_view_all: "View All / सभी देखें",
    quick_new_sale: "New Sale / नई बिक्री",
    quick_stock_in: "Stock In / स्टॉक आवक",
    products_title: "Product Management (सामान सूची)",
    products_subtitle: "Manage inventory, prices, alerts and suppliers",
    btn_add_product: "Add Product (नया सामान)",
    ph_search_products: "Search product / सप्लायर खोजें...",
    cat_all: "All (सभी)",
    cat_feed: "Fish Feed (चारा)",
    cat_gear: "Fishing Gear (गियर)",
    cat_pond: "Pond & Aqua (तालाब)",
    cat_other: "Other (अन्य)",
    stockin_title: "Stock Entry / आवक (खरीद)",
    stockin_subtitle: "Record supplier purchases; stock increases automatically",
    lbl_date: "Date / दिनांक",
    lbl_product: "Select Product / सामान चुनें",
    opt_select_product: "-- Select Product / सामान चुनें --",
    lbl_quantity: "Quantity / मात्रा",
    lbl_unit_cost: "Purchase Cost (₹) / खरीद दर",
    lbl_supplier: "Supplier / सप्लायर",
    lbl_total_cost: "Total Cost / कुल खरीद मूल्य (₹)",
    lbl_notes: "Notes / विवरण (Optional)",
    btn_add_to_stock: "Add Stock to Inventory (स्टॉक जोड़ें)",
    stockin_recent_history: "Recent Receipts / खरीद इतिहास",
    sales_title: "Sales Entry / बिक्री पर्ची (बिल)",
    sales_subtitle: "Counter billing with live stock check & udhaar tracking",
    lbl_sale_quantity: "Sale Quantity / बेचने की मात्रा",
    lbl_selling_price: "Selling Price (₹) / बिक्री दर",
    lbl_customer_name: "Customer Name / ग्राहक का नाम",
    lbl_customer_phone: "Customer Mobile / मोबाइल नंबर",
    lbl_total_bill: "Total Bill Amount / कुल बिल राशि:",
    lbl_payment_status: "Payment Status / भुगतान स्थिति",
    pay_paid: "Paid (नकद)",
    pay_paid_sub: "पूरा नकद/UPI",
    pay_partial: "Partial (आधा)",
    pay_partial_sub: "एडवांस + उधार",
    pay_unpaid: "Udhaar (उधार)",
    pay_unpaid_sub: "पूरा उधार",
    lbl_amount_paid: "Amount Paid (₹) / नकद प्राप्त",
    lbl_amount_due: "Balance Due (₹) / बकाया उधार",
    lbl_due_date: "Due Date / वापसी तिथि",
    btn_complete_sale: "Confirm Sale (बिक्री दर्ज करें)",
    sales_history_title: "Recent Sales / बिक्री बहीखाता",
    pending_title: "Pending & Udhaar / उधार और बकाया खाता",
    pending_subtitle: "Customer orders, udhaar balances, and supplier shipments",
    btn_new_pending: "Book Order / नया उधार",
    filter_all: "All (सभी)",
    filter_orders: "📦 Orders (ग्राहक ऑर्डर)",
    filter_udhaar: "💳 Udhaar (उधार बकाया)",
    filter_deliveries: "🚚 Deliveries (आवक माल)",
    reports_title: "Reports & Profit / रिपोर्ट व मुनाफा",
    reports_subtitle: "Daily, weekly, monthly sales & net profit breakdown",
    btn_export_sales: "Sales CSV",
    btn_export_products: "Products CSV",
    btn_export_udhaar: "Udhaar CSV",
    period_today: "Today (आज)",
    period_week: "Week (सप्ताह)",
    period_month: "Month (महीने)",
    period_all: "All Time (सभी)",
    lbl_category: "Category / श्रेणी:",
    rep_revenue: "Sales Revenue (बिक्री आय)",
    rep_net_profit: "Net Profit (शुद्ध मुनाफा)",
    rep_cost: "Goods Cost (खरीद लागत)",
    rep_cost_sub: "Based on purchase cost",
    rep_best_sellers_title: "🏆 Top Best-Sellers (ज्यादा बिकने वाले सामान)",
    rep_profit_per_product_title: "📊 Profit & Margin / सामान का मुनाफा",
    th_date: "Date / दिनांक",
    th_product: "Product / सामान",
    th_quantity: "Qty / मात्रा",
    th_customer: "Customer / ग्राहक",
    th_supplier: "Supplier / सप्लायर",
    th_unit_cost: "Cost/Unit / दर",
    th_total_cost: "Total / कुल",
    th_amount: "Total / कुल राशि",
    th_status: "Status / स्थिति",
    th_notes: "Notes / विवरण",
    th_payment: "Payment / भुगतान",
    th_due: "Due / उधार",
    th_rank: "#",
    th_category: "Category / श्रेणी",
    th_quantity_sold: "Sold / बिक्री",
    th_revenue: "Revenue / आय",
    th_cost: "Cost / लागत",
    th_profit: "Profit / मुनाफा",
    th_margin: "Margin %",
    modal_add_product: "Add Product (नया सामान)",
    modal_edit_product: "Edit Product (सामान बदलें)",
    lbl_product_name: "Product Name / सामान का नाम",
    lbl_unit: "Unit / माप की इकाई",
    unit_kg: "kg (Kilogram)",
    unit_bag: "bag (बोरी / बैग)",
    unit_piece: "piece (नग / पीस)",
    unit_packet: "packet (पैकेट)",
    lbl_purchase_price: "Purchase Price / खरीद दर (₹)",
    lbl_current_stock: "Current Stock / वर्तमान स्टॉक",
    lbl_min_stock: "Min Stock Alert / चेतावनी स्तर",
    lbl_supplier_name: "Supplier / सप्लायर",
    btn_cancel: "Cancel / रद्द",
    btn_save_product: "Save Product / सहेजें",
    modal_new_pending: "Book Order / नया बकाया दर्ज करें",
    lbl_pending_type: "Type / प्रकार",
    type_customer_order: "📦 Customer Order (डिलीवरी बाकी)",
    type_customer_payment: "💳 Customer Udhaar (उधारी)",
    type_supplier_delivery: "🚚 Supplier Delivery (आवक माल)",
    lbl_title: "Title / विवरण",
    lbl_related_product: "Related Product (संबंधित सामान)",
    lbl_phone: "Mobile / मोबाइल",
    lbl_total_amount: "Total Amount / कुल राशि (₹)",
    btn_create_pending: "Save Item / सहेजें"
  }
};

class AquaTrackApp {
  constructor() {
    this.currentLang = localStorage.getItem('aquatrack_lang') || 'bilingual';
    this.currentView = 'dashboard';
    this.products = [];
    this.productFilter = { search: '', category: 'All' };
    this.pendingFilter = 'all';
    this.reportPeriod = 'all';

    this.init();
  }

  async init() {
    this.setupEventListeners();
    this.applyLanguage(this.currentLang);
    this.setDefaultDates();

    // Initial load
    await this.loadProducts();
    await this.loadDashboard();
  }

  setupEventListeners() {
    // Language Switcher Buttons
    document.querySelectorAll('.lang-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const lang = e.currentTarget.dataset.lang;
        this.setLanguage(lang);
      });
    });

    // Navigation Tabs (Desktop & Mobile)
    const handleNav = (target) => {
      this.navigate(target);
    };

    document.querySelectorAll('.desktop-nav .nav-tab').forEach(btn => {
      btn.addEventListener('click', () => handleNav(btn.dataset.target));
    });

    document.querySelectorAll('.mobile-nav .mobile-nav-btn').forEach(btn => {
      btn.addEventListener('click', () => handleNav(btn.dataset.target));
    });

    // Product Category Pills
    document.querySelectorAll('#product-cat-pills .pill-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        document.querySelectorAll('#product-cat-pills .pill-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        this.productFilter.category = btn.dataset.cat;
        this.renderProductList();
      });
    });
  }

  setDefaultDates() {
    const today = new Date().toISOString().split('T')[0];
    const saleDate = document.getElementById('sale-date');
    const stockinDate = document.getElementById('stockin-date');
    if (saleDate) saleDate.value = today;
    if (stockinDate) stockinDate.value = today;
  }

  // =========================================================================
  // Internationalization (i18n)
  // =========================================================================
  setLanguage(lang) {
    this.currentLang = lang;
    localStorage.setItem('aquatrack_lang', lang);

    document.querySelectorAll('.lang-btn').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.lang === lang);
    });

    this.applyLanguage(lang);
  }

  applyLanguage(lang) {
    const dict = i18nData[lang] || i18nData.bilingual;

    // Apply text content
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.dataset.i18n;
      if (dict[key]) {
        el.textContent = dict[key];
      }
    });

    // Apply placeholders
    document.querySelectorAll('[data-i18n-ph]').forEach(el => {
      const key = el.dataset.i18nPh;
      if (dict[key]) {
        el.placeholder = dict[key];
      }
    });
  }

  t(key) {
    const dict = i18nData[this.currentLang] || i18nData.bilingual;
    return dict[key] || key;
  }

  // =========================================================================
  // Navigation
  // =========================================================================
  navigate(viewName) {
    this.currentView = viewName;

    // Update Desktop Nav
    document.querySelectorAll('.desktop-nav .nav-tab').forEach(tab => {
      tab.classList.toggle('active', tab.dataset.target === viewName);
    });

    // Update Mobile Nav
    document.querySelectorAll('.mobile-nav .mobile-nav-btn').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.target === viewName);
    });

    // Toggle Section
    document.querySelectorAll('.view-section').forEach(sec => {
      sec.classList.remove('active');
    });

    const targetSection = document.getElementById(`view-${viewName}`);
    if (targetSection) {
      targetSection.classList.add('active');
    }

    // Scroll to top
    window.scrollTo({ top: 0, behavior: 'smooth' });

    // Refresh view-specific data
    if (viewName === 'dashboard') {
      this.loadDashboard();
    } else if (viewName === 'products') {
      this.loadProducts();
    } else if (viewName === 'sales') {
      this.populateProductDropdowns();
      this.loadSalesHistory();
    } else if (viewName === 'stockin') {
      this.populateProductDropdowns();
      this.loadStockInHistory();
    } else if (viewName === 'pending') {
      this.loadPendingItems();
    } else if (viewName === 'reports') {
      this.loadReports();
    }
  }

  // =========================================================================
  // Currency & Utility Helpers
  // =========================================================================
  formatINR(val) {
    const num = Number(val) || 0;
    return '₹' + num.toLocaleString('en-IN', { maximumFractionDigits: 2 });
  }

  showToast(message, type = 'info') {
    const container = document.getElementById('toast-container');
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    const icon = type === 'success' ? '✅' : type === 'error' ? '❌' : 'ℹ️';
    toast.innerHTML = `<span>${icon}</span> <span>${message}</span>`;
    container.appendChild(toast);

    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transition = 'opacity 0.3s ease';
      setTimeout(() => toast.remove(), 300);
    }, 3500);
  }

  // =========================================================================
  // DASHBOARD
  // =========================================================================
  async loadDashboard() {
    try {
      const res = await fetch('/api/dashboard');
      if (!res.ok) throw new Error('Failed to load dashboard metrics');
      const data = await res.json();

      // Top 3 Main Totals
      document.getElementById('dash-total-stock-qty').textContent = Number(data.totals.total_stock_items).toLocaleString('en-IN');
      document.getElementById('dash-total-sale-qty').textContent = Number(data.totals.total_sale_items).toLocaleString('en-IN');
      document.getElementById('dash-total-pending-count').textContent = Number(data.totals.total_pending_items).toLocaleString('en-IN');

      // Financials
      document.getElementById('dash-total-stock-val').textContent = this.formatINR(data.totals.total_stock_value);
      document.getElementById('dash-total-sales-rev').textContent = this.formatINR(data.totals.total_sales_revenue);
      document.getElementById('dash-total-udhaar').textContent = this.formatINR(data.totals.total_udhaar_due);

      // Low Stock Alert Box
      const lowStockBox = document.getElementById('low-stock-container');
      const lowStockList = document.getElementById('low-stock-list');
      const lowStockCountBadge = document.getElementById('low-stock-badge-count');

      if (data.low_stock_products && data.low_stock_products.length > 0) {
        lowStockBox.style.display = 'block';
        lowStockCountBadge.textContent = `${data.low_stock_products.length} ${this.t('dash_stock_items')}`;

        lowStockList.innerHTML = data.low_stock_products.map(p => `
          <div class="low-stock-item">
            <div>
              <div class="low-stock-name">${p.name}</div>
              <div class="low-stock-counts">
                Available: ${p.stock_quantity} ${p.unit} (Min: ${p.min_stock_level} ${p.unit})
              </div>
            </div>
            <button type="button" class="btn btn-warning btn-sm" onclick="app.quickRestock(${p.id})">
              📥 Restock
            </button>
          </div>
        `).join('');
      } else {
        lowStockBox.style.display = 'none';
      }

      // Recent Sales Table
      const recentTbody = document.getElementById('dash-recent-sales-tbody');
      if (data.recent_sales && data.recent_sales.length > 0) {
        recentTbody.innerHTML = data.recent_sales.map(s => {
          const badgeClass = s.payment_status === 'paid' ? 'badge-success' : s.payment_status === 'partial' ? 'badge-warning' : 'badge-danger';
          const badgeText = s.payment_status === 'paid' ? 'Paid' : s.payment_status === 'partial' ? `Partial (Due: ₹${s.amount_due})` : 'Udhaar';

          return `
            <tr>
              <td>${s.date}</td>
              <td><strong>${s.product_name || 'Item'}</strong></td>
              <td>${s.quantity} ${s.unit || ''}</td>
              <td>${s.customer_name}</td>
              <td><strong>${this.formatINR(s.total_amount)}</strong></td>
              <td><span class="badge ${badgeClass}">${badgeText}</span></td>
            </tr>
          `;
        }).join('');
      } else {
        recentTbody.innerHTML = `<tr><td colspan="6" style="text-align: center; color: var(--text-muted); padding: 20px;">No sales recorded yet</td></tr>`;
      }

    } catch (err) {
      console.error(err);
      this.showToast('Error loading dashboard: ' + err.message, 'error');
    }
  }

  quickRestock(productId) {
    this.navigate('stockin');
    setTimeout(() => {
      const select = document.getElementById('stockin-product');
      if (select) {
        select.value = productId;
        this.onStockInProductChange();
        document.getElementById('stockin-qty').focus();
      }
    }, 150);
  }

  // =========================================================================
  // PRODUCT MANAGEMENT
  // =========================================================================
  async loadProducts() {
    try {
      const res = await fetch('/api/products');
      if (!res.ok) throw new Error('Failed to load products');
      this.products = await res.json();
      this.renderProductList();
      this.populateProductDropdowns();
    } catch (err) {
      console.error(err);
      this.showToast('Error fetching products', 'error');
    }
  }

  filterProducts() {
    const search = (document.getElementById('product-search').value || '').toLowerCase().trim();
    this.productFilter.search = search;
    this.renderProductList();
  }

  renderProductList() {
    const grid = document.getElementById('products-list-grid');
    if (!grid) return;

    let filtered = this.products;

    if (this.productFilter.category && this.productFilter.category !== 'All') {
      filtered = filtered.filter(p => p.category === this.productFilter.category);
    }

    if (this.productFilter.search) {
      filtered = filtered.filter(p => 
        p.name.toLowerCase().includes(this.productFilter.search) ||
        (p.supplier_name && p.supplier_name.toLowerCase().includes(this.productFilter.search))
      );
    }

    if (filtered.length === 0) {
      grid.innerHTML = `
        <div style="grid-column: 1/-1; text-align: center; padding: 40px; background: #fff; border-radius: var(--radius-md); border: 1px dashed var(--border);">
          <div style="font-size: 40px; margin-bottom: 10px;">📦</div>
          <div style="font-size: 1.1rem; font-weight: 700;">No products found</div>
          <div style="color: var(--text-muted); margin-bottom: 16px;">Try adjusting your search or category filter</div>
          <button type="button" class="btn btn-primary" onclick="app.openProductModal()">Add New Product</button>
        </div>
      `;
      return;
    }

    grid.innerHTML = filtered.map(p => {
      const isLowStock = p.stock_quantity <= p.min_stock_level;
      const isOutOfStock = p.stock_quantity <= 0;
      const stockBadgeClass = isOutOfStock ? 'badge-danger' : isLowStock ? 'badge-warning' : 'badge-success';
      const stockBadgeText = isOutOfStock ? 'Out of Stock' : isLowStock ? 'Low Stock' : 'In Stock';
      const margin = p.selling_price > 0 ? Math.round(((p.selling_price - p.purchase_price) / p.selling_price) * 100) : 0;

      return `
        <div class="product-card">
          <div>
            <div class="product-card-header">
              <div>
                <h4 class="product-name">${p.name}</h4>
                <span class="product-category">${p.category}</span>
              </div>
              <span class="badge ${stockBadgeClass}">${stockBadgeText}</span>
            </div>

            <div class="product-pricing-box" style="margin-top: 12px;">
              <div class="price-item">
                <span>Purchase Cost</span>
                <strong>${this.formatINR(p.purchase_price)}</strong> / ${p.unit}
              </div>
              <div class="price-item">
                <span>Selling Price</span>
                <strong>${this.formatINR(p.selling_price)}</strong> / ${p.unit}
              </div>
            </div>

            <div class="product-stock-bar" style="margin-top: 10px;">
              <div>
                <span style="font-size: 0.8rem; color: var(--text-muted);">Current Available:</span>
                <div class="stock-value-large" style="color: ${isLowStock ? '#b45309' : '#0369a1'};">
                  ${p.stock_quantity} ${p.unit}
                </div>
              </div>
              <div style="text-align: right;">
                <span style="font-size: 0.78rem; color: var(--text-muted);">Min Alert Level:</span>
                <div style="font-size: 0.95rem; font-weight: 600;">${p.min_stock_level} ${p.unit}</div>
              </div>
            </div>

            ${p.supplier_name ? `
              <div style="font-size: 0.82rem; color: var(--text-muted); margin-top: 6px;">
                🏢 Supplier: <strong>${p.supplier_name}</strong>
              </div>
            ` : ''}
          </div>

          <div class="product-actions">
            <button type="button" class="btn btn-secondary btn-sm" onclick="app.editProduct(${p.id})">
              ✏️ Edit
            </button>
            <button type="button" class="btn btn-secondary btn-sm" onclick="app.quickRestock(${p.id})">
              📥 Stock In
            </button>
            <button type="button" class="btn btn-danger btn-sm" style="flex: 0.5;" onclick="app.confirmDeleteProduct(${p.id}, '${p.name.replace(/'/g, "\\'")}')">
              🗑️
            </button>
          </div>
        </div>
      `;
    }).join('');
  }

  openProductModal(product = null) {
    const modal = document.getElementById('modal-product');
    const form = document.getElementById('form-product');
    const title = document.getElementById('modal-product-title');

    form.reset();
    if (product) {
      title.textContent = this.t('modal_edit_product');
      document.getElementById('prod-id').value = product.id;
      document.getElementById('prod-name').value = product.name;
      document.getElementById('prod-category').value = product.category;
      document.getElementById('prod-unit').value = product.unit;
      document.getElementById('prod-buy-price').value = product.purchase_price;
      document.getElementById('prod-sell-price').value = product.selling_price;
      document.getElementById('prod-stock').value = product.stock_quantity;
      document.getElementById('prod-min-stock').value = product.min_stock_level;
      document.getElementById('prod-supplier').value = product.supplier_name || '';
    } else {
      title.textContent = this.t('modal_add_product');
      document.getElementById('prod-id').value = '';
      document.getElementById('prod-stock').value = '0';
      document.getElementById('prod-min-stock').value = '5';
    }

    modal.classList.add('active');
  }

  closeProductModal() {
    document.getElementById('modal-product').classList.remove('active');
  }

  editProduct(id) {
    const product = this.products.find(p => p.id === id);
    if (product) {
      this.openProductModal(product);
    }
  }

  async handleProductSubmit(e) {
    e.preventDefault();
    const id = document.getElementById('prod-id').value;
    const data = {
      name: document.getElementById('prod-name').value.trim(),
      category: document.getElementById('prod-category').value,
      unit: document.getElementById('prod-unit').value,
      purchase_price: Number(document.getElementById('prod-buy-price').value),
      selling_price: Number(document.getElementById('prod-sell-price').value),
      stock_quantity: Number(document.getElementById('prod-stock').value),
      min_stock_level: Number(document.getElementById('prod-min-stock').value),
      supplier_name: document.getElementById('prod-supplier').value.trim()
    };

    try {
      const url = id ? `/api/products/${id}` : '/api/products';
      const method = id ? 'PUT' : 'POST';

      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
      });

      if (!res.ok) {
        const errData = await res.json();
        throw new Error(errData.error || 'Failed to save product');
      }

      this.closeProductModal();
      this.showToast(id ? 'Product updated successfully' : 'Product added successfully', 'success');
      await this.loadProducts();
      await this.loadDashboard();
    } catch (err) {
      console.error(err);
      this.showToast(err.message, 'error');
    }
  }

  async confirmDeleteProduct(id, name) {
    if (confirm(`Are you sure you want to delete "${name}"? This action cannot be undone.`)) {
      try {
        const res = await fetch(`/api/products/${id}`, { method: 'DELETE' });
        if (!res.ok) throw new Error('Failed to delete product');
        this.showToast('Product deleted', 'success');
        await this.loadProducts();
        await this.loadDashboard();
      } catch (err) {
        console.error(err);
        this.showToast(err.message, 'error');
      }
    }
  }

  populateProductDropdowns() {
    const saleSelect = document.getElementById('sale-product');
    const stockinSelect = document.getElementById('stockin-product');
    const pendingSelect = document.getElementById('pending-product');

    const optionsHtml = [
      `<option value="">${this.t('opt_select_product')}</option>`,
      ...this.products.map(p => `
        <option value="${p.id}" data-price="${p.selling_price}" data-cost="${p.purchase_price}" data-stock="${p.stock_quantity}" data-unit="${p.unit}" data-supplier="${p.supplier_name || ''}">
          ${p.name} [Stock: ${p.stock_quantity} ${p.unit}]
        </option>
      `)
    ].join('');

    if (saleSelect) {
      const curr = saleSelect.value;
      saleSelect.innerHTML = optionsHtml;
      if (curr) saleSelect.value = curr;
    }

    if (stockinSelect) {
      const curr = stockinSelect.value;
      stockinSelect.innerHTML = optionsHtml;
      if (curr) stockinSelect.value = curr;
    }

    if (pendingSelect) {
      pendingSelect.innerHTML = optionsHtml;
    }
  }

  // =========================================================================
  // STOCK IN (PURCHASES)
  // =========================================================================
  onStockInProductChange() {
    const select = document.getElementById('stockin-product');
    const opt = select.options[select.selectedIndex];
    if (!opt || !opt.value) return;

    const unit = opt.dataset.unit || 'unit';
    const cost = opt.dataset.cost || 0;
    const supplier = opt.dataset.supplier || '';

    document.getElementById('stockin-unit-helper').textContent = unit;
    document.getElementById('stockin-cost').value = cost;
    if (supplier) {
      document.getElementById('stockin-supplier').value = supplier;
    }

    this.calcStockInTotal();
  }

  calcStockInTotal() {
    const qty = Number(document.getElementById('stockin-qty').value) || 0;
    const cost = Number(document.getElementById('stockin-cost').value) || 0;
    const total = qty * cost;
    document.getElementById('stockin-total').value = total > 0 ? total : '';
  }

  async handleStockInSubmit(e) {
    e.preventDefault();
    const productId = document.getElementById('stockin-product').value;
    const qty = Number(document.getElementById('stockin-qty').value);
    const unitCost = Number(document.getElementById('stockin-cost').value);
    const supplier = document.getElementById('stockin-supplier').value.trim();
    const date = document.getElementById('stockin-date').value;
    const notes = document.getElementById('stockin-notes').value.trim();

    if (!productId || qty <= 0) {
      this.showToast('Please select a product and enter a valid quantity', 'error');
      return;
    }

    try {
      const res = await fetch('/api/purchases', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          product_id: productId,
          quantity: qty,
          unit_cost: unitCost,
          supplier,
          date,
          notes
        })
      });

      if (!res.ok) {
        const err = await res.json();
        throw new Error(err.error || 'Failed to record stock entry');
      }

      const result = await res.json();
      this.showToast(`Stock updated! New stock for ${result.product_name}: ${result.new_stock}`, 'success');

      // Reset form and refresh
      document.getElementById('form-stockin').reset();
      this.setDefaultDates();
      document.getElementById('stockin-total').value = '';

      await this.loadProducts();
      await this.loadDashboard();
      this.loadStockInHistory();
    } catch (err) {
      console.error(err);
      this.showToast(err.message, 'error');
    }
  }

  async loadStockInHistory() {
    try {
      const res = await fetch('/api/purchases?limit=25');
      if (!res.ok) return;
      const purchases = await res.json();

      const tbody = document.getElementById('stockin-history-tbody');
      if (!tbody) return;

      if (purchases.length === 0) {
        tbody.innerHTML = `<tr><td colspan="7" style="text-align: center; color: var(--text-muted); padding: 20px;">No purchases recorded yet</td></tr>`;
        return;
      }

      tbody.innerHTML = purchases.map(pu => `
        <tr>
          <td>${pu.date}</td>
          <td><strong>${pu.product_name}</strong></td>
          <td>${pu.quantity} ${pu.unit || ''}</td>
          <td>${pu.supplier || '-'}</td>
          <td>${this.formatINR(pu.unit_cost)}</td>
          <td><strong>${this.formatINR(pu.total_cost)}</strong></td>
          <td><small>${pu.notes || '-'}</small></td>
        </tr>
      `).join('');
    } catch (err) {
      console.error(err);
    }
  }

  // =========================================================================
  // SALES ENTRY (BILLING)
  // =========================================================================
  onSaleProductChange() {
    const select = document.getElementById('sale-product');
    const badge = document.getElementById('sale-stock-live-badge');
    const opt = select.options[select.selectedIndex];

    if (!opt || !opt.value) {
      badge.textContent = 'Select an item';
      badge.className = 'badge badge-info';
      document.getElementById('sale-price').value = '';
      this.validateAndCalcSale();
      return;
    }

    const price = opt.dataset.price || 0;
    const stock = Number(opt.dataset.stock) || 0;
    const unit = opt.dataset.unit || 'unit';

    document.getElementById('sale-price').value = price;
    document.getElementById('sale-unit-helper').textContent = unit;

    badge.textContent = `Stock Available: ${stock} ${unit}`;
    badge.className = stock <= 0 ? 'badge badge-danger' : stock <= 5 ? 'badge badge-warning' : 'badge badge-success';

    this.validateAndCalcSale();
  }

  validateAndCalcSale() {
    const select = document.getElementById('sale-product');
    const qtyInput = document.getElementById('sale-qty');
    const priceInput = document.getElementById('sale-price');
    const totalDisplay = document.getElementById('sale-total-bill-display');
    const warningBox = document.getElementById('sale-stock-warning');
    const warningMsg = document.getElementById('sale-stock-warning-msg');
    const submitBtn = document.getElementById('sale-submit-btn');

    const opt = select.options[select.selectedIndex];
    const availableStock = opt && opt.value ? Number(opt.dataset.stock) || 0 : 0;
    const unit = opt && opt.value ? (opt.dataset.unit || 'unit') : '';

    const qty = Number(qtyInput.value) || 0;
    const price = Number(priceInput.value) || 0;
    const total = qty * price;

    totalDisplay.textContent = this.formatINR(total);

    // REAL-TIME STOCK VALIDATION
    if (opt && opt.value && qty > availableStock) {
      qtyInput.classList.add('is-invalid');
      warningMsg.textContent = `⚠️ Cannot sell ${qty} ${unit}! Only ${availableStock} ${unit} available in stock.`;
      warningBox.classList.add('visible');
      submitBtn.disabled = true;
    } else {
      qtyInput.classList.remove('is-invalid');
      warningBox.classList.remove('visible');
      submitBtn.disabled = false;
    }

    this.calcAmountDue();
  }

  onPaymentStatusChange() {
    const status = document.querySelector('input[name="payment_status"]:checked').value;
    const partialFields = document.getElementById('sale-partial-fields');
    const dueDateField = document.getElementById('sale-due-date-field');

    if (status === 'partial') {
      partialFields.style.display = 'grid';
      dueDateField.style.display = 'block';
      this.calcAmountDue();
    } else if (status === 'unpaid') {
      partialFields.style.display = 'none';
      dueDateField.style.display = 'block';
      this.calcAmountDue();
    } else {
      // Full Paid
      partialFields.style.display = 'none';
      dueDateField.style.display = 'none';
      this.calcAmountDue();
    }
  }

  calcAmountDue() {
    const status = document.querySelector('input[name="payment_status"]:checked').value;
    const qty = Number(document.getElementById('sale-qty').value) || 0;
    const price = Number(document.getElementById('sale-price').value) || 0;
    const total = qty * price;

    const paidInput = document.getElementById('sale-amount-paid');
    const dueInput = document.getElementById('sale-amount-due');

    if (status === 'paid') {
      paidInput.value = total;
      dueInput.value = 0;
    } else if (status === 'unpaid') {
      paidInput.value = 0;
      dueInput.value = total;
    } else if (status === 'partial') {
      const paid = Number(paidInput.value) || 0;
      const due = Math.max(0, total - paid);
      dueInput.value = due;
    }
  }

  async handleSaleSubmit(e) {
    e.preventDefault();
    const productId = document.getElementById('sale-product').value;
    const qty = Number(document.getElementById('sale-qty').value);
    const sellingPrice = Number(document.getElementById('sale-price').value);
    const customerName = document.getElementById('sale-customer').value.trim();
    const customerPhone = document.getElementById('sale-phone').value.trim();
    const paymentStatus = document.querySelector('input[name="payment_status"]:checked').value;
    const date = document.getElementById('sale-date').value;
    const dueDate = document.getElementById('sale-due-date').value;

    const totalAmount = qty * sellingPrice;
    let amountPaid = totalAmount;
    if (paymentStatus === 'unpaid') amountPaid = 0;
    if (paymentStatus === 'partial') amountPaid = Number(document.getElementById('sale-amount-paid').value) || 0;

    if (!productId || qty <= 0) {
      this.showToast('Please select a product and enter a valid quantity', 'error');
      return;
    }

    try {
      const res = await fetch('/api/sales', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          product_id: productId,
          quantity: qty,
          selling_price: sellingPrice,
          total_amount: totalAmount,
          customer_name: customerName,
          customer_phone: customerPhone,
          payment_status: paymentStatus,
          amount_paid: amountPaid,
          due_date: dueDate,
          date
        })
      });

      if (!res.ok) {
        const err = await res.json();
        throw new Error(err.error || 'Sale failed');
      }

      const result = await res.json();
      this.showToast(`Sale recorded! Bill: ₹${result.total_amount}. Stock left: ${result.remaining_stock}`, 'success');

      // Reset form
      document.getElementById('form-sale').reset();
      this.setDefaultDates();
      document.getElementById('sale-total-bill-display').textContent = '₹0';
      this.onPaymentStatusChange();
      document.getElementById('sale-stock-live-badge').textContent = 'Select an item';
      document.getElementById('sale-stock-live-badge').className = 'badge badge-info';

      await this.loadProducts();
      await this.loadDashboard();
      this.loadSalesHistory();
    } catch (err) {
      console.error(err);
      this.showToast(err.message, 'error');
    }
  }

  async loadSalesHistory() {
    try {
      const res = await fetch('/api/sales?limit=25');
      if (!res.ok) return;
      const sales = await res.json();

      const tbody = document.getElementById('sales-history-tbody');
      if (!tbody) return;

      if (sales.length === 0) {
        tbody.innerHTML = `<tr><td colspan="7" style="text-align: center; color: var(--text-muted); padding: 20px;">No sales recorded yet</td></tr>`;
        return;
      }

      tbody.innerHTML = sales.map(s => {
        const badgeClass = s.payment_status === 'paid' ? 'badge-success' : s.payment_status === 'partial' ? 'badge-warning' : 'badge-danger';
        const badgeText = s.payment_status === 'paid' ? 'Paid' : s.payment_status === 'partial' ? 'Partial' : 'Udhaar';

        return `
          <tr>
            <td>${s.date}</td>
            <td><strong>${s.product_name}</strong></td>
            <td>${s.quantity} ${s.unit || ''}</td>
            <td>
              <div>${s.customer_name}</div>
              ${s.customer_phone ? `<small style="color: var(--text-muted);">📞 ${s.customer_phone}</small>` : ''}
            </td>
            <td><strong>${this.formatINR(s.total_amount)}</strong></td>
            <td><span class="badge ${badgeClass}">${badgeText}</span></td>
            <td style="color: ${s.amount_due > 0 ? '#dc2626' : 'inherit'}; font-weight: 700;">
              ${s.amount_due > 0 ? this.formatINR(s.amount_due) : '₹0'}
            </td>
          </tr>
        `;
      }).join('');
    } catch (err) {
      console.error(err);
    }
  }

  // =========================================================================
  // PENDING ITEMS & UDHAAR LEDGER
  // =========================================================================
  async loadPendingItems() {
    try {
      const url = `/api/pending?type=${this.pendingFilter}&status=all`;
      const res = await fetch(url);
      if (!res.ok) throw new Error('Failed to load pending items');
      const items = await res.json();

      const grid = document.getElementById('pending-cards-grid');
      if (!grid) return;

      if (items.length === 0) {
        grid.innerHTML = `
          <div style="grid-column: 1/-1; text-align: center; padding: 40px; background: #fff; border-radius: var(--radius-md); border: 1px dashed var(--border);">
            <div style="font-size: 40px; margin-bottom: 10px;">🎉</div>
            <div style="font-size: 1.15rem; font-weight: 700;">No pending items found</div>
            <div style="color: var(--text-muted); margin-bottom: 16px;">All customer orders delivered, udhaars settled, and supplier deliveries received!</div>
            <button type="button" class="btn btn-secondary" onclick="app.openPendingModal()">Book Order / Add Item</button>
          </div>
        `;
        return;
      }

      grid.innerHTML = items.map(item => {
        const isCompleted = item.status === 'completed';
        const typeClass = item.type === 'customer_order' ? 'order' : item.type === 'customer_payment' ? 'payment' : 'delivery';
        const typeLabel = item.type === 'customer_order' ? '📦 Customer Order' : item.type === 'customer_payment' ? '💳 Customer Udhaar' : '🚚 Supplier Delivery';

        return `
          <div class="pending-card ${isCompleted ? 'completed' : ''}">
            <div>
              <div class="pending-card-header">
                <span class="pending-type-tag ${typeClass}">${typeLabel}</span>
                <span class="badge ${isCompleted ? 'badge-success' : 'badge-warning'}">
                  ${isCompleted ? 'Completed' : 'Pending'}
                </span>
              </div>

              <h4 style="font-size: 1.05rem; font-weight: 700; margin: 10px 0 6px;">${item.title}</h4>

              <div class="pending-details">
                ${item.customer_name ? `
                  <div class="pending-row">
                    <span style="color: var(--text-muted);">Customer:</span>
                    <strong>${item.customer_name}</strong>
                  </div>
                ` : ''}

                ${item.customer_phone ? `
                  <div class="pending-row">
                    <span style="color: var(--text-muted);">Phone:</span>
                    <a href="tel:${item.customer_phone}" style="color: #0369a1; text-decoration: none; font-weight: 600;">📞 ${item.customer_phone}</a>
                  </div>
                ` : ''}

                ${item.supplier_name ? `
                  <div class="pending-row">
                    <span style="color: var(--text-muted);">Supplier:</span>
                    <strong>${item.supplier_name}</strong>
                  </div>
                ` : ''}

                ${item.product_name ? `
                  <div class="pending-row">
                    <span style="color: var(--text-muted);">Product:</span>
                    <span>${item.product_name}</span>
                  </div>
                ` : ''}

                ${item.quantity > 0 ? `
                  <div class="pending-row">
                    <span style="color: var(--text-muted);">Quantity:</span>
                    <strong>${item.quantity} ${item.unit || ''}</strong>
                  </div>
                ` : ''}

                ${item.amount_due > 0 ? `
                  <div class="pending-row" style="color: #dc2626; font-weight: 700;">
                    <span>Balance Due:</span>
                    <span>${this.formatINR(item.amount_due)}</span>
                  </div>
                ` : item.amount > 0 ? `
                  <div class="pending-row">
                    <span>Total Amount:</span>
                    <strong>${this.formatINR(item.amount)}</strong>
                  </div>
                ` : ''}

                ${item.due_date ? `
                  <div class="pending-row">
                    <span style="color: var(--text-muted);">Due Date:</span>
                    <span>🗓️ ${item.due_date}</span>
                  </div>
                ` : ''}
              </div>

              ${item.notes ? `
                <div style="font-size: 0.8rem; color: var(--text-muted); margin-top: 8px;">
                  💬 <em>${item.notes}</em>
                </div>
              ` : ''}
            </div>

            <div style="margin-top: 12px; border-top: 1px solid var(--border); padding-top: 12px;">
              ${!isCompleted ? `
                <button type="button" class="btn btn-success btn-lg" onclick="app.completePendingItem(${item.id}, '${item.type}')">
                  ✓ Mark as Completed (पूर्ण करें)
                </button>
              ` : `
                <div style="font-size: 0.85rem; color: #15803d; font-weight: 600; text-align: center;">
                  ✓ Completed on ${item.completed_at || 'Recently'}
                </div>
              `}
            </div>
          </div>
        `;
      }).join('');

    } catch (err) {
      console.error(err);
      this.showToast('Error loading pending items', 'error');
    }
  }

  filterPending(type, btn) {
    this.pendingFilter = type;
    document.querySelectorAll('[data-pending-filter]').forEach(b => b.classList.remove('active'));
    if (btn) btn.classList.add('active');
    this.loadPendingItems();
  }

  openPendingModal() {
    this.populateProductDropdowns();
    document.getElementById('form-new-pending').reset();
    document.getElementById('modal-pending').classList.add('active');
    this.onPendingTypeChange();
  }

  closePendingModal() {
    document.getElementById('modal-pending').classList.remove('active');
  }

  onPendingTypeChange() {
    const type = document.getElementById('pending-type').value;
    const custGroup = document.getElementById('group-pending-customer');
    const phoneGroup = document.getElementById('group-pending-phone');
    const suppGroup = document.getElementById('group-pending-supplier');

    if (type === 'supplier_delivery') {
      custGroup.style.display = 'none';
      phoneGroup.style.display = 'none';
      suppGroup.style.display = 'block';
    } else {
      custGroup.style.display = 'block';
      phoneGroup.style.display = 'block';
      suppGroup.style.display = 'none';
    }
  }

  async handleNewPendingSubmit(e) {
    e.preventDefault();
    const type = document.getElementById('pending-type').value;
    const title = document.getElementById('pending-title').value.trim();
    const productId = document.getElementById('pending-product').value || null;
    const quantity = Number(document.getElementById('pending-qty').value) || 0;
    const unit = document.getElementById('pending-unit').value.trim();
    const customerName = document.getElementById('pending-customer-name').value.trim();
    const customerPhone = document.getElementById('pending-phone').value.trim();
    const supplierName = document.getElementById('pending-supplier-name').value.trim();
    const amount = Number(document.getElementById('pending-amount').value) || 0;
    const amountPaid = Number(document.getElementById('pending-paid').value) || 0;
    const dueDate = document.getElementById('pending-due-date').value;

    try {
      const res = await fetch('/api/pending', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          type,
          title,
          product_id: productId,
          quantity,
          unit,
          customer_name: customerName,
          customer_phone: customerPhone,
          supplier_name: supplierName,
          amount,
          amount_paid: amountPaid,
          due_date: dueDate
        })
      });

      if (!res.ok) throw new Error('Failed to create pending item');

      this.closePendingModal();
      this.showToast('Pending item saved', 'success');
      this.loadPendingItems();
      this.loadDashboard();
    } catch (err) {
      console.error(err);
      this.showToast(err.message, 'error');
    }
  }

  async completePendingItem(id, type) {
    let confirmMsg = 'Mark this pending item as completed?';
    if (type === 'customer_order') {
      confirmMsg = 'Fulfill and deliver this customer order? This will deduct the item from stock and record the sale.';
    } else if (type === 'supplier_delivery') {
      confirmMsg = 'Confirm receipt of incoming supplier delivery? This will add the items into your stock and record the purchase.';
    } else if (type === 'customer_payment') {
      confirmMsg = 'Confirm full payment received from customer? This will clear the customer udhaar balance.';
    }

    if (!confirm(confirmMsg)) return;

    try {
      const res = await fetch(`/api/pending/${id}/complete`, { method: 'POST' });
      if (!res.ok) {
        const err = await res.json();
        throw new Error(err.error || 'Failed to complete pending item');
      }

      this.showToast('Item marked as completed! Stock and records updated.', 'success');
      await this.loadProducts();
      await this.loadDashboard();
      this.loadPendingItems();
    } catch (err) {
      console.error(err);
      this.showToast(err.message, 'error');
    }
  }

  // =========================================================================
  // REPORTS & ANALYTICS
  // =========================================================================
  setReportPeriod(period, btn) {
    this.reportPeriod = period;
    document.querySelectorAll('[data-period]').forEach(b => b.classList.remove('active'));
    if (btn) btn.classList.add('active');
    this.loadReports();
  }

  async loadReports() {
    const cat = document.getElementById('report-cat').value;
    const url = `/api/reports?period=${this.reportPeriod}&category=${cat}`;

    try {
      const res = await fetch(url);
      if (!res.ok) throw new Error('Failed to load reports');
      const data = await res.json();

      // Summary Cards
      document.getElementById('rep-total-revenue').textContent = this.formatINR(data.summary.total_revenue);
      document.getElementById('rep-units-sold').textContent = `${data.summary.total_units_sold} units sold across ${data.summary.total_sales_count} orders`;

      document.getElementById('rep-total-profit').textContent = this.formatINR(data.summary.total_profit);
      const margin = data.summary.total_revenue > 0 ? Math.round((data.summary.total_profit / data.summary.total_revenue) * 100) : 0;
      document.getElementById('rep-profit-margin').textContent = `${margin}% net margin`;

      document.getElementById('rep-total-cost').textContent = this.formatINR(data.summary.total_cost);

      // Best Sellers
      const bestTbody = document.getElementById('rep-best-sellers-tbody');
      if (data.best_sellers && data.best_sellers.length > 0) {
        bestTbody.innerHTML = data.best_sellers.map((p, i) => `
          <tr>
            <td><strong style="color: ${i === 0 ? '#d97706' : 'inherit'};">#${i + 1}</strong></td>
            <td><strong>${p.product_name}</strong></td>
            <td><span class="badge badge-gray">${p.category}</span></td>
            <td><strong>${p.total_quantity} ${p.unit}</strong></td>
            <td><strong>${this.formatINR(p.total_revenue)}</strong></td>
          </tr>
        `).join('');
      } else {
        bestTbody.innerHTML = `<tr><td colspan="5" style="text-align: center; color: var(--text-muted); padding: 20px;">No sales in selected period</td></tr>`;
      }

      // Profit per product
      const profitTbody = document.getElementById('rep-profit-tbody');
      if (data.profit_per_product && data.profit_per_product.length > 0) {
        profitTbody.innerHTML = data.profit_per_product.map(p => `
          <tr>
            <td><strong>${p.product_name}</strong></td>
            <td><span class="badge badge-gray">${p.category}</span></td>
            <td>${p.units_sold} ${p.unit}</td>
            <td>${this.formatINR(p.total_revenue)}</td>
            <td>${this.formatINR(p.total_cost)}</td>
            <td style="color: #15803d; font-weight: 700;">${this.formatINR(p.net_profit)}</td>
            <td><span class="badge badge-success">${p.margin_percent}%</span></td>
          </tr>
        `).join('');
      } else {
        profitTbody.innerHTML = `<tr><td colspan="7" style="text-align: center; color: var(--text-muted); padding: 20px;">No data for selected period</td></tr>`;
      }

    } catch (err) {
      console.error(err);
      this.showToast('Error loading reports', 'error');
    }
  }

  exportCsv(type) {
    window.location.href = `/api/export/${type}`;
  }
}

// Global instance
const app = new AquaTrackApp();
