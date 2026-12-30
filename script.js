const OWNER_WHATSAPP = (typeof WESAL_CONFIG !== "undefined" && WESAL_CONFIG.OWNER_WHATSAPP) || "970595933780";

// ===== Mobile Menu =====
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
if (menuToggle && navLinks) {
  menuToggle.addEventListener("click", () => navLinks.classList.toggle("show"));
  navLinks.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => navLinks.classList.remove("show"));
  });
}

// ===== Hero Interactive Occasions & Phone Envelope =====
const heroData = {
  wedding: {
    greeting: "بكل الحب ندعوكم",
    type: "دعوة زفاف",
    names: "أحمد ونور",
    msg: "نتشرف بدعوتكم لمشاركتنا فرحتنا الكبرى في هذه الليلة المميزة.",
    date: "📅 الجمعة 15 يناير 2027 · 8:00 مساءً",
    place: "📍 قاعة الأمير الملكية"
  },
  engagement: {
    greeting: "تكتمل فرحتنا بحضوركم",
    type: "دعوة خطوبة",
    names: "يوسف وسارة",
    msg: "بداية حكاية جديدة نكتب سطرها الأول بوجود أغلى الناس على قلوبنا.",
    date: "📅 الخميس 12 فبراير 2027 · 7:30 مساءً",
    place: "📍 صالة الروز الذهبي"
  },
  graduation: {
    greeting: "لحظة فخر وإنجاز",
    type: "حفل تخرج",
    names: "الخريجة لينا",
    msg: "بعد سنوات من الجهد والطموح، يسعدني أن تشاركوني فرحة التخرج.",
    date: "📅 السبت 18 يوليو 2027 · 6:00 مساءً",
    place: "📍 القاعة الكبرى للاحتفالات"
  },
  birthday: {
    greeting: "يوم مليء بالبهجة",
    type: "عيد ميلاد",
    names: "عيد ميلاد آدم",
    msg: "انضموا إلينا لنحتفل معاً بيوم مميز مليء بالضحك والذكريات الجميلة.",
    date: "📅 الأحد 4 أكتوبر 2027 · 5:00 مساءً",
    place: "📍 حديقة الياسمين"
  },
  family: {
    greeting: "أهلاً وسهلاً بالأحباب",
    type: "مناسبة خاصة",
    names: "عائلة القهوجي",
    msg: "تجمعنا المحبة والود في أمسية عائلية دافئة ننتظركم فيها بشوق.",
    date: "📅 الجمعة 30 أكتوبر 2027 · 7:00 مساءً",
    place: "📍 ديوان العائلة"
  }
};

const heroPhone = document.getElementById("heroPhone");
const heroEnvelope = document.getElementById("heroEnvelope");
const closeHeroEnv = document.getElementById("closeHeroEnv");
const sparkleLayer = document.getElementById("sparkleLayer");
const rsvpStatus = document.getElementById("rsvpStatus");

function triggerSparkles() {
  const icons = ["✦", "✧", "✨", "💛", "💜"];
  for (let i = 0; i < 16; i++) {
    const s = document.createElement("span");
    s.className = "sparkle";
    s.textContent = icons[Math.floor(Math.random() * icons.length)];
    s.style.left = Math.random() * 90 + 5 + "%";
    s.style.top = Math.random() * 35 + 10 + "%";
    s.style.animationDelay = Math.random() * 0.25 + "s";
    sparkleLayer.appendChild(s);
    setTimeout(() => s.remove(), 1600);
  }
}

function openHeroEnvelope() {
  heroEnvelope.classList.add("opening");
  setTimeout(() => {
    heroPhone.classList.add("is-open");
    triggerSparkles();
  }, 360);
}

heroEnvelope.addEventListener("click", openHeroEnvelope);
heroEnvelope.addEventListener("keydown", e => {
  if (e.key === "Enter" || e.key === " ") {
    e.preventDefault();
    openHeroEnvelope();
  }
});

closeHeroEnv.addEventListener("click", () => {
  heroPhone.classList.remove("is-open");
  heroEnvelope.classList.remove("opening");
  rsvpStatus.textContent = "";
});

document.getElementById("rsvpYes").addEventListener("click", () => {
  rsvpStatus.textContent = "تم تسجيل حضورك بنجاح! ننتظرك بشوق ✦";
  triggerSparkles();
});

document.getElementById("rsvpNo").addEventListener("click", () => {
  rsvpStatus.textContent = "تم استلام اعتذارك، نتمنى لك كل الخير.";
});

