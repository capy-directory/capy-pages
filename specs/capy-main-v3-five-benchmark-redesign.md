# Capy.top 主站 V3.0 — 融合五大标杆网站的主页与 Banner 突破性重构规格

## 1. 背景、痛点与五大标杆吸收策略

用户审阅当前线上 `https://capy.top/`（V2.5）并附上五大 AI 平台标杆参考图（Together AI / Replicate / fal.ai / Baseten / OpenRouter），明确反馈：
> 「capy.top 主页banner区域和主页。吸收消化结合一下这五个网站 目前设计就是太奇怪了 总是无法突破原有」

### 为什么 V2.1–V2.5 始终“无法突破原有”？
1. **Hero 骨架仍是 2024 旧式“通栏贴壁纸 + 暗遮罩叠字”**：`section.hero::after` 把 `capy-hero.webp` 铺满整个通栏当壁纸，文字、搜索框、命令行全悬浮在变暗的插画上。无论怎么调 padding，在桌面端和浅色模式下都像一块“强行贴上去的黑底横幅图”，与页面下方割裂。
2. **插画本体被压暗、被遮挡，无法作为产品视觉主体呼吸**：`capy-hero.webp`（`2640 × 864`，穿西装的卡皮巴拉与橘子位于右侧 `~75%` 区域）原本极具品牌辨识度，但作为背景壁纸被多层黑色渐变和文字压住，既看不清细节，又让标题底噪变脏。
3. **主页下方三大区块缺乏统一的现代 AI 平台建筑感**：
   - `Capital Pulse` 的视图切换条与图谱容器视觉割裂；
   - `.metrics` 四个数字松散裸露、占高过大、缺乏机构级数据终端的紧凑精密感；
   - 名录筛选区与卡片之间的层级对比偏弱。

### 五大标杆网站的有机融合（绝非生搬硬套）
| 标杆网站 | 吸收的核心设计语言 | 在 `capy.top` 主页的具体落地 |
|---|---|---|
| **Together AI** | 首屏双栏建筑感构图 + 极细几何底纹 + 主次入口清晰分层 | **彻底打破通栏壁纸旧骨架**：`section.hero` 收敛至 `1120px` 主栅格内，桌面端采用 **左文交互命令区 / 右画框视觉舞台** 的非对称双栏建筑布局（`minmax(0, 1.15fr) minmax(320px, 0.85fr)`）；背景使用克制的 1px 建筑发丝网格 + 极淡顶部暖光，**深色与浅色模式各自原生适配**（浅色模式不再出现突兀的整块黑墙！）。 |
| **Replicate** | 开发者首页首选：一句话卖点 + 直接可交互命令框 + 命令行接入一体呈现 | 左侧把 **雕塑感双行标题 → 一句话定位 → 54px 单行 AI 问答命令框 → 紧凑的 `SKILL.md` 终端胶囊与 `开始找投资人` 辅助入口** 收束成一个精密的交互控制台，访客首屏 2 秒即懂能问什么、怎么接入 Agent、怎么直达名录。 |
| **fal.ai** | 让品牌代表作承担首屏视觉主体，框定干净、不被遮挡 | 右侧（移动端在命令区下方）设置 **独立黑曜石建筑画框（`figure.hero-stage`）**，通过 `object-fit: cover; object-position: 78% 100%` 将穿西装卡皮巴拉、头顶橘子与金色资本长河完整无遮挡地呈现在圆角 `20px` 画框中，辅以 1px 顶部高光边框与克制的 GPU 流光呼吸特效（尊重 `prefers-reduced-motion`）。**彻底停用旧的 `section.hero::after` 通栏壁纸与 `.hero-river` 旧层！** |
| **Baseten** | 企业级模块表面层级、1px 发丝线框、清晰的区块边界与信息节奏 | 首页三大幕（Hero 舞台 → Capital Pulse 情报工作台 → Global Directory 机构名录）建立统一的表面层级系统（暗色 `#07080a` 画布 → `#0d1016` 模块表面 + `inset 0 1px 0` 极细天光；浅色 `#f7f6f3` 暖白画布 → `#ffffff` 卡片表面），`Capital Pulse` 控件升级为精致分段控制器（Segmented Control），热门项目卡片升级为统一边界与高亮反馈。 |
| **OpenRouter** | 高信号、可筛选、一眼扫完的目录体验 | 将原松散占高的 `.metrics` 四列数字重构为 **紧凑一体式 4 格发丝线 KPI 指标条**（桌面端 4 列横排、移动端 2×2 紧致网格，JetBrains Mono 等宽对齐），紧接在地区横滑 Tab 与筛选工作台之上，大幅减少无意义空白并提升数据密度高级感。 |

