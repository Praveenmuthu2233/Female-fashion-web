const token = localStorage.getItem("token");

if (!token) location.href = "index.html";

fetch("http://localhost:5000/api/orders/cart", {
  headers: { Authorization: "Bearer " + token }
})
  .then(res => res.json())
  .then(items => {
    const grid = document.getElementById("profileCart");

    if (items.length === 0) {
      grid.innerHTML = "<p>No items in cart</p>";
      return;
    }

    items.forEach(i => {
      grid.innerHTML += `
        <div class="product">
          <img src="${i.image}">
          <div class="product-content">
            <h3>${i.name}</h3>
            <p>₹${i.price} × ${i.qty}</p>
          </div>
        </div>
      `;
    });
  });
