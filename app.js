/* ==========================================================================
   APEX MOBILE — Interactive E-Commerce Store Logic
   ========================================================================== */

const LKR_RATE = 300; // 1 USD = 300 LKR display conversion

const PHONES = [
  {
    id: 'iphone-16-pro-max',
    brand: 'Apple',
    name: 'iPhone 16 Pro Max',
    categories: ['flagship', 'camera', 'deals'],
    badge: 'Best Seller',
    badgeType: 'new',
    rating: 4.9,
    reviews: 642,
    basePrice: 1199,
    originalPrice: 1249,
    image: 'assets/images/phone-titanium.jpg',
    colors: [
      { name: 'Desert Titanium', hex: '#c5a78c' },
      { name: 'Natural Titanium', hex: '#9b9890' },
      { name: 'Black Titanium', hex: '#23252b' }
    ],
    storages: [
      { label: '256GB', delta: 0 },
      { label: '512GB', delta: 200 },
      { label: '1TB', delta: 400 }
    ],
    specs: {
      display: '6.9" Super Retina XDR OLED, 120Hz',
      chip: 'Apple A18 Pro (3nm)',
      camera: '48MP Fusion + 48MP UW + 5x Telephoto',
      battery: '4,685 mAh • 45W USB-C & 25W MagSafe',
      os: 'iOS 18',
      build: 'Grade 5 Titanium • IP68'
    }
  },
  {
    id: 'galaxy-s25-ultra',
    brand: 'Samsung',
    name: 'Galaxy S25 Ultra',
    categories: ['flagship', 'camera', 'deals'],
    badge: 'Flash Deal -$100',
    badgeType: 'deal',
    rating: 4.9,
    reviews: 518,
    basePrice: 1299,
    originalPrice: 1399,
    image: 'assets/images/phone-ultra.jpg',
    colors: [
      { name: 'Titanium Black', hex: '#1e2026' },
      { name: 'Titanium Gray', hex: '#8b8f99' },
      { name: 'Titanium Silverblue', hex: '#7f98b3' }
    ],
    storages: [
      { label: '256GB', delta: 0 },
      { label: '512GB', delta: 120 },
      { label: '1TB', delta: 360 }
    ],
    specs: {
      display: '6.9" QHD+ Dynamic AMOLED 2X, 120Hz',
      chip: 'Snapdragon 8 Elite for Galaxy',
      camera: '200MP Main + 50MP UW + Dual Telephoto',
      battery: '5,000 mAh • 45W Fast Charge + S Pen',
      os: 'Android 15 • One UI 7',
      build: 'Titanium Armor • Gorilla Armor 2'
    }
  },
  {
    id: 'pixel-9-pro-xl',
    brand: 'Google',
    name: 'Pixel 9 Pro XL',
    categories: ['flagship', 'camera', 'deals'],
    badge: 'AI Camera Pro',
    badgeType: 'deal',
    rating: 4.8,
    reviews: 349,
    basePrice: 1099,
    originalPrice: 1199,
    image: 'assets/images/phone-pixel.jpg',
    colors: [
      { name: 'Obsidian', hex: '#202227' },
      { name: 'Hazel', hex: '#6f776f' },
      { name: 'Porcelain', hex: '#e7e4dc' }
    ],
    storages: [
      { label: '128GB', delta: 0 },
      { label: '256GB', delta: 100 },
      { label: '512GB', delta: 220 }
    ],
    specs: {
      display: '6.8" Super Actua LTPO OLED, 120Hz',
      chip: 'Google Tensor G4 + Titan M2',
      camera: '50MP Octa PD + 48MP UW + 48MP 5x',
      battery: '5,060 mAh • 37W Fast Charge',
      os: 'Android 15 • 7 Years Updates',
      build: 'Polished Aluminum • IP68'
    }
  },
  {
    id: 'xiaomi-15-ultra',
    brand: 'Xiaomi',
    name: 'Xiaomi 15 Ultra',
    categories: ['flagship', 'camera', 'deals'],
    badge: 'Leica Optics',
    badgeType: 'deal',
    rating: 4.8,
    reviews: 274,
    basePrice: 1149,
    originalPrice: 1249,
    image: 'assets/images/phone-ultra.jpg',
    colors: [
      { name: 'Ceramic Black', hex: '#1c1f24' },
      { name: 'Silver Chrome', hex: '#b6bcc7' }
    ],
    storages: [
      { label: '256GB', delta: 0 },
      { label: '512GB', delta: 150 }
    ],
    specs: {
      display: '6.73" 2K AMOLED Micro-Curved, 120Hz',
      chip: 'Snapdragon 8 Elite (3nm)',
      camera: '50MP 1-inch Leica + 200MP Periscope',
      battery: '5,410 mAh • 90W HyperCharge',
      os: 'HyperOS 2 (Android 15)',
      build: 'Aerospace Aluminum • Shield Glass'
    }
  },
  {
    id: 'galaxy-z-fold6',
    brand: 'Samsung',
    name: 'Galaxy Z Fold6',
    categories: ['foldable', 'flagship', 'deals'],
    badge: 'Save $200',
    badgeType: 'deal',
    rating: 4.7,
    reviews: 195,
    basePrice: 1699,
    originalPrice: 1899,
    image: 'assets/images/phone-fold.jpg',
    colors: [
      { name: 'Crafted Black', hex: '#1b1d22' },
      { name: 'Silver Shadow', hex: '#a5aab3' },
      { name: 'Navy', hex: '#283c5f' }
    ],
    storages: [
      { label: '256GB', delta: 0 },
      { label: '512GB', delta: 120 },
      { label: '1TB', delta: 360 }
    ],
    specs: {
      display: '7.6" Inner + 6.3" Cover AMOLED 120Hz',
      chip: 'Snapdragon 8 Gen 3 for Galaxy',
      camera: '50MP Main + 12MP UW + 10MP 3x',
      battery: '4,400 mAh • Dual-Cell Fast Charge',
      os: 'Android 15 • Galaxy AI Multitasking',
      build: 'Enhanced Armor Aluminum • IP48'
    }
  },
  {
    id: 'oneplus-13',
    brand: 'OnePlus',
    name: 'OnePlus 13',
    categories: ['flagship'],
    badge: '6,000 mAh',
    badgeType: 'new',
    rating: 4.8,
    reviews: 312,
    basePrice: 899,
    originalPrice: null,
    image: 'assets/images/hero-phone.jpg',
    colors: [
      { name: 'Midnight Ocean', hex: '#1d3652' },
      { name: 'Black Eclipse', hex: '#181a20' }
    ],
    storages: [
      { label: '256GB', delta: 0 },
      { label: '512GB', delta: 100 }
    ],
    specs: {
      display: '6.82" 2K ProXDR LTPO 4.1, 120Hz',
      chip: 'Snapdragon 8 Elite (3nm)',
      camera: '50MP Hasselblad Triple Camera',
      battery: '6,000 mAh Silicon-Carbon • 100W',
      os: 'OxygenOS 15',
      build: 'Micro-Fiber / Glass • IP69'
    }
  },
  {
    id: 'iphone-16',
    brand: 'Apple',
    name: 'iPhone 16',
    categories: ['flagship'],
    badge: 'New',
    badgeType: 'new',
    rating: 4.7,
    reviews: 410,
    basePrice: 799,
    originalPrice: null,
    image: 'assets/images/phone-titanium.jpg',
    colors: [
      { name: 'Black', hex: '#22242a' },
      { name: 'Ultramarine', hex: '#3b5bdb' },
      { name: 'White', hex: '#eef1f6' }
    ],
    storages: [
      { label: '128GB', delta: 0 },
      { label: '256GB', delta: 100 },
      { label: '512GB', delta: 300 }
    ],
    specs: {
      display: '6.1" Super Retina XDR OLED',
      chip: 'Apple A18 (3nm)',
      camera: '48MP Fusion + 12MP Ultra Wide',
      battery: 'All-Day Battery • 25W MagSafe',
      os: 'iOS 18',
      build: 'Aerospace Aluminum • Ceramic Shield'
    }
  },
  {
    id: 'pixel-9a',
    brand: 'Google',
    name: 'Pixel 9a 5G',
    categories: ['camera', 'deals'],
    badge: 'Value Pick',
    badgeType: 'deal',
    rating: 4.6,
    reviews: 228,
    basePrice: 499,
    originalPrice: 549,
    image: 'assets/images/phone-pixel.jpg',
    colors: [
      { name: 'Obsidian', hex: '#1e2025' },
      { name: 'Iris', hex: '#7c7ee6' },
      { name: 'Porcelain', hex: '#ebe8e0' }
    ],
    storages: [
      { label: '128GB', delta: 0 },
      { label: '256GB', delta: 100 }
    ],
    specs: {
      display: '6.3" Actua pOLED, 120Hz',
      chip: 'Google Tensor G4',
      camera: '48MP Dual Pixel + 13MP Ultra Wide',
      battery: '5,100 mAh • Adaptive Battery',
      os: 'Android 15 • 7 Years Updates',
      build: 'Matte Composite • IP68'
    }
  }
];

