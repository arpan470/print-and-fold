/* ===== PRINT & FOLD — Main JavaScript ===== */

// ===== PRODUCT DATA =====
const allProducts = [
  { id: 1, name: "Leather Bound Journal", category: "notebooks", price: 499, oldPrice: 649, image: "images/leather.jpg", rating: 4.9, reviews: 234, badge: "bestseller" },
  { id: 2, name: "Dotted Bullet Journal A5", category: "notebooks", price: 299, oldPrice: null, image: "images/dotted.jpg", rating: 4.7, reviews: 187, badge: "new" },
  { id: 3, name: "Hardcover Sketch Book", category: "notebooks", price: 249, oldPrice: 329, image: "images/sketchbook.jpg", rating: 4.6, reviews: 142, badge: "sale" },
  { id: 4, name: "Travel Pocket Notebook", category: "notebooks", price: 149, oldPrice: null, image: "images/travelnotebook.jpg", rating: 4.5, reviews: 98, badge: null },
  { id: 5, name: "Fountain Pen Set", category: "pens", price: 199, oldPrice: 399, image: "images/fountainpen.jpg", rating: 4.8, reviews: 312, badge: "bestseller" },
  { id: 6, name: "Brush Lettering Markers", category: "pens", price: 199, oldPrice: null, image: "images/brushpens.jpg", rating: 4.7, reviews: 165, badge: "new" },
  { id: 7, name: "Gel Pen Set (260 Colors)", category: "pens", price: 249, oldPrice: 329, image: "images/gelpens.jpg", rating: 4.5, reviews: 178, badge: "sale" },
  { id: 8, name: "Micron Ink Liner Set", category: "pens", price: 549, oldPrice: null, image: "images/micronliner.jpg", rating: 4.9, reviews: 143, badge: null },
  { id: 9, name: "Weekly Planner", category: "planners", price: 349, oldPrice: 449, image: "images/weeklyplanner.jpg", rating: 4.8, reviews: 201, badge: "bestseller" },
  { id: 10, name: "Daily Productivity Planner", category: "planners", price: 299, oldPrice: null, image: "images/dailyplanner.jpg", rating: 4.7, reviews: 156, badge: "new" },
  { id: 11, name: "Goal Setting Journal", category: "planners", price: 429, oldPrice: 549, image: "images/goaljournal.jpg", rating: 4.6, reviews: 132, badge: "sale" },
  { id: 12, name: "Watercolour Set", category: "art", price: 249, oldPrice: 299, image: "images/watercolor.jpg", rating: 4.9, reviews: 287, badge: "bestseller" },
  { id: 13, name: "Professional Sketch Set", category: "art", price: 549, oldPrice: null, image: "images/sketchset.jpg", rating: 4.8, reviews: 193, badge: "new" },
  { id: 14, name: "Calligraphy Starter Kit", category: "art", price: 449, oldPrice: 599, image: "images/calligraphy.jpg", rating: 4.7, reviews: 147, badge: "sale" },
];

let cart = [];
let visibleCount = 6;
let currentFilter = 'all';


// ===== LOADER =====
window.addEventListener('load', () => {
  setTimeout(() => {
    document.getElementById('loader').classList.add('hidden');
    startCounters();
  }, 2200);
});

// ===== NAVBAR SCROLL =====
window.addEventListener('scroll', () => {
  const nav = document.getElementById('navbar');
  const backTop = document.getElementById('backTop');
  if (window.scrollY > 60) {
    nav.classList.add('scrolled');
    backTop.classList.add('show');
  } else {
    nav.classList.remove('scrolled');
    backTop.classList.remove('show');
  }
});

// ===== COUNTER ANIMATION =====
function startCounters() {
  document.querySelectorAll('.stat-num').forEach(el => {
    const target = parseInt(el.dataset.count);
    let current = 0;
    const step = Math.ceil(target / 60);
    const interval = setInterval(() => {
      current = Math.min(current + step, target);
      el.textContent = current.toLocaleString('en-IN');
      if (current >= target) clearInterval(interval);
    }, 28);
  });
}

