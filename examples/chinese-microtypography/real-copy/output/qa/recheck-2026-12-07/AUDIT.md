# Folio 本轮完成审计 · 2026-12-07

范围：TripMind 单一叙事片段的基线／A／B 对照、已确认 A 方向、中文横排微排版规则及一页真实中文稿的 HTML／PDF／原生 PPTX 验收。不是整个历史产品路线图，也不包括网页编辑器改造、altnvision 发布或新增布局编号。

| 验收项 | 证据 | 状态 |
|---|---|---|
| 事实与素材来源、原型入口 | tripmind-local-replan/content.json、素材哈希、README | 已核对 |
| 基线及两份同内容小样、选择依据 | tripmind-local-replan 的 baseline/paired/diagram；用户选择 A | 已完成；非读者效果试验 |
| 桌面与移动端结构比较 | 原有 1440/390/320 × 3 小样报告 | 已完成 |
| CLREQ 规则与能力边界 | references/clreq-horizontal-mixing.md；clreq-study | 已完成；无合规认证声明 |
| 真实中文稿、独立格式生成 | real-copy/index.html、PDF、native PPTX | 已完成；仅本地 |
| 完整新目录复现 | source/run_acceptance.py；recheck-2026-12-07/stages.json | 8 阶段成功，约 15.6 秒（本机单样本） |
| 完整段落、字号、边界与图片 | formats.json；包结构旧报告零发现 | 已完成，20 原生文字块＋2 独立图片 |
| 文件级编辑并独立渲染 | formats.json/editProbe | 已完成，标题“只”→“仅”，正式文件未改 |
| 检查器正负案例 | verifier-tests.json | 正常文件接受；改字／错字号／缺图均拒绝，4/4 |
| 保持接受稿 | visual-regression.json；geometry 与旧稿逐项一致 | 两个手机图、两个 PDF 渲染像素一致；桌面 HTML 图仅截图区域有像素差异，几何一致，已目视检查；不宣称全截图像素一致 |
| 发布边界 | 原规则基线 fa13641 已同步；新增实稿未提交 | 保持本地待审阅，不部署 |

未验收且不纳入本轮完成声明：PowerPoint／Keynote／Google Slides GUI 编辑、跨系统字体回退、真实读者理解、Safari／Firefox、印刷交付。此页独立渲染由 LibreOffice 完成；不能称为全部格式或应用兼容。

源脚本不新增依赖、不安装软件；CLI 与 LibreOffice 路径由参数传入。生成目录必须不存在，避免覆盖已接受文件。临时 HTTP 服务与指定浏览器会话在 finally 中关闭；不关闭用户既有服务。失败的初次沙盒 bind 尝试保留在工作目录，取得环境权限后完整通过，未改业务逻辑绕过限制。

后续若用户要扩大验证，应单独选择目标应用或实际发布规格。新中文稿是否公开仍需用户确认；当前任务无需为此自动上传。
