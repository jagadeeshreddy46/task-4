// Product data
const products = [
    {
        id: 1,
        name: "Wireless Bluetooth Headphones",
        price: 89.99,
        originalPrice: 129.99,
        rating: 4.5,
        reviews: 128,
        category: "electronics",
        image: "https://images.pexels.com/photos/3394650/pexels-photo-3394650.jpeg?auto=compress&cs=tinysrgb&w=400",
        inStock: true,
        isNew: true,
        discount: 31
    },
    {
        id: 2,
        name: "Organic Cotton T-Shirt",
        price: 24.99,
        rating: 4.2,
        reviews: 89,
        category: "clothing",
        image: "https://images.pexels.com/photos/1020585/pexels-photo-1020585.jpeg?auto=compress&cs=tinysrgb&w=400",
        inStock: true,
        isNew: false
    },
    {
        id: 3,
        name: "Smart Fitness Watch",
        price: 199.99,
        originalPrice: 249.99,
        rating: 4.7,
        reviews: 256,
        category: "electronics",
        image: "https://images.pexels.com/photos/437037/pexels-photo-437037.jpeg?auto=compress&cs=tinysrgb&w=400",
        inStock: true,
        isNew: false,
        discount: 20
    },
    {
        id: 4,
        name: "Ceramic Coffee Mug Set",
        price: 34.99,
        rating: 4.3,
        reviews: 67,
        category: "home",
        image: "https://images.pexels.com/photos/302899/pexels-photo-302899.jpeg?auto=compress&cs=tinysrgb&w=400",
        inStock: true,
        isNew: false
    },
    {
        id: 5,
        name: "Premium Yoga Mat",
        price: 49.99,
        originalPrice: 69.99,
        rating: 4.6,
        reviews: 134,
        category: "sports",
        image: "https://images.pexels.com/photos/4056723/pexels-photo-4056723.jpeg?auto=compress&cs=tinysrgb&w=400",
        inStock: false,
        isNew: false,
        discount: 29
    },
    {
        id: 6,
        name: "Leather Wallet",
        price: 79.99,
        rating: 4.4,
        reviews: 92,
        category: "accessories",
        image: "https://images.pexels.com/photos/1152077/pexels-photo-1152077.jpeg?auto=compress&cs=tinysrgb&w=400",
        inStock: true,
        isNew: false
    },
    {
        id: 7,
        name: "Smartphone Case",
        price: 19.99,
        originalPrice: 29.99,
        rating: 4.1,
        reviews: 156,
        category: "electronics",
        image: "https://images.pexels.com/photos/788946/pexels-photo-788946.jpeg?auto=compress&cs=tinysrgb&w=400",
        inStock: true,
        isNew: true,
        discount: 33
    },
    {
        id: 8,
        name: "Running Shoes",
        price: 129.99,
        rating: 4.8,
        reviews: 312,
        category: "sports",
        image: "https://images.pexels.com/photos/2529148/pexels-photo-2529148.jpeg?auto=compress&cs=tinysrgb&w=400",
        inStock: true,
        isNew: false
    },
    {
        id: 9,
        name: "Desk Lamp",
        price: 45.99,
        rating: 4.2,
        reviews: 78,
        category: "home",
        image: "https://images.pexels.com/photos/1112598/pexels-photo-1112598.jpeg?auto=compress&cs=tinysrgb&w=400",
        inStock: true,
        isNew: false
    },
    {
        id: 10,
        name: "Sunglasses",
        price: 89.99,
        originalPrice: 119.99,
        rating: 4.3,
        reviews: 145,
        category: "accessories",
        image: "https://images.pexels.com/photos/701877/pexels-photo-701877.jpeg?auto=compress&cs=tinysrgb&w=400",
        inStock: false,
        isNew: false,
        discount: 25
    },
    {
        id: 11,
        name: "Winter Jacket",
        price: 159.99,
        rating: 4.6,
        reviews: 203,
        category: "clothing",
        image: "https://images.pexels.com/photos/1183266/pexels-photo-1183266.jpeg?auto=compress&cs=tinysrgb&w=400",
        inStock: true,
        isNew: true
    },
    {
        id: 12,
        name: "Gaming Mouse",
        price: 69.99,
        originalPrice: 99.99,
        rating: 4.7,
        reviews: 189,
        category: "electronics",
        image: "https://images.pexels.com/photos/2115257/pexels-photo-2115257.jpeg?auto=compress&cs=tinysrgb&w=400",
        inStock: true,
        isNew: false,
        discount: 30
    },
    {
        id: 13,
        name: "Kitchen Knife Set",
        price: 89.99,
        rating: 4.5,
        reviews: 234,
        category: "home",
        image: "https://images.pexels.com/photos/2291731/pexels-photo-2291731.jpeg?auto=compress&cs=tinysrgb&w=400",
        inStock: true,
        isNew: false
    },
    {
        id: 14,
        name: "Denim Jeans",
        price: 79.99,
        rating: 4.2,
        reviews: 167,
        category: "clothing",
        image: "https://images.pexels.com/photos/1082529/pexels-photo-1082529.jpeg?auto=compress&cs=tinysrgb&w=400",
        inStock: true,
        isNew: false
    },
    {
        id: 15,
        name: "Tennis Racket",
        price: 149.99,
        originalPrice: 199.99,
        rating: 4.4,
        reviews: 98,
        category: "sports",
        image: "https://images.pexels.com/photos/1752757/pexels-photo-1752757.jpeg?auto=compress&cs=tinysrgb&w=400",
        inStock: true,
        isNew: true,
        discount: 25
    },
    {
        id: 16,
        name: "Backpack",
        price: 59.99,
        rating: 4.3,
        reviews: 145,
        category: "accessories",
        image: "https://images.pexels.com/photos/2905238/pexels-photo-2905238.jpeg?auto=compress&cs=tinysrgb&w=400",
        inStock: false,
        isNew: false
    }
];

