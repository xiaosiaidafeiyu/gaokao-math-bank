# 新试卷接入工作流程

> 适用场景：用户再发来一套高考数学试卷（如 2024 年新课标Ⅰ卷），需要把它做成和现有
> 2025、2026 两套试卷一样可用的网页：**首页选试卷 → 试卷页按知识点选题 → 题目 → 交互讲解 / 视频讲解**。

这份文档把一次“加一整套试卷”的重复动作固定下来，尤其是 **视频讲解默认必须带图示动画**。
以后新增内容先按本流程走，最后用检查脚本和回归测试验证，再发布。

---

## 0. 一句话流程

1. 读卷、核对题面与答案；
2. 按题型做交互讲解（3D 或可操作面板）；
3. 写白板视频讲稿，**每题加图示动画**，预览确认后渲染；
4. 把视频放到该试卷独立的 `videoRoot`，接入题库；
5. 本地回归 → 转 720p → 打包 → 更新 CDN → 发布 → 公网回归；
6. 更新 README、DEPLOY、二维码缓存参数。

---

## 1. 先读卷并核对，别急着写代码

- 输入常用 `.docx`；先用 `python-docx` 读段落和表格，确认实际有哪些题。已知这份 2025 年卷的 docx 虽然写“共 6 小题”，实际只有 15–19 题，所以**以文件实际内容和公开原卷共同核对**为准。
- 很多公式是 OLE 嵌入对象或图片，不能只靠纯文本提取。看到缺公式、图片型的题干时，按原文排版 + 公开原卷 + 多种解析交叉确认；记下版本差异。
- 每道题完成后，用 sympy 或数值验证至少一次关键答案；题面、答案卡、讲解步骤、视频口播四处要一致。
- 发现录入错误时，在 README 的“核对说明”里注明采用哪个版本，不要悄悄改题。

## 2. 题目数据与分类

在 `src/build_bank.py` 中给新试卷增加一个 `papers[]` 条目，至少包含：

```json
{
  "id": "2024-n1-math",
  "year": 2024,
  "paper": "新课标Ⅰ卷",
  "alias": "全国一卷",
  "name": "2024 新课标Ⅰ卷（全国一卷） · 数学",
  "examName": "2024 年普通高等学校招生全国统一考试（新课标Ⅰ卷）",
  "note": "解答题 15–19 · 5 题已收录 · 3D/交互讲解与视频",
  "videoRoot": "videos/2024"
}
```

每一题登记：

- `number / score / type / topic / title / subtitle / tags / accent / accentSoft`
- `statementHtml`：题干和每个小问（公式用 LaTeX）
- `parts[]`：题目页侧栏的小问摘要；摘要不能漏掉求值所需的条件（例如 2026 第 15 题小问摘要曾漏掉 45°，已修）
- `viewer`：交互讲解数据
- `figureSvg` / `figureCaption`：题目页的静态示意图，可选

**分类**按题目的核心知识板块放到 `topic`，一套卷通常 5 类左右，例如“概率与统计、数列与导数、立体几何、解析几何、三角函数与导数”。试卷页会自动按 `topic` 分组，不需要改页面代码。

### 交互讲解选型

| 题目特征 | 现有实现 | 数据/代码 |
|---|---|---|
| 立体几何，有空间关系 | Three.js 3D 可旋转模型 | `viewer.js`，参考 2026 Q15/Q16、`src/build_2025_q17.py` |
| 概率统计 | 可切换面板（如条件概率 / 独立性检验） | `visuals2025.js` 的 `contingency` |
| 数列 / 级数 | 可拖参数、逐项求和 | `visuals2025.js` 的 `series` |
| 椭圆 / 轨迹圆 / 距离最值 | Canvas 可拖动点 | `visuals2025.js` 的 `circle-ellipse`，或 `visuals.js` 的 2026 `ellipse` |
| 三角函数 / 函数图象 | Canvas 函数图 + 单位圆 | `visuals2025.js` 的 `trig` |
| 通用概率 / 分布 | 分布柱状图探索 | `visuals.js` 的 `probability` |

如果新题型需要新的交互面板：在 `src/visuals*.js` 写工厂函数（返回 `onStep(index, step)` 和 `destroy()`），在 `src/rich-viewer.js` 里按 `visual.type` 挂载；纯 HTML 控件或 Canvas 都可以，但必须真的能拖/能点/读数会变，不能只换成一张静态图。新增文件记得导入到 `rich-viewer.js`。

## 3. 视频讲解：默认必须有图示动画

视频沿用统一的 `edu-math-video` **whiteboard 白板**模板和 `edge`（zh-CN-XiaoxiaoNeural）音色。
视频目录不是随意共享的，每套试卷必须有自己的 `videoRoot`，例如：

- 2026：`videos/q15/`；`videoRoot = "videos"`
- 2025：`videos/2025/q15/`；`videoRoot = "videos/2025"`
- 以后新增 2024：`videos/2024/q15/`；`videoRoot = "videos/2024"`

