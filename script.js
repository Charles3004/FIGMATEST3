// Basic handlers (expand as needed)
document.querySelectorAll('button').forEach(btn => {
  btn.addEventListener('click', () => {
    alert('Implement quantity update or promo logic here');
  });
});

document.addEventListener('DOMContentLoaded', () => {
  const productGrid = document.getElementById('productGrid');

  // Sample product data
  const products = [
    {
      name: 'Gradient Graphic T-shirt',
      price: '$145',
      image: 'images/Gradient Graphic T-shirt.webp',
    },
    {
      name: 'Striped Pullover',
      price: '$120',
      image: 'images/Pullover.jpg',
    },
    {
      name: 'Khaki Oversized Hoodie',
      price: '$160',
      image: 'images/MENS-KHAKI-OVERSIZED-HOODIE.jpg.webp',
    },
    {
      name: 'Grey Sweatshirt',
      price: '$130',
      image: 'images/Grey Sweatshirt.avif',
    },
    // Add more products as needed
  ];

  // Function to create product cards
  products.forEach(product => {
    const card = document.createElement('div');
    card.classList.add('product-card');

    const img = document.createElement('img');
    img.src = product.image;
    img.alt = product.name;

    const name = document.createElement('p');
    name.classList.add('product-name');
    name.textContent = product.name;

    const price = document.createElement('p');
    price.classList.add('price');
    price.textContent = product.price;

    card.appendChild(img);
    card.appendChild(name);
    card.appendChild(price);

    productGrid.appendChild(card);
  });
});

// Future logic for writing a review or loading more reviews
document.querySelector(".load-more").addEventListener("click", () => {
  alert("Load more reviews functionality can be implemented here.");
});


let allProducts = [];
console.log(allProducts);
