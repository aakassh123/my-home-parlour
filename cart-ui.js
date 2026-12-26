/* Shared MyHomeParlour Cart & Direct WhatsApp Checkout Drawer */
(function () {
  const cfg = window.MHP_CONFIG || {
    businessName: 'MyHomeParlour',
    whatsapp: '919289928673',
    cartKey: 'mhp_cart_v1'
  };

  function normAsset(src) {
    if (!src) return '/assets/offer-female-salon.jpg';
    if (src.startsWith('http://') || src.startsWith('https://') || src.startsWith('/')) return src;
    return `/${src}`;
  }

  function loadCart() {
    try {
      const raw = localStorage.getItem(cfg.cartKey);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  }

  function saveCart(items) {
    try {
      localStorage.setItem(cfg.cartKey, JSON.stringify(items));
    } catch {}
    updateBadges();
    renderDrawer();
    window.dispatchEvent(new CustomEvent('mhp-cart-updated'));
  }

  const cartApi = {
    get: loadCart,
    add(item) {
      const items = loadCart();
      const existing = items.find(i => i.id === item.id);
      if (existing) existing.qty += 1;
      else items.push({ ...item, qty: 1 });
      saveCart(items);
    },
    changeQty(id, delta) {
      let items = loadCart();
      items = items.map(i => i.id === id ? { ...i, qty: i.qty + delta } : i).filter(i => i.qty > 0);
      saveCart(items);
    },
    remove(id) {
      const items = loadCart().filter(i => i.id !== id);
      saveCart(items);
    },
    clear() {
      saveCart([]);
    },
    totals() {
      const items = loadCart();
      const count = items.reduce((s, i) => s + i.qty, 0);
      const total = items.reduce((s, i) => s + (i.price * i.qty), 0);
      const mrpTotal = items.reduce((s, i) => s + ((i.mrp || i.price) * i.qty), 0);
      return { count, total, savings: Math.max(0, mrpTotal - total) };
    },
    open: () => openDrawer(),
    close: () => closeDrawer()
  };

  window.MHP_CART = cartApi;

  // Inject Drawer & Floating Cart Bar once DOM is ready
  function ensureUI() {
    if (document.getElementById('mhpCartBackdrop')) return;

    const floatBar = document.createElement('button');
    floatBar.type = 'button';
    floatBar.id = 'mhpFloatingCart';
    floatBar.className = 'mhp-floating-cart';
    floatBar.setAttribute('aria-label', 'View your service cart');
    floatBar.innerHTML = `
      <span class="mhp-fc-left"><b data-cart-count>0</b> item(s) • <strong data-cart-total>₹0</strong></span>
      <span class="mhp-fc-cta">View Cart →</span>
    `;
    floatBar.addEventListener('click', openDrawer);
    document.body.appendChild(floatBar);

    const backdrop = document.createElement('div');
    backdrop.id = 'mhpCartBackdrop';
    backdrop.className = 'mhp-cart-backdrop';
    backdrop.setAttribute('aria-hidden', 'true');
    backdrop.innerHTML = `
      <aside class="mhp-cart-drawer" role="dialog" aria-modal="true" aria-labelledby="mhpCartTitle">
        <div class="mhp-cart-head">
          <div>
            <h2 id="mhpCartTitle">Your Service Cart</h2>
            <small data-cart-subtitle>Add services &amp; book directly on WhatsApp</small>
          </div>
          <button type="button" class="mhp-cart-close" id="mhpCartClose" aria-label="Close cart">×</button>
        </div>
        <div class="mhp-cart-items" id="mhpCartItems"></div>
        <div class="mhp-cart-foot" id="mhpCartFoot">
          <div class="mhp-cart-customer">
            <input type="text" id="mhpCartName" placeholder="Your Name (optional)">
            <input type="text" id="mhpCartCity" placeholder="City / Area (e.g. Lucknow, Delhi, Noida, Gorakhpur)">
          </div>
          <div class="mhp-cart-summary">
            <div class="mhp-sum-row"><span>Total Amount</span><strong id="mhpCartTotalAmt">₹0</strong></div>
            <div class="mhp-sum-save" id="mhpCartSavings"></div>
          </div>
          <button type="button" class="mhp-wa-checkout-btn" id="mhpWaCheckout">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm5.6 14.2c-.2.6-1.3 1.2-1.9 1.3-.5.1-1.1.1-1.8-.1a16.4 16.4 0 0 1-6.2-3.9 13.7 13.7 0 0 1-2.5-3.4c-.3-.6-.6-1.5-.6-2.3s.4-1.5 1-2c.2-.2.5-.3.8-.3h.6c.2 0 .4 0 .6.5l.9 2.1c.1.2.1.4 0 .6l-.5.6c-.2.2-.3.4-.1.7.2.4 1 1.6 2.1 2.5 1.4 1.2 2.5 1.6 2.9 1.8.3.1.5.1.7-.1l.8-1c.2-.2.4-.3.7-.2l2 .9c.3.1.5.2.5.4.1.2.1.9-.1 1.4Z"/></svg>
            <span>Send Order on WhatsApp</span>
          </button>
          <button type="button" class="mhp-cart-clear-btn" id="mhpCartClear">Clear Cart</button>
        </div>
      </aside>
    `;
    document.body.appendChild(backdrop);

    backdrop.addEventListener('click', e => {
      if (e.target === backdrop) closeDrawer();
    });
    document.getElementById('mhpCartClose').addEventListener('click', closeDrawer);
    document.getElementById('mhpCartClear').addEventListener('click', () => cartApi.clear());
    document.getElementById('mhpWaCheckout').addEventListener('click', checkoutWhatsApp);

    document.querySelectorAll('[data-open-cart]').forEach(btn => {
      btn.addEventListener('click', openDrawer);
    });

    document.addEventListener('keydown', e => {
      if (e.key === 'Escape' && backdrop.classList.contains('open')) closeDrawer();
    });

    updateBadges();
    renderDrawer();
  }

  function openDrawer() {
    ensureUI();
    const bd = document.getElementById('mhpCartBackdrop');
    bd.classList.add('open');
    bd.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeDrawer() {
    const bd = document.getElementById('mhpCartBackdrop');
    if (!bd) return;
    bd.classList.remove('open');
    bd.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  function updateBadges() {
    const { count, total } = cartApi.totals();
    document.querySelectorAll('[data-cart-count]').forEach(el => { el.textContent = String(count); });
    document.querySelectorAll('[data-cart-total]').forEach(el => { el.textContent = `₹${total}`; });
    const floatBar = document.getElementById('mhpFloatingCart');
    if (floatBar) floatBar.classList.toggle('show', count > 0);
  }

  function renderDrawer() {
    const listEl = document.getElementById('mhpCartItems');
    const footEl = document.getElementById('mhpCartFoot');
    const totalEl = document.getElementById('mhpCartTotalAmt');
    const saveEl = document.getElementById('mhpCartSavings');
    if (!listEl) return;

    const items = loadCart();
    const { total, savings } = cartApi.totals();

    if (!items.length) {
      listEl.innerHTML = `
        <div class="mhp-cart-empty">
          <p>Your cart is empty.</p>
          <a href="/services.html" class="mhp-cart-browse">Browse Services &amp; Rates →</a>
        </div>
      `;
      if (footEl) footEl.style.display = 'none';
      return;
    }

    if (footEl) footEl.style.display = 'flex';
    listEl.innerHTML = items.map(item => `
      <div class="mhp-cart-row">
        <img src="${normAsset(item.image)}" alt="${item.name}" width="54" height="54">
        <div class="mhp-cart-row-info">
          <strong>${item.name}</strong>
          <span>₹${item.price} × ${item.qty} = <b>₹${item.price * item.qty}</b></span>
        </div>
        <div class="mhp-cart-row-ctrl">
          <button type="button" data-cdec="${item.id}" aria-label="Decrease">−</button>
          <span>${item.qty}</span>
          <button type="button" data-cinc="${item.id}" aria-label="Increase">+</button>
        </div>
      </div>
    `).join('');

    listEl.querySelectorAll('[data-cdec]').forEach(b => b.addEventListener('click', () => cartApi.changeQty(b.dataset.cdec, -1)));
    listEl.querySelectorAll('[data-cinc]').forEach(b => b.addEventListener('click', () => cartApi.changeQty(b.dataset.cinc, 1)));

    if (totalEl) totalEl.textContent = `₹${total}/-`;
    if (saveEl) saveEl.textContent = savings > 0 ? `You save ₹${savings}/- on MRP 🎉` : '';
  }

  function checkoutWhatsApp() {
    const items = loadCart();
    if (!items.length) return;
    const { total, savings } = cartApi.totals();
    const name = (document.getElementById('mhpCartName')?.value || '').trim();
    const city = (document.getElementById('mhpCartCity')?.value || '').trim();

    const lines = [
      `Hi ${cfg.businessName}, I would like to book the following at-home services:`,
      '',
      ...items.map((it, idx) => `${idx + 1}. ${it.name} — Qty: ${it.qty} — ₹${it.price * it.qty}`),
      '',
      `Total Amount: ₹${total}/-`
    ];
    if (savings > 0) lines.push(`Total Savings: ₹${savings}/-`);
    if (name) lines.push(`Name: ${name}`);
    if (city) lines.push(`Location: ${city}`);
    lines.push('', 'Please confirm my appointment slot.');

    const url = `https://wa.me/${cfg.whatsapp}?text=${encodeURIComponent(lines.join('\n'))}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', ensureUI);
  } else {
    ensureUI();
  }
})();
