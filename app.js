// ==========================================================================
// ELEGANCE HAUTE COUTURE BOUTIQUE APPLICATION LOGIC
// Tagline: "Dress Beautifully. Feel Unforgettable."
// ==========================================================================

import { BRAND, CATEGORIES, PRODUCTS, TESTIMONIALS, INSTAGRAM_POSTS, PROMO_OFFERS } from './data.js';

// Application State
const state = {
  products: [...PRODUCTS],
  filteredProducts: [...PRODUCTS],
  selectedCategory: 'all',
  selectedSize: null,
  selectedColor: null,
  maxPrice: 1500,
  searchQuery: '',
  sortBy: 'featured',
  
  // Shopping & Wishlist
  cart: JSON.parse(localStorage.getItem('elegance_cart') || '[]'),
  wishlist: JSON.parse(localStorage.getItem('elegance_wishlist') || '[]'),
  appliedPromo: null,
  
  // Currency Conversion
  currentCurrency: 'USD',
  currencyRates: {
    USD: { symbol: '$', rate: 1.0 },
    EUR: { symbol: '€', rate: 0.92 },
    GBP: { symbol: '£', rate: 0.79 },
    INR: { symbol: '₹', rate: 86.5 },
    AED: { symbol: 'AED ', rate: 3.67 }
  },

  // Active Quick View Item
  quickViewProduct: null,
  selectedQuickViewSize: 'S',
  selectedQuickViewColor: null,

  // Hero Slider
  currentSlide: 0,
  slideInterval: null
};

// ==========================================================================
// INITIALIZATION
// ==========================================================================
document.addEventListener('DOMContentLoaded', () => {
  initLucideIcons();
  initHeroSlider();
  initCountdownTimer();
  renderSidebarCategories();
  renderProducts();
  renderTestimonials();
  renderInstagramGallery();
  updateCartUI();
  updateWishlistUI();
  setupEventListeners();
});

function initLucideIcons() {
  if (window.lucide) {
    window.lucide.createIcons();
  }
}

// Format Price with Currency
function formatCurrency(amountInUSD) {
  const currencyInfo = state.currencyRates[state.currentCurrency] || state.currencyRates.USD;
  const converted = Math.round(amountInUSD * currencyInfo.rate);
  return `${currencyInfo.symbol}${converted.toLocaleString()}`;
}

// ==========================================================================
// HERO SLIDER
// ==========================================================================
function initHeroSlider() {
  const slides = document.querySelectorAll('.hero-slide');
  const dots = document.querySelectorAll('.indicator-dot');
  if (!slides.length) return;

  function showSlide(index) {
    slides.forEach((s, i) => {
      s.classList.toggle('active', i === index);
    });
    dots.forEach((d, i) => {
      d.classList.toggle('active', i === index);
    });
    state.currentSlide = index;
  }

  function nextSlide() {
    let next = (state.currentSlide + 1) % slides.length;
    showSlide(next);
  }

  function prevSlide() {
    let prev = (state.currentSlide - 1 + slides.length) % slides.length;
    showSlide(prev);
  }

  document.getElementById('heroNextBtn')?.addEventListener('click', () => {
    nextSlide();
    resetSlideTimer();
  });

  document.getElementById('heroPrevBtn')?.addEventListener('click', () => {
    prevSlide();
    resetSlideTimer();
  });

  dots.forEach(dot => {
    dot.addEventListener('click', (e) => {
      const idx = parseInt(e.target.dataset.index, 10);
      showSlide(idx);
      resetSlideTimer();
    });
  });

  function startSlideTimer() {
    state.slideInterval = setInterval(nextSlide, 6500);
  }

  function resetSlideTimer() {
    clearInterval(state.slideInterval);
    startSlideTimer();
  }

  startSlideTimer();
}

// ==========================================================================
// COUNTDOWN TIMER & PROMO
// ==========================================================================
function initCountdownTimer() {
  const hoursEl = document.getElementById('hoursNum');
  const minutesEl = document.getElementById('minutesNum');
  const secondsEl = document.getElementById('secondsNum');

  let totalSeconds = (8 * 3600) + (42 * 60) + 19;

  setInterval(() => {
    if (totalSeconds > 0) {
      totalSeconds--;
      const h = Math.floor(totalSeconds / 3600);
      const m = Math.floor((totalSeconds % 3600) / 60);
      const s = totalSeconds % 60;

      if (hoursEl) hoursEl.textContent = String(h).padStart(2, '0');
      if (minutesEl) minutesEl.textContent = String(m).padStart(2, '0');
      if (secondsEl) secondsEl.textContent = String(s).padStart(2, '0');
    }
  }, 1000);

  // Copy Promo Code Button
  const promoBox = document.getElementById('promoCodeBtn');
  const copyToast = document.getElementById('codeCopiedToast');
  if (promoBox) {
    promoBox.addEventListener('click', () => {
      navigator.clipboard.writeText('SOIRÉE20').then(() => {
        if (copyToast) {
          copyToast.classList.add('show');
          setTimeout(() => copyToast.classList.remove('show'), 3000);
        }
        showToast('Promo code SOIRÉE20 copied to clipboard!');
      });
    });
  }

  // Mini copy in announcement bar
  document.querySelector('.copy-promo-mini')?.addEventListener('click', () => {
    navigator.clipboard.writeText('SOIRÉE20').then(() => {
      showToast('Promo code SOIRÉE20 copied!');
    });
  });
}

// ==========================================================================
// PRODUCTS RENDERING & FILTERING
// ==========================================================================
function renderSidebarCategories() {
  const container = document.getElementById('sidebarCategoryList');
  if (!container) return;

  container.innerHTML = CATEGORIES.map(cat => `
    <li>
      <button class="sidebar-cat-btn ${state.selectedCategory === cat.id ? 'active' : ''}" data-category="${cat.id}">
        <span>${cat.name}</span>
        <span class="count">${cat.count}</span>
      </button>
    </li>
  `).join('');

  container.querySelectorAll('.sidebar-cat-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const catId = e.currentTarget.dataset.category;
      setCategory(catId);
    });
  });
}

