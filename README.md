# 高考数学 · 真题交互库

一个可以持续往里加题的「选择试卷 → 选择题目 → 看题 → 交互讲解 / 视频讲解」学习网页。

目前收录 **2024、2025、2026 三套新课标Ⅰ卷的解答题 15–19，共 15 道题**，全部配有交互讲解。三套试卷的 5 题均配有白板教学视频，十五段视频已全部接入并可播放；交互讲解包括交互面板、Three.js 3D 模型与分步证明（时长见第 1 节）。每道已配讲解的题有三种模式：**题目**、**交互讲解**（3D / 可拖动的参数探索 / 图表 / 分步证明）、**视频讲解**（带中文配音的白板视频）。在电脑上使用不需要联网；`index.html` 内联了 JS、CSS、题库数据、MathJax 和 Three.js，视频从同目录的 `videos/`（2026 年）、`videos/2025/`（2025 年）与 `videos/2024/`（2024 年）文件夹读取。

**在电脑上打开 `index.html` 即可**。如果要分享给别人，请带上整个 `gaokao-math-bank/` 文件夹，至少要有 `index.html` 和三套试卷每题（`videos/qXX/`、`videos/2025/qXX/`、`videos/2024/qXX/`）的 `video.mp4`、`cover.png`、`subtitles.srt`。只拷走 `index.html` 时，题目和交互讲解仍然可用，但视频无法播放。

