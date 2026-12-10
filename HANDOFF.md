# Folio · Session Handoff

## GitHub 发布验收完成 / 2026-12-10

- 已推送 62 项范围文件至 origin/main，内容提交 `b668be3c239608a6d7071843207e764d53ba9f1e`。远端 main 与本地一致；直接下载 12 份已发布文件（全部 PDF／PPTX、HTML、素材、README 和最终预览），HTTP 200 且 SHA-256 均与本地吻合。根 README 中英预览及下载已更新。
- 最终复核：备注助手 2 项、原生格式验证器 5 项、Google PDF 验证器 4 项，以及独立渲染／可编辑性探针通过。197 份过程文件打包为本地归档，未上传桌面截图；既有 IDML 与 SkillHub 交接仍留本地，不在发布内容内。版本仍 1.0.17 / Unreleased；未部署网站。

## GitHub 同步交付 / 2026-12-10

- 用户明确授权整理并推送全部已验证修复、交付和文档。发布 real-copy 的源码、两份 PPTX（修复稿＋历史初稿）、阅读／Google PDF、独立渲染与分阶段证据；根 README 中英直接展示预览并提供下载。gitignore 仅为本样例的明确交付／坏 PDF 测试夹具放行，不取消全局二进制忽略。
- 研发过程与桌面截图仅存本地归档；保留原路径以免破坏历史证据引用。已有 IDML 两文件及 12 月 3 日 SkillHub 交接改动不包含在本轮同步，原样留本地。版本仍 1.0.17 / Unreleased，未部署网站、未改变 Google 分享权限。
- 最新验证：源原文／字号与 PDF 双提取器 20 段覆盖、原型链接、图片／边界、补丁幂等、正负例均保留；Google PDF 正负例 4/4。同步后以远端 main 的提交及下载文件哈希核对结果为准。

## Google PDF 文字保真收尾 / 2026-12-10

- 用户继续授权后，恢复因自动审批额度中断的 QA 副本标题，并读回确认。新副本 1gBBFTHVuJN4of8nMYGlbszMi-ooPFruq_B7QA63SaXk 已命名 PDF-safe typography；既有接受稿、旧 QA 副本及分享权限不变。未推送／部署。
- 当前本页云字体请求 Arial，Google PDF 实嵌 ArialMT／MS-PGothic／SimHei。两段问题框为 480→444／456 CSS px；原文、字号、锚点、高度、图片及其余几何不变。新鲜导出 pypdf／Poppler 均覆盖全部 20 段源字符，仅忽略版面空白，无 Unicode／字形归一化替换；原型链接、字体嵌入与实际断行通过。
- 样例新增 verify_cloud_pdf.py、test_cloud_pdf.py，更新 cloud_typography.py。正负案例 4/4：正常接受，旧 Noto 实际 PDF、改原文、错字号均拒绝；负 PDF 双提取器各检出 12 段差异。补丁几何幂等，新导出预览与 12 月 8 日 Arial-fit 像素一致。旧 Noto 配方／坏 PDF 独立归档，不抹去失败记录。
- 最终文件 output/pdf/tripmind-zh-google-pdf-safe.pdf；证据 output/qa/pdf-fidelity-2026-12-10。README 当前状态与排版指南／CHANGELOG 已同步。Keynote／PowerPoint 本轮代码未改，不增加 GUI、Windows 或全 Unicode 支持声明。

## 兼容修复完成 / 2026-12-08

- 当前授权的两个修复已落地于 real-copy 样例：native_pptx.py 调用 register_notes_master.py，仅补 notesMasterIdLst。新生成文件 Keynote 16.0 直接导入／改字／渲染通过；与旧包仅 presentation.xml 的新增登记不同，页面 XML、几何、图片、备注不变。PowerPoint 16.115.3 回归通过。修复文件独立命名 keynote-compatible，旧交付保留。
- 诊断更正：初期 POSIX 文件传递混入沙盒权限错误，字节相同的阳性对照也失败；改为 as alias 后对照通过。中间 ZIP／结构探针的失败不能作为定位依据；不应用未证实的 ZIP、打印机、网格或画布修改。
- Google Slides 从修复 PPTX 新导入，20 段原文及字号精确一致；使用 Noto Sans SC，两个问题段落框 480→456 CSS px，保留锚点与字号，实际 PDF 逗号行首和单字尾已消除。API 改标题／恢复通过。Google PDF 有兼容字形编码差异，不能宣称复制文本逐码一致；原生 Slides 正文一致。
- 证据：real-copy/output/qa/compat-fix-2026-12-08。辅助函数 2 测试、验证器正负例 5/5（含缺失备注登记）；四份 PowerPoint／Keynote 原生 PDF 全文、编辑标题与原型链接通过。源脚本／指南／CHANGELOG 已更新；未提交、推送或部署。仍未测试鼠标图片替换、Windows、所有字体与全部 Unicode 禁则。

