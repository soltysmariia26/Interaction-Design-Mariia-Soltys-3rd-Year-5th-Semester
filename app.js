'use strict';

const SHOP_TILES = [
  {
    id: 'tulipan-rojo-1',
    title: 'Tulipan Rojo Tile',
    gridPrice: 9.0,
    pdpPrice: 35.0,
    stock: 20,
    image: 'assets/tile-shop-1.png',
    collection: 'Collection',
    category: 'Stained-glass tile',
    size: '12*12 cm',
    colour: '#7c7404',
    colourLabel: 'Olive Gold',
    descriptions: [
      'A wreath of blooming tulips inspired by the freshness and beauty of spring. Delicate blue petals, sunny yellow accents and vivid red flowers come together in a playful, symmetrical ornament. Every detail is carefully hand-painted, with glossy glaze adding depth and a beautiful shine to the raised patterns.',
      'The warm golden edges complete the design, giving the tile a touch of elegance. Each piece is made with care, making it a special decorative accent for your home.'
    ]
  },
  {
    id: 'tulipan-rojo-2',
    title: 'Tulipan Rojo Tile',
    gridPrice: 9.0,
    pdpPrice: 30.0,
    stock: 20,
    image: 'assets/tile-shop-2.png',
    collection: 'Collection',
    category: 'Stained-glass tile',
    size: '12*12 cm',
    colour: '#6c7c28',
    colourLabel: 'Meadow Green',
    descriptions: [
      'Interlaced botanical ribbons and crimson blossoms framed by crisp golden relief lines. Each glaze layer is applied by hand for luminous depth.',
      'Designed to stand alone as a framed miniature or combine seamlessly into mirror borders and architectural accents.'
    ]
  },
  {
    id: 'tulipan-rojo-3',
    title: 'Tulipan Rojo Tile',
    gridPrice: 9.0,
    pdpPrice: 28.0,
    stock: 20,
    image: 'assets/tile-shop-3.png',
    collection: 'Collection',
    category: 'Stained-glass tile',
    size: '12*12 cm',
    colour: '#8b9956',
    colourLabel: 'Sage Olive',
    descriptions: [
      'A symmetrical four-petal rosette inspired by historic European ceramic medallions, glazed in moss green, warm ochre, and soft sky tones.',
      'Hand-finished golden edges highlight the raised contours and bring warmth to sunlit interiors.'
    ]
  },
  {
    id: 'tulipan-rojo-4',
    title: 'Tulipan Rojo Tile',
    gridPrice: 9.0,
    pdpPrice: 32.0,
    stock: 20,
    image: 'assets/tile-shop-4.png',
    collection: 'Collection',
    category: 'Stained-glass tile',
    size: '12*12 cm',
    colour: '#1f4f5c',
    colourLabel: 'Deep Azure',
    descriptions: [
      'Classic European cross-ornament geometry rendered in cobalt, cream, and terracotta accents with hand-painted gold trim.',
      'Each tile is fired with glossy relief glaze for tactile brilliance and lasting colour.'
    ]
  },
  {
    id: 'tulipan-rojo-5',
    title: 'Tulipan Rojo Tile',
    gridPrice: 9.0,
    pdpPrice: 24.0,
    stock: 20,
    image: 'assets/tile-shop-5.png',
    collection: 'Collection',
    category: 'Stained-glass tile',
    size: '12*12 cm',
    colour: '#c2432f',
    colourLabel: 'Terracotta Coral',
    descriptions: [
      'Warm coral and terracotta diagonal lattice with delicate floral rosettes at each intersection.',
      'Ideal for mixing with solid-toned or botanical tiles to build custom wall compositions.'
    ]
  },
  {
    id: 'tulipan-rojo-6',
    title: 'Tulipan Rojo Tile',
    gridPrice: 9.0,
    pdpPrice: 26.0,
    stock: 20,
    image: 'assets/tile-shop-6.png',
    collection: 'Collection',
    category: 'Stained-glass tile',
    size: '12*12 cm',
    colour: '#d45a28',
    colourLabel: 'Burnt Sienna',
    descriptions: [
      'Bold quatrefoil medallion in sunset amber, crimson, and deep espresso outlines, glazed to a mirror-like sheen.',
      'Handcrafted individually so every brushstroke carries subtle artisanal character.'
    ]
  },
  {
    id: 'tulipan-rojo-7',
    title: 'Tulipan Rojo Tile',
    gridPrice: 9.0,
    pdpPrice: 29.0,
    stock: 20,
    image: 'assets/tile-shop-7.png',
    collection: 'Collection',
    category: 'Stained-glass tile',
    size: '12*12 cm',
    colour: '#b83123',
    colourLabel: 'Carmine Red',
    descriptions: [
      'Radiant star-burst floral motif blending ivory petals with deep carmine and amber highlights.',
      'Finished with hand-gilded ceramic borders for rich contrast against natural wood or plaster.'
    ]
  },
  {
    id: 'tulipan-rojo-8',
    title: 'Tulipan Rojo Tile',
    gridPrice: 9.0,
    pdpPrice: 27.0,
    stock: 20,
    image: 'assets/tile-shop-8.png',
    collection: 'Collection',
    category: 'Stained-glass tile',
    size: '12*12 cm',
    colour: '#c95c1c',
    colourLabel: 'Warm Amber',
    descriptions: [
      'Sunlit golden-ochre radial petals surrounding a crimson center, reminiscent of folkloric European stove tiles.',
      'Pair multiple tiles together or frame them individually as heirloom art objects.'
    ]
  }
];

