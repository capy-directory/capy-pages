# Capy.top 主站 V2.2 — 移动端区域 Tab 划动修复、筛选瘦身、全站空距密度统一与文案全面打磨规格（Stage 2 评审定稿）

## 定稿说明（已吸收全部 6 项 P0 与 P1 评审修正）
1. **区域 Tab 触摸修复**：`pointerdown` 先重置 `suppressTabClick = !1`，再对非鼠标（`e.pointerType !== "mouse"`）直接 `return`；切换地区居中滚动使用 `requestAnimationFrame` 安全延迟执行，规避 `__pendingRegion` 早于 `tabStrip` / `reduceMotionQuery` 初始化的问题；CSS 将触摸手势许可（`@media (pointer: coarse)`）与窄屏排版（`@media (max-width: 768px)`）解耦，兼顾宽屏触控设备且零桌面视觉回归；右侧渐隐提示在滚动到底端后自动隐藏。
2. **构建与版本门禁**：严禁手动预填 `final232` / `v24`，保持原版本号完成全部内容与样式修改后，统一运行 `python scripts/rebuild_site_data.py` 自动计算摘要并原子递增四项资源版本与两个 SW 缓存版本；随后核验 `parts[7]` 在 `runtime["segment"]` 回填后仍完整保留 Tab 修复，且 `python scripts/verify_site.py` 全绿且二次重建幂等。
3. **JS 打包格式**：`_split/app-main.final222-r5.js`（21 段紧凑 JSON 字符串数组）与 `_split/data-dir.final222-r5.js`（首行双层 JSON 字符串 + 次行机构数据）必须通过脚本解包→精确修改→原格式紧凑重打包，逐段 `node --check` 通过。
4. **真实挂载文案与全站一致性**：只承诺实际渲染节点的可视改进，同时彻底清除源码与五语配置中所有过时数字与「三本账 / 像筛代币一样 / 社会证明 / 论点前置背书」黑话；保留历史文章统计快照与 `verify_site.py` 全部冻结断言。
5. **筛选栏实事求是瘦身与下拉防裁切**：按真实 DOM 顺序（`.tools` 内搜索 + 轻量化 CSV 行 → `.filters.facet-bar` 紧凑两行筛选）明确覆盖 `360–520px` 及 `521–768px` 全段，移动端全部取消 `sticky`，实测高度压降至 `≤ 185px`（且 `.cd-menu` 在换行后不越界裁切）。
6. **三处强制 44px 全面收敛**：同步重构 `assets/ux-enhance.css` 第 42–51 行、第 426–432 行及第 454–459 行，并处理 `.record .email-row` 的 48px 高度。

---

## 一、区域 Tab 划动修复（JS + CSS 闭环）
1. **JS（`_split/app-main.final222-r5.js` `parts[7]`，并通过构建后复核）**：
   - `tabStrip.addEventListener("pointerdown", e => { suppressTabClick = !1; if ("mouse" !== e.pointerType) return; ... })`：先清 `suppressTabClick`，再放行全部触摸/触控笔事件交由浏览器原生横滑，桌面鼠标仍完整保留拖拽排序。
   - 切换地区后居中当前 Tab（覆盖普通点击、缓存命中、首次 `#china` 哈希直达）：使用 `requestAnimationFrame(() => { const strip = document.querySelector(".region-tabs"); const btn = strip && strip.querySelector('.region-tab[aria-selected="true"]'); if (!strip || !btn || strip.scrollWidth <= strip.clientWidth) return; const reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches; btn.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "nearest", inline: "center" }); })`。
   - 为 `.region-tabs-frame` 挂载轻量只读滚动状态同步（`scroll` 被动监听 + `resize`）：当 `strip.scrollLeft + strip.clientWidth >= strip.scrollWidth - 2` 或不可滚动时给 `.region-tabs-frame` 加 `.is-end` 类以隐藏右侧渐隐提示；五语 `tabHint` 同步更新（中文：`点击切换地区 · 桌面端可拖动排序` / 英文：`Click to switch region · Drag to reorder on desktop`）。
