# 手机 / 微信访问部署说明

## 当前站点与本次发布

- 网站地址：<https://xiaosiaidafeiyu.github.io/gaokao-math-bank/?v=8>（缓存刷新参数 `?v=8`，避开微信旧缓存）
- 发布仓库：<https://github.com/xiaosiaidafeiyu/gaokao-math-bank>
- 二维码图片：`gaokao-math-bank-qrcode.png`（已按 `?v=8` 生成，扫码打开最新版）
- 手机微信直接打开网站地址或扫码即可；**不要**点开 `index.html` 文件。
- 以后更新：在本地重新构建并生成 `dist/`，把新的 `dist/` 内容更新到仓库 `main` 分支；GitHub Pages 会自动更新同一个网址，不需要重新发链接。

### 本次发布记录（2026-12-31，2024 卷接入后最终发布已完成）

- 最终 CDN commit（`src/build_bank.py` 的 `VIDEO_CDN_BASE` 所用提交）：`d5edc92afa4fa96635a69d7a5b30e39224f7ca3a`
- 线上索引哈希与本地一致：`index.html` 为 **2,979,789 字节**，SHA-256 = `DE8E500308D18F7EB72AE827B9053AE7A24498B42C0F5D17CFFD2D2C21461F0B`
- 站点内容最终部署 commit：`885685ea38fb2a9dd00e7f1252846a7eb080e048`（2026-12-31，GitHub Pages 已构建；文档更新为后续提交）
- 公网测试结果：2024 主流程 `PUBLIC_2024_RESULT: ALL PASSED`；2024 五题视频 `PUBLIC_2024_VIDEOS_RESULT: ALL PASSED`（5/5，走新 CDN commit）；2025 主流程 `PUBLIC_2025_RESULT: ALL PASSED`；2025 五题视频 `PUBLIC_2025_VIDEOS_RESULT: ALL PASSED`（5/5）；2026 五段视频 `PUBLIC_EACH_RESULT: ALL PASSED`；公网索引哈希与本地一致
- 本次新增：2024 新课标Ⅰ卷 Q15–Q19 全部接入；2024 五题交互（triangle2024 / ellipse2024 / solid3d / function2024 / sequence2024）与五段白板图示动画视频上线，`dist/` 扩展到 48 个文件。
- 本地回归：2024 数据完整性、桌面+390px 交互、五题视频 QA（100 项）全通过；2025 真实点击流 52/52、交互 / 3D 41/41、视频 QA 100 项全通过；2026 离线交互与视频回归全通过。
- 图示动画覆盖：`node src\check-video-figures.mjs` 为 **14 段带图示、1 段 legacy（2025 Q16）**；2024 五题均带 `figure` 且有 `fig` 动作。
- 更新后网址及二维码的缓存刷新参数：`?v=8`

> 以上为 2026-12-31 最终发布数据；以后再次替换视频或页面内容时，需重新走发布流程并同步更新本记录。

## 先说结论

这是一个**静态网站**，不是微信文件或小程序。手机微信里要直接打开使用，需要：

1. 把发布目录上传到一个 **HTTPS 静态网站托管**，得到一个网址；
2. 在微信里打开这个**网址**（或扫它的二维码）；
3. 网址后面不需要加 `/index.html`，直接使用根地址即可。

**不要**在微信里直接点开 `index.html` 文件，通常只会得到文件预览，页面交互和同目录视频都不会正常工作。

## 发布包里有什么

发布包（`dist/` 或 `gaokao-math-bank-public.zip`）解压后应保持这个结构（入口文件必须在最外层）：