function applyFilters() {
  let list = [...state.products];

  // Category filter
  if (state.selectedCategory !== 'all') {
    list = list.filter(p => p.categories.includes(state.selectedCategory));
  }

  // Size filter
  if (state.selectedSize) {
    list = list.filter(p => p.sizes.includes(state.selectedSize));
  }

  // Color filter
  if (state.selectedColor) {
    list = list.filter(p => p.colors.some(c => c.name.toLowerCase() === state.selectedColor.toLowerCase()));
  }

  // Price filter
  list = list.filter(p => p.price <= state.maxPrice);

  // Search keyword filter
  if (state.searchQuery.trim()) {
    const q = state.searchQuery.toLowerCase().trim();
    list = list.filter(p => 
      p.name.toLowerCase().includes(q) ||
      p.subtitle.toLowerCase().includes(q) ||
      p.description.toLowerCase().includes(q) ||
      p.details.some(d => d.toLowerCase().includes(q))
    );
  }

  // Sorting
  switch (state.sortBy) {
    case 'price-asc':
      list.sort((a, b) => a.price - b.price);
      break;
    case 'price-desc':
      list.sort((a, b) => b.price - a.price);
      break;
    case 'rating':
      list.sort((a, b) => b.rating - a.rating);
      break;
    case 'newest':
      list.sort((a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0));
      break;
    default: // featured
      list.sort((a, b) => (b.isBestSeller ? 1 : 0) - (a.isBestSeller ? 1 : 0));
      break;
  }

  state.filteredProducts = list;
  renderProducts();
  renderActiveFilterChips();
  updateFilterBadges();
}

function renderProducts() {
  const grid = document.getElementById('productsGrid');
  const countEl = document.getElementById('catalogCount');
  const emptyEl = document.getElementById('noProductsFound');

  if (!grid) return;

  if (countEl) {
    countEl.textContent = `Showing ${state.filteredProducts.length} Haute Creations`;
  }

  if (state.filteredProducts.length === 0) {
    grid.innerHTML = '';
    if (emptyEl) emptyEl.style.display = 'block';
    return;
  } else {
    if (emptyEl) emptyEl.style.display = 'none';
  }

  grid.innerHTML = state.filteredProducts.map(product => {
    const isWishlisted = state.wishlist.includes(product.id);
    const colorSwatchesHtml = product.colors.map(c => `
      <span class="mini-swatch" title="${c.name}" style="background-color: ${c.hex};"></span>
    `).join('');

    return `
      <article class="product-card" data-id="${product.id}">
        <div class="card-media">
          <img src="${product.primaryImage}" alt="${product.name}" class="card-img-primary" loading="lazy">
          <img src="${product.secondaryImage}" alt="${product.name} alternate view" class="card-img-secondary" loading="lazy">
          
          <span class="card-badge">${product.badge}</span>
          
          <button class="card-wishlist-btn ${isWishlisted ? 'active' : ''}" data-id="${product.id}" aria-label="Save to Wishlist" title="Save to Wishlist">
            <i data-lucide="heart"></i>
          </button>
          
          <button class="card-quick-view-btn" data-id="${product.id}">
            Quick View & Details
          </button>
        </div>

        <div class="card-details">
          <div class="card-palette-row">
            ${colorSwatchesHtml}
          </div>

          <h3 class="card-title" data-id="${product.id}">${product.name}</h3>
          <p class="card-subtitle">${product.subtitle}</p>

          <div class="card-rating">
            <span class="stars">★★★★★</span>
            <span class="count">${product.rating} (${product.reviewCount})</span>
          </div>

          <div class="card-footer">
            <div class="card-pricing">
              <span class="price-current">${formatCurrency(product.price)}</span>
              ${product.originalPrice ? `<span class="price-original">${formatCurrency(product.originalPrice)}</span>` : ''}
            </div>

            <button class="card-add-btn" data-id="${product.id}">
              <i data-lucide="shopping-bag"></i>
              <span>Add to Bag</span>
            </button>
          </div>
        </div>
      </article>
    `;
  }).join('');

  initLucideIcons();
  attachCardEvents();
}

function attachCardEvents() {
  // Wishlist toggle
  document.querySelectorAll('.card-wishlist-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const id = btn.dataset.id;
      toggleWishlist(id);
    });
  });

  // Quick view triggers
  document.querySelectorAll('.card-quick-view-btn, .card-title').forEach(el => {
    el.addEventListener('click', (e) => {
      const id = el.dataset.id || el.closest('.product-card').dataset.id;
      openQuickView(id);
    });
  });

  // Add to Bag quick trigger
  document.querySelectorAll('.card-add-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const id = btn.dataset.id;
      const product = PRODUCTS.find(p => p.id === id);
      if (product) {
        addToCart(product, product.sizes[1] || product.sizes[0], product.colors[0].name);
      }
    });
  });
}

function setCategory(categoryId) {
  state.selectedCategory = categoryId;

  // Update category tab buttons
  document.querySelectorAll('.category-tab').forEach(tab => {
    const active = tab.dataset.category === categoryId;
    tab.classList.toggle('active', active);
    tab.setAttribute('aria-selected', active);
  });

  // Update primary nav links
  document.querySelectorAll('.cat-nav-link').forEach(link => {
    link.classList.toggle('active', link.dataset.category === categoryId);
  });

  renderSidebarCategories();
  applyFilters();
}

function renderActiveFilterChips() {
  const container = document.getElementById('activeFilterChips');
  if (!container) return;

  const chips = [];

  if (state.selectedCategory !== 'all') {
    const cat = CATEGORIES.find(c => c.id === state.selectedCategory);
    if (cat) {
      chips.push({
        label: `Collection: ${cat.name}`,
        onRemove: () => setCategory('all')
      });
    }
  }

  if (state.selectedSize) {
    chips.push({
      label: `Size: ${state.selectedSize}`,
      onRemove: () => {
        state.selectedSize = null;
        document.querySelectorAll('.size-chip').forEach(c => c.classList.remove('active'));
        applyFilters();
      }
    });
  }

  if (state.selectedColor) {
    chips.push({
      label: `Color: ${state.selectedColor}`,
      onRemove: () => {
        state.selectedColor = null;
        document.querySelectorAll('.swatch-btn').forEach(b => b.classList.remove('active'));
        document.getElementById('selectedColorLabel').textContent = 'All Palettes';
        applyFilters();
      }
    });
  }

  if (state.maxPrice < 1500) {
    chips.push({
      label: `Max: ${formatCurrency(state.maxPrice)}`,
      onRemove: () => {
        state.maxPrice = 1500;
        const slider = document.getElementById('priceRangeSlider');
        if (slider) slider.value = 1500;
        document.getElementById('priceRangeIndicator').textContent = formatCurrency(1500);
        applyFilters();
      }
    });
  }

  if (state.searchQuery.trim()) {
    chips.push({
      label: `Keyword: "${state.searchQuery}"`,
      onRemove: () => {
        state.searchQuery = '';
        const searchInput = document.getElementById('catalogSearchInput');
        if (searchInput) searchInput.value = '';
        document.getElementById('clearSearchBtn').style.display = 'none';
        applyFilters();
      }
    });
  }

  container.innerHTML = chips.map((c, i) => `
    <div class="filter-chip">
      <span>${c.label}</span>
      <button data-chip-idx="${i}">&times;</button>
    </div>
  `).join('');

  container.querySelectorAll('button').forEach((btn, i) => {
    btn.addEventListener('click', () => {
      chips[i].onRemove();
    });
  });
}

