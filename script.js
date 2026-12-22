
// PRODUCT DATA

const products = [

    {
        id:1,
        name:"Premium Sneakers",
        category:"Fashion",
        price:2499,
        rating:"★★★★★",
        image:"https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500"
    },

    {
        id:2,
        name:"Wireless Headphones",
        category:"Electronics",
        price:3499,
        rating:"★★★★★",
        image:"https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500"
    },

    {
        id:3,
        name:"Classic Watch",
        category:"Accessories",
        price:1999,
        rating:"★★★★☆",
        image:"https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500"
    },

    {
        id:4,
        name:"Stylish Backpack",
        category:"Fashion",
        price:1499,
        rating:"★★★★★",
        image:"https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500"
    },

    {
        id:5,
        name:"Smart Camera",
        category:"Electronics",
        price:5999,
        rating:"★★★★★",
        image:"https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=500"
    },

    {
        id:6,
        name:"Sunglasses",
        category:"Accessories",
        price:999,
        rating:"★★★★☆",
        image:"https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=500"
    },

    {
        id:7,
        name:"Casual T-Shirt",
        category:"Fashion",
        price:799,
        rating:"★★★★★",
        image:"https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500"
    },

    {
        id:8,
        name:"Smart Speaker",
        category:"Electronics",
        price:2799,
        rating:"★★★★☆",
        image:"https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=500"
    }

];

// GLOBAL VARIABLES

let cart = [];
let currentCategory = "All";
let wishlist = [];

// DISPLAY PRODUCTS

function renderProducts() {

    const search = document.getElementById("search").value.toLowerCase();

    const filtered = products.filter(p => {

        return (
            (currentCategory === "All" || p.category === currentCategory)
            &&
            p.name.toLowerCase().includes(search)
        );

    });

    const container = document.getElementById("product-list");

    container.innerHTML = "";

    if(filtered.length === 0) {

        container.innerHTML = "<p>No products found.</p>";

        return;

    }

    filtered.forEach((p,index) => {

        const liked = wishlist.includes(p.id);

        container.innerHTML += `

        <div class="product" style="animation-delay:${index*0.08}s">

            <div class="product-img">

                <img src="${p.image}" alt="${p.name}">

                <button class="heart ${liked?'liked':''}"
                onclick="toggleWishlist(${p.id})">

                    ${liked?'♥':'♡'}

                </button>

            </div>

            <div class="product-info">

                <h3>${p.name}</h3>

                <div class="rating">${p.rating}</div>

                <div class="price">
                    ₹${p.price.toLocaleString("en-IN")}
                </div>

                <button class="add-btn" onclick="addToCart(${p.id})">
                    Add To Cart +
                </button>

            </div>

        </div>

        `;

    });

}

// CATEGORY FILTER

function filterCategory(category,btn) {

    currentCategory = category;

    document.querySelectorAll(".category").forEach(b => {

        b.classList.remove("active");

    });

    btn.classList.add("active");

    renderProducts();

}

// ADD TO CART

function addToCart(id) {

    const existing = cart.find(item => item.id === id);

    if(existing) {

        existing.quantity++;

    } else {

        cart.push({
            id,
            quantity:1
        });

    }

    updateCart();

    showToast("✓ Product added to cart!");

}

// UPDATE CART

function updateCart() {

    const container = document.getElementById("cart-items");

    const count = cart.reduce((sum,item)=>sum+item.quantity,0);

    document.getElementById("cart-count").textContent = count;

    container.innerHTML = "";

    let total = 0;

    if(cart.length === 0) {

        container.innerHTML = "<p>Your cart is empty 🛒</p>";

    }

    cart.forEach(item => {

        const product = products.find(p => p.id === item.id);

        const subtotal = product.price * item.quantity;

        total += subtotal;

        container.innerHTML += `

        <div class="cart-item">

            <img src="${product.image}" alt="${product.name}">

            <div>

                <h4>${product.name}</h4>

                <p>₹${product.price.toLocaleString("en-IN")}</p>

                <div class="quantity">

                    <button onclick="changeQuantity(${item.id},-1)">-</button>

                    ${item.quantity}

                    <button onclick="changeQuantity(${item.id},1)">+</button>

                </div>

            </div>

            <button class="remove" onclick="removeItem(${item.id})">
                ✕
            </button>

        </div>

        `;

    });

    document.getElementById("total").textContent =
        total.toLocaleString("en-IN");

}

// CHANGE QUANTITY

function changeQuantity(id,change) {

    const item = cart.find(p=>p.id===id);

    if(!item) return;

    item.quantity += change;

    if(item.quantity <= 0) {

        removeItem(id);

    } else {

        updateCart();

    }

}

// REMOVE PRODUCT

function removeItem(id) {

    cart = cart.filter(item=>item.id!==id);

    updateCart();

}

// OPEN / CLOSE CART

function toggleCart() {

    document.getElementById("cart-panel").classList.toggle("open");

    document.getElementById("overlay").classList.toggle("show");

}

// WISHLIST

function toggleWishlist(id) {

    if(wishlist.includes(id)) {

        wishlist = wishlist.filter(item=>item!==id);

        showToast("Removed from wishlist");

    } else {

        wishlist.push(id);

        showToast("♥ Added to wishlist");

    }

    renderProducts();

}

// TOAST MESSAGE

function showToast(message) {

    const toast = document.getElementById("toast");

    toast.textContent = message;

    toast.classList.add("show");

    setTimeout(()=>{

        toast.classList.remove("show");

    },2000);

}

// CHECKOUT

function checkout() {

    if(cart.length === 0) {

        showToast("Your cart is empty!");

        return;

    }

    document.getElementById("modal").classList.add("show");

}

// CLOSE MODAL

function closeModal() {

    document.getElementById("modal").classList.remove("show");

}

// PLACE ORDER

function placeOrder(event) {

    event.preventDefault();

    alert("🎉 Demo Order Placed Successfully!");

    cart = [];

    updateCart();

    closeModal();

    toggleCart();

}

// INITIALIZE WEBSITE

renderProducts();

updateCart();
