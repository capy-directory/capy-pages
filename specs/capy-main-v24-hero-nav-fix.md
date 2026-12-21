# Capy.top 主站 V2.4 — 根治刷新下跳、修复五语搜索框破版与移动端 Hero 构图重构规格（Stage 2 评审定稿）

## 定稿说明（已吸收全部 5 项 P0 与 P1 评审修正）
1. **三处历史写入全部闭环**：统一修正 `parts[0]`（`go` / `popstate`）、`parts[12]`（`h`）和 `parts[18]`（`leaveTo`）——返回首页/名录视图一律写入干净根路径 `location.pathname + location.search`（绝不再写入 `#directory`，异常回退也不写入 `#directory`；同视图点击时若当前为 `#directory` 顺手清理），并保持「名录 ↔ 时间线 ↔ 资本信号 ↔ 文章」前进/后退完全同步。
2. **绑定 `.hero-dirlink` 原生锚点**：在 `parts[7]` 中为 `.hero-dirlink`（「开始找投资人」）直接绑定点击事件（`e.preventDefault()` + 平滑滚动到 `#directory`），不再污染 `location.hash`。
3. **五语单行搜索胶囊严格不折行、不裁字**：删除 `assets/ux-enhance.css:651–666` 全部多语言换行补丁；同步精炼外语过长按钮与占位符（尤其 `pt` 按钮缩短为 `Perguntar`），并用 Canvas/DOM 实测 360px 与 390px 五语占位符与按钮宽度确保单行完整不溢出。
4. **左对齐彻底覆盖 + 16px 统一基准线**：与 `.page` 共用 `16px` 左侧边距，显式覆盖 `.hero-copy { text-align: left; margin-inline: 0; }` 及 `.hero-search / .hero-skill / .hero-dirlink` 的 `margin-inline: 0` 与 `max-width: none`（移动端），消除任何残留居中。
5. **相对底边的像素锚定渐变**：`section.hero::before` 使用 `to top` 像素停靠点（而非易受总高影响的百分比），确保下方 192px（手机）/ 252px（平板）水豚+头顶橘子+金色之河 100% 完整露在透明窗口内且顶部与底部过渡丝滑无缝。

---

## 一、彻底根治刷新下跳（SW + 三处导航 + Reload 置顶闭环）
1. **`sw.js` 升级导航 HTML 为 Network-First**：
   - 对 `u.pathname === "/" || u.pathname === "/space" || u.pathname === "/space/"`：优先 `fetch(req)`（200 响应写入 `CACHE_SHELL` 并返回），网络异常时再回退缓存 `hit`。保留原 `CACHE_STATIC` / `CACHE_SHELL` 常量格式与首行 SHA-256 标记以兼容 `rebuild_site_data.py` 与 `verify_site.py`。
   - 静态资源（`/_split/`、`/_vendor/`、`/assets/` 等）维持 cache-first 不变。
2. **清理全部 `#directory` 地址栏污染（`_split/app-main.final222-r5.js`）**：
   - `parts[0]` `go(view)`、`parts[12]` `h(view)`、`parts[18]` `leaveTo(vl)`：
     - 目标视图为 `'directory'` 时，使用 `history.pushState({ view: 'directory' }, '', location.pathname + location.search)`（不写 `#directory`）；若已在 `'directory'` 视图再次点击且当前 `location.hash === '#directory'`，用 `history.replaceState` 清理为空 hash 并平滑回顶。
     - 目标视图为 `'timeline'` / `'signals'` 时照常写 `#timeline` / `#signals`。
     - 确保 `parts[0]` 与 `parts[18]` 的 `popstate` / `hashchange` 协调：当 `location.hash` 为 `#signals` 或 `#article-*` 时，`parts[0]` 不强行覆盖 `parts[18]` 的信号/文章视图；空 hash 时正确回到名录首页并同步可见状态。
   - `parts[7]` 绑定 `.hero-dirlink` 点击事件：
     - `const dirLink = document.querySelector(".hero-dirlink"); dirLink && dirLink.addEventListener("click", e => { const t = document.getElementById("directory"); if (t) { e.preventDefault(); t.scrollIntoView({ behavior: "smooth", block: "start" }); } });`
