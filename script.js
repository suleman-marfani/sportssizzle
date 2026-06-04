/* ========================================
   SportSizzle — script.js
   ========================================
   SETUP: Change STORE_EMAIL below to your Gmail address
   Orders will be sent to that email via mailto link
   For real email, set up EmailJS (free) — instructions in README
   ======================================== */

// ============================================================
// ⚙️  CONFIG — CHANGE THESE TO YOUR DETAILS
// ============================================================
const CONFIG = {
  storeEmail: "sportsizzle.orders@gmail.com",   // ← Your Gmail
  whatsappNumber: "923001234567",                // ← Your WhatsApp (with country code, no +)
  storeName: "SportSizzle",
  currency: "Rs"
};

// ============================================================
// 🏏 PRODUCT DATA
// Using real Unsplash/Pexels free images for sports gear
// ============================================================
const PRODUCTS = [
  {
    id: 1, name: "Pro English Willow Bat", cat: "cricket", price: 12500,
    emoji: "🏏",
    img: "https://www.mrfsports.com/sites/default/files/styles/homepage_bat_listing/public/1.%20GENIUS%20KING_0.png?itok=eYEAUMl6",
    specs: "English willow, weight 2lb 8oz, full-size, premium grade",
    popular: true
  },
  {
    id: 2, name: "Kashmir Willow Bat", cat: "cricket", price: 5500,
    emoji: "🏏",
    img: "https://static-01.daraz.pk/p/9ab91ca251db0510a77db1e7e41addb1.jpg",
    specs: "Kashmir willow, great for training, multiple sizes available",
    popular: false
  },
  {
    id: 3, name: "Hard Cricket Ball (Red)", cat: "cricket", price: 1200,
    emoji: "🔴",
    img: "http://static-01.daraz.pk/p/b286b3baa4c42f25d4be4f9dcaa55f59.jpg",
    specs: "Genuine leather, professional match grade, 5.5oz",
    popular: true
  },
  {
    id: 4, name: "White Cricket Ball", cat: "cricket", price: 950,
    emoji: "⚪",
    img: "https://www.cricketshopitaly.com/cdn/shop/files/COUNTY-LEAGUE-CRICKET-BALL-WHITE-6_800x.jpg?v=1747416725",
    specs: "T20 / one-day match quality, white leather",
    popular: false
  },
  {
    id: 5, name: "Batting Gloves (Pair)", cat: "cricket", price: 2800,
    emoji: "🧤",
    img: "https://www.cricketcloset.com/wp-content/uploads/2025/03/CA-Pro-10000-Batting-Gloves-8.jpg",
    specs: "Full protection, comfort fit, reinforced palm, S/M/L",
    popular: false
  },
  {
    id: 6, name: "Cricket Batting Pads", cat: "cricket", price: 3500,
    emoji: "🛡️",
    img: "https://www.cricketcloset.com/wp-content/uploads/2025/02/CA-BA-56-Batting-Pads-.jpg",
    specs: "Lightweight, full shin guard, velcro straps",
    popular: false
  },
  {
    id: 7, name: "Cricket Helmet", cat: "cricket", price: 4200,
    emoji: "⛑️",
    img: "https://fireox.pk/cdn/shop/products/HL-50-Blue-Helmet-Side.jpg?v=1587391691",
    specs: "Steel grill, inner foam padding, adjustable fit",
    popular: true
  },
  {
    id: 8, name: "Tennis Racket Pro 300", cat: "tennis", price: 9200,
    emoji: "🎾",
    img: "https://mantissport.com/cdn/shop/files/Mantis_PS_300_v4_Tour_angle.jpg?v=1750772515",
    specs: "Graphite frame, 300g, strung, beginner to intermediate",
    popular: true
  },
  {
    id: 9, name: "Tennis Racket Elite 250", cat: "tennis", price: 15500,
    emoji: "🎾",
    img: "https://m.media-amazon.com/images/I/71yUcLyA8JL.jpg",
    specs: "Pro graphite, 250g, Wilson Pro-Staff style, competitive play",
    popular: false
  },
  {
    id: 10, name: "Tennis Balls Pack (3)", cat: "tennis", price: 950,
    emoji: "🟡",
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQfblnWp4gVFA0IrmNOPvtcei1Mde88Kroq5Q&s",
    specs: "Pressurized, tournament quality, ITF approved",
    popular: true
  },
  {
    id: 11, name: "Tennis Balls Pack (12)", cat: "tennis", price: 3200,
    emoji: "🟡",
    img: "https://img.drz.lazcdn.com/static/pk/p/92a98b9a3813d3f5fdb485e02590e566.jpg_720x720q80.jpg",
    specs: "Bulk training pack, pressurized, durability tested",
    popular: false
  },
  {
    id: 12, name: "Grip Tape Pack (3 rolls)", cat: "accessories", price: 650,
    emoji: "🟢",
    img: "https://www.cricketshopitaly.com/cdn/shop/files/2_7b6998fe-52f6-4a1e-b4a2-96ae53ed33ba_800x.jpg?v=1751291384",
    specs: "Tacky, sweat absorbent, fits all handles, parrot green",
    popular: false
  },
  {
    id: 13, name: "Cricket Kitbag Large", cat: "accessories", price: 6500,
    emoji: "🎒",
    img: "https://img.drz.lazcdn.com/g/kf/S6b222e32f58e4262b7ab3603bdf7f1b7j.jpg_720x720q80.jpg",
    specs: "Full-size wheeled kit bag, separate bat pocket, durable",
    popular: true
  },
  {
    id: 14, name: "Tennis Bag (6 Racket)", cat: "accessories", price: 3800,
    emoji: "👜",
    img: "https://allthingstennis.co.uk/cdn/shop/files/WilsonSTR620259.png?v=1740179404",
    specs: "Holds 6 rackets, thermal main compartment, shoulder strap",
    popular: false
  },
  {
    id: 15, name: "Sports Water Bottle (1L)", cat: "accessories", price: 850,
    emoji: "🍶",
    img: "https://www.toynix.pk/cdn/shop/files/grok-image-080ec778-ba3b-4acf-b8ee-f70ff3d04a2e.jpg?v=1772610659",
    specs: "BPA-free, insulated, squeeze & sip nozzle",
    popular: false
  },
  {
    id: 16, name: "Cricket Abdominal Guard", cat: "cricket", price: 1100,
    emoji: "🛡️",
    img: "https://championsports.pk/wp-content/uploads/2023/08/41RL7Ez9wpS._SL1200_.jpg",
    specs: "Hard shell inner, soft outer, S/M/L/XL available",
    popular: false
  }
];

