# CLK技术博客 - clkcb.com

基于纯静态HTML/CSS/JS的技术博客，零框架依赖，极速加载。

## 技术栈

- **纯静态 HTML/CSS/JS** - 无需构建工具，零依赖
- **响应式设计** - 移动优先，完美适配手机浏览器
- **客户端搜索** - 轻量级关键词搜索，无需后端
- **Cloudflare Pages** - 全球CDN加速，国内访问流畅

## 项目结构

```
clkcb-blog/
├── index.html           # 首页（文章+视频列表）
├── search.html          # 搜索页面
├── about.html           # 关于页面
├── posts/               # 文章
│   ├── getting-started-with-go.html
│   └── rust-vs-go-comparison.html
├── videos/              # 视频
│   ├── docker-compose-deep-dive.html
│   └── git-advanced-workflow.html
├── css/
│   └── style.css       # 全局样式（响应式）
├── js/
│   ├── main.js          # 导航、回到顶部等
│   └── search.js        # 搜索功能
├── assets/              # 图片等静态资源
├── _redirects           # Cloudflare Pages 重定向规则
├── _headers             # Cloudflare Pages 响应头配置
└── README.md
```

## 如何添加新文章

1. 在 `posts/` 目录创建 `.html` 文件，参考已有文章的结构
2. 在 `index.html` 的 `postsData` 数组中添加文章信息
3. 在 `search.html` 的搜索索引中添加文章条目

### 文章模板

```html
<!-- posts/your-post.html -->
<article class="article-content">
  <div class="article-header">
    <span class="card-tag article">&#128221; 文章</span>
    <h1>文章标题</h1>
    <div class="article-meta">
      <span>&#128197; 2026-06-21</span>
      <span>&#128218; 标签1, 标签2</span>
    </div>
  </div>
  <div class="article-body">
    <!-- 文章内容 -->
  </div>
</article>
```

## 如何添加新视频

1. 在 `videos/` 目录创建 `.html` 文件
2. 替换 `iframe` 的 `src` 为你的视频嵌入地址
3. 在 `index.html` 的 `videosData` 数组中添加视频信息
4. 在 `search.html` 的搜索索引中添加

## 部署到 Cloudflare Pages

### 方式一：GitHub + Cloudflare Pages（推荐）

1. 将 `clkcb-blog/` 目录推送到 GitHub 仓库
2. 登录 [Cloudflare Dashboard](https://dash.cloudflare.com)
3. 进入 **Workers & Pages** > **Pages** > **连接到 Git**
4. 选择你的 GitHub 仓库
5. 构建设置：
   - **框架预设**: 无（纯静态）
   - **构建命令**: 留空
   - **构建输出目录**: `clkcb-blog`（或你的目录名）
6. **域名**: 绑定 `clkcb.com`（需要在 Cloudflare 管理DNS）

### 方式二：直接上传

1. 在 Cloudflare Pages 选择 **直接上传**
2. 将 `clkcb-blog/` 整个目录拖拽上传

### DNS 配置

1. 在 Cloudflare 添加 `clkcb.com` 站点
2. 在 DNS 设置中添加 CNAME 记录：
   - 类型: `CNAME`
   - 名称: `@`
   - 目标: `你的pages项目.pages.dev`
   - 代理状态: **已代理**（橙色云朵）
3. 在 Pages 项目设置中绑定自定义域名 `clkcb.com`

### Cloudflare 自动优选项

- HTTP/3 (QUIC) 自动启用
- Brotli 压缩自动启用
- 自动 HTTPS 重定向
- 全球 CDN 加速（含中国节点）

## 国内访问优化

- 使用 Cloudflare CDN 加速国内访问
- 所有资源使用相对路径，避免被墙
- 字体使用系统原生字体（无需加载外部字体文件）
- 无外部CDN依赖，所有资源自托管
- 页面体积小，首屏快速加载
