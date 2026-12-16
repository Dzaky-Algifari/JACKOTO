
// NOMOR WHATSAPP ADMIN JACKOTO
// Format internasional: 62 + nomor HP tanpa angka 0 di depan.
const WHATSAPP_NUMBER = "62895418534020";

// DATA PRODUK JACKOTO
const products = [
  {
    id: 1,
    name: "CNC Radial Brake Caliper 4P",
    category: "Rem",
    price: 1850000,
    tag: "BEST SELLER",
    image: "https://www.helperformance.com/media/catalog/product/cache/17c7f4f68620b3f959ccbe31dfe5e90c/h/c/hc2-108-32-32-bk-fb_mkii_front_side.jpg"
  },
  {
    id: 2,
    name: "Master Rem Radial Adjustable",
    category: "Rem",
    price: 1250000,
    tag: "PREMIUM",
    image: "https://superbikesupply.com.au/cdn/shop/products/BREMBO-02-02-17107436gfddggggg.jpg?v=1556591617&width=800"
  },
  {
    id: 3,
    name: "Aluminium Top Box Adventure 45L",
    category: "Box",
    price: 2450000,
    tag: "TOURING PICK",
    image: "https://i.ebayimg.com/images/g/lMoAAOSwyBNltyB~/s-l960.jpg"
  },
  {
    id: 4,
    name: "Side Box Touring Aluminium 2 Pcs",
    category: "Box",
    price: 3850000,
    tag: "NEW ARRIVAL",
    image: "https://data.outletmoto.eu/imgprodotto/pair-of-side-cases-kappa-kve37apack2-adventure-silver_18325.jpg"
  },
  {
    id: 5,
    name: "Bracket Top Box Heavy Duty",
    category: "Breket",
    price: 475000,
    tag: "STRONG MOUNT",
    image: "https://shop4.daumcdn.net/thumb/R500x500/?fname=http%3A%2F%2Fshop4.daumcdn.net%2Fshophow%2Fp%2FA5103023437.jpg%3Fut%3D20210702145709"
  },
  {
    id: 6,
    name: "Bracket Side Box CNC Adventure",
    category: "Breket",
    price: 890000,
    tag: "TOURING GRADE",
    image: "https://www.static-src.com/wcsstore/Indraprastha/images/catalog/full/catalog-image/96/MTA-183161660/cfmoto_side_rack_bracket_pannier_motor_cfmoto_450_mt_kanan_kiri_plug_n_play_full02_fg8cmxtj.webp"
  },
  {
    id: 7,
    name: "Slip-On Exhaust Stainless Steel",
    category: "Knalpot",
    price: 1650000,
    tag: "PERFORMANCE",
    image: "https://s.alicdn.com/@sc04/kf/H390559af70724f7facca03480e33ec8bg/Motorcycle-Exhaust-Modify-Slip-on-Line-Middle-Pipe-Yoshimura-Muffler-with-DB-Killer-for-Honda-ADV350-Forza350-NSS350-2021-2024.jpg"
  },
  {
    id: 8,
    name: "Handguard Aluminium Adventure",
    category: "Aksesoris",
    price: 395000,
    tag: "RIDER FAVORITE",
    image: "https://store.cmgmotorcycles.co.nz/cdn/shop/products/f58e87f3867119ee833091921bedca32.jpg?v=1701410921&width=650"
  }
];

// KERANJANG BELANJA
let cart = [];
let activeFilter = "Semua";

// FORMAT RUPIAH
const rupiah = (number) =>
  new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0
  }).format(number);


// MENAMPILKAN PRODUK
function renderProducts() {
  const searchInput = document.getElementById("searchInput");
  const productGrid = document.getElementById("productGrid");

  const q = searchInput.value.toLowerCase().trim();

  const shown = products.filter((p) => {
    const matchCategory =
      activeFilter === "Semua" || p.category === activeFilter;

    const matchSearch = p.name.toLowerCase().includes(q);

    return matchCategory && matchSearch;
  });

  productGrid.innerHTML = shown.length
    ? shown.map((p) => `
      <article class="product-card">
        <div class="product-image">
          <img
            src="${p.image}"
            alt="${p.name}"
            loading="lazy"
            onerror="this.onerror=null;this.src='https://placehold.co/600x450/171717/d4a84f?text=JACKOTO+PRODUCT';"
          >
          <span class="tag">${p.tag}</span>
        </div>

        <div class="product-info">
          <span class="product-category">${p.category}</span>
          <h3>${p.name}</h3>

          <div class="price">${rupiah(p.price)}</div>

          <div class="product-actions">
            <button class="add-btn" onclick="addToCart(${p.id})">
              + KERANJANG
            </button>

            <button class="buy-btn" onclick="buyNow(${p.id})">
              BELI SEKARANG ↗
            </button>
          </div>
        </div>
      </article>
    `).join("")
    : "<p>Produk tidak ditemukan. Coba kata kunci lain.</p>";
}


