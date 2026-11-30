# 星光 · 一个极简个人博客

手写 HTML 的静态博客，无构建、无依赖、无数据库。托管在 GitHub Pages 上，`git push` 即发布。

线上地址：**https://Mruo6.github.io/**（部署后由脚本写入）

## 文件结构

```
.
├── index.html          首页（文章列表）
├── about.html          关于页
├── 404.html            404 页
├── feed.xml            RSS 订阅（站点地址由部署脚本注入）
├── favicon.svg         站点图标
├── .nojekyll           告诉 GitHub Pages 不要跑 Jekyll
├── assets/
│   ├── style.css       全部样式（含深色模式）
│   └── main.js         主题切换 + 阅读进度条
└── posts/              所有文章
    ├── rebuild-my-blog.html
    ├── writing-slowly.html
    ├── tools-2026.html
    └── walden.html
```

## 怎么改

**改站名 / 署名**：全局搜索 `星光`，替换即可。页脚版权、`<title>`、`og:title`、`feed.xml` 里的标题都在里面。

**改主色**：打开 `assets/style.css`，改 `--accent`（浅色）和 `html[data-theme="dark"]` 里的 `--accent`（深色）。默认是暖橙 `#c2653b`。

**改版心宽度**：同文件的 `--maxw`，默认 `680px`。

## 怎么加一篇新文章

1. 复制一篇现有文章，重命名为 `posts/你的-slug.html`。
2. 改这几处：
   - `<title>`、`<meta name="description">`、`og:*`
   - `<p class="post-kicker">` 里的分类 · 日期 · 阅读时长
   - `<h1>`、`.post-lede`、`.prose` 正文
   - 底部的「返回列表」和「下一篇」链接
3. 在 `index.html` 的 `<ul class="post-list">` 最前面加一条 `<li class="post-item">`，并更新「全部文章」后面的篇数。
4. （可选）在 `feed.xml` 的 `<channel>` 里加一个 `<item>`。

正文里可用的标签：`<h2>`、`<h3>`、`<p>`、`<ul>/<ol>`、`<blockquote>`、`<pre><code>`、`<hr>`、`<img>`、`<strong>`、`<em>`、`<a>`。

## 本地预览

直接双击 `index.html` 就能看。想更接近线上，可以起一个本地服务器：

```bash
python -m http.server 8080
# 然后打开 http://localhost:8080
```

## 部署

仓库已开启 GitHub Pages（`main` 分支根目录）。之后每次修改，在本地提交并推送即可，约 1 分钟生效：

```bash
git add -A
git commit -m "新增一篇文章"
git push
```

## 换成自己的域名（可选）

1. 在仓库根目录新建 `CNAME` 文件，内容写你的域名，例如 `blog.example.com`。
2. 在域名服务商处添加一条 CNAME 记录，指向 `<你的用户名>.github.io`。
3. 仓库 Settings → Pages → Custom domain 填同一域名，勾选 Enforce HTTPS。

## 许可

文章内容归作者所有；样式与脚本随意取用。
