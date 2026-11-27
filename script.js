

/* ==================================
   GLOW & GLAM
   MAIN JAVASCRIPT
================================== */

// ALL PRODUCTS



// const products = [
//     {
//         name: "Rose Glow Serum",
//         category: "Skincare",
//         price: 699,
//         oldPrice: 899,
//         badge: "BEST SELLER",
//         image: "rose glow.webp",
//         description: "Rose Glow Serum for glowing skin"
//     },
//     {
//         name: "Hydrating Face Cream",
//         category: "Skincare",
//         price: 549,
//         oldPrice: 699,
//         badge: "POPULAR",
//         image: "hydrating face.webp",
//         description: "Hydrating Face Cream"
//     },
//     {
//         name: "Luxury Lipstick",
//         category: "Makeup",
//         price: 399,
//         oldPrice: 499,
//         badge: "NEW",
//         image: "red-lipstick-.jpg",
//         description: "Luxury Lipstick"
//     },
//     {
//         name: "Makeup Foundation",
//         category: "Makeup",
//         price: 799,
//         oldPrice: 999,
//         badge: "SALE",
//         image: "foundation_makeup.webp",
//         description: "Makeup Foundation"
//     },
//     {
//         name: "Vitamin C Face Serum",
//         category: "Skincare",
//         price: 899,
//         oldPrice: 1099,
//         badge: "TRENDING",
//         image: "pilgrim_seream.jpg",
//         description: "Vitamin C Face Serum"
//     },
//     {
//         name: "Luxury Perfume",
//         category: "Fragrance",
//         price: 1299,
//         oldPrice: 1599,
//         badge: "PREMIUM",
//         image: "luxary perfume.jpg",
//         description: "Luxury Perfume"
//     },
//     {
//         name: "Matte Lip Gloss",
//         category: "Makeup",
//         price: 349,
//         oldPrice: 449,
//         badge: "NEW",
//         image: "matte lip glos.jpg", 
//         description: "Matte Lip Gloss"
//     },
//     {
//         name: "Face Moisturizer",
//         category: "Skincare",
//         price: 599,
//         oldPrice: 749,
//         badge: "POPULAR",
//         image: "face moisturizer.webp",
//         description: "Face Moisturizer"
//     },
//     {
//         name: "Makeup Brush Set",
//         category: "Makeup",
//         price: 499,
//         oldPrice: 699,
//         badge: "SALE",
//         image: "mekup_brush.jpg",
//         description: "Makeup Brush Set"
//     },
//     {
//         name: "Hair Care Shampoo",
//         category: "Haircare",
//         price: 399,
//         oldPrice: 499,
//         badge: "NEW",
//         image: "hair_shampoo.webp",
//         description: "Hair Care Shampoo"
//     },
//     {
//         name: "Hair Nourishing Oil",
//         category: "Haircare",
//         price: 449,
//         oldPrice: 549,
//         badge: "POPULAR",
//         image: "hair_oil.webp",
//         description: "Hair Nourishing Oil"
//     },
//     {
//         name: "Compact Face Powder",
//         category: "Makeup",
//         price: 299,
//         oldPrice: 399,
//         badge: "BEST SELLER",
//         image: "compact_powder.webp",
//         description: "Compact Face Powder"
//     },
//     {
//         name: "Sunscreen SPF",
//         category: "Skincare",
//         price: 499,
//         oldPrice: 599,
//         badge: "ESSENTIAL",
//         image: "sunscreen.webp",
//         description: "Sunscreen SPF"
//     },
//     {
//         name: "Body Mist",
//         category: "Fragrance",
//         price: 599,
//         oldPrice: 799,
//         badge: "NEW",
//         image: "body mist.jpg",
//         description: "Body Mist"
//     },
//     {
//         name: "Nail Polish Collection",
//         category: "Makeup",
//         price: 249,
//         oldPrice: 349,
//         badge: "SALE",
//         image:"nailpaint.webp",
//         description: "Nail Polish Collection"
//     },
//     {
//         name: "Night Repair Cream",
//         category: "Skincare",
//         price: 999,
//         oldPrice: 1299,
//         badge: "PREMIUM",
//         image: "nightcreem.webp",
//         description: "Night Repair Cream"
//     }
// ];


let products = [];


// ELEMENTS

const productGrid = document.getElementById("productGrid");
const wishlistGrid = document.getElementById("wishlistGrid");

const cartSidebar = document.getElementById("cartSidebar");
const overlay = document.getElementById("overlay");

const cartCount = document.getElementById("cartCount");
const wishCount = document.getElementById("wishCount");