document.querySelectorAll("#heroOccasions .occasion-pill").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll("#heroOccasions .occasion-pill").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    const data = heroData[btn.dataset.occ];
    document.getElementById("envGreeting").textContent = data.greeting;
    document.getElementById("envNames").textContent = data.names;
    document.getElementById("openedType").textContent = data.type;
    document.getElementById("openedNames").textContent = data.names;
    document.getElementById("openedMsg").textContent = data.msg;
    document.getElementById("openedDate").textContent = data.date;
    document.getElementById("openedPlace").textContent = data.place;
    rsvpStatus.textContent = "";
  });
});

let cdTotalSeconds = (18 * 86400) + (14 * 3600) + (32 * 60) + 45;
setInterval(() => {
  if (cdTotalSeconds > 0) cdTotalSeconds--;
  document.getElementById("cdDays").textContent = String(Math.floor(cdTotalSeconds / 86400)).padStart(2, "0");
  document.getElementById("cdHours").textContent = String(Math.floor((cdTotalSeconds % 86400) / 3600)).padStart(2, "0");
  document.getElementById("cdMins").textContent = String(Math.floor((cdTotalSeconds % 3600) / 60)).padStart(2, "0");
  document.getElementById("cdSecs").textContent = String(cdTotalSeconds % 60).padStart(2, "0");
}, 1000);

// ===== Templates Gallery Filter & Modal =====
const searchInput = document.getElementById("searchInput");
const filterButtons = document.querySelectorAll("#filterPills .filter-btn");
const templateCards = document.querySelectorAll("#templatesGrid .tpl-card");
const tplCount = document.getElementById("tplCount");
const emptyState = document.getElementById("emptyState");
let activeFilter = "all";

function filterTemplates() {
  const q = searchInput.value.trim().toLowerCase();
  let visible = 0;
  templateCards.forEach(card => {
    const show = (activeFilter === "all" || card.dataset.cat === activeFilter) && (!q || card.dataset.name.toLowerCase().includes(q));
    card.style.display = show ? "" : "none";
    if (show) visible++;
  });
  tplCount.textContent = visible;
  emptyState.hidden = visible > 0;
}

searchInput.addEventListener("input", filterTemplates);
filterButtons.forEach(btn => {
  btn.addEventListener("click", () => {
    filterButtons.forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    activeFilter = btn.dataset.filter;
    filterTemplates();
  });
});

const previewModal = document.getElementById("previewModal");
const modalTitle = document.getElementById("modalTitle");
const modalPreview = document.getElementById("modalPreview");
const modalType = document.getElementById("modalType");
const modalSub = document.getElementById("modalSub");
const applyTemplateBtn = document.getElementById("applyTemplateBtn");
let selectedModalTpl = null;

document.querySelectorAll("[data-preview]").forEach(btn => {
  btn.addEventListener("click", () => {
    const card = btn.closest(".tpl-card");
    selectedModalTpl = {
      title: card.dataset.title,
      type: card.dataset.type,
      sub: card.dataset.sub,
      theme: card.dataset.theme
    };
    modalTitle.textContent = selectedModalTpl.title;
    modalType.textContent = selectedModalTpl.type;
    modalSub.textContent = selectedModalTpl.sub;
    modalPreview.className = "modal-preview " + selectedModalTpl.theme;
    previewModal.classList.add("open");
    previewModal.setAttribute("aria-hidden", "false");
  });
});

function closeModal() {
  previewModal.classList.remove("open");
  previewModal.setAttribute("aria-hidden", "true");
}

document.getElementById("modalClose").addEventListener("click", closeModal);
previewModal.addEventListener("click", e => { if (e.target === previewModal) closeModal(); });
document.addEventListener("keydown", e => { if (e.key === "Escape") closeModal(); });