---

## 2. 严格不可破坏的红线与硬约束（V2.2–V2.5 成果全量守住）

1. **所有 JS Hook 与交互 100% 保持原样**（本轮尽量**零改动 JS 逻辑**，仅改 `index.html` Hero 结构与 `assets/ux-enhance.css`，并由 `rebuild_site_data.py` 原子生成同步文件）：
   - 保留 `#page-title`（含 `span.h-line1` / `span.h-line2` / `span.kw`）、`#hero-guide`、`#hero-ask-input`、`#hero-ask-btn`、`#hero-skill-copy`（含 `.hero-copy-ic`）、`.hero-dirlink`（`href="#directory"`，保留 V2.4 点击平滑滚动不写 `#directory` hash 的行为）。
   - 保留 `<div class="hero-river" aria-hidden="true"></div>`（可在 CSS 中 `display: none`，避免任何未来/历史脚本查询异常）——或者直接由 CSS 隐去旧壁纸与旧 river。
2. **V2.2–V2.5 全部已验证核心修复零回退**：
   - **刷新置顶**：访问 `/`、`/#china`、刷新名录均 `scrollY === 0`；
   - **五语单行搜索胶囊**：`zh / en / ja / pt / ko` 在 `360px / 390px / 768px / 1440px` 下 `.hero-search` 严格单行不折行（`flex-wrap: nowrap`），`#hero-ask-input` 保持 `font-size: 16px`（防止 iPhone Safari 自动缩放），占位符清晰无前缀，按钮 `min-height: 44px`；
   - **区域 Tab 原生触摸横滑**：`.region-tabs` 在移动端原生横滑（`scrollLeft 0 → 205`）、右边缘渐隐 `.region-tabs-frame::after` 正常；
   - **移动端筛选栏非吸顶紧凑**：`.dir-tools`、`#view-timeline .tl-filters`、`#view-signals .dsc-filters` 移动端保持 `position: static !important`，名录筛选区紧凑不臃肿；
   - **移动端卡片密度**：热门卡片 `.pcard`、`.hot-chip`（26px）、`.pcard-more`（26px）保持紧凑，不引入全局 `button { min-height: 44px }` 污染；
   - **禁止 CSS `mask-image`**（无头 Edge 软渲染黑屏陷阱）；
   - **`verify_site.py` 全量硬断言**：
     - `index.html` 与 `space/index.html` 逐字节一致（由 `rebuild_site_data.py` 自动生成）；
     - 4 条资源版本号与 2 条 SW 缓存版本号统一自动升级（禁止手改 `final235` / `v27`）；
     - `assets/ux-enhance.css` 不得出现顶格 `^:focus-visible {` 或 `box-shadow:...#fff`，且必须保留 `.hero-search input`、`#hero-ask-input`、`.dsc-searchbox input`、`.assistant-form input`、`.dsc-searchbox:focus-within`、`box-shadow: none`；
     - 不修改冻结的前 2,768 条时间线、29 篇博客 `<article>`、4 个内嵌快照 JSON 与 6 处计数字面量。

---

## 3. 详细结构与视觉工程规格

### 3.1 `index.html`（仅修改 `section.hero` 内部结构，其余 970+ 行保持不动）