## 目标应用 QA / 2026-12-08

- 用户授权继续 PowerPoint／Keynote／Google Slides 验收；仅副本。PowerPoint 16.115.3 原始文件打开、原生段落改字及 PDF 渲染通过。Keynote 16.0 原始 PPTX 导入失败；PowerPoint 另存副本可导入、编辑、渲染；仅移除 screen4x3 标签仍失败，根因未定位，不宣称生产器已修复。
- Google Slides 测试副本已创建，20 原生文字框＋2 图、全文精确读回、API 改标题／恢复通过。字体变 Arimo/Arial，出现逗号行首，视觉未通过；未公开分享。五个目标应用 PDF 全文与原型链接检查通过。原生脚本／API 不能当鼠标 GUI、图片替换或跨系统验收。
- 证据见 real-copy/output/qa/native-apps-2026-12-08；完整本地过程在 Documents/Codex/2026-12-08/folio-native-app-qa。原交付未改、未推送／部署。下一步是 PPTX 直接 Keynote 导入诊断及 Google 云字体／禁则修复，不能标为全平台完成。

## 验收流程补齐 / 2026-12-07

- 已批准范围的完成审计见 real-copy/output/qa/recheck-2026-12-07/AUDIT.md；新增本样例的一次命令新目录复现流程，不做通用导出器重构。完整 8 阶段通过，HTML 1440/390/320、PDF、原生 PPTX、LibreOffice 独立渲染均复现。
- 格式检查改为原生段落顺序／数量精确一致；文件级修改标题并独立渲染的结果进入 editProbe 报告。验证器正负案例 4/4：接受正常文件，拒绝改字、错字号、缺图。原交付保留；新证据独立子目录。几何一致，手机和两个 PDF 渲染像素一致，桌面截图局部像素差异已记录和目视复查。
- 本轮已批准本地研发与验证闭环完成；不等于全历史路线图完成。PowerPoint／Keynote／Google Slides GUI、跨系统字体与读者研究仍未验收，不计作本轮已支持能力。未提交／推送新增实稿、未部署、未改其他窗口代码。

## 实稿与跨格式验收 / 2026-12-06

- 按用户“开始”授权收尾规则基线并推送 GitHub：`fa13641`（五个范围拆分提交）。既有 IDML 与 12 月 3 日旧交接改动未纳入，远端其他窗口的 PRO-02 更新已保留；版本仍 1.0.17 / Unreleased。
- 本地新增 examples/chinese-microtypography/real-copy：TripMind A 关系的中文编辑稿，不假称既有正式中文文章。沿用网页版心／字号；1440×1778px 自定义阅读页，不是 A4。HTML 1440/390/320 检查与手机标题／控件名断行审校通过。未改 altnvision、网页编辑器或通用导出器。
- PDF 与 PPTX 均 1 页，20 个文字块完整；PPTX 为 20 原生段落文本框＋2 独立图片，字号换算／形状边界／包结构通过。浏览器 PDF 与 LibreOffice 26.2.5.2 独立排版的 PPTX PDF 均提取全文、保留原型链接，字体报告与渲染已检查。一次性副本修改标题并渲染提取通过，正式交付未改。
- CSS nowrap／balance 未当作原生 PPTX 能力；渲染器的行距／基线／部分换行、规则线与超链接颜色差异明确记录。PowerPoint／Keynote／Google Slides GUI、跨系统字体、印刷和读者理解仍未验证。
- 新实稿、源脚本及本轮格式报告仅本地待用户审阅，没有再次推送或部署。规则指南新增了这个有限证据的入口；后续若要发布实稿须明确纳入 PDF／PPTX（当前仓库全局忽略这两类文件），不能只提交 HTML 后误称三种交付都已同步。