const POPULAR_TILES = [
  {
    id: 'celtic-knot',
    title: 'Celtic Knot Tile',
    pdpPrice: 30.0,
    image: 'assets/popular-celtic.png',
    collection: 'Heritage',
    category: 'Stained-glass tile',
    size: '12*12 cm',
    colour: '#6c7c28',
    colourLabel: 'Olive Green',
    descriptions: [
      'Intertwined Celtic knotwork accented with crimson tulip buds and fresh sage glazing.',
      'Hand-painted with raised relief contours and a luminous golden border.'
    ]
  },
  {
    id: 'mediterranean',
    title: 'Mediterranean Tile',
    pdpPrice: 26.0,
    image: 'assets/popular-mediterranean.png',
    collection: 'Coastal',
    category: 'Stained-glass tile',
    size: '12*12 cm',
    colour: '#5e7645',
    colourLabel: 'Coastal Sage',
    descriptions: [
      'Inspired by sunlit Mediterranean courtyards, combining olive foliage with sky-blue scrollwork.',
      'Each piece is glazed by hand to preserve subtle brush textures and depth.'
    ]
  },
  {
    id: 'azure',
    title: 'Azure Tile',
    pdpPrice: 30.0,
    image: 'assets/popular-azure.png',
    collection: 'Heritage',
    category: 'Stained-glass tile',
    size: '12*12 cm',
    colour: '#164d68',
    colourLabel: 'Azure Blue',
    descriptions: [
      'Deep cobalt blue and soft cream symmetry surrounding a vibrant vermilion medallion.',
      'Crafted as a statement decorative tile for shelves, walls, or bespoke mirrors.'
    ]
  },
  {
    id: 'diagonal',
    title: 'Diagonal Tile',
    pdpPrice: 18.0,
    image: 'assets/popular-diagonal.png',
    collection: 'Classic',
    category: 'Stained-glass tile',
    size: '12*12 cm',
    colour: '#b52e1e',
    colourLabel: 'Ruby Crimson',
    descriptions: [
      'Rich crimson floral rosette framed by warm ivory scrolls and golden corner motifs.',
      'Compact, vivid, and ready to mix with complementary KAHLA patterns.'
    ]
  }
];

const MIRROR_PRODUCT = {
  id: 'green-tile-mirror',
  title: 'Green Tile Mirror',
  price: 1200.0,
  image: 'assets/mirror.png'
};

const MEMORY_TILE_IMAGES = [
  { key: 'tile-33', src: 'assets/tile-33.png', label: 'Floral Mandala Tile' },
  { key: 'tile-22', src: 'assets/tile-22.png', label: 'Crimson Rosette Tile' },
  { key: 'tile-sq-a', src: 'assets/tile-square-a.png', label: 'Tulipan Rojo Tile' },
  { key: 'tile-19', src: 'assets/tile-19.png', label: 'Terracotta Ornamental Tile' },
  { key: 'tile-8', src: 'assets/tile-8.png', label: 'Emerald Star Tile' },
  { key: 'tile-31', src: 'assets/tile-31.png', label: 'Amber Blossom Tile' },
  { key: 'tile-1', src: 'assets/tile-1.png', label: 'Azure Wreath Tile' },
  { key: 'tile-36', src: 'assets/tile-36.png', label: 'Olive Botanical Tile' },
  { key: 'tile-28', src: 'assets/tile-28.png', label: 'Sage Symmetry Tile' },
  { key: 'tile-sq-b', src: 'assets/tile-square-b.png', label: 'Celtic Knot Tile' }
];

