# Typography Engine

> 字体系统与排版规则

## 核心原则

1. **已确认规格优先** — 标题、正文及各级文字遵守用户确认的字号和单位；不强制标题／正文倍率。先按 `references/publication-brief.md` 确定用途、页面尺寸和正文栏数。
2. **字体分工明确** — 标题 / 正文 / 元数据各有专用字体
3. **行距与行长** — 按语言、字体、栏宽和阅读场景确定；1.5-1.8 行距与每行 ≤ 80 字符仅是可调整的参考，不覆盖已确认规格。
4. **层级清晰** — 标题 → 副标题 → 正文 → 元数据 → 标注

## Text Fit QA

Treat rendered text boxes as part of the layout geometry.

For every dense slide, table slide, bilingual slide, and final export candidate, check:

| Check | Failure signal |
|------|----------------|
| Bounding box | Text extends outside slide, safe line, or intended text frame |
| Line count | Rendered lines exceed the planned frame height |
| Long line | CJK sentence becomes a single hard-to-scan line; Latin metadata becomes an unbroken strip |
| Shrink-to-fit | PowerPoint or export tooling silently reduces type size to make copy fit |
| Footer safety | Source notes, page numbers, or disclaimers collide with body/caption content |
| Script fit | Chinese and Latin text both remain legible with their actual rendered fonts |
| Export consistency | HTML, PPTX, and PDF preserve line breaks, size, and hierarchy |

Severity:

- `P0`: clipped, hidden, off-slide, or overlapping text.
- `P1`: readable only through excessive shrink, unsafe footer collision, or too-small body/table text.
- `P2`: awkward line breaks, widows/orphans, weak rhythm, or overlong metadata.

Do not use shrink-to-fit as the default fix. Preserve confirmed type sizes and columns; redistribute or add continuation pages. Reducing copy, moving required text into notes, or changing the agreed specifications requires permission.

## 中文微排版 / Chinese Microtypography

在既定版心、字号、分栏之后处理文字细节；不以微排版为由覆盖用户规格。以下默认讨论中文横排。繁简、地区标点习惯和竖排应分别核验，不能外推到蒙古文。保留原文、引文、数字及专有名词；语言与地域使用适当的 `lang` 标注。

### 混排间距与原文分开

- 中文与西文字母、数字之间需要考虑适当空隙，但“视觉间距”不等于“一律插入普通空格”。先检查来源稿件的空格、实际字体和目标排版引擎，再确定由文案还是排版层负责；不全局用正则改写用户文字。
- HTML 可将 `text-autospace: normal` 作为渐进增强，验证实际渲染，而不是仅检测 CSS 支持。它不等于指定固定的四分之一字宽。已有空格、字距及浏览器行为必须一起检查；不要叠加自动加空格脚本和另一套手动 margin。不把可选语法在单一浏览器的表现宣称为全平台一致。
- CLREQ §6.3.3 的行内混排建议有边界：汉字与西文字母／数字相邻时考虑不超过四分之一汉字宽的间距，行首行尾不额外补；中文点号前后及括号内侧不机械插空。该节也列出普通西文空格这一替代方式，其字宽随字体变化；不能改写成“禁止普通空格”或“一律精确 0.25em”。`normal` 主要控制字母／数字交界，不自动完成中文标点压缩、字体校准和所有禁则。
- 不支持时保留可读原稿；若交付环境必须保证间距，选定该格式原生混排设置或经确认的文案策略，再重新验收。URL、代码、标识符、小数、单位和品牌名不能按普通中文正文机械处理。空隙变化后复查断行、选择复制与导出的原文。

### 字体、标点与光学效果

- 相同字号不保证相同视觉字面；实测中文、大小写字母、数字与标点的字重、基线和视觉大小。优先使用已有品牌字体或协调的中西文字体，不套用通用放大比例，也不把字面大小误判成字号错误。缺字与回退字体须检查。
- 全角中文标点不为追求紧凑而批量改成半角；标点压缩或悬挂属于字体／引擎能力，先验证语言和交付格式。不要分发未经许可的品牌定制字体，或从品牌网页提取字体作为项目依赖。
- 居中标题按实际字体、末尾标点和换行逐案检查。不要给所有标题统一右移 `0.5em`，也不要用绝对定位藏标点来掩盖溢出。光学修正是经比较后的局部决定，不是全局默认。

