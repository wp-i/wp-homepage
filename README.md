# WP · 做有用的软件

[浏览作品主页](https://wp-i.github.io/wp-homepage/) · [直接查看作品](https://wp-i.github.io/wp-homepage/#work)

一个中文优先的 React 作品集。作品名称、使用场景、限制、来源和入口集中在 [site.ts](src/content/site.ts)。构建时将项目列表预渲染进 HTML，在线解算器只在点击「页内体验」时加载，关闭即移除。

## 作品与入口

| 作品 | 可以试什么 | 获取方式 |
| --- | --- | --- |
| [羁绊天梯](https://github.com/wp-i/tft-trait-atlas) | 比较 S19 在不同纹章和合奏条件下的 8–11 人口阵容 | [在线解算](https://wp-i.github.io/tft-trait-atlas/) |
| [AI Now](https://github.com/wp-i/ai-now) | 逐帧看可灵 4.5，查 ChatGPT Skydive 五项计时，试做读表题 | [在线体验](https://ai-now-cn-261113.wp9617.chatgpt.site/) · [可灵三图合拍](https://ai-now-cn-261113.wp9617.chatgpt.site/updates#kling-45-refs) · [Skydive 实测](https://ai-now-cn-261113.wp9617.chatgpt.site/updates#chatgpt-skydive) · [近 7 天](https://ai-now-cn-261113.wp9617.chatgpt.site/updates?range=week) · [演示与作品](https://ai-now-cn-261113.wp9617.chatgpt.site/updates?media=1) |
| [枝火](https://github.com/wp-i/zhihuo) | 离线完成 12 个 JavaScript 练习，制作视频章节生成器和发布检查单 | [Windows x64 安装包](https://github.com/wp-i/zhihuo/releases/tag/v0.6.6) |
| [剑盾纪事](https://github.com/wp-i/swordshield-notes) | 在桌面上分栏管理要推进和要坚持的事 | [Windows x64 预览版](https://github.com/wp-i/swordshield-notes/releases/tag/v0.1.0) |
| [Reelink 0.2.6](https://github.com/wp-i/reelink) | 按 Alt+Q 框选扫码，给文件名批量加前缀或后缀，改名前可预览，重启后仍可撤销 | [Windows 与独立 Chrome 扩展试用构建](https://github.com/wp-i/reelink#readme) |
| [热评视界](https://github.com/wp-i/comment-vision-claw) | 按主题查找 B 站视频和 UP 主，复核过滤原因。抖音热评另需已安装的 MediaCrawler 和登录 | [本地运行](https://github.com/wp-i/comment-vision-claw#开始使用) |

## 本地运行

需要 Node.js 22.12 或更高版本。在仓库根目录运行以下命令，再打开终端显示的地址。

```sh
npm ci
npm run dev
```

## 修改与验证

改动作品列表时，同步更新[选取记录](docs/PROJECT_SELECTION.md)和排序测试。生产构建输出到 `dist/`，由 GitHub Pages 托管。站点无需后端、账号或密钥。

```sh
npm run lint
npm run typecheck
npm test
npm run build
npm run test:prerender
npm run test:e2e
```

首次运行端到端测试前执行 `npx playwright install`，Edge 项目还需要本机安装 Microsoft Edge。完整的浏览器和屏幕尺寸要求见 [AGENTS.md](AGENTS.md)。

[MIT 许可证](LICENSE) · [第三方声明](THIRD_PARTY_NOTICES.md)