将第 232–241 行的 `<section class="hero" aria-labelledby="page-title">` 升级为双栏架构：
```html
    <section class="hero hero-v3" aria-labelledby="page-title">
      <div class="hero-river" aria-hidden="true"></div>
      <div class="hero-copy-col">
        <h1 id="page-title"><span class="h-line1">让资本情报</span><br><span class="h-line2"><span class="kw">开始工作</span>。</span></h1>
        <p id="hero-guide" class="hero-copy" data-i18n="heroGuide">找到真正投 AI 的钱。</p>
        <div class="hero-search" role="search"><input id="hero-ask-input" type="text" data-i18n-ph="heroAskPh" data-i18n-aria="heroAskPh" placeholder="帮我找投 AI 硬件的机构…" autocomplete="off" /><button id="hero-ask-btn" class="hero-ask-btn" type="button" data-i18n="heroAskBtn">问 Capy</button></div>
        <div class="hero-meta-row">
          <div class="hero-skill"><code>set up https://capy.top/SKILL.md</code><button id="hero-skill-copy" class="hero-copy-btn" type="button"><svg class="hero-copy-ic" width="15" height="15" viewBox="0 0 24 24" fill="none" aria-hidden="true"><rect x="9" y="9" width="12" height="12" rx="2.5" stroke="currentColor" stroke-width="2"/><path d="M5 15V5a2 2 0 0 1 2-2h10" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg><span data-i18n="copy">复制</span></button></div>
          <a class="hero-dirlink" href="#directory" data-i18n="ctaFind">开始找投资人</a>
        </div>
      </div>
      <figure class="hero-stage" aria-hidden="true">
        <img class="hero-stage-img" src="/assets/capy-hero.webp?v=final222" alt="" width="2640" height="864" fetchpriority="high" decoding="async" />
        <span class="hero-stage-sheen"></span>
      </figure>
    </section>
```
**核对要点**：
- `capy-hero.webp?v=final222` 不在 `rebuild_site_data.py` 的 4 项 `ASSETS` 正则中，不会引起 `VERSION` 数量校验冲突；同时复用了浏览器与 SW 已有缓存路径。
- `hero-copy-col` 包含全部原有交互元素与 `data-i18n` 属性；`hero-stage` 为纯装饰性 `<figure aria-hidden="true">`，不引入任何未翻译的硬编码英文文案或过期数字，五语天然 100% 一致！
- 注意 `index.html` 中原来 `<link rel="preload" ... capy-hero.webp>`（如有）保持兼容，且 `img` 带 `fetchpriority="high"` 加速首屏绘制。

### 3.2 `assets/ux-enhance.css` — Hero V3.0 突破性视觉系统

#### A. 彻底停用旧通栏壁纸、旧动画与旧容器污染（修复 Stage 2 P0-1 & P1-1）
- **先声明全宽度公共重置（优先于各断点）**，彻底消除 `main.final222-r5.css` 的通栏负边距（`width: 100vw`、负 `margin-top` / `margin-left`、`overflow: hidden`）以及旧 `ux-enhance.css` 的 `@media (min-width: 1360px) { padding-inline: 16px 44vw }`、旧 `@media (max-width: 560px / 460px)` 贴图规则：
  - `section.hero.hero-v3`: `position: relative; width: auto; max-width: none; margin: 0; min-height: 0; overflow: visible; background: transparent; color: var(--ink); border-bottom: 1px solid var(--line);`
  - 层叠关系：`section.hero.hero-v3::before { z-index: 0; }`，`section.hero.hero-v3 > .hero-copy-col, section.hero.hero-v3 > .hero-stage { position: relative; z-index: 1; }`（避免旧 `::before` 的 `z-index: 2` 盖住画框或裁剪外部阴影）。
