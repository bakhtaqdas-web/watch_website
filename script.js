/* =========================================================
   VERITAS WATCH CO. — script
   Beginner-friendly notes are left in comments throughout.
   ========================================================= */

// ---------- 1. Product data ----------
// Replace this with the client's real products, prices and photos.
// Once you have real images, change renderProduct() below to output
// an <img src="..."> instead of the placeholder div.
const featuredProducts = [
  { name: "Auritas Heritage",  price: "Rs. 12,900", badge: null },
  { name: "Veritas Chrono",    price: "Rs. 15,499", badge: null },
  { name: "Veritas Automatic", price: "Rs. 17,900", badge: null },
  { name: "Veritas Moonphase", price: "Rs. 18,900", badge: null },
];

const bestSellers = [
  { name: "Veritas Elite",   price: "Rs. 14,900", badge: "Bestseller" },
  { name: "Veritas Voyager", price: "Rs. 16,499", badge: "New" },
  { name: "Veritas Gold",    price: "Rs. 18,999", badge: "Limited" },
  { name: "Veritas Sport",   price: "Rs. 13,499", badge: "Bestseller" },
];

// ---------- 2. Render product cards ----------
function renderProduct(product, actionLabel) {
  const badgeHTML = product.badge
    ? `<span class="product-badge ${product.badge.toLowerCase()}">${product.badge}</span>`
    : "";

  const card = document.createElement("article");
  card.className = "product-card";
  card.innerHTML = `
    <div style="position:relative;">
      ${badgeHTML}
      <div class="placeholder-image" data-label="${product.name} photo"></div>
    </div>
    <p class="product-name">${product.name}</p>
    <p class="product-price">${product.price}</p>
    <button class="product-action" data-name="${product.name}">
      ${actionLabel} &rarr;
    </button>
  `;
  return card;
}

function renderGrid(containerId, products, actionLabel) {
  const container = document.getElementById(containerId);
  if (!container) return;
  products.forEach((product) => {
    container.appendChild(renderProduct(product, actionLabel));
  });
}

renderGrid("featured-grid", featuredProducts, "View Product");
renderGrid("bestsellers-grid", bestSellers, "Add to Cart");

// ---------- 3. Simple cart counter ----------
// "Add to Cart" buttons bump the number badge next to the cart icon.
// This is a front-end-only demo; a real store needs a backend/cart
// system (e.g. Shopify, WooCommerce, or a custom checkout) to
// actually process orders and payments.
let cartCount = 0;
const cartCountEl = document.querySelector(".cart-count");

document.addEventListener("click", (e) => {
  const btn = e.target.closest(".product-action");
  if (btn && btn.textContent.includes("Add to Cart")) {
    cartCount++;
    if (cartCountEl) cartCountEl.textContent = cartCount;
  }
});

// ---------- 4. Mobile menu toggle ----------
const menuToggle = document.getElementById("menu-toggle");
const mainNav = document.getElementById("main-nav");

if (menuToggle && mainNav) {
  menuToggle.addEventListener("click", () => {
    const isOpen = mainNav.classList.toggle("nav-open");
    menuToggle.classList.toggle("is-active", isOpen);
  });
}

// ---------- 5. Product carousel arrows ----------
// Scrolls the featured-products row left/right by one card width.
const grid = document.getElementById("featured-grid");
const leftArrow = document.querySelector(".carousel-arrow.left");
const rightArrow = document.querySelector(".carousel-arrow.right");

function scrollGrid(direction) {
  if (!grid) return;
  const cardWidth = grid.firstElementChild
    ? grid.firstElementChild.getBoundingClientRect().width + 24
    : 300;
  grid.scrollBy({ left: direction * cardWidth, behavior: "smooth" });
}

if (leftArrow) leftArrow.addEventListener("click", () => scrollGrid(-1));
if (rightArrow) rightArrow.addEventListener("click", () => scrollGrid(1));

// ---------- 6. Hero slide dots ----------
// Purely visual for now — wire this up to an image carousel once
// you have multiple hero photos from the client.
const dots = document.querySelectorAll(".dot");
dots.forEach((dot, i) => {
  dot.addEventListener("click", () => {
    dots.forEach((d) => d.classList.remove("active"));
    dot.classList.add("active");
  });
});

// ---------- 7. Newsletter form ----------
const newsletterForm = document.getElementById("newsletter-form");
if (newsletterForm) {
  newsletterForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const email = newsletterForm.querySelector("input").value;
    // TODO: send `email` to a real mailing list service
    // (Mailchimp, Klaviyo, etc.) via their API before going live.
    alert(`Thanks for subscribing! (${email}) — this is a placeholder action.`);
    newsletterForm.reset();
  });
}