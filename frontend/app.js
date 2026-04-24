const API = "http://13.232.35.60:5000/api/products";

async function fetchProducts() {
  const res = await fetch(API);
  const data = await res.json();

  const container = document.getElementById("products");

  container.innerHTML = "";

  data.forEach(p => {
    container.innerHTML += `
      <div class="card">
        <img src="${p.image}" />
        <h3>${p.name}</h3>
        <p>₹${p.price}</p>
        <button>Add to Cart</button>
      </div>
    `;
  });
}

fetchProducts();