function updateFilterBadges() {
  let count = 0;
  if (state.selectedCategory !== 'all') count++;
  if (state.selectedSize) count++;
  if (state.selectedColor) count++;
  if (state.maxPrice < 1500) count++;
  if (state.searchQuery.trim()) count++;

  const badge = document.getElementById('activeFilterBadge');
  if (badge) {
    if (count > 0) {
      badge.textContent = count;
      badge.style.display = 'inline-flex';
    } else {
      badge.style.display = 'none';
    }
  }
}

// ==========================================================================
// QUICK VIEW MODAL
// ==========================================================================
function openQuickView(productId) {
  const product = PRODUCTS.find(p => p.id === productId);
  if (!product) return;

  state.quickViewProduct = product;
  state.selectedQuickViewSize = product.sizes[1] || product.sizes[0];
  state.selectedQuickViewColor = product.colors[0].name;

  const content = document.getElementById('quickViewContent');
  if (!content) return;

  const thumbsHtml = product.gallery.map((img, idx) => `
    <button class="qv-thumb-btn ${idx === 0 ? 'active' : ''}" data-idx="${idx}">
      <img src="${img}" alt="${product.name} thumbnail ${idx + 1}">
    </button>
  `).join('');

  const colorsHtml = product.colors.map((c, idx) => `
    <div class="qv-palette-pill ${idx === 0 ? 'active' : ''}" data-color="${c.name}">
      <span class="mini-swatch" style="background-color: ${c.hex};"></span>
      <span>${c.name}</span>
    </div>
  `).join('');

  const sizesHtml = product.sizes.map((s, idx) => `
    <button class="qv-size-btn ${s === state.selectedQuickViewSize ? 'active' : ''}" data-size="${s}">
      ${s}
    </button>
  `).join('');

  content.innerHTML = `
    <div class="qv-gallery-col">
      <div class="qv-main-img-box">
        <img src="${product.gallery[0]}" alt="${product.name}" id="qvMainImg" class="qv-main-img">
      </div>
      <div class="qv-thumbs-row">
        ${thumbsHtml}
      </div>
    </div>

    <div class="qv-details-col">
      <span class="qv-badge">✦ ${product.badge} ✦</span>
      <h2 class="qv-title">${product.name}</h2>
      <p class="qv-subtitle">${product.subtitle}</p>

      <div class="qv-pricing">
        <span class="qv-price">${formatCurrency(product.price)}</span>
        ${product.originalPrice ? `<span class="qv-orig-price">${formatCurrency(product.originalPrice)}</span>` : ''}
      </div>

      <!-- Color Swatches -->
      <div class="qv-palette-section">
        <div class="qv-section-label">
          <span>Palette: <strong id="qvColorLabel">${state.selectedQuickViewColor}</strong></span>
        </div>
        <div class="qv-palette-options">
          ${colorsHtml}
        </div>
      </div>

      <!-- Size Selection -->
      <div class="qv-size-section">
        <div class="qv-section-label">
          <span>Atelier Size: <strong id="qvSizeLabel">${state.selectedQuickViewSize}</strong></span>
          <span class="qv-size-guide-link" id="qvSizeGuideLink">Size & Fit Guide</span>
        </div>
        <div class="qv-size-options">
          ${sizesHtml}
        </div>
      </div>

      <div class="qv-stock-urgency">
        <i data-lucide="alert-circle"></i>
        <span>Only ${product.stock} bespoke units available in this edition</span>
      </div>

      <!-- Actions -->
      <div class="qv-actions-row">
        <button class="btn btn-gold qv-add-cart-btn" id="qvAddToCartBtn">
          <i data-lucide="shopping-bag"></i> Add to Bag &bull; ${formatCurrency(product.price)}
        </button>
        <button class="card-wishlist-btn ${state.wishlist.includes(product.id) ? 'active' : ''}" id="qvWishlistBtn">
          <i data-lucide="heart"></i>
        </button>
      </div>

      <!-- Accordions -->
      <div class="qv-accordions">
        <div class="qv-accordion-item">
          <button class="qv-accordion-btn">
            <span>The Silhouette & Description</span>
            <i data-lucide="chevron-down"></i>
          </button>
          <div class="qv-accordion-panel">
            <p>${product.description}</p>
          </div>
        </div>

        <div class="qv-accordion-item">
          <button class="qv-accordion-btn">
            <span>Couture Specifications & Care</span>
            <i data-lucide="chevron-down"></i>
          </button>
          <div class="qv-accordion-panel">
            <ul>
              ${product.details.map(d => `<li>${d}</li>`).join('')}
            </ul>
          </div>
        </div>

        <div class="qv-accordion-item">
          <button class="qv-accordion-btn">
            <span>White Glove Delivery & Compliments</span>
            <i data-lucide="chevron-down"></i>
          </button>
          <div class="qv-accordion-panel">
            <p>Delivered in signature gold-embossed keepsake hard-box with silk tissue, cedar hanger, and serialized certificate of authenticity. 14-day complimentary courier returns.</p>
          </div>
        </div>
      </div>
    </div>
  `;

  initLucideIcons();

  // Thumbnail click
  content.querySelectorAll('.qv-thumb-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      content.querySelectorAll('.qv-thumb-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const idx = btn.dataset.idx;
      const mainImg = document.getElementById('qvMainImg');
      if (mainImg) mainImg.src = product.gallery[idx];
    });
  });

  // Color click
  content.querySelectorAll('.qv-palette-pill').forEach(pill => {
    pill.addEventListener('click', () => {
      content.querySelectorAll('.qv-palette-pill').forEach(p => p.classList.remove('active'));
      pill.classList.add('active');
      state.selectedQuickViewColor = pill.dataset.color;
      document.getElementById('qvColorLabel').textContent = state.selectedQuickViewColor;
    });
  });

  // Size click
  content.querySelectorAll('.qv-size-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      content.querySelectorAll('.qv-size-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      state.selectedQuickViewSize = btn.dataset.size;
      document.getElementById('qvSizeLabel').textContent = state.selectedQuickViewSize;
    });
  });

  // Add to cart inside modal
  document.getElementById('qvAddToCartBtn')?.addEventListener('click', () => {
    addToCart(product, state.selectedQuickViewSize, state.selectedQuickViewColor);
    closeModal('quickViewModal');
  });

  // Wishlist inside modal
  document.getElementById('qvWishlistBtn')?.addEventListener('click', (e) => {
    toggleWishlist(product.id);
    const btn = e.currentTarget;
    btn.classList.toggle('active', state.wishlist.includes(product.id));
    initLucideIcons();
  });

  // Size guide trigger
  document.getElementById('qvSizeGuideLink')?.addEventListener('click', () => {
    openModal('sizeGuideModal');
  });

  openModal('quickViewModal');
}