题号在不同年份会重复（都有 q15–q19），**不能只按 qid 找视频**；`build_bank.py` 用 `paper.videoRoot` 定位。

### 3.1 图示动画是默认要求

从本工作流程生效起，新做视频默认要在 `lesson.json` 里写 `figure`，并且至少有一个 `fig` 或 `cam` 动作：

- 3D 立体几何：`solid3d`；用 `fig: "poly"/"seg"/"point"` 跟口播高亮关键线面，用 `cam` 转动到能看清关系的角度。
- 平面几何 / 解三角形：`plane2d`；用 `seg`、`poly`、`rt`、`angle`、`par`、`point` 等动作。
- 函数 / 导数 / 三角 / 解析几何：`graph`；用 `fig: "curve"` 逐段画曲线，再用 `seg`、`point`、`dot` 标记关键点/辅助线。
- 图示在口播讲到时才出现，用 `"at": "关键词"` 与朗读同步；不要只在第一句贴一张静态图。`"cam"` 是动画，`"fig"` 画线/画曲线/画直角标记也是动画。
- 确实没有自然图形的纯代数题，可以在 `lesson.meta` 里明确豁免：

  ```json
  "figurePolicy": "board-only",
  "figureReason": "纯代数推导，没有自然几何/函数图像，板书即可说明"
  ```

  这是有意豁免，不是为了省事。能画一个有意义的图（哪怕只是数轴、函数草图、步骤关系图）就画。
- 发布前运行：

  ```powershell
  node src\check-video-figures.mjs
  ```

  它会列出每段视频的图示类型、`fig/cam` 动画动作数量；**没有图示且没有登记豁免的新视频会直接报错**。2025 Q15/Q18/Q19 与 2026 Q17/Q18/Q19 已按本流程补上图示动画；目前仅 2025 Q16 仍在 `LEGACY_BOARD_ONLY` 中登记为历史纯板书视频。

### 3.2 三种 figure 的最小写法

几何图参考本项目的实际视频：

- 3D：`videos/2025/q17/lesson.json`（四棱锥、外接球心、异面直线角）
- 3D：`videos/q15/lesson.json`（2026 直三棱柱）
- 2D：`videos/q16/lesson.json`（2026 解三角形）
- 函数 `graph` 的技能示例：`$skill\lesson\examples\parabola\lesson.json`（`$skill = D:\DeepSeekHarness\workspace\.dsh\skills\edu-math-video`）

一个函数图的最小骨架：

```json
"figure": {
  "type": "graph",
  "view": { "xmin": -3, "xmax": 3, "ymin": -6, "ymax": 6 },
  "points": {},
  "labels": false
},
"scenes": [{
  "title": "第(1)问",
  "beats": [{
    "say": "我们画出函数图像，观察它的最高点。",
    "do": [
      { "fig": "curve", "f": "5*cos(x)-cos(5*x)", "from": -3.14, "to": 3.14, "role": "key", "label": "y=f(x)", "at": "画出" },
      { "fig": "point", "name": "M", "pos": [0.52, 5.2] },
      { "fig": "dot", "p": "M", "at": "最高点" },
      { "fig": "label", "p": "M", "text": "最高点" }
    ]
  }]
}]
```

一个 3D 动画的最小骨架：

```json
"figure": {
  "type": "solid3d",
  "points": { "A": [0,0,0], "B": [2,0,0], "D": [0,2,0], "P": [0,0,2] },
  "faces": [["A","B","D"], ["P","A","B"], ["P","B","D"], ["P","D","A"]],
  "camera": { "home": { "az": 235, "el": 24 } }
},
"beats": [{
  "say": "我们转到正面，看平面 PAB 和线段 AD 的关系。",
  "do": [
    { "fig": "poly", "pts": ["P","A","B"], "role": "plane", "at": "平面" },
    { "fig": "seg", "a": "A", "b": "D", "role": "key", "at": "AD" },
    { "cam": "face", "target": ["P","A","B"], "tag": "正对平面 PAB", "at": "转到" }
  ]
}]
```

蓝色/红色/绿色等角色、`rt/par/angle/point/curve` 动作的完整写法见技能文档：

`D:\DeepSeekHarness\workspace\.dsh\skills\edu-math-video\lesson\reference\figures.md`

### 3.3 制作顺序

```powershell
$skill = 'D:\DeepSeekHarness\workspace\.dsh\skills\edu-math-video'
$proj  = 'D:\DeepSeekHarness\workspace\gaokao-math-bank\videos\2024\q15'
$env:PY = 'D:\DeepSeekHarness\home\dsh-runtimes\dsh-primary-runtime\dependencies\python\python.exe'
$env:PYTHONPATH = 'D:\DeepSeekHarness\workspace\.py-libs'
$env:PYTHONUTF8 = '1'
$env:FFMPEG = 'D:\HyperFrames\tools\ffmpeg\bin\ffmpeg.exe'

# 1) 先做无声预览，检查 warnings / layout（必须清零）
node "$skill\lesson\scripts\make.mjs" "$proj\lesson.json" --preview

# 2) 编排/图示/读音没问题后，合成正式配音 + preview.html
node "$skill\lesson\scripts\make.mjs" "$proj\lesson.json"

# 3) 渲染 MP4；whiteboard 白板风格约需视频时长数倍时间
node "$skill\lesson\scripts\render.mjs" "$proj"

# 4) 所有新视频都完成后，统一转 720p（2026/2025 已转码的会自动跳过）
powershell -NoProfile -ExecutionPolicy Bypass -File src\optimize-mobile-videos.ps1
```

