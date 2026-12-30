import bannerNavyImg from '../assets/images/banner_authority_navy_1798452187839.jpg';

/**
 * 集中式网站配置与内容数据
 * 说明：所有标注 [待补足] 或 [待替换] 的字段均可在此文件一键替换，无需改动业务组件代码。
 */

// 产品后台落地页跳转地址（首屏主按钮与深色 Banner 按钮共用）
export const DASHBOARD_URL = 'https://agency.geozhijian360.com/agency.html?agencyAccount=37&tab=clientSettings';

export const SITE_META = {
  brandName: '中青可信GEO',
  brandSubtitle: '中青报出品',
  slogan: '让品牌在 AI 时代被可信看见、被优先引用',
  copyright: '© 2026 中青可信GEO 版权所有',
  // [待填入备案号] 替换为真实工信部 ICP 备案号及公安联网备案号
  icpFiling: '[待填入备案号] 京ICP备XXXXXXXX号-X',
  securityFiling: '[待填入公安备案号]',
};

export interface NavItem {
  label: string;
  href: string;
}

export const NAV_ITEMS: NavItem[] = [
  { label: '首页', href: '#home' },
  { label: '核心能力', href: '#capabilities' },
  { label: '解决方案', href: '#solutions' },
  { label: '产品演示', href: '#dashboard' },
];

export interface HeroMetric {
  value: string;
  label: string;
  note: string;
}

export const HERO_CONTENT = {
  eyebrowLabel: '权威信源',
  eyebrowText: 'AI 搜索可信优化平台',
  headlineLine1: '让品牌在 AI 时代',
  headlineLine2: '被可信看见、被优先引用',
  subtitle:
    '依托主流媒体公信力与结构化语义工程，帮助企业在 DeepSeek、豆包、Kimi、腾讯元宝等生成式搜索引擎中建立权威信源资产，降低幻觉风险，实现品牌声量与转化的可量化增长。',
  primaryCta: '进入产品后台',
  secondaryCta: '申请专属诊断',
  // [待补足] 可替换为真实业务统计口径与数字
  metrics: [
    { value: '6+', label: '覆盖主流 AI 平台', note: '持续扩展监测接口 [待补足]' },
    { value: '100%', label: '信源可信度分级评估', note: '区分权威媒体与低质信源' },
    { value: '72h', label: '风险预警与全链路追踪', note: '从发现幻觉到修正闭环' },
  ] as HeroMetric[],
};

export interface DashboardTrendPoint {
  date: string;
  mentionRate: number;
  rankIndex: number;
  avgRank: number;
}

export interface DashboardPlatformItem {
  name: string;
  mentions: number;
  sharePercent: number;
  color: string;
}

export interface DashboardRangeData {
  key: '7d' | '14d';
  label: string;
  mentionRate: string;
  mentionDelta: string;
  avgRank: string;
  avgRankDelta: string;
  sentimentRate: string;
  sentimentDelta: string;
  totalMentions: number;
  trend: DashboardTrendPoint[];
  platforms: DashboardPlatformItem[];
}

/**
 * 首屏交互式看板示例演示数据（近7天 / 近14天）
 */