const ACCESSORIES = [
  {
    id: 'acc-qi2-pad',
    name: 'Apex Qi2 25W Magnetic Pad',
    desc: 'CNC aluminum wireless fast charger compatible with MagSafe & Qi2 flagships.',
    price: 49,
    icon: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><path d="M13 7l-4 5h4l-2 5"/></svg>`
  },
  {
    id: 'acc-gan-100w',
    name: '100W GaN Dual USB-C Adapter',
    desc: 'Ultra-compact power brick delivering full-speed PD 3.1 charging for phone & laptop.',
    price: 59,
    icon: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2v6M8 4v4M16 4v4M6 8h12v5a6 6 0 0 1-12 0V8zM12 19v3"/></svg>`
  },
  {
    id: 'acc-aramid-case',
    name: '600D Aramid Titanium Case',
    desc: 'Featherlight woven aramid armor with recessed sapphire camera ring guard.',
    price: 45,
    icon: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="6" y="2" width="12" height="20" rx="3"/><path d="M9 6h3v4H9z"/></svg>`
  },
  {
    id: 'acc-anc-buds',
    name: 'Apex Studio ANC Earbuds',
    desc: '48dB adaptive noise cancellation, LDAC hi-res audio, and 36-hour battery case.',
    price: 129,
    icon: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 14v-3a8 8 0 0 1 16 0v3"/><rect x="2" y="13" width="4" height="7" rx="2"/><rect x="18" y="13" width="4" height="7" rx="2"/></svg>`
  }
];