const state = {
  cart: [],
  wishlist: new Set(),
  currentPdpProduct: SHOP_TILES[0],
  currentPdpImageIndex: 0,
  pdpQty: 1,
  memory: {
    cards: [],
    flippedIndices: [],
    matchedKeys: new Set(),
    moves: 0,
    locked: false
  }
};

const ALL_GALLERY_IMAGES = [
  ...SHOP_TILES.map((item) => item.image),
  ...POPULAR_TILES.map((item) => item.image)
];

function formatPrice(value) {
  return `$ ${value.toFixed(2)}`;
}

let toastTimer = null;
function showToast(message) {
  const toastEl = document.getElementById('toast');
  if (!toastEl) return;
  toastEl.textContent = message;
  toastEl.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toastEl.hidden = true;
  }, 2800);
}

/* ===========================
   SHOP NOW GRID
   =========================== */
function renderShopGrid() {
  const grid = document.getElementById('shopGrid');
  if (!grid) return;

  grid.innerHTML = '';
  SHOP_TILES.forEach((tile, index) => {
    const card = document.createElement('button');
    card.type = 'button';
    card.className = 'shop-card';
    card.setAttribute('data-reveal', 'fade-up');
    card.style.setProperty('--reveal-delay', `${index * 40}ms`);
    card.setAttribute('aria-label', `View ${tile.title}`);
    card.innerHTML = `
      <div class="shop-card-media">
        <img src="${tile.image}" alt="${tile.title}">
        <span class="shop-card-overlay-pill">View Tile</span>
      </div>
      <h3 class="shop-card-title">${tile.title}</h3>
      <p class="shop-card-price">${formatPrice(tile.gridPrice)}</p>
      <p class="shop-card-stock">${tile.stock} in stock</p>
    `;
    card.addEventListener('click', () => openPdpModal(tile));
    grid.appendChild(card);
  });
}

/* ===========================
   FAQ ACCORDION
   =========================== */
function initFaqAccordion() {
  const triggers = document.querySelectorAll('.faq-trigger');
  triggers.forEach((trigger) => {
    trigger.addEventListener('click', () => {
      const expanded = trigger.getAttribute('aria-expanded') === 'true';
      const panelId = trigger.getAttribute('aria-controls');
      const panel = document.getElementById(panelId);
      const item = trigger.closest('.faq-item');
      if (!panel || !item) return;

      trigger.setAttribute('aria-expanded', String(!expanded));
      panel.setAttribute('aria-hidden', String(expanded));
      item.classList.toggle('is-open', !expanded);
    });
  });
}

/* ===========================
   MEMORY GAME
   =========================== */
function shuffleArray(list) {
  const copy = [...list];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function updateMemoryProgress() {
  const matchedCount = state.memory.matchedKeys.size;
  const totalPairs = MEMORY_TILE_IMAGES.length;
  const percent = (matchedCount / totalPairs) * 100;

  const track = document.getElementById('memoryProgressTrack');
  const fill = document.getElementById('memoryProgressFill');
  const status = document.getElementById('memoryStatus');

  if (track) track.setAttribute('aria-valuenow', String(matchedCount));
  if (fill) fill.style.width = `${percent}%`;
  if (status) {
    if (matchedCount === totalPairs) {
      status.textContent = `All ${totalPairs} pairs matched in ${state.memory.moves} moves!`;
    } else {
      status.textContent = `${matchedCount} / ${totalPairs} pairs · ${state.memory.moves} moves`;
    }
  }
}

function initMemoryGame() {
  const deck = shuffleArray([...MEMORY_TILE_IMAGES, ...MEMORY_TILE_IMAGES]);
  state.memory = {
    cards: deck,
    flippedIndices: [],
    matchedKeys: new Set(),
    moves: 0,
    locked: false
  };
  renderMemoryBoard();
  updateMemoryProgress();
}

function renderMemoryBoard() {
  const board = document.getElementById('memoryBoard');
  if (!board) return;

  board.innerHTML = '';
  state.memory.cards.forEach((tile, index) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'memory-card';
    btn.dataset.index = String(index);
    btn.setAttribute('data-reveal', 'fade-up');
    btn.style.setProperty('--reveal-delay', `${index * 18}ms`);
    btn.setAttribute('aria-label', `Memory card ${index + 1}`);
    btn.innerHTML = `
      <div class="memory-card-inner">
        <div class="memory-card-face memory-card-back">
          <img src="assets/logo-mark.svg" alt="" width="69" height="68">
        </div>
        <div class="memory-card-face memory-card-front">
          <img src="${tile.src}" alt="${tile.label}">
        </div>
      </div>
    `;
    btn.addEventListener('click', () => handleMemoryCardClick(index));
    board.appendChild(btn);
  });
}