// ==========================================================================
// SHOPPING CART & CALCULATIONS
// ==========================================================================
function addToCart(product, size = 'S', color = 'Champagne Gold') {
  const existingIdx = state.cart.findIndex(
    item => item.id === product.id && item.size === size && item.color === color
  );

  if (existingIdx > -1) {
    state.cart[existingIdx].quantity += 1;
  } else {
    state.cart.push({
      id: product.id,
      name: product.name,
      subtitle: product.subtitle,
      price: product.price,
      image: product.primaryImage,
      size: size,
      color: color,
      quantity: 1
    });
  }

  saveCart();
  updateCartUI();
  showToast(`Added ${product.name} to your shopping bag.`);
  openDrawer('cartDrawer');
}

function updateCartItemQty(index, delta) {
  if (!state.cart[index]) return;
  state.cart[index].quantity += delta;
  if (state.cart[index].quantity <= 0) {
    state.cart.splice(index, 1);
  }
  saveCart();
  updateCartUI();
}

function removeCartItem(index) {
  state.cart.splice(index, 1);
  saveCart();
  updateCartUI();
}

function saveCart() {
  localStorage.setItem('elegance_cart', JSON.stringify(state.cart));
}

function updateCartUI() {
  const count = state.cart.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = state.cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

  // Headers & Counters
  const countBadge = document.getElementById('cartCount');
  const headerTotal = document.getElementById('cartHeaderTotal');
  const drawerCount = document.getElementById('cartDrawerCount');

  if (countBadge) countBadge.textContent = count;
  if (headerTotal) headerTotal.textContent = formatCurrency(subtotal);
  if (drawerCount) drawerCount.textContent = `(${count})`;

  // Shipping progress bar
  const threshold = BRAND.freeShippingThreshold;
  const progressText = document.getElementById('shippingProgressText');
  const progressBar = document.getElementById('shippingProgressBar');

  if (subtotal >= threshold) {
    if (progressText) progressText.innerHTML = `✦ You've unlocked <strong>Complimentary Express White Glove Delivery</strong>`;
    if (progressBar) progressBar.style.width = '100%';
  } else {
    const diff = threshold - subtotal;
    if (progressText) progressText.textContent = `Add ${formatCurrency(diff)} more for Complimentary Express White Glove Delivery`;
    const pct = Math.min(100, Math.round((subtotal / threshold) * 100));
    if (progressBar) progressBar.style.width = `${pct}%`;
  }

  // Cart Items List
  const itemsContainer = document.getElementById('cartItemsContainer');
  const cartFooter = document.getElementById('cartDrawerFooter');

  if (itemsContainer) {
    if (state.cart.length === 0) {
      itemsContainer.innerHTML = `
        <div class="drawer-empty-state">
          <i data-lucide="shopping-bag" class="drawer-empty-icon"></i>
          <h4>Your Bag is Empty</h4>
          <p>Explore our party wear and evening gown creations to begin curating your ensemble.</p>
          <a href="#catalog" class="btn btn-gold-outline" id="cartEmptyShopBtn">Peruse Creations</a>
        </div>
      `;
      document.getElementById('cartEmptyShopBtn')?.addEventListener('click', () => {
        closeDrawer('cartDrawer');
      });
      if (cartFooter) cartFooter.style.display = 'none';
    } else {
      if (cartFooter) cartFooter.style.display = 'block';

      itemsContainer.innerHTML = state.cart.map((item, idx) => `
        <div class="cart-item-row">
          <img src="${item.image}" alt="${item.name}" class="cart-item-thumb">
          <div class="cart-item-info">
            <h4 class="cart-item-name">${item.name}</h4>
            <div class="cart-item-specs">Size: ${item.size} &bull; Color: ${item.color}</div>
            <div class="cart-item-price">${formatCurrency(item.price * item.quantity)}</div>
            
            <div class="cart-item-qty-row">
              <div class="qty-counter">
                <button class="qty-btn" data-action="dec" data-idx="${idx}">-</button>
                <span class="qty-val">${item.quantity}</span>
                <button class="qty-btn" data-action="inc" data-idx="${idx}">+</button>
              </div>
              <button class="cart-item-remove" data-idx="${idx}">Remove</button>
            </div>
          </div>
        </div>
      `).join('');

      // Events
      itemsContainer.querySelectorAll('.qty-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          const idx = parseInt(btn.dataset.idx, 10);
          const delta = btn.dataset.action === 'inc' ? 1 : -1;
          updateCartItemQty(idx, delta);
        });
      });

      itemsContainer.querySelectorAll('.cart-item-remove').forEach(btn => {
        btn.addEventListener('click', () => {
          const idx = parseInt(btn.dataset.idx, 10);
          removeCartItem(idx);
        });
      });
    }
  }

  // Summary Lines Calculation
  let discount = 0;
  if (state.appliedPromo) {
    discount = Math.round(subtotal * (state.appliedPromo.discountPercent / 100));
  }
  const total = Math.max(0, subtotal - discount);

  const subtotalEl = document.getElementById('cartSubtotal');
  const discountLine = document.getElementById('discountLine');
  const discountEl = document.getElementById('cartDiscount');
  const totalEl = document.getElementById('cartTotal');

  if (subtotalEl) subtotalEl.textContent = formatCurrency(subtotal);
  if (discountLine) {
    if (discount > 0) {
      discountLine.style.display = 'flex';
      discountEl.textContent = `-${formatCurrency(discount)}`;
    } else {
      discountLine.style.display = 'none';
    }
  }
  if (totalEl) totalEl.textContent = formatCurrency(total);

  initLucideIcons();
}

// ==========================================================================
// WISHLIST FUNCTIONALITY
// ==========================================================================
function toggleWishlist(productId) {
  const idx = state.wishlist.indexOf(productId);
  const product = PRODUCTS.find(p => p.id === productId);

  if (idx > -1) {
    state.wishlist.splice(idx, 1);
    showToast(`Removed from your saved pieces.`);
  } else {
    state.wishlist.push(productId);
    showToast(`Saved ${product ? product.name : 'piece'} to your Wishlist.`);
  }

  localStorage.setItem('elegance_wishlist', JSON.stringify(state.wishlist));
  updateWishlistUI();
  renderProducts();
}