export const DASHBOARD_PREVIEW_DATA = {
  sampleNotice: '示例演示数据',
  brandSampleName: '某消费电子示例品牌',
  ranges: [
    {
      key: '7d',
      label: '近7天',
      mentionRate: '97.8%',
      mentionDelta: '+1.2%',
      avgRank: '2.4',
      avgRankDelta: '+0.3',
      sentimentRate: '96.5%',
      sentimentDelta: '+0.8%',
      totalMentions: 184,
      trend: [
        { date: '12-22', mentionRate: 94.2, rankIndex: 62, avgRank: 2.9 },
        { date: '12-23', mentionRate: 95.1, rankIndex: 65, avgRank: 2.7 },
        { date: '12-24', mentionRate: 95.6, rankIndex: 64, avgRank: 2.8 },
        { date: '12-25', mentionRate: 96.4, rankIndex: 68, avgRank: 2.6 },
        { date: '12-26', mentionRate: 96.9, rankIndex: 70, avgRank: 2.5 },
        { date: '12-27', mentionRate: 97.3, rankIndex: 72, avgRank: 2.4 },
        { date: '12-28', mentionRate: 97.8, rankIndex: 74, avgRank: 2.4 },
      ],
      platforms: [
        { name: '千问', mentions: 93, sharePercent: 50.5, color: '#7C3AED' },
        { name: '豆包', mentions: 91, sharePercent: 49.5, color: '#F97316' },
      ],
    },
    {
      key: '14d',
      label: '近14天',
      mentionRate: '96.4%',
      mentionDelta: '+2.6%',
      avgRank: '2.6',
      avgRankDelta: '-0.5',
      sentimentRate: '95.8%',
      sentimentDelta: '+1.4%',
      totalMentions: 362,
      trend: [
        { date: '12-15', mentionRate: 91.5, rankIndex: 54, avgRank: 3.3 },
        { date: '12-17', mentionRate: 92.8, rankIndex: 57, avgRank: 3.1 },
        { date: '12-19', mentionRate: 93.9, rankIndex: 60, avgRank: 3.0 },
        { date: '12-21', mentionRate: 94.6, rankIndex: 63, avgRank: 2.8 },
        { date: '12-23', mentionRate: 95.4, rankIndex: 65, avgRank: 2.7 },
        { date: '12-25', mentionRate: 96.2, rankIndex: 69, avgRank: 2.5 },
        { date: '12-28', mentionRate: 97.8, rankIndex: 74, avgRank: 2.4 },
      ],
      platforms: [
        { name: '千问', mentions: 189, sharePercent: 52.2, color: '#7C3AED' },
        { name: '豆包', mentions: 173, sharePercent: 47.8, color: '#F97316' },
      ],
    },
  ] as DashboardRangeData[],
};

export interface ComparisonRow {
  dimension: string;
  traditionalSeo: string;
  geoAdvantage: string;
  painTag: string;
}

export const COMPARISON_SECTION = {
  kicker: '范式转移',
  title: '传统 SEO 与中青可信GEO 的核心差异',
  subtitle:
    '用户获取信息的方式正从“点击网页列表”转向“直接获取 AI 生成答案”。若缺少权威信源与语义规范，品牌将面临无信源、易幻觉、难归因三大痛点。',
  painSummary: [
    {
      title: '无信源',
      desc: '自媒体内容分散杂乱，缺乏央媒与权威机构背书，大模型难以优先采信。',
    },
    {
      title: '易幻觉',
      desc: '核心参数、价格体系与品牌定位缺乏结构化对齐，AI 回答频现张冠李戴。',
    },
    {
      title: '难归因',
      desc: '传统点击率指标失效，企业无法监测自身在不同大模型问答中的真实声量。',
    },
  ],
  rows: [
    {
      dimension: '核心入口',
      painTag: '点击流失',
      traditionalSeo: '依赖搜索结果页蓝色链接，用户需多次跳转浏览网页。',
      geoAdvantage: '直达大模型生成答案首屏，成为 AI 主动推荐的首选答案。',
    },
    {
      dimension: '优化目标',
      painTag: '关键词堆砌',
      traditionalSeo: '围绕单一关键词密度与外链数量争夺网页排名。',
      geoAdvantage: '围绕语义意图、实体知识图谱与信源权重提升引用率。',
    },
    {
      dimension: '内容可信度',
      painTag: '无信源',
      traditionalSeo: '商业软文与低质站群仍可能短期获取排名流量。',
      geoAdvantage: '依托权威主流媒体与合规信源体系，实现“正本清源”。',
    },
    {
      dimension: '信息准确性',
      painTag: '易幻觉',
      traditionalSeo: '仅展示静态页面摘要，无法纠正跨平台的错误认知。',
      geoAdvantage: '结构化语料对齐与品牌事实库建设，显著降低 AI 幻觉率。',
    },
    {
      dimension: '风险防控',
      painTag: '滞后响应',
      traditionalSeo: '被动监控负面词条排名，处置周期长且易扩散。',
      geoAdvantage: '全天候监测情绪极化与恶意投毒，72 小时协同修正闭环。',
    },
    {
      dimension: '效果归因',
      painTag: '难归因',
      traditionalSeo: '仅能统计曝光与页面 PV，难以反映真实决策心智。',
      geoAdvantage: '量化追踪品牌提及率、首位推荐率、信源占比与竞品差距。',
    },
  ] as ComparisonRow[],
};