### 断行与短尾行

- 先使用自然断行、合理栏宽与中文行首行尾禁则；网页可按实际需要测试 `line-break: strict`，短标题可测试 `text-wrap: balance`。长正文不因标题的平衡策略而全部重排，不用 `word-break: break-all` 切碎西文。
- 只有实际被拆坏的短产品名、数字单位、语义词组或段末短尾才考虑局部不换行。长名称保留合法断行点；窄屏放不下时按性质解除软保护或重排，不能以 `nowrap` 制造溢出。不要把所有中文词包起来，也不要为满足某个截图宽度给正文写死大量 `<br>`。
- 不换行应区分性质：CLREQ §6.1.2／6.1.4 描述的数字、百分号／度数符号、正负号／货币符号与对应数字，以及西文单词的合法断词边界，不能当作装饰性短语随意放弃；优先重排或报告容器冲突。“14 pt”“210 mm”、多词产品名和段末词组的额外绑定，是需说明的项目策略，不全由 §6.3.3 推导。仅为美观的软保护可在放不下时解除。源稿已有 NBSP 应识别并保留；不自动将普通空格换成 NBSP。
- 重查保护片段不能只监听窗口 `resize`：文字放大、晚到字体和实际文本尺寸变化也会改变容量。可在示例中观察文本框尺寸并复验；它不是通用文本引擎。放大后若解除软保护，仍须检查断词、禁则和语义，不能仅凭无溢出判合格。
- 区分段末剩一两个字的短尾行与跨页／跨栏的孤行、寡行。优先调整局部换行或容器；固定字号不变，内容过满按既有续页规则处理，不删字或无限缩字。

### 按格式验收

HTML 在实际字体与宽度下比较增强前后，检查禁则、短语保护、窄屏与字号放大后的溢出，并确认文本内容／选择复制未被改写。PPTX、PDF、Figma、InDesign 分别使用其原生文字能力并渲染验证；CSS 属性不会自动传入这些格式，PDF 还需检查文字提取。某端未测就标未测。

[TripMind 一页中文实稿验收](../examples/chinese-microtypography/real-copy/README.md)展示了这一过程：同源文字、网页与 PDF／原生 PPTX 的独立检查。该样例为兼顾文件交付明确采用文案空格策略，不能据此给所有用户稿件加空格；PPTX 已分别在 LibreOffice、PowerPoint 与 Keynote 原生渲染和改字验证；Google Slides 另做云字体与局部文字框适配。详情见样例的目标应用报告，不能据此宣称像素级一致或通用兼容。按模板字体、文字框和目标引擎审查断行，不将单一成功案例升级成通用导出器能力。