const PROMO_CODES = {
  APEX10: 0.1,
  FLASH15: 0.15
};

// ==========================================================================
// State Management
// ==========================================================================

const state = {
  currency: localStorage.getItem('apex_currency') || 'USD',
  brand: 'all',
  category: 'all',
  sort: 'featured',
  search: '',
  cardSelections: {}, // { [phoneId]: { colorIdx: 0, storageIdx: 0 } }
  compareIds: ['iphone-16-pro-max', 'galaxy-s25-ultra', 'pixel-9-pro-xl'],
  cart: JSON.parse(localStorage.getItem('apex_cart') || '[]'),
  promoCode: localStorage.getItem('apex_promo') || ''
};

PHONES.forEach((p) => {
  state.cardSelections[p.id] = { colorIdx: 0, storageIdx: 0 };
});

// ==========================================================================
// Helpers
// ==========================================================================

function formatPrice(usdAmount) {
  if (state.currency === 'LKR') {
    const lkr = Math.round(usdAmount * LKR_RATE);
    return `LKR ${lkr.toLocaleString('en-US')}`;
  }
  return `$${usdAmount.toLocaleString('en-US')}`;
}

function getFullPhoneName(phone) {
  return phone.name.toLowerCase().startsWith(phone.brand.toLowerCase())
    ? phone.name
    : `${phone.brand} ${phone.name}`;
}

function getSelectedVariant(phoneId) {
  const phone = PHONES.find((p) => p.id === phoneId);
  const sel = state.cardSelections[phoneId] || { colorIdx: 0, storageIdx: 0 };
  const color = phone.colors[sel.colorIdx] || phone.colors[0];
  const storage = phone.storages[sel.storageIdx] || phone.storages[0];
  const price = phone.basePrice + storage.delta;
  const originalPrice = phone.originalPrice ? phone.originalPrice + storage.delta : null;
  return { phone, color, storage, price, originalPrice };
}

function saveCart() {
  localStorage.setItem('apex_cart', JSON.stringify(state.cart));
}

function showToast(message) {
  const container = document.getElementById('toast-container');
  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.textContent = message;
  container.appendChild(toast);
  setTimeout(() => {
    toast.remove();
  }, 2800);
}

// ==========================================================================
// Catalog Filtering & Rendering
// ==========================================================================

function getFilteredPhones() {
  const query = state.search.trim().toLowerCase();
  const filtered = PHONES.filter((phone) => {
    if (state.brand !== 'all' && phone.brand !== state.brand) return false;
    if (state.category !== 'all' && !phone.categories.includes(state.category)) return false;
    if (query) {
      const hay = `${phone.brand} ${phone.name} ${phone.specs.chip} ${phone.specs.camera}`.toLowerCase();
      if (!hay.includes(query)) return false;
    }
    return true;
  });

  if (state.sort === 'price-asc') {
    filtered.sort((a, b) => a.basePrice - b.basePrice);
  } else if (state.sort === 'price-desc') {
    filtered.sort((a, b) => b.basePrice - a.basePrice);
  } else if (state.sort === 'rating') {
    filtered.sort((a, b) => b.rating - a.rating);
  }
  return filtered;
}