function handleMemoryCardClick(index) {
  const mem = state.memory;
  if (mem.locked) return;
  if (mem.flippedIndices.includes(index)) return;

  const cardData = mem.cards[index];
  if (mem.matchedKeys.has(cardData.key)) return;

  const board = document.getElementById('memoryBoard');
  const cardEl = board?.querySelector(`[data-index="${index}"]`);
  if (!cardEl) return;

  cardEl.classList.add('is-flipped');
  mem.flippedIndices.push(index);

  if (mem.flippedIndices.length < 2) return;

  mem.moves += 1;
  const [firstIdx, secondIdx] = mem.flippedIndices;
  const firstCard = mem.cards[firstIdx];
  const secondCard = mem.cards[secondIdx];

  if (firstCard.key === secondCard.key) {
    mem.matchedKeys.add(firstCard.key);
    const firstEl = board.querySelector(`[data-index="${firstIdx}"]`);
    const secondEl = board.querySelector(`[data-index="${secondIdx}"]`);
    firstEl?.classList.add('is-matched', 'is-just-matched');
    secondEl?.classList.add('is-matched', 'is-just-matched');
    setTimeout(() => {
      firstEl?.classList.remove('is-just-matched');
      secondEl?.classList.remove('is-just-matched');
    }, 600);
    mem.flippedIndices = [];
    updateMemoryProgress();

    if (mem.matchedKeys.size === MEMORY_TILE_IMAGES.length) {
      showToast(`Memory Game complete in ${mem.moves} moves!`);
    }
  } else {
    mem.locked = true;
    const firstEl = board.querySelector(`[data-index="${firstIdx}"]`);
    const secondEl = board.querySelector(`[data-index="${secondIdx}"]`);
    firstEl?.classList.add('is-mismatch');
    secondEl?.classList.add('is-mismatch');
    updateMemoryProgress();
    setTimeout(() => {
      firstEl?.classList.remove('is-flipped', 'is-mismatch');
      secondEl?.classList.remove('is-flipped', 'is-mismatch');
      mem.flippedIndices = [];
      mem.locked = false;
    }, 780);
  }
}

function peekMemoryTiles() {
  if (state.memory.locked) return;
  const board = document.getElementById('memoryBoard');
  if (!board) return;

  state.memory.locked = true;
  const cardButtons = Array.from(board.querySelectorAll('.memory-card'));
  cardButtons.forEach((btn) => btn.classList.add('is-flipped'));

  setTimeout(() => {
    cardButtons.forEach((btn) => {
      const idx = Number(btn.dataset.index);
      const card = state.memory.cards[idx];
      if (!state.memory.matchedKeys.has(card.key) && !state.memory.flippedIndices.includes(idx)) {
        btn.classList.remove('is-flipped');
      }
    });
    state.memory.locked = false;
  }, 1500);
}

/* ===========================
   PRODUCT DETAIL MODAL (83:2)
   =========================== */
