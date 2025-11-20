const products = [
  { name: 'Clavier gaming', price: 79, inStock: true, onSale: false },
  { name: 'Souris sans fil', price: 49, inStock: true, onSale: true },
  { name: 'Écran 27"', price: 249, inStock: false, onSale: true },
  { name: 'Casque audio', price: 129, inStock: true, onSale: false }
];

const listEl = document.querySelector('#products-list');
const emptyStateEl = document.querySelector('#empty-state');

const showAllBtn = document.querySelector('#show-all-btn');
const inStockBtn = document.querySelector('#in-stock-btn');
const onSaleBtn = document.querySelector('#on-sale-btn');

// Generic function to create a product card element
function createProductCard(product) {
  const li = document.createElement('li');
  li.className = 'product-card';
  li.innerHTML = `
    <h3>${product.name}</h3>
    <p>Prix : ${product.price} €</p>
  `;
  return li;
}

// Generic function to display products with optional filter and custom empty message
function displayProducts(filterFn = null, emptyMessage = 'Aucun produit à afficher.') {
  const filtered = filterFn ? products.filter(filterFn) : products;

  listEl.innerHTML = '';

  if (filtered.length === 0) {
    emptyStateEl.textContent = emptyMessage;
    emptyStateEl.style.display = 'block';
    return;
  }

  emptyStateEl.style.display = 'none';
  filtered.forEach(product => {
    listEl.appendChild(createProductCard(product));
  });
}

// Event listeners using the generic display function
showAllBtn.addEventListener('click', () => displayProducts());
inStockBtn.addEventListener('click', () => displayProducts(p => p.inStock, 'Aucun produit en stock.'));
onSaleBtn.addEventListener('click', () => displayProducts(p => p.onSale, 'Aucun produit en promotion.'));