function renderProducts() {
  const grid = document.getElementById('product-grid');
  const emptyState = document.getElementById('empty-state');
  const resultsCount = document.getElementById('results-count');
  const list = getFilteredPhones();

  resultsCount.textContent = `Showing ${list.length} ${list.length === 1 ? 'device' : 'devices'}`;

  if (list.length === 0) {
    grid.innerHTML = '';
    emptyState.classList.remove('hidden');
    return;
  }

  emptyState.classList.add('hidden');
  grid.innerHTML = list
    .map((phone) => {
      const sel = state.cardSelections[phone.id];
      const { color, storage, price, originalPrice } = getSelectedVariant(phone.id);
      const isCompared = state.compareIds.includes(phone.id);

      const swatchesHtml = phone.colors
        .map(
          (c, idx) =>
            `<button type="button" class="swatch-btn ${idx === sel.colorIdx ? 'active' : ''}" style="background:${c.hex}" title="${c.name}" aria-label="Color ${c.name}" data-action="swatch" data-id="${phone.id}" data-idx="${idx}"></button>`
        )
        .join('');

      const storagesHtml = phone.storages
        .map(
          (s, idx) =>
            `<button type="button" class="storage-btn ${idx === sel.storageIdx ? 'active' : ''}" data-action="storage" data-id="${phone.id}" data-idx="${idx}">${s.label}</button>`
        )
        .join('');

      return `
        <article class="product-card" data-phone-id="${phone.id}">
          <div class="card-media" data-action="quick-view" data-id="${phone.id}">
            <div class="card-badges">
              ${phone.badge ? `<span class="pill-badge ${phone.badgeType}">${phone.badge}</span>` : ''}
            </div>
            <button type="button" class="compare-toggle-btn ${isCompared ? 'active' : ''}" data-action="toggle-compare" data-id="${phone.id}">
              ${isCompared ? '✓ Comparing' : '+ Compare'}
            </button>
            <img src="${phone.image}" alt="${getFullPhoneName(phone)}" loading="lazy" />
          </div>

          <div class="card-body">
            <div class="card-top-meta">
              <span class="card-brand">${phone.brand}</span>
              <span class="card-rating">★ ${phone.rating.toFixed(1)} (${phone.reviews})</span>
            </div>

            <h3 class="card-title" data-action="quick-view" data-id="${phone.id}">${phone.name}</h3>

            <div class="card-specs-row">
              <span class="spec-chip">${phone.specs.chip.split('(')[0].trim()}</span>
              <span class="spec-chip">${color.name}</span>
            </div>

            <div class="variant-row">
              <div class="swatch-group">${swatchesHtml}</div>
              <div class="storage-group">${storagesHtml}</div>
            </div>

            <div class="card-footer">
              <div class="price-block">
                <span class="price-current">${formatPrice(price)}</span>
                ${originalPrice ? `<span class="price-old">${formatPrice(originalPrice)}</span>` : ''}
              </div>
              <div class="card-actions">
                <button type="button" class="btn btn-secondary btn-sm" data-action="quick-view" data-id="${phone.id}">Specs</button>
                <button type="button" class="btn btn-primary btn-sm" data-action="add-cart" data-id="${phone.id}">Add</button>
              </div>
            </div>
          </div>
        </article>
      `;
    })
    .join('');
}

// ==========================================================================
// Accessories Rendering
// ==========================================================================

function renderAccessories() {
  const grid = document.getElementById('accessories-grid');
  grid.innerHTML = ACCESSORIES.map(
    (acc) => `
      <article class="accessory-card">
        <div class="acc-icon">${acc.icon}</div>
        <h3>${acc.name}</h3>
        <p>${acc.desc}</p>
        <div class="acc-footer">
          <span class="acc-price">${formatPrice(acc.price)}</span>
          <button type="button" class="btn btn-secondary btn-sm" data-action="add-accessory" data-id="${acc.id}">+ Add to Cart</button>
        </div>
      </article>
    `
  ).join('');
}

// ==========================================================================
// Side-by-Side Comparison Lab
// ==========================================================================

function renderCompareSelectors() {
  for (let slot = 0; slot < 3; slot++) {
    const select = document.getElementById(`compare-slot-${slot}`);
    const currentId = state.compareIds[slot] || '';
    const options = [
      `<option value="">— Select Smartphone —</option>`,
      ...PHONES.map(
        (p) =>
          `<option value="${p.id}" ${p.id === currentId ? 'selected' : ''}>${getFullPhoneName(p)} (${formatPrice(p.basePrice)})</option>`
      )
    ];
    select.innerHTML = options.join('');
  }
  document.getElementById('compare-count').textContent = state.compareIds.filter(Boolean).length;
}