// ============================================================
// STATE
// ============================================================
let cart = JSON.parse(localStorage.getItem("ss_cart") || "[]");
let currentCat = "all";
let currentSort = "popular";
let searchQuery = "";
let orderDetails = {};

// ============================================================
// UTILS
// ============================================================
function formatRs(n) {
  return CONFIG.currency + " " + n.toLocaleString("en-PK");
}

function showToast(msg, type = "info") {
  const t = document.getElementById("toast");
  t.textContent = msg;
  t.style.borderColor = type === "success" ? "rgba(0,200,83,0.4)" : "rgba(255,106,0,0.3)";
  t.classList.add("show");
  setTimeout(() => t.classList.remove("show"), 2800);
}

function saveCart() {
  localStorage.setItem("ss_cart", JSON.stringify(cart));
}

function cartTotal() {
  return cart.reduce((sum, item) => {
    const p = PRODUCTS.find(p => p.id === item.id);
    return sum + (p ? p.price * item.qty : 0);
  }, 0);
}

function cartQtyTotal() {
  return cart.reduce((sum, i) => sum + i.qty, 0);
}

// ============================================================
// PRODUCTS RENDER
// ============================================================
function renderProducts() {
  const grid = document.getElementById("productGrid");
  const countEl = document.getElementById("productCount");

  let list = PRODUCTS.filter(p => {
    const matchCat = currentCat === "all" || p.cat === currentCat;
    const matchSearch = !searchQuery ||
      p.name.toLowerCase().includes(searchQuery) ||
      p.specs.toLowerCase().includes(searchQuery);
    return matchCat && matchSearch;
  });

  if (currentSort === "price-asc") list.sort((a, b) => a.price - b.price);
  else if (currentSort === "price-desc") list.sort((a, b) => b.price - a.price);
  else list.sort((a, b) => (b.popular ? 1 : 0) - (a.popular ? 1 : 0));

  countEl.textContent = `${list.length} product${list.length !== 1 ? "s" : ""} found`;
  grid.innerHTML = "";

  if (list.length === 0) {
    grid.innerHTML = '<p style="color:var(--muted);padding:40px;grid-column:1/-1;text-align:center">No products found. Try a different search.</p>';
    return;
  }

  list.forEach(p => {
    const card = document.createElement("article");
    card.className = "product-card";
    card.innerHTML = `
      <div class="product-img-wrap">
        <img src="${p.img}" alt="${p.name}" loading="lazy"
          onerror="this.style.display='none'; this.nextElementSibling.style.display='flex'">
        <div class="product-emoji-fallback" style="display:none">${p.emoji}</div>
        <div class="product-cat-badge">${catLabel(p.cat)}</div>
      </div>
      <div class="product-info">
        <div class="product-name">${p.name}</div>
        <div class="product-specs">${p.specs}</div>
        <div class="product-bottom">
          <div class="product-price">${formatRs(p.price)}</div>
          <button class="add-btn" data-id="${p.id}">+ Add</button>
        </div>
      </div>
    `;
    grid.appendChild(card);
  });

  // Attach add-to-cart
  grid.querySelectorAll(".add-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      addToCart(Number(btn.dataset.id));
    });
  });
}