[对照小样与验收记录](../examples/chinese-microtypography/index.html)保留同源文本、关闭自动空隙的控制组、可暂停的增强组以及实际间距测量；它不是苹果样式复刻，也不证明其他格式已经支持。规则依据：[W3C 中文排版需求](https://www.w3.org/TR/clreq/)与 [CSS Text 的 text-autospace](https://drafts.csswg.org/css-text-4/#text-autospace-property)；[SkyWT 的文章](https://sspai.com/post/115399)用于案例观察，不将其中字体推测或品牌评价视为通用标准。

进一步见 [CLREQ 横排混排采用矩阵](../references/clreq-horizontal-mixing.md)及[边界实验](../examples/chinese-microtypography/clreq-study/index.html)。所研究的 CLREQ 2026-11-04 版本是 Group Note Draft，CSS Text Level 4 引用的是工作草案，不称为强制认证标准；文档建议、Folio 策略与实际已测能力分开记录。


## 字体配对矩阵

| 风格 | 标题 | 正文 | 元数据 | 语感 |
|------|------|------|--------|------|
| **Editorial** | 衬线 (`Playfair Display`) | 无衬线 (`Inter`) | 等宽 | 高级杂志 |
| **Swiss** | 几何无衬线 (`Inter Heavy`) | 几何无衬线 (`Inter`) | 紧凑 | 现代理性 |
| **Minimal** | 细无衬线 (`Helvetica Neue Light`) | 无衬线 (`Helvetica Neue`) | 小字 | 日系简约 |
| **Architectural** | 细衬线 (`Cormorant Garamond`) | 无衬线 (`Inter Light`) | 压缩 | 空间感 |
| **Brutalism** | 粗无衬线（`Impact` / `Arial Black`） | 无衬线 | 大字号 | 大胆直接 |
| **Dark** | 现代无衬线 (`SF Pro Display`) | 细无衬线 (`Inter Light`) | 半透明 | 科技感 |
| **Luxury** | 衬线 (`Playfair Display` / `Didot`) | 细无衬线 (`Inter Thin`) | 大写间距 | 高端感 |
| **Cyberpunk** | 展示字体 (`Orbitron` / `Rajdhani`) | 科技无衬线 | 发光 | 未来感 |

> 模板内置 Google Fonts 加载，按需引入。

## 排版层级

以下仅为未指定字号的屏幕演示参考，不适用于固定 A4／杂志／社交图片规格。已确认字号须使用固定 pt／px 及明确转换，不能由 viewport 或模板自动覆盖。

```
H1: 封面标题     → clamp(3rem, 6vw, 6rem)   字重 700-900
H2: 章节标题     → clamp(2rem, 4vw, 4rem)    字重 700-900
H3: 区块标题     → clamp(1.25rem, 2vw, 2rem) 字重 600-700
H4: 卡片标题     → clamp(1rem, 1.5vw, 1.5rem)字重 600
.lead: 引语     → clamp(1.125rem, 1.5vw, 1.5rem) 字重 400
.body: 正文     → clamp(0.9375rem, 1.1vw, 1.125rem) 字重 400
.caption: 标注  → 0.75rem-0.875rem         字重 400
.meta: 元数据   → 0.625rem-0.75rem         字重 400
```

## 决策规则

```
IF 正式/学术 → 用衬线标题
IF 科技/现代 → 用无衬线
IF 创意/艺术 → 用展示字体或夸张标题
IF 品牌感 → 匹配品牌现有字体
IF 中文内容 → 衬线用 Noto Serif SC，无衬线用 Noto Sans SC
```

## 排版禁忌

- ❌ 标题用细体 + 小字号（没有冲击力）
- ❌ 正文行距 < 1.4（读起来挤）
- ❌ 一行超过 80 个字符（行长过长）
- ❌ 使用超过 3 种不同字体家族
- ❌ 全大写正文（降低可读性）

### 目标应用导入与云字体

- 对带备注的 python-pptx 输出，检查 notes-master 关系是否在 presentation.xml 中登记；本样例通过最小登记修复 Keynote 导入，未改变页面几何或删除备注。必须在实际 Keynote 中开文件验证，不能把 ZIP／文本检查当作导入通过。原生自动化需要正确传递文件访问权限；先使用已知可打开文件作正向对照，避免把访问错误当格式损坏。
- 云端字体替代后复查全部原生段落、字号及实际渲染。仅调整实测出问题的文字框或经确认的内容流；不要批量缩字、拆行文本框或插隐藏字符。样例的 92.5%／95% 框宽是当前字体下的个案适配，不是全局布局参数。
- 原生编辑文本、PDF 显示和 PDF 复制文本是三种独立证据。本样例的 Google Noto PDF 曾出现兼容字形编码，后续 Arial 与实测回退字体的导出通过双提取器原文检查。保留旧 PDF 为负例；检查只忽略版面空白，不以 NFKC／字形替换掩盖源字符改变。字体或引擎变化后应重新验收，不能把本页成功推广为通用保证。
