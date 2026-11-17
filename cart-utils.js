// Cart utilities
let cart = JSON.parse(localStorage.getItem('cart')) || [];

// Update cart count display
function updateCartCount() {
    const cartCount = cart.reduce((total, item) => total + item.quantity, 0);
    const cartCountElements = document.querySelectorAll('#cartCount');
    cartCountElements.forEach(el => {
        el.textContent = cartCount;
    });
    // Notify listeners (e.g. the cart page) that the cart changed
    document.dispatchEvent(new CustomEvent('cartUpdated'));
}

// Get current cart items
function getCart() {
    return cart;
}

// Add item to cart by product id
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) {
        showNotification('Product not found', true);
        return;
    }

    const existingItem = cart.find(item => item.id === product.id);

    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({
            ...product,
            quantity: 1
        });
    }

    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
    showNotification(`${product.name} added to cart!`);
}

// Remove item from cart
function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
}

// Update item quantity
function updateQuantity(productId, quantity) {
    const item = cart.find(item => item.id === productId);
    if (item) {
        if (quantity <= 0) {
            removeFromCart(productId);
        } else {
            item.quantity = quantity;
            localStorage.setItem('cart', JSON.stringify(cart));
        }
        updateCartCount();
    }
}

// Alias used by cart.html
function updateCartItemQuantity(productId, quantity) {
    updateQuantity(productId, quantity);
}

// Subtotal before tax
function calculateTotal() {
    const subtotal = cart.reduce((total, item) => total + (item.price * item.quantity), 0);
    return parseFloat(subtotal.toFixed(2));
}

// Tax on a given subtotal (10%)
function calculateTax(subtotal) {
    return parseFloat((subtotal * 0.1).toFixed(2));
}

// Calculate totals
function calculateTotals() {
    const subtotal = calculateTotal();
    const tax = calculateTax(subtotal);
    const total = subtotal + tax;

    return {
        subtotal: subtotal,
        tax: tax,
        total: parseFloat(total.toFixed(2))
    };
}

// Generate order number
function generateOrderNumber() {
    return 'ORD-' + new Date().getTime() + '-' + Math.random().toString(36).substr(2, 9).toUpperCase();
}

// Show notification
function showNotification(message, isError = false) {
    const notification = document.createElement('div');
    notification.className = 'notification' + (isError ? ' error' : '');
    notification.textContent = message;
    document.body.appendChild(notification);

    setTimeout(() => {
        notification.remove();
    }, 3000);
}

// Clear cart
function clearCart() {
    cart = [];
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
}

// Format currency
function formatCurrency(amount) {
    return '$' + parseFloat(amount).toFixed(2);
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', function() {
    updateCartCount();
});
