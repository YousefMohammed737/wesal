// WESAL | التفاعلات الأساسية للموقع

document.addEventListener("DOMContentLoaded", () => {

  // قائمة الهاتف
  const menuButton = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".nav-links");

  if (menuButton && nav) {
    menuButton.addEventListener("click", () => {
      nav.classList.toggle("active");
      menuButton.setAttribute(
        "aria-expanded",
        nav.classList.contains("active") ? "true" : "false"
      );
    });

    nav.querySelectorAll("a").forEach(link => {
      link.addEventListener("click", () => {
        nav.classList.remove("active");
      });
    });
  }

  // البحث والتصفية
  const searchInput = document.querySelector("#templateSearch");
  const filterButtons = document.querySelectorAll("[data-filter]");
  const templateCards = document.querySelectorAll(".template-card");

  let activeFilter = "all";

  function filterTemplates() {
    const query = (searchInput?.value || "").trim().toLowerCase();

    templateCards.forEach(card => {
      const category = card.dataset.category || "all";

      const searchableText = (
        (card.dataset.search || "") + " " + card.textContent
      ).toLowerCase();

      const matchesCategory =
        activeFilter === "all" || category === activeFilter;

      const matchesSearch = searchableText.includes(query);

      card.hidden = !(matchesCategory && matchesSearch);
    });
  }

  filterButtons.forEach(button => {
    button.addEventListener("click", () => {
      activeFilter = button.dataset.filter || "all";

      filterButtons.forEach(item => {
        item.classList.remove("active");
      });

      button.classList.add("active");
      filterTemplates();
    });
  });

  if (searchInput) {
    searchInput.addEventListener("input", filterTemplates);
  }

  // معاينة الدعوة
  const modal = document.querySelector("#previewModal");
  const modalTitle = modal?.querySelector(".preview-title");
  const modalDescription = modal?.querySelector(".preview-description");
  const closeButtons = modal?.querySelectorAll("[data-close-modal]");

  function closeModal() {
    if (!modal) return;

    modal.classList.remove("show");
    modal.setAttribute("aria-hidden", "true");
    document.body.classList.remove("modal-open");
  }

  document.querySelectorAll("[data-preview]").forEach(button => {
    button.addEventListener("click", () => {
      if (!modal) return;

      const card = button.closest(".template-card");

      const title =
        button.dataset.title ||
        card?.querySelector("h3")?.textContent ||
        "معاينة الدعوة";

      const description =
        button.dataset.description ||
        card?.querySelector("p")?.textContent ||
        "هذا نموذج تجريبي لقالب الدعوة.";

      if (modalTitle) modalTitle.textContent = title;

      if (modalDescription) {
        modalDescription.textContent = description;
      }

      modal.classList.add("show");
      modal.setAttribute("aria-hidden", "false");
      document.body.classList.add("modal-open");
    });
  });

  closeButtons?.forEach(button => {
    button.addEventListener("click", closeModal);
  });

  modal?.addEventListener("click", event => {
    if (event.target === modal) {
      closeModal();
    }
  });

  document.addEventListener("keydown", event => {
    if (event.key === "Escape") {
      closeModal();
    }
  });

  // السنة الحالية
  const year = document.querySelector("#currentYear");

  if (year) {
    year.textContent = new Date().getFullYear();
  }

});
