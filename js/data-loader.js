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