function updateWishlistUI() {
  const countBadge = document.getElementById('wishlistCount');
  const drawerCount = document.getElementById('wishlistDrawerCount');
  const container = document.getElementById('wishlistItemsContainer');

  if (countBadge) countBadge.textContent = state.wishlist.length;
  if (drawerCount) drawerCount.textContent = `(${state.wishlist.length})`;

  if (container) {
    if (state.wishlist.length === 0) {
      container.innerHTML = `
        <div class="drawer-empty-state">
          <i data-lucide="heart" class="drawer-empty-icon"></i>
          <h4>Your Wishlist is Empty</h4>
          <p>Curate your dream party wardrobe by tapping the heart icon on any design.</p>
          <a href="#catalog" class="btn btn-gold-outline" id="wishlistEmptyShopBtn">Explore Designs</a>
        </div>
      `;
      document.getElementById('wishlistEmptyShopBtn')?.addEventListener('click', () => {
        closeDrawer('wishlistDrawer');
      });
    } else {
      const items = state.wishlist.map(id => PRODUCTS.find(p => p.id === id)).filter(Boolean);

      container.innerHTML = items.map(p => `
        <div class="wishlist-item-card">
          <img src="${p.primaryImage}" alt="${p.name}" class="wishlist-thumb">
          <div class="wishlist-item-info">
            <h4 class="wishlist-title">${p.name}</h4>
            <div class="wishlist-price">${formatCurrency(p.price)}</div>
            <div class="d-flex gap-2">
              <button class="btn btn-sm btn-gold move-to-bag-btn" data-id="${p.id}">
                Move to Bag
              </button>
              <button class="btn btn-sm btn-text remove-wish-btn" data-id="${p.id}">
                Remove
              </button>
            </div>
          </div>
        </div>
      `).join('');

      container.querySelectorAll('.move-to-bag-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          const id = btn.dataset.id;
          const product = PRODUCTS.find(p => p.id === id);
          if (product) {
            addToCart(product, product.sizes[1] || product.sizes[0], product.colors[0].name);
            toggleWishlist(id);
          }
        });
      });

      container.querySelectorAll('.remove-wish-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          const id = btn.dataset.id;
          toggleWishlist(id);
        });
      });
    }
  }

  initLucideIcons();
}

// ==========================================================================
// TESTIMONIALS & INSTAGRAM RENDERING
// ==========================================================================
function renderTestimonials() {
  const container = document.getElementById('testimonialsGrid');
  if (!container) return;

  container.innerHTML = TESTIMONIALS.map(t => `
    <article class="testimonial-card">
      <div class="test-stars">★★★★★</div>
      <p class="test-quote">"${t.quote}"</p>
      <div class="test-dress-worn">Wore: ${t.dress}</div>
      <div class="test-author-row">
        <img src="${t.avatar}" alt="${t.name}" class="test-avatar">
        <div class="test-author-info">
          <h4>${t.name}</h4>
          <p>${t.title} &bull; ${t.city}</p>
        </div>
      </div>
    </article>
  `).join('');
}

function renderInstagramGallery() {
  const container = document.getElementById('instagramGrid');
  if (!container) return;

  container.innerHTML = INSTAGRAM_POSTS.map(post => `
    <div class="instagram-item" data-product-id="${post.productLink}">
      <img src="${post.image}" alt="${post.caption}" loading="lazy">
      <div class="instagram-overlay">
        <span class="ig-handle">${post.handle}</span>
        <span class="ig-likes">
          <i data-lucide="heart" style="width: 14px; height: 14px; fill: #FFFFFF;"></i>
          ${post.likes}
        </span>
        <span class="ig-shop-btn">✦ Shop This Look ✦</span>
      </div>
    </div>
  `).join('');

  container.querySelectorAll('.instagram-item').forEach(item => {
    item.addEventListener('click', () => {
      const pid = item.dataset.productId;
      openQuickView(pid);
    });
  });

  initLucideIcons();
}

// ==========================================================================
// LIVE SEARCH MODAL
// ==========================================================================
function setupLiveSearch() {
  const searchInput = document.getElementById('searchModalInput');
  const resultsContainer = document.getElementById('searchResultsContainer');
  if (!searchInput || !resultsContainer) return;

  searchInput.addEventListener('input', (e) => {
    const q = e.target.value.toLowerCase().trim();
    if (!q) {
      resultsContainer.innerHTML = `<p class="search-placeholder">Begin typing to preview matching evening and party wear silhouettes.</p>`;
      return;
    }

    const matches = PRODUCTS.filter(p => 
      p.name.toLowerCase().includes(q) ||
      p.subtitle.toLowerCase().includes(q) ||
      p.description.toLowerCase().includes(q) ||
      p.categories.some(c => c.toLowerCase().includes(q))
    );

    if (matches.length === 0) {
      resultsContainer.innerHTML = `
        <div class="text-center py-4">
          <p>No creations found matching "<strong>${q}</strong>".</p>
        </div>
      `;
      return;
    }

    resultsContainer.innerHTML = matches.map(p => `
      <div class="search-result-row" data-id="${p.id}">
        <img src="${p.primaryImage}" alt="${p.name}" class="search-result-thumb">
        <div class="flex-1">
          <h4 style="font-size: 1.1rem; margin-bottom: 0.15rem;">${p.name}</h4>
          <p style="font-size: 0.75rem; color: var(--color-taupe-dark);">${p.subtitle}</p>
        </div>
        <div style="font-family: var(--font-display); font-size: 1.15rem; font-weight: 600;">
          ${formatCurrency(p.price)}
        </div>
      </div>
    `).join('');

    resultsContainer.querySelectorAll('.search-result-row').forEach(row => {
      row.addEventListener('click', () => {
        closeModal('searchModal');
        openQuickView(row.dataset.id);
      });
    });
  });

  // Suggestion Pills
  document.querySelectorAll('.sugg-pill').forEach(pill => {
    pill.addEventListener('click', () => {
      const term = pill.dataset.search;
      searchInput.value = term;
      searchInput.dispatchEvent(new Event('input'));
    });
  });
}