- `section.hero.hero-v3::after, html.theme-switching section.hero.hero-v3::after, section.hero.hero-v3 .hero-river, html.theme-switching section.hero.hero-v3 .hero-river, html.theme-switching section.hero.hero-v3 .hero-river::after`: 强制 `display: none !important; animation: none !important; background: none !important;`。
- 主题切换清理：`html.theme-switching section.hero.hero-v3 .hero-search { backdrop-filter: none !important; -webkit-backdrop-filter: none !important; }`。
- `section.hero.hero-v3::before`: Together AI 风格的**极细建筑坐标网格 + 极淡顶部琥珀微光**（`content: ""; position: absolute; inset: 0; z-index: 0; pointer-events: none; overflow: hidden;`）：
  - 暗色主题：极淡白色 `rgba(255,255,255,0.028)` 48px 网格 + 顶部 `radial-gradient(ellipse 64% 52% at 24% 0%, rgba(255,138,36,0.09), transparent 72%)`。
  - 浅色主题（`html[data-theme="light"]`）：极淡墨色 `rgba(18,20,23,0.032)` 48px 网格 + 顶部 `radial-gradient(ellipse 64% 52% at 24% 0%, rgba(181,68,0,0.06), transparent 72%)` —— **浅色主题 Hero 彻底与浅色页面融为一体，不再是“白页上糊了一块黑横幅”！**

#### A2. 全宽度深浅主题文字与对比度契约（修复 Stage 2 P0-1 — 覆盖全部断点含 769–959px）
- **必须用高优先级选择器逐层重置旧规则中的透明填充、渐变与黑影**：
  - 暗色主题：
    - `section.hero.hero-v3 h1#page-title { background: none; filter: none; text-shadow: none; }`
    - `section.hero.hero-v3 h1#page-title span.h-line1 { font-weight: 600; background-image: linear-gradient(180deg, #ffffff 18%, #d6dce6 100%); -webkit-background-clip: text; background-clip: text; -webkit-text-fill-color: transparent; }`
    - `section.hero.hero-v3 h1#page-title span.h-line2 { font-weight: 500; color: rgba(255, 255, 255, 0.78); -webkit-text-fill-color: rgba(255, 255, 255, 0.78); }`
    - `section.hero.hero-v3:lang(zh) h1#page-title span.h-line2 { color: rgba(255, 184, 112, 0.78); -webkit-text-fill-color: rgba(255, 184, 112, 0.78); }`
    - `section.hero.hero-v3 h1#page-title span.h-line2 .kw { font-weight: 640; background-image: linear-gradient(135deg, #ffd194 0%, #ff9336 52%, #eb6810 100%); -webkit-background-clip: text; background-clip: text; -webkit-text-fill-color: transparent; }`
  - **浅色主题（全宽度强制覆盖，零白字隐身、对比度 ≥ 5.4:1）**：
    - `html[data-theme="light"] section.hero.hero-v3 { color: #0f1115; }`
    - `html[data-theme="light"] section.hero.hero-v3 h1#page-title { background-image: none; filter: none; text-shadow: none; -webkit-text-stroke: 0; }`
    - `html[data-theme="light"] section.hero.hero-v3 h1#page-title span.h-line1 { background-image: none; -webkit-background-clip: border-box; background-clip: border-box; color: #0f1115; -webkit-text-fill-color: #0f1115; }`
    - `html[data-theme="light"] section.hero.hero-v3 h1#page-title span.h-line2, html[data-theme="light"] section.hero.hero-v3:lang(zh) h1#page-title span.h-line2 { background-image: none; -webkit-background-clip: border-box; background-clip: border-box; color: #434955; -webkit-text-fill-color: #434955; }`
    - `html[data-theme="light"] section.hero.hero-v3 h1#page-title span.h-line2 .kw { background-image: none; -webkit-background-clip: border-box; background-clip: border-box; color: #b54400; -webkit-text-fill-color: #b54400; }`（`#b54400` 在 `#f7f6f3` 上对比度约 **5.5:1**，满足 WCAG AA/大字 AAA！）
    - `html[data-theme="light"] section.hero.hero-v3 .hero-copy { color: #4a5160; text-shadow: none; }`
    - `html[data-theme="light"] section.hero.hero-v3 .hero-search { background: #ffffff; border-color: rgba(18, 20, 23, 0.14); box-shadow: 0 10px 26px -14px rgba(18, 20, 23, 0.14), 0 2px 6px rgba(18, 20, 23, 0.05); }`
    - `html[data-theme="light"] section.hero.hero-v3 #hero-ask-input { color: #111318; -webkit-text-fill-color: #111318; }`
    - `html[data-theme="light"] section.hero.hero-v3 #hero-ask-input::placeholder { color: rgba(18, 20, 23, 0.50); -webkit-text-fill-color: rgba(18, 20, 23, 0.50); }`
    - `html[data-theme="light"] section.hero.hero-v3 .hero-skill { background: #ffffff; border-color: rgba(18, 20, 23, 0.12); color: #363c48; }`
    - `html[data-theme="light"] section.hero.hero-v3 .hero-skill code { color: #2b313c; }`
    - `html[data-theme="light"] section.hero.hero-v3 .hero-copy-btn { color: #2b313c; }`
    - `html[data-theme="light"] section.hero.hero-v3 .hero-copy-btn:hover { background: rgba(18, 20, 23, 0.06); color: #0f1115; }`
    - `html[data-theme="light"] section.hero.hero-v3 .hero-dirlink { color: #1a1f28; text-shadow: none; border-bottom-color: rgba(18, 20, 23, 0.28); }`
    - `html[data-theme="light"] section.hero.hero-v3 .hero-dirlink:hover { color: #b54400; border-bottom-color: #b54400; }`

