document.addEventListener("DOMContentLoaded", () => {
  const searchInput = document.getElementById("searchInput");
  const resetSearch = document.getElementById("resetSearch");
  const products = document.querySelectorAll(".product-card");
  const noResults = document.getElementById("noResults");

  // Search function
  searchInput.addEventListener("input", () => {
    const searchText = searchInput.value.toLowerCase();
    let matchCount = 0;

    products.forEach(product => {
      const name = product.querySelector("h3").textContent.toLowerCase();
      if (name.includes(searchText)) {
        product.classList.remove("hide");
        matchCount++;
      } else {
        product.classList.add("hide");
      }
    });

    noResults.classList.toggle("show", matchCount === 0);
  });

  // Reset search
  resetSearch.addEventListener("click", () => {
    searchInput.value = "";
    products.forEach(product => product.classList.remove("hide"));
    noResults.classList.remove("show");
  });
});
// ===== Mobile Menu Toggle =====
const menuToggle = document.getElementById("menuToggle");
const nav = document.querySelector(".navbar nav");

if (menuToggle && nav) {
  menuToggle.addEventListener("click", () => {
    nav.classList.toggle("show");
  });
}
// ===== Close menu on link click (mobile) =====
const navLinks = document.querySelectorAll(".navbar nav a");

navLinks.forEach(link => {
  link.addEventListener("click", () => {
    nav.classList.remove("show");
  });
});
