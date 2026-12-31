# Apple 中国官网首页 · 本地复刻

一个无需构建、无需安装依赖的静态首页复刻，直接用浏览器打开 `index.html` 即可查看。

**在线访问：** <https://smilemartyc.github.io/>

## 目录

```text
index.html              页面结构
css/style.css           全部样式（外联）
js/main.js              全部交互（外联）
assets/images/          本地化的产品图片、Logo 与站点图标
assets/fonts/           本地化的苹方字体（SF Pro SC）
preview/                桌面、手机、搜索与菜单的预览截图
```

## 实现内容

- 顶部半透明模糊导航；宽屏显示完整菜单，手机端切换为汉堡菜单
- 桌面端搜索面板、移动端搜索框
- 3 张全宽主视觉 + 6 张双列推荐卡片，按桌面 / 平板 / 手机切换版式与图片
- 完整的页脚目录、脚注与备案信息；手机端页脚目录可折叠
- 键盘操作：`Esc` 关闭菜单或搜索，按钮带焦点样式，图片含替代文本

## 说明

- 页面没有内联 `<style>`、`style=""`、内联 `<script>` 或 `onclick`，CSS 和 JS 均为外联文件。
- 图片、字体均已下载到本地，打开页面不依赖 CDN；卡片按钮和导航链接指向 Apple 中国官网对应页面。
- 内容取自 2026 年 12 月 31 日的 Apple 中国官网首页，仅用于前端布局与样式练习。

## 预览

- [桌面端首屏](preview/desktop.png)
- [完整桌面端页面](preview/full-desktop.png)
- [手机端首屏](preview/mobile.png)
- [手机端菜单](preview/mobile-menu.png)
- [桌面端搜索面板](preview/search.png)

## 部署

- 仓库：<https://github.com/smilemartyc/smilemartyc.github.io>
- 发布方式：GitHub Pages，从 `main` 分支根目录发布
- `.nojekyll`：让 GitHub Pages 直接提供静态文件，不经过 Jekyll 处理