3. **刷新（`reload`）置顶保障（`parts[0]`）**：
   - 检测 `navEntry = performance.getEntriesByType && performance.getEntriesByType("navigation")[0]; isReload = navEntry && navEntry.type === "reload"`，且不存在主动深链参数（`!new URLSearchParams(location.search).has("firm") && !new URLSearchParams(location.search).has("deal") && !new URLSearchParams(location.search).has("tlq")`）：
     - 若 `isReload` 且 `location.hash` 为 `#directory`、空、或六大地区 hash（`#macau/#taiwan/#japan/#europe/#usd/#china`）：
       - 若为 `#directory`，先 `history.replaceState({ view: "directory" }, "", location.pathname + location.search)` 清掉 `#directory`；
       - 在初始化、下一帧 `requestAnimationFrame`、`load` 与 `pageshow` 中调用 `window.scrollTo({ top: 0, behavior: "instant" })`。
   - 保留合法外部首次导航直达 `/#directory`、`?firm=`、`?deal=`、`?tlq=`、`?admin=1`、`#assistant`、`#timeline`、`#signals` 的完整功能。

---

## 二、五语单行胶囊搜索框（彻底删除双行破版 + 360px/390px 不裁字）
1. **删除 `assets/ux-enhance.css:651–666` 全部外语换行补丁**（`@media (max-width: 540px)` 与 `@media (max-width: 389px)` 针对 `section.hero:is(:lang(en), :lang(ja), :lang(pt), :lang(ko))` 的规则）。
2. **强制全语言单行优雅胶囊（`@media (max-width: 768px)`）**：
   - `section.hero .hero-search { flex-wrap: nowrap; border-radius: 999px; width: 100%; max-width: 560px; margin-inline: 0; padding: 4px 4px 4px 14px; gap: 6px; }`
   - `section.hero #hero-ask-input { min-width: 0; flex: 1 1 auto; font-size: 16px; padding-inline: 2px; }`（保持 `16px` 防 iOS 缩放）
   - `section.hero #hero-ask-input::placeholder { font-size: 13.5px; color: rgba(255, 255, 255, 0.60); }`
   - `section.hero .hero-ask-btn { flex: 0 0 auto; white-space: nowrap; min-height: 44px; padding: 0 14px; font-size: 13.5px; border-radius: 999px; }`
3. **五语文案精确控制（去「问问 Capy / Ask Capy」前缀，且 360px/390px 单行完整显示不截断）**：
   - `zh`（`index.html`、`space/index.html`、`parts[5]`、`assets/js/m06.js`）：btn `问 Capy` / ph `帮我找投 AI 硬件的机构…`
   - `en`（`_split/data-dir.final222-r5.js` line 1）：btn `Ask Capy` / ph `Funds backing AI hardware…`
   - `ja`：btn `Capyに聞く` / ph `AIハード投資機関を探す…`
   - `pt`：btn `Perguntar` / ph `Fundos de IA e hardware…`
   - `ko`：btn `Capy에 묻기` / ph `AI 하드웨어 투자사 찾기…`

---

## 三、移动端 Hero 左对齐网格与上下分区水豚展示（`assets/ux-enhance.css`，桌面 `>= 1024px` 零破坏）
1. **严格 16px 左侧对齐基准线（与 `.page` 及下方「资本脉搏」逐像素对齐）**：
   - `@media (max-width: 768px)`：
     - `section.hero > div { text-align: left; }`
     - `section.hero h1#page-title { margin: 0; font-size: clamp(1.95rem, 8.2vw, 2.45rem); line-height: 1.24; letter-spacing: 0.01em; }`（`:is(:lang(en), :lang(pt))` 保持 `letter-spacing: -0.02em; line-height: 1.1;`）
     - `section.hero .hero-copy { text-align: left; margin: 10px 0 0; max-width: none; font-size: 14.5px; color: rgba(255, 255, 255, 0.68); letter-spacing: 0.02em; }`
     - `section.hero .hero-skill { justify-content: flex-start; margin: 14px 0 0; max-width: none; }`
     - `section.hero .hero-dirlink { justify-content: flex-start; margin: 4px 0 0; }`