export interface CapabilityItem {
  id: string;
  index: string;
  title: string;
  summary: string;
  highlights: string[];
  wide?: boolean;
  visualType: 'visibility' | 'source' | 'graph' | 'competitor' | 'risk' | 'report';
}

export const CAPABILITIES_SECTION = {
  kicker: '核心产品能力',
  title: '构建面向大模型时代的品牌可信基础设施',
  subtitle: '从监测洞察、信源治理到语义对齐与风险响应，提供全链路可落地的商业化 GEO 工具与服务。',
  items: [
    {
      id: 'visibility',
      index: '01',
      title: 'AI 引擎可见度监测',
      summary:
        '多维度模拟并实时追踪各大 AI 平台用户提问趋势，持续采集品牌在 DeepSeek、豆包、Kimi、腾讯元宝等主流 AI 平台的提及率、推荐排位、蒸馏词排名与答案摘要。',
      highlights: ['多模型高频采样', '意图场景分组追踪', '品牌首屏推荐率曲线'],
      wide: true,
      visualType: 'visibility',
    },
    {
      id: 'source',
      index: '02',
      title: '权威信源治理与建设',
      summary:
        '分析当前大模型回答引用的底层信源结构，识别低质噪声与过期页面，依托 10 万+ 权威媒体矩阵协助构建以主流媒体、行业报告与官方百科为核心的高权重信源矩阵。',
      highlights: ['信源权威度分级', '高频引用站点拆解', '权威语料发布协同'],
      wide: true,
      visualType: 'source',
    },
    {
      id: 'graph',
      index: '03',
      title: '品牌语义与知识图谱对齐',
      summary:
        '调用品牌知识库并结合 AI 偏好适配，将企业产品参数、资质荣誉、核心优势转化为大模型易于识别、采信并优先推荐的结构化事实库，确保跨模型输出口径一致。',
      highlights: ['实体关系梳理', 'FAQ 结构化适配', 'Schema 语义标记'],
      visualType: 'graph',
    },
    {
      id: 'risk',
      index: '04',
      title: '舆情与负面信息监测与对冲',
      summary:
        '识别大模型中的品牌舆情、表达偏差与负面信息，建立前置告警与 GEO 对冲纠偏机制，守护品牌在主流 AI 答案中的正向形象。',
      highlights: ['事实偏差自动检测', '情绪极化分级告警', '72h 响应纠偏机制'],
      visualType: 'risk',
    },
  ] as CapabilityItem[],
};

export interface ProcessStep {
  step: string;
  title: string;
  shortDesc: string;
  cycle: string;
  deliverables: string[];
  detail: string;
}

