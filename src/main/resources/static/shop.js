const API_BASE_URL = 'http://localhost:8080/api';
let allProducts = [];

// Check if user is logged in
window.addEventListener('DOMContentLoaded', () => {
    const user = JSON.parse(localStorage.getItem('user'));
    
    if (!user) {
        window.location.href = 'login.html';
        return;
    }
    
    // Display user greeting
    document.getElementById('userGreeting').textContent = `Welcome, ${user.name}!`;
    
    // Load products
    loadProducts();
});

async function loadProducts() {
    try {
        const response = await fetch(`${API_BASE_URL}/products`);
        allProducts = await response.json();
        displayProducts(allProducts);
    } catch (error) {
        console.error('Error loading products:', error);
        document.getElementById('productsGrid').innerHTML = 
            '<p style="color: red;">Error loading products. Please try again later.</p>';
    }
}

function displayProducts(products) {
    const productsGrid = document.getElementById('productsGrid');
    
    if (products.length === 0) {
        productsGrid.innerHTML = '<p>No products found.</p>';
        return;
    }
    
    productsGrid.innerHTML = products.map(product => `
        <div class="product-card">
            <img src="${product.imageUrl}" alt="${product.name}">
            <h3>${product.name}</h3>
            <p class="description">${product.description}</p>
            <p class="price">₹${product.price.toFixed(2)}</p>
            <span class="category">${product.category}</span>
            <p class="stock">Stock: ${product.stock} units</p>
        </div>
    `).join('');
}

async function applyFilters() {
    const searchTerm = document.getElementById('searchInput').value.toLowerCase();
    const category = document.getElementById('categoryFilter').value;
    
    let filteredProducts = allProducts;
    
    // Filter by category
    if (category) {
        filteredProducts = filteredProducts.filter(p => p.category === category);
    }
    
    // Filter by search term
    if (searchTerm) {
        filteredProducts = filteredProducts.filter(p => 
            p.name.toLowerCase().includes(searchTerm) || 
            p.description.toLowerCase().includes(searchTerm)
        );
    }
    
    displayProducts(filteredProducts);
}

// Add event listeners for real-time filtering
document.getElementById('searchInput').addEventListener('input', applyFilters);
document.getElementById('categoryFilter').addEventListener('change', applyFilters);

function logout() {
    localStorage.removeItem('user');
    window.location.href = 'login.html';
}
