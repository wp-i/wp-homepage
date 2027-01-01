export type SectionId = 'top' | 'work';
export type Project = {
  readonly slug: string;
  readonly legacySlug?: string;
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
    slug: 'ai-yesterday', legacySlug: 'ai-now', title: 'ai昨日', chineseTitle: 'AI 作品体验馆',
    category: '网页 × AI 科普', status: '可在线浏览',
    hook: '两段过肩摔，停在第 6.2 秒。',
    description: '同一句指令拍过肩摔，停在第 6.2 秒，看可灵 4.5 和 MAGI-2 谁先落水。再看 MAGI-2.5 怎么只重拍吃面戏的最后 8 秒。',
    insight: '跳到可灵动画的第 6 秒，逐帧看剑客躲开巨刃。也可以对照 ChatGPT Skydive 的五项计时，自己试做一道读表题。',
    boundary: '案例由人工核对后发布。单件成果说明这次做到了什么，重试成本和稳定性以作者公开的信息为准。',
    reviewedAt: '2027-01-01', sourceUrl: 'https://github.com/wp-i/ai-yesterday',
    links: [
      { label: '浏览网站', href: 'https://ai-yesterday.wp9617.chatgpt.site/', primary: true },
      { label: 'GitHub 源码', href: 'https://github.com/wp-i/ai-yesterday' },
    ],
    facts: ['双片同步播放', '千问透明图换底色', 'Skydive 读表题'],
  },
  {
    slug: 'swordshield-notes', title: 'Task Board', chineseTitle: '任务板', icon: 'projects/swordshield-notes.png', platform: 'windows',
    category: 'Windows × 桌面工具', status: '0.2.0 · 可从源码构建', hook: '按 Alt+E，手头的事一眼看清。',
    description: '按 Alt+E 打开完整任务板。两栏用圆点区分，点加号直接写，拖动任务就能换栏或排序。启用快捷键时，关闭窗口后仍可唤起。',
    insight: '输入时文字出现在栏顶，下面的任务留在原位。按 Esc 可以回到刚才的窗口。',
    boundary: '任务与移除历史保存在本机。快捷键可修改或关闭，完全退出应用后失效。0.2.0 可从源码构建，公开安装包仍是旧版 v0.1.0。',
    reviewedAt: '2027-01-02', sourceUrl: 'https://github.com/wp-i/swordshield-notes',
    links: [
      { label: 'GitHub 源码', href: 'https://github.com/wp-i/swordshield-notes', primary: true },
      { label: '获取与使用', href: 'https://github.com/wp-i/swordshield-notes#readme' },
    ],
    facts: ['双栏拖动', '自定义快捷键', '本地历史'],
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
