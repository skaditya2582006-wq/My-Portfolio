
const products = [
    {
        id: 1,
        name: "Wireless Headphones",
        price: 1499,
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500",
        description: "Premium wireless headphones with clear sound."
    },
    {
        id: 2,
        name: "Smart Watch",
        price: 1999,
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500",
        description: "Stylish smartwatch for everyday use."
    },
    {
        id: 3,
        name: "Running Shoes",
        price: 2499,
        image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500",
        description: "Comfortable shoes for running and walking."
    },
    {
        id: 4,
        name: "Camera",
        price: 3999,
        image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=500",
        description: "Capture your favourite moments."
    },
    {
        id: 5,
        name: "Backpack",
        price: 999,
        image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500",
        description: "Spacious backpack for everyday travel."
    },
    {
        id: 6,
        name: "Sunglasses",
        price: 799,
        image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=500",
        description: "Modern sunglasses with stylish design."
    }
];

let cart = JSON.parse(localStorage.getItem("cart")) || [];

const productList = document.getElementById("product-list");

function displayProducts(items) {
    productList.innerHTML = "";

    items.forEach(product => {
        productList.innerHTML += `
            <div class="card">
                <img src="${product.image}" alt="${product.name}">
                <h3>${product.name}</h3>
                <h3>₹${product.price}</h3>
                <button onclick="showDetails(${product.id})">
                    View Details
                </button>
                <button onclick="addToCart(${product.id})">
                    Add to Cart
                </button>
            </div>
        `;
    });
}

function addToCart(id) {
    const product = products.find(p => p.id === id);
    const existing = cart.find(p => p.id === id);

    if (existing) {
        existing.quantity++;
    } else {
        cart.push({...product, quantity: 1});
    }

    localStorage.setItem("cart", JSON.stringify(cart));
    updateCartCount();
    alert("Product added to cart!");
}

function updateCartCount() {
    const count = cart.reduce((total, p) =>
        total + p.quantity, 0
    );

    document.getElementById("cart-count").textContent = count;
}

function showDetails(id) {
    const product = products.find(p => p.id === id);

    document.getElementById("popup-img").src = product.image;
    document.getElementById("popup-name").textContent = product.name;
    document.getElementById("popup-description").textContent = product.description;
    document.getElementById("popup-price").textContent = "₹" + product.price;

    document.getElementById("popup-add").onclick = () => {
        addToCart(id);
        closePopup();
    };

    document.getElementById("popup").style.display = "flex";
}

function closePopup() {
    document.getElementById("popup").style.display = "none";
}

document.getElementById("search").addEventListener("input", function() {
    const value = this.value.toLowerCase();

    const filtered = products.filter(p =>
        p.name.toLowerCase().includes(value)
    );

    displayProducts(filtered);
});

displayProducts(products);
updateCartCount();