function renderCompareTable() {
  renderCompareSelectors();
  const container = document.getElementById('compare-container');
  const selectedPhones = state.compareIds
    .map((id) => PHONES.find((p) => p.id === id))
    .filter(Boolean);

  if (selectedPhones.length === 0) {
    container.innerHTML = `<div class="cart-empty">Select at least one smartphone above or click "+ Compare" on any device card.</div>`;
    return;
  }

  const rows = [
    { label: 'Display', key: 'display' },
    { label: 'Processor', key: 'chip' },
    { label: 'Camera System', key: 'camera' },
    { label: 'Battery & Charge', key: 'battery' },
    { label: 'Software', key: 'os' },
    { label: 'Build & Rating', key: 'build' }
  ];

  container.innerHTML = `
    <table class="compare-table">
      <thead>
        <tr>
          <th>Model</th>
          ${selectedPhones
            .map(
              (p) => `
              <th class="compare-phone-head">
                <img src="${p.image}" alt="${p.name}" />
                <h4>${getFullPhoneName(p)}</h4>
                <div class="compare-price">${formatPrice(p.basePrice)}</div>
              </th>
            `
            )
            .join('')}
        </tr>
      </thead>
      <tbody>
        ${rows
          .map(
            (r) => `
            <tr>
              <th>${r.label}</th>
              ${selectedPhones.map((p) => `<td>${p.specs[r.key]}</td>`).join('')}
            </tr>
          `
          )
          .join('')}
        <tr>
          <th>Quick Buy</th>
          ${selectedPhones
            .map(
              (p) => `
              <td>
                <button type="button" class="btn btn-primary btn-sm" data-action="add-cart" data-id="${p.id}">Add to Cart</button>
              </td>
            `
            )
            .join('')}
        </tr>
      </tbody>
    </table>
  `;
}

function toggleCompare(phoneId) {
  const idx = state.compareIds.indexOf(phoneId);
  if (idx !== -1) {
    state.compareIds.splice(idx, 1);
    showToast('Removed from comparison.');
  } else {
    if (state.compareIds.length >= 3) {
      state.compareIds.shift();
    }
    state.compareIds.push(phoneId);
    const phone = PHONES.find((p) => p.id === phoneId);
    showToast(`Added ${phone.name} to comparison.`);
  }
  renderProducts();
  renderCompareTable();
}

// ==========================================================================
// Cart Management
// ==========================================================================

function addPhoneToCart(phoneId) {
  const { phone, color, storage, price } = getSelectedVariant(phoneId);
  const key = `${phone.id}__${color.name}__${storage.label}`;
  const existing = state.cart.find((item) => item.key === key);

  if (existing) {
    existing.qty += 1;
  } else {
    state.cart.push({
      key,
      id: phone.id,
      name: getFullPhoneName(phone),
      variant: `${color.name} • ${storage.label}`,
      price,
      image: phone.image,
      qty: 1
    });
  }
  saveCart();
  renderCart();
  showToast(`Added ${phone.name} (${storage.label}) to cart.`);
}

function addAccessoryToCart(accId) {
  const acc = ACCESSORIES.find((a) => a.id === accId);
  if (!acc) return;
  const key = `acc__${acc.id}`;
  const existing = state.cart.find((item) => item.key === key);
  if (existing) {
    existing.qty += 1;
  } else {
    state.cart.push({
      key,
      id: acc.id,
      name: acc.name,
      variant: 'Official Accessory',
      price: acc.price,
      image: 'assets/images/hero-phone.jpg',
      qty: 1
    });
  }
  saveCart();
  renderCart();
  showToast(`Added ${acc.name} to cart.`);
}

function calculateCartTotals() {
  const subtotal = state.cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const discountRate = PROMO_CODES[state.promoCode] || 0;
  const discount = Math.round(subtotal * discountRate);
  const total = Math.max(0, subtotal - discount);
  const totalQty = state.cart.reduce((sum, item) => sum + item.qty, 0);
  return { subtotal, discount, total, totalQty };
}

function renderCart() {
  const container = document.getElementById('cart-items-container');
  const { subtotal, discount, total, totalQty } = calculateCartTotals();

  document.getElementById('cart-count').textContent = totalQty;
  document.getElementById('drawer-cart-count').textContent = `(${totalQty})`;
  document.getElementById('cart-subtotal').textContent = formatPrice(subtotal);
  document.getElementById('cart-total').textContent = formatPrice(total);

  const discountRow = document.getElementById('cart-discount-row');
  if (discount > 0) {
    discountRow.classList.remove('hidden');
    document.getElementById('promo-code-label').textContent = state.promoCode;
    document.getElementById('cart-discount').textContent = `-${formatPrice(discount)}`;
  } else {
    discountRow.classList.add('hidden');
  }

  const checkoutBtn = document.getElementById('checkout-btn');
  checkoutBtn.disabled = totalQty === 0;

  if (state.cart.length === 0) {
    container.innerHTML = `
      <div class="cart-empty">
        <p>Your cart is currently empty.</p>
        <p>Explore our Titanium &amp; Ultra smartphones to get started.</p>
      </div>
    `;
    return;
  }

  container.innerHTML = state.cart
    .map(
      (item) => `
      <div class="cart-item">
        <img src="${item.image}" alt="${item.name}" />
        <div>
          <p class="cart-item-title">${item.name}</p>
          <p class="cart-item-meta">${item.variant}</p>
          <div class="qty-controls">
            <button type="button" class="qty-btn" data-cart-action="dec" data-key="${item.key}" aria-label="Decrease quantity">−</button>
            <span>${item.qty}</span>
            <button type="button" class="qty-btn" data-cart-action="inc" data-key="${item.key}" aria-label="Increase quantity">+</button>
          </div>
        </div>
        <div class="cart-item-right">
          <strong>${formatPrice(item.price * item.qty)}</strong>
          <button type="button" class="remove-item-btn" data-cart-action="remove" data-key="${item.key}">Remove</button>
        </div>
      </div>
    `
    )
    .join('');
}

