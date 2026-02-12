document.addEventListener("DOMContentLoaded", () => {
  fetch("http://localhost:5000/api/orders/history", {
    headers: { Authorization: "Bearer " + localStorage.getItem("token") }
  })
    .then(res => res.json())
    .then(data => {
      const list = document.getElementById("ordersList");

      if (data.length === 0) {
        list.innerHTML = "<p>No orders found</p>";
        return;
      }

      data.forEach(o => {
        list.innerHTML += `
          <div class="product">
            <h3>Order #${o.id}</h3>
            <p>Total: ₹${o.total}</p>
            <small>${new Date(o.created_at).toLocaleString()}</small>
          </div>
        `;
      });
    });
});