// State management
let filteredProducts = [...products];
let currentFilters = {
    categories: [],
    maxPrice: 500,
    minRating: 0,
    inStockOnly: false,
    searchQuery: ''
};
let currentSort = 'name';
let cart = [];

// DOM elements
const productsGrid = document.getElementById('productsGrid');
const categoryFilters = document.getElementById('categoryFilters');
const priceRange = document.getElementById('priceRange');
const maxPriceDisplay = document.getElementById('maxPrice');
const searchInput = document.getElementById('searchInput');
const sortSelect = document.getElementById('sortSelect');
const clearFiltersBtn = document.getElementById('clearFilters');
const inStockOnlyCheckbox = document.getElementById('inStockOnly');
const resultsCount = document.getElementById('resultsCount');
const noResults = document.getElementById('noResults');
const cartCount = document.querySelector('.cart-count');

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    initializeFilters();
    renderProducts();
    setupEventListeners();
    updateCartCount();
});

// Initialize filters
function initializeFilters() {
    const categories = [...new Set(products.map(product => product.category))];
    
    categoryFilters.innerHTML = categories.map(category => {
        const count = products.filter(product => product.category === category).length;
        const categoryName = category.charAt(0).toUpperCase() + category.slice(1);
        
        return `
            <label class="checkbox-label" data-category="${category}">
                <input type="checkbox" name="category" value="${category}">
                <span class="checkmark"></span>
                ${categoryName}
                <span class="category-count">${count}</span>
            </label>
        `;
    }).join('');
}

// Setup event listeners
function setupEventListeners() {
    // Search functionality
    searchInput.addEventListener('input', handleSearch);
    
    // Category filters
    categoryFilters.addEventListener('change', handleCategoryFilter);
    
    // Price range filter
    priceRange.addEventListener('input', handlePriceFilter);
    
    // Sort functionality
    sortSelect.addEventListener('change', handleSort);
    
    // Stock filter
    inStockOnlyCheckbox.addEventListener('change', handleStockFilter);
    
    // Rating filters
    document.querySelectorAll('.rating-option').forEach(option => {
        option.addEventListener('click', handleRatingFilter);
    });
    
    // Clear filters
    clearFiltersBtn.addEventListener('click', clearAllFilters);
}

