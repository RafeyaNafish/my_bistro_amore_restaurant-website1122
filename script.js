/* =========================================
   0. NAVIGATION → SMOOTH SCROLLING
   ========================================= */
function scrollToSection(sectionId) {
    const element = document.getElementById(sectionId);
    if (element) {
        element.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
    }
}

document.addEventListener("DOMContentLoaded", () => {

    const navMap = {
        "Menu": "menu-section",
        "My Cart & Ratings": "cart-section",
        "Contact Us": "contact-us-section",
        "About Us": "about-us-section",
        "Ratings": "rating-section-wrapper"
    };

    document.querySelectorAll(".nav-button").forEach(button => {
        button.addEventListener("click", () => {
            const text = button.innerText.trim();
            if (navMap[text]) {
                scrollToSection(navMap[text]);
            }
        });
    });

});

/* =========================================
   1. SHOPPING CART LOGIC
   ========================================= */
const cartTable = document.getElementById('cart-table');
const cartSummary = document.querySelector('.cart-summary');
let cart = [];

function updateCartDisplay() {
    cartTable.innerHTML = `
        <tr>
            <th>Product</th>
            <th>Qty</th>
            <th>Price</th>
        </tr>
    `;

    let subtotal = 0;

    cart.forEach(item => {
        subtotal += item.price;
        const row = cartTable.insertRow();
        row.innerHTML = `
            <td>${item.name}</td>
            <td>1</td>
            <td>Rs ${item.price}</td>
        `;
    });

    const tax = subtotal * 0.05;
    const total = subtotal + tax;

    cartSummary.innerHTML = `
        <p>Subtotal: Rs ${subtotal.toFixed(2)}</p>
        <p>Tax (5%): Rs ${tax.toFixed(2)}</p>
        <p><strong>Total: Rs ${total.toFixed(2)}</strong></p>
    `;
}

document.querySelectorAll('#add-to-cart').forEach(button => {
    button.addEventListener('click', () => {
        const item = button.parentElement;
        const name = item.querySelector('h3').innerText;
        const price = parseInt(item.querySelector('.price').innerText.replace('rs', ''));

        cart.push({ name, price });
        updateCartDisplay();

        const original = button.innerText;
        button.innerText = "Added!";
        button.style.background = "#27ae60";

        setTimeout(() => {
            button.innerText = original;
            button.style.background = "#e67e22";
        }, 800);
    });
});

/* =========================================
   2. STAR RATING SYSTEM
   ========================================= */
const stars = document.querySelectorAll('.star');
const submitBtn = document.querySelector('.submit');
let currentRating = 0;

stars.forEach(star => {
    star.addEventListener('mouseover', () => {
        highlightStars(star.dataset.rating);
    });

    star.addEventListener('click', () => {
        currentRating = star.dataset.rating;
        highlightStars(currentRating);
    });

    star.addEventListener('mouseleave', () => {
        highlightStars(currentRating);
    });
});

function highlightStars(rating) {
    stars.forEach(s => {
        s.style.color = s.dataset.rating <= rating ? "gold" : "#444";
    });
}

submitBtn.addEventListener('click', () => {
    if (currentRating > 0) {
        alert(`Thank you! You rated us ${currentRating} stars ⭐`);
    } else {
        alert("Please select a rating first!");
    }
});

/* =========================================
   3. CHECKOUT BUTTON
   ========================================= */
document.getElementById('checkout-btn').addEventListener('click', () => {
    if (cart.length > 0) {
        alert("Redirecting to payment gateway...");
    } else {
        alert("Your cart is empty!");
    }
});

/* =========================================
   4. SEARCH + SCROLL TO FOOD ITEM
   ========================================= */
const searchInput = document.querySelector('.search-box input');
const searchButton = document.querySelector('.search-box button');
const menuItems = document.querySelectorAll('#menu-section .item');

function searchAndScroll() {
    const query = searchInput.value.toLowerCase().trim();
    let found = false;

    if (!query) {
        alert("Please enter a food name!");
        return;
    }

    menuItems.forEach(item => {
        item.style.outline = "none";
        const name = item.querySelector('h3').innerText.toLowerCase();

        if (name.includes(query) && !found) {
            found = true;
            item.scrollIntoView({ behavior: "smooth", block: "center" });
            item.style.outline = "3px solid gold";
            item.style.borderRadius = "10px";
        }
    });

    if (!found) {
        alert("Item not found!");
    }
}

searchButton.addEventListener('click', searchAndScroll);
searchInput.addEventListener('keydown', e => {
    if (e.key === "Enter") searchAndScroll();
}); 