# 一页真实中文图文：跨格式验收

最新状态（2026-12-10）：Keynote 直接导入已修复；Google Slides 的本页 PDF 文字复制问题也已修复。两套提取器无需 Unicode 替换即可覆盖 20 段原文。下面保留分阶段验收记录，当前结果以[最新文字保真报告](output/qa/pdf-fidelity-2026-12-10/README.md)为准。本轮已纳入 GitHub 同步范围；不包含网站部署或新版本发布。

2026-12-06。基于 Folio 已核对的 TripMind A 方案，以真实项目片段写成中文编辑稿；它是排版验收稿，不冒充项目已有的正式中文文章。未修改或部署 altnvision，未新增功能、研究结论或商业成效。微排版规则基线已推送 `fa13641`；这一页实稿及格式验收是后续本地样例，尚未提交。

## 打开与下载

- [响应式 HTML](index.html)
- [阅读 PDF](output/pdf/tripmind-zh-html.pdf)
- [Google Slides PDF（文字复制修复）](output/pdf/tripmind-zh-google-pdf-safe.pdf) · [原生 Slides](https://docs.google.com/presentation/d/1gBBFTHVuJN4of8nMYGlbszMi-ooPFruq_B7QA63SaXk/edit)
- [原生可编辑 PPTX（Keynote 兼容修复）](output/pptx/tripmind-zh-native-keynote-compatible.pptx) · [初稿对照](output/pptx/tripmind-zh-native.pptx)
- [LibreOffice 对 PPTX 的独立渲染](output/lo/tripmind-zh-native.pdf)：仅用于比较，不是另一版文章。
- [自动检查记录](output/qa/formats.json)、[包结构检查](output/qa/pptx-integrity.json)、[实际页面几何](geometry.json)。

## 内容与几何

事实来自 `examples/tripmind-local-replan/content.json` 和公开 TripMind 案例：四项规则、D3–D4 调整范围、其他五天保持住宿接驳、先预览再由旅行者确认。保留 Translate、Confirm & replan、Keep current、Use this plan 的实际名称和原型链接；不加入未经确认的 Undo／版本承诺。图片来自同一已核对材料，哈希见 `provenance.json`。中文是本轮编辑译稿，保留事实，非用户测试结论。

沿用 A 的关系：解释 → 对应截图 → 下一组解释 → 对应截图。网页版心为 1184 CSS px，外框 1232px；1440px 视口下纸面总高 1778px。主文 18px（13.5pt），引言 20px（15pt），小标题 26px（19.5pt），大标题 56px（42pt）；手机大标题 36px。大标题实际字体需要更大行高，已调整至 1.45，不靠缩字掩盖问题。HTML 显示 1440／390／320px 均检查；手机会重排图文，不缩小整张桌面图。

PDF 和 PPTX 使用同一 1440×1778px 几何，约 1080×1333.5pt；这是网页阅读页的自定义纸面，**不是 A4 或印厂就绪文件**。PDF 引擎存在不足 1pt 的纸面舍入差异。若要印刷或社交平台固定尺寸，需要另定规格，不能直接把这个验证文件当成相应成品。

## 微排版如何实际落地

- 中文编辑稿明确使用中西文空格，三种格式共享同一文字源；不依赖 PPTX 复制浏览器 CSS 的自动空隙。没有隐藏字符改稿。
- 网页只局部保护 UI 名称、关键日期、数字词组和指定短语；超过容器则解除软保护。标题使用平衡换行并逐宽度检查，避免单字尾行。没有批量包裹中文词语。
- PPTX 使用完整段落文本框、独立图片，字号从 CSS px 显式换算为 pt，关闭自动缩字。**CSS nowrap／balance 不会原样进入 PPTX**，其实际断行由 LibreOffice 单独渲染检查。没有把每行文字拆成单独图片或文本形状。
- 使用本机 `Arial Unicode MS`，不附送字体文件。两个 PDF 的字体报告显示已嵌入；PPTX 引用字体，换到缺少该字体的机器可能回退并改变换行。不能凭当前结果承诺跨系统一致。

## 首轮验收结果（2026-12-06）

| 项目 | 结果与边界 |
|---|---|
| HTML | 1440／390／320px 无横溢出／文字框裁切；目视检查图文配对与标题、控件名断行 |
| 阅读 PDF | 1 页，20 个文字块均可提取，原型链接保留，已渲染目视检查 |
| PPTX 文件 | 1 页，20 个原生文本框＋2 张独立图像；原文逐框一致，字号换算一致，所有形状在画布内；包结构零发现 |
| PPTX 独立渲染 | LibreOffice 26.2.5.2 输出 1 页，20 个文字块无缺失，链接保留；目视检查没有缺字、遮挡或丢段 |
| 可编辑性探针 | 一次性副本中将标题“只”改为“仅”，再由 LibreOffice 渲染，提取到修改后的标题。正式文件未改；这是文件级编辑测试，不是 PowerPoint GUI 操作验收 |

两种 PDF 的内容与图文关系一致，但行距、基线、个别换行、分隔线和链接默认颜色不完全一致。没有宣称像素级一致；也未声称 HTML 规则已成为通用 PPTX 引擎。原始截图中的英语属于原型证据，不可按本页新文字编辑；作者新写的中文、标题、图注和入口均为真实文本。

首轮尚未验证目标应用；之后的 PowerPoint／Keynote 原生脚本、Google Slides API 编辑与渲染结果见后续记录。当前仍未验证鼠标交互／图片替换、其他操作系统／字体、全部 Unicode 禁则、打印色彩／出血、屏幕阅读器及读者理解效果。当前可作为**一页跨格式本地样例**，不能升级成“所有输出格式已完全兼容”的结论。

## 复现

源码脚本保留在 `source/`。`build.py` 接受明确的 `--source`（TripMind 参考目录）与 `--output`（新目录）；`native_pptx.py --root` 和 `verify_formats.py --root` 接受生成目录。Python 依赖 python-pptx、pypdf；PDF 使用浏览器打印和 Poppler，PPTX 独立渲染需要已安装 LibreOffice。没有为了本轮安装依赖或改变系统字体。

`inspect.js` 是 Playwright CLI snippet，测试服务端口 4395；从包含 `deliverable/` 的独立工作目录执行，服务指向该目录。该脚本会保存截图和 PDF，用新工作目录保留已接受结果。它测量完整段落，而非按行切碎文字。几何保存后再生成 PPTX，并分别核对两个 PDF。不要仅检查提取文本而跳过渲染。

![PDF 阅读页](output/qa/pdf-html.jpg)

![PPTX 独立渲染](output/qa/pdf-pptx.jpg)

## 2026-12-07 可复现验收补齐

新增 `source/run_acceptance.py`，在**不存在的新目录**完成生成、三宽度检查、PDF、原生 PPTX、独立渲染及可编辑性验证。路径均由参数传入，不安装依赖。示例（将路径换成本机实际路径）：

```sh
python3 source/run_acceptance.py --source /path/to/folio/examples/tripmind-local-replan --output /path/to/new-output --playwright-cli /path/to/playwright-cli --soffice /path/to/soffice
python3 source/test_verifier.py --root /path/to/new-output --soffice /path/to/soffice
```

脚本使用已安装的 Playwright CLI、Chrome、LibreOffice、Poppler 和 Python 包；不经过通用导出器。`verify_formats.py` 现在也需要 `--soffice`，会在一次性副本中改标题、独立渲染并把结果写进 `formats.json/editProbe`，不会修改正式 PPTX。辅助服务与专用浏览器会话结束后关闭。

[本轮审计](output/qa/recheck-2026-12-07/AUDIT.md)与[正负案例](output/qa/recheck-2026-12-07/verifier-tests.json)：正常文件接受，改字、错字号、缺图均拒绝。重新生成的几何与原稿一致，两张手机图和两个 PDF 渲染像素一致；桌面 HTML 截图的图像区域有像素差异，已目视检查，不宣称全截图像素一致。原交付未覆盖，完整新产物保留在本地验收工作目录。

## 2026-12-08 目标应用实测

[完整应用兼容性报告](output/qa/native-apps-2026-12-08/README.md)。PowerPoint 16.115.3 已通过本页的原生打开、修改标题和 PDF 渲染；Keynote 16.0 拒绝原始 PPTX，PowerPoint 另存后的副本可打开、编辑和渲染，尚未修复直接导入。Google Slides 原生导入保留 20 个文字框与 2 张图，API 编辑／恢复通过，但字体替换且出现逗号行首，视觉验收未通过。三者测试 PDF 均保留完整文案及原型链接。以上是原生脚本／API 编辑，不是鼠标交互、图片替换或全平台兼容验收。正式交付未覆盖，未推送或部署。

## 2026-12-08 兼容修复与回归

[修复报告](output/qa/compat-fix-2026-12-08/README.md)。生成器补齐备注母版登记，新文件无需 PowerPoint 中转即可直接导入 Keynote；包对比证明仅增加该登记，所有页面内容与几何未变。PowerPoint／Keynote 的原生打开、改标题、PDF 渲染与链接回归均通过。格式验证器新增缺失备注母版登记反例，正负案例 5/5，辅助函数测试 2/2。

Google Slides 使用已验证的 Noto Sans SC，并仅把两段实测断行有问题的正文框收窄 5%；不缩字号、不改文案。新导入副本的 20 段原文与字号逐项一致，可编辑／恢复，图文关系和禁则已目视及检查脚本复核。这个 5% 是本页适配结果，不可全局套用。

Google PDF 的个别字会编码为外形相同的兼容字符，不能称为 PDF 复制文本逐码一致；要求准确提取原文时继续使用本页浏览器阅读 PDF。原始交付与首轮失败记录保留，新增修复文件独立保存。本次未推送／部署，也未声称跨操作系统或 GUI 图片替换已验收。

## 2026-12-10 Google PDF 文字复制修复

[报告与严格验收](output/qa/pdf-fidelity-2026-12-10/README.md)：本页云端字体请求改用 Arial，实际 PDF 嵌入 ArialMT／MS-PGothic／SimHei；两个问题框宽分别为原 480px 的 92.5%／95%，不缩字号或改字。两个独立提取器均覆盖 20 段源文字，仅忽略版面空白，不做 NFKC、偏旁／字形／连字／破折号替换。原生 Slides 逐字保留原文和字号，图像与其余几何不变；原型链接及字体嵌入通过。

四个正负案例通过，包括拒绝实际存在兼容字形编码问题的旧 Noto PDF。新导出画面与先前接受的 Arial-fit 预览像素相同；补丁重复生成不会继续缩窄框。中断的标题恢复与重命名已完成并读回验证。此前 Noto 结果作为历史反例保留，不能将本页结果推广为所有字体、文章或未来 Google 渲染器都完全一致。
