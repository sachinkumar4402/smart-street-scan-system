const ordersDiv = document.getElementById("orders");

function loadOrders() {
    const orders = JSON.parse(localStorage.getItem("orders")) || [];

    if (orders.length === 0) {
        ordersDiv.innerHTML =
            "<p class='text-center text-gray-400 mt-20'>No Orders</p>";
        return;
    }

    ordersDiv.innerHTML = orders.map(order => `
        <div class="bg-white p-5 rounded-xl shadow">
            <h2 class="font-bold mb-2">Order #${order.id}</h2>

            <div class="bg-gray-50 p-3 rounded mb-3">
                ${order.items.map(i => `
                    <div class="flex justify-between text-sm">
                        <span>${i.name} x ${i.qty}</span>
                        <span>₹${i.price * i.qty}</span>
                    </div>
                `).join("")}
            </div>

            <p class="font-bold">Total: ₹${order.total}</p>
            <p class="text-sm text-gray-500">${order.payment}</p>

            <div class="mt-3">
                ${order.ready
                    ? `<span class="text-green-600 font-bold">✔ Approved</span>`
                    : `<button onclick="approveOrder(${order.id})"
                        class="bg-green-600 text-white px-4 py-2 rounded-lg font-bold">
                        Approve Order
                       </button>`
                }
            </div>
        </div>
    `).join("");
}

function approveOrder(orderId) {
    const orders = JSON.parse(localStorage.getItem("orders")) || [];

    orders.forEach(order => {
        if (order.id === orderId) {
            order.ready = true;
        }
    });

    localStorage.setItem("orders", JSON.stringify(orders));
    loadOrders();
}

loadOrders();
