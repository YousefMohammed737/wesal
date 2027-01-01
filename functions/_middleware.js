const SUPABASE_URL = "https://blsgalyxhucdzarombdj.supabase.co";
const SUPABASE_KEY = "sb_publishable_j3cpqFjcuWCFbpFd0oeKOQ_EWeAAd8Q";

const OCC_ICONS = {
  "دعوة زفاف": "💍",
  "دعوة خطوبة": "💐",
  "حفل تخرج": "🎓",
  "عيد ميلاد": "🎂",
  "مولود جديد": "👶",
  "منزل جديد": "🏡",
  "مناسبة عائلية": "✨",
  "إهداء صداقة": "🤝",
  "رسالة شكر": "💌",
  "دعوة خاصة": "✦"
};

function fmtDateAr(d) {
  if (!d) return "";
  try {
    const dt = new Date(d + "T00:00:00Z");
    if (isNaN(dt)) return d;
    return new Intl.DateTimeFormat("ar-EG", {
      weekday: "long", day: "numeric", month: "long", year: "numeric", timeZone: "UTC"
    }).format(dt);
  } catch { return d; }
}

function fmtHijriAr(d) {
  if (!d) return "";
  try {
    const dt = new Date(d + "T00:00:00Z");
    if (isNaN(dt)) return "";
    const txt = new Intl.DateTimeFormat("ar-SA-u-ca-islamic-umalqura", {
      day: "numeric", month: "long", year: "numeric", timeZone: "UTC"
    }).format(dt);
    return txt ? (txt.includes("هـ") ? txt : `${txt} هـ`) : "";
  } catch { return ""; }
}

function fmtTimeAr(t) {
  if (!t) return "";
  const [hStr, m = "00"] = String(t).split(":");
  const h = parseInt(hStr, 10);
  if (isNaN(h)) return t;
  return `${h % 12 || 12}:${m} ${h >= 12 ? "مساءً" : "صباحاً"}`;
}

function escAttr(s) {
  return String(s || "").replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

export async function onRequest(context) {
  const url = new URL(context.request.url);
  if (url.pathname !== "/invite.html" && url.pathname !== "/invite") return context.next();
  const response = await context.next();
  const ctype = response.headers.get("content-type") || "";
  if (!response.ok || !ctype.includes("text/html")) return response;

  const slug = (url.searchParams.get("id") || "ahmed-noor").trim().toLowerCase();
  if (!slug || !/^[a-z0-9_-]{1,80}$/.test(slug)) return response;

  let inv = null;
  try {
    const apiUrl = `${SUPABASE_URL}/rest/v1/invitations?slug=eq.${encodeURIComponent(slug)}&select=event_type,names,event_date,event_time,place,address_line,host_right,host_left,photo_url,venue_image_url&limit=1`;
    const res = await fetch(apiUrl, { headers: { apikey: SUPABASE_KEY, Authorization: `Bearer ${SUPABASE_KEY}`, Accept: "application/json" } });
    if (res.ok) { const rows = await res.json(); if (Array.isArray(rows) && rows.length) inv = rows[0]; }
  } catch {}
  if (!inv) return response;

  const evType = inv.event_type || "دعوة خاصة";
  const icon = OCC_ICONS[evType] || "✦";
  const title = `${icon} ${evType} · ${inv.names || "وِصال"}`;
  const isGift = evType === "إهداء صداقة" || evType === "رسالة شكر";
  const parts = isGift
    ? [inv.host_right ? `من ${inv.host_right}` : "", inv.host_left, inv.place].filter(Boolean)
    : [fmtDateAr(inv.event_date), fmtHijriAr(inv.event_date), fmtTimeAr(inv.event_time), inv.place, inv.address_line].filter(Boolean);
  const tail = isGift ? "اضغط لفتح رسالتك الخاصة والرد عليها" : "اضغط لفتح دعوتك وتأكيد الحضور";
  const desc = (parts.length ? parts.join(" · ") + " — " : "") + tail;
  const imgUrl = [inv.photo_url, inv.venue_image_url].find(u => typeof u === "string" && /^https?:\/\//i.test(u)) || "";

  const metaTags = [
    `<meta property="og:type" content="website">`,
    `<meta property="og:site_name" content="وِصال | WESAL">`,
    `<meta property="og:url" content="${escAttr(url.toString())}">`,
    `<meta property="og:title" content="${escAttr(title)}">`,
    `<meta property="og:description" content="${escAttr(desc)}">`,
    `<meta name="description" content="${escAttr(desc)}">`,
    `<meta name="twitter:card" content="${imgUrl ? "summary_large_image" : "summary"}">`,
    `<meta name="twitter:title" content="${escAttr(title)}">`,
    `<meta name="twitter:description" content="${escAttr(desc)}">`,
    imgUrl ? `<meta property="og:image" content="${escAttr(imgUrl)}">` : "",
    imgUrl ? `<meta name="twitter:image" content="${escAttr(imgUrl)}">` : ""
  ].filter(Boolean).join("\n  ");

  return new HTMLRewriter()
    .on("title", { element(el) { el.setInnerContent(title); } })
    .on('meta[property^="og:"], meta[name^="twitter:"], meta[name="description"]', { element(el) { el.remove(); } })
    .on("head", { element(el) { el.append("\n  " + metaTags + "\n", { html: true }); } })
    .transform(response);
}
