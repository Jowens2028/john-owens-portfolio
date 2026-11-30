(() => {
  const filterButtons = document.querySelectorAll(".filter-button");
  const projectCards = document.querySelectorAll(".project-card[data-category]");
  const status = document.querySelector("#filter-status");

  if (!filterButtons.length || !projectCards.length || !status) return;

  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const selectedFilter = button.dataset.filter;
      let visibleCount = 0;

      filterButtons.forEach((item) => {
        const isSelected = item === button;
        item.classList.toggle("is-active", isSelected);
        item.setAttribute("aria-pressed", String(isSelected));
      });

      projectCards.forEach((card) => {
        const shouldShow = selectedFilter === "all" || card.dataset.category === selectedFilter;
        card.hidden = !shouldShow;
        if (shouldShow) visibleCount += 1;
      });

      const label = selectedFilter === "all"
        ? "projects"
        : button.textContent.trim() + " projects";
      status.textContent = `Showing ${visibleCount} ${label}.`;
    });
  });
})();
