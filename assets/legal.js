(() => {
  const root = document.documentElement;
  const labels = Array.from(document.querySelectorAll("[data-en]"), el => [el, el.textContent]);
  const pages = document.querySelectorAll("main article");
  function language(en) {
    root.lang = en ? "en" : "zh-Hans";
    pages.forEach(page => { page.hidden = page.lang !== root.lang; });
    labels.forEach(([el, zh]) => { el.textContent = en ? el.dataset.en : zh; });
    document.title = document.querySelector("article:not([hidden]) h1").textContent + " · Capy";
  }
  try { language(localStorage.getItem("siteLang") === "en"); } catch {}
  document.getElementById("lang-toggle").addEventListener("click", () => {
    language(root.lang !== "en");
    try { localStorage.setItem("siteLang", root.lang === "en" ? "en" : "zh"); } catch {}
  });
  document.getElementById("theme-toggle").addEventListener("click", () => {
    root.dataset.theme = root.dataset.theme === "dark" ? "light" : "dark";
    try { localStorage.setItem("siteTheme", root.dataset.theme); } catch {}
  });
})();
