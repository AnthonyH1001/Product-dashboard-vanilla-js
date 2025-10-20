function fetchProdcutsThen() {
    fetch('https://www.course-api.com/javascript-store-products')
    .then(response => response.json())
    .then(products => {
        products.forEach(product => {
            console.log(product.fields.name);
        });
    })
    .catch(error => {
        handleError(error);
    });
    
}
async function fetchProductsAsync() {
    try {
        const response = await fetch('https://www.course-api.com/javascript-store-products');
        const products = await response.json();
        displayProducts(products);
    } catch (error) {
        handleError(error);
    }
}

function displayProducts(products) {
    const productContainer = document.getElementById('product-container');
    const firstFiveProducts = products.slice(0, 5);
    firstFiveProducts.forEach(product => {

        const productCard = document.createElement('div');
        productCard.className = 'product-card';

        const productImage = document.createElement('img');
        productImage.className = 'product-image';
        productImage.src = product.fields.image[0].url;
        productImage.alt = product.fields.name;

        const productInfo = document.createElement('div');
        productInfo.className = 'product-name';
        
        const productName = document.createElement('h2');
        productName.className = 'product-name';
        productName.textContent = product.fields.name;

        const productPrice = document.createElement('p');
        productPrice.className = 'product-price';
        productPrice.textContent = `$${(product.fields.price / 100).toFixed(2)}`;

        productInfo.appendChild(productName);
        productInfo.appendChild(productPrice);
        productCard.appendChild(productImage);
        productCard.appendChild(productInfo);
        productContainer.appendChild(productCard);
    });
}
function handleError(error) {
    console.log(`An error occured: ${error.message}`);
}

fetchProdcutsThen();
fetchProductsAsync();