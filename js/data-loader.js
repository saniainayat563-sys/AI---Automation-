/* ============================================================
   DATA LOADER
   Tries to fetch the real JSON deliverable first (works when the
   project is served over http/https, e.g. VS Code Live Server).
   If fetch fails — which happens when a page is opened directly
   from disk via file:// and the browser blocks XHR to local files —
   it falls back to the in-memory copy shipped in data/*-data.js.
   This keeps the app fully functional with a plain double-click,
   while still shipping the required standalone .json files.
   ============================================================ */

(function () {
  const LEAD_STORAGE_KEY = 'tijarat-ai-leads';

  function getStoredLeads() {
    try {
      const raw = window.localStorage.getItem(LEAD_STORAGE_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [];
    } catch (error) {
      console.warn('[data-loader] Could not read stored leads.', error);
      return [];
    }
  }

  function saveLeads(leads) {
    window.localStorage.setItem(LEAD_STORAGE_KEY, JSON.stringify(leads));
    window.dispatchEvent(new CustomEvent('tijarat:leads-updated', { detail: leads }));
  }

  function mergeLeads(baseLeads = []) {
    const storedLeads = getStoredLeads();
    const merged = [...baseLeads];
    const seen = new Set(merged.map((lead) => lead.id));
    storedLeads.forEach((lead) => {
      if (!seen.has(lead.id)) {
        merged.push(lead);
        seen.add(lead.id);
      }
    });
    return merged;
  }

  window.tijaratStore = {
    LEAD_STORAGE_KEY,
    getStoredLeads,
    saveLeads,
    mergeLeads,
  };
})();

async function loadData(jsonPath, fallbackGlobal) {
  try {
    const res = await fetch(jsonPath);
    if (!res.ok) throw new Error('Network response was not ok');
    return await res.json();
  } catch (err) {
    if (window[fallbackGlobal]) {
      console.info(`[data-loader] Using bundled fallback data for ${jsonPath} (fetch blocked under file://).`);
      return window[fallbackGlobal];
    }
    console.error(`[data-loader] Could not load ${jsonPath} and no fallback was found.`, err);
    return null;
  }
}