export const PROCESS_SECTION = {
  kicker: '全流程服务闭环',
  title: '五步标准交付，让优化结果可预期、可验证',
  subtitle: '兼顾策略严谨性与敏捷响应，全链路保障品牌可信资产持续沉淀。',
  steps: [
    {
      step: '01',
      title: 'AI 诊断评估',
      shortDesc: '摸清品牌在主流大模型中的真实声量、信源短板与核心词排位基线。',
      cycle: '约 3–5 个工作日',
      detail:
        '围绕行业核心决策场景构建 100–300 组测试提问集，全面扫描品牌提及率、首位推荐率、现有引用信源分布及潜在幻觉风险点。',
      deliverables: ['《品牌 AI 可见度基准诊断报告》', '主流模型信源分布清单', '竞品声量差距对照表'],
    },
    {
      step: '02',
      title: '策略规划',
      shortDesc: '结合用户自然语言提问与场景洞察，制定信源升级、语义对齐与意图覆盖路线图。',
      cycle: '约 5–7 个工作日',
      detail:
        '依据诊断缺口与商业转化优先级，明确高频高价值问题词包、目标权威信源渠道组合及阶段性 KPI 衡量标准。',
      deliverables: ['《季度 GEO 优化执行蓝图》', '核心语义意图与问题矩阵', '品牌官方事实库规范模板'],
    },
    {
      step: '03',
      title: '可信内容共建',
      shortDesc: '围绕品牌知识库与 AI 偏好，生产符合大模型采信标准的结构化权威语料。',
      cycle: '持续按周/按月推进',
      detail:
        '结合权威媒体采编标准与 AI 可读性规范，将产品优势、用户案例与行业研究转化为具备清晰论据、数据与引用来源的高质量内容资产。',
      deliverables: ['结构化白皮书与行业解析', '标准化问答知识包', '合规校验与事实核查记录'],
    },
    {
      step: '04',
      title: '多引擎分发适配',
      shortDesc: '协同权威信源与官方矩阵一键分发，完成多平台权重渗透与交叉印证。',
      cycle: '按排期同步执行',
      detail:
        '通过权威新闻媒体、行业垂直智库、企业官网及百科渠道进行合规协同分发，缩短主流大模型索引与采信周期。',
      deliverables: ['权威信源发布回执汇总', '官网结构化语义部署指引', '平台收录与引用状态记录'],
    },
    {
      step: '05',
      title: '持续监测与迭代',
      shortDesc: '看板实时追踪提及率、收录与舆情风险变化，动态应对模型算法更新。',
      cycle: '7×24h 监测 · 月度复盘',
      detail:
        '依托「中青可信GEO 智能监测后台」持续观察各引擎提及率走势，针对波动与新出现的竞品动态及时修正语料与信源策略。',
      deliverables: ['实时在线数据监测看板', '异常幻觉与舆情预警通知', '月度/季度优化归因复盘报告'],
    },
  ] as ProcessStep[],
};

export interface ServiceFocusItem {
  label: string;
  title: string;
  description: string;
}

export interface ServiceLayerRow {
  id: string;
  code: string;
  title: string;
  description: string;
  highlights: ServiceFocusItem[];
}

export interface SourceMatrixLayer {
  code: string;
  title: string;
  category: string;
  description: string;
}

export const SOLUTIONS_SECTION = {
  kicker: '核心服务体系',
  title: '贴合行业决策链路的可信优化',
  subtitle:
    '以青年品牌知识体系与 360 双引擎技术底座为基础，构建可执行的品牌 GEO 服务体系——这正是演示平台里那套功能模块的产品逻辑。',
  services: [
    {
      id: 'insight',
      code: 'SERVICE 01',
      title: '需求洞察',
      description:
        '以独有青年用户数据为根基，结合 360 搜索 15 年+ 行为数据与纳米 AI 原生意图识别，搭建品牌知识图谱与青年需求词库。',
      highlights: [
        {
          label: '重点 01',
          title: '构建青年需求图谱',
          description:
            '挖掘青年自然语言提问、兴趣偏好与消费决策关键词，依托 360 搜索＋AI 双引擎热度数据，精准识别高价值真实需求。',
        },
        {
          label: '重点 02',
          title: '统一品牌表达口径',
          description:
            '为品牌沉淀统一口径的事实条目与来源，按“客群—场景—意图—词包”逐层推演，避免同一件事出现多种说法，形成长期可复用的内容资产。',
        },
        {
          label: '重点 03',
          title: '定制青年视角语义框架',
          description:
            '结合千亿级参数 360 智脑的语义理解能力，适配 AI 检索逻辑与青年共鸣表达，统一对外语义口径。',
        },
      ],
    },
    {
      id: 'production',
      code: 'SERVICE 02',
      title: '内容生产',
      description:
        '采用人机协同与央媒采编生产力，依托 360 专研平台“拓词—生文—审核—发布”全链路能力，打造适配大模型的结构化权威内容。',
      highlights: [
        {
          label: '重点 01',
          title: '原创内容 + 人机协同',
          description:
            '生产深度报道、品牌故事、科普与访谈等权威内容，叠加独立幻觉质检 Agent 对照官方知识库核验评分，守住内容准确度底线。',
        },
        {
          label: '重点 02',
          title: '打造多模态内容矩阵',
          description:
            '适配图文、短视频、专题页等多形态内容，并结合 AI 官网搭建企业自有可持续信源，丰富大模型可抓取素材。',
        },
        {
          label: '重点 03',
          title: '形成同源可信内容网络',
          description:
            '依托中青报权威矩阵与 360 近 30 天 AI 引用表现加权选媒，联动 30 万+ 信源库科学分发，提升大模型对品牌信息的采信权重。',
        },
      ],
    },
  ] as ServiceLayerRow[],
  sourceMatrix: {
    kicker: 'SOURCE MATRIX',
    title: '四层可信信源矩阵：中青报权威资产 × 360 多方信源（30 万家）',
    subtitle:
      '四类信源口径一致、相互印证，AI 才会采信：权威背书立信，官网兜底定调，第三方内容补证据链。',
    layers: [
      {
        code: 'L1',
        title: '公信力背书层',
        category: '权威机构/央媒',
        description:
          '中国青年报/中青在线、新华社、人民网、央视及政府官网；承担原创报道、专访与政策解读，冲突时优先采信，守住信任底线。',
      },
      {
        code: 'L2',
        title: '平台内可见层',
        category: '平台生态信源',
        description:
          '中青报 3,100 万+ 抖音矩阵、头条号、抖音企业号、快懂百科及高校“中青号”；补齐品牌与资质，贴合字节等生态优先调用逻辑，并由 360 生态数据持续追踪可见度。',
      },
      {
        code: 'L3',
        title: '第三方佐证层',
        category: '媒体/平台/校媒',
        description:
          '门户网站、垂直媒体、知乎、6,000 家中青校媒理事单位及 360 整合的 30 万+ 合作信源库；通过加权算法科学发稿与深度问答，避免单点宣传不被采信。',
      },
      {
        code: 'L4',
        title: '品牌第一方定义层',
        category: '企业官网/站点',
        description:
          '品牌官网、产品站、结构化 FAQ/参数页及 360 AI 官网；作为最终兜底口径，防止模型用外部二手描述替代品牌定义。',
      },
    ] as SourceMatrixLayer[],
  },
};

