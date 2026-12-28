# 网站发布与维护

把修改提交并推送到 `main`，GitHub Actions 就会自动构建并更新 [nanomsj.github.io](https://nanomsj.github.io/)。在 GitHub 网页上直接编辑并提交到 `main`，或者把开发分支的 PR 合入 `main`，也会触发同一流程。

## 日常发布

在本地项目目录修改文件。用 GitHub Desktop 时，确认当前分支为 `main`，勾选要发布的文件，点击 **Commit to main**，再点击 **Push origin**。

使用命令行时，可以按下面的例子发布。把文件路径和提交说明换成本次修改的内容。

```sh
git status
git add src/mock/blogPosts.js
git commit -m "Update blog posts"
git push
```

新文章用到的图片、Markdown 和报告 PDF 也要一起提交。无需手动上传 `public/`。本地备份放在 `backups/`，该目录已被 Git 忽略。

## 查看发布状态

打开 [GitHub Actions](https://github.com/nanomsj/nanomsj.github.io/actions/workflows/build-and-deploy.yml)，找到本次提交。等 `build` 和 `deploy` 都成功后，打开网站检查更新。构建日志保存在每次运行的 **Build site** 步骤。要重新发布当前版本，可在该工作流选择 **Run workflow** 和 `main`。

## 本地预览

首次使用时克隆仓库，使用 Node.js 24。安装项目依赖时保留 `--legacy-peer-deps`，以兼容现有的 React 依赖。

```sh
npm ci --legacy-peer-deps --registry=https://registry.npmjs.org --replace-registry-host=always
npm run develop
```

打开 [localhost:8000](http://localhost:8000/)。开发环境包含仅供预览的文章。需要核对正式版时，先停止预览，再执行 `npm run build` 和 `npm run serve`。Windows PowerShell 若限制脚本执行，可用 `npm.cmd` 代替 `npm`。

## 发布配置

[发布工作流](.github/workflows/build-and-deploy.yml) 在 GitHub 上运行 Gatsby，将生成的 `public/` 交给 GitHub Pages。仓库 Settings → Pages 的 Source 选择 **GitHub Actions**，环境 `github-pages` 允许 `main` 部署。评论服务沿用仓库变量 `GATSBY_WALINE_SERVER_URL`。

如果构建成功但部署被拒，先查看失败步骤的日志，再检查 Pages 来源和环境的分支限制。

## 历史版本

迁移前的四个分支分别保存在 [备份标签](https://github.com/nanomsj/nanomsj.github.io/tags) 下，名称为 `backup/before-main-2026-12-27/<原分支名>`。其中 `source` 保存 Gatsby 源码，旧 `main` 和 `master` 保存静态产物，`ci-logs` 保存旧构建日志。

如需找回旧文件，可以从标签中取出对应文件，检查后正常提交到 `main`。例如，下面的命令只查看迁移前的博客列表。

```sh
git show backup/before-main-2026-12-27/source:src/mock/blogPosts.js
```
