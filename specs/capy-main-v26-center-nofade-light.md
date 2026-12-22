# Capy.top 主站 V2.6 — 桌面居中、删淡出动画与通栏明主题优化（非卡片式）

## 1. 三项明确要求

仅修改 `assets/ux-enhance.css`（零改动 `index.html` 结构与业务 JS，最后由 `rebuild_site_data.py` 原子生成同步文件）：

1. **桌面端 Hero 居中**：保持删除 `@media (min-width: 1360px) { padding-inline: 16px 44vw; }` 与滚动条偏移修正，1440px / 1920px 桌面端标题、副标题、搜索框、`SKILL.md` 与 `开始找投资人` 精确居中（0px 误差）。
2. **删除淡出/淡入动画**：保持彻底删除 `capyHeroRise` / `capyGoldSheen` / `capyWaterGlide`，5 个 Hero 元素与 `.hero-river::before/::after` 全部锁定 `animation: none !important; opacity: 1; transform: none;`。
3. **明主题（`html[data-theme="light"]`）通栏高级优化（严格禁止卡片式圆角框！）**：
   - **彻底取消卡片式圆角与左右缩进**：桌面端与移动端明主题 `section.hero` 保持与暗色主题一致的 **100% 通栏全幅**（桌面无 `width: auto` / `border-radius: 22px` / `margin: 14px 0 0`；移动端无 `width: auto` / `border-radius: 18px` / `margin: 12px 0 0`）。
   - **消除底部灰白浑浊脏雾，改为利落建筑通栏收口**：
     - 桌面与移动端 `html[data-theme="light"] section.hero::before` 均彻底去除底部向 `var(--bg)` 渐隐的灰白模糊雾带；
     - 底部改用清晰利落的 `border-bottom: 1px solid rgba(15, 17, 21, 0.12); box-shadow: 0 10px 28px -18px rgba(15, 17, 21, 0.24);`（金色长河饱满直达利落底边，零脏白雾！）。
   - **明主题日间质感联动（与白色导航栏 & 浅白正文和谐呼应）**：
     - `html[data-theme="light"] section.hero::after`：通栏背景微提亮、更温暖通透（`filter: brightness(1.04) contrast(1.02) saturate(1.05);`，桌面保持原通栏 `background-position: 82% 78%`，确保卡皮巴拉清晰位于右侧不遮挡居中标题）。
     - `html[data-theme="light"] section.hero::before`：用更通透的暖炭可读遮罩（中心 `rgba(14, 13, 12, 0.46)` 替代压抑死黑 `0.68`）+ 顶部柔和日光琥珀微光 + 极细 44px 网格。
     - `html[data-theme="light"] section.hero .hero-search`：明主题专属**清透纯白磨砂玻璃搜索胶囊**（`background: rgba(255, 255, 255, 0.94); border: 1px solid rgba(255, 255, 255, 0.88); box-shadow: 0 14px 34px -10px rgba(0, 0, 0, 0.34);`，严格不写 `#fff` 阴影避免触犯 `verify_site.py`），配合深墨输入字色（`html[data-theme="light"] section.hero #hero-ask-input { color: #111318; -webkit-text-fill-color: #111318; }`）与柔和深灰占位符（`rgba(17, 19, 24, 0.56)`），在通栏暗金背景上与上方纯白导航栏、下方浅白页面形成一眼高级的日光呼应！
     - `html[data-theme="light"] section.hero .hero-dirlink` 保持高对比亮白 `rgba(255, 255, 255, 0.94)` + 轻微文字阴影保障在金色水面上的清晰可读性；`html[data-theme="light"] .hero + .sec-head` 保持舒适呼吸间距（桌面 `margin-top: 40px`，移动端 `margin-top: 24px`）。

## 2. 验收

- 先将 `index.html`、`space/index.html`、`sw.js` 复位到 `6a13886`（`final237 / v29`），再运行 `python scripts/rebuild_site_data.py`（自动递增 `final237 → final238` / `v29 → v30`）、`python scripts/verify_site.py` PASS、二次构建 `Updated: none`。
- Edge 实测 `1920×1080`、`1440×900`、`390×844` × 深色 / 浅色，核验通栏全幅、零卡片圆角、零底部脏白雾、居中误差 0px、零淡出动画、白搜索胶囊深字高对比，并保存实拍截图。
