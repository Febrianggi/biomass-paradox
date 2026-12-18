(() => {
  const base = new URL("./data/", document.currentScript.src);
  let pending;
  function fallback() {
    return new Promise((resolve, reject) => {
      const script = document.createElement("script");
      script.src = new URL("dashboard_data.js", base);
      script.onload = () => window.__SDG_DASHBOARD_DATA__ ? resolve(window.__SDG_DASHBOARD_DATA__) : reject(new Error("Missing dashboard data"));
      script.onerror = () => reject(new Error("Cannot load dashboard data"));
      document.head.append(script);
    });
  }
  async function load() {
    if (location.protocol === "file:") return fallback();
    try {
      const response = await fetch(new URL("dashboard_data.json", base));
      if (!response.ok) throw new Error(String(response.status));
      return await response.json();
    } catch {
      return fallback();
    }
  }
  window.loadDashboardData = () => pending ??= load().catch(error => {
    pending = undefined;
    throw error;
  });
})();
