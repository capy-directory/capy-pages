# Capy.top 主站 V2.5 — 主页 Banner 紧凑比例重构与氛围特效彻底升级规格（Stage 2 评审定稿）

## 定稿说明（已吸收全部 4 项 P0 与 P1 评审修正）
1. **彻底封死主题切换重开旧动画**：后置覆盖 `html.theme-switching section.hero::after`、`html.theme-switching section.hero .hero-river` 与 `html.theme-switching section.hero .hero-river::after` 为 `animation: none !important;`（`::before` 用完整 `animation` 简写替换 `heroRiverFlow / heroRiverBand2`）。
2. **连续断点 + 精确橘子安全间距**：采用 `<= 768px` → `<= 560px` → `<= 460px` 逐级递减覆盖（彻底消除 `460.5 / 560.5px` 小数断点空档）；三档 `padding-bottom` 分别精确设为 **`225px / 171px / 147px`**，对应缩放图高 **`252px / 186px / 156px`**，全档位静态距橘子顶约 `20–21px`、入场偏移 6px 时仍有约 `14px` 净距且全宽度零黑边。
3. **36px 紧凑行内控件后置覆盖**：在 `ux-enhance.css` 原 44px 规则之后显式追加 `@media (max-width: 560px)` 覆写 `.hero-copy-btn`（`36×36px`）与 `.hero-dirlink`（`min-height: 36px`），同时保留 `#hero-ask-input` 与 `.hero-ask-btn` 的 44px 触控热区。
4. **修复 `capyGoldSheen` 零高度缺陷**：`section.hero .hero-river::before` 保留 `inset: -20% -15% -10%; width: auto; height: auto;` 并彻底删除 `top: auto`。
5. **严格遵守 `prefers-reduced-motion`**：全部新动效限定在 `@media (prefers-reduced-motion: no-preference)` 内，5 个入场元素显式指定延迟 `0 / 45 / 90 / 130 / 165ms`；`reduce` 模式下显式关闭动画、过渡与视差 `transform`，保持最终态 `opacity: 1`。

## 改动范围
仅修改 `assets/ux-enhance.css`，随后运行 `python scripts/rebuild_site_data.py`（自动递增 `final234 → final235`、`v26 → v27` 并更新 `index.html`、`space/index.html`、`sw.js` SHA-256）。不改动任何 JS、数据或五语文案。

---

## 一、全端 Banner 紧凑比例重构

### 1. 桌面端（`@media (min-width: 769px)`）
- 保留 769–800px `margin-top: -20px` 与 ≥801px `margin-top: -24px` 抵消 `.page` 顶距；
- `section.hero { padding-top: clamp(64px, 6.2vw, 84px); padding-bottom: 38px; }`（较原 132px 紧凑 ~50–60px）；
- `section.hero .hero-copy { margin-top: 14px; }`
- `section.hero .hero-search { margin-top: 22px; }`
- `section.hero .hero-skill { margin-top: 12px; }`
- `section.hero .hero-dirlink { margin-top: 6px; }`
- 桌面端暗色/浅色 `section.hero::before` 保留底部 34px 融合保护与克制顶部暖金天光。

### 2. 移动与平板端连续三档（`<= 768px` → `<= 560px` → `<= 460px`）
- **基础档（`@media (max-width: 768px)`）**：
  - `section.hero { padding: 26px 16px 225px; min-height: auto; background: #07080a; }`
  - `section.hero::after, html.theme-switching section.hero::after { animation: none !important; transform: none !important; left: 0; right: 0; top: 0; height: 100%; background-size: auto 252px; background-position: 78% 100%; filter: brightness(0.94) contrast(1.03); }`
  - `section.hero::before { background: linear-gradient(to top, var(--bg) 0px, rgba(7, 8, 10, 0) 32px, rgba(7, 8, 10, 0) 214px, #07080a 244px), radial-gradient(ellipse 80% 38% at 20% 10%, rgba(255, 146, 52, 0.08), transparent 70%); }`
  - `section.hero .hero-river { height: 152px; }`
- **中屏覆盖档（`@media (max-width: 560px)`）**：
  - `section.hero { padding: 22px 16px 171px; }`
  - `section.hero .hero-copy { margin-top: 8px; }`
  - `section.hero .hero-search { margin-top: 14px; }`
  - `section.hero .hero-skill { margin-top: 8px; min-height: 32px; }`
  - `section.hero .hero-copy-btn { min-width: 36px; min-height: 36px; }`（写在原 44px 规则之后）
  - `section.hero .hero-dirlink { margin-top: 0; min-height: 36px; }`（写在原 44px 规则之后）
  - `section.hero::after, html.theme-switching section.hero::after { background-size: auto 186px; background-position: 80% 100%; }`
  - `section.hero::before { background: linear-gradient(to top, var(--bg) 0px, rgba(7, 8, 10, 0) 26px, rgba(7, 8, 10, 0) 166px, #07080a 190px), radial-gradient(ellipse 80% 38% at 20% 10%, rgba(255, 146, 52, 0.08), transparent 70%); }`
  - `section.hero .hero-river { height: 128px; }`