// ===== Live Design Studio + Invite URL Generator + PNG Export =====
const eventType = document.getElementById("eventType");
const fontChoice = document.getElementById("fontChoice");
const personName = document.getElementById("personName");
const eventDate = document.getElementById("eventDate");
const eventTime = document.getElementById("eventTime");
const eventPlace = document.getElementById("eventPlace");
const eventMap = document.getElementById("eventMap");
const eventMessage = document.getElementById("eventMessage");
const sealLetter = document.getElementById("sealLetter");
const eventPhoto = document.getElementById("eventPhoto");
const removePhotoBtn = document.getElementById("removePhotoBtn");
const liveCard = document.getElementById("liveCard");
const previewType = document.getElementById("previewType");
const previewName = document.getElementById("previewName");
const previewDate = document.getElementById("previewDate");
const previewPlace = document.getElementById("previewPlace");
const previewMessage = document.getElementById("previewMessage");
const previewPhoto = document.getElementById("previewPhoto");
const studioEnvNames = document.getElementById("studioEnvNames");
const studioWaxSeal = document.getElementById("studioWaxSeal");
const studioFeedback = document.getElementById("studioFeedback");
const swatches = document.querySelectorAll("#themeSwatches .swatch");
const sealSwatches = document.querySelectorAll("#sealSwatches .swatch");

const sealPalettes = {
  burgundy: ["#c95f6e", "#9e3d4c", "#742633"],
  gold: ["#e4c27a", "#b9893d", "#7d591f"],
  purple: ["#9f6df7", "#6b3cd6", "#431e96"],
  navy: ["#3b5885", "#1c3457", "#0d1c33"],
  emerald: ["#4e9471", "#2d6a4c", "#18422d"]
};

const fontMap = {
  amiri: '"Amiri", serif',
  ruqaa: '"Aref Ruqaa", serif',
  cairo: '"Cairo", sans-serif'
};

let currentTheme = "theme-ivory";
let currentSealColor = "burgundy";

function formatArabicTime(timeStr) {
  if (!timeStr) return "";
  const [hRaw, m] = timeStr.split(":");
  let h = parseInt(hRaw, 10);
  const period = h >= 12 ? "مساءً" : "صباحاً";
  h = h % 12 || 12;
  return `${h}:${m} ${period}`;
}

function updateStudioPreview() {
  const nameVal = personName.value.trim() || "اسم صاحب المناسبة";
  previewType.textContent = eventType.value;
  previewName.textContent = nameVal;
  studioEnvNames.textContent = nameVal;
  studioWaxSeal.textContent = (sealLetter.value.trim() || "و").slice(0, 2);

  document.documentElement.style.setProperty("--studio-font", fontMap[fontChoice.value] || fontMap.amiri);

  let dateText = "سيتم تحديد الموعد";
  if (eventDate.value) {
    const d = new Date(eventDate.value + "T00:00:00");
    dateText = d.toLocaleDateString("ar-EG", { weekday: "long", year: "numeric", month: "long", day: "numeric" });
  }
  const timeText = formatArabicTime(eventTime.value);
  previewDate.textContent = "📅 " + dateText + (timeText ? " · " + timeText : "");
  previewPlace.textContent = "📍 " + (eventPlace.value.trim() || "مكان المناسبة");
  previewMessage.textContent = eventMessage.value.trim() || "يسعدنا حضوركم ومشاركتنا فرحتنا";
}

function setStudioTheme(themeName) {
  currentTheme = themeName;
  liveCard.className = "live-card " + themeName;
  swatches.forEach(s => s.classList.toggle("active", s.dataset.theme === themeName));
}

function setSealColor(colorKey) {
  currentSealColor = colorKey;
  const [c1, c2, c3] = sealPalettes[colorKey] || sealPalettes.burgundy;
  studioWaxSeal.style.background = `radial-gradient(circle at 32% 30%, ${c1}, ${c2} 58%, ${c3})`;
  sealSwatches.forEach(s => s.classList.toggle("active", s.dataset.seal === colorKey));
}

[eventType, fontChoice, personName, eventDate, eventTime, eventPlace, eventMessage, sealLetter].forEach(el => {
  el.addEventListener("input", updateStudioPreview);
  el.addEventListener("change", updateStudioPreview);
});

swatches.forEach(s => s.addEventListener("click", () => setStudioTheme(s.dataset.theme)));
sealSwatches.forEach(s => s.addEventListener("click", () => setSealColor(s.dataset.seal)));

eventPhoto.addEventListener("change", () => {
  const file = eventPhoto.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = e => {
    previewPhoto.src = e.target.result;
    previewPhoto.hidden = false;
    removePhotoBtn.hidden = false;
  };
  reader.readAsDataURL(file);
});

removePhotoBtn.addEventListener("click", () => {
  eventPhoto.value = "";
  previewPhoto.src = "";
  previewPhoto.hidden = true;
  removePhotoBtn.hidden = true;
});

