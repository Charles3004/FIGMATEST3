// Global variable to store all products
let allProducts = [];

// Fetch products from backend
async function fetchProducts() {
    try {
        const response = await fetch('../backend/collectionBackend.json');
        if (!response.ok) {
            throw new Error('Network response was not ok');
        }
        const data = await response.json();
        allProducts = data.products;
        displayProducts(allProducts);
    } catch (error) {
        console.error('Error fetching products:', error);
        document.getElementById('products-container').innerHTML = 
            '<p>Error loading products. Please try again later.</p>';
    }
}

// Display products in the HTML
function displayProducts(products) {
    const container = document.getElementById('products-container');
    container.innerHTML = ''; // Clear previous content

    if (products.length === 0) {
        container.innerHTML = '<p>No products found in this category.</p>';
        return;
    }

    products.forEach(product => {
        const productCard = document.createElement('div');
        productCard.className = 'product-card';
        
        // Create star rating HTML
        const stars = '★'.repeat(product.reviews.stars) + '☆'.repeat(5 - product.reviews.stars);
        
        productCard.innerHTML = `
            <img src="${product.imageUrl}" alt="${product.title}" class="product-image">
            <h3 onclick="viewProduct(${product.id})" class="product-title">${product.title}</h3>
            <p>${product.description}</p>
            <p class="product-price">₦${product.price.toLocaleString()}</p>
            <p class="product-reviews">${stars} (${product.reviews.count} reviews)</p>
            ${product.size ? `<p>Available sizes: ${product.size.join(', ')}</p>` : ''}
            <button onclick="addToCart(${product.id})">Add to Cart</button>
        `;
        
        container.appendChild(productCard);
    });
}
function viewProduct(id){
    window.location = `/product-details.html?productId=${id}`
}
async function loadProductDetails(){
    
     // Get the full query string from the URL
    const queryString = window.location.search;

    // Use URLSearchParams to extract query parameters
    const urlParams = new URLSearchParams(queryString);

    // Get the productId value
    const productId = urlParams.get('productId');
     loadAgain(productId);
    
}
async function loadAgain(productId){
    const productContainer = document.querySelector('#productId');
    try {
        const response = await fetch('../backend/collectionBackend.json');
        if (!response.ok) {
            throw new Error('Network response was not ok');
        }
        const data = await response.json();
        allProducts = data.products;
        console.log(allProducts);
        
        const product = allProducts.find( 
            product => product.id == productId
        );
        productContainer.innerHTML = `
       <div class="product-card">
        <img src=${product.imageUrl} alt="Graphic Shirt"/>
        <h4>${product.title}</h4>
        <p>#${product.price}</p>
      </div>
        `;
    } catch (error) {
        console.error('Error fetching products:', error);
        document.getElementById('products-container').innerHTML = 
            '<p>Error loading products. Please try again later.</p>';
    }
}
// Filter products by category
function filterProducts(category) {
    if (category === 'all') {
        displayProducts(allProducts);
    } else {
        const filteredProducts = allProducts.filter(
            product => product.category === category
        );
        displayProducts(filteredProducts);
    }
}

// Add to cart function (placeholder)
function addToCart(productId) {
    const product = allProducts.find(p => p.id === productId);
    alert(`Added ${product.title} to cart!`);
    // In a real app, you would add to a cart array or make an API call
}

// Load products when page loads
// document.addEventListener('DOMContentLoaded', fetchProducts);
// fetchProducts();