// --- Variables ---

// An array to store the products the user adds to their cart
// Each item will now look like: { name: "Product", price: 99.99, quantity: 1 }
let cart = [];

// --- Shopping Cart Logic ---

/**
 * Function to add a product to the cart.
 * If the product already exists, it increases the quantity.
 */
function addToCart(productName, productPrice) {
    // 1. Check if the product is already in the cart
    let existingItem = cart.find(item => item.name === productName);

    if (existingItem) {
        // If it exists, just increase the quantity
        existingItem.quantity += 1;
    } else {
        // If it's new, add it with quantity 1
        let item = {
            name: productName,
            price: productPrice,
            quantity: 1
        };
        cart.push(item);
    }

    alert("Success! " + productName + " has been added to your cart.");
    updateCartUI();
}

/**
 * Function to change the quantity of an item (+ or -)
 * @param {number} index - Position in the array
 * @param {number} delta - Change amount (1 or -1)
 */
function changeQuantity(index, delta) {
    // Update the quantity
    cart[index].quantity += delta;

    // Prevent quantity from going below 1
    if (cart[index].quantity < 1) {
        cart[index].quantity = 1;
    }

    updateCartUI();
}

/**
 * Function to remove an item completely
 */
function removeFromCart(index) {
    cart.splice(index, 1);
    updateCartUI();
}

/**
 * Function to update the HTML display of the cart
 */
function updateCartUI() {
    // Update navbar counter
    let countElement = document.getElementById('cart-count');
    // Sum up all quantities for the counter
    let totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    countElement.innerText = totalItems;

    let cartContainer = document.getElementById('cart-items-container');
    let totalPriceElement = document.getElementById('cart-total-price');

    cartContainer.innerHTML = '';
    let total = 0;

    if (cart.length === 0) {
        cartContainer.innerHTML = '<p>Your cart is currently empty.</p>';
    } else {
        for (let i = 0; i < cart.length; i++) {
            let item = cart[i];
            let subtotal = item.price * item.quantity;
            total += subtotal;

            let itemHTML = `
                <div class="cart-item">
                    <div class="cart-item-info">
                        <strong>${item.name}</strong><br>
                        <small>Unit Price: $${item.price.toFixed(2)}</small>
                    </div>
                    
                    <div class="cart-item-quantity">
                        <button class="qty-btn" onclick="changeQuantity(${i}, -1)">-</button>
                        <span>${item.quantity}</span>
                        <button class="qty-btn" onclick="changeQuantity(${i}, 1)">+</button>
                    </div>

                    <div class="cart-item-subtotal">
                        $${subtotal.toFixed(2)}
                    </div>

                    <button class="remove-btn" onclick="removeFromCart(${i})">Remove</button>
                </div>
            `;
            cartContainer.innerHTML += itemHTML;
        }
    }

    totalPriceElement.innerText = total.toFixed(2);
}

/**
 * Function to handle order confirmation
 */
function confirmOrder() {
    if (cart.length === 0) {
        alert("Your cart is empty! Please add some products first.");
        return;
    }

    alert("🎉 Order Confirmed! Thank you for shopping with Techy Park. Your order total was $" + document.getElementById('cart-total-price').innerText);
    
    // Clear the cart after order
    cart = [];
    updateCartUI();
}

// --- Navigation & Other Features ---

/**
 * Function to smoothly scroll down to the cart section.
 */
function scrollToCart() {
    document.getElementById('cart').scrollIntoView({ behavior: 'smooth' });
}

/**
 * Function to handle the contact form submission.
 */
function submitForm(event) {
    event.preventDefault();
    alert("Thank you for your message! Since this is a demo, no actual email was sent.");
}
