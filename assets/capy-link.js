(() => {
  "use strict";
  const byId = id => document.getElementById(id);
  const navigate = view => document.querySelector('[data-view-link="' + view + '"]')?.click();

  function consumeAction() {
    const url = new URL(location.href);
    const action = url.searchParams.get("action");
    if (!["search", "submit", "export", "login"].includes(action)) return;
    url.searchParams.delete("action");
    history.replaceState(history.state, "", url.pathname + url.search + url.hash);
    switch (action) {
      case "search":
        navigate("directory");
        byId("search")?.focus();
        break;
      case "submit":
        (byId("org-submit-open-cta") || byId("org-submit-open-foot"))?.click();
        break;
      case "export":
        byId("pfoot-export")?.click();
        break;
      case "login":
        byId("login-btn")?.click();
    }
  }

  function records(id, fields) {
    try {
      const {keys, rows} = JSON.parse(byId(id).textContent);
      const indices = fields.map(key => keys.indexOf(key));
      return rows.map(row => Object.fromEntries(fields.map((key, i) => [key, row[indices[i]]])));
    } catch {
      return [];
    }
  }

  const normalize = name => (name || "").trim().toLowerCase();
  const logoFile = path => (path || "").split("/").pop();

  function indexFirms() {
    const names = new Map();
    const logos = new Map();
    const queries = new Map();
    // Only use an alias or logo when it identifies a single directory record.
    function add(map, key, zh) {
      if (key) map.set(key, map.has(key) && map.get(key) !== zh ? null : zh);
    }
    for (const {zh, en, logo} of records("dir-records-json", ["zh", "en", "logo"])) {
      if (!zh) continue;
      add(names, normalize(zh), zh);
      add(names, normalize(en), zh);
      add(logos, logoFile(logo), zh);
    }
    const counts = new Map();
    for (const {firm, round, logo, offlist} of records("tl-deals-json", ["firm", "round", "logo", "offlist"])) {
      if (!firm || offlist) continue;
      const key = normalize(firm);
      const base = key.replace(/\s*[(（][^()（）]*[)）]$/, "");
      const zh = names.get(key) || names.get(base) || logos.get(logoFile(logo));
      if (!zh) continue;
      add(names, key, zh);
      const acq = /收购/.test(round || "");
      // setQuery accepts one string. Prefer investments, then the spelling
      // with the most matching deals (e.g. Coatue Management over 寇图资本).
      const id = (acq ? "acq:" : "inv:") + firm;
      const count = (counts.get(id) || 0) + 1;
      counts.set(id, count);
      const old = queries.get(zh);
      if (!old || (old.acq && !acq) || (old.acq === acq && count > old.count)) {
        queries.set(zh, {firm, acq, count});
      }
    }
    return {names, queries};
  }

  function showDeals({firm, acq}) {
    navigate("timeline");
    if (!window.__tl?.setQuery) return;
    const mode = byId(acq ? "tl-mode-acq" : "tl-mode-inv");
    mode?.click();
    document.querySelector("#tl-month-chip .tl-mc-x")?.click();
    document.querySelector('#tl-chips [data-region="all"]')?.click();
    const cat = byId("tl-cat");
    if (cat && cat.value !== "all") {
      cat.value = "all";
      cat.dispatchEvent(new Event("change", {bubbles: true}));
      cat._cdRefresh?.();
    }
    window.__tl.setQuery(firm);
    // The existing search guesses mode by substring. A shorter investment
    // name can override an exact acquisition match and switching clears q.
    if (mode?.getAttribute("aria-pressed") === "false") {
      mode.click();
      const input = byId("tl-q");
      if (input) {
        input.value = firm;
        input.dispatchEvent(new Event("input", {bubbles: true}));
      }
    }
  }

  function observe(node, render) {
    if (!node) return;
    render();
    if (window.MutationObserver) {
      new MutationObserver(render).observe(node, {childList: true, subtree: true});
    }
  }

  function start() {
    const list = byId("list");
    const rows = byId("tl-rows");
    if (!list && !rows) return;
    consumeAction();
    const {names, queries} = indexFirms();
    const labels = {
      zh: ["在时间线查看相关出手 →", "在名录中查看"],
      en: ["View related deals →", "View in directory"],
      ja: ["関連する取引を見る →", "名簿で見る"],
      pt: ["Ver operações relacionadas →", "Ver no diretório"],
      ko: ["관련 거래 보기 →", "목록에서 보기"]
    };
    const label = () => labels[document.documentElement.lang.split("-")[0]] || labels.zh;
    observe(list, () => {
      for (const body of list.querySelectorAll(".record[data-firm] .record-deals .portfolio-body")) {
        if (body.querySelector(".capy-show-deals")) continue;
        const card = body.closest(".record[data-firm]");
        const query = queries.get(names.get(normalize(card?.dataset.firm)));
        if (!query) continue;
        const button = document.createElement("button");
        button.type = "button";
        button.className = "capy-show-deals";
        button.textContent = label()[0];
        button.addEventListener("click", () => showDeals(query));
        body.appendChild(button);
      }
    });

    if (!rows) return;
    function resolve(cell) {
      const row = cell?.closest("tr[data-firm]");
      if (!row || row.hasAttribute("data-offlist") || row.classList.contains("tl-grouped-row")) return;
      return names.get(normalize(row.dataset.firm));
    }
    observe(rows, () => {
      for (const cell of rows.querySelectorAll('td[data-k="firm"] .tl-firm')) {
        const zh = resolve(cell);
        if (!zh) continue;
        cell.tabIndex = 0;
        cell.setAttribute("role", "link");
        cell.setAttribute("aria-label", label()[1] + " " + zh);
      }
    });
    function visit(event) {
      if (event.defaultPrevented || event.target.closest?.(".tl-firm-chip, a, button")) return;
      const zh = resolve(event.target.closest?.('td[data-k="firm"]'));
      if (!zh || typeof window.__dirGotoFirm !== "function") return;
      event.preventDefault();
      navigate("directory");
      byId("ac-clear")?.click();
      window.__dirGotoFirm(zh);
    }
    rows.addEventListener("click", visit);
    rows.addEventListener("keydown", event => {
      if (event.key === "Enter" || event.key === " ") visit(event);
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", start, {once: true});
  } else {
    start();
  }
})();
