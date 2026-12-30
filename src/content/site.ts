export type SectionId = 'top' | 'work';
export type Project = {
  readonly slug: string;
  readonly title: string;
  readonly chineseTitle: string;
  readonly icon?: string;
  readonly platform?: 'windows';
  readonly category: string;
  readonly status: string;
  readonly hook: string;
  readonly description: string;
  readonly insight: string;
  readonly boundary: string;
  readonly reviewedAt: string;
  readonly sourceUrl: string;
  readonly links: readonly { label: string; href: string; primary?: boolean }[];
  readonly facts: readonly string[];
};
const projects: readonly Project[] = [
  {
    slug: 'tft-trait-atlas', title: 'tft-trait-atlas', chineseTitle: '羁绊天梯',
    category: '游戏 × 组合求解', status: '可在线体验',
    hook: '手里这些纹章，\n还能拼出什么？',
    description: '选好纹章、金铲铲、金锅锅和本局合奏，比较云顶之弈 S19 在 8–11 人口各能开出多少种非唯一羁绊。',
    insight: '点选一名已知的合奏弈子就能缩小候选范围，唯一匹配时自动补全整组。每个人口独立求解，并列方案可逐一查看。',
    boundary: '基于 S19 数据，按激活的非唯一羁绊数量求解。开启「可解锁弈子」并选入本局合奏成员后，娑娜才参与计算。',
    reviewedAt: '2026-12-17', sourceUrl: 'https://github.com/wp-i/tft-trait-atlas',
    links: [
      { label: '打开解算器', href: 'https://wp-i.github.io/tft-trait-atlas/', primary: true },
      { label: 'GitHub 源码', href: 'https://github.com/wp-i/tft-trait-atlas' },
    ],
    facts: ['多枚纹章一起算', '点选弈子匹配合奏', '最多复制 10 名弈子'],
  },
  {
    slug: 'ai-now', title: 'ai-now', chineseTitle: 'AI 作品体验馆',
    category: '网页 × AI 科普', status: '可在线浏览',
    hook: '把镜头停在按下快门的那一刻。',
    description: '跳到黑沙滩短片的第 7 秒，再看可灵 4.5 的 45 秒长镜头，找出雨衣的变化。查看 ChatGPT Skydive 的五项计时，试做一道读表题。',
    insight: '从原片、可操作的网页和游戏里看 AI 做了什么。按同一进度试听三种编曲，逐帧检查旧片修复，也能查到作者、参考素材与制作条件。',
    boundary: '案例由人工核对后发布。单件成果说明这次做到了什么，重试成本和稳定性以作者公开的信息为准。',
    reviewedAt: '2026-12-30', sourceUrl: 'https://github.com/wp-i/ai-now',
    links: [
      { label: '浏览网站', href: 'https://ai-now-cn-261113.wp9617.chatgpt.site/', primary: true },
      { label: 'GitHub 源码', href: 'https://github.com/wp-i/ai-now' },
    ],
    facts: ['原片定位与逐帧对照', '互动网页与游戏', '搜索模型动态'],
  },
  {
    slug: 'zhihuo', title: 'ZhiHuo', chineseTitle: '枝火 · 前端工坊', icon: 'projects/zhihuo.png', platform: 'windows',
    category: '桌面 × 编程练习', status: '安装版 0.6.6',
    hook: '把自己写的函数，用在一件作品里。',
    description: '开场剪短 5 秒，后面的章节该从哪一秒开始？写一段 JavaScript，让自己的函数生成时间目录，再做一张能勾选、能筛选的发布检查单。',
    insight: '每次改稿都能看见函数的输出如何改变作品。两棵技能树允许从片段时长或清单操作开始。',
    boundary: '安装包内含编辑器和 JavaScript 引擎，下载后可离线练习。示例画面由程序绘制，不支持导入或导出视频。',
    reviewedAt: '2026-12-17', sourceUrl: 'https://github.com/wp-i/zhihuo',
    links: [
      { label: 'GitHub 源码', href: 'https://github.com/wp-i/zhihuo', primary: true },
      { label: '获取与使用', href: 'https://github.com/wp-i/zhihuo#readme' },
    ],
    facts: ['12 个练习', '无需配置开发环境', 'Windows x64 安装包'],
  },
  {
    slug: 'swordshield-notes', title: 'swordshield-notes', chineseTitle: '剑盾纪事', icon: 'projects/swordshield-notes.png', platform: 'windows',
    category: '桌面 × 轻量规划', status: '早期版本', hook: '一些事要推进，一些事要守住。',
    description: '把想推进的事放在「剑」栏，把要坚持的习惯放在「盾」栏。两栏之间可以直接拖动任务，移除的条目保存在本机历史里。',
    insight: '任务不必只有完成与未完成。双分组提供一种不同的组织方式；不抢焦点的桌面形态，让提醒和工作并存。',
    boundary: '面向 Windows 的早期版本，数据保存在本地。安装与支持范围以发布说明为准。',
    reviewedAt: '2026-12-17', sourceUrl: 'https://github.com/wp-i/swordshield-notes',
    links: [
      { label: 'GitHub 源码', href: 'https://github.com/wp-i/swordshield-notes', primary: true },
      { label: '获取与使用', href: 'https://github.com/wp-i/swordshield-notes#readme' },
    ],
    facts: ['像素风双栏看板', '本地历史', 'Windows x64 安装包'],
  },
  {
    slug: 'reelink', title: 'Reelink', chineseTitle: '扫码与影视整理', icon: 'projects/reelink.svg', platform: 'windows',
    category: 'Windows × 本地工具', status: '0.2.6 · 可从源码构建', hook: '读出截图里的链接，理清文件里的名字。',
    description: '按 Alt+Q 框选二维码。在安装版中勾选「登录后启用」，关闭主窗口也能扫码。给文件名批量加前缀或后缀，先预览再确认，重启后仍可撤销。',
    insight: '给「01」「02」统一加上前缀「第」和后缀「集」，就能保留原来的编号，改成「第01集」「第02集」。单独编辑过的文件名会保留。',
    boundary: '扫码和改名都在本机完成。登录后启用快捷键需要在安装版中手动勾选，主程序与快捷键进程都退出后 Alt+Q 不生效。Chrome 扩展可独立使用。GitHub Actions 提供试用构建，暂无正式 Release。',
    reviewedAt: '2026-12-30', sourceUrl: 'https://github.com/wp-i/reelink',
    links: [
      { label: 'GitHub 源码', href: 'https://github.com/wp-i/reelink', primary: true },
      { label: '获取与使用', href: 'https://github.com/wp-i/reelink#readme' },
    ],
    facts: ['本地识别', '批量改名', '独立 Chrome 扩展'],
  },
  {
    slug: 'comment-vision-claw', title: 'comment-vision-claw', chineseTitle: '热评视界',
    category: '内容研究 · 抖音 / B 站', status: '本地工具',
    hook: '一个主题，谁在讲？\n大家又在讨论什么？',
    description: '按主题找 B 站热门视频和持续创作的 UP 主，查看每条结果入选或被过滤的原因，导出 CSV。已有兼容采集环境时，还可把抖音热评与截图整理成 PDF。',
    insight: '推荐 UP 主时看同一主题下至少两部作品的表现。一部爆款可以进入视频榜，作者则要有第二部作品撑起排名。',
    boundary: '本地运行，抖音采集另需 MediaCrawler 和平台登录。B 站排名来自当次关键词搜索样本，评论分析供核对参考。',
    reviewedAt: '2026-12-17', sourceUrl: 'https://github.com/wp-i/comment-vision-claw',
    links: [
      { label: '查看项目与用法', href: 'https://github.com/wp-i/comment-vision-claw', primary: true },
      { label: '了解报告内容', href: 'https://github.com/wp-i/comment-vision-claw#输出说明' },
    ],
    facts: ['B 站视频与 UP 主双榜', '逐条复核过滤原因', '抖音热评截图与 PDF', '本地运行，抖音采集另需 MediaCrawler 和平台登录'],
  },
];
export const site = {
  identity: { mark: 'WP', headline: '做有用的软件' },
  githubUrl: 'https://github.com/wp-i',
  navigation: [
    { id: 'work', label: '作品' },
  ] satisfies readonly { id: Exclude<SectionId, 'top'>; label: string }[],
  projects,
} as const;
