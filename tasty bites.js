// Scroll to Menu
function scrollToMenu() {
    document.getElementById('menu').scrollIntoView({
        behavior: 'smooth'
    });
}

// Menu Items
const menuData = [{
        name: 'Spring Rolls',
        category: 'starter',
        price: 5,
        emoji: '🥟'
    },
    {
        name: 'Garlic Bread',
        category: 'starter',
        price: 4,
        emoji: '🍞'
    },
    {
        name: 'Pizza',
        category: 'main',
        price: 12,
        emoji: '🍕'
    },
    {
        name: 'Pasta',
        category: 'main',
        price: 10,
        emoji: '🍝'
    },
    {
        name: 'Cheesecake',
        category: 'dessert',
        price: 6,
        emoji: '🍰'
    },
    {
        name: 'Ice Cream',
        category: 'dessert',
        price: 5,
        emoji: '🍨'
    },
    {
        name: 'Chocolate Cake',
        category: 'dessert',
        price: 6,
        emoji: '🍫'
    }
];

let cart = [];

// Display Menu
function displayMenu(items) {
    const container = document.getElementById('menu-items');
    container.innerHTML = '';
    items.forEach(item => {
        const div = document.createElement('div');
        div.className = 'menu-item';
        div.innerHTML = `<div class="emoji">${item.emoji}</div>
                     <h3>${item.name}</h3>
                     <p>$${item.price}</p>
                     <button onclick="addToCart('${item.name}')">Add to Cart</button>`;
        container.appendChild(div);
    });
}
displayMenu(menuData);

// Filter Menu
function filterMenu(category) {
    if (category === 'all') displayMenu(menuData);
    else displayMenu(menuData.filter(item => item.category === category));
}

// Add to Cart
function addToCart(name) {
    const item = menuData.find(i => i.name === name);
    const existing = cart.find(i => i.name === name);
    if (existing) existing.quantity += 1;
    else cart.push({
        ...item,
        quantity: 1
    });
    displayCart();
}

// Display Cart
function displayCart() {
    const cartContainer = document.getElementById('cart-items');
    cartContainer.innerHTML = '';
    cart.forEach((item, index) => {
        const div = document.createElement('div');
        div.className = 'cart-item';
        div.innerHTML = `
      <span>${item.emoji} ${item.name}</span>
      <input type="number" min="1" value="${item.quantity}" onchange="updateQuantity(${index},this.value)">
      <span>$${(item.price*item.quantity).toFixed(2)}</span>
      <button onclick="removeFromCart(${index})">❌</button>
    `;
        cartContainer.appendChild(div);
    });
    const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
    document.getElementById('total').textContent = total.toFixed(2);
}

// Update Quantity
function updateQuantity(index, value) {
    cart[index].quantity = parseInt(value);
    displayCart();
}

// Remove from Cart
function removeFromCart(index) {
    cart.splice(index, 1);
    displayCart();
}

// Testimonials Carousel
const testimonials = [
    "Best food ever! - Alice 😍",
    "Amazing experience, will come again! - John 👍",
    "Loved the desserts! - Emma 🍰",
];
let currentTestimonial = 0;

function showTestimonial() {
    document.getElementById('testimonial-container').textContent = testimonials[currentTestimonial];
    currentTestimonial = (currentTestimonial + 1) % testimonials.length;
}
setInterval(showTestimonial, 3000);
showTestimonial();

// Form Validation
document.getElementById('contactForm').addEventListener('submit', function(e) {
    e.preventDefault();
    alert('Thank you! Your reservation is confirmed 🥳');
    this.reset();
});