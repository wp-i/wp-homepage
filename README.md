# WP Homepage

WP 的个人作品集。在同一个页面了解每件工具解决什么问题，打开在线体验、下载设计模板，或找到 Windows 应用的获取方式。

[浏览作品主页](https://wp-i.github.io/wp-homepage/)

## 展示项目

1. [webArt](https://github.com/wp-i/webArt)：六份可预览、可下载源码的网页设计。
2. [comment-vision-claw](https://github.com/wp-i/comment-vision-claw)：本地 B 站主题视频与 UP 主双榜，可复核过滤原因。抖音热评支持截图和 PDF，采集需另配 MediaCrawler 并登录。
3. [tft-trait-atlas](https://wp-i.github.io/tft-trait-atlas/)：用已有纹章和本局合奏弈子求解 S19 的 8–11 人口阵容，支持复制小队代码。
4. [ai-now](https://github.com/wp-i/ai-now)：通过原图、原片、音轨与可玩作品了解 AI 的能力边界。[在线浏览](https://ai-now-cn-261113.wp9617.chatgpt.site/)。拖动对照查看照片修复前后的细节，也可以对齐播放原片和修复片段。
5. [Reelink](https://github.com/wp-i/reelink)：Windows 本地扫码、影视更名与撤销，另提供独立 Chrome 扫码扩展。当前源码为 `0.2.2`，使用者可从源码构建。
6. [swordshield-notes](https://github.com/wp-i/swordshield-notes)：早期版本，含 `v0.1.0` Windows x64 安装包。
7. [nodestitch](https://github.com/wp-i/nodestitch)：原型，暂无公开 release。打开时间轴时直接定位到最新节点，输入内容后按回车即可添加。

羁绊天梯的页内体验会在点击时加载解算器，关闭即移除，也可直接打开独立站点。

项目以真实可核查门槛、独特视角、表现力和互动/交流价值编排，详见 [`docs/PROJECT_SELECTION.md`](docs/PROJECT_SELECTION.md)。

三个 Windows 项目统一展示原始品牌图标、“GitHub 源码”和“获取与使用”入口；获取入口指向各自说明页，按实际发布状态提供下载或源码构建方法。

## 本地运行

需要 Node.js 22.12 或更高版本：

```bash
npm ci
npm run dev
```

可运行的检查：

```bash
npm run lint
npm run typecheck
npm test
npm run build
npm run test:e2e
```

首次运行 E2E 前执行 `npx playwright install`。生产发布沿用现有 GitHub Pages；本项目不需要后端、账号、analytics 或 secrets。

## 约束

保持静态 React/Vite、严格 TypeScript、真实外链、语义 HTML、键盘可用、响应式布局和 reduced-motion 支持。发布前按 [`AGENTS.md`](AGENTS.md) 的验证矩阵检查；README 不宣称未实际测试的覆盖或性能。

## 许可证

[MIT](LICENSE)
