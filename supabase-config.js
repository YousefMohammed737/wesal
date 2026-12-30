const WESAL_CONFIG = {
  SUPABASE_URL: "https://blsgalyxhucdzarombdj.supabase.co",
  SUPABASE_KEY: "sb_publishable_j3cpqFjcuWCFbpFd0oeKOQ_EWeAAd8Q",
  STORAGE_BUCKET: "wesal-media",
  OWNER_WHATSAPP: "970595933780"
};
const sb = (window.supabase && typeof window.supabase.createClient === "function")
  ? window.supabase.createClient(WESAL_CONFIG.SUPABASE_URL, WESAL_CONFIG.SUPABASE_KEY)
  : null;
function wesalSafeName(orig, fb) {
  const p = String(orig || "").split(".");
  const ext = (p.length > 1 ? p.pop().toLowerCase().replace(/[^a-z0-9]/g, "") : "") || fb || "bin";
  return `${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${ext}`;
}