## 深入核查 / 2026-12-06 / CLREQ 横排混排

- Codex 继续本地 Folio 迭代；研究 §6.3.3 及相关数字／西文断行、标点、字面章节。新增 references/clreq-horizontal-mixing.md，区分草案需求、Folio 项目选择与当前 Chrome 能力，不把 0.25em、NBSP 或 nowrap 全局化。不改 altnvision、网页编辑器或导出器。
- 新增 clreq-study 边界实验与独立证据；旧小样在 320px、模拟 200% 文字时复现保护片段溢出（340px / 280px）。最小修复是观察文本尺寸和后续字体就绪，重查软保护；同场景已通过。初版截图／QA 原样保留。
- 最终验收：30 个混排边界观察、两组模拟 200% 文字放大，以及原五宽度 30 对文本／选择内容回归通过。qa.json / regression.json 独立保存，未覆盖初版五张截图。未测所有 NBSP 断行或所有 Unicode 禁则，未声称 CLREQ 合规认证。
- 未推送／部署，版本仍 1.0.17 / Unreleased。其他浏览器、真实设备／浏览器缩放及平台导出不在本轮验收范围。现有 IDML 和旧交接改动继续保留。

## 追加迭代 / 2026-12-06 / 中文微排版

- 用户确认按文章启发补充规则与一个可验证小样；本轮仅 Codex，负责 engines/typography-engine.md、SKILL 按需入口、CHANGELOG 和 examples/chinese-microtypography。不改网站、网页编辑器、导出器，也未获本轮 GitHub 推送授权。
- 区分视觉空隙与原文字符；加入字体字面、中文标点、局部语义断行、短尾行、光学居中和分格式验收规则。HTML 小样共享同一文字源，渐进增强可暂停，不插入普通空格、不分发品牌字体、不套固定倍率／居中偏移。
- 独立 Chrome 实测 1440/768/760/390/320px，30 对样本文字及选择文本保持一致，无横溢出，短语保护不跨行。探针在 24px 下增加 12px（仅该环境，不是常量）。鼠标暂停和键盘恢复通过；目视复查修正了“作品集”等指定短语拆分和短尾。证据见示例 output/playwright/qa.json 与五张截图。
- 当前仅本地未提交；版本仍 1.0.17 / Unreleased。其他浏览器、字号放大、中文竖排／蒙古文及 PPTX/PDF/Figma/InDesign 未验证；不把 HTML 表现视为这些格式已支持。原有 IDML 与旧交接内容均保留。

## 当前交接 / 2026-12-06

- 当前任务：仅 Folio 的 TripMind 作品集叙事片段实验；Codex 负责 examples/tripmind-local-replan、内容选择指南与入口索引，没有代理分工。其他窗口的 UX Audit / Design Roundtrip QA 与 altnvision 不在本轮修改范围。
- 仓库无 AGENTS.md；已读取全局与 long-project SOP、SKILL、局部布局指南和双栏案例板已有示例。基线采用 case-study-2-column-board，A 为逐组图文对应，B 为流程/日期范围图解；同一份核心文案和两张原型图源，保留完整截图与裁切坐标/哈希。未增加新布局编号或运行时依赖。
- 公开案例/原型 HTTP 200；案例本地与公开 HTML 同哈希。实测 Translate 才进规则窗，Change D3–D4 进入 Agent；Use this plan 接受提案，之后未找到可见 Undo。小样不承诺 v3/Undo；源站两项 API 404 只记录，不修改源站。旧 TripMind 状态的设备信息不作为本片段事实。
- 9 组浏览器检查通过（1440/390/320 × 基线/A/B）：图片、完整文案、无横溢出、正文不裁切；目视复核桌面/手机。A 暂推荐用于本片段，B 适合强调流程和影响范围。没有真实读者理解测试，不声称速度或成功率提升。证据与耗时详见示例 README、output/playwright/qa.json。
- 用户已确认 A 的图文对应方向并授权 GitHub 同步；这不是读者效果验证或替换 altnvision 的授权。仅提炼可复用选择与移动端验收方法进现有 references/content-layout-selection.md；SKILL 添加按需入口，CHANGELOG 记入 Unreleased。原有 HANDOFF 历史、IDML 工作区改动均保留。版本号未提升，无网站部署。下一步为独立读者复述检查。

