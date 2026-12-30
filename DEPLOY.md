# 手机 / 微信访问部署说明

## 当前站点与本次发布

- 网站地址：<https://xiaosiaidafeiyu.github.io/gaokao-math-bank/>（更新后如需避开微信缓存，请在地址后加 `?v=【发布后由队长补充】`；最终缓存参数待定）
- 发布仓库：<https://github.com/xiaosiaidafeiyu/gaokao-math-bank>
- 二维码图片：`gaokao-math-bank-qrcode.png`（缓存参数 `?v=【发布后由队长补充】`，最终版本待定）
- 手机微信直接打开网站地址或扫码即可；**不要**点开 `index.html` 文件。
- 以后更新：在本地重新构建并生成 `dist/`，把新的 `dist/` 内容更新到仓库 `main` 分支；GitHub Pages 会自动更新同一个网址，不需要重新发链接。

### 本次发布记录（发布后由队长补充）

- 最终 CDN commit（`src/build_bank.py` 的 `VIDEO_CDN_BASE` 所用提交）：【发布后由队长补充】
- 线上索引哈希（线上 `index.html` 的哈希）：【发布后由队长补充】
- 部署 commit：【发布后由队长补充】
- 公网测试结果（两套试卷首页、2025 五题交互、2026 复核修复、10 段视频播放与章节跳转、手机视口 / 微信 UA）：【发布后由队长补充】
- 更新后网址及二维码的缓存刷新参数 `?v=`：【发布后由队长补充】

> 本文档更新时上述最终值尚未确定，以占位符标出；发布完成后由队长统一填写。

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
DEPLOY.md
```

- 发布目录包含 `index.html`、`DEPLOY.md`、`.nojekyll` 和 **2026 + 2025 两套共 10 题** 的 `video.mp4`、`cover.png`、`subtitles.srt`；总大小以 `make-dist.ps1` 的实际输出为准（`dist/` 内的 `DEPLOY.md` 是根目录副本，修改本文档后需重新运行脚本才会更新）。
- **2026 五题保持可用**：题目、答案、交互讲解与 `videos/q15..q19/` 下的五段白板视频仍是发布必带内容，不要改名、删除或移动到 `videos/2025/`。
- **视频目录按试卷隔离**：`build_bank.py` 为 2026 使用 `videoRoot = "videos"`、为 2025 使用 `videoRoot = "videos/2025"`；两套试卷题号重复，**不能按 `qid` 裸匹配**，否则 2025 的 q15 会误用 2026 的 q15 视频。
- **2025 五题**：交互已升级（Q15 条件概率 / 独立性检验切换面板、Q16 可拖动 m 的数列与 f′(−2) 求和解说、Q17 Three.js 3D 可旋转模型（外接球、异面直线角）、Q18 可拖动 Q/P 的轨迹圆与最值、Q19 可拖动相位 φ/x 的函数图象与单位圆）；五题白板教学视频的 `lesson.json`、`timeline.json`、`subtitles.srt` 已齐，时长取自 `videos/2025/qXX/timeline.json` 的 `duration`，**五题总计 851.398 秒（约 14 分 11 秒）**。文档更新时五题仍在渲染 / 转码收尾中（部分题已产出 1080p 渲染稿，`cover.png` 按题产出），不在此逐题硬编码；`make-dist.ps1` 要求 10 题文件齐全，缺任何一个都会报 `Missing deployment file`，需等全部产出后重新生成发布包。最终视频接入状态：【发布后由队长补充】。
- **2025 视频必须先转码**：新渲染出的 2025 `video.mp4` 实测是 **1920×1080 / High / `yuvj420p`、AAC 24kHz** 的渲染稿，不是网页用的 720p 版本。发布前必须运行 `src\optimize-mobile-videos.ps1` 转成 1280×720 / H.264 Main / `yuv420p` / AAC 44.1kHz（非 720p 原片会保留为 `video-master-1080p.mp4`），并用 `ffprobe` 复核全部 10 段。`make-dist.ps1` 只检查文件是否存在，不检查视频规格，请勿跳过转码。
- **2026 复核修复**：答案复核无误；已修复 Q19 区间平移方向、Q19 奇函数图分支缺口、Q19 讲解补充第 (3) 问①②条件、Q15 小问摘要补 45° 条件、Q16 3D 模型改真实比例并补 E/B 两侧位置校验。这些修改位于 `src/` 的数据与构建脚本中，发布前要重新运行 `build_bank.py` 与 `build.mjs` 才能进入 `index.html`。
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
- 入口设为 `index.html`，上传整个发布目录并保持 `videos/`、`videos/2025/` 的相对结构；
- 使用平台提供的 HTTPS 域名（如要绑定自己的国内域名，备案等要求按平台和监管规定办理）。

平台提供的默认 HTTPS 域名通常最适合先做验证；发送给微信前，先在普通浏览器里测一遍。

## 部署后检查

1. 电脑浏览器打开 `https://你的域名/`：首页应先显示 **2026 / 2025** 两张试卷卡片。点击试卷后，应看到按知识点分类的题目卡片；点击题目后，应看到题目页和「题目 / 讲解 / 视频讲解」三个页签。
2. 在 2026 年任意一题进入「视频讲解」，点播放，确认能听到配音、看到白板推导和画面中的字幕；五段视频均应可用。
3. 在 2025 年五题进入「讲解」，分别检查：Q15 条件概率 / 独立性检验切换，Q16 拖动 m 与 $f'(-2)$ 求和，Q17 Three.js 模型旋转（外接球、异面直线角），Q18 拖动 Q/P 的轨迹圆与最值，Q19 拖动 φ/x 的函数图象与单位圆。进入「视频讲解」时，全部 10 段视频就绪后，2025 五题也应能播放（章节点来自各自 `timeline.json`）；若某题仍显示“待”并禁用，先查该题目录四件套与页面是否重新构建。
4. 查看视频地址，例如 `https://你的域名/videos/q15/video.mp4`（2026 Q15）与 `https://你的域名/videos/2025/q15/video.mp4`（2025 Q15），均应返回 200 并支持 Range 分段请求（常见静态托管都支持）。
5. 在手机微信里打开同一链接，再测试视频播放。若微信内置浏览器有异常，可先点右上角菜单选择「在浏览器中打开」做对照。
6. 确认发布目录里 **2026 的** `videos/q15..q19/` 与 **2025 的** `videos/2025/q15..q19/` 共 10 题的 `video.mp4`、`cover.png`、`subtitles.srt` 都在；缺任何一个，`make-dist.ps1` 都会拒绝生成发布包。

