# Capy Main Site (`capy.top`) Mobile (`<= 768px` / `390px`) Polish Spec

## Scope & Strict Guardrails
- **Target Repo**: `D:\开发项目\capy\capy-pages`
- **STRICT DESKTOP PRESERVATION**: ALL visual/layout additions MUST live inside `@media (max-width: 768px)` / `@media (max-width: 640px)` rules in `assets/ux-enhance.css` (and ONLY touch `index.html` + `space/index.html` identically to bump the `?v=` query on `ux-enhance.css` and `sw.js` cache version to `v23`). **ZERO changes to desktop (`>= 1024px`) layout, ZERO changes to embedded JSON data, ZERO changes to blog `<article>` bodies!**
- **Hard Parity Contracts**:
  - `index.html` and `space/index.html` MUST remain 100% byte-identical.
  - `python scripts/verify_site.py` (and `python -m unittest` if test suite exists) MUST pass 100%.
  - Zero regressions to `#directory`, `#timeline`, `#signals`, `#article-*` hash routing, `window.__dirGotoFirm`, `window.__tl.setQuery`, or Ask Capy search.

## 6 Mobile Issues Diagnosed on Live `390px` & Exact Fixes
1. **Kill the `422px` Horizontal Overflow (Clips Top-Right `登录` Button)**:
   - Root causes diagnosed on live `390px`: `.region-tabs` extending to `624px`, uncontained `<strong>` elements (`407px–582px`) inside cards/bars, and `400px` `<img>`.
   - Fix (`<= 768px`):
     - Enforce `html, body { overflow-x: clip; max-width: 100vw; }`
     - Constrain `.site-nav`, `.nav-inner`, `.nav-pages` to `max-width: 100%; box-sizing: border-box;` so `登录` button NEVER clips on the right edge.
     - Constrain `.region-tabs` into a clean horizontal scroll container (`max-width: 100%; overflow-x: auto; -webkit-overflow-scrolling: touch; scrollbar-width: none; flex-wrap: nowrap;`).
     - Constrain overflowing `img`, cards, and flex children (`max-width: 100%; min-width: 0; overflow-wrap: break-word;`).
2. **Fix `#view-signals` Top Clearance & Left-Edge Ticker Clipping**:
   - Currently the 2-row sticky mobile header overlaps `● 最新出手`, and the horizontal deal ticker cards clip `NVIDIA -> Hiverge` & `未披露` on the left.
   - Fix (`<= 768px`):
     - Add proper top padding on `#view-signals .dsc-root` / first section below the sticky 2-row mobile header so `● 最新出手` sits cleanly with comfortable breathing space.
     - Fix horizontal padding & scroll alignment on the `#view-signals` latest-deals strip (`padding-inline: 16px; scroll-padding-inline: 16px; margin-inline: 0;`) so the first card NEVER clips on the left!
3. **Reposition Floating `#assistant-fab` on Mobile (`<= 768px`)**:
   - Currently `#assistant-fab` floats at vertical center (`top: 50%`), covering sector pills, sparkline charts, and Mistral AI rows!
   - Fix (`<= 768px`): anchor cleanly at bottom-right (`top: auto; bottom: calc(18px + env(safe-area-inset-bottom, 0px)); right: 14px; transform: none;`) with compact `48×48px` sizing and soft shadow so it NEVER obscures main reading/chart areas.
4. **Fix Relationship Graph Controls Overlapping Search Input on Mobile**:
   - Currently `- 85% + ↺` zoom bar overlaps `搜索项目或机构...` inside the bubble graph panel.
   - Fix (`<= 640px`): stack/separate the graph toolbar cleanly (`position: static` or clean flex column/row with `gap: 10px`) so the zoom controls and search input NEVER overlap!
5. **Convert Multi-Row Pill Walls into Sleek Single-Row Swipe Rails on Mobile (`<= 640px`)**:
   - Home pulse sector pills (currently 6 stacked rows!), `#view-timeline` region filter chips, and `#view-signals` sector/region filter rows: turn into clean horizontal swipeable single rows (`display: flex; flex-wrap: nowrap; overflow-x: auto; -webkit-overflow-scrolling: touch; scrollbar-width: none; gap: 8px; padding-bottom: 4px;`) with `flex: 0 0 auto` chips — reclaiming ~240px of mobile viewport and giving native app fluidity!
6. **General Mobile Touch, Typography & Card Rhythm Polish (`<= 768px`)**:
   - Refine mobile Hero vertical padding, search pill height/padding, `SKILL.md` line sizing, directory/timeline/signals card spacing, and `>= 44px` comfortable touch targets without breaking visual balance.
