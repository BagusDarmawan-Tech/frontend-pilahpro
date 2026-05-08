const CONFIG = {
  BASE_URL: 'http://pilahpro.test/api',
  TOKEN_KEY: 'plastik_token',
  USER_KEY: 'plastik_user',
  PERMISSIONS_KEY: 'plastik_permissions',
  ROLES_KEY: 'plastik_roles',
};

const API = {
  // Auth
  login:   `${CONFIG.BASE_URL}/login`,
  logout:  `${CONFIG.BASE_URL}/logout`,
  me:      `${CONFIG.BASE_URL}/me`,

  // Securitas
  securitas:     `${CONFIG.BASE_URL}/securitas`,
  securitasOne:  (id) => `${CONFIG.BASE_URL}/securitas/${id}`,

  // Contacts
  contacts:    `${CONFIG.BASE_URL}/contacts`,
  contact:     `${CONFIG.BASE_URL}/contact`,
  contactOne:  (id) => `${CONFIG.BASE_URL}/contact/${id}`,

  // Purchase Orders
  purchaseOrders:   `${CONFIG.BASE_URL}/purchase_orders`,
  purchaseOrder:    `${CONFIG.BASE_URL}/purchase_order`,
  purchaseOrderOne: (id) => `${CONFIG.BASE_URL}/purchase_order/${id}`,

  // Purchase Trips
  purchaseTrips:    `${CONFIG.BASE_URL}/purchase_trips`,
  purchaseTrip:     `${CONFIG.BASE_URL}/purchase_trip`,
  purchaseTripOne:  (id) => `${CONFIG.BASE_URL}/purchase_trip/${id}`,

  // Type Products
  typeProducts:    `${CONFIG.BASE_URL}/type_products`,
  typeProduct:     `${CONFIG.BASE_URL}/type_product`,
  typeProductOne:  (id) => `${CONFIG.BASE_URL}/type_product/${id}`,

  // Sale Products
  saleProducts:    `${CONFIG.BASE_URL}/sale_products`,
  saleProduct:     `${CONFIG.BASE_URL}/sale_product`,
  saleProductOne:  (id) => `${CONFIG.BASE_URL}/sale_product/${id}`,

  // Sale Product Details
  saleProductDetails:   `${CONFIG.BASE_URL}/sale_product_details`,
  saleProductDetail:    `${CONFIG.BASE_URL}/sale_product_detail`,
  saleProductDetailOne: (id) => `${CONFIG.BASE_URL}/sale_product_detail/${id}`,

  //Trading
  tradings: `${CONFIG.BASE_URL}/tradings`,
  trading: `${CONFIG.BASE_URL}/trading`,
  tradingOne:  (id) => `${CONFIG.BASE_URL}/trading/${id}`,

  //Trading Details
  tradingDetails: `${CONFIG.BASE_URL}/trading_details`,
  tradingDetail: `${CONFIG.BASE_URL}/trading_detail`,
  tradingDetailOne:  (id) => `${CONFIG.BASE_URL}/trading_detail/${id}`,


  // Users & Roles
  users:       `${CONFIG.BASE_URL}/users`,
  userOne:     (id) => `${CONFIG.BASE_URL}/users/${id}`,
  roles:       `${CONFIG.BASE_URL}/roles`,
  roleOne:     (id) => `${CONFIG.BASE_URL}/roles/${id}`,
  permissions: `${CONFIG.BASE_URL}/permissions`,

  // BI Reports
  reportsFinancialSummary: `${CONFIG.BASE_URL}/reports/financial-summary`,
  reportsProductAnalytics: `${CONFIG.BASE_URL}/reports/product-analytics`,
  reportsBatchProfitability: `${CONFIG.BASE_URL}/reports/batch-profitability`,
  reportsTradingPerformance: `${CONFIG.BASE_URL}/reports/trading-performance`,
  reportsExpenseBreakdown: `${CONFIG.BASE_URL}/reports/expense-breakdown`,
  reportsPartnerPerformance: `${CONFIG.BASE_URL}/reports/partner-performance`,

  // Expenses
  expenses:    `${CONFIG.BASE_URL}/expenses`,
  expense:     `${CONFIG.BASE_URL}/expense`,
  expenseOne:  (id) => `${CONFIG.BASE_URL}/expense/${id}`,
};

// AUTH HELPERS
function getToken() { return localStorage.getItem(CONFIG.TOKEN_KEY); }
function getUser()  { const u = localStorage.getItem(CONFIG.USER_KEY); return u ? JSON.parse(u) : null; }

function setAuth(token, user) {
  localStorage.setItem(CONFIG.TOKEN_KEY, token);
  localStorage.setItem(CONFIG.USER_KEY, JSON.stringify(user));
}

function clearAuth() {
  localStorage.removeItem(CONFIG.TOKEN_KEY);
  localStorage.removeItem(CONFIG.USER_KEY);
  localStorage.removeItem(CONFIG.PERMISSIONS_KEY);
  localStorage.removeItem(CONFIG.ROLES_KEY);
}

function isLoggedIn() { return !!getToken(); }
function requireAuth() {
  if (!isLoggedIn()) window.location.href = '/index.html';
}

// PERMISSION HELPERS
async function loadMyPermissions() {
  try {
    const res = await $get(API.me);
    localStorage.setItem(CONFIG.PERMISSIONS_KEY, JSON.stringify(res.permissions || []));
    localStorage.setItem(CONFIG.ROLES_KEY, JSON.stringify(res.roles || []));
  } catch (_) {}
}

function getMyPermissions() {
  const p = localStorage.getItem(CONFIG.PERMISSIONS_KEY);
  return p ? JSON.parse(p) : [];
}

function getMyRoles() {
  const r = localStorage.getItem(CONFIG.ROLES_KEY);
  return r ? JSON.parse(r) : [];
}

function can(permission) {
  if (getMyRoles().includes('admin')) return true;
  return getMyPermissions().includes(permission);
}

function isAdmin() { return getMyRoles().includes('admin'); }

// HTTP
async function http(method, url, body = null) {
  const headers = { 'Content-Type': 'application/json', 'Accept': 'application/json' };
  const token = getToken();
  if (token) headers['Authorization'] = `Bearer ${token}`;

  const opts = { method, headers };
  if (body) opts.body = JSON.stringify(body);

  const res = await fetch(url, opts);

  if (res.status === 401) { clearAuth(); window.location.href = '/index.html'; return; }
  if (res.status === 403) throw { message: 'Anda tidak punya akses untuk tindakan ini.' };

  const data = await res.json();
  if (!res.ok) throw data;
  return data;
}

const $get    = (url)       => http('GET',    url);
const $post   = (url, body) => http('POST',   url, body);
const $patch  = (url, body) => http('PATCH',  url, body);
const $put    = (url, body) => http('PUT',    url, body);
const $delete = (url)       => http('DELETE', url);

// UI HELPERS
function toast(message, type = 'success') {
  const el = document.getElementById('toast');
  if (!el) return;
  el.textContent = message;
  el.className = `toast toast-${type} show`;
  setTimeout(() => el.classList.remove('show'), 3000);
}

function getErrorMessage(e) {
  if (e?.errors) {
    return Object.values(e.errors).flat().join(', ');
  }
  return e?.message || 'Terjadi kesalahan.';
}

function formatDate(dateStr) {
  if (!dateStr) return '-';
  return new Date(dateStr).toLocaleDateString('id-ID', { day: '2-digit', month: 'short', year: 'numeric' });
}

function formatRupiah(num) {
  if (!num) return 'Rp 0';
  return 'Rp ' + Number(num).toLocaleString('id-ID');
}