applyTemplateBtn.addEventListener("click", () => {
  if (!selectedModalTpl) return;
  eventType.value = selectedModalTpl.type;
  setStudioTheme(selectedModalTpl.theme);
  updateStudioPreview();
  closeModal();
  document.getElementById("editor").scrollIntoView({ behavior: "smooth" });
});

// Studio Card / Envelope Switcher
const tabCard = document.getElementById("tabCard");
const tabEnvelope = document.getElementById("tabEnvelope");
const studioEnvelopeStage = document.getElementById("studioEnvelopeStage");
const studioEnvelope = document.getElementById("studioEnvelope");

function showCardTab() {
  tabCard.classList.add("active");
  tabEnvelope.classList.remove("active");
  liveCard.hidden = false;
  studioEnvelopeStage.hidden = true;
  studioEnvelope.classList.remove("opening");
}

function showEnvelopeTab() {
  tabEnvelope.classList.add("active");
  tabCard.classList.remove("active");
  liveCard.hidden = true;
  studioEnvelopeStage.hidden = false;
  studioEnvelope.classList.remove("opening");
}

tabCard.addEventListener("click", showCardTab);
tabEnvelope.addEventListener("click", showEnvelopeTab);
studioEnvelope.addEventListener("click", () => {
  studioEnvelope.classList.add("opening");
  setTimeout(showCardTab, 480);
});