// MENAMBAHKAN PRODUK KE KERANJANG
function addToCart(id) {
  const item = cart.find((x) => x.id === id);

  if (item) {
    item.qty++;
  } else {
    cart.push({ id, qty: 1 });
  }

  renderCart();
  openCart();
}


// MENGUBAH JUMLAH PRODUK
function changeQty(id, delta) {
  const item = cart.find((x) => x.id === id);

  if (!item) return;

  item.qty += delta;

  if (item.qty <= 0) {
    cart = cart.filter((x) => x.id !== id);
  }

  renderCart();
}


// MENAMPILKAN ISI KERANJANG
function renderCart() {
  const count = cart.reduce((sum, item) => sum + item.qty, 0);

  const total = cart.reduce((sum, item) => {
    const product = products.find((p) => p.id === item.id);
    return sum + item.qty * product.price;
  }, 0);

  document.getElementById("cartCount").textContent = count;
  document.getElementById("cartTotal").textContent = rupiah(total);

  document.getElementById("cartItems").innerHTML = cart.length
    ? cart.map((item) => {
        const p = products.find((product) => product.id === item.id);

        return `
          <div class="cart-item">
            <div>
              <strong>${p.name}</strong>
              <small>${rupiah(p.price)} × ${item.qty}</small>
            </div>

            <div class="qty">
              <button onclick="changeQty(${p.id}, -1)">−</button>
              ${item.qty}
              <button onclick="changeQty(${p.id}, 1)">+</button>
            </div>
          </div>
        `;
      }).join("")
    : '<p class="empty">Keranjang masih kosong.</p>';
}


// MEMBUKA DAN MENUTUP KERANJANG
function openCart() {
  document.getElementById("cartPanel").classList.add("show");
  document.getElementById("cartOverlay").classList.add("show");
}

function closeCart() {
  document.getElementById("cartPanel").classList.remove("show");
  document.getElementById("cartOverlay").classList.remove("show");
}


// MEMBUAT PESAN WHATSAPP
function orderMessage(items) {
  const detail = items.map((item) => {
    const p = products.find((product) => product.id === item.id);

    return `- ${p.name} (${item.qty}x) = ${rupiah(p.price * item.qty)}`;
  }).join("\n");

  const total = items.reduce((sum, item) => {
    const p = products.find((product) => product.id === item.id);
    return sum + p.price * item.qty;
  }, 0);

  return `Halo JACKOTO, saya ingin melakukan pemesanan:

${detail}

Total belanja: ${rupiah(total)}

Tolong informasikan stok, ongkir, dan cara pembayarannya.

Terima kasih.`;
}


// MENGIRIM PESAN KE WHATSAPP
function sendWhatsApp(items) {
  if (!items.length) {
    alert("Keranjang masih kosong.");
    return;
  }

  const message = encodeURIComponent(orderMessage(items));

  window.open(
    `https://wa.me/${WHATSAPP_NUMBER}?text=${message}`,
    "_blank"
  );
}


// BELI LANGSUNG
function buyNow(id) {
  sendWhatsApp([{ id: id, qty: 1 }]);
}


// TOMBOL CHECKOUT
document.getElementById("checkoutBtn").addEventListener("click", () => {
  sendWhatsApp(cart);
});


// TOMBOL KERANJANG
document.getElementById("cartOpen").addEventListener("click", openCart);
document.getElementById("cartClose").addEventListener("click", closeCart);
document.getElementById("cartOverlay").addEventListener("click", closeCart);


// FITUR PENCARIAN
document.getElementById("searchInput").addEventListener("input", renderProducts);


// FILTER KATEGORI
document.querySelectorAll("[data-filter]").forEach((btn) => {
  btn.addEventListener("click", () => {
    activeFilter = btn.dataset.filter;

    document.querySelectorAll(".filter").forEach((button) => {
      button.classList.toggle(
        "active",
        button.dataset.filter === activeFilter
      );
    });

    renderProducts();

    document.getElementById("products").scrollIntoView({
      behavior: "smooth"
    });
  });
});


// MENU NAVIGASI MOBILE
document.getElementById("menuToggle").addEventListener("click", () => {
  document.getElementById("nav").classList.toggle("open");
});


// TOMBOL PENCARIAN
document.getElementById("searchToggle").addEventListener("click", () => {
  document.getElementById("searchInput").focus();

  document.getElementById("products").scrollIntoView({
    behavior: "smooth"
  });
});


// LINK WHATSAPP
const waLink =
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    "Halo JACKOTO, saya ingin bertanya tentang produk touring."
  )}`;

document.getElementById("floatingWa").href = waLink;
document.getElementById("contactWa").href = waLink;


// MENJALANKAN WEBSITE
renderProducts();
renderCart();
