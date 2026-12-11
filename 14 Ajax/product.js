const searchBtn = document.querySelector('#searchBtn');
const productNameInput = document.querySelector('#productName');
const productContainer = document.querySelector('#products');

const API_PRODUCTS = "https://dummyjson.com/products/search?q=";

searchBtn.onclick = async () => {
    const productName = productNameInput.value;

    console.log(productName);
    const response = await fetch(`${API_PRODUCTS}${productName}`);
    const products = await response.json();

    console.log(products);

    // clear container
    productContainer.innerHTML = '';
    // add products 
    products.products.forEach(product => {
        productContainer.innerHTML += `
        <article class="card">
            <div class="card-img">
                <img src="${product.thumbnail}" alt="${product.title}" loading="lazy">
                <span class="badge">-${Math.round(product.discountPercentage)}%</span>
            </div>
            <div class="card-body">
                <span class="card-category">${product.category}</span>
                <h3 class="card-title">${product.title}</h3>
                ${product.brand ? `<p class="card-brand">${product.brand}</p>` : ''}
                <p class="card-desc">${product.description}</p>
                <div class="card-footer">
                    <div class="price">
                        <span class="price-new">$${product.price}</span>
                    </div>
                    <span class="rating">★ ${product.rating}</span>
                </div>
            </div>
        </article>
        `;
    });
};     
