(() => {
  "use strict";

  const get = id => document.getElementById(id);
  const views = [["directory", "search"], ["timeline", "tl-q"], ["signals", "dsc-q"], ["article", null]];
  function currentView() {
    return views.find(([name]) => {
      const view = get("view-" + name);
      return view && !view.hidden && view.getAttribute("aria-hidden") !== "true";
    });
  }

  const main = document.querySelector("main") || document.getElementById("app");
  if (main && !document.querySelector(".capy-skip-link, .skip-link, [data-skip-link]")) {
    if (!main.id && !document.getElementById("capy-main")) main.id = "capy-main";
    if (main.id) {
      const link = document.createElement("a");
      link.className = "capy-skip-link";
      link.href = "#" + encodeURIComponent(main.id);
      link.textContent = document.documentElement.lang.startsWith("en")
        ? "Skip to content" : "跳至主要内容";
      link.addEventListener("click", event => {
        const active = currentView();
        const target = active ? get("view-" + active[0]) : main;
        event.preventDefault();
        target.tabIndex = -1;
        target.focus();
        target.scrollIntoView({block: "start"});
      });
      document.body.prepend(link);
    }
  }

  const count = document.querySelector(
    "[data-result-count], #result-count, #results-count, #dir-count, .result-count"
  );
  if (count && !count.closest('[aria-live], [role="status"]')) {
    const status = document.createElement("span");
    status.className = "capy-live-status";
    status.setAttribute("role", "status");
    status.setAttribute("aria-live", "polite");
    document.body.append(status);
    let previous = count.textContent.trim();
    let timer;
    new MutationObserver(() => {
      clearTimeout(timer);
      timer = setTimeout(() => {
        const current = count.textContent.trim();
        if (current !== previous) status.textContent = current;
        previous = current;
      }, 300);
    }).observe(count, { childList: true, characterData: true, subtree: true });
  }

  document.addEventListener("keydown", (event) => {
    if (event.defaultPrevented || event.key !== "/" || event.isComposing ||
        event.keyCode === 229 || event.shiftKey || event.ctrlKey || event.metaKey || event.altKey) return;
    const target = event.composedPath?.()[0] || event.target;
    if (!target || target.isContentEditable ||
        /^(INPUT|TEXTAREA|SELECT)$/i.test(target.tagName || "")) return;

    const id = currentView()?.[1];
    const input = id && get(id);
    if (!input || input.disabled || input.readOnly || !input.getClientRects().length ||
        input.closest('[inert], [aria-hidden="true"]')) return;
    const style = getComputedStyle(input);
    if (style.visibility !== "visible" || style.opacity === "0") return;
    input.focus();
    if (document.activeElement === input) event.preventDefault();
  });
})();