function syncPdpView() {
  const product = state.currentPdpProduct;
  if (!product) return;

  const imgEl = document.getElementById('pdpImage');
  const titleEl = document.getElementById('pdpTitle');
  const priceEl = document.getElementById('pdpPrice');
  const collectionEl = document.getElementById('pdpCollection');
  const categoryEl = document.getElementById('pdpCategory');
  const sizeEl = document.getElementById('pdpSize');
  const swatchEl = document.getElementById('pdpColourSwatch');
  const descEl = document.getElementById('pdpDescriptions');
  const qtyEl = document.getElementById('pdpQtyValue');
  const wishBtn = document.getElementById('pdpWishlistBtn');

  if (imgEl) {
    imgEl.src = ALL_GALLERY_IMAGES[state.currentPdpImageIndex] || product.image;
    imgEl.alt = product.title;
  }
  if (titleEl) titleEl.textContent = product.title;
  if (priceEl) priceEl.textContent = formatPrice(product.pdpPrice);
  if (collectionEl) collectionEl.textContent = product.collection;
  if (categoryEl) categoryEl.textContent = product.category;
  if (sizeEl) sizeEl.textContent = product.size;
  if (swatchEl) {
    swatchEl.style.backgroundColor = product.colour;
    swatchEl.setAttribute('aria-label', product.colourLabel);
  }
  if (descEl) {
    descEl.innerHTML = product.descriptions.map((p) => `<p>${p}</p>`).join('');
  }
  if (qtyEl) {
    qtyEl.textContent = String(state.pdpQty).padStart(2, '0');
  }
  if (wishBtn) {
    wishBtn.setAttribute('aria-pressed', String(state.wishlist.has(product.id)));
  }
}

function renderPopularGrid() {
  const grid = document.getElementById('popularGrid');
  if (!grid) return;

  grid.innerHTML = '';
  POPULAR_TILES.forEach((tile) => {
    const card = document.createElement('article');
    card.className = 'popular-card';
    const wished = state.wishlist.has(tile.id);

    card.innerHTML = `
      <div class="popular-card-media">
        <button type="button" class="popular-card-img-btn" aria-label="Inspect ${tile.title}">
          <img src="${tile.image}" alt="${tile.title}">
        </button>
        <button type="button" class="popular-heart-btn" aria-label="Wishlist ${tile.title}" aria-pressed="${wished}">
          <img src="assets/heart-white.svg" alt="" width="35" height="34">
        </button>
      </div>
      <h4 class="popular-card-title">${tile.title}</h4>
      <div class="popular-card-footer">
        <span class="popular-card-price">${formatPrice(tile.pdpPrice)}</span>
        <button type="button" class="popular-buy-btn" aria-label="Add ${tile.title} to cart">
          <span>Buy</span>
          <img src="assets/cart-icon-dark.svg" alt="" width="28" height="28">
        </button>
      </div>
    `;

    card.querySelector('.popular-card-img-btn')?.addEventListener('click', () => {
      openPdpModal(tile);
    });

    card.querySelector('.popular-heart-btn')?.addEventListener('click', (e) => {
      e.stopPropagation();
      toggleWishlist(tile.id);
      renderPopularGrid();
      syncPdpView();
    });

    card.querySelector('.popular-buy-btn')?.addEventListener('click', (e) => {
      e.stopPropagation();
      addToCart({
        id: tile.id,
        title: tile.title,
        price: tile.pdpPrice,
        image: tile.image,
        qty: 1
      });
    });

    grid.appendChild(card);
  });
}

function openPdpModal(product) {
  state.currentPdpProduct = product;
  state.currentPdpImageIndex = Math.max(0, ALL_GALLERY_IMAGES.indexOf(product.image));
  state.pdpQty = 1;
  syncPdpView();
  renderPopularGrid();

  const modal = document.getElementById('pdpModal');
  if (modal) {
    modal.hidden = false;
    modal.scrollTop = 0;
  }
}

function closePdpModal() {
  const modal = document.getElementById('pdpModal');
  if (modal) modal.hidden = true;
}

function toggleWishlist(productId) {
  if (state.wishlist.has(productId)) {
    state.wishlist.delete(productId);
    showToast('Removed from wishlist');
  } else {
    state.wishlist.add(productId);
    showToast('Saved to wishlist');
  }
}

/* ===========================
   CART STATE & DRAWER
   =========================== */
function addToCart({ id, title, price, image, qty }) {
  const existing = state.cart.find((item) => item.id === id);
  if (existing) {
    existing.qty += qty;
  } else {
    state.cart.push({ id, title, price, image, qty });
  }
  renderCart();
  const badge = document.getElementById('cartCountBadge');
  if (badge) {
    badge.classList.remove('is-bumped');
    void badge.offsetWidth;
    badge.classList.add('is-bumped');
  }
  showToast(`Added ${qty} × ${title} to cart`);
}