const cartItems = document.getElementById("cartItems");
const cartTotal = document.getElementById("cartTotal");


// APPLICATION DATA

let cart = JSON.parse(localStorage.getItem("glamourCart")) || [];

let wishlist = JSON.parse(localStorage.getItem("glamourWishlist")) || [];

let currentCategory = "All";

let searchText = "";

let showAll = false;


// FORMAT PRICE

function formatPrice(price) {
    return "₹" + price.toLocaleString("en-IN");
}


// LOAD PRODUCTS FROM MONGODB

async function loadProducts() {
    try {
        const response = await fetch(
            "http://localhost:5000/api/products"
        );

        if (!response.ok) {
            throw new Error("Products load failed");
        }

        const data = await response.json();

        products = data.map(product => ({
            ...product,
            id: product._id,
            image: `http://localhost:5000/images/${product.image}`,
         
        }));

        renderProducts();
        updateWishlist();

    } catch (error) {
        console.error("Product Loading Error:", error);
        productGrid.innerHTML =
            "<p>Products is not load plz chek backend</p>";
    }
}


// SAVE DATA

function saveData() {

    localStorage.setItem(
        "glamourCart",
        JSON.stringify(cart)
    );

    localStorage.setItem(
        "glamourWishlist",
        JSON.stringify(wishlist)
    );

}


// PRODUCT CARD

function productCard(product) {

    //const isLiked = wishlist.includes(product.id);
    const isLiked = wishlist.includes(String(product.id));

    return `
        <div class="product-card">

            <div class="product-img">

                <img
                    src="${product.image}"
                    alt="${product.name}"
                    loading="lazy"
                >

                <span class="product-badge">
                ${product.badge || "NEW"}
                </span>

                <button
                    class="wishlist-btn ${isLiked ? "active" : ""}"
                    data-wish="${product.id}"
                    aria-label="Add ${product.name} to wishlist"
                >
                    <i class="${isLiked ? "fas" : "far"} fa-heart"></i>
                </button>

            </div>

            <div class="product-info">

                <span class="product-category">
                    ${product.category}
                </span>

                <h3>${product.name}</h3>

                <div class="product-rating">
                    ★★★★★
                </div>

                <div class="product-bottom">

                    <div class="product-price">
                        ${formatPrice(product.price)}

                        <span class="old-price">
                          
                            ${formatPrice(product.oldPrice ?? product.price)}
                        </span>
                    </div>

                    <button
                        class="add-btn"
                        data-add="${product.id}"
                    >
                        <i class="fas fa-shopping-bag"></i>
                        ADD
                    </button>

                </div>

            </div>

        </div>
    `;
}


// FILTER AND DISPLAY PRODUCTS

function renderProducts() {

    let filtered = products.filter(product => {

        const categoryMatch =
            currentCategory === "All" ||
            product.category === currentCategory;

        const searchMatch =
            product.name.toLowerCase().includes(searchText) ||
            product.category.toLowerCase().includes(searchText);

        return categoryMatch && searchMatch;

    });

    // SORT PRODUCTS

    const sortValue =
        document.getElementById("sortProducts").value;

    if (sortValue === "low") {
        filtered.sort((a, b) => a.price - b.price);
    }

    if (sortValue === "high") {
        filtered.sort((a, b) => b.price - a.price);
    }

    const visibleProducts = showAll
        ? filtered
        : filtered.slice(0, 8);

    productGrid.innerHTML = visibleProducts.length
        ? visibleProducts.map(productCard).join("")
        : "<p>No products found. Try another search.</p>";

    document.getElementById("showAllBtn").style.display =
        filtered.length > 8 ? "inline-block" : "none";

    document.getElementById("showAllBtn").textContent =
        showAll ? "SHOW LESS" : "EXPLORE PRODUCTS";

}


// CATEGORY FILTER

document.getElementById("filters").addEventListener("click", e => {

    const button = e.target.closest("[data-filter]");

    if (!button) return;

    currentCategory = button.dataset.filter;

    showAll = false;

    document.querySelectorAll(".filter-btn").forEach(btn => {
        btn.classList.remove("active");
    });

    button.classList.add("active");

    renderProducts();

});


// CATEGORY CARDS

document.querySelectorAll(".category-card").forEach(button => {

    button.addEventListener("click", () => {

        currentCategory = button.dataset.category;

        showAll = false;

        document.querySelectorAll(".filter-btn").forEach(btn => {

            btn.classList.toggle(
                "active",
                btn.dataset.filter === currentCategory
            );

        });

        renderProducts();

        document.getElementById("shop").scrollIntoView();

    });

});


