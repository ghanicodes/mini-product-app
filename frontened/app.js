
function addProduct(event) {
    event.preventDefault();

    const title = document.getElementById("title").value;
    const price = document.getElementById("price").value;
    const name = document.getElementById("name").value;
    const category = document.getElementById("category").value;
    const description = document.getElementById("desc").value;

    const product = { title, price, name, category, description };

    // send to backend
    fetch("http://localhost:3000/products", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(product)
    })
    .then(res => res.json())
    .then(data => {
        console.log("Product added:", data);
        displayProduct(product);
    })
    .catch(err => console.log("Error:", err));

    document.querySelector("form").reset();
}

// display product in container
function displayProduct(product) {
    const container = document.getElementById("productContainer");
    const card = document.createElement("div");
    card.classList.add("product-card");
    card.innerHTML = `
        <div class="product-name">${product.name}</div>
        <div class="product-price">₨ ${product.price}</div>
        <div class="product-category">${product.category}</div>
        <div class="product-desc">${product.description}</div>
    `;
    container.appendChild(card);
}