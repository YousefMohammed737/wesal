
document.addEventListener("DOMContentLoaded", () => {
  const $ = (selector) => document.querySelector(selector);
  const $$ = (selector) => document.querySelectorAll(selector);

  // قائمة الهاتف
  const menu = $("#menu");
  const nav = $("#nav");

  menu?.addEventListener("click", () => {
    nav?.classList.toggle("show");
  });

  // البحث والتصفية
  const search = $("#search");
  const cards = $$("#grid .card");
  const filters = $$("[data-filter]");
  let activeFilter = "all";

  function filterCards() {
    const query = (search?.value || "").trim().toLowerCase();
    let visible = 0;

    cards.forEach((card) => {
      const category = card.dataset.cat || "";
      const name = card.dataset.name || card.textContent;
      const matchesSearch = name.toLowerCase().includes(query);
      const matchesCategory =
        activeFilter === "all" || category === activeFilter;

      const show = matchesSearch && matchesCategory;
      card.hidden = !show;

      if (show) visible++;
    });

    const count = $("#count");
    if (count) count.textContent = visible;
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

  // عناصر المعاينة
  const modal = $("#modal");
  const modalTitle = $("#modalTitle");
  const modalCard = $("#modalCard");
  const chooseButton = $("#choose");

  let selectedTemplate = null;

  function closeModal() {
    modal?.classList.remove("open");
  }

  function openTemplate(button) {
    selectedTemplate = button;

    const card = button.closest(".card");
    const title =
      button.dataset.title ||
      card?.dataset.name ||
      "دعوة وِصال";

    if (modalTitle) modalTitle.textContent = title;

    if (modalCard) {
      modalCard.textContent =
        "هذا نموذج معاينة للقالب. يمكنك اختيار القالب وتخصيص بيانات دعوتك.";
    }

    modal?.classList.add("open");
  }

  $$("[data-preview]").forEach((button) => {
    button.addEventListener("click", () => openTemplate(button));
  });

  $$("[data-close]").forEach((button) => {
    button.addEventListener("click", closeModal);
  });

  modal?.addEventListener("click", (event) => {
    if (event.target === modal) closeModal();
  });

  // اختيار القالب والانتقال للمحرر
  chooseButton?.addEventListener("click", () => {
    if (!selectedTemplate) return;

    const card = selectedTemplate.closest(".card");
    const category = card?.dataset.cat || "";
    const eventType = $("#eventType");

    if (eventType && category) {
      const option = [...eventType.options].find(
        (item) =>
          item.value === category ||
          item.textContent.trim() === category
      );

      if (option) eventType.value = option.value;
    }

    closeModal();
    $("#editor")?.scrollIntoView({ behavior: "smooth" });
  });

  // تحديث معاينة الدعوة
  const fields = {
    type: $("#eventType"),
    name: $("#personName"),
    date: $("#eventDate"),
    time: $("#eventTime"),
    place: $("#eventPlace"),
    message: $("#eventMessage")
  };

  function updatePreview() {
    const type = $("#previewType");
    const name = $("#previewName");
    const date = $("#previewDate");
    const place = $("#previewPlace");
    const message = $("#previewMessage");

    if (type) {
      type.textContent =
        fields.type?.selectedOptions[0]?.textContent || "دعوة خاصة";
    }

    if (name) {
      name.textContent = fields.name?.value.trim() || "اسم صاحب المناسبة";
    }

    if (date) {
      const dateValue = fields.date?.value;
      const timeValue = fields.time?.value;

      let result = dateValue || "سيتم تحديد الموعد";
      if (timeValue) result += " - " + timeValue;

      date.textContent = result;
    }

    if (place) {
      place.textContent = fields.place?.value.trim() || "مكان المناسبة";
    }

    if (message) {
      message.textContent =
        fields.message?.value.trim() || "يسعدنا حضوركم ومشاركتنا فرحتنا";
    }
  }

  $("#updatePreview")?.addEventListener("click", updatePreview);

  Object.values(fields).forEach((field) => {
    field?.addEventListener("input", updatePreview);
    field?.addEventListener("change", updatePreview);
  });

  updatePreview();

  // معاينة صورة الدعوة
  const photoInput = $("#eventPhoto");
  const previewPhoto = $("#previewPhoto");

  photoInput?.addEventListener("change", () => {
    const file = photoInput.files?.[0];
    if (!file || !previewPhoto) return;

    if (!file.type.startsWith("image/")) {
      alert("يرجى اختيار صورة صحيحة");
      photoInput.value = "";
      return;
    }

    const imageUrl = URL.createObjectURL(file);
    previewPhoto.src = imageUrl;
    previewPhoto.hidden = false;
  });

  // إرسال الطلب - يحتاج ربط قاعدة بيانات لاحقاً
  $("#submitOrder")?.addEventListener("click", (event) => {
    event.preventDefault();

    const customerName = $("#customerName")?.value.trim();
    const customerPhone = $("#customerPhone")?.value.trim();
    const receipt = $("#paymentReceipt")?.files?.[0];
    const packageValue = $("#package")?.value;

    const message = $("#orderMessage");

    if (!customerName || !customerPhone || !receipt || !packageValue) {
      if (message) {
        message.textContent =
          "يرجى تعبئة البيانات واختيار الباقة وإرفاق إشعار الدفع.";
      }
      return;
    }

    if (message) {
      message.textContent =
        "تم تجهيز بيانات الطلب على جهازك، لكن لم يتم إرسالها أو حفظها. ربط الطلبات ورفع إشعارات الدفع يحتاج إلى قاعدة بيانات وخدمة خلفية، وسنضيفها في المرحلة القادمة.";
    }
  });
});