## 当前交接 / 2026-12-02

- PRO-02 independent release adaptation on a branch from `7a8c2129d911cff84597230dc02369598c6712df`. The operating skill remains root `SKILL.md` / `SKILL.min.md` at version 1.0.17.
- `release/pro-02/spec.json` allowlists the current skill files. `node scripts/independent-release.mjs --check` reads the repo. `--stage` copies that allowlist outside the product tree. Demos, experiments, and this handoff stay in the development repository.
- Lifecycle recorded by the checker: source draft, packaged false, submitted false, published false, Xiaohongshu not attempted, official packaging unverified. `release/pro-02/acceptance-cases.md` is fictional and model evaluation is pending.
- Measured before commit: `npm ci --ignore-scripts` exit 0; `node scripts/independent-release.mjs --check` exit 0 with 78 files at version 1.0.17; `node --test scripts/*.test.mjs` exit 0, 39 tests, 0 failures. `redapp-cli` was absent from PATH, so official channel packaging stayed unverified.
- Registry write-back stays with the next owner. This commit is source and a pull request only.

## 当前交接 / 2026-11-02

- 后续确认：完整／精简入口加入同一任务的连续迭代规则，无需重复 `/folio` 或点名；继承已确认规格并局部修改，新文章按系列／明确要求继承，丢失上下文先读项目记录。明确不承诺宿主自动加载或永久记忆，修改已发布稿不代表可再次发布；不按每轮重复检查更新。仅本地文档修改，未推送或部署。

- 本轮范围：Codex 更新 skill 的排版前规格确认，不涉及网页编辑器、现有作品、导出器或 GitHub 发布；没有并行代理参与。
- 新增 `references/publication-brief.md`，在完整／精简入口和内容选择流程接入：先确认发布用途、实际尺寸和单位、方向、各文字层级字号和单位、正文栏数；复用已知值，只问缺失项，用户委托的值先建议后确认。
- 已确认字号／栏数属于硬约束；A4 与社交图片分开，杂志风格不等于 A4。20／18／16／14 pt 仅作待确认示例，不设全局默认。统一单位换算及辅助线参数来源，正文容量不足优先续页。
- 修正字体引擎旧的强制 6:1 标题比例与无条件缩稿建议。当前规划脚本不校验字号和分栏，文档明确由后续创作／渲染验收承接，不能将候选结果视为合规证明。
- 验证：skill-creator `quick_validate.py` 通过；更新检查显式离线运行，远端版本未知。尚未用新规格生成实际稿件，未做新的导出渲染验收；网页没有新增规格向导。
- 下一步：用用户确认的实际尺寸／字号／栏数制作代表页，验收再续页。此处以下为历史交接，旧提交和旧待办不是当前工作区事实。

最后提交: `e12b7e4` · 仓库: `github.com/Jorgut/folio`

---

## 已完成

- 仓库重命名 `folio-ppt` → `folio`
- README 全面重写，中英双语单页锚点导航
- Badges: GitHub stars / License / Skill / HTML/PPTX/PDF/Figma/IDML / Claude Code / OpenClaw / Open Code / Codex
- tagline 修正: "Auto-generated layout, manually editable after export"
- 补全所有导出脚本表、工具脚本表
- 恢复 Figma 双模式 (C2D + 本地插件) 完整说明
- 恢复 IDML/InDesign PDF 输出格式
- 增加线框图速写独立段落 + 截图
- Wireframe 模板: 13→17 张卡片 (新增 Chapter/Inset/Table/Pullquote)
- 主题色选项更新 (4旧→8新)
- 清理冗余文件，移除 @figit/dom-to-figma
- 新手引导优化：README / SKILL 改成更明确的“8 页 + HTML first”起手式
- 跨平台兼容补强：
  - `SKILL.md` 增加 frontmatter (`name`, `description`, `version`, `tags`, `compatible_with`)
  - 新增 `SKILL.min.md` 供 prompt-only / low-context 宿主使用
  - 新增 `INSTALL.md` 说明 Claude Code / OpenCode / Codex / 通用 LLM 的安装与降级使用