// Build Shareable invite.html Preview URL
function encodeDataParam(obj) {
  const bytes = new TextEncoder().encode(JSON.stringify(obj));
  let binary = "";
  bytes.forEach(b => binary += String.fromCharCode(b));
  return btoa(binary).replace(/\+/g, "-").replace(/\//g, "_");
}

function getDesignPayload() {
  return {
    type: eventType.value,
    names: personName.value.trim() || "أحمد ونور",
    date: eventDate.value || "2027-01-15",
    time: eventTime.value || "20:00",
    place: eventPlace.value.trim() || "قاعة الأمير الملكية",
    msg: eventMessage.value.trim() || "يسعدنا حضوركم ومشاركتنا فرحتنا",
    theme: currentTheme,
    seal: (sealLetter.value.trim() || "و").slice(0, 2),
    sealColor: currentSealColor,
    font: fontChoice.value,
    map: eventMap.value.trim(),
    wa: OWNER_WHATSAPP
  };
}

function buildLiveInviteUrl() {
  const url = new URL("invite.html", window.location.href);
  url.searchParams.set("d", encodeDataParam(getDesignPayload()));
  return url.toString();
}

document.getElementById("openFullInviteBtn").addEventListener("click", () => {
  window.open(buildLiveInviteUrl(), "_blank", "noopener");
  studioFeedback.textContent = "تم فتح الدعوة التفاعلية في نافذة جديدة ✦";
});

document.getElementById("copyInviteLinkBtn").addEventListener("click", async () => {
  const link = buildLiveInviteUrl();
  try {
    await navigator.clipboard.writeText(link);
    studioFeedback.textContent = "تم نسخ رابط المعاينة التفاعلية ✓";
  } catch {
    const tmp = document.createElement("textarea");
    tmp.value = link;
    document.body.appendChild(tmp);
    tmp.select();
    document.execCommand("copy");
    tmp.remove();
    studioFeedback.textContent = "تم نسخ رابط المعاينة بنجاح ✓";
  }
});

document.getElementById("downloadPngBtn").addEventListener("click", async () => {
  if (typeof html2canvas === "undefined") {
    studioFeedback.textContent = "جاري تحميل أداة الحفظ، حاول مرة أخرى بعد لحظة.";
    return;
  }
  showCardTab();
  studioFeedback.textContent = "جاري تجهيز البطاقة بدقة عالية...";
  try {
    const canvas = await html2canvas(liveCard, { scale: 2, useCORS: true, backgroundColor: null });
    const link = document.createElement("a");
    link.download = `wesal-${(personName.value.trim() || "invitation").replace(/\s+/g, "-")}.png`;
    link.href = canvas.toDataURL("image/png");
    link.click();
    studioFeedback.textContent = "تم تحميل صورة البطاقة بنجاح ✦";
  } catch {
    studioFeedback.textContent = "تعذر حفظ الصورة حالياً، جرّب من متصفح آخر.";
  }
});

// ===== Packages & Order Submission (Supabase + WhatsApp) =====
const pkgCards = document.querySelectorAll("#packagesGrid .pkg-card");
const packageSelect = document.getElementById("packageSelect");
const orderForm = document.getElementById("orderForm");
const submitOrderBtn = document.getElementById("submitOrderBtn");
const orderStatus = document.getElementById("orderStatus");
const copyOrderBtn = document.getElementById("copyOrderBtn");

function syncPackageCards(selectedValue) {
  pkgCards.forEach(card => {
    const isMatch = card.dataset.pkg === selectedValue;
    card.classList.toggle("selected", isMatch);
    card.querySelector(".pkg-select-btn").textContent = isMatch ? "تم الاختيار ✓" : "اختيار الباقة";
  });
}

pkgCards.forEach(card => {
  card.addEventListener("click", () => {
    packageSelect.value = card.dataset.pkg;
    syncPackageCards(card.dataset.pkg);
  });
});

packageSelect.addEventListener("change", () => syncPackageCards(packageSelect.value));

function buildOrderSummary() {
  const cName = document.getElementById("customerName").value.trim() || "غير محدد";
  const cPhone = document.getElementById("customerPhone").value.trim() || "غير محدد";
  const payMethod = document.getElementById("paymentMethod").value;
  const notes = document.getElementById("orderNotes").value.trim();
  const previewLink = buildLiveInviteUrl();

  return [
    "✦ طلب دعوة رقمية جديدة - منصة وِصال | WESAL ✦",
    `• اسم العميل: ${cName}`,
    `• رقم التواصل: ${cPhone}`,
    `• الباقة: ${packageSelect.value}`,
    `• وسيلة الدفع المفضلة: ${payMethod}`,
    "———— تفاصيل الدعوة ————",
    `• المناسبة: ${eventType.value}`,
    `• الأسماء: ${personName.value.trim() || "غير محدد"}`,
    `• الموعد: ${eventDate.value || "غير محدد"} (${formatArabicTime(eventTime.value) || "غير محدد"})`,
    `• المكان: ${eventPlace.value.trim() || "غير محدد"}`,
    eventMap.value.trim() ? `• رابط الخريطة: ${eventMap.value.trim()}` : "",
    `• الثيم: ${currentTheme} | الخط: ${fontChoice.value} | الختم: ${sealLetter.value || "و"} (${currentSealColor})`,
    `• الرسالة: ${eventMessage.value.trim() || "—"}`,
    notes ? `• ملاحظات إضافية: ${notes}` : "",
    `• رابط المعاينة المبدئي: ${previewLink}`
  ].filter(Boolean).join("\n");
}

orderForm.addEventListener("submit", async e => {
  e.preventDefault();
  const cName = document.getElementById("customerName").value.trim();
  const cPhone = document.getElementById("customerPhone").value.trim();
  const payMethod = document.getElementById("paymentMethod").value;
  const notes = document.getElementById("orderNotes").value.trim();
  const designPayload = getDesignPayload();

  submitOrderBtn.disabled = true;
  orderStatus.textContent = "جاري حفظ طلبك في النظام...";

  let savedToDb = false;
  if (typeof sb !== "undefined" && sb) {
    try {
      const { error } = await sb.from("orders").insert([{
        customer_name: cName,
        customer_phone: cPhone,
        package_name: packageSelect.value,
        payment_method: payMethod,
        event_type: designPayload.type,
        names: designPayload.names,
        event_date: designPayload.date,
        place: designPayload.place,
        notes: notes || null,
        design_data: designPayload,
        status: "جديد"
      }]);
      if (!error) savedToDb = true;
    } catch {}
  }

  submitOrderBtn.disabled = false;
  const text = buildOrderSummary();
  const waUrl = `https://wa.me/${OWNER_WHATSAPP}?text=${encodeURIComponent(text)}`;
  orderStatus.textContent = savedToDb
    ? "تم تسجيل طلبك في النظام بنجاح ✓ جاري تحويلك إلى واتساب..."
    : "تم تجهيز طلبك ✓ جاري تحويلك إلى واتساب...";

  window.open(waUrl, "_blank", "noopener");
});

copyOrderBtn.addEventListener("click", async () => {
  const text = buildOrderSummary();
  try {
    await navigator.clipboard.writeText(text);
    orderStatus.textContent = "تم نسخ تفاصيل الطلب بالكامل ✓ يمكنك لصقها وإرسالها الآن عبر واتساب.";
  } catch {
    const area = document.createElement("textarea");
    area.value = text;
    document.body.appendChild(area);
    area.select();
    document.execCommand("copy");
    area.remove();
    orderStatus.textContent = "تم نسخ تفاصيل الطلب بالكامل ✓";
  }
});

updateStudioPreview();
