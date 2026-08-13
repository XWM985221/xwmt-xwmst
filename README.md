# 星闻百视通 - 免费在线视频搜索与观看平台

<div align="center">
  <img src="image/logo.png" alt="星闻百视通 Logo" width="120">
  <br>
  <p><strong>自由观影，畅享精彩</strong></p>
</div>

## 📺 项目简介

**星闻百视通** 是星闻漫谈团队上架的三款生态链产品之一，基于 [LibreTV](https://github.com/LibreSpark/LibreTV) 开发。LibreTV 项目已于 2025 年 11 月 5 日归档并停止更新，其最后版本内置 API 源较少。本版本在 LibreTV 最后版本的基础上进行了增强，**内置了更多 API 源**，并持续进行功能迭代与优化。

> **快速体验**：[http://xwmt.ccwu.cc/zj/index.html](http://xwmt.ccwu.cc/zj/index.html)

本项目基于 [bestK/tv](https://github.com/bestK/tv) 与 [LibreTV](https://github.com/LibreSpark/LibreTV) 进行重构与增强，是一个轻量级、免费的在线视频搜索与观看平台，提供来自多个视频源的内容搜索与播放服务。无需注册，即开即用，支持多种设备访问。

<details>
  <summary>点击查看项目截图</summary>
  <img src="https://github.com/user-attachments/assets/df485345-e83b-4564-adf7-0680be92d3c7" alt="项目截图" style="max-width:600px">
</details>

## 🔗 相关链接

| 项目 | 地址 |
|------|------|
| 🌐 在线体验 | [http://xwmt.ccwu.cc/zj/index.html](http://xwmt.ccwu.cc/zj/index.html) |
| 💻 GitHub 仓库 | `xxxx` |
| 💰 赞助与捐赠 | [https://pay.mzfpay.com/cashier/66d3fff9be/](https://pay.mzfpay.com/cashier/66d3fff9be/) |
| 📱 官方联系方式 | 微信公众号：**星闻漫谈** |
| 📦 上游项目 | [LibreTV](https://github.com/LibreSpark/LibreTV)（已于 2025-11-05 归档） |

## 🆚 与 LibreTV 的区别

| 特性 | LibreTV（已归档） | 星闻百视通 |
|------|-------------------|------------|
| 内置 API 源数量 | 较少 | **更多内置 API 源** |
| 维护状态 | 已停止更新（2025-11-05 归档） | **持续更新中** |
| 品牌归属 | LibreSpark | 星闻漫谈团队 |
| 生态链产品 | 独立项目 | 星闻漫谈三款生态链产品之一 |
| 豆瓣热门推荐 | 无 | **内置集成** |
| 界面主题 | 深色模式 | **浅色模式** |
| 播放器优化 | 基础功能 | **HLS 代理 + 多级故障转移** |

## 🚀 快速部署

选择以下任一平台，点击一键部署按钮，即可快速创建自己的星闻百视通实例：

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2FLibreSpark%2FLibreTV)  
[![Deploy to Netlify](https://www.netlify.com/img/deploy/button.svg)](https://app.netlify.com/start/deploy?repository=https://github.com/LibreSpark/LibreTV)  
[![Deploy to Render](https://render.com/images/deploy-to-render-button.svg)](https://render.com/deploy?repo=https://github.com/LibreSpark/LibreTV)

## 🚨 重要声明

- 本项目仅供学习和个人使用，为避免版权纠纷，必须设置 PASSWORD 环境变量
- 请勿将部署的实例用于商业用途或公开服务
- 如因公开分享导致的任何法律问题，用户需自行承担责任
- 项目开发者不对用户的使用行为承担任何法律责任

## ⚠️ 同步与升级

建议在 fork 的仓库中启用本仓库自带的 GitHub Actions 自动同步功能（见 `.github/workflows/sync.yml`）。

如需手动同步主仓库更新，也可以使用 GitHub 官方的 [Sync fork](https://docs.github.com/cn/github/collaborating-with-issues-and-pull-requests/syncing-a-fork) 功能。

对于更新后可能会出现的错误和异常，在设置中备份配置后，首先清除页面 Cookie，然后 Ctrl + F5 刷新页面。再次访问网页检查是否解决问题。

## 📋 详细部署指南

### Cloudflare Pages

1. Fork 或克隆本仓库到您的 GitHub 账户
2. 登录 [Cloudflare Dashboard](https://dash.cloudflare.com/)，进入 Pages 服务
3. 点击"创建项目"，连接您的 GitHub 仓库
4. 使用以下设置：
   - 构建命令：留空（无需构建）
   - 输出目录：留空（默认为根目录）
5. **⚠️ 重要：在"设置" > "环境变量"中添加 `PASSWORD` 变量（必须设置）**
6. 点击"保存并部署"

### Vercel

1. Fork 或克隆本仓库到您的 GitHub/GitLab 账户
2. 登录 [Vercel](https://vercel.com/)，点击"New Project"
3. 导入您的仓库，使用默认设置
4. **⚠️ 重要：在"Settings" > "Environment Variables"中添加 `PASSWORD` 变量（必须设置）**
5. 点击"Deploy"

### Docker

```
docker run -d \
  --name libretv \
  --restart unless-stopped \
  -p 8899:8080 \
  -e PASSWORD=your_password \
  bestzwei/libretv:latest
```

### Docker Compose

`docker-compose.yml` 文件：

```yaml
services:
  libretv:
    image: bestzwei/libretv:latest
    container_name: libretv
    ports:
      - "8899:8080" # 将内部 8080 端口映射到主机的 8899 端口
    environment:
      - PASSWORD=${PASSWORD:-111111} # 可将 111111 修改为你想要的密码，默认为 your_password
    restart: unless-stopped
```
启动星闻百视通：

```bash
docker compose up -d
```
访问 `http://localhost:8899` 即可使用。

### 本地开发环境

项目包含后端代理功能，需要支持服务器端功能的环境：

```bash
# 首先，通过复制示例来设置 .env 文件（可选）
cp .env.example .env

# 安装依赖
npm install

# 启动开发服务器
npm run dev
```

访问 `http://localhost:8080` 即可使用（端口可在 .env 文件中通过 PORT 变量修改）。

> ⚠️ 注意：使用简单静态服务器（如 `python -m http.server` 或 `npx http-server`）时，视频代理功能将不可用，视频无法正常播放。完整功能测试请使用 Node.js 开发服务器。

## 🔧 自定义配置

### 密码保护

**重要提示**: 为确保安全，所有部署都必须设置 PASSWORD 环境变量，否则用户将看到设置密码的提示。

### API 兼容性

星闻百视通支持标准的苹果 CMS V10 API 格式。添加自定义 API 时需遵循以下格式：
- 搜索接口: `https://example.com/api.php/provide/vod/?ac=videolist&wd=关键词`
- 详情接口: `https://example.com/api.php/provide/vod/?ac=detail&ids=视频ID`

**添加 CMS 源**:
1. 在设置面板中选择"自定义接口"
2. 接口地址: `https://example.com/api.php/provide/vod`

## ⌨️ 键盘快捷键

播放器支持以下键盘快捷键：

- **空格键**: 播放/暂停
- **左右箭头**: 快退/快进
- **上下箭头**: 音量增加/减小
- **M 键**: 静音/取消静音
- **F 键**: 全屏/退出全屏
- **Esc 键**: 退出全屏

## 🛠️ 技术栈

- HTML5 + CSS3 + JavaScript (ES6+)
- Tailwind CSS
- HLS.js 用于 HLS 流处理
- DPlayer / ArtPlayer 视频播放器核心
- Cloudflare/Vercel/Netlify Serverless Functions
- 服务端 HLS 代理和处理技术（proxy.ashx）
- 豆瓣 API 集成与多级代理故障转移
- localStorage 本地存储

## ⚠️ 免责声明

星闻百视通仅作为视频搜索工具，不存储、上传或分发任何视频内容。所有视频均来自第三方 API 接口提供的搜索结果。如有侵权内容，请联系相应的内容提供方。

本项目开发者不对使用本项目产生的任何后果负责。使用本项目时，您必须遵守当地的法律法规。

## 💰 赞助与捐赠

如果本项目对您有帮助，欢迎赞助支持我们的持续开发：

👉 [https://pay.mzfpay.com/cashier/66d3fff9be/](https://pay.mzfpay.com/cashier/66d3fff9be/)

您的支持是我们持续更新的动力！

## 📞 联系我们

| 渠道 | 信息 |
|------|------|
| 微信公众号 | **星闻漫谈** |
| GitHub | `xxxx` |
| 在线体验 | [http://xwmt.ccwu.cc/zj/index.html](http://xwmt.ccwu.cc/zj/index.html) |

## 🤝 衍生项目

它们提供了更多丰富的自定义功能，欢迎体验~

- **[MoonTV](https://github.com/senshinya/MoonTV)**  
- **[OrionTV](https://github.com/zimplexing/OrionTV)**  

## 🥇 感谢支持

- **[LibreTV](https://github.com/LibreSpark/LibreTV)** - 上游项目
- **[bestK/tv](https://github.com/bestK/tv)** - 原始项目
- **[Sharon](https://sharon.io)**
- **[ZMTO](https://zmto.com)**
- **[YXVM](https://yxvm.com)**

---

<div align="center">
  <p>© 2022-2026 星闻漫谈团队所有</p>
  <p>Powered by 星闻漫谈团队 · Based on LibreTV</p>
</div>