- 更新核心 v1 已落地：
  - `manifest.json`
  - `VERSION`
  - `CHANGELOG.md`
  - `scripts/check-update.mjs`
  - `scripts/self-update.mjs`
- 更新策略已明确写入文档：
  - 有 startup hook 的宿主可自动检查
  - 无 startup hook 的宿主在 first-use 检查
  - 无脚本/无网络权限的宿主降级为手动更新
- 更新提示增强：
  - 当发现新版本时，先展示具体维护/新增功能（`release_highlights`）
  - 升级决定仍然保留给用户，不做静默升级
- GitHub 推送稳定性修复：新增 `scripts/git-push-gh-auth.sh`
  - 适用于 HTTPS remote 无法交互弹凭证、但 `gh auth status` 已登录的环境
  - 已验证 `--dry-run` 与真实 push 都可用
- topic-only 行为已收紧：
  - 用户只要给出主题，就直接按 `8 页 + Minimal + theme-default + HTML` 起稿
  - 不再先追问章节、风格、输出细节，除非执行被真实阻塞
- 本轮相关提交：
  - `210fdd2` Add cross-platform update core
  - `e12b7e4` Add gh-auth push helper
  - `7609d4a` Show update highlights before upgrade

## 待办

1. **架构评估** — ChatGPT 建议重构为 Design Intelligence Engine:
   - 分层结构: Design Principles / Layout System / Design System / UI Components / Animation / Visual Effects / 3D / Audio / Assets / AI Prompt Library
   - Decision Engine 决策层 (平台→受众→风格→交互)
   - Interaction Pattern Library
   - Visual Style Library (每种风格关联字体/配色/动效/音效等)
   - 需要评估是 monolithic pipeline 还是三个独立层

2. **C2D API Key** — 在 `scripts/.env` 中配置

3. **平台级 adapter（下一阶段）**
   - 目前只有“跨平台更新核心”，还没有平台专属自动触发层
   - 可继续补：Claude Code / OpenCode / Codex / Hermes 的 hook / first-use / manual 行为说明或适配脚本

4. **可选：机器可读 skill manifest 扩展**
   - 如果后续要继续增强跨平台发现能力，可补一个更中性的 `skill.json` / `manifest` 兼容层

5. **待提交的本地改动（尚未 commit/push）**
   - `README.md`：明确 topic-only 请求应直接起稿
   - `SKILL.md`：禁止在主题已给出时先做过度追问
   - `SKILL.min.md`：同步 `1.0.1` 并补上 topic-only 默认行为

## 项目结构

```
folio/
├── index.html          主模板 (16 布局)
├── SKILL.md            AI 指引
├── README.md           本文件 (中英双语)
├── INSTALL.md          跨平台安装/排障说明
├── SKILL.min.md        极简 skill 版本（prompt-only 兜底）
├── manifest.json       更新元数据
├── VERSION             本地版本号
├── CHANGELOG.md        更新记录
├── HANDOFF.md          上下文
├── start.command       启动器
├── design/             设计系统
├── engines/            决策引擎规则 (7 文件)
├── scripts/            导出脚本 + 更新脚本 + Figma 插件
├── templates/          线框图模板
└── references/         设计参考资料
```

## 当前状态备注

- GitHub 上已经有 `manifest.json`，`check-update.mjs` 不再依赖“未来再上传”这个前提
- `scripts/self-update.mjs` 目前要求：
  - 本地是 git clone
  - working tree 干净
  - 允许 `git pull --ff-only`
- 普通 `git push` 在某些非交互环境下仍可能因为 HTTPS 凭证弹窗被禁用而失败；此时直接用：

```bash
bash scripts/git-push-gh-auth.sh
```
- 当前工作区还有 3 个未提交文件：`README.md`、`SKILL.md`、`SKILL.min.md`
- 这些未提交改动的主题是：**用户只给主题时，Folio 应直接起稿，不要先追问一串配置问题**
