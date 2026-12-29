
document.addEventListener("DOMContentLoaded", () => {
  const $ = (selector) => document.querySelector(selector);
  const $$ = (selector) => [...document.querySelectorAll(selector)];

  // القائمة الرئيسية للهاتف
  const menu = $("#menu");
  const nav = $("#nav");

  menu?.addEventListener("click", () => {
    nav?.classList.toggle("show");
  });

  nav?.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      nav.classList.remove("show");
    });
  });

  // البحث والتصفية
  const search = $("#search");
  const cards = $$("#grid .card");
  const filters = $$("[data-filter]");
  const count = $("#count");
  const emptyState = $("#emptyState");

  let activeFilter = "all";

  function filterCards() {
    const query = (search?.value || "").trim().toLowerCase();
    let visible = 0;

    cards.forEach((card) => {
      const category = card.dataset.cat || "";
      const name = (card.dataset.name || "").toLowerCase();
      const matchesSearch = name.includes(query);
      const matchesCategory =
        activeFilter === "all" || category === activeFilter;

      const show = matchesSearch && matchesCategory;
      card.hidden = !show;

      if (show) visible++;
    });

    if (count) count.textContent = visible;
    if (emptyState) emptyState.hidden = visible !== 0;
  }

  search?.addEventListener("input", filterCards);

  filters.forEach((button) => {
    button.addEventListener("click", () => {
      activeFilter = button.dataset.filter || "all";

      filters.forEach((item) => item.classList.remove("active"));
      button.classList.add("active");

      filterCards();
    });
  });

  filterCards();

  // معاينة القوالب
  const modal = $("#modal");
  const modalTitle = $("#modalTitle");
  const modalCard = $("#modalCard");
  const chooseButton = $("#choose");

  let selectedTemplate = null;

  function closeModal() {
    modal?.classList.remove("open");
    modal?.setAttribute("aria-hidden", "true");
  }

  function openModal(button) {
    selectedTemplate = button;

    const card = button.closest(".card");
    const sample = card?.querySelector(".sample");
    const title =
      button.dataset.title ||
      card?.dataset.name ||
      "دعوة وِصال";

    if (modalTitle) modalTitle.textContent = title;

    if (modalCard && sample) {
      modalCard.className = "modal-card " +
        [...sample.classList].filter(c => c.startsWith("sample-")).join(" ");

      modalCard.innerHTML = sample.innerHTML;
    }

    modal?.classList.add("open");
    modal?.setAttribute("aria-hidden", "false");
  }

  $$("[data-preview]").forEach((button) => {
    button.addEventListener("click", () => openModal(button));
  });

  $$("[data-close]").forEach((button) => {
    button.addEventListener("click", closeModal);
  });

  modal?.addEventListener("click", (event) => {
    if (event.target === modal) closeModal();
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeModal();
  });

  // اختيار قالب مناسب للمناسبة
  const categoryNames = {
    wedding: "دعوة زفاف",
    engagement: "دعوة خطوبة",
    birthday: "عيد ميلاد",
    graduation: "حفل تخرج",
    family: "مناسبة عائلية"
  };

  chooseButton?.addEventListener("click", () => {
    if (!selectedTemplate) return;

    const card = selectedTemplate.closest(".card");
    const category = card?.dataset.cat || "";
    const eventType = $("#eventType");

    if (eventType && categoryNames[category]) {
      eventType.value = categoryNames[category];
    }

    closeModal();
    updatePreview();

    $("#editor")?.scrollIntoView({
      behavior: "smooth",
      block: "start"
    });
  });

  // تحديث بيانات الدعوة
  const fields = {
    type: $("#eventType"),
    name: $("#personName"),
    date: $("#eventDate"),
    time: $("#eventTime"),
    place: $("#eventPlace"),
    message: $("#eventMessage")
  };

  function formatDate(value) {
    if (!value) return "سيتم تحديد الموعد";

    const date = new Date(value + "T12:00:00");

    if (Number.isNaN(date.getTime())) return value;

    return new Intl.DateTimeFormat("ar", {
      day: "numeric",
      month: "long",
      year: "numeric"
    }).format(date);
  }

  function formatTime(value) {
    if (!value) return "";

    const [hours, minutes] = value.split(":").map(Number);

    if (Number.isNaN(hours) || Number.isNaN(minutes)) {
      return value;
    }

    const date = new Date();
    date.setHours(hours, minutes, 0, 0);

    return new Intl.DateTimeFormat("ar", {
      hour: "numeric",
      minute: "2-digit",
      hour12: true
    }).format(date);
  }

  function updatePreview() {
    const previewType = $("#previewType");
    const previewName = $("#previewName");
    const previewDate = $("#previewDate");
    const previewPlace = $("#previewPlace");
    const previewMessage = $("#previewMessage");

    if (previewType) {
      previewType.textContent =
        fields.type?.selectedOptions[0]?.textContent ||
        "دعوة خاصة";
    }

    if (previewName) {
      previewName.textContent =
        fields.name?.value.trim() || "اسم صاحب المناسبة";
    }

    if (previewDate) {
      const date = formatDate(fields.date?.value);
      const time = formatTime(fields.time?.value);

      previewDate.textContent = time ? `${date} | ${time}` : date;
    }

    if (previewPlace) {
      previewPlace.textContent =
        fields.place?.value.trim() || "مكان المناسبة";
    }

    if (previewMessage) {
      previewMessage.textContent =
        fields.message?.value.trim() ||
        "يسعدنا حضوركم ومشاركتنا فرحتنا";
    }
  }

  $("#updatePreview")?.addEventListener("click", (event) => {
    event.preventDefault();
    updatePreview();

    const button = $("#updatePreview");
    if (button) {
      const original = button.textContent;
      button.textContent = "تم تحديث المعاينة ✓";

      setTimeout(() => {
        button.textContent = original;
      }, 1800);
    }
  });

  Object.values(fields).forEach((field) => {
    field?.addEventListener("input", updatePreview);
    field?.addEventListener("change", updatePreview);
  });

  updatePreview();

  // عرض صورة المناسبة
  const photoInput = $("#eventPhoto");
  const previewPhoto = $("#previewPhoto");
  let currentPhotoURL = null;

  photoInput?.addEventListener("change", () => {
    const file = photoInput.files?.[0];

    if (!file) {
      if (currentPhotoURL) URL.revokeObjectURL(currentPhotoURL);
      currentPhotoURL = null;

      if (previewPhoto) {
        previewPhoto.removeAttribute("src");
        previewPhoto.hidden = true;
      }
      return;
    }

    if (!file.type.startsWith("image/")) {
      alert("يرجى اختيار ملف صورة صحيح.");
      photoInput.value = "";
      return;
    }

    if (currentPhotoURL) URL.revokeObjectURL(currentPhotoURL);

    currentPhotoURL = URL.createObjectURL(file);

    if (previewPhoto) {
      previewPhoto.src = currentPhotoURL;
      previewPhoto.hidden = false;
    }
  });

  // نموذج الطلب
  const orderForm = $("#orderForm");
  const orderMessage = $("#orderMessage");

  orderForm?.addEventListener("submit", (event) => {
    event.preventDefault();

    const customerName = $("#customerName")?.value.trim();
    const customerPhone = $("#customerPhone")?.value.trim();
    const packageValue = $("#package")?.value;
    const receipt = $("#paymentReceipt")?.files?.[0];

    if (!customerName || !customerPhone || !packageValue || !receipt) {
      if (orderMessage) {
        orderMessage.textContent =
          "يرجى تعبئة جميع البيانات وإرفاق إشعار الدفع.";
      }
      return;
    }

    if (orderMessage) {
      orderMessage.textContent =
        "تم التحقق من تعبئة الحقول على جهازك. تنبيه: لم يتم إرسال الطلب أو رفع الإشعار أو حفظ البيانات. نحتاج ربط قاعدة بيانات وخدمة خلفية لإتمام ذلك.";
    }
  });

});