// ===== RENDER PRODUCTS =====
function renderProducts(filter = 'all', count = 6) {
  const grid = document.getElementById('productsGrid');
  let filtered = filter === 'all' ? allProducts : allProducts.filter(p => p.category === filter);
  const shown = filtered.slice(0, count);

  grid.innerHTML = shown.map((p, i) => `
    <div class="product-card" style="animation-delay:${i * 0.06}s">
      <div class="product-img" style="background:${getBg(p.category)}">
        <img src="${p.image}" alt="${p.name}" class="product-real-image">
        ${p.badge ? `<span class="product-badge ${p.badge}">${badgeLabel(p.badge)}</span>` : ''}
        <button class="product-wishlist" onclick="wishlist(${p.id})" title="Wishlist">🤍</button>
      </div>
      <div class="product-info">
        <p class="product-category">${catLabel(p.category)}</p>
        <h3 class="product-name">${p.name}</h3>
        <div class="product-rating">
          <span class="stars">${starsHTML(p.rating)}</span>
          <span class="rating-count">${p.rating} (${p.reviews})</span>
        </div>
        <div class="product-price-row">
          <div>
            <span class="product-price">₹${p.price.toLocaleString('en-IN')}</span>
            ${p.oldPrice ? `<span class="product-price-old">₹${p.oldPrice.toLocaleString('en-IN')}</span>` : ''}
          </div>
          <button class="add-to-cart" onclick="addToCart(${p.id})">+ Add</button>
        </div>
      </div>
    </div>
  `).join('');

  // Load more button
  const loadMoreBtn = document.querySelector('.load-more-wrap');
  loadMoreBtn.style.display = filtered.length > count ? 'block' : 'none';
}

function getBg(cat) {
  const map = {
    notebooks: 'linear-gradient(135deg,#f0e9dc,#e8dccf)',
    pens: 'linear-gradient(135deg,#e8f0eb,#d4e6d8)',
    planners: 'linear-gradient(135deg,#fef3e2,#f9e4c0)',
    art: 'linear-gradient(135deg,#e8eaf6,#dde1f4)',
    office: 'linear-gradient(135deg,#e8f4f8,#d4ecf5)',
    gifting: 'linear-gradient(135deg,#fce4ec,#f8c8d4)',
  };
  return map[cat] || '#f5f5f5';
}

function starsHTML(rating) {
  const full = Math.floor(rating);
  const half = rating % 1 >= 0.5 ? 1 : 0;
  return '★'.repeat(full) + (half ? '☆' : '') + '☆'.repeat(5 - full - half);
}

function catLabel(cat) {
  const map = { notebooks: 'Notebooks', pens: 'Pens & Markers', planners: 'Planners', art: 'Art Supplies', office: 'Office', gifting: 'Gift Sets' };
  return map[cat] || cat;
}

function badgeLabel(b) {
  return b === 'bestseller' ? '🏆 Bestseller' : b === 'new' ? '✨ New' : '🔖 Sale';
}

// ===== FILTER =====
function filterProducts(filter, btn) {
  currentFilter = filter;
  visibleCount = 6;
  renderProducts(filter, 6);
  if (btn) {
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
  }
  if (filter !== 'all') {
    document.getElementById('featured').scrollIntoView({ behavior: 'smooth' });
  }
}

// ===== LOAD MORE =====
function loadMore() {
  visibleCount += 4;
  renderProducts(currentFilter, visibleCount);
}

// ===== CART =====
function addToCart(id) {
    if (!isLoggedIn) {
        alert("Please login first to add items to cart.");
        return;
    }

    const product = allProducts.find(p => p.id === id);
    const existing = cart.find(i => i.id === id);

    if (existing) {
        existing.qty++;
    } else {
        cart.push({ ...product, qty: 1 });
    }

    updateCartUI();
    showToast(`${product.name} added to cart!`);
}