#### B. 全宽度共享控件尺寸 + 桌面双栏（`>= 960px`）+ 平板过渡（`769–959px`）（修复 Stage 2 P0-2, P0-3, P1-2, P1-4）
- **共享控件精确尺寸（全宽度一致，杜绝 63px 撑高或 56px 漂移）**：
  - `section.hero.hero-v3 > .hero-copy-col { text-align: left; min-width: 0; }`
  - `section.hero.hero-v3 .hero-search`: `display: flex; align-items: center; flex-wrap: nowrap; width: 100%; max-width: 540px; margin: 22px 0 0; padding: 4px 4px 4px 16px; gap: 6px; border-radius: 999px; box-sizing: border-box;`（暗色 `background: #0e1116; border: 1px solid rgba(255,255,255,0.14);`）→ 实际整高精确 **`54px`**（44px 按钮 + 8px 上下内边距 + 2px 边框）。
  - `section.hero.hero-v3 #hero-ask-input`: `flex: 1 1 auto; min-width: 0; height: 44px; min-height: 44px; padding: 0 2px; font-size: 16px; line-height: 1.25; color: #fff;`（`::placeholder` 字号 `14px`，移动端 `13.5px`）。
  - `section.hero.hero-v3 .hero-ask-btn`: `flex: 0 0 auto; height: 44px; min-height: 44px; padding: 0 20px; font-size: 14.5px; line-height: 1; font-weight: 600; white-space: nowrap; border-radius: 999px;`（移动端 `padding: 0 14px; font-size: 13.5px;`）。
  - `section.hero.hero-v3 .hero-meta-row`: `display: flex; flex-wrap: wrap; align-items: center; gap: 8px 16px; margin-top: 14px;`
  - `section.hero.hero-v3 .hero-skill`: `display: inline-flex; align-items: center; gap: 6px; margin: 0; padding: 2px 4px 2px 12px; min-height: 44px; max-width: 100%; border-radius: 999px; border: 1px solid var(--line); background: var(--surface); box-sizing: border-box;`（`code` 保持 `font-size: 12.5px; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;`；`.hero-copy-btn` 固定 `width: 36px; height: 36px;` 桌面 / `min-width: 44px; min-height: 44px;` 触控）。
  - `section.hero.hero-v3 .hero-dirlink`: `display: inline-flex; align-items: center; min-height: 44px; margin: 0; padding: 0 2px; font-size: 13.5px; font-weight: 500; color: rgba(255,255,255,0.88); text-decoration: none; text-shadow: none;` 底部细线采用 `span` 或 `background-image` / `text-decoration: underline; text-underline-offset: 5px; text-decoration-color: var(--line-strong);`（不拉伸整块 44px 底边线）。
  - **日语窄屏防溢出（Stage 2 P1-4）**：`section.hero.hero-v3:lang(ja) h1#page-title { font-size: clamp(1.52rem, 6.6vw, 2.85rem); letter-spacing: -0.025em; }`，确保 `資本インテリジェンスを` 在 `360px`（可用 328px）内完整单行不溢出；`:lang(en), :lang(pt)` 设置 `line-height: 1.08; letter-spacing: -0.03em;`。
