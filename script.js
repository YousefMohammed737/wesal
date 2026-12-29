
document.addEventListener("DOMContentLoaded", function () {

  // قائمة الهاتف
  const menu = document.getElementById("menu");
  const nav = document.getElementById("nav");

  if (menu && nav) {
    menu.addEventListener("click", function () {
      nav.classList.toggle("active");
    });
  }

  // البحث عن الدعوات
  const search = document.getElementById("search");
  const cards = document.querySelectorAll(".card");

  // تصفية القوالب
  const filterButtons = document.querySelectorAll("[data-filter]");

  let currentFilter = "all";

  function updateCards() {
    const value = search ? search.value.trim().toLowerCase() : "";

    cards.forEach(function (card) {
      const category = card.dataset.cat || "";
      const name = card.dataset.name || "";
      const content = card.textContent.toLowerCase();

      const matchesFilter =
        currentFilter === "all" || category === currentFilter;

      const matchesSearch =
        name.toLowerCase().includes(value) ||
        content.includes(value);

      card.style.display =
        matchesFilter && matchesSearch ? "" : "none";
    });
  }

  filterButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      currentFilter = button.dataset.filter || "all";

      filterButtons.forEach(function (item) {
        item.classList.remove("active");
      });

      button.classList.add("active");
      updateCards();
    });
  });

  if (search) {
    search.addEventListener("input", updateCards);
  }

  // إغلاق نافذة المعاينة
  const modal = document.getElementById("modal");
  const closeButtons = document.querySelectorAll("[data-close]");

  closeButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      if (modal) {
        modal.classList.remove("show");
      }
    });
  });

  // إغلاق النافذة بزر Escape
  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && modal) {
      modal.classList.remove("show");
    }
  });

});