// SHOW MORE PRODUCTS

document.getElementById("showAllBtn").addEventListener("click", () => {

    showAll = !showAll;

    renderProducts();

});


// SEARCH PRODUCTS

document.getElementById("searchToggle").addEventListener("click", () => {

    document.getElementById("searchBox").classList.toggle("show");

    document.getElementById("searchInput").focus();

});

document.getElementById("searchInput").addEventListener("input", e => {

    searchText = e.target.value.toLowerCase().trim();

    showAll = true;

    renderProducts();

});


// SORT PRODUCTS

document.getElementById("sortProducts").addEventListener("change", () => {

    renderProducts();

});


// ADD TO CART

productGrid.addEventListener("click", e => {

    const button = e.target.closest("[data-add]");

    if (!button) return;

    const id = button.dataset.add;

    const product = products.find(p => p.id === id);

    const existing = cart.find(item => item.id === id);

    if (existing) {

        existing.quantity++;

    } else {

        cart.push({
            id: product.id,
            name: product.name,
            price: product.price,
            image: product.image,
            quantity: 1
        });

    }

    saveData();

    updateCart();

    button.innerHTML = "ADDED ✓";

    setTimeout(() => {
        button.innerHTML =
            '<i class="fas fa-shopping-bag"></i> ADD';
    }, 1000);

});


// UPDATE CART

function updateCart() {

    const totalQuantity = cart.reduce(
        (sum, item) => sum + item.quantity, 0
    );

    cartCount.textContent = totalQuantity;

    const totalPrice = cart.reduce(
        (sum, item) => sum + item.price * item.quantity, 0
    );

    cartTotal.textContent = formatPrice(totalPrice);

    if (cart.length === 0) {

        cartItems.innerHTML = `
            <p class="empty-cart">
                Your shopping bag is empty.
                Start shopping now!
            </p>
        `;

        return;

    }

    cartItems.innerHTML = cart.map(item => `

        <div class="cart-item">

            <img src="${item.image}" alt="${item.name}">

            <div>

                <h4>${item.name}</h4>

                <p>${formatPrice(item.price)}</p>

                <div class="quantity-controls">

                    <button data-minus="${item.id}">-</button>

                    <span>${item.quantity}</span>

                    <button data-plus="${item.id}">+</button>

                </div>

            </div>

            <button
                class="remove-item"
                data-remove="${item.id}"
                aria-label="Remove ${item.name}"
            >
                <i class="fas fa-trash"></i>
            </button>

        </div>

    `).join("");

}


// CART QUANTITY AND REMOVE
cartItems.addEventListener("click", e => {

    const plus = e.target.closest("[data-plus]");
    const minus = e.target.closest("[data-minus]");
    const remove = e.target.closest("[data-remove]");

    if (plus) {
        const id = plus.dataset.plus;

        const item = cart.find(p => String(p.id) === id);

        if (item) item.quantity++;
    }

    if (minus) {
        const id = minus.dataset.minus;

        const item = cart.find(p => String(p.id) === id);

        if (item) {
            item.quantity--;

            if (item.quantity <= 0) {
                cart = cart.filter(p => String(p.id) !== id);
            }
        }
    }

    if (remove) {
        const id = remove.dataset.remove;

        cart = cart.filter(p => String(p.id) !== id);
    }

    saveData();
    updateCart();

});

// OPEN AND CLOSE CART

function openCart() {

    cartSidebar.classList.add("open");

    overlay.classList.add("show");

}

function closeCart() {

    cartSidebar.classList.remove("open");

    overlay.classList.remove("show");

}

document.getElementById("cartToggle").addEventListener("click", openCart);

document.getElementById("closeCart").addEventListener("click", closeCart);

overlay.addEventListener("click", closeCart);


// WISHLIST

function updateWishlist() {

    wishCount.textContent = wishlist.length;

const favouriteProducts = products.filter(product =>
    wishlist.includes(String(product.id))
);    

    wishlistGrid.innerHTML = favouriteProducts.length
        ? favouriteProducts.map(productCard).join("")
        : "";

}


// ADD OR REMOVE WISHLIST

function toggleWishlist(id) {
    id = String(id);

    if (wishlist.includes(id)) {

        wishlist = wishlist.filter(item => item !== id);

    } else {

        wishlist.push(id);

    }

    saveData();

    updateWishlist();

    renderProducts();

}


// WISHLIST BUTTON EVENTS

document.addEventListener("click", e => {

    const button = e.target.closest("[data-wish]");

    if (!button) return;

   toggleWishlist(button.dataset.wish);

});