2. **CSS（`assets/ux-enhance.css`）**：
   - **触摸手势许可（独立 `@media (pointer: coarse)`，不改变宽屏桌面尺寸）**：
     - `.region-tabs { overflow-x: auto; overflow-y: hidden; -webkit-overflow-scrolling: touch; touch-action: pan-x pan-y; scrollbar-width: none; }`
     - `.region-tab { touch-action: pan-x pan-y !important; cursor: pointer; }`
   - **移动端视觉与右侧渐隐（`@media (max-width: 768px)`）**：
     - `.region-tabs-frame { position: relative; overflow: hidden; }`
     - `.region-tabs-frame::after { content: ""; position: absolute; inset: 0 0 0 auto; width: 28px; pointer-events: none; background: linear-gradient(90deg, transparent, var(--bg)); opacity: 1; transition: opacity 160ms ease; }`
     - `.region-tabs-frame.is-end::after { opacity: 0; }`
     - `.region-tabs { padding-bottom: 0; margin-bottom: 0; contain: none; padding-right: 22px; }`
     - `.region-tab { flex: 0 0 auto; padding: 8px 11px; font-size: 14px; min-height: 44px; }`

---

## 二、移动端筛选区瘦身 + 取消粘性锁屏（仅 `<= 768px`，桌面 `>= 1024px` 零布局变化）
1. **取消多行筛选栏粘性定位（`@media (max-width: 768px)`）**：
   - `.dir-tools, #view-timeline .tl-filters, #view-signals .dsc-filters { position: static !important; }`
2. **`.region-switcher`、`.site-total` 与 `.metrics` 紧凑化（`@media (max-width: 768px)`）**：
   - `.site-total { padding: 4px 0 8px; font-size: 13px; gap: 5px; }`，`.site-total strong { font-size: 15px; font-weight: 700; letter-spacing: 0; color: var(--ink); }`（根治 `1346` 巨字压线）。
   - `.metrics { gap: 12px 16px; margin: 16px 0 18px; }`，`.metric strong { font-size: 1.85rem; margin-top: 6px; }`，`.metric .metric-note { margin-top: 4px; font-size: 12px; }`。
3. **`.dir-tools` 全段 `<= 768px`（含 `521–768px` 与 `360–520px`）瘦身**：
   - `.tools { display: flex; flex-direction: column; align-items: stretch; padding: 10px 0 0; gap: 4px; }`
   - `.search { height: 40px; min-height: 40px; font-size: 16px; }`
   - `.tools-actions { display: flex; flex-wrap: wrap; align-items: center; justify-content: flex-start; gap: 4px 16px; width: auto; padding: 0; }`
   - `.tools-actions .download { min-height: 30px; height: auto; padding: 4px 0; border: 0; border-radius: 0; background: transparent; color: var(--muted); font-size: 12.5px; font-weight: 500; }`（悬停/激活高对比 `--ink` / `--accent`）。
   - `.filters.facet-bar { display: flex; flex-wrap: wrap; overflow-x: visible; gap: 6px; padding: 6px 0 10px; }`（隐藏 `.mf-sep` 与 `.mf-flex`）。
   - 筛选胶囊与下拉按钮（`.filters.facet-bar :is(.cd-btn, .filter-btn, select)`）：统一 `min-height: 34px; height: 34px; padding: 0 10px; font-size: 12.5px;`。
   - **下拉防越界**：在 `<= 768px` 覆盖 `.filters.facet-bar .cd-wrap.cd-right .cd-menu { left: 0; right: auto; }` 且 `.filters.facet-bar .cd-menu { max-width: min(260px, calc(100vw - 32px)); }`，避免换行后左侧溢出或长选项撑出屏幕。
   - 验收基线：390px 下 `.dir-tools` 高度 `≤ 185px`（从原 ~240px 粘性锁屏大幅下降且滚动后 0px 占位）。

---

## 三、全站空距与密度统一（根治 `IMG_1069.png` 及同类卡片空洞）
1. **三处强制 44px 全面精准化（`assets/ux-enhance.css`）**：
   - 替换第 42–51 行 `@media (pointer: coarse)` 核弹级全局 `button { min-height: 44px }` 为**精准独立主控件清单**：
     `.site-nav :is(a, button), .region-tab, .hero-ask-btn, #hero-ask-input, .hero-copy-btn, .load-more, .tl-more-btn, .dsc-more-btn, .pfoot-sub-btn, .pfoot-soc, #assistant-fab, .assistant-send, .modal-box button, .capy-skip-link`（保留 44px 舒适热区）。
   - 清理第 426–432 行中误拉高卡片内部元素的选择器（移出 `.pcard-name-link`、`.hot-source`、`#view-timeline .tl-firm-chip`、`.cd-btn.cd-facet`、`.record :is(.source-link, .email, summary)`）。
   - 更新第 454–459 行（`<= 640px`）四组横滑筛选胶囊（`#bubble-sectors > .bubble-sectab, #tl-chips > .tl-chip, #dsc-catrow > .dsc-chip, #dsc-regchips > .dsc-chip`）为精致 `min-height: 34px; padding: 6px 12px; font-size: 13px;`。