function catLabel(cat) {
  return { cricket: "🏏 Cricket", tennis: "🎾 Tennis", accessories: "🎽 Gear" }[cat] || cat;
}

// ============================================================
// CART LOGIC
// ============================================================
function addToCart(id) {
  const existing = cart.find(i => i.id === id);
  if (existing) { existing.qty += 1; }
  else { cart.push({ id, qty: 1 }); }
  saveCart();
  renderCartBadge();
  renderCartItems();
  const p = PRODUCTS.find(p => p.id === id);
  showToast(`${p.emoji} ${p.name} added to bag!`, "success");
}

function changeCartQty(id, delta) {
  const item = cart.find(i => i.id === id);
  if (!item) return;
  item.qty = Math.max(1, item.qty + delta);
  saveCart();
  renderCartBadge();
  renderCartItems();
}

function removeFromCart(id) {
  cart = cart.filter(i => i.id !== id);
  saveCart();
  renderCartBadge();
  renderCartItems();
}

function renderCartBadge() {
  document.getElementById("cartBadge").textContent = cartQtyTotal();
}

function renderCartItems() {
  const container = document.getElementById("cartItems");
  const footer = document.getElementById("cartFooter");
  const subtotal = document.getElementById("subtotalAmt");

  if (cart.length === 0) {
    container.innerHTML = '<p class="empty-cart">Your bag is empty. Add some gear! 🏏</p>';
    footer.style.display = "none";
    return;
  }

  footer.style.display = "block";
  subtotal.textContent = formatRs(cartTotal());
  container.innerHTML = "";

  cart.forEach(item => {
    const p = PRODUCTS.find(p => p.id === item.id);
    if (!p) return;
    const div = document.createElement("div");
    div.className = "cart-item";
    div.innerHTML = `
      <div class="cart-item-emoji">${p.emoji}</div>
      <div class="cart-item-info">
        <div class="cart-item-name">${p.name}</div>
        <div class="cart-item-price">${formatRs(p.price * item.qty)}</div>
        <div class="cart-item-controls">
          <button class="qty-btn" data-id="${p.id}" data-delta="-1">−</button>
          <span class="qty-display">${item.qty}</span>
          <button class="qty-btn" data-id="${p.id}" data-delta="1">+</button>
          <button class="remove-btn" data-id="${p.id}">✕ Remove</button>
        </div>
      </div>
    `;
    container.appendChild(div);
  });

  container.querySelectorAll(".qty-btn").forEach(btn => {
    btn.addEventListener("click", () => changeCartQty(Number(btn.dataset.id), Number(btn.dataset.delta)));
  });
  container.querySelectorAll(".remove-btn").forEach(btn => {
    btn.addEventListener("click", () => removeFromCart(Number(btn.dataset.id)));
  });
}

// ============================================================
// CART DRAWER
// ============================================================
function openCart() {
  document.getElementById("cartDrawer").classList.add("open");
  document.getElementById("cartOverlay").classList.add("active");
}

function closeCart() {
  document.getElementById("cartDrawer").classList.remove("open");
  document.getElementById("cartOverlay").classList.remove("active");
}

// ============================================================
// CHECKOUT FLOW
// ============================================================
function openCheckout() {
  closeCart();
  if (cart.length === 0) { showToast("Your bag is empty!"); return; }
  showPane(1);
  document.getElementById("checkoutOverlay").classList.add("active");
  // Reset steps
  document.querySelectorAll(".step").forEach(s => s.classList.remove("active", "done"));
  document.querySelector("#step1").classList.add("active");
}

function closeCheckout() {
  document.getElementById("checkoutOverlay").classList.remove("active");
}

function showPane(n) {
  document.querySelectorAll(".checkout-pane").forEach(p => p.classList.add("hidden"));
  document.getElementById(`pane${n}`).classList.remove("hidden");
  // Update steps
  document.querySelectorAll(".step").forEach((s, i) => {
    s.classList.remove("active", "done");
    if (i + 1 < n) s.classList.add("done");
    if (i + 1 === n) s.classList.add("active");
  });
}

