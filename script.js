const FB_CFG = {
  SUPABASE_URL: "https://blsgalyxhucdzarombdj.supabase.co",
  SUPABASE_KEY: "sb_publishable_j3cpqFjcuWCFbpFd0oeKOQ_EWeAAd8Q",
  STORAGE_BUCKET: "wesal-media"
};
const CFG = (typeof WESAL_CONFIG !== "undefined" && WESAL_CONFIG) ? WESAL_CONFIG : FB_CFG;
const db = (typeof sb !== "undefined" && sb) ? sb : (window.supabase ? window.supabase.createClient(CFG.SUPABASE_URL, CFG.SUPABASE_KEY) : null);

const mt = document.getElementById("menuToggle"), nl = document.getElementById("navLinks");
if (mt && nl) { mt.onclick = () => nl.classList.toggle("show"); nl.querySelectorAll("a").forEach(a => a.onclick = () => nl.classList.remove("show")); }

try {
  const tk = localStorage.getItem("wesal_chat_token");
  if (tk && tk.length >= 16) {
    const cu = `./chat.html?token=${encodeURIComponent(tk)}`;
    const navC = document.getElementById("navChatLink"), flC = document.getElementById("floatChatBtn");
    if (navC) navC.href = cu;
    if (flC) { flC.href = cu; flC.querySelector("span").textContent = "متابعة محادثتي"; }
  }
} catch {}

const mStage = document.getElementById("mockStage"), hEnv = document.getElementById("heroEnv"), cMock = document.getElementById("closeMockBtn");
if (hEnv && mStage) {
  const openE = () => { hEnv.classList.add("opening"); setTimeout(() => mStage.classList.add("open"), 400); };
  hEnv.onclick = openE;
  hEnv.onkeydown = e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openE(); } };
}
if (cMock) cMock.onclick = () => { mStage.classList.remove("open"); hEnv.classList.remove("opening"); };

