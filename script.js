// Product data
const products = [
    {
        id: 1,
        title: "Samsung Galaxy M34 5G",
        price: "₹18,999",
        originalPrice: "₹24,999",
        discount: "24% off",
        image: "https://m.media-amazon.com/images/I/91ItZJh1FDL._UF894,1000_QL80_.jpg"
    },
    {
        id: 2,
        title: "Apple iPhone 14",
        price: "₹69,999",
        originalPrice: "₹79,900",
        discount: "12% off",
        image: "https://rukminim2.flixcart.com/image/312/312/xif0q/mobile/3/5/l/-original-imaghx9qmgqsk9s4.jpeg?q=70"
    },
    {
        id: 3,
        title: "Noise ColorFit Pulse",
        price: "₹1,299",
        originalPrice: "₹2,499",
        discount: "48% off",
        image: "https://m.media-amazon.com/images/I/61epn29QG0L._UF1000,1000_QL80_.jpg"
    },
    {
        id: 4,
        title: "Sony Bravia 108 cm (43 inch)",
        price: "₹32,990",
        originalPrice: "₹52,900",
        discount: "37% off",
        image: "https://m.media-amazon.com/images/I/81P6YFm57TL._UF1000,1000_QL80_.jpg"
    },
    {
        id: 5,
        title: "Whirlpool 190 L Direct Cool",
        price: "₹12,490",
        originalPrice: "₹17,990",
        discount: "30% off",
        image: "https://5.imimg.com/data5/SELLER/Default/2023/5/309486623/OH/LP/BF/120391361/whirlpool-190-l-3-star-direct-cool-single-door-refrigerator.jpg"
    },
    {
        id: 6,
        title: "Nike Revolution 6 Running Shoes",
        price: "₹2,395",
        originalPrice: "₹3,695",
        discount: "35% off",
        image: "https://static.nike.com/a/images/t_PDP_936_v1/f_auto,q_auto:eco/5677273b-0135-493e-a3f4-8db634967351/W+NIKE+REVOLUTION+6+NN.png"
    },
    {
        id: 7,
        title: "HP Pavilion Gaming Laptop",
        price: "₹64,990",
        originalPrice: "₹84,990",
        discount: "23% off",
        image: "https://m.media-amazon.com/images/I/71VlaIUD10L._UF1000,1000_QL80_.jpg"
    },
    {
        id: 8,
        title: "Boat Airdopes 141",
        price: "₹1,099",
        originalPrice: "₹2,990",
        discount: "63% off",
        image: "https://m.media-amazon.com/images/I/61dGwBIwaDL._UF1000,1000_QL80_.jpg"
    }
];

// Function to display products
function displayProducts() {
    const productsGrid = document.getElementById('productsGrid');
    
    products.forEach(product => {
        const productCard = document.createElement('div');
        productCard.className = 'product-card';
        
        productCard.innerHTML = `
            <img src="${product.image}" alt="${product.title}" class="product-image">
            <h3 class="product-title">${product.title}</h3>
            <div>
                <span class="product-price">${product.price}</span>
                <span class="product-original-price">${product.originalPrice}</span>
                <span class="product-discount">${product.discount}</span>
            </div>
            <button class="add-to-cart" data-id="${product.id}">Add to Cart</button>
        `;
        
        productsGrid.appendChild(productCard);
    });
}

// Function to handle add to cart
function handleAddToCart() {
    document.addEventListener('click', function(e) {
        if (e.target.classList.contains('add-to-cart')) {
            const productId = e.target.getAttribute('data-id');
            const product = products.find(p => p.id == productId);
            
            alert(`Added to cart: ${product.title}`);
            // In a real app, you'd push to a cart array or store in localStorage
        }
    });
}

// Function to handle search
function handleSearch() {
    const searchInput = document.querySelector('.search-bar input');
    const searchButton = document.querySelector('.search-bar button');
    
    searchButton.addEventListener('click', performSearch);
    searchInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            performSearch();
        }
    });
    
    function performSearch() {
        const searchTerm = searchInput.value.trim();
        if (searchTerm) {
            alert(`Searching for: ${searchTerm}`);
        }
    }
}

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    displayProducts();
    handleAddToCart();
    handleSearch();
    
    // Login button functionality
    const loginBtn = document.querySelector('.login-btn');
    if (loginBtn) {
        loginBtn.addEventListener('click', function(e) {
            e.preventDefault();
            alert('Login/Signup functionality would go here');
        });
    }
});