2. **中文标点与渐变和谐（全端统一质感）**：
   - 保留丝绸银白 `.h-line1` 与香槟琥珀金 `.kw` 渐变；
   - 中文版 `section.hero:lang(zh) h1#page-title span.h-line2`：句号「。」采用温润暖琥珀灰（`color: rgba(255, 184, 112, 0.72); -webkit-text-fill-color: rgba(255, 184, 112, 0.72); font-weight: 500;`），英文等语言保持清亮 `TO WORK.`。
3. **上下分区电影级构图 + 相对底边像素渐变（水豚 + 橘子 100% 完整无遮挡）**：
   - **手机端（`@media (max-width: 560px)`）**：
     - `section.hero { padding: 34px 16px 190px; min-height: auto; background: #07080a; }`
     - `section.hero::after, html.theme-switching section.hero::after { animation: none !important; transform: none !important; left: 0; right: 0; top: 0; height: 100%; background-size: auto 192px; background-position: 78% 100%; filter: brightness(0.92) contrast(1.03); }`
     - `section.hero::before { background: linear-gradient(to top, var(--bg) 0px, rgba(7, 8, 10, 0) 30px, rgba(7, 8, 10, 0) 174px, #07080a 204px), radial-gradient(ellipse 80% 38% at 20% 10%, rgba(255, 146, 52, 0.08), transparent 70%); }`
   - **平板端（`@media (min-width: 561px) and (max-width: 768px)`）**：
     - `section.hero { padding: 42px 16px 236px; min-height: auto; background: #07080a; }`
     - `section.hero::after, html.theme-switching section.hero::after { animation: none !important; transform: none !important; left: 0; right: 0; top: 0; height: 100%; background-size: auto 252px; background-position: 78% 100%; filter: brightness(0.92) contrast(1.03); }`
     - `section.hero::before { background: linear-gradient(to top, var(--bg) 0px, rgba(7, 8, 10, 0) 36px, rgba(7, 8, 10, 0) 226px, #07080a 260px), radial-gradient(ellipse 80% 38% at 20% 10%, rgba(255, 146, 52, 0.08), transparent 70%); }`

---

## 四、版本构建与全量实机验收门禁
1. 保持原版本号完成全部修改，运行 `python scripts/rebuild_site_data.py`（自动递增 `final233 → final234`、`v25 → v26` 并重算 SHA-256），运行 `python scripts/verify_site.py` 必须 **PASS**，二次重建幂等（`Updated: none`）。
2. Playwright（Edge headless）全覆盖验证并保存截图至 `scratch/main_v24_shots/`：
   - **导航与刷新置顶全闭环**：
     - 顶栏「名录 → 时间线 → 资本信号 → 文章 → 后退 → 名录」连续前进后退，验证 URL 与可见视图严格同步且返回名录时无 `#directory`；
     - 点击 Hero「开始找投资人」平滑滚至名录且 URL 无 `#directory`，随后 `page.reload()` 验证 `scrollY === 0`；
     - 直接带 `#directory` 与 `#china` 执行 `page.reload()` 均验证 `scrollY === 0`（且 `#directory` 被清理）；
     - 首次外部导航至 `/#directory`（非 reload）验证仍直达名录。
   - **五语单行胶囊实测（360px & 390px）**：逐一切换 `zh / en / ja / pt / ko`，实测 `.hero-search` 均为单行（高度 `≤ 56px`，input 与 button `Math.abs(inputRect.top - btnRect.top) <= 6`），并且实测占位符文本渲染宽度 `<= inputClientWidth`（绝不截断、绝不折行、绝不溢出）。
   - **左对齐与水豚零遮挡实测**：390px 与 768px 实测 Hero 标题 `left === 16`（与下方 `资本脉搏` `left` 差值 `<= 1px`）；`.hero-dirlink` 底部到 `.hero` 底部净距 `>= 176px`（手机）/ `>= 220px`（平板），水豚+橘子完整无遮挡。
   - 保存截图：`zh_390_dark.png`、`zh_390_light.png`、`en_390_dark.png`、`ja_390_dark.png`、`pt_390_dark.png`、`ko_390_dark.png`、`zh_768_dark.png`、`zh_1440_dark.png`。