function goToPayment() {
  const name = document.getElementById("custName").value.trim();
  const phone = document.getElementById("custPhone").value.trim();
  const address = document.getElementById("custAddress").value.trim();
  const city = document.getElementById("custCity").value;
  if (!name || !phone || !address || !city) {
    showToast("Please fill all required fields");
    return;
  }
  orderDetails.name = name;
  orderDetails.phone = phone;
  orderDetails.email = document.getElementById("custEmail").value.trim();
  orderDetails.address = address;
  orderDetails.city = city;
  showPane(2);
}

function goToConfirm() {
  const paymentEl = document.querySelector('input[name="payment"]:checked');
  if (!paymentEl) { showToast("Please select a payment method"); return; }
  orderDetails.payment = paymentEl.value;
  if (orderDetails.payment === "easypaisa") {
    orderDetails.txnId = document.getElementById("txnId").value.trim();
  } else if (orderDetails.payment === "bank") {
    orderDetails.txnId = document.getElementById("bankTxnId").value.trim();
  }
  renderOrderSummary();
  showPane(3);
}

function renderOrderSummary() {
  const el = document.getElementById("orderSummary");
  const payLabels = {
    cod: "💵 Cash on Delivery",
    easypaisa: "📱 EasyPaisa / JazzCash",
    bank: "🏦 Bank Transfer"
  };
  let html = `
    <div style="margin-bottom:14px">
      <div style="font-size:13px;color:var(--muted);margin-bottom:4px">Delivering to:</div>
      <div style="font-weight:600">${orderDetails.name}</div>
      <div style="font-size:13px;color:var(--muted)">${orderDetails.phone} ${orderDetails.email ? "| " + orderDetails.email : ""}</div>
      <div style="font-size:13px;color:var(--muted)">${orderDetails.address}, ${orderDetails.city}</div>
    </div>
    <div style="border-top:1px solid var(--border);padding-top:14px;margin-bottom:14px">
  `;
  cart.forEach(item => {
    const p = PRODUCTS.find(p => p.id === item.id);
    html += `<div class="summary-row"><span>${p.emoji} ${p.name} × ${item.qty}</span><span>${formatRs(p.price * item.qty)}</span></div>`;
  });
  html += `</div>
    <div style="display:flex;justify-content:space-between;font-size:15px;margin-bottom:8px">
      <span>Payment:</span><span>${payLabels[orderDetails.payment]}</span>
    </div>`;
  if (orderDetails.txnId) {
    html += `<div style="display:flex;justify-content:space-between;font-size:13px;color:var(--muted);margin-bottom:8px">
      <span>Txn ID:</span><span>${orderDetails.txnId}</span>
    </div>`;
  }
  html += `<div class="summary-total" style="display:flex;justify-content:space-between;padding-top:10px;border-top:1px solid var(--border)">
    <span>Total</span><span>${formatRs(cartTotal())}</span>
  </div>`;
  el.innerHTML = html;
}

function placeOrder() {
  const btn = document.getElementById("placeOrderBtn");
  btn.textContent = "Placing Order...";
  btn.disabled = true;

  const payLabels = { cod: "Cash on Delivery", easypaisa: "EasyPaisa/JazzCash", bank: "Bank Transfer" };
  const itemsText = cart.map(item => {
    const p = PRODUCTS.find(p => p.id === item.id);
    return `  ${p.name} x ${item.qty}  =  ${formatRs(p.price * item.qty)}`;
  }).join("\n");

  const orderText = `
New Order from ${CONFIG.storeName}
================================
Customer: ${orderDetails.name}
Phone: ${orderDetails.phone}
Email: ${orderDetails.email || "N/A"}
City: ${orderDetails.city}
Address: ${orderDetails.address}

Payment: ${payLabels[orderDetails.payment]}
${orderDetails.txnId ? "Transaction ID: " + orderDetails.txnId : ""}

Items:
${itemsText}

Total: ${formatRs(cartTotal())}
================================
Order placed via website.
  `.trim();

  // Send via mailto (opens email client)
  const subject = encodeURIComponent(`New Order — ${CONFIG.storeName} — ${orderDetails.name} — ${formatRs(cartTotal())}`);
  const body = encodeURIComponent(orderText);
  const mailtoLink = `mailto:${CONFIG.storeEmail}?subject=${subject}&body=${body}`;

  // Build WhatsApp link
  const waText = encodeURIComponent(
    `🏏 *New Order — ${CONFIG.storeName}*\n\n*Name:* ${orderDetails.name}\n*Phone:* ${orderDetails.phone}\n*City:* ${orderDetails.city}\n*Address:* ${orderDetails.address}\n\n*Payment:* ${payLabels[orderDetails.payment]}\n\n*Items:*\n${cart.map(i => { const p = PRODUCTS.find(p => p.id === i.id); return `${p.emoji} ${p.name} x${i.qty} = ${formatRs(p.price * i.qty)}`; }).join("\n")}\n\n*Total: ${formatRs(cartTotal())}*`
  );
  const whatsappLink = `https://wa.me/${CONFIG.whatsappNumber}?text=${waText}`;

  // Open email
  window.location.href = mailtoLink;

  // Show success
  setTimeout(() => {
    const successMsg = document.getElementById("successMsg");
    successMsg.innerHTML = `
      Thank you, <strong>${orderDetails.name}</strong>! Your order for <strong>${formatRs(cartTotal())}</strong> has been placed.<br><br>
      ${orderDetails.payment === "cod" ? "✅ You'll pay when delivery arrives." : `✅ Payment method: ${payLabels[orderDetails.payment]}.`}<br><br>
      We'll confirm via WhatsApp/Phone shortly. You can also click below to confirm on WhatsApp.
    `;
    document.getElementById("whatsappLink").href = whatsappLink;
    showPane("Success");
    document.querySelectorAll(".step").forEach(s => s.classList.add("done"));
    cart = [];
    saveCart();
    renderCartBadge();
    renderCartItems();
  }, 600);
}

