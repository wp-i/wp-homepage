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
    slug: 'webart', title: 'webArt', chineseTitle: '工业化的高质量网页设计呈现',
    category: '网页 × 设计生产', status: '可下载源码',
    hook: '让好设计，\n稳定地做出来。',
    description: '围绕高质量网页呈现，探索从参考筛选、设计拆解、素材准备，到实现、验收与源码交付的可重复流程。用具体页面验证这套方法。',
    insight: '一次做出好看的页面之后，能否持续交付同等水准？webArt 将参考、素材、整页质量与交付检查记录下来，让设计生产有可复用的方法和可核查的结果。',
    boundary: '展示目录收录六份设计，每份有独立预览与源码包。The Weight of Light 是正式准入清单中的验收基准，其他作品的展示授权与验收状态见项目交接。',
    reviewedAt: '2026-12-05', sourceUrl: 'https://github.com/wp-i/webArt',
    links: [
      { label: '查看模板与源码', href: 'https://github.com/wp-i/webArt', primary: true },
      { label: '下载光影模板', href: 'https://github.com/wp-i/webArt/raw/refs/heads/main/public/weight-of-light-source.zip' },
      { label: '下载 Pace 模板', href: 'https://github.com/wp-i/webArt/raw/refs/heads/main/public/pace-source.zip' },
    ],
    facts: ['参考与素材规范', '整页质量验收', '可编辑源码交付'],
  },
  {
    slug: 'comment-vision-claw', title: 'comment-vision-claw', chineseTitle: '热评视界',
    category: '内容研究 · 抖音 / B 站', status: '本地工具',
    hook: '一个主题，谁在讲？\n大家又在讨论什么？',
    description: '按主题找到 B 站热门视频和持续创作的 UP 主，点开代表作核对。也可以从抖音热评保留评论截图、互动数和图文报告。',
    insight: '推荐 UP 主时看同一主题下至少两部作品的表现。一部爆款可以进入视频榜，作者则要有第二部作品撑起排名。',
    boundary: '本地运行，抖音采集另需 MediaCrawler 和平台登录。B 站排名来自当次关键词搜索样本，评论分析供核对参考。',
    reviewedAt: '2026-12-07', sourceUrl: 'https://github.com/wp-i/comment-vision-claw',
    links: [
      { label: '查看项目与用法', href: 'https://github.com/wp-i/comment-vision-claw', primary: true },
      { label: '了解报告内容', href: 'https://github.com/wp-i/comment-vision-claw#输出说明' },
    ],
    facts: ['B 站视频与 UP 主双榜', '逐条复核过滤原因', '抖音热评截图与 PDF', '本地运行，抖音采集另需 MediaCrawler 和平台登录'],
  },
  {
    slug: 'tft-trait-atlas', title: 'tft-trait-atlas', chineseTitle: '羁绊天梯',
    category: '游戏 × 组合求解', status: '可在线体验',
    hook: '手里这些纹章，\n还能拼出什么？',
    description: '输入手里的纹章和本局合奏弈子，计算 S19 在 8–11 人口各能开出多少种羁绊。',
    insight: '点选一名已知的合奏弈子就能缩小候选范围，唯一匹配时自动补全整组。每个人口独立求解，并列方案可逐一查看。',
    boundary: '基于 S19 数据，按激活的非唯一羁绊数量求解。开启「可解锁弈子」并选入本局合奏成员后，娑娜才参与计算。',
    reviewedAt: '2026-12-05', sourceUrl: 'https://github.com/wp-i/tft-trait-atlas',
    links: [
      { label: '打开解算器', href: 'https://wp-i.github.io/tft-trait-atlas/', primary: true },
      { label: 'GitHub 源码', href: 'https://github.com/wp-i/tft-trait-atlas' },
    ],
    facts: ['多枚纹章一起算', '点选弈子匹配本局合奏', '复制小队代码'],
  },
  {
    slug: 'ai-now', title: 'ai-now', chineseTitle: 'AI 能力边界',
    category: '网页 × AI 科普', status: '可在线浏览',
    hook: '从真实产出，看 AI 现在能做到哪一步。',
    description: '升高海平面，看岛屿慢慢消失。听《末班车》时随时把流行编曲切成爵士，或进 Dawnlings 倾斜山谷，带着小团子滚下山坡。',
    insight: '从可操作的网页、能开局的游戏和可对听的录音看 AI 做了什么。图像和视频只按实拍感筛选，能放大街拍、逐帧比较旧片修复。',
    boundary: '案例由人工核对后发布。单件成果说明这次做到了什么，重试成本和稳定性以作者公开的信息为准。',
    reviewedAt: '2026-12-13', sourceUrl: 'https://github.com/wp-i/ai-now',
    links: [
      { label: '浏览网站', href: 'https://ai-now-cn-261113.wp9617.chatgpt.site/', primary: true },
      { label: 'GitHub 源码', href: 'https://github.com/wp-i/ai-now' },
    ],
    facts: ['试玩与交互网页', '同一进度切换音轨', '原图与逐帧对照'],
  },
  {
    slug: 'reelink', title: 'Reelink', chineseTitle: '扫码与影视整理', icon: 'projects/reelink.svg', platform: 'windows',
    category: '桌面 × 本地小工具', status: 'Windows 工具', hook: '读出截图里的链接，理清文件里的名字。',
    description: '在 Windows 上从截图中识别二维码，预览并确认影视文件更名。也可以用独立的 Chrome 扩展，直接在当前标签页框选扫码。',
    insight: '扫码和整理文件都是短暂的小动作。把它们放进一个轻量窗口，保留手动确认与可撤销的余地，让工具少打断正在做的事。',
    boundary: '桌面端面向 Windows，扫码和更名在本机进行，重命名记录支持持久化撤销。Chrome 扩展可独立使用。0.2.2 源码已公开，目前可从源码构建。',
    reviewedAt: '2026-12-05', sourceUrl: 'https://github.com/wp-i/reelink',
    links: [
      { label: 'GitHub 源码', href: 'https://github.com/wp-i/reelink', primary: true },
      { label: '获取与使用', href: 'https://github.com/wp-i/reelink#readme' },
    ],
    facts: ['本地二维码识别', '更名预览与撤销', '独立 Chrome 扩展'],
  },
  {
    slug: 'swordshield-notes', title: 'swordshield-notes', chineseTitle: '剑盾纪事', icon: 'projects/swordshield-notes.png', platform: 'windows',
    category: '桌面 × 轻量规划', status: '早期版本', hook: '一些事要推进，一些事要守住。',
    description: '用“剑”与“盾”整理两类任务，把冒险感带回 Windows 桌面，同时让记录尽量少打断正在做的事。',
    insight: '任务不必只有完成与未完成。双分组提供一种不同的组织方式；不抢焦点的桌面形态，让提醒和工作并存。',
    boundary: '面向 Windows 的早期版本，数据保存在本地。安装与支持范围以发布说明为准。',
    reviewedAt: '2026-09-07', sourceUrl: 'https://github.com/wp-i/swordshield-notes',
    links: [
      { label: 'GitHub 源码', href: 'https://github.com/wp-i/swordshield-notes', primary: true },
      { label: '获取与使用', href: 'https://github.com/wp-i/swordshield-notes#readme' },
    ],
    facts: ['剑与盾双分组', '本地数据', '桌面常驻'],
  },
  {
    slug: 'nodestitch', title: 'nodestitch', chineseTitle: '节点时间线', icon: 'projects/nodestitch.svg', platform: 'windows',
    category: '桌面 × 时间组织', status: '原型', hook: '把持续的计划，放回一条时间线。',
    description: '用单轴节点组织持续任务，在一条线上保留顺序、历史和创建时间。打开时间轴时直接定位到最新节点，输入内容后按回车即可添加。',
    insight: '持续计划的意义不只在于打勾，也在于看清它从哪里开始、如何推进。时间线为这种关系提供了空间。',
    boundary: '当前需从源码构建，尚无公开 Release 安装包；面向本地 Windows 场景。',
    reviewedAt: '2026-12-05', sourceUrl: 'https://github.com/wp-i/nodestitch',
    links: [
      { label: 'GitHub 源码', href: 'https://github.com/wp-i/nodestitch', primary: true },
      { label: '获取与使用', href: 'https://github.com/wp-i/nodestitch#readme' },
    ],
    facts: ['单轴节点', '本地存储', '持续计划'],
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