// Handle search
function handleSearch(e) {
    currentFilters.searchQuery = e.target.value.toLowerCase();
    applyFilters();
}

// Handle category filtering
function handleCategoryFilter(e) {
    if (e.target.name === 'category') {
        const category = e.target.value;
        if (e.target.checked) {
            currentFilters.categories.push(category);
        } else {
            currentFilters.categories = currentFilters.categories.filter(cat => cat !== category);
        }
        applyFilters();
    }
}

// Handle price filtering
function handlePriceFilter(e) {
    const maxPrice = parseInt(e.target.value);
    currentFilters.maxPrice = maxPrice;
    maxPriceDisplay.textContent = `$${maxPrice}`;
    applyFilters();
}

// Handle stock filtering
function handleStockFilter(e) {
    currentFilters.inStockOnly = e.target.checked;
    applyFilters();
}

// Handle rating filtering
function handleRatingFilter(e) {
    const ratingOptions = document.querySelectorAll('.rating-option');
    ratingOptions.forEach(option => option.classList.remove('active'));
    
    if (e.currentTarget.classList.contains('active')) {
        currentFilters.minRating = 0;
    } else {
        e.currentTarget.classList.add('active');
        currentFilters.minRating = parseFloat(e.currentTarget.dataset.rating);
    }
    
    applyFilters();
}

// Handle sorting
function handleSort(e) {
    currentSort = e.target.value;
    renderProducts();
}

// Apply all filters
function applyFilters() {
    filteredProducts = products.filter(product => {
        // Search filter
        if (currentFilters.searchQuery && 
            !product.name.toLowerCase().includes(currentFilters.searchQuery)) {
            return false;
        }
        
        // Category filter
        if (currentFilters.categories.length > 0 && 
            !currentFilters.categories.includes(product.category)) {
            return false;
        }
        
        // Price filter
        if (product.price > currentFilters.maxPrice) {
            return false;
        }
        
        // Stock filter
        if (currentFilters.inStockOnly && !product.inStock) {
            return false;
        }
        
        // Rating filter
        if (product.rating < currentFilters.minRating) {
            return false;
        }
        
        return true;
    });
    
    renderProducts();
}

// Clear all filters
function clearAllFilters() {
    // Reset filter state
    currentFilters = {
        categories: [],
        maxPrice: 500,
        minRating: 0,
        inStockOnly: false,
        searchQuery: ''
    };
    
    // Reset UI elements
    searchInput.value = '';
    priceRange.value = 500;
    maxPriceDisplay.textContent = '$500';
    inStockOnlyCheckbox.checked = false;
    
    // Clear category checkboxes
    document.querySelectorAll('input[name="category"]').forEach(checkbox => {
        checkbox.checked = false;
    });
    
    // Clear rating filters
    document.querySelectorAll('.rating-option').forEach(option => {
        option.classList.remove('active');
    });
    
    // Reset sort
    sortSelect.value = 'name';
    currentSort = 'name';
    
    // Apply filters (which will show all products)
    applyFilters();
}

// Sort products
function sortProducts(products, sortType) {
    const sortedProducts = [...products];
    
    switch (sortType) {
        case 'name':
            return sortedProducts.sort((a, b) => a.name.localeCompare(b.name));
        case 'name-desc':
            return sortedProducts.sort((a, b) => b.name.localeCompare(a.name));
        case 'price':
            return sortedProducts.sort((a, b) => a.price - b.price);
        case 'price-desc':
            return sortedProducts.sort((a, b) => b.price - a.price);
        case 'rating':
            return sortedProducts.sort((a, b) => a.rating - b.rating);
        case 'rating-desc':
            return sortedProducts.sort((a, b) => b.rating - a.rating);
        case 'newest':
            return sortedProducts.sort((a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0));
        default:
            return sortedProducts;
    }
}