// WISHLIST ADD TO CART

wishlistGrid.addEventListener("click", e => {

    const button = e.target.closest("[data-add]");

    if (!button) return;

    const id = Number(button.dataset.add);

    const product = products.find(p => p.id === id);

    const existing = cart.find(p => p.id === id);

    if (existing) {
        existing.quantity++;
    } else {
        cart.push({
            id: product.id,
            name: product.name,
            price: product.price,
            image: product.image,
            quantity: 1
        });
    }

    saveData();

    updateCart();

    button.textContent = "ADDED ✓";

});


// MOBILE NAVBAR

document.getElementById("menuBtn").addEventListener("click", () => {

    document.getElementById("navMenu").classList.toggle("active");

});

document.querySelectorAll("#navMenu a").forEach(link => {

    link.addEventListener("click", () => {

        document.getElementById("navMenu").classList.remove("active");

    });

});


// APPOINTMENT BOOKING

const bookingDate = document.getElementById("bookingDate");

const today = new Date();

const localToday =
    new Date(today.getTime() - today.getTimezoneOffset() * 60000)
        .toISOString()
        .split("T")[0];

bookingDate.min = localToday;

document.getElementById("bookingForm").addEventListener("submit", e => {

    e.preventDefault();

    const formData = new FormData(e.target);

    const name = formData.get("name");

    const service = formData.get("service");

    const selectedDate = formData.get("date");

    if (selectedDate < localToday) {

        document.getElementById("bookingMessage").textContent =
            "Please select a valid future date.";

        return;

    }

    document.getElementById("bookingMessage").textContent =
        `Thank you ${name}! Your ${service} appointment request has been received. This is a demo booking; confirmation is not yet sent to the salon.`;

    e.target.reset();

    bookingDate.min = localToday;

});


// NEWSLETTER

document.getElementById("newsletterForm").addEventListener("submit", e => {

    e.preventDefault();

    document.getElementById("newsletterMessage").textContent =
        "Thank you for subscribing!";

    e.target.reset();

});


// CHECKOUT DEMO

const checkoutBtn = document.getElementById("checkoutBtn");
const checkoutForm = document.getElementById("checkoutForm");
const cartSummary = document.getElementById("cartSummary");
const backToCartBtn = document.getElementById("backToCartBtn");

// PROCEED TO CHECKOUT
checkoutBtn.addEventListener("click", () => {
    if (cart.length === 0) {
        alert("Your shopping cart is empty!");
        return;
    }

    cartSummary.style.display = "none";
    checkoutForm.style.display = "block";
});

// BACK TO CART
backToCartBtn.addEventListener("click", () => {
    checkoutForm.style.display = "none";
    cartSummary.style.display = "block";
});


















// PLACE ORDER - CASH ON DELIVERY
document.getElementById("placeOrderBtn").addEventListener("click", async () => {

    const customerName = document.getElementById("customerName").value.trim();
    const mobile = document.getElementById("customerMobile").value.trim();
    const address = document.getElementById("customerAddress").value.trim();

    if (!customerName || !mobile || !address) {
        alert("Please fill all delivery details!");
        return;
    }

    if (!/^[0-9]{10}$/.test(mobile)) {
        alert("Please enter a valid 10-digit mobile number!");
        return;
    }

    const orderData = {
        customerName: customerName,
        mobile: mobile,
        address: address,
        items: cart.map(item => ({
            productId: item.id,
            quantity: item.quantity
        }))
    };

    const placeOrderBtn = document.getElementById("placeOrderBtn");
    placeOrderBtn.disabled = true;
    placeOrderBtn.textContent = "PLACING ORDER...";

    try {
        const response = await fetch("http://localhost:5000/api/orders", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(orderData)
        });

        const result = await response.json();

        if (!response.ok) {
            throw new Error(result.message || "Order failed!");
        }

        alert("Your order has been placed successfully! Thank you for shopping with GLOW & GLAM.");

        cart = [];
        saveData();
        updateCart();

        document.getElementById("customerName").value = "";
        document.getElementById("customerMobile").value = "";
        document.getElementById("customerAddress").value = "";

        checkoutForm.style.display = "none";
        cartSummary.style.display = "block";

        document.getElementById("cartSidebar").classList.remove("active");
        document.getElementById("overlay").classList.remove("active");

    } catch (error) {
        alert("Order Error: " + error.message);
    } finally {
        placeOrderBtn.disabled = false;
        placeOrderBtn.textContent = "PLACE ORDER";
    }
});






// INITIAL LOAD

loadProducts();
updateCart();