function updateCartItemQty(id, delta) {
  const index = state.cart.findIndex((item) => item.id === id);
  if (index === -1) return;

  state.cart[index].qty += delta;
  if (state.cart[index].qty <= 0) {
    state.cart.splice(index, 1);
  }
  renderCart();
}

function renderCart() {
  const badge = document.getElementById('cartCountBadge');
  const container = document.getElementById('cartItemsContainer');
  const subtotalEl = document.getElementById('cartSubtotal');

  const totalCount = state.cart.reduce((sum, item) => sum + item.qty, 0);
  const subtotal = state.cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  if (badge) badge.textContent = String(totalCount);
  if (subtotalEl) subtotalEl.textContent = formatPrice(subtotal);

  if (!container) return;
  if (state.cart.length === 0) {
    container.innerHTML = '<p class="cart-empty">Your cart is currently empty. Explore the ceramic tile collection to add pieces.</p>';
    return;
  }

  container.innerHTML = '';
  state.cart.forEach((item) => {
    const row = document.createElement('div');
    row.className = 'cart-item';
    row.innerHTML = `
      <img src="${item.image}" alt="${item.title}" class="cart-item-img">
      <div>
        <h3 class="cart-item-title">${item.title}</h3>
        <div class="cart-item-meta">${formatPrice(item.price)} each</div>
      </div>
      <div class="cart-item-actions">
        <button type="button" class="cart-mini-btn" data-action="minus" aria-label="Decrease quantity">−</button>
        <span>${item.qty}</span>
        <button type="button" class="cart-mini-btn" data-action="plus" aria-label="Increase quantity">+</button>
      </div>
    `;
    row.querySelector('[data-action="minus"]')?.addEventListener('click', () => updateCartItemQty(item.id, -1));
    row.querySelector('[data-action="plus"]')?.addEventListener('click', () => updateCartItemQty(item.id, 1));
    container.appendChild(row);
  });
}

function openCartDrawer() {
  const backdrop = document.getElementById('cartDrawerBackdrop');
  if (backdrop) backdrop.hidden = false;
}

function closeCartDrawer() {
  const backdrop = document.getElementById('cartDrawerBackdrop');
  if (backdrop) backdrop.hidden = true;
}

