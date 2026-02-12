document.addEventListener("DOMContentLoaded", () => {
  const token = localStorage.getItem("token");
  console.log("TOKEN:", token);

  if (!token) {
    location.href = "index.html";
    return;
  }

  const grid = document.getElementById("cartGrid");
  const summary = document.getElementById("cartSummary");
  const totalEl = document.getElementById("cartTotal");

  if (!grid || !summary || !totalEl) {
    console.error("Cart HTML elements missing");
    return;
  }

  fetch("http://localhost:5000/api/orders/cart", {
    headers: {
      Authorization: "Bearer " + token
    }
  })
    .then(res => res.json())
    .then(data => {
      console.log("CART DATA:", data);

      if (data.message) {
        grid.innerHTML = `<p>${data.message}</p>`;
        return;
      }

      if (!Array.isArray(data) || data.length === 0) {
        grid.innerHTML = "<p>Your cart is empty</p>";
        return;
      }

      grid.innerHTML = "";
      let total = 0;

      data.forEach(item => {
        total += item.price * item.qty;

        grid.innerHTML += `
          <div class="product">
            <img src="${item.image}">
            <div class="product-content">
              <h3>${item.name}</h3>
              <p>₹${item.price}</p>
              <small>Qty: ${item.qty}</small>
            </div>
          </div>
        `;
      });

      totalEl.innerText = total;
      summary.classList.remove("hidden");
    })
    .catch(err => console.error("Fetch failed:", err));
});
function logout() {
  localStorage.removeItem("token");
  window.location.href = "index.html";
}