2. **四大核心卡片密度统一（`@media (max-width: 768px)`）**：
   - **热门项目卡 `.pcard`（`IMG_1069.png`）**：
     - `.pcard { padding: 16px 16px 15px; }`
     - `.pcard-id { align-items: flex-start; gap: 12px; }`，`.pcard-tile { flex: 0 0 40px; width: 40px; height: 40px; }`，`.pcard-id-text { padding-top: 0; padding-right: 36px; }`
     - `.pcard-name { font-size: 18px; line-height: 1.25; }`，`.pcard-name-link { min-height: 0; }`，`.pcard-intro { margin-top: 4px; font-size: 13px; line-height: 1.48; }`
     - `.pcard-tags { margin-top: 10px; }`
     - `.pcard-backers { margin: 12px 0; }`，`.pcard-backers-label { margin-bottom: 8px; }`
     - `.pcard-chips { gap: 6px 14px; }`，`.hot-chip { min-height: 26px; padding: 2px 0; font-size: 13px; line-height: 1.35; }`，`.pcard-more { min-height: 26px; padding: 2px 10px; font-size: 12px; line-height: 1.3; }`
     - `.pcard-foot { padding-top: 10px; }`，`.hot-source { min-height: 28px; }`
   - **机构名录卡 `.record`**：统一卡片内边距与段落间距，覆盖 `.record .email-row { min-height: 32px; padding-block: 2px; }`，`.record :is(.source-link, .email, summary) { min-height: 30px; }`，消除大段空白断层。
   - **时间线交易卡 `#view-timeline tbody tr.tl-deal-row`**：`.tl-firm-chips { gap: 4px 12px; }`，`.tl-firm-chip { min-height: 26px; padding: 2px 0; }`。
   - **资本信号页 `#view-signals`**：卡片与列表行距均匀克制，星标 `.dsc-star` 保留适中热区（`min-width: 32px; min-height: 32px;`）不撑高整行。

---

## 四、全站文案全面打磨与精准对应（保持数据诚实与零黑话）
按实际渲染位置与五语配置同步更新（严格不修改历史博客 `<article>`、不破坏 `verify_site.py` 的 `rankMethodNote` / `rankMacauNote` / CSV 日期 / `2,800 条实时出手动态` 断言）：

1. **首页（`index.html`、`space/index.html`、`parts[5]` ZH、`data-dir` EN/JA/KO/PT）**：
   - `sec2Label`：`资本脉搏` / EN `Capital Pulse`
   - `sec2Lead`：`基于全站公开融资时间线汇总：在关系图看共投网络，在热门榜看重点项目，在机构榜看活跃表现；金额均为整轮融资额。`（EN 同步，不再提旧版「赛道覆盖」）
   - `pulseAria`：`资本脉搏：项目关系图、热门项目与机构榜`（同步修正）
   - `pulseMapLabel`：`项目共投关系图` / EN `Project co-investment map`
   - `hotTableLabel`：`热门融资项目` / EN `Featured rounds`
   - `hotScoreNote`：`按名单内共投机构数、单轮融资规模与最近融资时间综合排序` / EN `Ranked by directory co-investors, round size, and recency.`（去掉生硬「对数 30%」公式）
   - `sec4Label`：`机构名录` / EN `Investor Directory`（统一全站称谓）
   - `sec4Title`：`全球机构 <span>直达联系</span>` / EN `Global investors, <span>verified contacts</span>`
   - `sec4Lead`：`按地区与类型筛选投资机构，逐条核验官方来源与出手记录，并明确标注是否含公开邮箱。` / EN `Filter investors by region and type with verified source links, deal records, and clearly labeled public emails.`（如实对应 688/1,346 含公开邮箱，绝不夸大）
   - `regionHeading`：`{r}投资机构` / EN `{r} Investors`
   - `workspaceAria`：`投资机构名录`；首页 `<noscript>` 静态文案同步改「机构名录」并保持准确数字 `1346`（`249 / 125 / 154 / 150 / 439 / 229`）。
   - 保留首页动态模板 `footerRegions`（`{r1} {n1}...`）原样不动。
