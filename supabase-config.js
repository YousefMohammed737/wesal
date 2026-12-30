// إعدادات الربط مع قاعدة بيانات Supabase - منصة وِصال | WESAL
const WESAL_CONFIG = {
  SUPABASE_URL: "https://blsgalyxhucdzarombdj.supabase.co",
  SUPABASE_KEY: "sb_publishable_j3cpqFjcuWCFbpFd0oeKOQ_EWeAAd8Q",
  OWNER_WHATSAPP: "970595933780"
};

function getSupabaseClient() {
  if (window.supabase && typeof window.supabase.createClient === "function") {
    return window.supabase.createClient(WESAL_CONFIG.SUPABASE_URL, WESAL_CONFIG.SUPABASE_KEY);
  }
  return null;
}

const sb = getSupabaseClient();