// ============================================================
// ENQUIRY FORM
// ============================================================
function setupEnquiryForm() {
  document.getElementById("enquiryForm").addEventListener("submit", function (e) {
    e.preventDefault();
    const fd = new FormData(this);
    const name = fd.get("ename"), phone = fd.get("ephone"), message = fd.get("emessage");
    const subject = encodeURIComponent(`Enquiry from ${name} — ${CONFIG.storeName}`);
    const body = encodeURIComponent(`Name: ${name}\nPhone: ${phone}\n\nMessage:\n${message}`);
    window.location.href = `mailto:${CONFIG.storeEmail}?subject=${subject}&body=${body}`;
    document.getElementById("enquiryMsg").textContent = "✅ Your email client will open to send the enquiry!";
    this.reset();
  });
}

// ============================================================
// PAYMENT METHOD SWITCHING
// ============================================================
function setupPaymentCards() {
  document.querySelectorAll('input[name="payment"]').forEach(radio => {
    radio.addEventListener("change", () => {
      document.querySelectorAll(".payment-detail").forEach(d => d.classList.add("hidden"));
      document.getElementById(radio.value + "Detail").classList.remove("hidden");
    });
  });
}

// ============================================================
// HEADER SCROLL
// ============================================================
function setupHeader() {
  window.addEventListener("scroll", () => {
    document.getElementById("mainHeader").classList.toggle("scrolled", window.scrollY > 30);
  });
}

// ============================================================
// MOBILE MENU
// ============================================================
function setupMobileMenu() {
  document.getElementById("menuToggle").addEventListener("click", () => {
    document.getElementById("navLinks").classList.toggle("mobile-open");
  });
}

// ============================================================
// INIT
// ============================================================
document.addEventListener("DOMContentLoaded", () => {
  // Footer year
  document.getElementById("footerYear").textContent = new Date().getFullYear();

  // Render products
  renderProducts();
  renderCartBadge();
  renderCartItems();

  // Category pills
  document.querySelectorAll(".cat-pill").forEach(pill => {
    pill.addEventListener("click", () => {
      document.querySelectorAll(".cat-pill").forEach(p => p.classList.remove("active"));
      pill.classList.add("active");
      currentCat = pill.dataset.cat;
      renderProducts();
    });
  });

  // Search
  document.getElementById("searchInput").addEventListener("input", e => {
    searchQuery = e.target.value.trim().toLowerCase();
    renderProducts();
  });

  // Sort
  document.getElementById("sortSelect").addEventListener("change", e => {
    currentSort = e.target.value;
    renderProducts();
  });

  // Cart open/close
  document.getElementById("cartTrigger").addEventListener("click", openCart);
  document.getElementById("drawerClose").addEventListener("click", closeCart);
  document.getElementById("cartOverlay").addEventListener("click", closeCart);

  // Checkout
  document.getElementById("checkoutBtn").addEventListener("click", openCheckout);
  document.getElementById("modalClose").addEventListener("click", closeCheckout);
  document.getElementById("checkoutOverlay").addEventListener("click", e => {
    if (e.target === document.getElementById("checkoutOverlay")) closeCheckout();
  });

  setupPaymentCards();
  setupEnquiryForm();
  setupHeader();
  setupMobileMenu();
});