const fallbackTpls = [
  { id: "std-ivory", title: "الكلاسيكي العاجي", category: "wedding", tier: "basic", price_usd: 15, theme_key: "ivory" },
  { id: "std-bg", title: "الأسود والذهبي", category: "wedding", tier: "basic", price_usd: 15, theme_key: "black-gold" },
  { id: "std-bronze", title: "العاجي والبرونزي", category: "wedding", tier: "basic", price_usd: 15, theme_key: "bronze" },
  { id: "std-champ", title: "شامبانيا ناعمة", category: "engagement", tier: "basic", price_usd: 15, theme_key: "champagne" },
  { id: "std-navy", title: "تخرج كحلي فاخر", category: "graduation", tier: "basic", price_usd: 15, theme_key: "navy-gold" },
  { id: "std-rose", title: "إشراقة وردية", category: "birthday", tier: "basic", price_usd: 15, theme_key: "rose-gold" }
];
const catMap = { wedding: "زفاف", engagement: "خطوبة", graduation: "تخرج", birthday: "عيد ميلاد", family: "مناسبات" };
let tpls = [], activeCat = "all", pickedTpl = null;
const esc = s => String(s || "").replace(/[&<>"']/g, m => ({ "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;" }[m]));

function renderTpls() {
  const g = document.getElementById("templatesGrid"), em = document.getElementById("templatesEmpty");
  if (!g) return;
  const items = tpls.filter(t => (!t.tier || t.tier === "basic") && Number(t.price_usd || 15) <= 15 && (activeCat === "all" || t.category === activeCat));
  if (!items.length) { g.innerHTML = ""; if (em) em.hidden = false; return; }
  if (em) em.hidden = true;
  g.innerHTML = items.map(t => {
    const cls = "tpl-theme-" + String(t.theme_key || "black-gold").replace(/[^a-z0-9-]/gi, "");
    const sel = pickedTpl && pickedTpl.id === t.id;
    const img = t.cover_url && /^https?:\/\//i.test(t.cover_url);
    return `<article class="tpl-card ${sel ? "selected" : ""}">
      <div class="tpl-cover ${cls}"><span class="tpl-price-tag">$${Number(t.price_usd || 15)}</span>
      ${img ? `<img src="${esc(t.cover_url)}" alt="${esc(t.title)}" loading="lazy">` : `<span style="font-size:10px;letter-spacing:2.5px;opacity:.75;">WESAL</span><strong style="font-family:'Aref Ruqaa',serif;font-size:25px;">${esc(t.title)}</strong><span style="font-size:12px;opacity:.85;">${esc(catMap[t.category] || "دعوة")}</span>`}
      </div>
      <div class="tpl-body"><div><h3>${esc(t.title)}</h3><p>${esc(catMap[t.category] || "دعوة")} · $15</p></div>
      <button type="button" class="btn-ghost-sm" data-pick="${esc(t.id)}">${sel ? "مختار ✓" : "اختيار"}</button></div></article>`;
  }).join("");
  g.querySelectorAll("[data-pick]").forEach(b => b.onclick = () => {
    const f = tpls.find(x => String(x.id) === b.dataset.pick); if (!f) return;
    pickedTpl = f;
    document.getElementById("selectedTplName").textContent = `${f.title} ($${Number(f.price_usd || 15)})`;
    document.getElementById("selectedTplBanner").hidden = false;
    selectPkg("الباقة الأساسية ($15)");
    renderTpls();
    document.getElementById("order").scrollIntoView({ behavior: "smooth" });
  });
}

async function loadTpls() {
  if (db) {
    try {
      const { data, error } = await db.from("templates").select("id,title,category,tier,price_usd,theme_key,cover_url,sort_order")
        .eq("is_public", true).eq("tier", "basic").order("sort_order", { ascending: true }).order("created_at", { ascending: false });
      if (!error && data && data.length) { tpls = data; renderTpls(); return; }
    } catch {}
  }
  tpls = fallbackTpls; renderTpls();
}

document.querySelectorAll("#filterPills .filter-btn").forEach(b => b.onclick = () => {
  document.querySelectorAll("#filterPills .filter-btn").forEach(x => x.classList.remove("active"));
  b.classList.add("active"); activeCat = b.dataset.filter; renderTpls();
});
const clr = document.getElementById("clearTplBtn");
if (clr) clr.onclick = () => { pickedTpl = null; document.getElementById("selectedTplBanner").hidden = true; renderTpls(); };

const pCards = document.querySelectorAll("#packagesGrid .pkg-card"), pSel = document.getElementById("packageSelect");
function selectPkg(v) {
  if (pSel) pSel.value = v;
  pCards.forEach(c => {
    const m = c.dataset.pkg === v; c.classList.toggle("selected", m);
    const bt = c.querySelector("button"); if (bt) { bt.className = m ? "btn btn-gold" : "btn btn-outline"; bt.textContent = m ? "تم الاختيار ✓" : "اختيار الباقة"; }
  });
}
pCards.forEach(c => c.onclick = () => selectPkg(c.dataset.pkg));
if (pSel) pSel.onchange = () => selectPkg(pSel.value);

const oForm = document.getElementById("orderForm"), oSt = document.getElementById("orderStatus"), oBtn = document.getElementById("submitOrderBtn");
if (oForm) oForm.onsubmit = async e => {
  e.preventDefault();
  if (!db) { oSt.classList.add("err"); oSt.textContent = "تعذر الاتصال بقاعدة البيانات."; return; }
  oBtn.disabled = true; oSt.classList.remove("err"); oSt.textContent = "جاري إنشاء طلبك وغرفة المحادثة...";
  try {
    const { data, error } = await db.rpc("submit_wesal_order", {
      p_customer_name: document.getElementById("customerName").value.trim(),
      p_customer_phone: document.getElementById("customerPhone").value.trim(),
      p_package_name: pSel.value,
      p_payment_method: document.getElementById("paymentMethod").value,
      p_event_type: document.getElementById("eventType").value,
      p_names: document.getElementById("eventNames").value.trim(),
      p_event_date: document.getElementById("eventDate").value || null,
      p_place: document.getElementById("eventPlace").value.trim() || null,
      p_notes: (pickedTpl ? `التصميم المختار: ${pickedTpl.title}\n` : "") + document.getElementById("orderNotes").value.trim(),
      p_design_data: { template_id: pickedTpl ? pickedTpl.id : null, template_title: pickedTpl ? pickedTpl.title : null }
    });
    if (error || !data || !data.chat_token) throw new Error(error ? error.message : "تأكد من تشغيل كود SQL في Supabase.");
    try { localStorage.setItem("wesal_chat_token", data.chat_token); } catch {}
    window.location.href = `./chat.html?token=${encodeURIComponent(data.chat_token)}`;
  } catch (err) {
    oBtn.disabled = false; oSt.classList.add("err"); oSt.textContent = "خطأ: " + (err.message || "حاول لاحقاً");
  }
};
loadTpls();
