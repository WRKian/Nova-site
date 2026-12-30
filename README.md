# Nova 官网 / 实机画面 / 实机演示片

纯静态站点，零外部依赖、零追踪脚本。全部内容都在 `site/` 文件夹里，整个文件夹直接上传即可上线。

## 设计口径

- **以实机演示为主**：首页主画面、实机演示区、演示片、画面集，全部使用 NovaCore 3.0.0 在 Windows 上真实运行的截图，不用手绘假界面、不靠口号堆砌。
- **纯图形 Logo**：`assets/logo.svg`（三片圆润叶子汇于一点，不含字母）；`assets/favicon.png` 同图形。
- **浅色平实用色**：浅蓝白底 `#f1f6fb`、卡片 `#fbfdff`、正文蓝墨 `#1f354d`、主蓝 `#2563b0`、辅助蓝 `#2b6b94`；不使用纯黑底、发光、扫描线或科技纹理。

## 文件说明

| 文件 | 说明 |
|---|---|
| `index.html` | 官网首页：实机首屏、5 组实机演示、演示片入口、下载 |
| `promo.html` | 约 66 秒无声实机演示片（真实截图 + 平实字幕，HTML/CSS/JS 实时渲染，可全屏 / 暂停 / 进度跳转） |
| `try.html` | 实机画面集：7 张运行截图逐张可放大 |
| `assets/logo.svg` | 纯图形标志（无字母） |
| `assets/favicon.png` | 同图形站点图标 |
| `assets/shots/*.png` | 真实运行截图（应用内拍得，未重绘） |
| `downloads/` | 3.0.0 安装包：本机版 / 实验版 / 部署版 |

## 本地预览

直接双击 `index.html` 即可（纯静态无需构建）；或在该目录起一个静态服务：

```bash
python -m http.server 8080
# 打开 http://127.0.0.1:8080/
```

## 更新实机截图

先启动本机服务 `python run.py serve`（并确保 8080 的模型已就绪）：

```bash
node dev/capture_shots.mjs            # 首屏 / 模型 / 设置 / 文件
node dev/capture_demo.mjs             # 真实跑一次任务并拍对话、轨迹、终端
```

截图输出到 `site/assets/shots/`，首页、画面集、演示片共用同一批图片。

## 部署（纯静态，任选其一）

### Cloudflare Pages（推荐，免费）
1. 登录 Cloudflare → Workers & Pages → Create → Pages → Direct Upload；
2. 把整个 `site/` 文件夹拖进去（或上传 zip）；
3. 得到 `https://xxx.pages.dev`，可在 Custom domains 绑定你的域名。

### Vercel / Netlify / 其他
`site/` 目录直接上传即可；Vercel 可在网页端 Import，Framework 选 Other，Output Directory 填 `site`。

## 演示片说明

- `promo.html` 是 **66 秒无声实机演示片**，9 幕：新 Logo 开场 → 打开工作台 → 输入真实任务 → 查看轨迹 → 工作区文件 → 设置中心 → 模型选择 → 交互终端 → 片尾。
- 控制：空格暂停/播放，R 重播，F 全屏；底部进度条可点击跳转。支持 `promo.html?autoplay=1`、`promo.html?t=18` 静帧跳转与 `window.__film.seek(秒)`。
- 如需导出 MP4：用 Chrome 全屏打开后系统录屏即可。

## 内容口径

- 全站只使用 **Nova / Nova-4B / NovaSelf / NovaCore** 命名，不出现基座模型的旧名称。
- 截图中呈现的对话、工具调用、文件落盘均为本机真实执行结果，不做界面重绘。