预览阶段要把 `warnings`、`layout` 清零。字体较大的 `\dfrac` 行、大量板书可能报 `overflow-x/y`，拆行或精简；图上标签报重叠时换 `camera.home`、`zoom` 或减少同屏线段。当前机器视觉读图能力不可用时，用生成的 `check/sheet_*.png` 做 OCR 抽查，并让程序化布局检查作为底线。

## 4. 把视频接进题库

- 视频四件套：`video.mp4`、`cover.png`、`timeline.json`、`subtitles.srt`，缺一不接；`build_bank.py` 会自动从 `timeline.json` 取时长、章节、音色/风格信息。
- 新试卷必须有独立的 `videoRoot`；不要复制到别的年份的 `qXX/` 目录。
- 更新脚本时注意：
  - `src/optimize-mobile-videos.ps1` 的 `$groups` 要加上新 `videoRoot`；
  - `src/make-dist.ps1` 的 `$groups` 也要加上新 `videoRoot`；
  - 视频 QA 测试按试卷路径使用 `videos/<year>/qXX/…`。
- CDN：视频优先走 Gcore/jsDelivr。新增视频后，先把含视频的提交发布到 GitHub，得到提交号；把 `src/build_bank.py` 的 `VIDEO_CDN_BASE` 更新到这个提交，再重新构建/发布。视频未 Ready 的题会自动显示“视频待补充”，不会出现死链；发布前用检查脚本确保新题视频不缺四件套。
- 换音色/换风格同样走本流程：改配置 → 重新配音 → 重新渲染 → 转码 → 接入 → 发布；不能只替换现有 MP4 的音轨，因为字幕已烧录、章节时间按配音长度计算。

## 5. 必跑的检查

```powershell
# 图示动画策略（新视频没有 figure 会失败）
node src\check-video-figures.mjs

# 构建与打包（按当前项目脚本；2024 新题按实际脚本名替换）
& $py 'src\build_bank.py'
node src\build.mjs
powershell -NoProfile -ExecutionPolicy Bypass -File src\make-dist.ps1
```

然后至少做：

- 新试卷的 **桌面 + 390px 手机宽度**回归：首页 → 试卷 → 题目 → 三页签，讲解每一步切换，无横向溢出 / MathJax 错误；
- 新试卷的 **视频本地 QA**：1280×720、duration 与 timeline 一致、章节 seek+play、poster/SRT 路径正确、字幕无拼音标注泄漏；
- 2026/2025 既有回归，确认没有被新数据破坏；
- 公网重新验证：首页、新试卷、新视频、旧视频都可用；线上索引哈希与本地一致；必要时增加 `?v=` 缓存版本并重生成二维码；
- 更新 README、DEPLOY 的发布记录，不留“发布后由队长补充”之类占位符。

## 6. 每一步的产物（便于检查有没有漏）

| 阶段 | 产物 |
|---|---|
| 题面核对 | `src/build_bank.py` 中的题面/parts/答案标记；核对说明 |
| 交互讲解 | `src/data/.../qXX.json`（3D model 或 rich visual steps） |
| 视频讲稿/配音 | `videos/<year>/qXX/lesson.json`、`timeline.json`、`subtitles.srt` |
| 视频成品 | `video.mp4`（先 1080p，转码后 720p）、`cover.png`、`video-master-1080p.mp4` |
| 页面 | `src/data/bank.json`、`index.html` |
| 测试 | 点击流、交互、视频 QA、公网脚本（`.tmp/`、`.deploy/`） |
| 发布 | `dist/`、`gaokao-math-bank-public.zip`、新 `?v=` 二维码与 README/DEPLOY 记录 |

## 7. 当前图示覆盖与存量说明

到 2026-12-30，10 段视频中 9 段已带图示动画：

- 2026 Q15（solid3d）、Q16（plane2d）、Q17（graph：分布柱状图）、Q18（graph：椭圆与动直线）、Q19（graph：分段/奇函数图象）
- 2025 Q17（solid3d）、Q15（graph：条件概率对比条形图）、Q18（graph：椭圆/轨迹圆）、Q19（graph：函数图象与峰值）

目前只剩 **2025 Q16** 为历史纯板书视频（在 `src/check-video-figures.mjs` 的 `LEGACY_BOARD_ONLY` 中登记）；以后若重做，按本流程的“数列/部分和”思路补一个图示即可，补上 `figure` 后会自动从 legacy 转为合格项。新试卷默认不再享受 legacy 豁免。