// ==========================================================================
// SECURE CHECKOUT FLOW
// ==========================================================================
function initCheckout() {
  const openCheckoutBtn = document.getElementById('openCheckoutModalBtn');
  if (openCheckoutBtn) {
    openCheckoutBtn.addEventListener('click', () => {
      if (state.cart.length === 0) {
        showToast('Your bag is currently empty.');
        return;
      }
      closeDrawer('cartDrawer');
      populateCheckoutSummary();
      openModal('checkoutModal');
    });
  }

  // Submit Order Button
  const submitBtn = document.getElementById('submitOrderBtn');
  if (submitBtn) {
    submitBtn.addEventListener('click', () => {
      submitCheckout();
    });
  }

  // Credit Card auto formatting
  const cardInput = document.getElementById('cardNum');
  if (cardInput) {
    cardInput.addEventListener('input', (e) => {
      let val = e.target.value.replace(/\D/g, '');
      val = val.substring(0, 16);
      val = val.match(/.{1,4}/g)?.join(' ') || val;
      e.target.value = val;
    });
  }

  // Finish checkout button
  document.getElementById('finishCheckoutBtn')?.addEventListener('click', () => {
    closeModal('checkoutModal');
    resetCheckoutForm();
  });

  // Print Receipt
  document.getElementById('printReceiptBtn')?.addEventListener('click', () => {
    window.print();
  });
}

function populateCheckoutSummary() {
  const list = document.getElementById('checkoutItemsList');
  if (!list) return;

  const subtotal = state.cart.reduce((s, i) => s + (i.price * i.quantity), 0);
  let discount = 0;
  if (state.appliedPromo) {
    discount = Math.round(subtotal * (state.appliedPromo.discountPercent / 100));
  }
  const total = Math.max(0, subtotal - discount);

  list.innerHTML = state.cart.map(item => `
    <div class="checkout-summary-item">
      <img src="${item.image}" alt="${item.name}" class="checkout-item-thumb">
      <div class="checkout-item-details">
        <div class="checkout-item-title">${item.name} &times; ${item.quantity}</div>
        <div class="checkout-item-sub">Size ${item.size} &bull; ${item.color}</div>
      </div>
      <div class="checkout-item-price">${formatCurrency(item.price * item.quantity)}</div>
    </div>
  `).join('');

  document.getElementById('checkoutSubtotal').textContent = formatCurrency(subtotal);
  if (discount > 0) {
    document.getElementById('checkoutDiscountRow').style.display = 'flex';
    document.getElementById('checkoutDiscount').textContent = `-${formatCurrency(discount)}`;
  } else {
    document.getElementById('checkoutDiscountRow').style.display = 'none';
  }
  document.getElementById('checkoutFinalTotal').textContent = formatCurrency(total);
  document.getElementById('checkoutSubmitTotal').textContent = formatCurrency(total);
}

function submitCheckout() {
  const submitBtn = document.getElementById('submitOrderBtn');
  if (!submitBtn) return;

  submitBtn.disabled = true;
  submitBtn.innerHTML = `✦ Encrypting & Submitting Order...`;

  setTimeout(() => {
    // Generate Order ID
    const orderId = `ELG-${Math.floor(100000 + Math.random() * 900000)}`;
    const now = new Date();
    const dateStr = now.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });

    const subtotal = state.cart.reduce((s, i) => s + (i.price * i.quantity), 0);
    let discount = 0;
    if (state.appliedPromo) {
      discount = Math.round(subtotal * (state.appliedPromo.discountPercent / 100));
    }
    const finalTotal = Math.max(0, subtotal - discount);

    const name = `${document.getElementById('checkoutFirstName')?.value || 'Elena'} ${document.getElementById('checkoutLastName')?.value || 'Patron'}`;
    const email = document.getElementById('checkoutEmail')?.value || 'elena.v@example.com';
    const address = document.getElementById('checkoutAddress')?.value || '740 Park Avenue';
    const city = document.getElementById('checkoutCity')?.value || 'New York';

    const receiptCard = document.getElementById('receiptSummaryCard');
    if (receiptCard) {
      receiptCard.innerHTML = `
        <div class="receipt-header-row">
          <div>
            <span class="receipt-id">${orderId}</span>
            <p style="font-size: 0.72rem; color: var(--color-gold);">ELEGANCE PARIS &bull; ATELIER CERTIFICATE</p>
          </div>
          <div class="receipt-date">${dateStr}</div>
        </div>

        <div style="font-size: 0.82rem; margin-bottom: 1.25rem;">
          <p><strong>Deliver To:</strong> ${name}</p>
          <p><strong>Delivery Address:</strong> ${address}, ${city}</p>
          <p><strong>Courier Method:</strong> White Glove Courier (Delivery in 2-3 Days)</p>
          <p><strong>Discreet Tracking:</strong> Dispatched to ${email}</p>
        </div>

        <div style="border-top: 1px solid var(--color-beige); padding-top: 1rem; margin-bottom: 1rem;">
          ${state.cart.map(item => `
            <div style="display: flex; justify-content: space-between; font-size: 0.82rem; margin-bottom: 0.4rem;">
              <span>${item.name} (${item.size}, ${item.color}) &times; ${item.quantity}</span>
              <strong>${formatCurrency(item.price * item.quantity)}</strong>
            </div>
          `).join('')}
        </div>

        <div style="border-top: 1px solid var(--color-beige); padding-top: 0.8rem; display: flex; justify-content: space-between; font-family: var(--font-display); font-size: 1.3rem; font-weight: 600;">
          <span>Paid Total</span>
          <span>${formatCurrency(finalTotal)}</span>
        </div>
      `;
    }

    // Switch Views
    document.getElementById('checkoutFormStep').style.display = 'none';
    document.getElementById('checkoutSummarySidebar').style.display = 'none';
    document.getElementById('checkoutSuccessStep').style.display = 'block';

    // Clear Cart
    state.cart = [];
    saveCart();
    updateCartUI();

    showToast('Order confirmed! An atelier receipt has been generated.');
    initLucideIcons();
  }, 1600);
}

function resetCheckoutForm() {
  document.getElementById('checkoutFormStep').style.display = 'block';
  document.getElementById('checkoutSummarySidebar').style.display = 'flex';
  document.getElementById('checkoutSuccessStep').style.display = 'none';
  const submitBtn = document.getElementById('submitOrderBtn');
  if (submitBtn) {
    submitBtn.disabled = false;
    submitBtn.innerHTML = `<i data-lucide="lock"></i> Place Secure Order &bull; <span id="checkoutSubmitTotal">$0</span>`;
  }
}