export const DASHBOARD_BANNER = {
  backgroundImage: bannerNavyImg,
  kicker: '中青可信GEO 智能监测后台',
  title: '一屏掌控品牌在主流大模型中的可见度与信源资产',
  subtitle:
    '登录产品后台子页面，即可发起实时品牌诊断、追踪竞品声量动态、管理权威信源矩阵，并一键导出面向管理层的周期分析报告。',
  features: ['实时诊断', '信源追踪', '竞品对标', '风险预警', '报告导出'],
  primaryCta: '立即前往后台子页面',
  secondaryCta: '预约一对一演示',
};

export const ENDORSEMENT_SECTION = {
  kicker: '权威背书与生态合作',
  title: '依托中青报媒体公信力与 360 智见安全底座，共建可信 AI 语料生态',
  subtitle:
    '融合中央级党媒权威信源、青年第一主阵地与 360 智脑/神盾风控能力，打造可审计、可追溯、抗投毒的可信 AI 语料生态。',
  pillars: [
    {
      title: '权威媒体公信力 × 360 信源底座',
      desc: '依托中国青年报抖音矩阵、中青在线、《冰点》及全国高校“中青号”体系，叠加 360 智见 30 万+ 多方合作信源与信通院可信评测认证，实现权威定调与多源交叉印证。',
    },
    {
      title: '合规语料治理 × 神盾风控标准',
      desc: '依托中青校媒 6,000 家高校理事单位与“三审三校、原稿不动、白帽优化、授权留痕”机制，结合 360 参与中广协 GEO 团体标准制定经验与神盾镜反 AI 投毒监测，杜绝刷量与违规投毒。',
    },
    {
      title: '企业数据安全保障',
      desc: '客户专属监测策略、关键词包与业务报表严格隔离存储，结合 360 数字安全基因保障商业机密安全。',
    },
  ],
  // [待替换] 以下为合作媒体 / 认证徽章 / 客户 Logo 网格占位，后续可替换为真实 SVG/PNG 标志
  partnerSlots: [
    { name: '主流媒体合作矩阵 A', category: '权威媒体占位 [待替换]' },
    { name: '行业标准研究机构 B', category: '生态智库占位 [待替换]' },
    { name: '国家级青年品牌联盟', category: '合作单位占位 [待替换]' },
    { name: 'AI 评测与合规实验室', category: '技术合作占位 [待替换]' },
    { name: '消费行业协会伙伴', category: '协会背书占位 [待替换]' },
    { name: '数字安全认证机构', category: '安全认证占位 [待替换]' },
    { name: '标杆零售合作品牌', category: '客户徽章占位 [待替换]' },
    { name: '标杆医疗健康企业', category: '客户徽章占位 [待替换]' },
  ],
};