> **线上地址（手机 / 微信可直接打开）：** <https://xiaosiaidafeiyu.github.io/gaokao-math-bank/?v=8>
>
> 缓存刷新参数：`?v=8`（链接与二维码图片均已采用该版本）。
>
> 站点已发布到 GitHub Pages，公开仓库是 [xiaosiaidafeiyu/gaokao-math-bank](https://github.com/xiaosiaidafeiyu/gaokao-math-bank)。在微信里请打开这个网址或扫它的二维码，不要点开 `index.html` 文件。更新时重新构建并更新仓库的 `main` 分支，GitHub Pages 会自动发布到同一网址；发布目录 `dist/`、压缩包和上传步骤见 [DEPLOY.md](DEPLOY.md)。本次发布的 CDN commit、线上索引哈希、部署 commit 与公网测试结果见第 3 节末尾的「本轮发布记录」。

> **以后更新试卷：** 在 DSH 里直接说「按试卷更新工作流，……」，会调用本机技能 `gaokao-math-bank-update`；人工查阅用 **[ADD_PAPER_WORKFLOW.md](ADD_PAPER_WORKFLOW.md)**。新视频默认必须带图示动画；发布前运行 `node src\check-video-figures.mjs`。

![微信二维码](gaokao-math-bank-qrcode.png)

> 二维码图片：`gaokao-math-bank-qrcode.png`，已按 `?v=8` 重新生成，扫码即可打开最新版。

---

## 1. 目前已收录

共 **3 套试卷、15 道解答题**。三套试卷的 15–19 题均已配交互讲解；2026、2025、2024 各五段白板教学视频均已接入并可播放，共 15 段。

| 年份 / 试卷 | 题号 | 分值 | 主题 | 小问标注 | 交互讲解 | 视频讲解 |
|---|---|---|---|---|---|---|
| 2026 新课标Ⅰ卷（全国一卷） | 15 | 13 分 | 立体几何：线面平行、线面角、点到平面距离 | (1)(2) | 3D 讲解 | 白板视频 · 3:16 |
| 2026 新课标Ⅰ卷（全国一卷） | 16 | 15 分 | 解三角形：余弦定理、正弦定理、勾股定理 | (1)(2) | 3D 讲解 | 白板视频 · 2:44 |
| 2026 新课标Ⅰ卷（全国一卷） | 17 | 15 分 | 概率统计：投篮停止次数、分布列与条件概率 | (1)(2)，其中 (2) 含 (i)(ii) | 交互分布图（4 步） | 白板视频 · 3:24 |
| 2026 新课标Ⅰ卷（全国一卷） | 18 | 17 分 | 解析几何：椭圆方程、面积比与角的最值 | (1)(2)，其中 (2) 含 (i)(ii) | 交互椭圆坐标图（5 步） | 白板视频 · 3:37 |
| 2026 新课标Ⅰ卷（全国一卷） | 19 | 17 分 | 函数与集合：集合 $D(x_0)$ 与单调性证明 | (1)(2)(3)，其中 (3) 含 (i)(ii) | 分步证明 + 图示（7 步） | 白板视频 · 5:42 |

2026 年的五道大题归在「**2026 新课标Ⅰ卷（全国一卷） · 数学**」这张试卷下；每道题都在页面上标了分值和小问标签，并配有白板视频。答案见下方「2026 五题答案速览」。

> 原卷 docx 中的解答题没有渲染出 (1)(2) 等小问编号；本项目按原卷的段落结构补齐了这些标签。2026 五道大题现在都配有交互讲解和视频讲解。

### 2026 五题复核记录（已进入最终线上）

- **答案无误**：2026 五题答案与五段视频内容本身核对无误（答案见下方答案速览）。
- **Q19「左/右移」与区间平移方向**：修复 `D(−1)` 的原文表述和区间平移方向。由 $f(x)>\frac12$ 得 $x\in(-1,\frac12)$，令 $x=-1+d$（即把区间右移 $1$），得到 $D(-1)=(0,\frac32)$；两个端点取不到，图中以空心圆表示。
- **Q19 奇函数左支补至近 0**：修复奇函数示意图左侧分支的缺口，左支补到靠近 $0$ 的位置——原点处 $f(0)=0$，而 $x\to0^-$、$x\to0^+$ 的极限分别为 $1$、$-1$。
- **Q19 讲解步骤 4 加入①②条件回顾**：在第 (3)(i) 的证明前回顾题设条件①「若 $f(x_1)\le f(x_2)$，则 $D(x_2)\subseteq D(x_1)$」与条件②「当 $0<x<1$ 时，$f(x)<f(0)$」，并在反证过程中对应引用。
- **Q15 parts[1] 补 45° 条件**：`build_bank.py` 中 Q15 的 `parts` 小问摘要补齐第 (2) 问「直线 $DE$ 与平面 $ACC_1A_1$ 所成的角为 $45^\circ$」的条件，与题面一致。
- **Q16 3D 模型真实比例 + E/B 两侧坐标校验**：`build_q16.py` 将 3D 模型改为真实比例（`SCALE = 1.0`，使用坐标计算得到的真实点），并在讲解中补充坐标校验，说明 $E$ 与 $B$ 分居直线 $AC$ 两侧，从而确定 $\angle DAE=90^\circ-A$ 等角关系。

### 2025 五题：交互升级 + 白板视频

| 年份 / 试卷 | 题号 | 分值 | 主题 | 小问标注 | 交互讲解 | 视频讲解 |
|---|---|---|---|---|---|---|
| 2025 新课标Ⅰ卷（全国一卷） | 15 | 13 分 | 概率与统计：列联表、条件概率、独立性检验 | (1)(2) | 可切换「条件概率 / 独立性检验」的交互面板（3 步） | 白板视频 · 约 2:29 |
| 2025 新课标Ⅰ卷（全国一卷） | 16 | 15 分 | 数列与导数：递推数列、等差数列、错位相减 | (1)(2) | 可拖动 m 的数列与 f′(−2) 求和解说（2 个视图，4 步） | 白板视频 · 约 1:53 |
| 2025 新课标Ⅰ卷（全国一卷） | 17 | 15 分 | 立体几何：面面垂直、外接球心、异面直线所成角 | (1)(2)，其中 (2) 含 (i)(ii) | Three.js 3D 可旋转模型（外接球、异面直线角，4 步） | 白板视频 · 约 2:42 |
| 2025 新课标Ⅰ卷（全国一卷） | 18 | 17 分 | 解析几何：椭圆方程、向量表示 R、轨迹圆、距离最值 | (1)(2)，其中 (2) 含 (i)(ii) | 可拖动 Q/P 的轨迹圆与最值（4 步） | 白板视频 · 约 3:20 |
| 2025 新课标Ⅰ卷（全国一卷） | 19 | 17 分 | 三角函数与导数：和差化积、区间长度、单位圆、恒成立 | (1)(2)(3) | 可拖动相位 φ/x 的函数图象与单位圆（2 个视图，4 步） | 白板视频 · 约 3:46 |

> **2025 卷核对说明**：用户提供的 `2025年高考数学试题（新高考Ⅰ卷）...docx` 中，解答题实际包含 15–19 题，分值 13+15+15+17+17=77 分（尽管卷首写“共 6 小题”，第 20 题未在该文件中出现），题库按 5 题收录。原卷公式多为 OLE 嵌入对象，题面与公式已按原卷、公开原卷及多种解析交叉核对。
>
> 其中第 18 题第 (2)(ii) 在原文档中写作“设直线 OQ 的斜率为 $k_1$，直线 OP 的斜率为 $k_2$，若 $k_1=3k_2$，M 为椭圆上一点，求 $|PM|$ 的最大值”；这与公开原卷的“点 $Q$ 是 $C$ 上的动点，直线 $OR$ 的斜率是直线 $OP$ 的斜率的 3 倍，求 $|PQ|$ 的最大值”不一致。题库采用公开原卷的 **OR / $Q$ / $|PQ|$** 版本；按原文档的 OQ / M / |PM| 版本，$P$ 的约束不足，题目不能自洽求解。第 15 题附表首两列也按通行的 $0.05$、$0.01$ 录入；$\alpha=0.001$ 的临界值 $10.828$ 与两版一致。

> **2025 交互升级说明**：
>
> - **Q15**：右侧面板可在「条件概率」与「独立性检验」两个页签之间切换；条件概率视图可切换「全部人群 / 检查正常 / 检查不正常」，独立性检验视图可切换显著性水平 $\alpha=0.05$、$0.01$、$0.001$，实时显示 $\chi^2$ 与临界值比较。
> - **Q16**：拖动正整数 $m$ 滑块（范围以面板为准），在「通项与数列」和「求 $f'(-2)$」两个视图间切换，逐项查看 $na_n$、$a_n$ 以及 $f'(-2)$ 的部分和；同时保留错位相减的分步解说。
> - **Q17**：用 Three.js 生成可旋转 / 缩放的 3D 四棱锥模型，四步分别展示面面垂直、建系、外接球球心（球面与半径）以及异面直线 $AC$ 与 $PO$ 所成角；可开关长度标注。
> - **Q18**：在 Canvas 上拖动 $Q$ 的参数 $\theta$ 与 $P$ 的方向 $\varphi$，观察椭圆、$P$ 的轨迹圆、$|QM|$、$|PQ|$ 以及上界 $|QM|+3\sqrt2$，并有「取最大值位置」按钮。
> - **Q19**：拖动相位 $\varphi$ 与自变量 $x$，在「函数图象」和「单位圆」两个视图之间切换；函数图象显示 $5\cos x-\cos(5x+\varphi)$ 的当前值与最大值，并画出 $3\sqrt3$ 参考线；单位圆显示对应的区间与 $S=\{t:\cos t\le-\frac{\sqrt3}{2}\}$ 的关系。

> **2025 白板视频（已全部接入）**：五题 `videos/2025/qXX/timeline.json` 均为 `style=whiteboard`、`tts=edge`（`edge:zh-CN-XiaoxiaoNeural`）；时长取自各题 `timeline.json` 的 `duration` 字段：Q15 148.576（字幕注音泄漏修正后重渲染）+ Q16 112.732 + Q17 162.062 + Q18 199.938 + Q19 226.242 = **五题总计 849.550 秒（约 14 分 10 秒）**，表中为四舍五入到秒的值。五题 `video.mp4`、`cover.png`、`timeline.json`、`subtitles.srt` 均已齐全，`build_bank.py` 已为 2025 五题挂载 `question.video`，线上五题均可播放。

### 2024 五题：交互 + 图示动画白板视频

| 年份 / 试卷 | 题号 | 分值 | 主题 | 小问标注 | 交互讲解 | 视频讲解 |
|---|---|---|---|---|---|---|
| 2024 新课标Ⅰ卷（全国一卷） | 15 | 13 分 | 解三角形：余弦定理、正弦定理、面积 | (1)(2) | 可拖动边 $c$ 的相似三角形（4 步） | 白板视频 · 1:46 |
| 2024 新课标Ⅰ卷（全国一卷） | 16 | 15 分 | 解析几何：椭圆、离心率、三角形面积、割线 | (1)(2) | 可拖动斜率 $k$ 的椭圆割线与面积（5 步） | 白板视频 · 2:23 |
| 2024 新课标Ⅰ卷（全国一卷） | 17 | 15 分 | 立体几何：线面平行、二面角、三垂线法 | (1)(2) | Three.js 3D 四棱锥（D₁/D₂ 两种情形，4 步） | 白板视频 · 3:09 |
| 2024 新课标Ⅰ卷（全国一卷） | 18 | 17 分 | 函数与导数：中心对称、换元、恒成立 | (1)(2)(3) | 可拖动参数 $b$ 的函数图象与解集（5 步） | 白板视频 · 3:13 |
| 2024 新课标Ⅰ卷（全国一卷） | 19 | 17 分 | 数列新定义：可分数列、分组构造、概率 | (1)(2)(3) | 可删改 $m,i,j$ 的下标分组图（6 步） | 白板视频 · 4:32 |

> **2024 卷核对说明**：用户提供的 `2024年高考数学试题（新高考Ⅰ卷）【小亮学社文档编号：☆G202402】.pdf` 共 4 页，解答题实际为 15–19 题，分值 13+15+15+17+17=77 分。PDF 的纯文本抽取会丢失部分根号（如 Q15 的 $\sqrt2$、Q17 的 $\dfrac{\sqrt{42}}7$、Q18 的对数分母）；已按版面、公开原卷和独立解析交叉核对。Q15 的 $c=2\sqrt2$、Q16 的两条直线、Q18 的 $b\ge-\dfrac23$ 等关键结论另用 sympy/数值计算复核；Q19 的分组与下标对用穷举程序核对（$m\le4$ 时的可行对数量与构造一致）。
>
> **2024 白板视频（已全部接入）**：五题 `videos/2024/qXX/timeline.json` 均为 `style=whiteboard`、`tts=edge`（`edge:zh-CN-XiaoxiaoNeural`）；时长取自各题 `timeline.json` 的 `duration` 字段：Q15 106.488 + Q16 143.182 + Q17 188.614 + Q18 192.526 + Q19 271.682 = **五题总计 902.492 秒（约 15 分 2 秒）**。五题均为 `figure` + 动画动作：Q15 `plane2d` 三角形角度，Q16 `graph` 椭圆与割线，Q17 `solid3d` 四棱锥与辅助线，Q18 `graph` 函数曲线与 $y=-2$，Q19 `graph` 下标分组点阵；五题 `video.mp4`、`cover.png`、`timeline.json`、`subtitles.srt` 齐全，`build_bank.py` 已挂载 `question.video`，线上五题均可播放。

三套试卷的视频均为 **whiteboard 白板** 风格，配音为 **edge-tts · zh-CN-XiaoxiaoNeural**（免费兜底）。全部 15 段在线 MP4 均已转码并复核为 **1280×720 / 30fps** 的 H.264 Main（`yuv420p`）+ AAC 44.1kHz，适合手机和微信播放；线上视频文件合计约 **52.65 MB**（2026 约 20.96 MB + 2025 约 15.57 MB + 2024 约 16.12 MB）。2026 年的五题时长取自各自 `timeline.json`：196.016 + 164.303 + 203.961 + 216.992 + 342.268 = **1123.540 秒（约 18 分 44 秒）**，本地另保留 1080p 母版；2025 年的五题总计 **849.550 秒（约 14 分 10 秒）**，2024 年的五题总计 **902.492 秒（约 15 分 2 秒）**（分题时长见上表）。**十五段在线视频合计 2875.582 秒（约 47 分 56 秒）。** 播放器同时带有 `playsinline`、`webkit-playsinline`、`x5-playsinline`、`x5-video-player-type="h5"` 等微信内联播放属性。

**图示动画覆盖**：2026 Q15（solid3d）、Q16（plane2d）、Q17（分布柱状图）、Q18（椭圆与动直线）、Q19（分段/奇函数图象），2025 Q17（solid3d）、Q15（条件概率对比条形图）、Q18（椭圆/轨迹圆）、Q19（函数图象），以及 2024 Q15（三角形角度）、Q16（椭圆与割线）、Q17（四棱锥 3D）、Q18（函数曲线）、Q19（下标分组图）均已带图示动画；目前只有 2025 Q16 仍是历史纯板书视频。图示制作规范见 [ADD_PAPER_WORKFLOW.md](ADD_PAPER_WORKFLOW.md)。

使用流程：

1. **先选择试卷**：打开首页会先看到 `2026`、`2025`、`2024` 三张试卷卡片（不再直接跳进第一题）。首页会显示三套试卷的题量、知识点分类、交互讲解数和视频数；点击卡片进入该试卷。
2. **再选择题目**：试卷页按知识点分类展示题目卡片（例如“概率与统计”“立体几何”“三角函数与导数”），每题卡片上显示分值、交互讲解步数和视频是否可用；点击卡片进入题目。
3. **题目页**：完整题面 + 题目示意图（如有）+ 题目档案 + 小问标注；底部有「观看视频讲解」和「开始交互讲解」入口；顶部三个页签「**题目 / 讲解 / 视频讲解**」可随时切换，当前十五题均已接入视频。左上角面包屑可回到全部试卷或本试卷。
4. **「讲解」**：2026 年第 15、16 题是 3D 几何场景（可旋转 / 缩放 / 平移）；第 17 题是可调 $N$、$p$ 的分布图；第 18 题是可拖斜率 $k$ 的椭圆坐标图；第 19 题是分步证明 + 函数/逻辑图示。2025 年第 15 题可切换「条件概率 / 独立性检验」交互面板；第 16 题可拖动 $m$ 并查看数列与 $f'(-2)$ 的部分和；第 17 题是 Three.js 3D 可旋转四棱锥模型（外接球、异面直线角）；第 18 题可拖动 $Q/P$ 查看轨迹圆与距离最值；第 19 题可拖动相位 $\varphi$ 与 $x$ 查看函数图象与单位圆。2024 年第 15 题可拖动边 $c$ 看三角形缩放与面积；第 16 题可拖动割线斜率 $k$ 看三角形 $ABP$ 面积；第 17 题是 Three.js 3D 四棱锥模型（D₁ 为线面平行情形、D₂ 为二面角情形）；第 18 题可拖动参数 $b$ 看函数曲线与解集；第 19 题可调节 $m,i,j$ 看下标能否分成四项等差数列。每步自动切换讲解内容和对应的交互面板 / 图示。
5. **「视频讲解」**：十五题均内嵌 HTML5 播放器（2026 五题读取 `videos/qXX/`，2025 五题读取 `videos/2025/qXX/`，2024 五题读取 `videos/2024/qXX/`）。播放器下方可下载 MP4 / SRT；右侧「视频分段」可点击跳到对应时间点；视频画面自带中文字幕。
6. 视频页可直接返回题目、打开交互讲解，或从左栏选下一题。（以后新增的题若视频四件套不全，视频页签会自动回退为“待”并禁用。）

2026 五题答案速览（复核无误）：

- 第 15 题：第 (1) 问 DE∥平面 BCC₁B₁；第 (2) 问距离为 **1**。
- 第 16 题：第 (1) 问 cos A = **1/3**；第 (2) 问 CE = **3√5**。
- 第 17 题：第 (1) 问分布列为 1/3、2/9、4/27、8/27；第 (2)(i) 问 P(X>k)=(1−p)^k；第 (2)(ii) 问条件概率等式成立。
- 第 18 题：第 (1) 问 x²/4 + y²/3 = 1；第 (2)(i) 问 l: y=(√5/2)(x+1)；第 (2)(ii) 问 tan∠PQR 的最小值为 **4√3**。
- 第 19 题：第 (1) 问 D(−1)=(0, 3/2)；第 (2)(3) 问为证明题，完整证明见页面步骤。

2025 五题答案速览：

- 第 15 题：第 (1) 问 $\hat p=\mathbf{9/10}$；第 (2) 问 $\chi^2=765.625>10.828$，拒绝独立性零假设，认为检查结果与患病有关。
- 第 16 题：第 (1) 问 $\{na_n\}$ 是首项为 3、公差为 1 的等差数列，$a_n=(n+2)/n$；第 (2) 问 $f'(-2)=\dfrac{7-(3m+7)(-2)^m}{9}$。
- 第 17 题：第 (1) 问面面垂直证明；第 (2)(i) 问 $O(0,1,0)$，在平面 $ABCD$ 内；第 (2)(ii) 问所成角余弦值为 $\mathbf{\sqrt2/3}$。
- 第 18 题：第 (1) 问 $x^2/9+y^2=1$；第 (2)(i) 问 $R\left(\frac{3m}{D},\frac{n+2-m^2-n^2}{D}\right)$，$D=m^2+(n+1)^2$；第 (2)(ii) 问 $|PQ|_{\max}=\mathbf{3\sqrt3+3\sqrt2}$。
- 第 19 题：第 (1) 问最大值 $\mathbf{3\sqrt3}$；第 (2) 问存在性证明；第 (3) 问 $b_{\min}=\mathbf{3\sqrt3}$。

2024 五题答案速览（复核无误）：

- 第 15 题：第 (1) 问 $B=\dfrac{\pi}{3}$；第 (2) 问 $c=\mathbf{2\sqrt2}$。
- 第 16 题：第 (1) 问 $e=\dfrac12$；第 (2) 问 $l:3x-2y-6=0$ 或 $x-2y=0$。
- 第 17 题：第 (1) 问线面平行证明；第 (2) 问 $AD=\mathbf{\sqrt3}$。
- 第 18 题：第 (1) 问 $a_{\min}=\mathbf{-2}$；第 (2) 问对称中心 $(1,a)$；第 (3) 问 $b\ge\mathbf{-\dfrac23}$。
- 第 19 题：第 (1) 问 $(1,2),(1,6),(5,6)$；第 (2) 问用三组 $3$-间隔组与连续四元组构造；第 (3) 问可行下标对至少 $m^2+m+1$ 个，故 $P_m>\dfrac18$。

---

## 2. 目录结构与职责

```
gaokao-math-bank/
├── index.html                 # 题库外壳（内联 JS/CSS/数据/公式库；视频读取 videos/、videos/2025/ 与 videos/2024/）
├── README.md
├── DEPLOY.md                  # 手机/微信访问的发布说明（dist 里也有一份）
├── ADD_PAPER_WORKFLOW.md      # 试卷更新工作流（启动方式、阶段门槛、视频图示规范、发布与检查）
├── dist/                      # 发布目录（由 src/make-dist.ps1 生成，可整个上传）
├── gaokao-math-bank-public.zip # 发布包（由 src/make-dist.ps1 生成）
├── package.json               # three / esbuild 依赖声明
├── node_modules/              # 仅构建时需要；部署/打开不需要
├── videos/                    # 每套试卷独立 videoRoot；三套试卷同题号不共用目录
│   ├── q15/ … q19/            # 2026 五题（由 edu-math-video 生成）
│   ├── 2025/q15/ … q19/       # 2025 五题
│   └── 2024/q15/ … q19/       # 2024 五题
│       ├── lesson.json        # 讲稿/板书/图形（可修改的源；三套每题目录结构相同）
│       ├── timeline.json      # 引擎时间轴（时长/章节/字幕/配音）；duration 是视频时长来源
│       ├── audio.wav          # 合成旁白
│       ├── preview.html       # 浏览器预览（依赖本机技能字体和 audio.wav）
│       ├── video.mp4          # 上线播放的视频（1280×720，手机/微信适配；四件套齐全才接入）
│       ├── video-master-1080p.mp4 # 1080p 母版（本地保留，不上传发布包；非 720p 原片转码时保留）
│       ├── cover.png          # 视频封面（题库 poster）
│       ├── subtitles.srt      # 中文字幕（随画面内嵌，另供下载）
│       ├── build/tts/         # 配音缓存（不随成品分发）
│       └── check/             # 自动版面检查截图、拼图与抽帧
└── src/
    ├── shell.html             # 页面外壳骨架（标题、容器、注入标记）
    ├── styles.css             # 题库外壳 + 题目页 + 3D/富媒体讲解组件的全部样式
    ├── app.js                 # 路由、侧栏、题目页/讲解页/视频页切换
    ├── viewer.js              # 共享的 3D 分步讲解组件（Three.js + CSS2D + OrbitControls）
    ├── rich-viewer.js         # 分步文字 + 交互图表/证明图示的「富媒体」讲解组件
    ├── visuals.js             # 2026 概率分布探索控件、椭圆斜率探索控件（原生 Canvas/DOM）
    ├── visuals2025.js         # 2025 交互面板：contingency / series / circle-ellipse / trig
    ├── visuals2024.js         # 2024 交互面板：triangle2024 / ellipse2024 / function2024 / sequence2024
    ├── build_q16.py           # 2026 第 16 题：sympy 精确求解、真实比例 3D 模型 → data/q16.json
    ├── build_q17.py           # 2026 第 17 题：分布列校验 + 讲解/探索数据
    ├── build_q18.py           # 2026 第 18 题：sympy 校验面积比、tan 最小值 + 交互数据
    ├── build_q19.py           # 2026 第 19 题：分步证明 + 区间/奇函数图示（含本轮复核修复）
    ├── build_2025_rich.py     # 2025 Q15/Q16/Q18/Q19：分步讲解 + 交互数据 → data/2025/q15..q19.json
    ├── build_2025_q17.py      # 2025 Q17：Three.js 3D 模型（外接球、异面直线角）→ data/2025/q17.json
    ├── build_2024_rich.py     # 2024 Q15/Q16/Q18/Q19：分步讲解 + 四种交互数据 → data/2024/q15..q19.json
    ├── build_2024_q17.py      # 2024 Q17：Three.js 3D 模型（D₁/D₂ 两种情形、辅助线 E/F）→ data/2024/q17.json
    ├── build_bank.py          # 元数据/题面/示意图 + 三套试卷视频元数据合并（按 videoRoot）→ data/bank.json
    ├── build.mjs              # 打包 app.js，内联 CSS / 数据 / MathJax / Three.js → index.html
    ├── make-dist.ps1          # 生成最小发布目录 dist/ 与 gaokao-math-bank-public.zip
    ├── optimize-mobile-videos.ps1 # 遍历 videos/、videos/2025/、videos/2024/，生成 720p/微信兼容视频
    ├── vendor/
    │   └── mathjax-3.2.2-svg.js   # MathJax 3.2.2 SVG 输出（无外部字体文件）
    └── data/
        ├── q15.json           # 2026 第 15 题讲解数据（lesson + steps + model）
        ├── q16.json           # 2026 第 16 题讲解数据（同结构，真实比例模型）
        ├── q17.json q18.json q19.json  # 2026 第 17–19 题富媒体讲解数据（lesson + steps + visual）
        ├── 2025/
        │   ├── q15.json … q19.json    # 2025 五题数据：Q17 为 3D 模型，其余为交互面板（lesson + steps + visual）
        ├── 2024/
        │   ├── q15.json … q19.json    # 2024 五题数据：Q17 为 3D 模型，其余为四种新交互面板
        └── bank.json          # 题库总清单：试卷 → 题目 → 题面/示意图/讲解/视频
```

### 数据分层

- **题库层**（`data/bank.json`）：试卷信息、题号、分值（`score`）、题型、考点、题面 HTML、小问标注（`parts`）、示意图 SVG、`viewer` 字段（可空，保留缺省兜底）。
- **题目讲解层**（`data/qXX.json`、`data/2025/qXX.json` 与 `data/2024/qXX.json`）：3D 题是 `lesson + steps + model`，包括 2026 年 Q15、Q16、2025 年 Q17 与 2024 年 Q17；富媒体题是 `lesson + steps + visual` 或静态 `visualHtml` 图示。2026 年用 `visual.type = probability`（Q17）、`ellipse`（Q18）；2025 年用 `contingency`（Q15）、`series`（Q16）、`circle-ellipse`（Q18）、`trig`（Q19）；2024 年用 `triangle2024`（Q15）、`ellipse2024`（Q16）、`function2024`（Q18）、`sequence2024`（Q19），后四者在 `visuals2024.js` 中实现。`rich-viewer.js` 对没有交互面板的题优先使用 `step.visualHtml`，没有时回退到题目级的 `data.visualHtml`。
- **视频层**（`videos/qXX/`（2026）+ `videos/2025/qXX/`（2025）+ `videos/2024/qXX/`（2024）+ `question.video`）：`lesson.json` 是可编辑的讲稿和板书；`timeline.json` 给时长、场景章节、配音引擎；`subtitles.srt` 供下载和检索；`video.mp4` 和 `cover.png` 供 `<video>` 播放。
- **展示层**（`app.js` + `viewer.js` + `rich-viewer.js` + `visuals.js` + `visuals2025.js` + `visuals2024.js`）：不包含任何某道题的具体内容；换一道题只换数据。
- **构建层**：把 Python 计算得到的数据、JS/CSS、第三方库合成单个 `index.html` 外壳，并把三套试卷中已完成的视频元数据按各自 `videoRoot` 写进题库。

所以再加一道题，**不需要改页面逻辑**；先在 `data/bank.json` 登记题面、分值与 `parts` 小问标注；需要讲解时再补它的 `viewer` 数据；需要视频时按第 4 节 D 的流程生成并接入。

### 视频接入细节

- 视频页路由：`index.html#/p/2026-n1-math/q/q15/video`、`index.html#/p/2025-n1-math/q/q15/video`、`index.html#/p/2024-n1-math/q/q15/video`；题目/讲解路由保持不变。
- `build_bank.py` 只有在 `video.mp4`、`cover.png`、`timeline.json`、`subtitles.srt` **四个文件都存在**时，才给对应题目挂上 `question.video`；否则不显示视频入口，避免出现死链。
- 2026、2025 与 2024 三套试卷的题号重复（都存在 `q15`…`q19`），所以视频元数据**不能按 `qid` 裸匹配**。每套试卷在 `build_bank.py` 的 `papers[]` 中使用独立的 `videoRoot`：**2026 为 `videos`，2025 为 `videos/2025`，2024 为 `videos/2024`**；`attach_video_meta()` 以 `项目根 / paper.videoRoot / qid` 定位目录，再按题号挂载。之前只给 2026 卷附加视频的 `VIDEO_PAPER_ID` 写法已移除；以后新增试卷也必须给每套试卷分配独立的 `videoRoot`，不能复用既有试卷的视频目录。
- `question.video` 字段：`src`、`cdnSrc`、`poster`、`cdnPoster`、`subtitles`、`duration`、`style`、`tts`、`title`、`chapters[]`。
- `duration` 取自对应题 `timeline.json` 的 `duration`（保留 3 位小数）；章节来自 `timeline.json` 的 `scenes[]`（`short`、`title`、`at`），点击会把播放器跳到对应时间。
- 字幕由板书引擎逐字烧录进 MP4 画面（和 `preview.html` 中看到的一致）；网页不再叠加 `<track>`，避免出现双份字幕。`subtitles.srt` 以文件链接提供下载。
- 视频文件同时使用相对地址（2026：`videos/qXX/video.mp4`；2025：`videos/2025/qXX/video.mp4`；2024：`videos/2024/qXX/video.mp4`，作为 GitHub Pages 回退）和 Gcore/jsDelivr 地址（`cdnSrc`，由 `VIDEO_CDN_BASE + "/" + videoRoot + "/" + qid + "/video.mp4"` 组成）。在 HTTP(S) 页面中优先播放 CDN 视频，CDN 请求失败时会自动回退到 GitHub Pages；离线以 `file://` 打开时直接用本地文件。
- 相对视频地址会自动附加 `?v=<文件修改时间>` 作为版本号；替换视频后会生成新地址，避免微信或浏览器继续播放旧缓存。CDN 前缀在 `src/build_bank.py` 的 `VIDEO_CDN_BASE` 中，当前指向本次最终成品视频提交 `d5edc92afa4fa96635a69d7a5b30e39224f7ca3a`；以后更换视频文件时，要同步更新该提交并重新发布。

---

## 3. 推荐的建设路线

你后续想补全大题、加入前几年试卷，建议按下面四层推进，而不是继续复制整页 HTML。

### 第 1 层：内容层（最优先）

- 每年一份 `papers/<年份>-<卷别>-<科目>.json`；每题一份 `questions/<stable-id>.json`。
- 题目清单字段建议固定：
  - `id`（稳定不变，例如 `2026-n1-math-q15`）
  - `year` / `paper` / `subject` / `number`
  - `type`（选择/填空/解答题）
  - `topic`（立体几何、解三角形……）、`tags[]`
  - `statement`（题干，可含 LaTeX）
  - `figure`（SVG 或图片资源）
  - `viewer`（讲解数据，或 `viewer.type` 选择用哪个渲染器）
  - `video`（可选：视频路径、封面、时长、章节、字幕等；当前由 `build_bank.py` 自动生成）
  - `source`、`answer`、`updatedAt`（可选但建议有）
- **大题**（如圆锥曲线、函数、概率统计）建议按小问拆成 steps：每一步的 `title` 可以写「(1) …」「(2) ① …」；题面层已经用 `parts[]` 标好小问，以后做讲解时可直接按 `parts` 对齐步骤分组与跳转。
- 题干与答案分开存：题目页只显示题干，讲解页才显示答案，这样以后容易做「先自己做再揭晓」模式。

### 第 2 层：讲解组件层

- 现有两类讲解组件：`viewer.js`（3D，`lesson + steps + model`，支持 line / plane / arrow / axes / text / measure / sphere）和 `rich-viewer.js`（分步文字 + 交互图表 / 图示）。`rich-viewer.js` 通过 `visuals.js` 挂载 2026 年的 `probability`、`ellipse` 面板，通过 `visuals2025.js` 挂载 2025 年的 `contingency`（条件概率 / 独立性检验切换）、`series`（拖动 $m$）、`circle-ellipse`（拖动 $Q/P$）、`trig`（拖动 $\varphi/x$）面板；**2025 年 Q17** 与 2026 年 Q15、Q16 一样使用 `viewer.js` 的 3D 组件。每题可以按步骤设置 `highlight`、`cameraPos`、`target`、`points`，富媒体题按步骤切换 `visual` 或 `visualHtml`。
- 题型变多后，用 `viewer.type` 做渲染器注册表，例如：
  - `lesson3d`：立体几何、平面几何的 3D 空间画板（当前由 `viewer.js` 实现，2026 Q15、Q16 与 2025 Q17 使用）；
  - `rich`：分步文字 + 交互面板 / 图示（当前由 `rich-viewer.js` 实现，2026 Q17–Q19 与 2025 Q15、Q16、Q18、Q19 使用）；
  - `video`：已经单独接入为「视频讲解」页签（数据在 `question.video`，不走 `viewer.type`）；后续可做视频章节与交互步骤联动、倍速记忆、字幕检索；
  - 若以后需要新的 2D / 参数探究题型，可在 `rich-viewer.js` 增加 `visual.type` 分支，并在 `visuals.js` / `visuals2025.js`（或新模块）中实现对应面板。
- 组件之间只约定同一套输入输出：
  - 输入 `{ lesson, steps, model }`；
  - 输出当前步骤、上一步/下一步、完成事件、销毁。
- 这样题目与组件解耦，新增题型只是多一个渲染器，不会动题库外壳。

### 第 3 层：题库外壳层

- 当前 `app.js` 用 hash 路由，入口是试卷选择，也支持直接打开某题某模式：
  - 试卷选择：`index.html#/papers`
  - 某套试卷的题目列表：`index.html#/p/2025-n1-math`（或 `2026-n1-math`）
  - 看题：`index.html#/p/2026-n1-math/q/q15`
  - 讲解：`index.html#/p/2026-n1-math/q/q15/explain`
  - 视频讲解（2026）：`index.html#/p/2026-n1-math/q/q15/video`；（2025）：`index.html#/p/2025-n1-math/q/q15/video`
  - 第 16 题同理：`…/q/q16`、`…/q/q16/explain`、`…/q/q16/video`
- 多试卷：首页会渲染 `papers[]` 的试卷卡片，点击后进入按 `topic` 分组的题目列表；题目页仍保留按试卷分组的侧栏和手机下拉选择作为快捷切换。跨多年份只需在 `build_bank.py` 的 `papers` 中增加条目。
- 后面可以在这个外壳上加：
  - 试卷筛选（年份 / 地区 / 卷别 / 科目）；
  - 考点筛选与搜索；
  - 收藏、已看、错题本（本地 `localStorage` 即可，无需服务器）；
  - 「只看题」/「讲解」模式切换已有，可再做「隐藏答案」「只看第 (1) 问」等。
- 如果以后想要账号同步、多人协作，再把数据搬到后端；现在先保持静态站，成本最低。

### 第 4 层：发布与质量

- **离线交付**：`build.mjs` 仍产出单个 `index.html` 外壳；连同 `videos/` 目录（含 `videos/2025/`、`videos/2024/`）一起打包，即可离线看题、交互讲解和视频。单独发送 `index.html` 时交互讲解仍可用，但视频页无法播放。
- **在线站点**：把 `gaokao-math-bank/` 静态目录（至少包含 `index.html` 与 `videos/q15..q19/`、`videos/2025/q15..q19/`、`videos/2024/q15..q19/` 中的成品 MP4 / 封面）部署到 GitHub Pages / EdgeOne Pages / 任意静态托管均可；`src/`、`node_modules/`、各题项目下的 `build/` 缓存不必部署。
- **质量流程**：
  1. 题干必须与真题原文核对（拍照识别的题面一定要人工复核）；
  2. 计算核心用 sympy 或严格推导，答案卡、末步骤、讲解文字三处一致；
  3. 用无头浏览器自动巡一遍：公式、3D、步骤切换、视频播放与章节跳转、窄屏；
  4. 视频生成后检查 `warnings` / `layout` 均为 0；运行 `src\optimize-mobile-videos.ps1` 转成 1280×720 / H.264 Main / `yuv420p` / AAC 44.1kHz 的网页版，并用 `ffprobe` 确认尺寸、时长与音轨；
  5. 每题记录出处、年份、卷别，避免后续混卷。

**本轮发布记录（2026-12-31，2024 卷接入后最终发布已完成）**：本地回归与公网测试全部通过，线上索引与本地完全一致。

- **线上地址**：<https://xiaosiaidafeiyu.github.io/gaokao-math-bank/?v=8>；二维码图片 `gaokao-math-bank-qrcode.png` 已按 `?v=8` 生成。
- **最终 CDN commit**（`src/build_bank.py` 的 `VIDEO_CDN_BASE`）：`d5edc92afa4fa96635a69d7a5b30e39224f7ca3a`。
- **线上索引哈希与本地一致**：`index.html` 为 **2,979,789 字节**，SHA-256 = `DE8E500308D18F7EB72AE827B9053AE7A24498B42C0F5D17CFFD2D2C21461F0B`。
- **站点内容最终部署 commit**：`885685ea38fb2a9dd00e7f1252846a7eb080e048`（2026-12-31，GitHub Pages 已构建）；文档更新为后续提交。
- **2024 卷接入**：Q15–Q19 全部录入（题面、答案、parts、交互、视频），五题交互类型为 triangle2024 / ellipse2024 / solid3d / function2024 / sequence2024；五段白板视频均带图示动画（Q15 plane2d、Q16 graph、Q17 solid3d、Q18 graph、Q19 graph 分组点阵），视频总时长 902.492 秒。
- **图示动画**：`node src\check-video-figures.mjs` 结果为 **14 段带图示、1 段 legacy（仅 2025 Q16）**；2024 五段全部合格。
- **本地回归**：2024 数据完整性、桌面+390px 交互、五题视频 QA（100 项检查）全部通过；2025 真实点击流 52/52 通过；2025 交互 / 3D 回归 41/41 通过；2025 视频本地 QA 100 项检查通过；2026 离线交互回归与视频回归全通过（三套共 15 题元数据、15 个视频 pill）。
- **公网测试**：2024 主流程 `PUBLIC_2024_RESULT: ALL PASSED`；2024 五题视频 `PUBLIC_2024_VIDEOS_RESULT: ALL PASSED`（5/5，走新 CDN commit）；2025 主流程与五题视频全部通过；2026 五段视频 `PUBLIC_EACH_RESULT: ALL PASSED`；公网索引哈希与本地一致。
- **最终发布包**：`dist/` 共 48 个文件、67.78 MB；`gaokao-math-bank-public.zip` 约 61.13 MB。

---

## 4. 怎么再加一道题（当前流程）

> 完整、可执行的“更新试卷 / 加一整套新试卷”工作流见 **[ADD_PAPER_WORKFLOW.md](ADD_PAPER_WORKFLOW.md)**。本节保留现有题库的具体示例；新试卷请从该流程开始。

### A. 先准备这道题的讲解数据

需要的 JSON 结构：

```jsonc
{
  "lesson": {
    "language": "zh-CN",
    "meta": "2026 新课标Ⅰ卷 · 第 18 题 · 解析几何",
    "title": "……",
    "answerLabel": "第 (2) 问 ……",
    "answerValue": "$\\frac{\\sqrt{2}}{2}$"
  },
  "steps": [
    {
      "title": "第 (1) 问 · ……",
      "content": "<p>…… $x^2$ ……</p><p>……</p>",
      "highlight": ["Plane_XXX", "Line_XX", "Len_XX"],   // 本步显示的可切换元素（绝对集合）
      "points": ["A", "B", "C"],                         // 可选：本步显示的顶点
      "cameraPos": {"x": 5, "y": 4, "z": 5},            // 本步镜头
      "target": [0, 0, 0]                               // 可选：本步注视点
    }
  ],
  "model": {
    "target": [0, 0, 0],
    "initialCamera": [5, 4, 5],
    "points": {"A": [0,0,0], "B": [2,0,0]},
    "spheres": ["A", "B"],
    "edges": [{"a": "A", "b": "B"}],
    "elements": {
      "Line_AB": {"type": "line", "a": "A", "b": "B", "color": "emphasis", "depthTest": false},
      "Plane_ABC": {"type": "plane", "pts": ["A", "B", "C"]},
      "Len_AB": {"type": "measure", "a": "A", "b": "B", "label": "2"},
      "Axis": {"type": "axes", "size": 3},
      "AxisLabel_x": {"type": "text", "text": "x", "position": [3, 0, 0], "color": "#dc2626"}
    }
  }
}
```

- 立体几何可直接用 edulab 的 `edu-solid-geometry` 工具链生成数据（sympy 内核 + 这个 `lesson/steps/model` 格式），再把结果登记到题库；**2025 年 Q17 即由 `src/build_2025_q17.py` 在 `build_2025_rich.py` 的讲解步骤基础上生成 `lesson + steps + model`**，并附带静态 `figureSvg`。
- 平面几何/解三角形，可像 `build_q16.py` 一样用 sympy 算出坐标、长度、角度，再写入同一结构；2025 年 Q15、Q16、Q18、Q19 的交互面板数据（`contingency` / `series` / `circle-ellipse` / `trig`）由 `build_2025_rich.py` 生成。
- 视频讲解不占用 `viewer` 字段：用 `edu-math-video` 生成到该试卷的 `videoRoot`（2026 为 `videos/qXX/`，2025 为 `videos/2025/qXX/`，2024 为 `videos/2024/qXX/`）后，按下面的 D 步接入即可。

### B. 登记题目

1. 在 `src/data/` 放 `qXX.json`。
2. 在 `src/build_bank.py` 里补充这道题的 `statementHtml`、`figureSvg`（可选）、元数据（题号、题型、主题、tags、accent）。
3. 把题目加入对应试卷的 `questions` 数组。

### C. 重新构建

```powershell
# 在本机（已有 edulab sympy 环境）:
$py = 'D:\DeepSeekHarness\home\dsh-runtimes\dsh-primary-runtime\dependencies\python\python.exe'
$env:PYTHONPATH = 'D:\DeepSeekHarness\workspace\.py-libs'
$env:PYTHONUTF8 = '1'

# 哪道题的数据改了就跑对应脚本；全量重建时可按顺序执行：
& $py 'src\build_q16.py'
& $py 'src\build_q17.py'
& $py 'src\build_q18.py'
& $py 'src\build_q19.py'
& $py 'src\build_2025_rich.py'   # 2025 Q15/Q16/Q18/Q19 的分步讲解 + 交互面板数据
& $py 'src\build_2025_q17.py'    # 2025 Q17 的 Three.js 3D 模型数据（复用上一步的讲解步骤，须在其后执行）
# 合并题库元数据、示意图与三套试卷的视频元数据（按 paper.videoRoot 定位）
& $py 'src\build_bank.py'
# 打包题库外壳 index.html（视频仍从 videos/、videos/2025/ 与 videos/2024/ 读取）
node src\build.mjs
```

在正常开发机上首次拉取后：

```powershell
npm install   # 安装 three@0.160.0 与 esbuild
```

（本机 `node_modules` 里目前只放了 three；`build.mjs` 会优先用本地 esbuild，找不到时使用已安装的全局 esbuild 路径。）

### D. 生成或重做某题的视频（edu-math-video）

视频生成依赖已安装的 `edu-math-video` 技能（`lesson/node_modules` 与 Playwright Chromium）、ffmpeg 和 edge-tts。三套试卷各五题均使用 `meta.style = "whiteboard"`、`meta.tts = "edge"`，不需要 Key。

- **新视频的图示动画要求**：默认必须有 `figure`（`solid3d` / `plane2d` / `graph`）并至少有一个 `fig` 或 `cam` 动画动作；没有自然图形的纯代数题，在 `lesson.meta` 中写 `figurePolicy: "board-only"` 和 `figureReason` 登记豁免。完整规则和示例见 [ADD_PAPER_WORKFLOW.md](ADD_PAPER_WORKFLOW.md)，发布前运行 `node src\check-video-figures.mjs`。当前存量纯板书视频已登记为 legacy，不强行返工；以后重做时补图即可。
- 先跑 `--preview` 确认 `warnings`/`layout` 为零，再跑正式配音和渲染；不要直接渲染未检查的讲稿。

```powershell
$skill = 'D:\DeepSeekHarness\workspace\.dsh\skills\edu-math-video'
$proj  = 'D:\DeepSeekHarness\workspace\gaokao-math-bank\videos\2025\q15'   # 2026 示例为 videos\q15
$env:PY = 'D:\DeepSeekHarness\home\dsh-runtimes\dsh-primary-runtime\dependencies\python\python.exe'
$env:PYTHONPATH = 'D:\DeepSeekHarness\workspace\.py-libs'
$env:PYTHONUTF8 = '1'
$env:FFMPEG = 'D:\HyperFrames\tools\ffmpeg\bin\ffmpeg.exe'

# 1) 构建真实配音预览并检查 warnings / layout（配音有缓存）
node "$skill\lesson\scripts\make.mjs" "$proj\lesson.json"
# 2) 确认要 MP4 后再渲染
node "$skill\lesson\scripts\render.mjs" "$proj"
# 3) 转成手机/微信兼容的 720p 视频（保留 1080p 母版；已经转换过的会跳过）
#    注意：脚本会遍历 videos/（2026）、videos/2025/（2025）与 videos/2024/（2024）共 15 题；
#    任一题缺少 video.mp4 都会报 Missing video，需等 15 题都渲染完成后再执行。
powershell -NoProfile -ExecutionPolicy Bypass -File src\optimize-mobile-videos.ps1
# 4) 让题库读取最新 timeline / 字幕 / 视频，再打包
& $env:PY 'src\build_bank.py'
node src\build.mjs
```

- 改讲稿/板书：编辑对应试卷目录的 `lesson.json`（2026：`videos/qXX/lesson.json`；2025：`videos/2025/qXX/lesson.json`；2024：`videos/2024/qXX/lesson.json`），重新执行上面的命令。只改某句旁白时，一般只会重新合成那一句（缓存按引擎 + 音色 + 语速 + 文本）。
- 重新渲染会得到 1080p 的 `video.mp4`；网页要使用手机友好的 720p 版本，必须在渲染后运行 `src\optimize-mobile-videos.ps1`（已是 1280×720 的会跳过；非 720p 的会保留 1080p 母版）。
- 当前全部 15 段在线 MP4 已转码并复核为 1280×720 / H.264 Main / `yuv420p` / AAC 44.1kHz（2025 Q15 在修正字幕注音泄漏后重新渲染、转码，时长 148.576 秒）。以后重渲染会产生 1080p 渲染稿（2025 新渲染稿实测为 1920×1080 / High / `yuvj420p`、AAC 24kHz），必须再次运行 `optimize-mobile-videos.ps1` 并用 `ffprobe` 复核全部 15 段后再发布。
- 改风格：`meta.style` 可选 `chalk | lab | whiteboard | notebook`。换风格后必须先重新执行 `make.mjs`（会重新做排版检查），确认 `warnings: []`、`layout: []` 再 `render.mjs`；预览页右下角的即时切换不会重新做排版检查，不能替代这一步。
- 改配音：当前 `edge` 是免费兜底。若填写 `GLM_API_KEY` / `DOUBAO_API_KEY` / `MINIMAX_API_KEY` 并设置 `meta.tts`，需要重跑 `make.mjs` 和 `render.mjs`。
- 渲染耗时约为视频时长的 2～3 倍（本机可多题并行）。`preview.html` 和 `audio.wav` 适合本机预览；对外交付用 `video.mp4` 与 `cover.png`。
- 字幕：引擎会把字幕烧录进视频画面；`subtitles.srt` 供下载/检索。为避免重复，网页播放器不再叠加字幕轨。
- 三套试卷各自 `videoRoot` 下必须四件套齐全（`video.mp4`、`cover.png`、`timeline.json`、`subtitles.srt`）才会被 `build_bank.py` 挂载；当前 15 题已全部齐全并接入，以后重做视频时如某题四件套未补齐，该题会暂时不挂视频，补齐后重新执行转码与构建即可。

### E. 生成手机 / 微信发布包

```powershell
# 先确保 index.html 是最新构建
node src\build.mjs
# 生成 dist/（含网页和 2026/2025/2024 三套共 15 题的 MP4、封面、SRT）以及 gaokao-math-bank-public.zip
powershell -NoProfile -ExecutionPolicy Bypass -File src\make-dist.ps1
```

`make-dist.ps1` 会检查 2026、2025 与 2024 共 15 题的 `video.mp4`、`cover.png`、`subtitles.srt`，任一缺失都会报 `Missing deployment file`。当前 15 题文件已齐全并生成发布包：`dist/` 共 48 个文件、67.78 MB，`gaokao-math-bank-public.zip` 约 61.13 MB。注意该脚本只检查文件是否存在，不检查视频规格；以后重渲染后务必先跑完转码，并用 `ffprobe` 确认 15 题都是 1280×720 / H.264 Main / `yuv420p` / AAC 44.1kHz 再生成发布包。另会把根目录当前的 `DEPLOY.md` 复制进 `dist/`，所以修改本文档或 `DEPLOY.md` 后要重新运行该脚本。

把 `dist/` 目录整个上传到支持 HTTPS 的静态托管，或把 ZIP 解压后上传；不要把 `index.html` 单独发到微信里点开。平台选择和上传步骤见 [DEPLOY.md](DEPLOY.md)。

---

## 5. 版权与依赖

- 2026 年第 15 题的 3D 交互数据来自本项目已安装的 [wy51ai/edulab](https://github.com/wy51ai/edulab)（Apache-2.0）的 `edu-solid-geometry` 技能格式，并做了题库化整合；2025 年第 17 题的 3D 模型由本项目 `build_2025_q17.py` 按同一组件格式生成；2025 年的交互面板（`visuals2025.js`）为本项目实现。
- 三套试卷共十五段（2026 五题 + 2025 五题 + 2024 五题）白板视频由本工作区安装的 `edu-math-video`（edulab）板书模板引擎生成 / 配置；题库里的视频页签、章节跳转、画面字幕下载和播放器布局属于本项目的接入代码。
- 视频模板依赖 KaTeX、Playwright、ffmpeg 与若干字体（字体仅制作时使用，画面已烘焙成 MP4）；具体许可归各上游项目所有。
- 配音使用 edge-tts 免费兜底（生成时需要联网）；正式发布前请遵守对应服务条款。
- Three.js 0.160.0（MIT License）。
- MathJax 3.2.2（Apache-2.0），使用 SVG 输出，不依赖额外字体文件。
- 真题文字与图片版权归原权利人；用于个人学习、教学研究时请注明来源并尊重原试卷版权。

---

## 6. 下一步建议（按优先级）

1. **精修三套试卷的视频讲稿**：十五段视频均已接入；试听后如发现 edge 断句、读音不自然，修改对应题的 `lesson.json` 并重配该题即可（其他句有缓存）。
2. **视频与交互联动**：把视频章节和交互讲解步骤对应起来，增加播放进度记忆、倍速/章节记忆，或做“先做题，再看视频”的模式。
3. **补齐最后的存量纯板书视频**：目前只剩 2025 Q16 还是纯板书视频，可按 [ADD_PAPER_WORKFLOW.md](ADD_PAPER_WORKFLOW.md) 的图示动画规范补图；2025 Q15/Q18/Q19 与 2026 Q17/Q18/Q19 已完成升级，新视频默认强制执行。
4. **继续扩展年份与题型**：按 2024 等年份继续增加 `papers`；真题原文需人工核对。还可以在现有组件上补选择题、填空题和整卷视图。
5. **给更多题型扩展渲染器**：已有 `lesson3d`、`rich`（概率图表、椭圆图、2025 的统计 / 数列 / 轨迹圆 / 三角函数交互面板、静态证明图示）和独立视频页；以后可加纯文本或新的 2D 组件。
6. **最后才上后端**：等到需要账号同步、班级、统计时再考虑。