- **桌面端（`min-width: 960px`）**：
  - `section.hero.hero-v3`：`display: grid; grid-template-columns: minmax(0, 1.12fr) minmax(340px, 0.88fr); align-items: center; gap: clamp(28px, 4vw, 56px); padding: clamp(32px, 3.6vw, 48px) 0 clamp(32px, 3.6vw, 44px);`
  - `h1#page-title`：`margin: 0; font-size: clamp(2.35rem, 4.1vw, 3.45rem); line-height: 1.12; letter-spacing: -0.032em;`
  - `#hero-guide.hero-copy`：`margin: 12px 0 0; text-align: left; max-width: 34em; font-size: 16px; line-height: 1.55; color: var(--muted);`
  - **右栏 `figure.hero-stage`**：
    - `aspect-ratio: 5 / 4; max-height: 390px; border-radius: 20px;`
    - `.hero-stage-img`：**精确 `object-position: 80% 100%`**（Stage 2 数学验证：桌面 `5:4` 画框可见原图 `[1248, 2328]`，完整包含橘子、卡皮巴拉全脸与右侧西装肩部，零裁切！）。
- **平板过渡（`min-width: 769px` and `max-width: 959px`）**：
  - 完整继承上述 V3 公共样式并单栏排版：`display: flex; flex-direction: column; gap: 20px; padding: 28px 0 32px;`
  - `figure.hero-stage`：`width: 100%; aspect-ratio: 21 / 9; max-height: 240px; border-radius: 18px;`
  - `.hero-stage-img`：**精确 `object-position: 78% 70%`**（Stage 2 数学验证：`959px` 下叶片顶部仍有 ~13.9px 安全余量，彻底杜绝橘子顶部裁切！）。

#### C. 移动端突破性布局（`max-width: 768px`）（修复 Stage 2 P0-2 & P0-3）
- 彻底清除旧版 `width: calc(100% + 32px); margin-inline: -16px; padding-bottom: 225px; background: #07080a` 及 `@media (max-width: 560px / 460px)` 的背景定位/36px 缩小覆写！
- `section.hero.hero-v3`：对齐 `.page` 统一 16px 左右边界，`display: flex; flex-direction: column; gap: 16px; padding: 16px 0 22px;`
- 顶部：左对齐 2 行清晰 H1（`clamp(1.85rem, 7.6vw, 2.3rem); line-height: 1.2;`）+ 1 行副标题（`margin-top: 8px; font-size: 14.5px;`）+ 单行精确 `54px` 搜索胶囊（`margin-top: 16px;`、`16px` 输入、`44px` 按钮，五语不折行且占位符完整清晰）+ 紧凑确定性 `.hero-meta-row`（`margin-top: 10px; gap: 4px 14px;`：`SKILL.md` 胶囊独占一行 `width: 100%; justify-content: space-between;` 在 `<= 480px` 下保证 32 字符命令完整可见，`开始找投资人` 紧贴其下 `min-height: 44px`，整体 Hero 高度预算诚实定为 **`~500–545px`**，在 844px 手机屏内首屏仍完整容纳标题 + 搜索框 + 完整画框卡皮巴拉并露出下方「资本脉搏」导引！）。
- 下方：`figure.hero-stage` 圆角 `16px` 黑曜石画框（`aspect-ratio: 16 / 9; max-height: 196px;`），`.hero-stage-img` 采用 **Stage 2 数学验证的 `object-position: 78% 70%`**（在 `360px / 390px / 768px` 下叶片距顶均 ≥ 14px，完整无裁切且零文字遮挡！）。
- `figure.hero-stage` 通用画框材质：
  - `position: relative; isolation: isolate; margin: 0; width: 100%; overflow: hidden; background: #090a0d; border: 1px solid rgba(255,255,255,0.10);`
  - 暗色阴影：`box-shadow: inset 0 1px 0 rgba(255,255,255,0.12), 0 24px 56px -28px rgba(0,0,0,0.88), 0 0 42px -20px rgba(255,138,36,0.15);`
  - 浅色阴影（`html[data-theme="light"]`）：`border-color: rgba(18,20,23,0.14); box-shadow: 0 22px 48px -22px rgba(18,20,23,0.34), 0 4px 12px -4px rgba(18,20,23,0.10);`
  - `figure.hero-stage::after`（光学暗角 + 顶部微高光，严禁 `mask-image`）：`content: ""; position: absolute; inset: 0; border-radius: inherit; pointer-events: none; box-shadow: inset 0 1px 0 rgba(255,255,255,0.14), inset 0 0 34px 8px rgba(7,8,10,0.40), inset 0 -20px 30px -14px rgba(255,146,52,0.16);`
  - `.hero-stage-sheen`：克制的 GPU 琥珀水光掠影（`position: absolute; inset: auto -10% 0 -10%; height: 42%; pointer-events: none;`），`prefers-reduced-motion: no-preference` 下慢速平滑呼吸，减弱动效时静止。