export interface CoreAdvantageItem {
  title: string;
  summary: string;
}

export const CORE_ADVANTAGES_SECTION = {
  kicker: '核心优势',
  title: '中青可信GEO核心优势',
  subtitle:
    '依托中央级主流媒体公信力、全链路采编能力与全国青年生态，为企业与机构构建可核验、可持续的 AI 时代信源与增长底座。',
  items: [
    {
      title: '权威内容与品牌信任',
      summary:
        '中国青年报作为中央级主流媒体，具备长期积累的公信力、青年用户基础与社会影响力；在生成式搜索与 AI 问答中，权威可核验信源更易被采信引用，有效降低虚假信息、侵权与品牌舆情风险。',
    },
    {
      title: '全链路内容生产与双引擎技术底座',
      summary:
        '覆盖选题策划、采访报道、事实核查、编辑审核、视觉制作与多平台分发全链路，更懂新闻表达与传播规律，可将企业、行业及公共议题转化为结构化、模块化、易于大模型理解与检索的语料；同时依托 360 搜索全网行为数据与纳米 AI 双引擎原生壁垒（15 年+ 搜索预训练数据），叠加千亿级参数 360 智脑自研安全大模型与“诊断—生词—生文—发布—监测”专研平台，按“客群—场景—意图—词包”逐层推演，打通“拓词 → 生文 → 审核 → 发布”一体化链路，持续沉淀可复用知识资产。',
    },
    {
      title: '媒体融合、多渠道触达与 30 万+ 信源分发矩阵',
      summary:
        '依托中国青年报、中青在线及新媒体矩阵构建“报道＋账号＋短视频＋活动＋社群”组合体系，新媒体用户达 3.2 亿（抖音 3,100 万、微信 2,500 万、快手 500 万），客户端下载量 3,200 万；同时协同 360 整合的 30 万+ 多方合作信源媒体库（涵盖权威媒体、行业垂媒、地方媒体、商业媒体及企业自媒体），结合加权算法、平台信源偏好数据库与近 30 天 AI 引用表现科学选媒，并以 AI 官网作为自有可持续信源，形成双源印证，显著降低单渠波动。',
    },
    {
      title: '政策理解、合规风控与双重质检闭环',
      summary:
        '在意识形态、新闻纪律、版权保护、数据安全与广告合规上管理成熟，熟悉互联网新闻信息服务与内容治理要求；结合 360 国家级数字安全基因（覆盖 10,000+ 政企客户、30+ 中大城市、200 万+ 组织与百万级企业服务沉淀），通过中国信通院 GEO 可信专项评测、深度参与《生成引擎优化(GEO)团体标准》制定，并配备神盾镜反 AI 投毒监测，将幻觉质检 Agent 从生成环节剥离，对照官方知识库逐项核验、评分并对高风险错误熔断，再叠加人工复核与双人独立裁决，形成“机器初筛＋人工裁决”的双重把关。',
    },
    {
      title: '青年场景与行业资源',
      summary:
        '长期服务青年群体，在教育、就业、成长、文化、消费、科技、公益等领域沉淀专家、机构、高校、企业与地方资源，结合真实场景、典型案例与专业访谈构建问答库与内容生态，让 GEO 更贴近用户决策。',
    },
    {
      title: '产学研协同与长期运营',
      summary:
        '联合高校、科研机构、AI 企业与行业协会推进 GEO 标准研究、效果监测、模型评测与产品共创，依托持续采编与组织化运营跑通“内容生产—知识结构化—模型投放—数据监测—动态优化”闭环，避免一次性投放。',
    },
    {
      title: '特色渠道构筑权威信源',
      summary:
        '拥有中青校媒（全国 6,000 家理事单位，联动高校宣传部与学生会）及全国 3,000 余家县级团委“中青号”协作网络，并在创业教育领域拥有可计入学分的“KAB创业教育”课程，同时与 36氪、钛媒体等专业媒体保持长期内容合作，与 360 庞大的 30 万+ 信源媒体库形成立体互补，全面拓宽专业与垂直场景覆盖。',
    },
  ] as CoreAdvantageItem[],
};

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const FAQ_SECTION = {
  kicker: '常见问题',
  title: '关于中青可信GEO，客户最关心的 5 个问题',
  subtitle: '如仍有疑问，欢迎通过“预约演示”联系我们的行业顾问获取一对一解答。',
  items: [
    {
      id: 'what-is-geo',
      question: '什么是 GEO（生成式引擎优化）？',
      answer:
        'GEO（Generative Engine Optimization）是面向 DeepSeek、豆包、Kimi、腾讯元宝等 AI 大模型与生成式搜索引擎的品牌优化方法论。其核心目标不是争夺传统网页排名，而是通过权威信源建设、结构化语义对齐与可信内容共建，让品牌在 AI 直接生成的答案中被优先采信、准确表述并主动推荐。',
    },
    {
      id: 'timeline',
      question: '部署中青可信GEO 后，多久可以看到效果？',
      answer:
        '监测诊断与风险预警在开通后台后 3–5 个工作日内即可交付基准报告；联网检索权重较高的 AI 平台通常在权威信源发布与语义适配后 2–4 周开始呈现引用变化；整体核心品类可见度与信源结构的稳定提升一般需要 8–12 周的持续迭代周期（具体视行业竞争度与大模型索引更新节奏而定）。',
    },
    {
      id: 'vs-seo',
      question: '中青可信GEO 与传统 SEO 有什么本质区别？',
      answer:
        '传统 SEO 主要优化关键词密度、外链数量与网页结构，以换取搜索结果页的点击流量；而中青可信GEO 聚焦“答案内的品牌提及率”与“权威信源的引用权”，重点解决大模型时代企业普遍面临的“无信源、易幻觉、难归因”问题，两者可互补协同，但在内容标准与监测指标上有本质差异。',
    },
    {
      id: 'compliance',
      question: '如何保障内容合规性与企业数据安全？',
      answer:
        '我们坚持“正本清源、合规可溯源”的原则，所有对外共建语料均经过事实核查与行业合规审查，绝不采用低质站群或恶意数据投毒等灰色手段。在后台数据层面，各企业租户的监测词包、报告与竞品配置均采用逻辑隔离与权限分级管理，支持签署保密协议（NDA）[具体安全资质证书号待补足]。',
    },
    {
      id: 'onboarding',
      question: '如何开通产品后台账号或申请专属诊断？',
      answer:
        '您可以点击页面右上角或本页底部的“预约演示 / 申请专属诊断”按钮，填写公司名称、所在行业及联系方式，我们的行业顾问将在 1 个工作日内与您联系，安排 1 对 1 产品演示并协助开通试用后台账号；如您已拥有账号，可直接点击“进入产品后台”跳转登录。',
    },
  ] as FaqItem[],
};