```text
index.html
videos/
  q15/                 # 2026 第 15 题
    video.mp4
    cover.png
    subtitles.srt
  q16/ ...
  q17/ ...
  q18/ ...
  q19/ ...
  2025/                # 2025 五题使用独立 videoRoot，不能与 2026 的 q15..q19 混用
    q15/               # 2025 第 15 题
      video.mp4
      cover.png
      subtitles.srt
    q16/ ...
    q17/ ...
    q18/ ...
    q19/ ...
  2024/                # 2024 五题独立 videoRoot
    q15/               # 2024 第 15 题
      video.mp4
      cover.png
      subtitles.srt
    q16/ ...
    q17/ ...
    q18/ ...
    q19/ ...
DEPLOY.md
```

- 发布目录包含 `index.html`、`DEPLOY.md`、`.nojekyll` 和 **2026 + 2025 + 2024 三套共 15 题** 的 `video.mp4`、`cover.png`、`subtitles.srt`；最终发布包为 `dist/` **48 个文件、67.78 MB**，`gaokao-math-bank-public.zip` 约 **61.13 MB**（`dist/` 内的 `DEPLOY.md` 是根目录副本，修改本文档后需重新运行脚本才会更新）。
- **2026 五题保持可用**：题目、答案、交互讲解与 `videos/q15..q19/` 下的五段白板视频仍是发布必带内容，不要改名、删除或移动到 `videos/2025/` 或 `videos/2024/`。
- **视频目录按试卷隔离**：`build_bank.py` 为 2026 使用 `videoRoot = "videos"`、为 2025 使用 `videoRoot = "videos/2025"`、为 2024 使用 `videoRoot = "videos/2024"`；三套试卷题号重复，**不能按 `qid` 裸匹配**，否则会误用其他年份的同号视频。
- **2025 五题**：交互已升级（Q15 条件概率 / 独立性检验切换面板、Q16 可拖动 m 的数列与 f′(−2) 求和解说、Q17 Three.js 3D 可旋转模型（外接球、异面直线角）、Q18 可拖动 Q/P 的轨迹圆与最值、Q19 可拖动相位 φ/x 的函数图象与单位圆）；五题白板教学视频已全部接入并可播放，`lesson.json`、`timeline.json`、`subtitles.srt`、`video.mp4`、`cover.png` 齐全。时长取自 `videos/2025/qXX/timeline.json` 的 `duration`：Q15 148.576（字幕注音泄漏修正后重渲染）+ Q16 112.732 + Q17 162.062 + Q18 199.938 + Q19 226.242 = **849.550 秒（约 14 分 10 秒）**。
- **2024 五题**：Q15 可拖动边 c 的三角形面积；Q16 可拖动斜率 k 的椭圆割线；Q17 Three.js 四棱锥（D₁ 线面平行、D₂ 二面角）；Q18 可拖动参数 b 的函数图象与解集；Q19 可调节 m、i、j 的下标分组图。五题白板视频均带图示动画（triangle、ellipse、solid3d、function、graph 分组点阵），时长：Q15 106.488 + Q16 143.182 + Q17 188.614 + Q18 192.526 + Q19 271.682 = **902.492 秒（约 15 分 2 秒）**。
- **十五段视频规格**：全部 15 段在线 MP4 已转码并复核为 **1280×720 / H.264 Main / `yuv420p` / AAC 44.1kHz**；线上视频文件合计约 **52.65 MB**（2026 约 20.96 MB + 2025 约 15.57 MB + 2024 约 16.12 MB），十五段在线视频合计时长 **2875.582 秒（约 47 分 56 秒）**。以后重渲染会产生 1080p 渲染稿（2025 新渲染稿实测为 1920×1080 / High / `yuvj420p`、AAC 24kHz），必须运行 `src\optimize-mobile-videos.ps1` 转码（非 720p 原片会保留为 `video-master-1080p.mp4`），并用 `ffprobe` 复核全部 15 段；`make-dist.ps1` 只检查文件是否存在，不检查视频规格，请勿跳过转码。
- **2026 复核修复**：答案与五段视频内容本身复核无误；Q19「左/右移」修正、Q19 奇函数左支补至近 0、Q19 讲解步骤 4 加入①②条件回顾、Q15 `parts[1]` 补 45° 条件、Q16 3D 模型改真实比例并补 E/B 两侧坐标校验均已进入最终线上。以后修改这些数据时，需重新运行 `build_bank.py` 与 `build.mjs`。
- 无需上传 `src/`、`node_modules/`、各题项目下的 `build/`、`preview.html`、`audio.wav` 等源文件或预览缓存。