### 3.3 `assets/ux-enhance.css` — 主页三大区块 Baseten + Replicate + OpenRouter 级打磨（修复 Stage 2 P0-4, P1-3, P1-5）

1. **章节标题节律（显式覆盖高优先级 `.hero + .sec-head` 与 `.sec-head.sec-head-dir`）**：
   - `.sec-head, .hero + .sec-head`：桌面 `margin: 44px 0 22px`，移动端 `margin: 26px 0 16px`；
   - `.sec-label`：`font-family: var(--font-mono); font-size: 11.5px; letter-spacing: 0.14em; color: var(--accent); font-weight: 600;`；
   - `.sec-head.sec-head-dir`：顶部 `border-top: 1px solid var(--line); padding-top: 40px; margin-top: 44px; margin-bottom: 0;`（移动端 `padding-top: 28px; margin-top: 32px;`）。
2. **Capital Pulse 情报工作台（修复 Stage 2 P0-4 选中态文字隐身！）**：
   - `.bubble-viewtabs`：升级为精致分段轨道（`padding: 3px; border-radius: 11px; border: 1px solid var(--line); background: var(--surface); gap: 3px;`）；
   - **关键修复（P0-4）**：`.bubble-viewtab.is-on` 必须**同时**显式覆盖文字颜色为 `color: var(--ink);`（暗色背景 `#1c2029` + 细高光 `inset 0 1px 0 rgba(255,255,255,0.08)` + 白字 `#f3f4f6`，对比度 > 13:1；浅色 `html[data-theme="light"] .bubble-viewtab.is-on` 背景 `#ffffff` + 深字 `#0f1115` + 轻投影 `0 1px 3px rgba(18,20,23,0.12)`，对比度 > 16:1；悬停与键盘 `:focus-visible` 清晰可见！）。
   - `.bubble-wrap`：`border-radius: 16px; border: 1px solid var(--line-strong); box-shadow: inset 0 1px 0 rgba(255,255,255,0.06);`（浅色模式下干净 1px 线框无白光溢出）。
   - `#hot-cards .pcard`：圆角 `14px`、`border: 1px solid var(--line)`；悬停态显式覆盖旧阴影为克制发光（`#hot-cards .pcard:hover { border-color: rgba(255,138,36,0.34); box-shadow: 0 10px 28px -18px rgba(0,0,0,0.45); }`，且 `transform: translateY(-1px)` 严格置于 `@media (hover: hover) and (prefers-reduced-motion: no-preference)` 内），完整保留 V2.2 移动端卡片紧凑高度与 26px 标签。
