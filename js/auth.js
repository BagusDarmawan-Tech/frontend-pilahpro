// auth.js — handles login, logout, sidebar injection

async function logout() {
  try {
    await $post(API.logout);
  } catch (_) {}
  clearAuth();
  window.location.href = '../index.html';
}

async function loadSidebar(activePage) {
  requireAuth();

  const sidebarHTML = `
    <div class="sidebar-overlay" id="sidebarOverlay" onclick="closeSidebar()"></div>
    <aside class="sidebar" id="sidebar">
      <div class="sidebar-logo">
        <h1>♻ PlastikPro</h1>
        <p>Manajemen Daur Ulang</p>
      </div>
      
      <nav class="sidebar-nav">
        <div class="nav-label">Utama</div>
        <a class="nav-item" href="/pages/dashboard.html" data-page="dashboard">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect><line x1="3" y1="9" x2="21" y2="9"></line><line x1="9" y1="21" x2="9" y2="9"></line></svg>
          Laporan
        </a>
        <a class="nav-item" href="/pages/expenses.html" data-page="expenses">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 1v22M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path></svg>
          Pengeluaran
        </a>
        
        <div class="nav-label" style="margin-top:8px">Master Data</div>
        <a class="nav-item" href="/pages/securitas.html" data-page="securitas">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="5" width="20" height="14" rx="2"></rect><line x1="2" y1="10" x2="22" y2="10"></line></svg>
          Bank
        </a>
        <a class="nav-item" href="/pages/contacts.html" data-page="contacts">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M23 21v-2a4 4 0 0 0-3-3.87"></path><path d="M16 3.13a4 4 0 0 1 0 7.75"></path></svg>
          Kontak
        </a>
        <a class="nav-item" href="/pages/type-products.html" data-page="type-products">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 2 7 12 12 22 7 12 2"></polygon><polyline points="2 17 12 22 22 17"></polyline><polyline points="2 12 12 17 22 12"></polyline></svg>
          Jenis Produk
        </a>
        
        <div class="nav-label" style="margin-top:8px">Pembelian</div>
        <a class="nav-item" href="/pages/purchase-orders.html" data-page="purchase-orders">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"></path><line x1="3" y1="6" x2="21" y2="6"></line><path d="M16 10a4 4 0 0 1-8 0"></path></svg>
          Beli Barang
        </a>
        <a class="nav-item" href="/pages/purchase-trips.html" data-page="purchase-trips">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="1" y="3" width="15" height="13"></rect><polygon points="16 8 20 8 23 11 23 16 16 16 16 8"></polygon><circle cx="5.5" cy="18.5" r="2.5"></circle><circle cx="18.5" cy="18.5" r="2.5"></circle></svg>
          Ambil Barang
        </a>
        
        <div class="nav-label" style="margin-top:8px">Penjualan</div>
        <a class="nav-item" href="/pages/sale-products.html" data-page="sale-products">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="12" y1="18" x2="12" y2="12"></line><line x1="9" y1="15" x2="15" y2="15"></line></svg>
          Setor
        </a>
        <a class="nav-item" href="/pages/sale-product-details.html" data-page="sale-product-details">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="8" y1="6" x2="21" y2="6"></line><line x1="8" y1="12" x2="21" y2="12"></line><line x1="8" y1="18" x2="21" y2="18"></line><line x1="3" y1="6" x2="3.01" y2="6"></line><line x1="3" y1="12" x2="3.01" y2="12"></line><line x1="3" y1="18" x2="3.01" y2="18"></line></svg>
          Detail Setor Barang
        </a>
        <a class="nav-item" href="/pages/tradings.html" data-page="tradings">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="12" y1="18" x2="12" y2="12"></line><line x1="9" y1="15" x2="15" y2="15"></line></svg>
          Jual Lempar
        </a>
        <a class="nav-item" href="/pages/trading-details.html" data-page="trading-details">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="8" y1="6" x2="21" y2="6"></line><line x1="8" y1="12" x2="21" y2="12"></line><line x1="8" y1="18" x2="21" y2="18"></line><line x1="3" y1="6" x2="3.01" y2="6"></line><line x1="3" y1="12" x2="3.01" y2="12"></line><line x1="3" y1="18" x2="3.01" y2="18"></line></svg>
          Detail Jual Lempar
        </a>
        
        <div class="nav-label" style="margin-top:8px" id="navAdminLabel">Administrasi</div>
        <a class="nav-item" href="/pages/users.html" data-page="users" id="navUsers">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>
          Manajemen User
        </a>
        <a class="nav-item" href="/pages/roles.html" data-page="roles" id="navRoles">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect><path d="M7 11V7a5 5 0 0 1 10 0v4"></path></svg>
          Roles & Permission
        </a>
      </nav>
      
      <div class="sidebar-footer">
        <div class="user-info">
          <div class="user-avatar" id="userAvatar">?</div>
          <div>
            <div class="user-name" id="userName">—</div>
            <div class="user-role" id="userRoleBadge">—</div>
          </div>
        </div>
        <button class="btn-logout" onclick="logout()">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="margin-right:6px"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path><polyline points="16 17 21 12 16 7"></polyline><line x1="21" y1="12" x2="9" y2="12"></line></svg>
          Keluar
        </button>
      </div>
    </aside>
  `;
  const container = document.getElementById('sidebarContainer');
  if (container) container.innerHTML = sidebarHTML;

  await loadMyPermissions();

  document.querySelectorAll('.nav-item').forEach(el => {
    if (el.dataset.page === activePage) el.classList.add('active');
  });

  const user = getUser();
  if (user) {
    const nameEl   = document.getElementById('userName');
    const avatarEl = document.getElementById('userAvatar');
    const roleEl   = document.getElementById('userRoleBadge');
    if (nameEl)   nameEl.textContent   = user.firstname || user.email || 'Admin';
    if (avatarEl) avatarEl.textContent = (user.firstname || 'A')[0].toUpperCase();
    if (roleEl)   roleEl.textContent   = getMyRoles()[0] || 'user';
  }

  if (!can('users.view')) {
    document.getElementById('navUsers')?.remove();
    document.getElementById('navRoles')?.remove();
    document.getElementById('navAdminLabel')?.remove();
  }
}

function openSidebar() {
  document.getElementById('sidebar')?.classList.add('open');
  document.getElementById('sidebarOverlay')?.classList.add('open');
}

function closeSidebar() {
  document.getElementById('sidebar')?.classList.remove('open');
  document.getElementById('sidebarOverlay')?.classList.remove('open');
}
