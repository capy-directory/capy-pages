# Capy.top 主站 V2.3 — 刷新置顶修复、搜索框纯净提问与移动端 Hero 排版/横幅高级感重构规格（Stage 2 评审定稿）

## 定稿说明（已吸收全部 3 项 P0 与 P1 评审修正）
1. **防 iOS Safari 聚焦缩放**：保留 `#hero-ask-input { font-size: 16px; }`，仅将 `#hero-ask-input::placeholder` 调至 `14.5px`，确保 390px 占位符完整显示且点击输入框不触发自动放大。
2. **锁定移动端横幅构图**：在 `@media (max-width: 768px)` 中禁用 `heroDrift` 动画与视差位移（`section.hero::after, html.theme-switching section.hero::after { animation: none !important; transform: none !important; }`），确保 `background-size: auto 256px; background-position: 73% 100%;` 稳定生效。
3. **标题优先级与中文字距精调**：使用 `section.hero h1#page-title` 覆盖 `ux-enhance.css:140` 含 ID 的高优先级字距规则，清除父级 `h1` 原有文字渐变避免叠色；移动端保留 44px 按钮热区、搜索框无白边与橙色焦点环，并在浅色模式下将底边向 `var(--bg)` 的过渡压至 `.hero-dirlink` 下方，确保底部链接对比度充足。

---

## 一、彻底修复刷新自动跳转选地区 Bug（`_split/app-main.final222-r5.js` `parts[7]`）
1. **改造 `centerRegionTab(instant)` 为纯横向滚动（绝不触发页面纵向滚动）**：
   ```js
   function centerRegionTab(instant) {
     requestAnimationFrame(() => {
       const strip = document.querySelector(".region-tabs"),
             btn = strip && strip.querySelector('.region-tab[aria-selected="true"]');
       if (!btn || strip.scrollWidth <= strip.clientWidth) return;
       const left = Math.max(0, Math.min(strip.scrollWidth - strip.clientWidth, btn.offsetLeft - (strip.clientWidth - btn.offsetWidth) / 2));
       const reduced = instant || (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
       try {
         if (!reduced && typeof strip.scrollTo === "function") strip.scrollTo({ left, behavior: "smooth" });
         else strip.scrollLeft = left;
       } catch (e) {
         strip.scrollLeft = left;
       }
     });
   }
   ```
   - 交互切换地区调用 `centerRegionTab(!1)`（平滑横向居中），首次加载对齐调用 `centerRegionTab(!0)`（瞬时横向定位），永不改变 `window.scrollY`。
2. **移除 `alignInitialRegion()` 中的纵向 `scrollIntoView`**：
   - 删除 `tabStrip.closest(".region-switcher").scrollIntoView({ behavior: "instant", block: "start" })`，并保护 `document.fonts && document.fonts.ready` 缺失场景：
     ```js
     const alignInitialRegion = () => {
       const run = () => {
         if (location.hash.slice(1).toLowerCase() !== initialRegion || activeRegion !== initialRegion) return;
         centerRegionTab(!0);
         syncRegionEnd();
       };
       if (document.fonts && document.fonts.ready) document.fonts.ready.then(run);
       else run();
     };
     ```
   - 保留独立深链行为（`?firm`、`?deal`、`?tlq`、`?admin=1`、`#assistant`、`#directory`、`#hot-cards` 等不受影响）。

---

## 二、Hero 搜索框去掉「问问 Capy：」前缀，直接显示问题（五语 + 静态 HTML 同步）
- **`index.html` 与 `space/index.html`**（`#hero-ask-input` 静态 `placeholder`）：`帮我找投 AI 硬件的机构…`
- **`_split/app-main.final222-r5.js` `parts[5]`**（及同步镜像 `assets/js/m06.js`）`heroAskPh`：`帮我找投 AI 硬件的机构…`
- **`_split/data-dir.final222-r5.js` line 1** 四语 `heroAskPh` 同步去前缀、直接显示问题：
  - `en`: `Which funds backed AI hardware recently?`
  - `ja`: `AIハードウェアに投資する機関を探す…`
  - `pt`: `Quais fundos investiram em hardware de IA?`
  - `ko`: `AI 하드웨어에 투자한 기관 찾기…`

---

## 三、Hero 中文排版与移动端 Banner 比例高级感重构（`assets/ux-enhance.css`）

### 1. 中文主标题高级排版质感（全端统一质感，不改桌面 `>= 1024px` 布局结构）
- 清除父级 `section.hero h1#page-title` 的原有文字渐变，避免与子级 `span` 叠色（`background-image: none; -webkit-background-clip: border-box; background-clip: border-box; -webkit-text-fill-color: initial; filter: drop-shadow(0 6px 20px rgba(0, 0, 0, 0.45));`）。
- `section.hero h1#page-title span.h-line1`：`font-weight: 600; background-image: linear-gradient(180deg, #ffffff 18%, #d6dce6 100%); -webkit-background-clip: text; background-clip: text; -webkit-text-fill-color: transparent;`（精致丝绸银白层次，摆脱粗笨纯白块）。
- `section.hero h1#page-title span.h-line2`：`font-weight: 500; color: rgba(255, 255, 255, 0.78); -webkit-text-fill-color: rgba(255, 255, 255, 0.78);`（句号「。」明度字重和谐统一）。
- `section.hero h1#page-title span.h-line2 .kw`：`font-weight: 640; background-image: linear-gradient(135deg, #ffd194 0%, #ff9336 52%, #eb6810 100%); -webkit-background-clip: text; background-clip: text; -webkit-text-fill-color: transparent;`（温润香槟琥珀金渐变，替代廉价平涂亮橙）。

