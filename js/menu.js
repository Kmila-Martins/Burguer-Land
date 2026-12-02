// ========== FILTRO DO CARDÁPIO ==========
const filterButtons = document.querySelectorAll(".filter-btn");
const products = document.querySelectorAll(".product-card");

if (filterButtons.length && products.length) {
  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const filter = button.dataset.filter;

      filterButtons.forEach((item) => {
        item.classList.remove("is-active");
        item.setAttribute("aria-pressed", "false");
      });

      button.classList.add("is-active");
      button.setAttribute("aria-pressed", "true");

      products.forEach((product) => {
        const matches =
          filter === "todos" || product.dataset.category === filter;
        product.hidden = !matches;
      });
    });
  });

  // Define o estado inicial dos botões para leitores de tela
  filterButtons.forEach((button) => {
    button.setAttribute(
      "aria-pressed",
      String(button.classList.contains("is-active")),
    );
  });
}