// ==========================================================================
// WHATSAPP CONCIERGE WIDGET
// ==========================================================================
function setupWhatsAppConcierge() {
  const fab = document.getElementById('whatsappFab');
  const popup = document.getElementById('whatsappPopup');
  const closeBtn = document.getElementById('waPopupClose');
  const sendBtn = document.getElementById('waSendBtn');
  const customInput = document.getElementById('waCustomMessage');

  if (fab && popup) {
    fab.addEventListener('click', () => {
      popup.classList.toggle('open');
      const tooltip = document.getElementById('whatsappTooltip');
      if (tooltip) tooltip.style.display = 'none';
    });
  }

  if (closeBtn) {
    closeBtn.addEventListener('click', () => {
      popup.classList.remove('open');
    });
  }

  // Pre-configured questions
  document.querySelectorAll('.wa-option-chip').forEach(chip => {
    chip.addEventListener('click', () => {
      const msg = chip.dataset.msg;
      sendWhatsAppMessage(msg);
    });
  });

  if (sendBtn && customInput) {
    sendBtn.addEventListener('click', () => {
      if (customInput.value.trim()) {
        sendWhatsAppMessage(customInput.value.trim());
        customInput.value = '';
      }
    });

    customInput.addEventListener('keypress', (e) => {
      if (e.key === 'Enter' && customInput.value.trim()) {
        sendWhatsAppMessage(customInput.value.trim());
        customInput.value = '';
      }
    });
  }

  // Universal button class for WhatsApp
  document.querySelectorAll('.open-whatsapp-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      if (popup) popup.classList.add('open');
    });
  });
}

function sendWhatsAppMessage(text) {
  const encoded = encodeURIComponent(text);
  const waUrl = `https://wa.me/${BRAND.whatsapp}?text=${encoded}`;
  window.open(waUrl, '_blank');
  showToast('Opening ELEGANCE Atelier WhatsApp Concierge...');
}

// ==========================================================================
// EVENT LISTENERS & UI CONTROLS
// ==========================================================================
function setupEventListeners() {
  const backdrop = document.getElementById('backdrop');

  // Backdrop click closes all drawers & modals
  backdrop?.addEventListener('click', () => {
    closeAllDrawers();
    closeAllModals();
  });

  // Mobile Drawer
  document.getElementById('mobileMenuBtn')?.addEventListener('click', () => {
    openDrawer('mobileDrawer');
  });
  document.getElementById('mobileDrawerClose')?.addEventListener('click', () => {
    closeDrawer('mobileDrawer');
  });

  // Mobile nav category links
  document.querySelectorAll('.mobile-link').forEach(link => {
    link.addEventListener('click', (e) => {
      const cat = link.dataset.category;
      if (cat) {
        setCategory(cat);
      }
      closeDrawer('mobileDrawer');
    });
  });

  // Cart Drawer
  document.getElementById('cartTriggerBtn')?.addEventListener('click', () => {
    openDrawer('cartDrawer');
  });
  document.getElementById('cartDrawerClose')?.addEventListener('click', () => {
    closeDrawer('cartDrawer');
  });
  document.getElementById('continueShoppingBtn')?.addEventListener('click', () => {
    closeDrawer('cartDrawer');
  });

  // Wishlist Drawer
  document.getElementById('wishlistTriggerBtn')?.addEventListener('click', () => {
    openDrawer('wishlistDrawer');
  });
  document.getElementById('wishlistDrawerClose')?.addEventListener('click', () => {
    closeDrawer('wishlistDrawer');
  });

  // Promo code in Cart
  document.getElementById('applyPromoBtn')?.addEventListener('click', () => {
    const input = document.getElementById('cartPromoInput');
    const val = input.value.trim().toUpperCase();
    if (val === 'SOIRÉE20' || val === 'SOIRÉE20' || val === 'ELEGANCE20' || val === 'WELCOME10') {
      state.appliedPromo = PROMO_OFFERS;
      document.getElementById('promoAppliedTag').style.display = 'flex';
      input.value = '';
      updateCartUI();
      showToast('20% Private Soirée Privilege Applied!');
    } else {
      showToast('Invalid promo code. Please enter SOIRÉE20.');
    }
  });

  document.getElementById('removePromoBtn')?.addEventListener('click', () => {
    state.appliedPromo = null;
    document.getElementById('promoAppliedTag').style.display = 'none';
    updateCartUI();
    showToast('Promo code removed.');
  });

  // Search Trigger
  document.getElementById('searchTriggerBtn')?.addEventListener('click', () => {
    openModal('searchModal');
    setTimeout(() => {
      document.getElementById('searchModalInput')?.focus();
    }, 100);
  });
  document.getElementById('searchModalClose')?.addEventListener('click', () => {
    closeModal('searchModal');
  });

  // Quick View Close
  document.getElementById('quickViewCloseBtn')?.addEventListener('click', () => {
    closeModal('quickViewModal');
  });

  // Checkout Close
  document.getElementById('checkoutModalClose')?.addEventListener('click', () => {
    closeModal('checkoutModal');
  });

  // Size Guide Modals
  document.getElementById('openSizeGuideModalBtn')?.addEventListener('click', (e) => {
    e.preventDefault();
    openModal('sizeGuideModal');
  });
  document.getElementById('sizeGuideCloseBtn')?.addEventListener('click', () => {
    closeModal('sizeGuideModal');
  });

  // Category Tabs (All, Evening Gowns, etc.)
  document.querySelectorAll('.category-tab').forEach(tab => {
    tab.addEventListener('click', () => {
      setCategory(tab.dataset.category);
    });
  });

  // Category links throughout page
  document.querySelectorAll('.cat-nav-link').forEach(link => {
    link.addEventListener('click', (e) => {
      const cat = link.dataset.category;
      if (cat) {
        setCategory(cat);
      }
    });
  });

  // Collection Tiles in Mosaic
  document.querySelectorAll('.collection-tile').forEach(tile => {
    tile.addEventListener('click', (e) => {
      if (e.target.tagName !== 'A') {
        const cat = tile.dataset.cat;
        if (cat) {
          setCategory(cat);
          document.getElementById('catalog')?.scrollIntoView({ behavior: 'smooth' });
        }
      }
    });
  });

  // Catalog Search Input
  const catSearch = document.getElementById('catalogSearchInput');
  const clearBtn = document.getElementById('clearSearchBtn');
  catSearch?.addEventListener('input', (e) => {
    state.searchQuery = e.target.value;
    if (clearBtn) clearBtn.style.display = state.searchQuery ? 'block' : 'none';
    applyFilters();
  });
  clearBtn?.addEventListener('click', () => {
    catSearch.value = '';
    state.searchQuery = '';
    clearBtn.style.display = 'none';
    applyFilters();
  });

  // Sort Select
  document.getElementById('sortSelect')?.addEventListener('change', (e) => {
    state.sortBy = e.target.value;
    applyFilters();
  });

  // Size chips in desktop sidebar
  document.querySelectorAll('#sidebarSizeGrid .size-chip').forEach(chip => {
    chip.addEventListener('click', () => {
      const size = chip.dataset.size;
      if (state.selectedSize === size) {
        state.selectedSize = null;
        chip.classList.remove('active');
      } else {
        document.querySelectorAll('#sidebarSizeGrid .size-chip').forEach(c => c.classList.remove('active'));
        state.selectedSize = size;
        chip.classList.add('active');
      }
      applyFilters();
    });
  });

  document.getElementById('resetSizeFilterBtn')?.addEventListener('click', () => {
    state.selectedSize = null;
    document.querySelectorAll('#sidebarSizeGrid .size-chip').forEach(c => c.classList.remove('active'));
    applyFilters();
  });

  // Color Swatches in desktop sidebar
  document.querySelectorAll('#sidebarColorGrid .swatch-btn').forEach(swatch => {
    swatch.addEventListener('click', () => {
      const color = swatch.dataset.color;
      if (state.selectedColor === color) {
        state.selectedColor = null;
        swatch.classList.remove('active');
        document.getElementById('selectedColorLabel').textContent = 'All Palettes';
      } else {
        document.querySelectorAll('#sidebarColorGrid .swatch-btn').forEach(s => s.classList.remove('active'));
        state.selectedColor = color;
        swatch.classList.add('active');
        document.getElementById('selectedColorLabel').textContent = color;
      }
      applyFilters();
    });
  });

  document.getElementById('resetColorFilterBtn')?.addEventListener('click', () => {
    state.selectedColor = null;
    document.querySelectorAll('#sidebarColorGrid .swatch-btn').forEach(s => s.classList.remove('active'));
    document.getElementById('selectedColorLabel').textContent = 'All Palettes';
    applyFilters();
  });

  // Price Slider
  const priceSlider = document.getElementById('priceRangeSlider');
  const priceInd = document.getElementById('priceRangeIndicator');
  priceSlider?.addEventListener('input', (e) => {
    state.maxPrice = parseInt(e.target.value, 10);
    if (priceInd) priceInd.textContent = formatCurrency(state.maxPrice);
    applyFilters();
  });

  // Clear All Filters
  document.getElementById('clearAllFiltersBtn')?.addEventListener('click', resetAllFilters);
  document.getElementById('resetFiltersEmptyBtn')?.addEventListener('click', resetAllFilters);

  // Currency Selector
  document.getElementById('currencySelect')?.addEventListener('change', (e) => {
    state.currentCurrency = e.target.value;
    renderProducts();
    updateCartUI();
    updateWishlistUI();
    showToast(`Currency updated to ${state.currentCurrency}`);
  });

  // Newsletter Form
  document.getElementById('newsletterForm')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = document.getElementById('newsletterEmail').value;
    if (email) {
      document.getElementById('newsletterSuccess').style.display = 'block';
      showToast('Welcome to The ELEGANCE Circle. Code WELCOME10 unlocked.');
    }
  });

  // Accordions toggle helper
  document.addEventListener('click', (e) => {
    const btn = e.target.closest('.qv-accordion-btn');
    if (btn) {
      const panel = btn.nextElementSibling;
      if (panel) {
        panel.style.display = panel.style.display === 'none' ? 'block' : 'none';
      }
    }
  });

  // Header scroll appearance
  window.addEventListener('scroll', () => {
    const header = document.getElementById('siteHeader');
    if (header) {
      header.classList.toggle('scrolled', window.scrollY > 40);
    }
  });

  setupLiveSearch();
  setupWhatsAppConcierge();
}

