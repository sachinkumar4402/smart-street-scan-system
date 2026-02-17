const menuItems = [
    { id: 1, name: "Burger", price: 60 },
    { id: 2, name: "Pizza", price: 120 },
    { id: 3, name: "Fries", price: 40 },
    { id: 4, name: "Cold Drink", price: 30 }
];

let cart = [];

const menuDiv = document.getElementById("menu");
const cartDiv = document.getElementById("cart");
const totalSpan = document.getElementById("total");

function loadMenu() {
    menuDiv.innerHTML = menuItems.map(item => `
        <div class="bg-white p-4 rounded-xl shadow">
            <h3 class="font-bold">${item.name}</h3>
            <p>₹${item.price}</p>
            <button onclick="addToCart(${item.id})"
                class="mt-2 bg-blue-600 text-white px-3 py-1 rounded">
                Add
            </button>
        </div>
    `).join('');
}

function addToCart(id) {
    const item = menuItems.find(i => i.id === id);
    const existing = cart.find(i => i.id === id);

    if (existing) {
        existing.qty++;
    } else {
        cart.push({ ...item, qty: 1 });
    }
    renderCart();
}

function renderCart() {
    if (cart.length === 0) {
        cartDiv.innerHTML = "<p class='text-gray-400'>Cart is empty</p>";
        totalSpan.textContent = 0;
        return;
    }

    let total = 0;
    cartDiv.innerHTML = cart.map(item => {
        total += item.price * item.qty;
        return `
            <div class="flex justify-between text-sm">
                <span>${item.name} x ${item.qty}</span>
                <span>₹${item.price * item.qty}</span>
            </div>
        `;
    }).join("");

    totalSpan.textContent = total;
}

function cashOnDelivery() {
    if (cart.length === 0) {
        alert("Cart is empty!");
        return;
    }

    const orders = JSON.parse(localStorage.getItem("orders")) || [];

    const order = {
        id: Date.now(),
        items: cart,
        total: Number(totalSpan.textContent),
        payment: "Cash on Delivery (Paid)",
        status: "Waiting for Approval",
        ready: false
    };

    orders.push(order);
    localStorage.setItem("orders", JSON.stringify(orders));

    cart = [];
    renderCart();

    alert("Payment successful! Order placed.");
}

loadMenu();
renderCart();

/* 🔔 Check if order approved */
setInterval(() => {
    const orders = JSON.parse(localStorage.getItem("orders")) || [];
    const approvedOrder = orders.find(o => o.ready === true && !o.notified);

    if (approvedOrder) {
        alert("🍽️ Your order is being prepared!");
        approvedOrder.notified = true;
        localStorage.setItem("orders", JSON.stringify(orders));
    }
}, 3000);
