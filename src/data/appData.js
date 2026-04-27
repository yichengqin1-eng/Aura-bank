export const navItems = [
  { label: '全景概览', icon: 'fa-solid fa-border-all', route: '/' },
  { label: '我的资产', icon: 'fa-solid fa-wallet', route: '/assets' },
  { label: '财富投资', icon: 'fa-solid fa-chart-line', route: '/investments' },
  { label: '转账汇款', icon: 'fa-solid fa-arrow-right-arrow-left', route: '/transfer' },
  { label: '黑金卡片', icon: 'fa-regular fa-credit-card', disabled: true },
];

export const quickContacts = [
  { name: '李女士', avatar: 'https://ui-avatars.com/api/?name=L+M&background=333&color=fff' },
  { name: '王总', avatar: 'https://ui-avatars.com/api/?name=W+Z&background=333&color=fff' },
  { name: '陈先生', avatar: 'https://ui-avatars.com/api/?name=C+J&background=333&color=fff' },
];

export const dashboardTrendLabels = ['10月', '11月', '12月', '1月', '2月', '本月'];
export const dashboardTrendValues = [15500000, 16800000, 16750000, 17200000, 17900000, 18654390];

export const assetsAllocation = [
  {
    name: '现金及活期存款',
    description: '包含人民币及外币活期',
    value: 4250000,
    percent: '22.8%',
    iconClass: 'cash',
    icon: 'fa-solid fa-money-bill-wave',
  },
  {
    name: '专享理财产品',
    description: '稳健型及封闭式基金',
    value: 8600000,
    percent: '46.1%',
    iconClass: 'fund',
    icon: 'fa-solid fa-arrow-trend-up',
  },
  {
    name: '家族信托',
    description: '长期传承财富配置',
    value: 4500000,
    percent: '24.1%',
    iconClass: 'trust',
    icon: 'fa-solid fa-hands-holding-circle',
  },
  {
    name: '海外资产',
    description: '美元债及海外基金',
    value: 1304390,
    percent: '7.0%',
    iconClass: 'foreign',
    icon: 'fa-solid fa-earth-americas',
  },
];

export const accountList = [
  {
    title: '黑金储蓄卡',
    subtitle: '活期结算账户',
    tail: '**** 8888',
    openedAt: '2019-05-12',
    status: '正常',
    balance: '¥ 2,850,000.00',
    icon: 'fa-regular fa-credit-card',
    iconStyle: '',
  },
  {
    title: '多币种财富专户',
    subtitle: '外汇理财专用',
    tail: '**** 9921',
    openedAt: '2021-11-05',
    status: '正常',
    balance: '$ 180,000.00',
    icon: 'fa-solid fa-globe',
    iconStyle: 'soft-gray',
  },
  {
    title: '基金交易专户',
    subtitle: '理财认购分红',
    tail: '**** 3345',
    openedAt: '2020-03-22',
    status: '正常',
    balance: '¥ 8,600,000.00',
    icon: 'fa-solid fa-file-contract',
    iconStyle: 'soft-green',
  },
];

export const featuredInvestment = {
  title: 'Aura 全球宏观对冲基金（美元份额）',
  description: '专注投资于全球高收益债券及蓝筹股，抗跌属性较强。',
  growthLabel: '近一年净值增长',
  growthValue: '+12.4%',
  minimumLabel: '起投金额',
  minimumValue: '$ 50,000.00',
};

export const investmentCards = [
  {
    title: '家族信托计划',
    icon: 'fa-solid fa-hands-holding-circle',
    iconColor: 'var(--accent-gold)',
    tags: ['专属定制', '财富传承'],
    rateLabel: '基准收益率',
    rateValue: '4.5% - 6.0%',
    metaLeft: '期限灵动',
    metaRight: '起投 ¥1000万',
  },
  {
    title: 'Aura 稳健票据理财',
    icon: 'fa-solid fa-file-invoice-dollar',
    iconColor: '#66706a',
    tags: ['R1 低风险', '保本保息'],
    rateLabel: '固定年化收益',
    rateValue: '3.25%',
    rateColor: 'var(--success)',
    metaLeft: '期限 180天',
    metaRight: '起投 ¥50万',
  },
];

export const fundList = [
  {
    title: '交银新常态混合A',
    subtitle: '519712 | 股票型混合',
    price: '1.4592',
    dayChange: '+1.24%',
    yearChange: '+18.4%',
    positive: true,
    icon: 'fa-solid fa-chart-area',
  },
  {
    title: '易方达蓝筹精选',
    subtitle: '005827 | 偏股混合',
    price: '2.3140',
    dayChange: '-0.45%',
    yearChange: '+4.2%',
    positive: false,
    icon: 'fa-solid fa-industry',
  },
  {
    title: '香港比特币ETF（另类资产）',
    subtitle: '3042.HK | 特别另类投资',
    price: '$ 8.940',
    dayChange: '+4.20%',
    yearChange: '+145.2%',
    positive: true,
    icon: 'fa-brands fa-bitcoin',
    iconStyle: 'soft-green',
  },
];

export const initialAiMessage =
  '尊敬的裴先生，您好！我是您的专属 Aura AI 财富顾问。\\n\\n今天想了解信托，还是公募基金配置建议？';

export const transferLimits = [
  ['单笔限额', '¥ 5,000,000.00'],
  ['日累计限额', '¥ 20,000,000.00'],
  ['到账时间', '实时到账'],
];

export const transferNotice =
  '您正在使用高级 VIP 通道，大额转账将在 2 小时内由专属客户经理进行电话复核，请保持手机畅通。';

export const fallbackTransactions = [
  {
    name: 'Apple Store 官方旗舰店',
    icon: 'fa-brands fa-apple',
    date: '今天, 14:32',
    category: '数码电子',
    status: 'completed',
    statusText: '交易成功',
    amount: -24999,
  },
  {
    name: 'Aura 专享家族信托理财收益',
    icon: 'fa-solid fa-gem',
    date: '昨天, 09:15',
    category: '投资收益',
    status: 'completed',
    statusText: '资金入账',
    amount: 85890,
  },
];