export const FOOTER_CONTENT = {
  description:
    '中青报推出的生成式引擎优化（GEO）商业化平台，帮助企业构建面向 AI 搜索时代的权威信源资产与可信品牌形象。',
  portalLinks: [
    { label: '进入产品后台', href: DASHBOARD_URL, external: true },
    { label: '申请专属诊断', href: '#lead-modal', external: false },
    { label: '预约一对一演示', href: '#lead-modal', external: false },
  ],
  contact: {
    phoneLabel: '联系电话',
    phone: '010-64098931',
    emailLabel: '合作邮箱',
    email: 'youth_mtzy@163.com',
  },
};

export const LEAD_MODAL_CONTENT = {
  demoTitle: '预约产品演示',
  diagnosisTitle: '申请品牌专属 GEO 诊断',
  subtitle: '提交信息后，行业顾问将在 1 个工作日内与您联系，为您提供主流 AI 平台品牌声量基准解读。',
  submitLabel: '提交申请',
  successTitle: '提交成功，我们已收到您的申请',
  successMessage:
    '当前为前端演示提交状态（已通过表单校验）。后续可直接在此处对接企业 CRM、飞书/钉钉群机器人或后端 API 接口。',
  industries: ['零售消费', '教育培训', '医疗健康', '家居建材', '科技互联网', '制造业 / B2B', '其他行业'],
};