// Render products
function renderProducts() {
    const sortedProducts = sortProducts(filteredProducts, currentSort);
    
    // Update results count
    resultsCount.textContent = `${sortedProducts.length} product${sortedProducts.length !== 1 ? 's' : ''}`;
    
    if (sortedProducts.length === 0) {
        productsGrid.style.display = 'none';
        noResults.style.display = 'block';
        return;
    }
    
    productsGrid.style.display = 'grid';
    noResults.style.display = 'none';
    
    productsGrid.innerHTML = sortedProducts.map(product => createProductCard(product)).join('');
    
    // Add event listeners to add to cart buttons
    document.querySelectorAll('.add-to-cart').forEach(button => {
        button.addEventListener('click', handleAddToCart);
    });
}

// Create product card HTML
function createProductCard(product) {
    const stars = '★'.repeat(Math.floor(product.rating)) + '☆'.repeat(5 - Math.floor(product.rating));
    
    const badges = [];
    if (product.isNew) badges.push('<span class="badge badge-new">New</span>');
    if (product.discount) badges.push('<span class="badge badge-sale">-' + product.discount + '%</span>');
    if (!product.inStock) badges.push('<span class="badge badge-out-of-stock">Out of Stock</span>');
    
    const priceHTML = product.originalPrice 
        ? `
            <div class="product-price">
                <span class="current-price">$${product.price.toFixed(2)}</span>
                <span class="original-price">$${product.originalPrice.toFixed(2)}</span>
                ${product.discount ? `<span class="discount-percent">-${product.discount}%</span>` : ''}
            </div>
        `
        : `
            <div class="product-price">
                <span class="current-price">$${product.price.toFixed(2)}</span>
            </div>
        `;
    
    return `
        <div class="product-card" data-product-id="${product.id}">
            ${badges.length > 0 ? `<div class="product-badges">${badges.join('')}</div>` : ''}
            <img src="${product.image}" alt="${product.name}" class="product-image" loading="lazy">
            <div class="product-content">
                <h3 class="product-name">${product.name}</h3>
                <p class="product-category">${product.category}</p>
                <div class="product-rating">
                    <span class="rating-stars">${stars}</span>
                    <span class="rating-text">${product.rating} (${product.reviews} reviews)</span>
                </div>
                ${priceHTML}
                <button class="add-to-cart" data-product-id="${product.id}" ${!product.inStock ? 'disabled' : ''}>
                    🛒 ${product.inStock ? 'Add to Cart' : 'Out of Stock'}
                </button>
            </div>
        </div>
    `;
}

// Handle add to cart
function handleAddToCart(e) {
    const productId = parseInt(e.target.dataset.productId);
    const product = products.find(p => p.id === productId);
    
    if (product && product.inStock) {
        const existingItem = cart.find(item => item.id === productId);
        
        if (existingItem) {
            existingItem.quantity += 1;
        } else {
            cart.push({ ...product, quantity: 1 });
        }
        
        updateCartCount();
        
        // Visual feedback
        e.target.textContent = 'Added! 🎉';
        e.target.style.background = '#10b981';
        
        setTimeout(() => {
            e.target.textContent = '🛒 Add to Cart';
            e.target.style.background = '';
        }, 2000);
    }
}

// Update cart count
function updateCartCount() {
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCount.textContent = totalItems;
}

// Add some smooth loading animation
function showLoading() {
    productsGrid.classList.add('loading');
}

function hideLoading() {
    productsGrid.classList.remove('loading');
}

// Debounce function for search
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Apply debounced search
const debouncedSearch = debounce(handleSearch, 300);
searchInput.removeEventListener('input', handleSearch);
searchInput.addEventListener('input', debouncedSearch);