- **主力手机档（`@media (max-width: 460px)`，覆盖 360–460px）**：
  - `section.hero { padding: 20px 16px 147px; }`
  - `section.hero::after, html.theme-switching section.hero::after { background-size: auto 156px; background-position: 80% 100%; }`
  - `section.hero::before { background: linear-gradient(to top, var(--bg) 0px, rgba(7, 8, 10, 0) 22px, rgba(7, 8, 10, 0) 138px, #07080a 160px), radial-gradient(ellipse 80% 38% at 20% 10%, rgba(255, 146, 52, 0.08), transparent 70%); }`
  - `section.hero .hero-river { height: 112px; }`

---

## 二、Hero 特效彻底升级（拆旧换新，纯 GPU 合成）

### 1. 清除全部旧版廉价特效（含 `html.theme-switching`）
- `section.hero::after, html.theme-switching section.hero::after { animation: none !important; }`
- `section.hero .hero-river, html.theme-switching section.hero .hero-river { background: none !important; animation: none !important; }`
- `html.theme-switching section.hero .hero-river::after { animation: none !important; }`

### 2. 4 项高级克制 GPU 特效
1. **液态鎏金呼吸水光（`section.hero .hero-river::before`）**：
   - `content: ""; position: absolute; inset: -20% -15% -10%; width: auto; height: auto; pointer-events: none; background: radial-gradient(ellipse 58% 68% at 62% 78%, rgba(255, 178, 76, 0.22) 0%, rgba(255, 136, 36, 0.09) 46%, transparent 74%); filter: blur(18px); will-change: transform, opacity;`
   - 在 `@media (prefers-reduced-motion: no-preference)` 下应用 `animation: capyGoldSheen 10s ease-in-out infinite alternate;`（仅 `transform: translate3d(...) scaleX(...)` + `opacity`）。
2. **柔和液面反光带（`section.hero .hero-river::after`）**：
   - `content: ""; position: absolute; inset: auto 0 18% 0; width: 100%; height: 28px; border-radius: 0; box-shadow: none; pointer-events: none; background: radial-gradient(ellipse 42% 100% at 50% 50%, rgba(255, 214, 140, 0.16), transparent 72%); filter: blur(8px); will-change: transform, opacity;`
   - 在 `@media (prefers-reduced-motion: no-preference)` 下应用 `animation: capyWaterGlide 13s ease-in-out infinite alternate;`（仅 `transform: translate3d(...)` + `opacity`）。
3. **玻璃搜索胶囊流光边框与按钮微触感（`section.hero .hero-search` & `.hero-ask-btn`）**：
   - 静止态顶部细高光 + 柔影；`:hover` / `:focus-within` 柔和暖金边框与环境光晕（仅用 `rgba()`，不触碰 `verify_site.py:127` 焦点断言，输入框保持无内白边）；
   - `.hero-ask-btn` 顶边微高光 + `:hover` `translateY(-1px)` 暖橙微光 + `:active` `scale(0.98)`。
4. **轻盈 5 级入场微动效（`@media (prefers-reduced-motion: no-preference)`）**：
   - `@keyframes capyHeroRise { from { opacity: 0.01; transform: translate3d(0, 6px, 0); } to { opacity: 1; transform: none; } }`（`380ms cubic-bezier(0.16, 1, 0.3, 1) both`）；
   - 5 个元素显式延迟：`h1#page-title` (`0ms`) → `.hero-copy` (`45ms`) → `.hero-search` (`90ms`) → `.hero-skill` (`130ms`) → `.hero-dirlink` (`165ms`)；
   - `@media (prefers-reduced-motion: reduce)` 下强制上述元素及 `.hero::after`、`.hero-river` / `::before` / `::after` 全部 `animation: none !important; transition: none !important; transform: none !important; opacity: 1 !important;`。

---

## 三、硬门禁与实机验收矩阵
1. 运行 `python scripts/rebuild_site_data.py`（自动递增 `final234 → final235`、`v26 → v27` 并重算 SHA-256），运行 `python scripts/verify_site.py` 必须 **PASS**，二次重建幂等（`Updated: none`）。
2. Playwright 实机验证（Edge headless）：
   - 桌面 `1440×900` Banner 显著紧凑（高度较 V2.4 下降 ≥ 50px）；
   - `360 / 390 / 460 / 461 / 560 / 561 / 768 / 1440px` 深浅双主题全部 **0px 横向溢出**，五语搜索胶囊 100% 单行不裁字，水豚与头顶橘子完整无遮挡、无黑边；
   - 实测 `.hero-river::before` 高度 > 0（非零高度），旧 `heroDrift / heroRiverDots / heroRiverDot`（含 `html.theme-switching` 状态）全部归零，新特效 `capyGoldSheen / capyWaterGlide` 正常激活，且 `prefers-reduced-motion: reduce` 下全部归零且可见度为 `1`；
   - 保存截图至 `scratch/main_v25_shots/`（`zh_390_dark.png`、`zh_390_light.png`、`en_390_dark.png`、`zh_500_dark.png`、`zh_768_dark.png`、`zh_1440_dark.png`、`zh_1440_light.png`）。