function initScrollAnimations() {
  document.documentElement.classList.add('js-animations-ready');

  document.querySelectorAll('.workshops-list-item[data-reveal]').forEach((item, index) => {
    item.style.setProperty('--reveal-delay', `${index * 75}ms`);
  });

  const revealTargets = document.querySelectorAll('[data-reveal]');
  if (!('IntersectionObserver' in window)) {
    revealTargets.forEach((el) => el.classList.add('is-revealed'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-revealed');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.05, rootMargin: '0px 0px 60px 0px' }
  );

  revealTargets.forEach((el) => {
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.96) {
      el.classList.add('is-revealed');
    } else {
      observer.observe(el);
    }
  });

  const header = document.querySelector('.site-header');
  const syncHeaderScroll = () => {
    header?.classList.toggle('is-scrolled', window.scrollY > 12);
  };
  syncHeaderScroll();
  window.addEventListener('scroll', syncHeaderScroll, { passive: true });
}

/* ===========================
   INITIALIZATION & EVENTS
   =========================== */
document.addEventListener('DOMContentLoaded', () => {
  renderShopGrid();
  initFaqAccordion();
  initMemoryGame();
  renderCart();
  initScrollAnimations();

  // Mobile Menu
  const mobileToggle = document.getElementById('mobileMenuToggle');
  const mobileDrawer = document.getElementById('mobileNavDrawer');
  mobileToggle?.addEventListener('click', () => {
    const expanded = mobileToggle.getAttribute('aria-expanded') === 'true';
    mobileToggle.setAttribute('aria-expanded', String(!expanded));
    if (mobileDrawer) mobileDrawer.hidden = expanded;
  });

  mobileDrawer?.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      mobileToggle?.setAttribute('aria-expanded', 'false');
      mobileDrawer.hidden = true;
    });
  });

  // Best Seller Mirror
  document.getElementById('buyMirrorBtn')?.addEventListener('click', () => {
    addToCart({
      id: MIRROR_PRODUCT.id,
      title: MIRROR_PRODUCT.title,
      price: MIRROR_PRODUCT.price,
      image: MIRROR_PRODUCT.image,
      qty: 1
    });
    openCartDrawer();
  });

  // Memory Game Controls
  document.getElementById('memoryResetBtn')?.addEventListener('click', () => {
    initMemoryGame();
    document.querySelectorAll('#memoryBoard .memory-card').forEach((card) => {
      card.classList.add('is-revealed');
    });
    showToast('Memory tiles shuffled');
  });
  document.getElementById('memoryPeekBtn')?.addEventListener('click', peekMemoryTiles);

  // PDP Modal Controls
  document.getElementById('closePdpBtn')?.addEventListener('click', closePdpModal);
  document.getElementById('pdpModal')?.addEventListener('click', (e) => {
    if (e.target === e.currentTarget) closePdpModal();
  });

  document.querySelectorAll('.pdp-nav-link').forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = btn.getAttribute('data-jump');
      closePdpModal();
      if (target) {
        document.querySelector(target)?.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });

  document.getElementById('pdpPrevBtn')?.addEventListener('click', () => {
    state.currentPdpImageIndex =
      (state.currentPdpImageIndex - 1 + ALL_GALLERY_IMAGES.length) % ALL_GALLERY_IMAGES.length;
    syncPdpView();
  });

  document.getElementById('pdpNextBtn')?.addEventListener('click', () => {
    state.currentPdpImageIndex = (state.currentPdpImageIndex + 1) % ALL_GALLERY_IMAGES.length;
    syncPdpView();
  });

  document.getElementById('pdpQtyMinus')?.addEventListener('click', () => {
    state.pdpQty = Math.max(1, state.pdpQty - 1);
    syncPdpView();
  });

  document.getElementById('pdpQtyPlus')?.addEventListener('click', () => {
    state.pdpQty = Math.min(20, state.pdpQty + 1);
    syncPdpView();
  });

  document.getElementById('pdpAddToCartBtn')?.addEventListener('click', () => {
    const product = state.currentPdpProduct;
    if (!product) return;
    addToCart({
      id: product.id,
      title: product.title,
      price: product.pdpPrice,
      image: product.image,
      qty: state.pdpQty
    });
  });

  document.getElementById('pdpWishlistBtn')?.addEventListener('click', () => {
    if (!state.currentPdpProduct) return;
    toggleWishlist(state.currentPdpProduct.id);
    syncPdpView();
    renderPopularGrid();
  });

  // Cart Drawer Controls
  document.getElementById('floatingCartBtn')?.addEventListener('click', openCartDrawer);
  document.getElementById('closeCartBtn')?.addEventListener('click', closeCartDrawer);
  document.getElementById('cartDrawerBackdrop')?.addEventListener('click', (e) => {
    if (e.target === e.currentTarget) closeCartDrawer();
  });
  document.getElementById('checkoutBtn')?.addEventListener('click', () => {
    if (state.cart.length === 0) {
      showToast('Add a tile or mirror to your cart first');
      return;
    }
    state.cart = [];
    renderCart();
    closeCartDrawer();
    showToast('Thank you! Your KAHLA order request has been submitted.');
  });

  // Workshop Registration Modal
  const workshopModal = document.getElementById('workshopModal');
  document.getElementById('openWorkshopModalBtn')?.addEventListener('click', () => {
    if (workshopModal) workshopModal.hidden = false;
  });
  document.getElementById('closeWorkshopBtn')?.addEventListener('click', () => {
    if (workshopModal) workshopModal.hidden = true;
  });
  workshopModal?.addEventListener('click', (e) => {
    if (e.target === e.currentTarget) workshopModal.hidden = true;
  });
  document.getElementById('workshopForm')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const name = data.get('name');
    const session = data.get('session');
    if (workshopModal) workshopModal.hidden = true;
    form.reset();
    showToast(`Spot reserved for ${name} — ${session}`);
  });

  // Escape closes any open modal or drawer
  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    closePdpModal();
    closeCartDrawer();
    if (workshopModal) workshopModal.hidden = true;
  });

  // Optional deep-link to a product detail view via ?product=<id>
  const params = new URLSearchParams(window.location.search);
  const productParam = params.get('product');
  if (productParam) {
    const match = [...SHOP_TILES, ...POPULAR_TILES].find((p) => p.id === productParam);
    if (match) openPdpModal(match);
  }
});