function updateCartUI() {
  const total = cart.reduce((a, i) => a + i.qty, 0);
  const cc = document.getElementById('cartCount');
  cc.textContent = total;
  cc.style.display = total > 0 ? 'flex' : 'none';

  const cartItemsEl = document.getElementById('cartItems');
  const cartFooter = document.getElementById('cartFooter');
  const cartTotal = document.getElementById('cartTotal');

  if (cart.length === 0) {
    cartItemsEl.innerHTML = `<div class="empty-cart"><span>🛒</span><p>Your cart is empty</p><a href="#featured" onclick="toggleCart()" class="btn-primary">Start Shopping</a></div>`;
    cartFooter.style.display = 'none';
    return;
  }

  cartItemsEl.innerHTML = cart.map(item => `
    <div class="cart-item">
      <span class="cart-item-emoji">${item.emoji}</span>
      <div class="cart-item-info">
        <div class="cart-item-name">${item.name}</div>
        <div class="cart-item-price">₹${(item.price * item.qty).toLocaleString('en-IN')}</div>
        <div class="cart-item-qty">
          <button class="qty-btn" onclick="changeQty(${item.id}, -1)">−</button>
          <span class="qty-num">${item.qty}</span>
          <button class="qty-btn" onclick="changeQty(${item.id}, 1)">+</button>
        </div>
      </div>
      <button class="cart-item-remove" onclick="removeFromCart(${item.id})">🗑️</button>
    </div>
  `).join('');

  const totalPrice = cart.reduce((a, i) => a + i.price * i.qty, 0);
  cartTotal.textContent = `₹${totalPrice.toLocaleString('en-IN')}`;
  cartFooter.style.display = 'block';
}

function changeQty(id, delta) {
  const item = cart.find(i => i.id === id);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) cart = cart.filter(i => i.id !== id);
  updateCartUI();
}

function removeFromCart(id) {
  cart = cart.filter(i => i.id !== id);
  updateCartUI();
  showToast('Item removed from cart');
}

function clearCart() {
  cart = [];
  updateCartUI();
  showToast('Cart cleared');
}

function checkout() {
  showToast('🎉 Redirecting to checkout… (Demo mode)');
  setTimeout(() => toggleCart(), 1000);
}

function toggleCart() {
  const sidebar = document.getElementById('cartSidebar');
  const overlay = document.getElementById('cartOverlay');
  sidebar.classList.toggle('open');
  overlay.classList.toggle('active');
}

// ===== WISHLIST =====
function wishlist(id) {
  const product = allProducts.find(p => p.id === id);
  showToast(`💛 "${product.name}" saved to wishlist!`);
}

// ===== SEARCH =====
function toggleSearch() {
  const overlay = document.getElementById('searchOverlay');
  overlay.classList.toggle('active');
  if (overlay.classList.contains('active')) {
    setTimeout(() => document.getElementById('searchInput').focus(), 100);
    document.getElementById('searchInput').value = '';
    document.getElementById('searchResults').innerHTML = '';
  }
}

function liveSearch(query) {
  const resultsEl = document.getElementById('searchResults');
  if (!query.trim()) { resultsEl.innerHTML = ''; return; }
  const results = allProducts.filter(p =>
    p.name.toLowerCase().includes(query.toLowerCase()) ||
    p.category.toLowerCase().includes(query.toLowerCase())
  ).slice(0, 6);
  resultsEl.innerHTML = results.length
    ? results.map(p => `
        <div class="search-result-item" onclick="addToCart(${p.id}); toggleSearch();">
          <span class="sri-emoji">${p.emoji}</span>
          <div>
            <strong>${p.name}</strong><br/>
            <span>₹${p.price.toLocaleString('en-IN')} · ${catLabel(p.category)}</span>
          </div>
        </div>`).join('')
    : `<div style="color:rgba(250,246,239,0.6);text-align:center;padding:20px">No products found for "<em>${query}</em>"</div>`;
}

