const api = 'https://dummyjson.com/products';
const grid = document.querySelector('#card-grid');

async function loadProducts() {
    const response = await fetch(api + `?limit=${pagination.pageSize}&skip=${pagination.skip}`);
    const data = await response.json();
    pagination.next();
    pagination.total = data.total;

    console.log(data);
    data.products.forEach(i => addProductToHtml(i))
}

function addProductToHtml(i) {    

    // отримується текст шаблону з HTML 
    let templateSource = document.querySelector('#productCardTemplate').innerHTML;
    // компілюється шаблон Handlebars
    let template = Handlebars.compile(templateSource);
    // підставляємо дані в шаблон
    let html = template(i);

    grid.innerHTML += html;

    // раніше ми додавали HTML без шаблону Handlebars
    // grid.innerHTML += `<section class="card" style="max-width: 320px">
    //                         <img src="${i.thumbnail}" class="card-img-top" alt="${i.title}">
    //                         <div class="card-body">
    //                             <h4 class="card-title">${i.title}</h4>
    //                             <p class="card-text">${i.price}$ - ${i.category}</p>
    //                             <a href="#" class="btn-solid theme-primary">Details</a>
    //                         </div>
    //                     </section>`;
}

document.addEventListener('DOMContentLoaded', () => {
    loadProducts();
})

loadMoreBtn.onclick = () => {
    loadProducts();
}