### 2. 移动端 Banner 比例、排版与水豚构图重构（`@media (max-width: 768px)`）
- **横幅黄金比例**：
  - `section.hero`：`min-height: 432px; padding: 54px 20px 44px; display: flex; flex-direction: column; justify-content: flex-start; background: #07080a;`
  - `section.hero h1#page-title`：`font-size: clamp(2rem, 8.4vw, 2.5rem); line-height: 1.24; letter-spacing: 0.015em;`（精准覆盖 `ux-enhance.css:140` 含 ID 规则，中文字体呼吸舒展、精致克制）。
  - `section.hero .hero-copy`：`margin-top: 14px; font-size: 14.5px; font-weight: 400; letter-spacing: 0.04em; color: rgba(255, 255, 255, 0.70);`
- **锁定水豚下沉地平线构图（不再压住中文标题）**：
  - `section.hero::after, html.theme-switching section.hero::after`：`animation: none !important; transform: none !important; left: 0; right: 0; top: 0; height: 100%; background-size: auto 256px; background-position: 73% 100%; filter: brightness(0.84) contrast(1.04);`（390px 与 768px 均由 782px 等比宽度完整覆盖，无重复无黑边）。
  - `section.hero::before`：`background: linear-gradient(180deg, rgba(7, 8, 10, 0.88) 0%, rgba(7, 8, 10, 0.62) 38%, rgba(7, 8, 10, 0.24) 68%, rgba(7, 8, 10, 0.64) 88%, var(--bg) 100%), radial-gradient(ellipse 72% 42% at 50% 18%, rgba(255, 146, 52, 0.10), transparent 72%);`（顶部纯净黑曜石承托标题，底边渐变严格压到 `.hero-dirlink` 之下，保证浅色模式下底部链接高对比清晰可读）。
- **玻璃搜索胶囊与工具链精修（严格保留 16px 输入字号防 iOS 缩放 + 44px 触控热区 + 无白边焦点规则）**：
  - `section.hero .hero-search`：`margin-top: 26px; padding: 5px 5px 5px 18px; border: 1px solid rgba(255, 255, 255, 0.14); background: rgba(14, 16, 20, 0.76); box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.10), 0 16px 36px -14px rgba(0, 0, 0, 0.72);`（全部使用 `rgba()` 符合 `verify_site.py:127`）。
  - `section.hero #hero-ask-input`：`font-size: 16px; color: #fff;`；`section.hero #hero-ask-input::placeholder`：`font-size: 14.5px; color: rgba(255, 255, 255, 0.60);`。
  - `section.hero .hero-ask-btn`：`min-height: 44px; padding: 0 18px; font-size: 13.5px; font-weight: 600; box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.28);`。
  - `section.hero .hero-skill`：`margin-top: 16px; opacity: 0.80;`；`section.hero .hero-dirlink`：`margin-top: 8px; font-size: 13.5px; letter-spacing: 0.02em; color: rgba(255, 255, 255, 0.88);`。

### 3. 收口 V2.2 Ultra 终审的两项非阻塞建议（`assets/ux-enhance.css`）
- 将 `@media (pointer: coarse)` 中 `.region-tabs` / `.region-tab` 的横向手势放行扩展至 `@media (pointer: coarse), (any-pointer: coarse)`；
- 将触控清单中的 `.assistant-send` 校正为实际 DOM 按钮 `#assistant-act`。

---

## 四、版本构建与全量验收门禁
1. 保持原版本号完成全部修改后，统一运行 `python scripts/rebuild_site_data.py`（自动递增至 `final233` / `v25` 并重算 SHA-256），再运行 `python scripts/verify_site.py` 必须 **PASS**，二次重建幂等（`Updated: none`）。
2. Playwright 实机验证（Edge headless，390×844 `hasTouch: true, isMobile: true` + 360px + 768px + 1440px，深浅双主题）：
   - **刷新置顶验收**：验证访问 `/`、访问 `/#china`、点击 `欧洲` 后执行 `page.reload()`，三者 `window.scrollY` 全部严格为 **`0`**；同时 `.region-tabs` 内部 `scrollLeft` 居中对应地区且手动触摸横滑仍流畅；
   - **搜索框占位符与缩放防护验收**：验证中英日葡韩五语 `placeholder` 均不含「问问 Capy / Ask Capy」，390px 下 `#hero-ask-input` 计算字号严格为 `16px`，占位符「帮我找投 AI 硬件的机构…」完整可见；
   - **视觉与对比度验收**：验证 `section.hero::after` 在 390px/768px 下 `animationName === 'none'` 且 `backgroundPosition === '73% 100%'`；验证深浅双主题 `.hero-dirlink` 可读清晰；验证 360 / 390 / 420 / 768 / 1440px 全部 0px 横向溢出；保存实拍对比图至 `scratch/main_v23_shots/`（`hero_390_dark.png`、`hero_390_light.png`、`hero_768_dark.png`、`hero_1440_dark.png`）。