function resetAllFilters() {
  state.selectedCategory = 'all';
  state.selectedSize = null;
  state.selectedColor = null;
  state.maxPrice = 1500;
  state.searchQuery = '';
  state.sortBy = 'featured';

  // Reset inputs
  const slider = document.getElementById('priceRangeSlider');
  if (slider) slider.value = 1500;
  const priceInd = document.getElementById('priceRangeIndicator');
  if (priceInd) priceInd.textContent = formatCurrency(1500);

  const searchInput = document.getElementById('catalogSearchInput');
  if (searchInput) searchInput.value = '';
  const clearBtn = document.getElementById('clearSearchBtn');
  if (clearBtn) clearBtn.style.display = 'none';

  document.querySelectorAll('.size-chip').forEach(c => c.classList.remove('active'));
  document.querySelectorAll('.swatch-btn').forEach(s => s.classList.remove('active'));
  document.getElementById('selectedColorLabel').textContent = 'All Palettes';

  setCategory('all');
  applyFilters();
}

// Drawer & Modal helpers
function openDrawer(drawerId) {
  closeAllDrawers();
  const drawer = document.getElementById(drawerId);
  const backdrop = document.getElementById('backdrop');
  if (drawer) drawer.classList.add('open');
  if (backdrop) backdrop.classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeDrawer(drawerId) {
  const drawer = document.getElementById(drawerId);
  if (drawer) drawer.classList.remove('open');
  checkBackdropState();
}

function closeAllDrawers() {
  document.querySelectorAll('.cart-drawer, .wishlist-drawer, .mobile-drawer').forEach(d => {
    d.classList.remove('open');
  });
  checkBackdropState();
}

function openModal(modalId) {
  const modal = document.getElementById(modalId);
  const backdrop = document.getElementById('backdrop');
  if (modal) modal.classList.add('open');
  if (backdrop) backdrop.classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeModal(modalId) {
  const modal = document.getElementById(modalId);
  if (modal) modal.classList.remove('open');
  checkBackdropState();
}

function closeAllModals() {
  document.querySelectorAll('.modal').forEach(m => m.classList.remove('open'));
  checkBackdropState();
}

function checkBackdropState() {
  const anyDrawer = document.querySelector('.cart-drawer.open, .wishlist-drawer.open, .mobile-drawer.open');
  const anyModal = document.querySelector('.modal.open');
  if (!anyDrawer && !anyModal) {
    document.getElementById('backdrop')?.classList.remove('active');
    document.body.style.overflow = '';
  }
}

// Luxury Toast Notification System
function showToast(message) {
  const container = document.getElementById('toastContainer');
  if (!container) return;

  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.innerHTML = `
    <span class="toast-gold">✦</span>
    <span>${message}</span>
  `;

  container.appendChild(toast);

  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateY(10px)';
    toast.style.transition = 'all 0.3s ease';
    setTimeout(() => toast.remove(), 300);
  }, 3200);
}
