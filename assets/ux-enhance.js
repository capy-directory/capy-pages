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

  // Silicon Valley Hero: live telemetry eyebrow + single quiet utility row + monochrome institutional proof bar
  const heroInner = document.querySelector("section.hero > div:not(.hero-river)");
  const pageTitle = get("page-title");
  if (heroInner && pageTitle && !heroInner.querySelector(".hero-eyebrow")) {
    const eyebrow = document.createElement("div");
    eyebrow.className = "hero-eyebrow";
    const dot = document.createElement("span");
    dot.className = "hero-eyebrow-dot";
    dot.setAttribute("aria-hidden", "true");
    const txt = document.createElement("span");
    const updateEyebrow = () => {
      const deals = window.__tl && Array.isArray(window.__tl.deals) ? window.__tl.deals.length : 2800;
      const lang = (document.documentElement.lang || "zh").toLowerCase();
      txt.textContent = lang.startsWith("en")
        ? `1,346 ACTIVE FIRMS · ${deals.toLocaleString()} PUBLIC DEALS · 688 DIRECT EMAILS`
        : `1,346 家活跃机构 · ${deals.toLocaleString()} 条公开出手 · 688 个公开邮箱`;
    };
    updateEyebrow();
    eyebrow.append(dot, txt);
    heroInner.insertBefore(eyebrow, pageTitle);
    if (typeof MutationObserver === "function") {
      new MutationObserver(updateEyebrow).observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
    }
    setTimeout(updateEyebrow, 600);

    // De-stack .hero-skill and .hero-dirlink into one clean quiet inline utility row (preserving all event listeners & data-i18n nodes)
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

    const proof = document.createElement("div");
    proof.className = "hero-proof";
    proof.setAttribute("aria-hidden", "true");
    proof.innerHTML =
      '<span class="hero-proof-label">INDEXED</span>' +
      '<span>SEQUOIA</span><span>A16Z</span><span>BENCHMARK</span><span>FOUNDERS FUND</span>' +
      '<span>LIGHTSPEED</span><span>NVIDIA</span><span>COATUE</span><span>INDEX</span><span>HILLHOUSE</span>';
    heroInner.append(proof);

    // Subtle Lovable/Replit idle placeholder rotation on #hero-ask-input (pauses on focus/input, honors reduced-motion & language)
    const askInput = get("hero-ask-input");
    const askWrap = askInput && askInput.closest(".hero-search");
    const reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (askInput && askWrap && !reduced) {
      const PH = {
        zh: [
          "问 Capy：帮我找最近投过 AI 算力与基础设施的机构…",
          "问 Capy：哪些深合区 / 澳门机构有公开联系邮箱？",
          "问 Capy：红杉美国和 a16z 最近共同出手了哪些项目？",
          "问 Capy：找投过具身智能和机器人的活跃美元基金…"
        ],
        en: [
          "Ask Capy: Which funds backed AI infrastructure rounds recently?",
          "Ask Capy: Find Hengqin & Macau investors with direct public emails…",
          "Ask Capy: Which startups did Sequoia & a16z co-invest in?",
          "Ask Capy: Active robotics & embodied AI investors in 2026…"
        ]
      };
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
        }, 320);
      }, 4200);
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