## 上传步骤（任选一个平台）

### 方式一：Netlify Drop（最快，拖拽即可）

1. 电脑浏览器打开 [Netlify Drop](https://app.netlify.com/drop)。
2. 把解压后的发布目录整个拖进去（不要只拖 `index.html`）。
3. 等待上传完成，页面会给出一个 `https://…netlify.app` 地址。
4. 在电脑上打开该地址，点「视频讲解」，确认能播放。
5. 把这个地址发到微信，或生成二维码扫码打开。

如果页面提示要登录，先注册/登录 Netlify 再部署，网站才不会过期。海外平台在大陆的访问速度可能不稳定，若微信里打开慢，可换国内平台。

### 方式二：Cloudflare Pages（有 Cloudflare 账号）

1. 登录 [Cloudflare Dashboard](https://dash.cloudflare.com/)；
2. 进入 **Workers & Pages → Create → Pages → Direct Upload / Upload assets**；
3. 上传解压后的发布目录，等待部署完成；
4. 使用平台提供的 `https://…pages.dev` 地址；
5. 同样先在电脑验证视频，再发微信。

### 方式三：国内平台（推荐给主要在大陆微信访问的场景）

腾讯云 EdgeOne Pages、腾讯云 CloudBase 静态网站托管、阿里云 OSS/静态网站托管等都可用于此类纯静态站点。操作口径以平台控制台当前界面为准，关键点只有三个：

- 选择「静态网站」或「直接上传静态文件」；
- 入口设为 `index.html`，上传整个发布目录并保持 `videos/`、`videos/2025/`、`videos/2024/` 的相对结构；
- 使用平台提供的 HTTPS 域名（如要绑定自己的国内域名，备案等要求按平台和监管规定办理）。

平台提供的默认 HTTPS 域名通常最适合先做验证；发送给微信前，先在普通浏览器里测一遍。

## 部署后检查

1. 电脑浏览器打开 `https://你的域名/`：首页应先显示 **2026 / 2025 / 2024** 三张试卷卡片。点击试卷后，应看到按知识点分类的题目卡片；点击题目后，应看到题目页和「题目 / 讲解 / 视频讲解」三个页签。
2. 在 2026 年任意一题进入「视频讲解」，点播放，确认能听到配音、看到白板推导和画面中的字幕；五段视频均应可用。
3. 在 2025 年五题进入「讲解」，分别检查：Q15 条件概率 / 独立性检验切换，Q16 拖动 m 与 $f'(-2)$ 求和，Q17 Three.js 模型旋转（外接球、异面直线角），Q18 拖动 Q/P 的轨迹圆与最值，Q19 拖动 φ/x 的函数图象与单位圆。2025 五题视频均已接入，进入「视频讲解」应能播放（章节点来自各自 `timeline.json`）；以后若某题仍显示“待”并禁用，先查该题目录四件套与页面是否重新构建。
4. 在 2024 年五题进入「讲解」，检查：Q15 边 c 滑块、Q16 斜率 k 滑块与面积、Q17 的 D₁/D₂ 3D 视图、Q18 参数 b 滑块、Q19 下标分组和「是否能分组」读数；五题视频均应从 CDN 或相对地址正常加载。
5. 查看视频地址，例如 `https://你的域名/videos/q15/video.mp4`（2026 Q15）、`https://你的域名/videos/2025/q15/video.mp4`（2025 Q15）与 `https://你的域名/videos/2024/q15/video.mp4`（2024 Q15），均应返回 200 并支持 Range 分段请求（常见静态托管都支持）。
6. 在手机微信里打开同一链接，再测试视频播放。若微信内置浏览器有异常，可先点右上角菜单选择「在浏览器中打开」做对照。
7. 确认发布目录里 **2026 的** `videos/q15..q19/`、**2025 的** `videos/2025/q15..q19/` 与 **2024 的** `videos/2024/q15..q19/` 共 15 题的 `video.mp4`、`cover.png`、`subtitles.srt` 都在；缺任何一个，`make-dist.ps1` 都会拒绝生成发布包。

## 微信里的常见问题

- **点开 HTML 文件，只能看到预览 / 按钮没反应**：这是文件预览，不是网站；必须用部署后的 HTTPS 网址。
- **页面能开，但视频不能播放**：先确认 `videos/q15..q19/`（2026）、`videos/2025/q15..q19/`（2025）和 `videos/2024/q15..q19/`（2024）的 `video.mp4`、`cover.png`、`subtitles.srt` 已和 `index.html` 一起部署，目录层级不要改；再检查视频链接能否直接打开。
- **手机端视频不全屏 / 被切成小窗**：视频现已加入 `playsinline`、`webkit-playsinline`、`x5-playsinline`、`x5-video-player-type="h5"`、`x5-video-player-fullscreen="true"`，微信内尽量使用 H5 内联播放；不同微信版本表现可能略有差异，仍可点视频控件进入全屏。
- **更新后看到旧页面**：微信可能缓存页面，重新发送带 `?v=8` 的链接或清理缓存再试；重新部署时确保覆盖了旧的 `index.html` 和三套试卷的视频目录。
- **二维码**：项目根目录的 `gaokao-math-bank-qrcode.png` 已按 `?v=8` 生成，可作为微信扫码入口；拿到新 HTTPS 地址后也可用任意二维码工具重新生成。

## 以后如何重新生成发布包

在当前电脑的项目目录执行：

```powershell
# 若视频刚重新渲染，先转码并复核规格（脚本会遍历 2026、2025 与 2024 共 15 题，缺任何 video.mp4 都会报错）
powershell -NoProfile -ExecutionPolicy Bypass -File src\optimize-mobile-videos.ps1
# 若改过题目或视频元数据，先运行 build_bank.py 刷新题库数据（见 README 第 4 节 C）
# 再确保页面使用最新构建并生成发布包
node src\build.mjs
powershell -NoProfile -ExecutionPolicy Bypass -File src\make-dist.ps1
```

会重新生成项目下的 `dist/` 目录和 `gaokao-math-bank-public.zip`。注意：

- `build.mjs` 只打包 `index.html`；视频目录不会被打包进 `index.html`，部署时必须带上 `videos/`、`videos/2025/` 与 `videos/2024/`。
- 若改了 2025 的讲解或 3D 数据，构建顺序是：`src\build_2025_rich.py` → `src\build_2025_q17.py` → `src\build_bank.py` → `node src\build.mjs`；`build_2025_q17.py` 复用 `build_2025_rich.py` 的讲解步骤，必须在后一条命令之后再执行。
- 若更换了视频文件，需同步更新 `src/build_bank.py` 的 `VIDEO_CDN_BASE` 为包含新视频的提交（本次为 `d5edc92afa4fa96635a69d7a5b30e39224f7ca3a`），再执行 `build_bank.py`、`build.mjs`、`make-dist.ps1` 并重新部署；否则线上仍会优先播放旧 CDN 视频。
- 发布包生成前，用 `ffprobe` 确认全部 15 题都是 1280×720 / H.264 Main / `yuv420p` / AAC 44.1kHz；`make-dist.ps1` 不检查规格，只检查文件存在。
- 根目录的 `README.md` 与 `DEPLOY.md` 修改后，重新运行 `make-dist.ps1` 才会把最新 `DEPLOY.md` 复制进 `dist/`；本次最终 CDN commit、线上索引哈希、部署 commit、发布包大小与公网测试结果已记录在文首「本次发布记录」。
