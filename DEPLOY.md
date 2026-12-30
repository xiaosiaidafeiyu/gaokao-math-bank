# 手机 / 微信访问部署说明

## 当前已发布

- 网站地址：<https://xiaosiaidafeiyu.github.io/gaokao-math-bank/>（更新后请用带 `?v=5` 的链接或新二维码，避开微信缓存）
- 发布仓库：<https://github.com/xiaosiaidafeiyu/gaokao-math-bank>
- 手机微信直接打开网站地址或扫码即可；**不要**点开 `index.html` 文件。
- 以后更新：在本地重新构建并生成 `dist/`，把新的 `dist/` 内容更新到仓库 `main` 分支；GitHub Pages 会自动更新同一个网址，不需要重新发链接。

## 先说结论

这是一个**静态网站**，不是微信文件或小程序。手机微信里要直接打开使用，需要：

1. 把发布目录上传到一个 **HTTPS 静态网站托管**，得到一个网址；
2. 在微信里打开这个**网址**（或扫它的二维码）；
3. 网址后面不需要加 `/index.html`，直接使用根地址即可。

**不要**在微信里直接点开 `index.html` 文件，通常只会得到文件预览，页面交互和同目录视频都不会正常工作。

## 发布包里有什么

发布包解压后应保持这个结构（入口文件必须在最外层）：

```text
index.html
videos/
  q15/
    video.mp4
    cover.png
    subtitles.srt
  q16/ ...
  q17/ ...
  q18/ ...
  q19/ ...
DEPLOY.md
```

整个发布目录约 27.3 MB。无需上传 `src/`、`node_modules/`、`videos/*/build`、`preview.html` 等源文件或预览缓存。

当前发布包里的视频只有 **2026 年的 5 题**；2025 年的 5 题暂时没有视频，页面会明确显示“视频待补充”，不是部署漏文件。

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
- 入口设为 `index.html`，上传整个发布目录并保持 `videos/` 的相对结构；
- 使用平台提供的 HTTPS 域名（如要绑定自己的国内域名，备案等要求按平台和监管规定办理）。

平台提供的默认 HTTPS 域名通常最适合先做验证；发送给微信前，先在普通浏览器里测一遍。

## 部署后检查

1. 电脑浏览器打开 `https://你的域名/`：首页应先显示 **2026 / 2025** 两张试卷卡片。点击试卷后，应看到按知识点分类的题目卡片；点击题目后，应看到题目页和「题目 / 讲解 / 视频讲解」三个页签。
2. 在 2026 年任意一题进入「视频讲解」，点播放，确认能听到配音、看到白板推导和画面中的字幕；2025 年的视频页签应显示“待”并禁用。
3. 查看视频地址（例如 `https://你的域名/videos/q15/video.mp4`）应返回 200，并支持 Range 分段请求（常见静态托管都支持）。
4. 在手机微信里打开同一链接，再测试视频播放。若微信内置浏览器有异常，可先点右上角菜单选择「在浏览器中打开」做对照。
5. 确认发布目录里 **2026 年五题**的 `video.mp4` 都在，否则对应题目的视频页会提示找不到视频；2025 年没有视频是预期状态。

## 微信里的常见问题

- **点开 HTML 文件，只能看到预览 / 按钮没反应**：这是文件预览，不是网站；必须用部署后的 HTTPS 网址。
- **页面能开，但视频不能播放**：先确认 `videos/q15/video.mp4` 等文件已经和 `index.html` 一起部署，目录层级不要改；再检查视频链接能否直接打开。
- **手机端视频不全屏 / 被切成小窗**：视频现已加入 `playsinline`、`webkit-playsinline`、`x5-playsinline`、`x5-video-player-type="h5"`、`x5-video-player-fullscreen="true"`，微信内尽量使用 H5 内联播放；不同微信版本表现可能略有差异，仍可点视频控件进入全屏。
- **更新后看到旧页面**：微信可能缓存页面，重新发送链接或清理缓存再试；重新部署时确保覆盖了旧的 `index.html` 和视频。
- **二维码**：拿到 HTTPS 地址后可用任意二维码工具生成；微信扫一扫即可打开。

## 以后如何重新生成发布包

在当前电脑的项目目录执行：

```powershell
node src\build.mjs
powershell -NoProfile -ExecutionPolicy Bypass -File src\make-dist.ps1
```

会重新生成项目下的 `dist/` 目录和 `gaokao-math-bank-public.zip`。