function openCartDrawer() {
  document.getElementById('cart-backdrop').classList.remove('hidden');
  const drawer = document.getElementById('cart-drawer');
  drawer.classList.add('open');
  drawer.setAttribute('aria-hidden', 'false');
}

function closeCartDrawer() {
  document.getElementById('cart-backdrop').classList.add('hidden');
  const drawer = document.getElementById('cart-drawer');
  drawer.classList.remove('open');
  drawer.setAttribute('aria-hidden', 'true');
}

// ==========================================================================
// Quick View Modal
// ==========================================================================

function openProductModal(phoneId) {
  const modal = document.getElementById('product-modal');
  const body = document.getElementById('product-modal-body');

  function renderModalContent() {
    const { phone, color, storage, price, originalPrice } = getSelectedVariant(phoneId);
    const sel = state.cardSelections[phoneId];
    const isCompared = state.compareIds.includes(phoneId);

    body.innerHTML = `
      <div class="modal-img-box">
        <img src="${phone.image}" alt="${getFullPhoneName(phone)}" />
      </div>
      <div>
        <span class="section-kicker">${phone.brand.toUpperCase()} • ★ ${phone.rating.toFixed(1)} (${phone.reviews} reviews)</span>
        <h2 id="modal-phone-title" style="margin:4px 0 8px; font-family:var(--font-display);">${phone.name}</h2>
        <div style="display:flex; align-items:baseline; gap:10px; margin-bottom:16px;">
          <strong style="font-size:1.5rem; font-family:var(--font-display); color:var(--accent-cyan);">${formatPrice(price)}</strong>
          ${originalPrice ? `<span class="price-old">${formatPrice(originalPrice)}</span>` : ''}
        </div>

        <div class="variant-row">
          <div>
            <small style="display:block; color:var(--text-muted); margin-bottom:6px;">Color: <strong style="color:var(--text-primary)">${color.name}</strong></small>
            <div class="swatch-group">
              ${phone.colors
                .map(
                  (c, idx) =>
                    `<button type="button" class="swatch-btn ${idx === sel.colorIdx ? 'active' : ''}" style="background:${c.hex}" data-modal-swatch="${idx}" aria-label="${c.name}"></button>`
                )
                .join('')}
            </div>
          </div>
          <div>
            <small style="display:block; color:var(--text-muted); margin-bottom:6px;">Storage</small>
            <div class="storage-group">
              ${phone.storages
                .map(
                  (s, idx) =>
                    `<button type="button" class="storage-btn ${idx === sel.storageIdx ? 'active' : ''}" data-modal-storage="${idx}">${s.label}</button>`
                )
                .join('')}
            </div>
          </div>
        </div>

        <div class="modal-specs-list">
          <div class="modal-spec-row"><span>Display</span><strong>${phone.specs.display}</strong></div>
          <div class="modal-spec-row"><span>Processor</span><strong>${phone.specs.chip}</strong></div>
          <div class="modal-spec-row"><span>Camera</span><strong>${phone.specs.camera}</strong></div>
          <div class="modal-spec-row"><span>Battery</span><strong>${phone.specs.battery}</strong></div>
          <div class="modal-spec-row"><span>Software</span><strong>${phone.specs.os}</strong></div>
          <div class="modal-spec-row"><span>Chassis</span><strong>${phone.specs.build}</strong></div>
        </div>

        <div style="display:flex; gap:10px; flex-wrap:wrap;">
          <button type="button" class="btn btn-primary" id="modal-add-cart" style="flex:1;">Add to Cart — ${formatPrice(price)}</button>
          <button type="button" class="btn btn-secondary" id="modal-toggle-compare">${isCompared ? '✓ In Compare' : '+ Compare'}</button>
        </div>
      </div>
    `;

    body.querySelectorAll('[data-modal-swatch]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.cardSelections[phoneId].colorIdx = Number(btn.dataset.modalSwatch);
        renderModalContent();
        renderProducts();
      });
    });

    body.querySelectorAll('[data-modal-storage]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.cardSelections[phoneId].storageIdx = Number(btn.dataset.modalStorage);
        renderModalContent();
        renderProducts();
      });
    });

    document.getElementById('modal-add-cart').addEventListener('click', () => {
      addPhoneToCart(phoneId);
      modal.classList.add('hidden');
      openCartDrawer();
    });

    document.getElementById('modal-toggle-compare').addEventListener('click', () => {
      toggleCompare(phoneId);
      renderModalContent();
    });
  }

  renderModalContent();
  modal.classList.remove('hidden');
}

