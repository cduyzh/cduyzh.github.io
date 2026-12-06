import { Project } from '../types';
import { projectCovers } from './projectCovers';

/**
 * 个人公开项目真实数据集
 * 严格遵循真实性原则：
 * - 仅展示已确认且处于实际构思/研究/开发周期的项目
 * - visibility: 'draft' 的项目不得出现在公开页面
 * - 未经过核实上线的项目不添加虚假在线演示或源码链接
 * - 状态仅使用经确认的阶段定义
 */
export const projectsData: Project[] = [
  {
    id: '12',
    slug: 'iscreenshot',
    category: 'mac',
    title: '极速截屏（iScreenshot）',
    summary: '随时从菜单栏唤出截屏，支持精准取色、长截图滚动拼接与专业画板美化。',
    description: '一款轻量原生的 macOS 截图与标注工具，支持快捷键即时截屏、精准屏幕取色、长截图滚动拼接、多款渐变背景与柔和阴影美化，随时随地优雅出图。',
    status: '已上线',
    cover: '/assets/iscreenshot-icon.png',
    coverAlt: '极速截屏（iScreenshot）的应用图标',
    tags: ['Mac 工具', '截屏', '图片美化'],
    year: '2026',
    role: '独立开发',
    technologies: ['Swift', 'SwiftUI', 'macOS'],
    highlights: [
      '原生 macOS 菜单栏驻留，快捷键极速截屏、取色与长截图',
      '内置专业画板美化，多款渐变背景、阴影与圆角参数随心调',
      '支持截屏即时标注、马赛克遮挡与一键保存或复制剪贴板'
    ],
    demoUrl: 'https://apps.cduyzh.top/iScreenshot/zh.html',
    featured: true,
    visibility: 'public'
  },
  {
    id: '11',
    slug: 'mac-translator',
    category: 'mac',
    title: '极译 AI（iTrans）',
    summary: '随时从菜单栏翻译选中文字，可选 Google、DeepSeek 或本地 Magpie/Codex 通道。',
    description: '原生 macOS 翻译工具。iTrans 1.1.0 支持 Magpie HTTP 网关直连与 Codex CLI，复用本机凭证而不必另填 API Key，提供实时模型与思考程度选择、并排译文和个人术语记忆。',
    status: '已上线',
    cover: '/assets/mac-translator-icon.png',
    coverAlt: '极译 AI（iTrans）的应用图标',
    tags: ['Mac 工具', '翻译', '菜单栏'],
    year: '2026',
    role: '独立开发',
    technologies: ['Swift', 'SwiftUI', 'macOS'],
    highlights: [
      '原生 macOS 菜单栏驻留，快捷键即选即译与并排对比',
      '支持 Google、DeepSeek API 与复用本机凭证的 Magpie 网关/Codex CLI',
      '实时模型与思考程度选择（None 依模型支持），保留本地术语记忆'
    ],
    demoUrl: 'https://apps.cduyzh.top/iTrans/zh.html',
    featured: true,
    visibility: 'public'
  },
  {
    id: '09',
    slug: 'cards-score',
    category: 'mobile',
    title: '打牌记分',
    summary: '各类牌局的随手记分助手：打牌记账、打牌计分、积分排行，一个小程序全管。',
    description: '扑克、麻将、桌游、聚会都能开桌，多人建房、实时录入、自动结算、历史记录与积分排行；房主记分即时生效、断网可用，云端自动备份，不打扰打牌节奏——主打一个随性随记。',
    status: '已上线',
    cover: '/assets/cards-score-cover.jpg',
    coverAlt: '打牌记分小程序封面图：包含扑克、麻将、桌游等元素与多人建房界面',
    tags: ['微信小程序', '记分工具', '聚会桌游'],
    year: '2026',
    role: '独立开发',
    technologies: ['微信小程序', '云开发', 'TypeScript'],
    highlights: [
      '多人实时记分同步，支持断网离线记分与自动恢复',
      '极简操作路径，不打扰打牌节奏的主态控制',
      '涵盖扑克、麻将等多种计分模式与排行榜结算'
    ],
    qrCode: '/assets/cards-score-qrcode.jpg',
    featured: true,
    visibility: 'public'
  },
  {
    id: '01',
    slug: 'hsr-archive',
    category: 'game',
    title: '星穹铁道竞速档案站｜终局配队与低金通关攻略',
    summary: '收录《崩坏：星穹铁道》混沌回忆、虚构叙事、末日幻影及异相仲裁的真实通关记录，支持按阵容、命座、光锥、金数及通关成绩筛选，轻松查找低金满星、0轮竞速配队与实战视频。',
    description: '收录《崩坏：星穹铁道》混沌回忆、虚构叙事、末日幻影及异相仲裁的真实通关记录，支持按阵容、命座、光锥、金数及通关成绩筛选，轻松查找低金满星、0轮竞速配队与实战视频。',
    status: '已上线',
    cover: '/assets/hsr-archive-cover.jpg',
    coverAlt: '星穹铁道竞速档案站界面',
    tags: ['游戏数据', '竞速档案', '投稿系统', '星穹铁道'],
    year: '2026',
    role: '独立开发与前端实现',
    technologies: ['Vue 3', 'TypeScript', 'Vite', 'Pinia', 'Tailwind CSS'],
    highlights: [
      '多模式多赛季检索工作台，筛选条件同步进 URL 可直接分享',
      '环境统计面板展示角色/光锥使用率与队伍组合分布',
      '自助投稿系统含自动查重、成本自动计算与草稿本地保存'
    ],
    demoUrl: 'https://hsr-archive.cduyzh.top/',
    featured: true,
    visibility: 'public'
  },
  {
    id: '02',
    slug: 'hsr-trend',
    category: 'game',
    title: '崩坏：星穹铁道 · 终局血量膨胀趋势可视化',
    summary: '汇总《崩坏：星穹铁道》混沌回忆、虚构叙事、末日幻影及异相仲裁等终局玩法的历期怪物血量数据，通过交互式趋势图展示血量变化、环比涨幅与版本间的数值膨胀情况。支持查看各期详细数据，直观了解星铁终局难度的变化趋势。',
    description: '汇总《崩坏：星穹铁道》混沌回忆、虚构叙事、末日幻影及异相仲裁等终局玩法的历期怪物血量数据，通过交互式趋势图展示血量变化、环比涨幅与版本间的数值膨胀情况。支持查看各期详细数据，直观了解星铁终局难度的变化趋势。',
    status: '已上线',
    cover: '/assets/hsr-trend-cover.jpg',
    coverAlt: '星铁终局血量趋势数据可视化看板，展示各类模式BOSS血量与膨胀率',
    tags: ['游戏数据', '数据可视化', '趋势分析', '星穹铁道'],
    year: '2026',
    role: '独立开发与数据分析',
    technologies: ['Vue 3', 'TypeScript', 'Vite', 'ECharts', 'Tailwind CSS'],
    highlights: [
      '四模式统一统计口径，看板上直接显示总 HP 与环比涨幅',
      '本地缓存驱动，首次加载边算边出图表，二次访问秒开',
      '移动端适配，窄屏下长标签组件内横向滚动，整页不出现横向滚动条'
    ],
    demoUrl: 'https://hsr-trend.cduyzh.top/',
    featured: true,
    visibility: 'public'
  },
  {
    id: '03',
    slug: 'luna-note',
    title: '月来信',
    summary: '专注隐私的经期规律记录与伴侣关怀提醒工具，以温和克制的设计守护身心节奏。',
    description: '针对市面经期健康应用普遍存在的开屏广告繁杂、社区信息过载及隐私顾虑，月来信尝试打造一款纯粹、温润且安全的轻量记录工具。除了基础的周期计算与生理期记录外，核心探索伴侣间的状态自然同步与关怀提醒机制，用非侵入式的方式传递关心。',
    status: '开发中',
    cover: projectCovers.lunaNote,
    coverAlt: '月来信项目界面设计概念图：包含经期周期圆环与伴侣关怀提醒卡片',
    tags: ['生活工具', '隐私安全', '周期计算', '关怀提醒'],
    year: '2026',
    role: '产品构思与独立开发',
    technologies: ['React', 'TypeScript', 'Tailwind CSS', 'IndexedDB', 'PWA'],
    highlights: [
      '端侧本地加密存储，经期生理数据严格保留在用户设备内',
      '轻量化周期环形视图，直观呈现生理期与预测关键节点',
      '伴侣轻提醒方案，提供温和、非侵入式的状态通知与关怀建议'
    ],
    featured: true,
    visibility: 'public'
  },
  {
    id: '04',
    slug: 'chengdu-radar',
    title: '成都区级降雨与精细网格气象',
    summary: '面向成都及周边区县的精细化网格降水与雷达云图速览，聚焦超局地短时天气。',
    description: '成都盆地地形多变，常出现“东边暴雨、西边晴空”的超局地降水现象。该项目聚焦成都各区县精细网格气象数据，汇聚多普勒雷达反射率拼图与短时临近外推预报，提供简洁无干扰的降水时间轴推演与局地降雨提醒。',
    status: '开发中',
    cover: projectCovers.chengduWeather,
    coverAlt: '成都区级降雨项目概念图：包含成都区县坐标网格与多普勒雷达反射率拼图',
    tags: ['气象观测', '数据可视化', '地理信息', '成都本地'],
    year: '2026',
    role: '数据整理与前端研发',
    technologies: ['TypeScript', 'Canvas / WebGL', '气象数据接口', 'GeoJSON'],
    highlights: [
      '聚焦成都区县级精细化切片，直观呈现局地云团移动趋势',
      '摒弃商业天气应用的冗余资讯流，专注于核心降水雷达与分钟刻度',
      '针对高分辨率雷达切片实现轻量渲染管线'
    ],
    featured: true,
    visibility: 'public'
  },
  {
    id: '05',
    slug: 'game-radar',
    title: '未发售游戏前瞻与发售日聚合',
    summary: '追踪全球独立与主流作品的发售日更迭、平台排期与发售口碑前瞻聚合。',
    description: '主机与 PC 游戏延期频繁、发售信息分散在各大发布会与平台。该工具旨在建立一份结构清晰的未来新游时间轴，支持按游戏类型、平台（Steam / PS5 / Switch 2）、期待度评级进行筛选与发售倒计时提醒。',
    status: '构思中',
    cover: projectCovers.gameRadar,
    coverAlt: '未来未发售游戏时间线示意图：包含季度排期节点与平台期待度标记',
    tags: ['游戏资讯', '数据聚合', '时间线', '独立游戏'],
    year: '2026',
    role: '构思与数据抓取设计',
    technologies: ['Next.js', 'TypeScript', 'Node.js 爬虫/聚合', 'Tailwind CSS'],
    highlights: [
      '发售日变动动态追踪，直观标记延期与确定发售节点',
      '多维度标签筛选（独立/3A、发布平台、引擎与发售季度）',
      '个人期待清单与日历订阅导入导出'
    ],
    featured: true,
    visibility: 'public'
  },
  {
    id: '06',
    slug: 'prompt-matrix',
    title: 'GPT Image 提示词工作库',
    summary: '面向生成式图像的结构化提示词资产库，模块化沉淀艺术风格、镜头景别与光影配方。',
    description: '解决日常 AI 绘图过程中优质 Prompt 易丢失、版本混乱与参数难复用的痛点。构建标准化的提示词语法树，将艺术流派、构图光影、负向词汇、渲染引擎参数以积木形式拼装，支持快速复制、一键测试与效果版本回溯。',
    status: '研究中',
    cover: projectCovers.promptMatrix,
    coverAlt: 'GPT Image 提示词语法树概念图：展示主体、光影与构图参数积木模块',
    tags: ['生成式 AI', 'Prompt 工程', '工具库', '灵感管理'],
    year: '2025',
    role: '独立设计与工具沉淀',
    technologies: ['React', 'TypeScript', 'LocalStorage', 'Tailwind CSS'],
    highlights: [
      '参数化提示词拼装，支持占位符与动态变量插值',
      '分类标签化索引（光影、镜头、材质、画风体系）',
      '本地快照导出，沉淀高可用高质量的生图配方'
    ],
    featured: false,
    visibility: 'public'
  },
  {
    id: '07',
    slug: 'starrail-intel',
    category: 'game',
    title: '星铁强敌弱点与战斗机制速查',
    summary: '崩坏：星穹铁道 混沌回忆与末日幻影强敌机制速查，整理弱点属性、韧性条与抗性数据。',
    description: '针对回合制高难关卡中 BOSS 技能机制繁复、抗性弱点记不准的问题，整理出的高效率资料速查工具。清晰罗列历代混沌回忆与深渊首领的属性弱点、韧性值、受控免疫及核心应对策略，辅助玩家快速调整配队阵容。',
    status: '研究中',
    cover: projectCovers.starRailIntel,
    coverAlt: '星穹铁道强敌资料速查界面图：展示首领弱点属性、韧性条与抗性矩阵',
    tags: ['游戏数据', '弱点速查', '配队辅助', '星穹铁道'],
    year: '2025',
    role: '资料整理与前端实现',
    technologies: ['React', 'TypeScript', '静态数据索引', 'Fuzzy Search'],
    highlights: [
      '全 BOSS 属性抗性与韧性数值结构化一览',
      '按弱点属性与版本周期快速筛选过滤',
      '轻量纯静态架构，离线环境亦可毫秒级模糊检索'
    ],
    featured: false,
    visibility: 'public'
  },
  {
    id: '08',
    slug: 'avatar-workflow',
    title: '人物立绘与角色卡片自动化工作流',
    summary: '探索基于轻量 AI 工作流的角色立绘生成与统一规格人物设定卡片自动化管线。',
    description: '结合本地或云端图像模型，设计一套将人物设定描述自动拆解为风格化肖像、调色方案与属性徽章的工作流。产出高一致性的角色卡片排版，探索前端排版引擎与生图 API 的无缝编排。',
    status: '研究中',
    cover: projectCovers.avatarWorkflow,
    coverAlt: '人物卡片自动化工作流概念图：展示肖像排版、属性面板与三步生成管线',
    tags: ['AI 工作流', '角色设定', '前端生成', '视觉设计'],
    year: '2025',
    role: '工作流设计与前端管线',
    technologies: ['TypeScript', 'Canvas', 'HTML-to-Image', 'SVG'],
    highlights: [
      '标准化人物属性卡片排版模板，支持高分辨率导出',
      '统一色调与材质质感管线，确保系列角色视觉一致性',
      '前端即时微调布局，快速修正提示词与图文比例'
    ],
    featured: false,
    visibility: 'public'
  },
  {
    id: '10',
    slug: 'panda-svg',
    category: 'game',
    title: 'AI 大模型 SVG 动画能力大比拼：熊猫骑行实验室',
    summary: '实测 GPT、Claude、DeepSeek、Qwen 等主流 AI 大模型的 SVG 动画生成能力。',
    description: '用同一道“熊猫骑自行车”提示词，实测 GPT、Claude、DeepSeek、Qwen 等主流 AI 大模型的 SVG 动画生成能力。集中展示不同模型的实际作品，直观对比代码生成、画面表现与动画效果，看看谁的熊猫骑得更好！',
    status: '已上线',
    cover: '/assets/panda-svg-cover.jpg',
    coverAlt: '熊猫骑行实验室界面图：展示 AI 生成的 SVG 动画与模型对比',
    tags: ['AI大模型', 'SVG动画', '代码生成', '评测对比'],
    year: '2026',
    role: '独立开发',
    technologies: ['HTML', 'CSS', 'JavaScript', 'AI生成'],
    highlights: [
      '用同一提示词实测主流大模型 SVG 动画生成',
      '集中展示并直观对比代码生成、画面表现与动画效果',
      '无框架轻量级原生前端实现，沉浸式动画对比体验'
    ],
    demoUrl: 'https://panda.cduyzh.top/',
    featured: true,
    visibility: 'public'
  }
];

/**
 * 获取公开可见的项目列表（自动过滤 draft），按 ID 降序（即添加时间降序）排列
 */
export const getPublicProjects = (): Project[] => {
  return projectsData
    .filter((project) => project.visibility === 'public')
    .sort((a, b) => Number(b.id) - Number(a.id));
};