// ===== TESTIMONIALS SLIDER =====
let testiIndex = 0;
const testiCards = document.querySelectorAll('.testi-card');
const dotsContainer = document.getElementById('testiDots');

function initTestimonials() {
  testiCards.forEach((_, i) => {
    const dot = document.createElement('button');
    dot.className = 'testi-dot' + (i === 0 ? ' active' : '');
    dot.onclick = () => goToTesti(i);
    dotsContainer.appendChild(dot);
  });
  setInterval(() => goToTesti((testiIndex + 1) % testiCards.length), 5000);
}

function goToTesti(index) {
  testiCards[testiIndex].classList.remove('active');
  document.querySelectorAll('.testi-dot')[testiIndex].classList.remove('active');
  testiIndex = index;
  testiCards[testiIndex].classList.add('active');
  document.querySelectorAll('.testi-dot')[testiIndex].classList.add('active');
}

// ===== NEWSLETTER =====
function subscribeNewsletter(e) {
  e.preventDefault();
  const email = document.getElementById('nlEmail').value;
  if (!email) return;
  document.getElementById('nlSuccess').style.display = 'block';
  document.getElementById('nlEmail').value = '';
  showToast('🎉 Subscribed successfully!');
}

// ===== CONTACT FORM =====
function submitContact(e) {
  e.preventDefault();
  document.getElementById('contactSuccess').style.display = 'block';
  e.target.reset();
  showToast('✅ Message sent! We\'ll get back to you soon.');
  setTimeout(() => document.getElementById('contactSuccess').style.display = 'none', 5000);
}

// ===== TOAST =====
function showToast(msg) {
  const toast = document.getElementById('toast');
  toast.textContent = msg;
  toast.classList.add('show');
  clearTimeout(toast._timer);
  toast._timer = setTimeout(() => toast.classList.remove('show'), 3200);
}

// ===== MOBILE MENU =====
function toggleMobile() {
  let menu = document.getElementById('mobileMenu');
  if (!menu) {
    menu = document.createElement('div');
    menu.id = 'mobileMenu';
    menu.className = 'mobile-menu';
    menu.innerHTML = `
      <button class="mobile-close" onclick="toggleMobile()">✕</button>
      <a href="#home" onclick="toggleMobile()">Home</a>
      <a href="#categories" onclick="toggleMobile()">Shop</a>
      <a href="#featured" onclick="toggleMobile()">Bestsellers</a>
      <a href="#about" onclick="toggleMobile()">About</a>
      <a href="#contact" onclick="toggleMobile()">Contact</a>
    `;
    document.body.appendChild(menu);
  }
  menu.classList.toggle('open');
}

// ===== SCROLL ANIMATIONS =====
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll('.cat-card, .why-card, .about-box').forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(30px)';
  el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
  observer.observe(el);
});

// ===== INIT =====
renderProducts('all', 8);
initTestimonials();

function scrollToSection(id) {
    const section = document.getElementById(id);

    if (section) {
        section.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });
    } else {
        alert("Section not found: " + id);
    }
}
function goToLogin(event) {
    event.preventDefault();

    document.body.style.transition = "opacity 0.6s ease";
    document.body.style.opacity = "0";

    setTimeout(() => {
        window.location.href = "login.html";
    }, 600);
}
window.addEventListener("load", () => {
    document.body.style.opacity = "0";
    document.body.style.transition = "opacity 0.6s ease";

    setTimeout(() => {
        document.body.style.opacity = "1";
    }, 100);
});
window.addEventListener("DOMContentLoaded", function () {
    let user = localStorage.getItem("loggedInUser");

    if (user) {
        document.getElementById("welcomeUser").innerText = "Welcome, " + user;

        let loginBtn = document.getElementById("loginBtn");
        if (loginBtn) {
            loginBtn.style.display = "none";
        }
    }
});