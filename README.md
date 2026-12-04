# WP Homepage

WP 的单页作品集，核心句是「做有用的软件」。页面用中文平等展示各个项目的简介、特点与真实链接，采用暖白底、原创 WP 视觉和克制的酸橙强调色。

## 展示项目

1. [webArt](https://github.com/wp-i/webArt)：工业化的高质量网页设计呈现。
2. [comment-vision-claw](https://github.com/wp-i/comment-vision-claw)：抖音关键词热评抓取、截图与 PDF；需要本地配置、MediaCrawler 与平台登录，AI 分析只解释假设。作者声明，事实核对日期：2026-10-12。
3. [tft-trait-atlas](https://wp-i.github.io/tft-trait-atlas/)：用已有纹章和本局合奏弈子求解 S19 的 8–11 人口阵容，支持复制小队代码。
4. [ai-now](https://github.com/wp-i/ai-now)：通过原图、原片、音轨与可玩作品了解 AI 的能力边界。[在线浏览](https://ai-now-cn-261113.wp9617.chatgpt.site/)。拖动对照查看照片修复前后的细节，也可以对齐播放原片和修复片段。
5. [Reelink](https://github.com/wp-i/reelink)：Windows 本地二维码识别、影视更名预览与撤销、自定义资源入口；`0.1.9` 源码已公开，该版本暂无 Release 安装包（2026-09-28）。
6. [swordshield-notes](https://github.com/wp-i/swordshield-notes)：早期版本，含 `v0.1.0` Windows x64 安装包。
7. [nodestitch](https://github.com/wp-i/nodestitch)：原型，暂无公开 release。打开时间轴时直接定位到最新节点，输入内容后按回车即可添加。

项目以真实可核查门槛、独特视角、表现力和互动/交流价值编排，详见 [`docs/PROJECT_SELECTION.md`](docs/PROJECT_SELECTION.md)。

三个 Windows 项目统一展示原始品牌图标、“GitHub 源码”和“获取与使用”入口；获取入口指向各自说明页，按实际发布状态提供下载或源码构建方法。

## 开发

需要 Node.js 22.12 或更高版本：

```bash
npm install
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

## License

[MIT](LICENSE)

TFT 可在页面内的弹窗打开真实工具，也可直接前往独立站点。
嵌入内容只在点击后加载，关闭即移除。页面在作品目录后结束，顶部保留 GitHub 入口。
