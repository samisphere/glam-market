import { getProductIndex, products } from "../../data/products.js";

export function loadSearch() {
  const searchInput = document.querySelector(".search-input");
  const searchResults = document.querySelector(".search-results");

  searchInput.addEventListener("input", () => {
    const searchText = searchInput.value.trim().toLowerCase();
    searchResults.innerHTML = "";
    if (!searchText) {
      searchResults.classList.remove("active");
      return;
    }
    const matchingProducts = products.filter((product) => {
      return product.name.toLowerCase().includes(searchText);
    });
    if (matchingProducts.length === 0) {
      searchResults.innerHTML = `
      <div class="search-result-item">
        No products found
      </div>
    `;
    } else {
      matchingProducts.forEach((product) => {
        searchResults.innerHTML += `
        <div class="search-result-item" data-product-id="${product.id}">
         <img src="../assets/${product.image}" alt="" /> ${product.getName()}
        </div>
      `;
      });
    }
    searchResults.classList.add("active");
  });
  searchResults.addEventListener("click", (event) => {
    const selectedProduct = event.target.closest(".search-result-item");

    if (!selectedProduct) return;

    const productId = selectedProduct.dataset.productId;

    const productIndex = getProductIndex(productId);

    window.location.href = `product_id_details.html?productIndex=${productIndex}`;
  });
}