// ==========================================================================
// Countdown Timer
// ==========================================================================

function startCountdown() {
  let secondsRemaining = 8 * 3600 + 42 * 60 + 19;
  const hrsEl = document.getElementById('timer-hours');
  const minsEl = document.getElementById('timer-mins');
  const secsEl = document.getElementById('timer-secs');

  setInterval(() => {
    secondsRemaining = secondsRemaining > 0 ? secondsRemaining - 1 : 8 * 3600;
    const h = Math.floor(secondsRemaining / 3600);
    const m = Math.floor((secondsRemaining % 3600) / 60);
    const s = secondsRemaining % 60;
    hrsEl.textContent = String(h).padStart(2, '0');
    minsEl.textContent = String(m).padStart(2, '0');
    secsEl.textContent = String(s).padStart(2, '0');
  }, 1000);
}

// ==========================================================================
// Event Listeners & Initialization
// ==========================================================================

function bindEvents() {
  // Currency switch
  document.querySelectorAll('.currency-btn').forEach((btn) => {
    if (btn.dataset.currency === state.currency) btn.classList.add('active');
    else btn.classList.remove('active');

    btn.addEventListener('click', () => {
      state.currency = btn.dataset.currency;
      localStorage.setItem('apex_currency', state.currency);
      document.querySelectorAll('.currency-btn').forEach((b) => b.classList.toggle('active', b === btn));
      renderProducts();
      renderAccessories();
      renderCompareTable();
      renderCart();
      showToast(`Prices switched to ${state.currency}`);
    });
  });

  // Search
  document.getElementById('global-search').addEventListener('input', (e) => {
    state.search = e.target.value;
    renderProducts();
  });

  // Brand filters
  document.getElementById('brand-filters').addEventListener('click', (e) => {
    const btn = e.target.closest('.filter-pill');
    if (!btn) return;
    state.brand = btn.dataset.brand;
    document.querySelectorAll('.filter-pill').forEach((b) => b.classList.toggle('active', b === btn));
    renderProducts();
  });

  // Category filters
  document.getElementById('category-filters').addEventListener('click', (e) => {
    const btn = e.target.closest('.cat-tab');
    if (!btn) return;
    state.category = btn.dataset.category;
    document.querySelectorAll('.cat-tab').forEach((b) => b.classList.toggle('active', b === btn));
    renderProducts();
  });

  // Flash deals CTA
  document.getElementById('filter-deals-btn').addEventListener('click', () => {
    state.brand = 'all';
    state.category = 'deals';
    document.querySelectorAll('.filter-pill').forEach((b) => b.classList.toggle('active', b.dataset.brand === 'all'));
    document.querySelectorAll('.cat-tab').forEach((b) => b.classList.toggle('active', b.dataset.category === 'deals'));
    renderProducts();
    document.getElementById('shop').scrollIntoView({ behavior: 'smooth' });
  });

  // Sort
  document.getElementById('sort-select').addEventListener('change', (e) => {
    state.sort = e.target.value;
    renderProducts();
  });

  // Reset filters
  document.getElementById('reset-filters-btn').addEventListener('click', () => {
    state.brand = 'all';
    state.category = 'all';
    state.search = '';
    state.sort = 'featured';
    document.getElementById('global-search').value = '';
    document.getElementById('sort-select').value = 'featured';
    document.querySelectorAll('.filter-pill').forEach((b) => b.classList.toggle('active', b.dataset.brand === 'all'));
    document.querySelectorAll('.cat-tab').forEach((b) => b.classList.toggle('active', b.dataset.category === 'all'));
    renderProducts();
  });

  // Product Grid delegation
  document.getElementById('product-grid').addEventListener('click', (e) => {
    const target = e.target.closest('[data-action]');
    if (!target) return;
    const action = target.dataset.action;
    const id = target.dataset.id;

    if (action === 'toggle-compare') {
      e.stopPropagation();
      toggleCompare(id);
    } else if (action === 'swatch') {
      state.cardSelections[id].colorIdx = Number(target.dataset.idx);
      renderProducts();
    } else if (action === 'storage') {
      state.cardSelections[id].storageIdx = Number(target.dataset.idx);
      renderProducts();
    } else if (action === 'add-cart') {
      addPhoneToCart(id);
    } else if (action === 'quick-view') {
      openProductModal(id);
    }
  });

  // Accessories Grid delegation
  document.getElementById('accessories-grid').addEventListener('click', (e) => {
    const btn = e.target.closest('[data-action="add-accessory"]');
    if (!btn) return;
    addAccessoryToCart(btn.dataset.id);
  });

  // Compare selectors & table actions
  [0, 1, 2].forEach((slot) => {
    document.getElementById(`compare-slot-${slot}`).addEventListener('change', (e) => {
      state.compareIds[slot] = e.target.value;
      renderProducts();
      renderCompareTable();
    });
  });

  document.getElementById('clear-compare-btn').addEventListener('click', () => {
    state.compareIds = ['iphone-16-pro-max', 'galaxy-s25-ultra', 'pixel-9-pro-xl'];
    renderProducts();
    renderCompareTable();
    showToast('Comparison reset to top 3 flagships.');
  });

  document.getElementById('compare-container').addEventListener('click', (e) => {
    const btn = e.target.closest('[data-action="add-cart"]');
    if (!btn) return;
    addPhoneToCart(btn.dataset.id);
  });

  // Cart drawer controls
  document.getElementById('open-cart-btn').addEventListener('click', openCartDrawer);
  document.getElementById('close-cart-btn').addEventListener('click', closeCartDrawer);
  document.getElementById('cart-backdrop').addEventListener('click', closeCartDrawer);

  document.getElementById('cart-items-container').addEventListener('click', (e) => {
    const btn = e.target.closest('[data-cart-action]');
    if (!btn) return;
    const action = btn.dataset.cartAction;
    const key = btn.dataset.key;
    const item = state.cart.find((i) => i.key === key);
    if (!item) return;

    if (action === 'inc') {
      item.qty += 1;
    } else if (action === 'dec') {
      item.qty -= 1;
      if (item.qty <= 0) state.cart = state.cart.filter((i) => i.key !== key);
    } else if (action === 'remove') {
      state.cart = state.cart.filter((i) => i.key !== key);
    }
    saveCart();
    renderCart();
  });

  // Promo code
  document.getElementById('promo-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const input = document.getElementById('promo-input');
    const status = document.getElementById('promo-status');
    const code = input.value.trim().toUpperCase();

    status.classList.remove('hidden', 'error');
    if (PROMO_CODES[code]) {
      state.promoCode = code;
      localStorage.setItem('apex_promo', code);
      status.textContent = `Code ${code} applied (${PROMO_CODES[code] * 100}% off)!`;
      renderCart();
    } else {
      status.classList.add('error');
      status.textContent = 'Invalid promo code. Try APEX10.';
    }
  });

  // Modals
  document.getElementById('close-product-modal').addEventListener('click', () => {
    document.getElementById('product-modal').classList.add('hidden');
  });

  document.getElementById('product-modal').addEventListener('click', (e) => {
    if (e.target.id === 'product-modal') e.target.classList.add('hidden');
  });

  // Checkout Flow
  const checkoutModal = document.getElementById('checkout-modal');
  document.getElementById('checkout-btn').addEventListener('click', () => {
    if (state.cart.length === 0) return;
    closeCartDrawer();
    const { total, totalQty } = calculateCartTotals();
    document.getElementById('checkout-item-summary').textContent = `${totalQty} ${totalQty === 1 ? 'item' : 'items'}`;
    document.getElementById('checkout-final-total').textContent = formatPrice(total);
    document.getElementById('checkout-form-view').classList.remove('hidden');
    document.getElementById('checkout-success-view').classList.add('hidden');
    checkoutModal.classList.remove('hidden');
  });

  document.getElementById('close-checkout-modal').addEventListener('click', () => {
    checkoutModal.classList.add('hidden');
  });

  document.getElementById('checkout-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const ref = `APX-${Math.floor(1000 + Math.random() * 9000)}`;
    document.getElementById('order-ref-code').textContent = `#${ref}`;
    document.getElementById('checkout-form-view').classList.add('hidden');
    document.getElementById('checkout-success-view').classList.remove('hidden');
    state.cart = [];
    saveCart();
    renderCart();
  });

  document.getElementById('continue-shopping-btn').addEventListener('click', () => {
    checkoutModal.classList.add('hidden');
  });

  // Newsletter
  document.getElementById('newsletter-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const emailInput = document.getElementById('newsletter-email');
    showToast(`Subscribed ${emailInput.value} for launch alerts!`);
    emailInput.value = '';
  });

  // Mobile Menu
  const menuBtn = document.getElementById('mobile-menu-btn');
  const navLinks = document.getElementById('nav-links');
  menuBtn.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('open');
    menuBtn.setAttribute('aria-expanded', String(isOpen));
  });
  navLinks.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('open');
      menuBtn.setAttribute('aria-expanded', 'false');
    });
  });

  // Escape key closes overlays
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeCartDrawer();
      document.getElementById('product-modal').classList.add('hidden');
      checkoutModal.classList.add('hidden');
    }
  });
}

// ==========================================================================
// Init
// ==========================================================================

document.addEventListener('DOMContentLoaded', () => {
  bindEvents();
  renderProducts();
  renderAccessories();
  renderCompareTable();
  renderCart();
  startCountdown();
});