3. **Global Directory 指标条与筛选台（修复 Stage 2 P1-3 选择器优先级）**：
   - **`.metrics` 重构为一体式 KPI 指标条**：
     - 桌面端：`#view-directory .metrics { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 1px; margin: 22px 0 24px; background: var(--line); border: 1px solid var(--line); border-radius: 14px; overflow: hidden; }`
     - 单元格（高优先级覆盖旧 `.metric + .metric` 的 28px 左内边距与边框）：`#view-directory .metrics > .metric, #view-directory .metrics > .metric + .metric { margin: 0; padding: 16px 20px; border: 0; background: var(--surface); display: flex; flex-direction: column; gap: 4px; }`
     - 数字（高优先级覆盖含 ID 的 `:is(...)`）：`#view-directory .metrics .metric strong { font-family: var(--font-mono); font-variant-numeric: tabular-nums; font-size: clamp(1.45rem, 2.1vw, 1.9rem); line-height: 1.1; font-weight: 640; letter-spacing: -0.025em; margin: 0; }`
     - 说明：`#view-directory .metrics .metric .metric-note { font-size: 12.5px; color: var(--muted); margin: 0; }`
     - 移动端（`<= 768px`）：`#view-directory .metrics { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 1px; margin: 16px 0 18px; border-radius: 12px; }`；`#view-directory .metrics > .metric, #view-directory .metrics > .metric + .metric { padding: 12px 14px; }`；`#view-directory .metrics .metric strong { font-size: 1.45rem; }`。
   - **`.region-switcher` 与 `.dir-tools`**：
     - 完整保留 V2.2 移动端 `.region-tabs` 原生横滑、`touch-action: pan-x pan-y`、`.region-tabs-frame::after` 右侧渐隐、`.dir-tools { position: static !important }` 与紧凑筛选高度；
     - 桌面端 `.region-tab[aria-selected="true"]` 底部 2px 暖琥珀指示条更利落，保持 `verify_site.py` 全部聚焦样式断言。

---

## 4. 核查范围与多端验收矩阵

1. **构建与自动化门禁**：
   - 执行 `python scripts/rebuild_site_data.py`（自动递增 `final235 → final236`、`v27 → v28`、重算 SHA-256、镜像 `space/index.html`）
   - 执行 `python scripts/verify_site.py` 必须 `PASS`
   - 再次执行 `python scripts/rebuild_site_data.py` 必须输出 `Updated: none`
   - `git diff --check` 无空白错误
2. **Playwright + Edge 实机验证矩阵**：
   - **五语言**：`zh / en / ja / pt / ko` 在 `390×844` 与 `1440×900` 下检验：
     - Hero 双栏（桌面）与单栏画框（移动）构图正常，无文字遮挡卡皮巴拉、无裁剪、零横向溢出；
     - `.hero-search` 严格单行不折行，`#hero-ask-input` 计算字号 `16px`，`#hero-ask-btn` 高度 `>= 44px`；
     - `SKILL.md` 复制按钮与 `开始找投资人` 平滑滚动不写 `#directory` hash。
   - **双主题（Dark + Light）**：`1440×900`、`1024×768`、`768×1024`、`390×844`、`360×800` 五档宽度 × 深浅主题，重点验收浅色模式 Hero 标题对比度（深墨字在暖白底上清晰可读，无白字隐身！）与黑曜石画框层次感。
   - **功能零回归**：
     - 刷新置顶（`/`、`/#china`、切换地区刷新均 `scrollY === 0`）；
     - 移动端 `.region-tabs` 触摸横滑（`scrollLeft > 0` 且不误触发切换）；
     - 移动端 `.dir-tools` 保持 `static` 且高度 `<= 190px`；
     - 热门卡片紧凑度、图谱切换（`关系图 / 热门榜 / 机构榜`）、时间线与资本信号视图正常切换。
