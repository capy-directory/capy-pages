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

  // Hero layout polish: single quiet inline utility row + concise idle placeholder rotation
  const heroInner = document.querySelector("section.hero > div:not(.hero-river)");
  if (heroInner && !heroInner.querySelector(".hero-util-row")) {
    const skillEl = heroInner.querySelector(".hero-skill");
    const dirLink = heroInner.querySelector(".hero-dirlink");
    if (skillEl && dirLink) {
      const utilRow = document.createElement("div");
      utilRow.className = "hero-util-row";
      const sep = document.createElement("span");
      sep.className = "hero-util-sep";
      sep.setAttribute("aria-hidden", "true");
      sep.textContent = "|";
      heroInner.insertBefore(utilRow, skillEl);
      utilRow.append(skillEl, sep, dirLink);
    }

    const askInput = get("hero-ask-input");
    const askWrap = askInput && askInput.closest(".hero-search");
    const reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (askInput && askWrap) {
      const PH = {
        zh: [
          "帮我找投 AI 算力与硬件的机构…",
          "哪些深合区机构有公开邮箱？",
          "红杉和 a16z 最近合投了谁？",
          "找投机器人的活跃美元基金…"
        ],
        en: [
          "Active AI infrastructure investors...",
          "Funds with direct public emails...",
          "Sequoia & a16z recent co-deals...",
          "Active robotics & AI seed funds..."
        ]
      };
      const stripPrefix = () => {
        if (askInput.value.trim()) return;
        const lang = (document.documentElement.lang || "zh").toLowerCase().startsWith("en") ? "en" : "zh";
        const cur = askInput.placeholder || "";
        if (/^(问\s*Capy|Ask\s*Capy)\s*[:：,，]/i.test(cur)) {
          askInput.placeholder = PH[lang][0];
        }
      };
      stripPrefix();
      if (typeof MutationObserver === "function") {
        new MutationObserver(stripPrefix)
          .observe(askInput, { attributes: true, attributeFilter: ["placeholder"] });
        new MutationObserver(() => setTimeout(stripPrefix, 20))
          .observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
      }
      if (!reduced) {
        let phIdx = 0;
        setInterval(() => {
          if (document.hidden || document.activeElement === askInput || askInput.value.trim()) return;
          const lang = (document.documentElement.lang || "zh").toLowerCase().startsWith("en") ? "en" : "zh";
          const list = PH[lang];
          phIdx = (phIdx + 1) % list.length;
          askWrap.classList.add("ph-swap");
          setTimeout(() => {
            if (document.activeElement !== askInput && !askInput.value.trim()) {
              askInput.placeholder = list[phIdx];
            }
            askWrap.classList.remove("ph-swap");
          }, 300);
        }, 4200);
      }
    }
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
