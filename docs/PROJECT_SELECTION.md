# Portfolio project selection

状态：必需。意图版本：2026-09-07（取代旧的分数门槛与自动排序规则）。

作品集面向交流，以简介、特点和真实链接帮助访客理解各个项目。项目平等呈现，展示顺序由编辑判断决定。

## 先过事实门槛

项目必须有稳定公开 GitHub URL，源码或可核查产物真实存在；问题、用户、约束、输出、运行边界与限制可诚实说明；无凭据、隐私、许可证或署名风险。每条公开陈述在 typed project data 中附 `reviewedAt` 日期和 `sourceUrl`。GitHub star 不是质量扣分项，陌生 star 只作为兴趣信号。

## 编排依据

门槛通过后，按以下顺序评估并记录简短证据：

1. 独特视角：是否提出清楚、有个人判断的问题切口？
2. 表现力：是否能用清楚的简介、可运行 demo 或 code-native 展示让人快速理解？
3. 互动与交流价值：是否能引发试用、追问或技术讨论？
4. 技术可信度：架构、边界、测试、发布和限制是否有证据？

## 当前项目与事实

| 项目 | 页面定位 | 事实依据（截至） |
| --- | --- | --- |
| [tft-trait-atlas](https://github.com/wp-i/tft-trait-atlas) | S19 多纹章与本局合奏解算，覆盖 8–11 人口，可复制小队代码 | [在线页](https://wp-i.github.io/tft-trait-atlas/) · [对应源码](https://github.com/wp-i/tft-trait-atlas/tree/d8608ab2f5edca7a33d92a8cffc1795e3101b106)，2026-12-05 |
| [ai-now](https://github.com/wp-i/ai-now) | 放大街角人像，转动行星，试听三种编曲。可灵 4.5 提供三张参考图、竖屏原片和 45 秒长镜头。Skydive 区分第三方计时与本站读表自测。 | [在线页](https://ai-now-cn-261113.wp9617.chatgpt.site/)，[长镜头](https://ai-now-cn-261113.wp9617.chatgpt.site/topics/video#kling-raincoat)，[Skydive 实测](https://ai-now-cn-261113.wp9617.chatgpt.site/updates#chatgpt-skydive)，[近 7 天](https://ai-now-cn-261113.wp9617.chatgpt.site/updates?range=week)，[收录记录](https://github.com/wp-i/ai-now/blob/main/docs/releases.md)，2026-12-30 |
| [ZhiHuo](https://github.com/wp-i/zhihuo) | Windows x64 离线编程工坊，安装包自带编辑器和 12 个 JavaScript 练习 | [0.6.6 安装包及校验值](https://github.com/wp-i/zhihuo/releases/tag/v0.6.6) · [课程定义](https://github.com/wp-i/zhihuo/tree/v0.6.6/course)，2026-12-17 |
| [swordshield-notes](https://github.com/wp-i/swordshield-notes) | 双栏任务看板，早期版本提供 Windows x64 安装包 | [v0.1.0 发布页](https://github.com/wp-i/swordshield-notes/releases/tag/v0.1.0)，2026-12-17 |
| [Reelink](https://github.com/wp-i/reelink) | 0.2.6 可选随 Windows 登录启用 Alt+Q，关闭主窗口后由轻量进程接收快捷键。文件名可批量加前后缀、预览并撤销。另有独立 Chrome 扩展，暂无正式 Release。 | [使用说明](https://github.com/wp-i/reelink/blob/775a1497c20976044cccc2889a12c3749bf1b10c/README.md) · [扩展用法](https://github.com/wp-i/reelink/blob/775a1497c20976044cccc2889a12c3749bf1b10c/docs/CHROME_EXTENSION.md) · [试用构建](https://github.com/wp-i/reelink/actions/runs/52503815403)，2026-12-30 |
| [comment-vision-claw](https://github.com/wp-i/comment-vision-claw) | B 站按主题推荐视频和 UP 主并展示过滤依据，抖音热评支持截图和 PDF，抖音采集另需登录 | [仓库](https://github.com/wp-i/comment-vision-claw)，2026-12-07 |

新增项目须重新核查全表，更新 typed data 与本文件的日期和来源。

## 2026-12-17 展示复核

优先展示访客能立即试用、能自己核对结果的项目。羁绊天梯可以直接比较增加一枚纹章前后的阵容，AI Now 可以在同一进度对听两种编曲。枝火的两个作品由练习者写的函数驱动。0.6.6 提供独立安装包，无需配置开发环境。

剑盾纪事有公开安装包，Reelink 提供桌面工具与浏览器扩展的构建路径。热评视界可独立使用 B 站主题发现，抖音采集依赖已有的兼容环境，放在最后。

本次暂不收录需要非公开材料才能构建首页的设计目录、只有生成记录的实验项目和与现有看板用途相近的时间线原型。历史记录只反映当时选择。

## 2026-09-28 排序复核

当时顺序为 webArt → comment-vision-claw → tft-trait-atlas → Reelink → swordshield-notes → nodestitch。

Reelink 的编辑评级为“完整的实用工具，展示优先级中上”，放在第四位。此评级是结合上述编排标准的编辑判断，不是性能评分，也不按最近开发时间自动置顶。

- 洞察与表现力：本地扫码与安全整理文件的价值明确，但切口较常见；前三项分别呈现可重复的设计生产方法、评论的原始语境、从纹章条件出发的组合求解，更容易引发对方法的讨论。
- 可体验程度：Reelink 0.1.9 源码已公开、已在 Windows 本机验证，但尚无该版本的公开安装包，也没有在线体验。TFT 可直接在线尝试，webArt 有可下载源码模板；comment-vision-claw 提供本地 B 站主题发现和抖音热评分析，保留在靠前位置。
- 技术完成度：Reelink 已形成识别、预览、更名、持久化撤销和隔离资源页的功能闭环，较剑盾纪事的早期版本及节点时间线原型有更充分的工程验证，因此应排在这两项之前。依据 [Reelink 验证记录](https://github.com/wp-i/reelink/blob/37feeebc1e97f6456d14e70c79d56a942d9a9577/docs/VALIDATION.md)，2026-09-28。

只调整 Reelink 的位置，其他项目相对顺序、事实与核查日期不变；所有项目继续使用同一展示样式。

## 2026-11-23 新增 ai-now

ai-now 放在羁绊天梯之后。访客可以直接进入公开站点体验图像对照、原片与声音，进一步阅读源码和编辑记录。原六个项目的相对顺序保留。
