let cartPopupAlreadyShown = false;
document.addEventListener("DOMContentLoaded", () => {
  const grid = document.getElementById("collectionGrid");

  if (!grid) {
    console.error("collectionGrid not found");
    return;
  }

  if (typeof PRODUCT_CONFIG === "undefined") {
    console.error("PRODUCT_CONFIG not loaded");
    return;
  }

  loadCollection("all");
  updateAuthUI();
  updateCartBadge();
});

function loadCollection(category = "all") {
  const grid = document.getElementById("collectionGrid");
  grid.innerHTML = "";

  const data =
    category === "all"
      ? PRODUCT_CONFIG
      : PRODUCT_CONFIG.filter(p => p.category === category);

  if (data.length === 0) {
    grid.innerHTML = "<p>No products found</p>";
    return;
  }

  data.forEach(p => {
    grid.innerHTML += `
      <div class="product">
        <img src="${p.image}">
        <div class="product-content">
          <h3>${p.name}</h3>
          <p>₹${p.price}</p>
          <button onclick="addToCart(${p.id})" alert="Hi">Add to Cart</button>
        </div>
      </div>
    `;
  });
}

const shownPopups = JSON.parse(localStorage.getItem("shownPopups")) || {};

// function addToCart(id) {
//   const product = PRODUCT_CONFIG.find(p => p.id === id);
//   if (!product) return;

//   let cart = JSON.parse(localStorage.getItem("cart")) || [];
//   const existing = cart.find(i => i.id === id);

//   if (existing) existing.qty += 1;
//   else cart.push({ ...product, qty: 1 });

//   localStorage.setItem("cart", JSON.stringify(cart));
//   updateCartBadge();

//   if (!shownPopups[id]) {
//     shownPopups[id] = true;
//     localStorage.setItem("shownPopups", JSON.stringify(shownPopups));
//     openCartPopup();
//   }
// }

function addToCart(productId) {
  const token = localStorage.getItem("token");

  if (!token) {
    openUserModal();
    return;
  }

  fetch("http://localhost:5000/api/orders/cart", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: "Bearer " + token
    },
    body: JSON.stringify({ product_id: productId })
  })
    .then(res => res.json())
    .then(data => {
      console.log("Cart data:", data);
      openCartPopup();
    });
}
function openCartPopup() {
  const popup = document.getElementById("cartPopup");
  const list = document.getElementById("popupCartList");
  if (!popup || !list) return;

  const cart = JSON.parse(localStorage.getItem("cart")) || [];
  list.innerHTML = "";

  cart.forEach(item => {
    list.innerHTML += `
      <div class="popup-cart-item">
        <img src="${item.image}">
        <div>
          <h4>${item.name}</h4>
          <p>₹${item.price} × ${item.qty}</p>
        </div>
      </div>
    `;
  });

  popup.style.display = "flex";
}
function closeCartPopup() {
  document.getElementById("cartPopup").style.display = "none";
}

function updateCartBadge() {
  const badge = document.getElementById("cartBadge");
  if (!badge) return;

  const cart = JSON.parse(localStorage.getItem("cart")) || [];
  const count = cart.reduce((sum, item) => sum + item.qty, 0);

  if (count > 0) {
    badge.innerText = count;
    badge.classList.remove("hidden");
  } else {
    badge.classList.add("hidden");
  }
}


function updateAuthUI() {
  const token = localStorage.getItem("token");
  const adminToken = localStorage.getItem("adminToken");

  const loginBtn = document.getElementById("loginBtn");
  const profileArea = document.getElementById("profileArea");

  if (adminToken) {
    location.href = "admin.html";
    return;
  }

  if (token) {
    if (loginBtn) loginBtn.classList.add("hidden");
    if (profileArea) profileArea.classList.remove("hidden");

    fetch("http://localhost:5000/api/auth/profile", {
      headers: { Authorization: "Bearer " + token }
    })
      .then(r => r.json())
      .then(u => {
        const n = document.getElementById("profileName");
        const e = document.getElementById("profileEmail");
        if (n) n.innerText = u.name;
        if (e) e.innerText = u.email;
      });
  }
}

function toggleProfileMenu() {
  const menu = document.getElementById("profileMenu");
  if (menu) menu.classList.toggle("hidden");
}

function logout() {
  localStorage.clear();
  location.reload();
}

function openUserModal() {
  const m = document.getElementById("userModal");
  if (m) m.classList.add("active");
}

function openAdminModal() {
  const m = document.getElementById("adminModal");
  if (m) m.classList.add("active");
}

function closeModal() {
  const u = document.getElementById("userModal");
  const a = document.getElementById("adminModal");
  if (u) u.classList.remove("active");
  if (a) a.classList.remove("active");
}

const userLoginForm = document.getElementById("userLoginForm");

if (userLoginForm) {
  userLoginForm.onsubmit = async e => {
    e.preventDefault();

    const email = document.getElementById("uemail").value;
    const password = document.getElementById("upass").value;

    const res = await fetch("http://localhost:5000/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password })
    });

    const data = await res.json();

    if (!res.ok) {
      alert(data.message);
      return;
    }

    localStorage.setItem("token", data.token);
    localStorage.setItem("user", JSON.stringify(data.user));
    location.reload();
  };
}


const adminLoginForm = document.getElementById("adminLoginForm");
if (adminLoginForm) {
  adminLoginForm.onsubmit = async e => {
    e.preventDefault();
    const email = document.getElementById("aemail").value;
    const password = document.getElementById("apass").value;

    const res = await fetch("http://localhost:5000/api/auth/admin/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password })
    });

    const data = await res.json();
    if (res.ok) {
      localStorage.setItem("adminToken", data.token);
      location.href = "admin.html";
    } else alert(data.message);
  };
}
function closeCartPopup() {
  const popup = document.getElementById("cartPopup");
  if (popup) popup.style.display = "none";
}
