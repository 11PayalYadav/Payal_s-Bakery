
"use strict";

// 1. Shopping cart
const cart = [];

const cartButton = document.getElementById("cartButton");
const cartPanel = document.getElementById("cartPanel");
const cartOverlay = document.getElementById("cartOverlay");
const closeCartButton = document.getElementById("closeCart");
const cartItems = document.getElementById("cartItems");
const cartCount = document.getElementById("cartCount");
const cartTotal = document.getElementById("cartTotal");

// Open cart
function openCart() {
    cartPanel.classList.add("open");
    cartOverlay.classList.add("show");
    cartPanel.setAttribute("aria-hidden", "false");
}

// Close cart
function closeCart() {
    cartPanel.classList.remove("open");
    cartOverlay.classList.remove("show");
    cartPanel.setAttribute("aria-hidden", "true");
}

// Add product to cart
function addToCart(name, price) {
    const existingItem = cart.find(item => item.name === name);

    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({
            name: name,
            price: price,
            quantity: 1
        });
    }

    updateCart();
    openCart();
}

// Update cart display
function updateCart() {
    cartItems.innerHTML = "";

    let totalQuantity = 0;
    let totalPrice = 0;

    if (cart.length === 0) {
        cartItems.innerHTML = "<p>Your cart is empty!</p>";
    }

    cart.forEach((item, index) => {
        totalQuantity += item.quantity;
        totalPrice += item.price * item.quantity;

        const div = document.createElement("div");
        div.className = "cart-item";

        div.innerHTML = `
            <div>
                <strong>${item.name}</strong>
                <p>₹${item.price} each</p>

                <div class="quantity-controls">
                    <button data-action="decrease" data-index="${index}">−</button>
                    <span>${item.quantity}</span>
                    <button data-action="increase" data-index="${index}">+</button>
                </div>
            </div>

            <button class="remove-item"
                data-action="remove"
                data-index="${index}">
                Remove
            </button>
        `;

        cartItems.appendChild(div);
    });

    cartCount.textContent = totalQuantity;
    cartTotal.textContent = "₹" + totalPrice;
}

// Connect Add to Cart buttons
document.querySelectorAll(".add-button").forEach(button => {
    button.addEventListener("click", function() {
        const name = this.dataset.name;
        const price = Number(this.dataset.price);

        addToCart(name, price);
    });
});

// Increase, decrease and remove products
cartItems.addEventListener("click", function(event) {
    const button = event.target.closest("button[data-action]");

    if (!button) return;

    const index = Number(button.dataset.index);
    const action = button.dataset.action;

    if (action === "increase") {
        cart[index].quantity++;
    }

    if (action === "decrease") {
        cart[index].quantity--;

        if (cart[index].quantity <= 0) {
            cart.splice(index, 1);
        }
    }

    if (action === "remove") {
        cart.splice(index, 1);
    }

    updateCart();
});

// Cart open and close events
cartButton.addEventListener("click", openCart);
closeCartButton.addEventListener("click", closeCart);
cartOverlay.addEventListener("click", closeCart);

// 2. Product search and category filter
const searchInput = document.getElementById("productSearch");
const categoryFilter = document.getElementById("categoryFilter");
const products = document.querySelectorAll(".product-card");
const noResults = document.getElementById("noResults");

function filterProducts() {
    const searchText = searchInput.value.toLowerCase();
    const selectedCategory = categoryFilter.value;

    let visibleProducts = 0;

    products.forEach(product => {
        const name = product.querySelector("h3").textContent.toLowerCase();
        const category = product.dataset.category;

        const matchesSearch = name.includes(searchText);
        const matchesCategory =
            selectedCategory === "all" ||
            category === selectedCategory;

        const showProduct = matchesSearch && matchesCategory;

        product.hidden = !showProduct;

        if (showProduct) {
            visibleProducts++;
        }
    });

    noResults.hidden = visibleProducts > 0;
}

searchInput.addEventListener("input", filterProducts);
categoryFilter.addEventListener("change", filterProducts);

// 3. Checkout demo
document.getElementById("checkoutButton").addEventListener("click", function() {
    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }

    const total = cart.reduce(
        (sum, item) => sum + item.price * item.quantity,
        0
    );

    alert(
        "Thank you for choosing Payal's Bakery!\n" +
        "Your demo order total is ₹" + total +
        "\nNo real payment or order has been placed."
    );

    cart.length = 0;
    updateCart();
    closeCart();
});

// 4. Contact form demo
const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const name = document.getElementById("customerName").value;

    document.getElementById("formMessage").textContent =
        "Thank you, " + name + "! Your demo message has been received.";

    contactForm.reset();
});

// 5. Mobile navigation
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", function() {
    navLinks.classList.toggle("show");
});

// Close mobile menu after selecting a link
navLinks.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", function() {
        navLinks.classList.remove("show");
    });
});

// 6. Automatic current year
document.getElementById("year").textContent =
    new Date().getFullYear();

// Initial cart display
updateCart();