## 微信里的常见问题

- **点开 HTML 文件，只能看到预览 / 按钮没反应**：这是文件预览，不是网站；必须用部署后的 HTTPS 网址。
- **页面能开，但视频不能播放**：先确认 `videos/q15..q19/`（2026）和 `videos/2025/q15..q19/`（2025）的 `video.mp4`、`cover.png`、`subtitles.srt` 已和 `index.html` 一起部署，目录层级不要改；再检查视频链接能否直接打开。
- **手机端视频不全屏 / 被切成小窗**：视频现已加入 `playsinline`、`webkit-playsinline`、`x5-playsinline`、`x5-video-player-type="h5"`、`x5-video-player-fullscreen="true"`，微信内尽量使用 H5 内联播放；不同微信版本表现可能略有差异，仍可点视频控件进入全屏。
- **更新后看到旧页面**：微信可能缓存页面，重新发送带 `?v=【发布后由队长补充】` 的链接或清理缓存再试；重新部署时确保覆盖了旧的 `index.html` 和两套试卷的视频目录。
- **二维码**：项目根目录的 `gaokao-math-bank-qrcode.png` 可作为微信扫码入口（缓存参数 `?v=【发布后由队长补充】`，最终版本待定）；拿到新 HTTPS 地址后也可用任意二维码工具重新生成。

## 以后如何重新生成发布包

在当前电脑的项目目录执行：

```powershell
# 若视频刚重新渲染，先转码并复核规格（脚本会遍历 2026 与 2025 共 10 题，缺任何 video.mp4 都会报错）
powershell -NoProfile -ExecutionPolicy Bypass -File src\optimize-mobile-videos.ps1
# 若改过题目或视频元数据，先运行 build_bank.py 刷新题库数据（见 README 第 4 节 C）
# 再确保页面使用最新构建并生成发布包
node src\build.mjs
powershell -NoProfile -ExecutionPolicy Bypass -File src\make-dist.ps1
```

会重新生成项目下的 `dist/` 目录和 `gaokao-math-bank-public.zip`。注意：

- `build.mjs` 只打包 `index.html`；视频目录不会被打包进 `index.html`，部署时必须带上 `videos/` 与 `videos/2025/`。
- 若改了 2025 的讲解或 3D 数据，构建顺序是：`src\build_2025_rich.py` → `src\build_2025_q17.py` → `src\build_bank.py` → `node src\build.mjs`；`build_2025_q17.py` 复用 `build_2025_rich.py` 的讲解步骤，必须在后一条命令之后再执行。
- 发布包生成前，用 `ffprobe` 确认 2025 五题都已是 1280×720 / `yuv420p`；`make-dist.ps1` 不检查规格，只检查文件存在。
- 根目录的 `README.md` 与 `DEPLOY.md` 修改后，重新运行 `make-dist.ps1` 才会把最新 `DEPLOY.md` 复制进 `dist/`；最终 CDN commit、线上索引哈希、部署 commit 与公网测试结果仍待发布后由队长补充。
