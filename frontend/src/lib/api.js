export const CALENDLY_URL =
  import.meta.env.VITE_CALENDLY_URL || "https://calendly.com/loam-ai/discovery-call";
export const FOUNDER_EMAIL =
  import.meta.env.VITE_FOUNDER_EMAIL || "suhail@loam.ai";

const LEADS_KEY = "loam_leads";

export function saveLeadLocally(payload) {
  try {
    const existing = JSON.parse(localStorage.getItem(LEADS_KEY) || "[]");
    const entry = {
      ...payload,
      id:
        (typeof crypto !== "undefined" && crypto.randomUUID && crypto.randomUUID()) ||
        `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`,
      created_at: new Date().toISOString(),
    };
    existing.unshift(entry);
    localStorage.setItem(LEADS_KEY, JSON.stringify(existing.slice(0, 200)));
    return entry;
  } catch (err) {
    return { ...payload, created_at: new Date().toISOString() };
  }
}

export function getLocalLeads() {
  try {
    return JSON.parse(localStorage.getItem(LEADS_KEY) || "[]");
  } catch {
    return [];
  }
}