2. **时间线（`index.html`、`parts[...]` 时间线五语字典）**：
   - `back`：`机构名录` / EN `Investor Directory`
   - `kicker`：`融资与并购追踪` / EN `Deals & M&A Tracker`
   - `title`：`出手时间线` / EN `Deal Timeline`
   - `lead`：`按时间倒序追踪名录机构的公开投资记录，涵盖项目赛道、轮次、整轮融资额与原文来源。`（EN 同步）
   - `leadAcq`：`按时间倒序追踪名录机构的股权并购记录，涵盖标的项目、赛道、交易总额与原文来源。`（EN 同步）
   - `foot` / `footAcq`：去掉「机构名单数据库」改为「机构名录」，口径更精准清晰。
   - 五语 `footerRegions`（虽未挂载但彻底清除旧 924 家残余）：全部同步至当前真实 `249 / 125 / 154 / 150 / 439 / 229`。
3. **资本信号（`parts[17]` `de` 字典）**：
   - 实际可见文案：
     - `tickerNote`：`每张卡片对应一家机构的最新出手，点击直达时间线记录` / EN `Each card shows a firm's latest deal — tap to open the timeline record.`
     - `viewsT`：`研究观点` / EN `Research Notes`
     - `ctaHint`：`跳转至名录中最近出手的共投机构，可继续按赛道筛选`
   - 同步清理未挂载字段 `h1 / sub / steps / foot`（ZH & EN）：彻底清除「像筛代币一样」「五步决策路径」「社会证明」「论点前置背书」「三本账」等黑话，改写为专业准确的资本信号说明（明确区分全库含收购与项目聚合排除收购）。
4. **博客列表页（`blog/index.html` 与 `_split/sig-i18n.final222-r5.js`）**：
   - 将 `blog/index.html` 中 4 处中文「三本账」（可见副标题、`<meta name="description">`、`og:description`、`twitter:description`）以及 `blog/index.html` 内置五语翻译配置 + `_split/sig-i18n.final222-r5.js` 中的 `"three books"` / `"三本の台帳"` 等全部替换为清晰表述：「基于 Capy 机构名录与公开出手时间线的专题研究，数据均标注统计区间并可追溯原文来源。」
   - **严禁改动**：`blog/index.html` 的 `2,800 条实时出手动态`、`dateModified`，以及全部 `blog/*/index.html` 历史文章 `<article>` 正文和其中带日期的历史快照数字（177、924、1057）。

---

## 五、全量验收门禁
1. 运行 `python scripts/rebuild_site_data.py`（一次）更新摘要与版本号，紧接着运行 `python scripts/verify_site.py` 必须 **PASS**；再验证重建幂等（`rebuild_site_data.py` 二次不引入多余变更）。
2. Playwright 实机模拟（Edge headless，`hasTouch: true`, `isMobile: true` + 宽屏触控 `1024×768 hasTouch: true` + 桌面 `1440×900`）：
   - **区域 Tab 划动闭环**：390×844 下模拟真实手指左划 `.region-tabs` 验证 `scrollLeft` 增加、右侧渐隐到达末端隐藏、点击 `美国 439` 与 `中国 229` 成功切换且居中不截断；验证滑动后无误触发切换；验证首次直达 `#china` 居中显示；验证桌面鼠标拖拽后触摸点击不误吞；验证 1024px 宽屏触控也可横滑。
   - **筛选与粘性闭环**：390px 与 521px 下验证 `.dir-tools` `position === 'static'`、高度 `≤ 185px`、滚动后卡片占满阅读区、点击 `类别`/`年代`/`排序` 下拉菜单完全在视口内不被裁切。
   - **密度与文案闭环**：390px 下验证 `.pcard`（Crusoe）共投机构行高紧凑无大块空洞（`.hot-chip` 高度 ~26–30px，`.pcard-more` ~26–30px）；全页核验新文案无「三本账」「像筛代币」「对数 30%」「深合区研究名单」残留；360 / 390 / 420 / 521 / 768 / 1440px 全部零横向溢出。
   - 保存实拍对比图至 `C:\Users\18082\.t3\userdata\providers\antigravity\ac0a3dfd6dddb20962cecff6ee5fe65e19d3923be20e52c5ab52ff877f7e4c32\antigravity-acp\brain\2de935a6-6b65-4bb3-ac01-76eaacd03d9b\scratch\main_v22_shots\`。
