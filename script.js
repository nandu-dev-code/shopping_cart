const PRODUCTS = [
    { id: 1, name: "Wireless Headphones", price: 79.99, image: "images/headphones.svg" },
    { id: 2, name: "Smart Fitness Watch", price: 129.99, image: "images/smartwatch.svg" },
    { id: 3, name: "Mechanical Keyboard", price: 89.50, image: "images/keyboard.svg" },
    { id: 4, name: "Ergonomic Wireless Mouse", price: 39.99, image: "images/mouse.svg" },
    { id: 5, name: "Portable Bluetooth Speaker", price: 54.99, image: "images/speaker.svg" },
    { id: 6, name: "Minimalist Laptop Backpack", price: 64.00, image: "images/backpack.svg" }
];

let cart = [];

function formatCurrency(amount) {
    return `$${amount.toFixed(2)}`;
}

function calculateItemPrice(price, quantity) {
    return Math.round(price * quantity * 100) / 100;
}

function calculateCartTotal() {
    const total = cart.reduce((sum, item) => {
        return sum + calculateItemPrice(item.price, item.quantity);
    }, 0);
    return Math.round(total * 100) / 100;
}

function calculateTotalItems() {
    return cart.reduce((sum, item) => sum + item.quantity, 0);
}

function showStatus(message) {
    const statusEl = document.getElementById("cart-status");
    if (statusEl) {
        statusEl.textContent = message;
    }
}

function addToCart(productId) {
    const product = PRODUCTS.find((item) => item.id === productId);
    if (!product) {
        return;
    }

    const existingItem = cart.find((item) => item.id === productId);
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            id: product.id,
            name: product.name,
            price: product.price,
            image: product.image,
            quantity: 1
        });
    }

    renderCart();
    showStatus(`Added "${product.name}" to your cart.`);
}

function removeFromCart(productId) {
    const itemToRemove = cart.find((item) => item.id === productId);
    if (!itemToRemove) {
        return;
    }

    cart = cart.filter((item) => item.id !== productId);
    renderCart();
    showStatus(`Removed "${itemToRemove.name}" from your cart.`);
}

function increaseQuantity(productId) {
    const item = cart.find((entry) => entry.id === productId);
    if (!item) {
        return;
    }

    item.quantity += 1;
    renderCart();
    showStatus("");
}

function decreaseQuantity(productId) {
    const item = cart.find((entry) => entry.id === productId);
    if (!item) {
        return;
    }

    if (item.quantity > 1) {
        item.quantity -= 1;
        renderCart();
        showStatus("");
    } else {
        removeFromCart(productId);
    }
}

function clearCart() {
    if (cart.length === 0) {
        return;
    }

    cart = [];
    renderCart();
    showStatus("Cart cleared.");
}

function checkout() {
    if (cart.length === 0) {
        return;
    }

    const totalAmount = formatCurrency(calculateCartTotal());
    const itemCount = calculateTotalItems();
    cart = [];
    renderCart();
    showStatus(`Order placed for ${itemCount} item(s) totaling ${totalAmount}!`);
}

function renderCart() {
    const cartItemsEl = document.getElementById("cart-items");
    const totalItemsEl = document.getElementById("total-items");
    const totalAmountEl = document.getElementById("total-amount");
    const headerCountEl = document.getElementById("header-cart-count");
    const clearBtn = document.getElementById("clear-cart-btn");
    const checkoutBtn = document.getElementById("checkout-btn");

    const totalItems = calculateTotalItems();
    const totalAmount = calculateCartTotal();

    totalItemsEl.textContent = String(totalItems);
    totalAmountEl.textContent = formatCurrency(totalAmount);
    headerCountEl.textContent = String(totalItems);

    const isEmpty = cart.length === 0;
    clearBtn.disabled = isEmpty;
    checkoutBtn.disabled = isEmpty;

    if (isEmpty) {
        cartItemsEl.innerHTML = `<p class="empty-cart">Your cart is empty. Add products to get started!</p>`;
        return;
    }

    cartItemsEl.innerHTML = cart
        .map((item) => {
            const itemSubtotal = calculateItemPrice(item.price, item.quantity);
            return `
                <div class="cart-item">
                    <img src="${item.image}" alt="${item.name}" class="cart-item-img">
                    <div class="cart-item-body">
                        <div class="cart-item-top">
                            <div>
                                <div class="cart-item-title">${item.name}</div>
                                <div class="cart-item-unit">${formatCurrency(item.price)} each</div>
                            </div>
                            <button
                                type="button"
                                class="btn-remove"
                                onclick="removeFromCart(${item.id})"
                                aria-label="Remove ${item.name}"
                            >
                                Remove
                            </button>
                        </div>
                        <div class="cart-item-bottom">
                            <div class="qty-controls">
                                <button
                                    type="button"
                                    class="btn-qty"
                                    onclick="decreaseQuantity(${item.id})"
                                    aria-label="Decrease quantity of ${item.name}"
                                >-</button>
                                <span class="qty-value">${item.quantity}</span>
                                <button
                                    type="button"
                                    class="btn-qty"
                                    onclick="increaseQuantity(${item.id})"
                                    aria-label="Increase quantity of ${item.name}"
                                >+</button>
                            </div>
                            <span class="cart-item-subtotal">${formatCurrency(itemSubtotal)}</span>
                        </div>
                    </div>
                </div>
            `;
        })
        .join("");
}

if (typeof module !== "undefined" && module.exports) {
    module.exports = {
        PRODUCTS,
        addToCart,
        removeFromCart,
        increaseQuantity,
        decreaseQuantity,
        calculateItemPrice,
        calculateCartTotal,
        calculateTotalItems,
        clearCart,
        checkout,
        getCart: () => cart
    };
}
