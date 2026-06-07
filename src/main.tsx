import React, { useMemo, useState } from 'react';
import { createRoot } from 'react-dom/client';
import {
  Activity,
  AlertTriangle,
  BarChart3,
  Bell,
  Bot,
  BrainCircuit,
  CandlestickChart,
  CheckCircle2,
  Crosshair,
  Eye,
  Factory,
  FileText,
  Filter,
  Gauge,
  Layers3,
  LineChart,
  Lock,
  Newspaper,
  Play,
  Download,
  Radar,
  RefreshCw,
  Search,
  Send,
  Settings2,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
  Star,
  Store,
  Target,
  TrendingDown,
  TrendingUp,
  WalletCards,
  XCircle,
  Zap,
} from 'lucide-react';
import './styles.css';

type NavKey = 'dashboard' | 'research' | 'chart' | 'factory' | 'market' | 'portfolio' | 'risk';
type Market = 'A股' | '港股' | '美股' | 'Crypto';
type SignalType = 'buy' | 'sell' | 'take' | 'stop';
type RiskLevel = '低' | '中低' | '中' | '中高' | '高';
type OrderStatus = '待审批' | '已通过' | '已拒绝' | '观察';
type PositionBand = '<10%' | '10-30%' | '>30%';
type TraderPersona = '均衡' | '稳健优先' | '想赚足' | '怕错过' | '懒人';

type Signal = {
  id: string;
  label: string;
  type: SignalType;
  x: number;
  y: number;
  price: string;
  time: string;
  strategy: string;
  confidence: string;
  reason: string[];
  indicators: string[];
  result: string;
};

type StockResearchProfile = {
  style: string;
  stylePrinciple: string;
  rating: string;
  targetPrice: string;
  riskScore: string;
  suggestedPosition: string;
  sentimentScore: string;
  fiftyTwoWeek: string;
  pricePercentile: string;
  revenueGrowth: string;
  profitMargin: string;
  pe: string;
  peg: string;
  vix: string;
  putCall: string;
  treasuryYield: string;
  sector: string;
  sectorEtf: string;
  sectorStrength: string;
  sync: string;
  correlation: string;
  rotationStage: string;
  fundConcentration: string;
  fundSignal: string;
  optionIdeas: Array<{ name: string; description: string }>;
  warnings: string[];
  macroEvents: string[];
};

type Instrument = {
  id: string;
  market: Market;
  name: string;
  code: string;
  industry: string;
  theme: string;
  price: string;
  change: string;
  aiScore: number;
  risk: RiskLevel;
  trend: string;
  finance: string;
  news: string;
  technical: string;
  buyZone: string;
  take1: string;
  take2: string;
  stop: string;
  position: string;
  probability: string;
  tags: string[];
  supportLevels: Array<{ price: string; label: string; y: number }>;
  resistanceLevels: Array<{ price: string; label: string; y: number }>;
  research: StockResearchProfile;
};

type IndicatorSet = {
  name: string;
  accuracy: string;
  winRate: string;
  bestPeriod: string;
  falseSignal: string;
  sample: string;
  reason: string;
};

type Strategy = {
  id: string;
  name: string;
  market: string;
  risk: RiskLevel;
  annual: string;
  drawdown: string;
  sharpe: string;
  win: string;
  status: string;
  tags: string[];
  logic: string;
  buyRules: string[];
  sellRules: string[];
  positionRules: string[];
  holdings: Array<{
    code: string;
    name: string;
    market: string;
    weight: string;
    role: string;
    latestAction: string;
  }>;
  indicators: Array<{
    name: string;
    type: string;
    period: string;
    usage: string;
  }>;
  customIndicators: Array<{
    name: string;
    formula: string;
    usage: string;
  }>;
  backtestByYear: Array<{
    year: string;
    return: string;
    benchmark: string;
    drawdown: string;
    trades: string;
  }>;
  transferTests: Array<{
    code: string;
    name: string;
    market: string;
    return: string;
    drawdown: string;
    win: string;
    verdict: string;
  }>;
  failureCases: string[];
};

type LabInstrument = {
  code: string;
  name: string;
  market: string;
  price: number;
  dateRange: string;
  entries: string;
  volatilityTag: string;
  winRate: string;
  maxDrawdown: string;
  cagr: string;
  buy: number;
  add: number;
  reduce: number;
  take: number;
  stop: number;
  support: number;
  resistance: number;
};

type StrategyLabRow = {
  strategyId: string;
  return: string;
  drawdown: string;
  win: string;
  trades: string;
  verdict: string;
};

type Order = {
  id: string;
  name: string;
  action: string;
  amount: string;
  reason: string;
  status: OrderStatus;
};

function createResearchProfile(overrides: Partial<StockResearchProfile>): StockResearchProfile {
  return {
    style: 'Quality 质量',
    stylePrinciple: '关注财务稳健、盈利能力强、债务水平低、护城河明确的优质公司，适合中长期持有。',
    rating: '买入',
    targetPrice: '上方目标待模型确认',
    riskScore: '3/10',
    suggestedPosition: '20%',
    sentimentScore: '6.8',
    fiftyTwoWeek: '处于中高分位',
    pricePercentile: '68%',
    revenueGrowth: '+28.6%',
    profitMargin: '18.4%',
    pe: '32.4',
    peg: '0.82',
    vix: '21.5 / 中等波动',
    putCall: '1.18 / 略偏谨慎',
    treasuryYield: '4.54% / 流动性偏紧',
    sector: '科技',
    sectorEtf: 'SMH',
    sectorStrength: '62/100',
    sync: '78/100',
    correlation: '0.68',
    rotationStage: '扩散初期',
    fundConcentration: '中性期',
    fundSignal: '筹码分散，适合分批建仓',
    optionIdeas: [
      { name: 'Sell Put', description: '若愿意接货，可在支撑位下方卖出看跌期权收取权利金。' },
      { name: 'Buy Call', description: '若只想做方向，可以小仓位买入看涨期权控制下行风险。' },
    ],
    warnings: ['VIX 快速上升时降低仓位', '10 年美债收益率偏高会压制估值', '财报或政策事件前避免满仓'],
    macroEvents: ['美国 CPI / PPI 发布窗口', 'FOMC 利率决议', '中国 PMI 与产业政策更新'],
    ...overrides,
  };
}

const instruments: Instrument[] = [
  {
    id: 'cn-300750',
    market: 'A股',
    name: '宁德时代',
    code: '300750',
    industry: '新能源电池',
    theme: '储能 / 新能源车',
    price: '¥184.62',
    change: '+2.18%',
    aiScore: 86,
    risk: '中',
    trend: '趋势转强',
    finance: '现金流改善，海外收入占比提升',
    news: '储能订单和海外扩产进展偏正面',
    technical: '站上 MA20，放量突破短期箱体',
    buyZone: '181.80 - 185.20',
    take1: '196.40',
    take2: '208.00',
    stop: '176.30',
    position: '30%',
    probability: '67%',
    tags: ['新能源', '储能', '龙头', '机构重仓'],
    supportLevels: [
      { price: '181.80', label: '主要支撑', y: 218 },
      { price: '176.30', label: '强支撑/止损', y: 306 },
    ],
    resistanceLevels: [
      { price: '196.40', label: '关键压力', y: 138 },
      { price: '208.00', label: '第二压力', y: 88 },
    ],
    research: createResearchProfile({
      style: 'Growth + Quality 成长质量',
      rating: '谨慎买入',
      targetPrice: '¥208.00',
      riskScore: '4/10',
      suggestedPosition: '30%',
      sentimentScore: '7.1',
      fiftyTwoWeek: '¥132.40 - ¥218.60',
      pricePercentile: '61%',
      revenueGrowth: '+18.7%',
      profitMargin: '11.6%',
      pe: '24.8',
      peg: '0.94',
      sector: '新能源电池',
      sectorEtf: '新能源车ETF',
      sectorStrength: '66/100',
      sync: '74/100',
      correlation: '0.71',
      rotationStage: '修复扩散',
      fundSignal: '机构持仓稳定，储能订单改善带来增量资金',
      warnings: ['锂电价格波动影响毛利率', '海外扩产存在政策与汇率风险', '若跌破 ¥176.30 需降低仓位'],
    }),
  },
  {
    id: 'cn-603986',
    market: 'A股',
    name: '兆易创新',
    code: '603986',
    industry: '存储芯片设计',
    theme: '存储',
    price: '¥94.28',
    change: '+3.12%',
    aiScore: 88,
    risk: '中',
    trend: '趋势转强',
    finance: '毛利率修复，库存压力下降',
    news: 'NOR Flash 价格修复，国产替代预期升温',
    technical: '周线底部抬高，日线放量突破',
    buyZone: '91.80 - 95.00',
    take1: '103.60',
    take2: '112.00',
    stop: '87.40',
    position: '25%',
    probability: '69%',
    tags: ['存储', '芯片设计', '国产替代', '周期修复'],
    supportLevels: [
      { price: '91.80', label: '主要支撑', y: 218 },
      { price: '87.40', label: '强支撑/止损', y: 306 },
    ],
    resistanceLevels: [
      { price: '103.60', label: '关键压力', y: 138 },
      { price: '112.00', label: '第二压力', y: 88 },
    ],
    research: createResearchProfile({
      style: 'Cycle Recovery 周期修复',
      stylePrinciple: '关注库存周期拐点、价格修复、国产替代和利润率改善，适合分批建仓。',
      rating: '买入',
      targetPrice: '¥112.00',
      riskScore: '4/10',
      suggestedPosition: '25%',
      sentimentScore: '7.6',
      fiftyTwoWeek: '¥58.20 - ¥118.80',
      pricePercentile: '64%',
      revenueGrowth: '+32.5%',
      profitMargin: '14.2%',
      pe: '38.6',
      peg: '0.74',
      sector: '半导体存储',
      sectorEtf: '芯片ETF',
      sectorStrength: '72/100',
      sync: '82/100',
      correlation: '0.76',
      rotationStage: '扩散初期',
      fundConcentration: '吸筹期',
      fundSignal: '成交额放大，价格修复预期开始扩散',
      warnings: ['存储价格若回落会压缩利润', '国产替代节奏可能慢于预期', '高位放量滞涨时先减仓'],
    }),
  },
  {
    id: 'cn-688008',
    market: 'A股',
    name: '澜起科技',
    code: '688008',
    industry: '内存接口芯片',
    theme: '存储',
    price: '¥71.36',
    change: '+1.74%',
    aiScore: 84,
    risk: '中低',
    trend: '放量突破',
    finance: 'AI服务器需求驱动，研发强度高',
    news: 'DDR5 渗透和服务器平台升级形成催化',
    technical: '突破前高后回踩确认',
    buyZone: '69.80 - 72.20',
    take1: '78.60',
    take2: '84.50',
    stop: '66.40',
    position: '28%',
    probability: '66%',
    tags: ['存储', 'AI服务器', '接口芯片', '高研发'],
    supportLevels: [
      { price: '69.80', label: '主要支撑', y: 218 },
      { price: '66.40', label: '强支撑/止损', y: 306 },
    ],
    resistanceLevels: [
      { price: '78.60', label: '关键压力', y: 138 },
      { price: '84.50', label: '第二压力', y: 88 },
    ],
    research: createResearchProfile({
      style: 'Quality 质量',
      rating: '买入',
      targetPrice: '¥84.50',
      riskScore: '3/10',
      suggestedPosition: '28%',
      sentimentScore: '7.0',
      fiftyTwoWeek: '¥42.80 - ¥88.40',
      pricePercentile: '65%',
      revenueGrowth: '+26.4%',
      profitMargin: '25.8%',
      pe: '34.2',
      peg: '0.88',
      sector: 'AI服务器存储链',
      sectorEtf: '科创芯片ETF',
      sectorStrength: '69/100',
      sync: '79/100',
      correlation: '0.73',
      rotationStage: '龙头启动',
      fundSignal: '高研发和服务器需求形成资金偏好',
      warnings: ['客户认证节奏影响收入兑现', '高研发投入短期压制利润', '若跌破 ¥66.40 需暂停加仓'],
    }),
  },
  {
    id: 'us-nvda',
    market: '美股',
    name: 'NVIDIA',
    code: 'NVDA',
    industry: 'AI算力',
    theme: 'AI算力',
    price: '$142.18',
    change: '+1.05%',
    aiScore: 82,
    risk: '中高',
    trend: '趋势持有',
    finance: '数据中心收入强劲，估值敏感度高',
    news: 'Blackwell 出货节奏和云厂商资本开支是核心变量',
    technical: '上升通道内震荡，短线接近压力区',
    buyZone: '136.00 - 141.00',
    take1: '153.50',
    take2: '168.00',
    stop: '129.40',
    position: '20%',
    probability: '63%',
    tags: ['AI算力', 'GPU', '美股龙头', '高估值'],
    supportLevels: [
      { price: '136.00', label: '主要支撑', y: 218 },
      { price: '129.40', label: '强支撑/止损', y: 306 },
    ],
    resistanceLevels: [
      { price: '153.50', label: '关键压力', y: 138 },
      { price: '168.00', label: '第二压力', y: 88 },
    ],
    research: createResearchProfile({
      style: 'Momentum 动量',
      stylePrinciple: '关注趋势、盈利预期上修、资金拥挤度和估值风险，适合小仓位趋势跟随。',
      rating: '持有 / 回踩买入',
      targetPrice: '$168.00',
      riskScore: '6/10',
      suggestedPosition: '20%',
      sentimentScore: '7.4',
      fiftyTwoWeek: '$86.20 - $153.80',
      pricePercentile: '83%',
      revenueGrowth: '+78.4%',
      profitMargin: '51.2%',
      pe: '40.8',
      peg: '0.30',
      sector: 'AI算力',
      sectorEtf: 'SMH',
      sectorStrength: '82/100',
      sync: '86/100',
      correlation: '0.72',
      rotationStage: '高位分化',
      fundConcentration: '拥挤期',
      fundSignal: '机构资金仍强，但期权拥挤度偏高',
      warnings: ['估值对利率和财报预期高度敏感', 'Put/Call 偏高时警惕负 Gamma', '接近 $153.50 需要分批止盈'],
      optionIdeas: [
        { name: 'Call Spread', description: '若看多但担心估值波动，可用价差结构限制成本。' },
        { name: 'Protective Put', description: '持有正股时买入保护性看跌，控制财报跳空风险。' },
      ],
    }),
  },
  {
    id: 'hk-00700',
    market: '港股',
    name: '腾讯控股',
    code: '00700',
    industry: '互联网平台',
    theme: 'AI应用',
    price: 'HK$392.40',
    change: '+0.88%',
    aiScore: 78,
    risk: '中低',
    trend: '震荡上行',
    finance: '利润率改善，回购支撑估值',
    news: '游戏、广告、AI应用持续改善',
    technical: '位于中期均线上方，量能温和',
    buyZone: '382.00 - 395.00',
    take1: '418.00',
    take2: '442.00',
    stop: '368.00',
    position: '25%',
    probability: '61%',
    tags: ['港股', '互联网', '回购', 'AI应用'],
    supportLevels: [
      { price: '382.00', label: '主要支撑', y: 218 },
      { price: '368.00', label: '强支撑/止损', y: 306 },
    ],
    resistanceLevels: [
      { price: '418.00', label: '关键压力', y: 138 },
      { price: '442.00', label: '第二压力', y: 88 },
    ],
    research: createResearchProfile({
      style: 'Value + Quality 价值质量',
      rating: '增持',
      targetPrice: 'HK$442.00',
      riskScore: '3/10',
      suggestedPosition: '25%',
      sentimentScore: '6.5',
      fiftyTwoWeek: 'HK$286.00 - HK$428.00',
      pricePercentile: '74%',
      revenueGrowth: '+9.8%',
      profitMargin: '24.6%',
      pe: '18.4',
      peg: '1.12',
      sector: '互联网平台',
      sectorEtf: '恒生科技ETF',
      sectorStrength: '58/100',
      sync: '70/100',
      correlation: '0.66',
      rotationStage: '低位修复',
      fundConcentration: '中性期',
      fundSignal: '回购支撑估值，南向资金温和流入',
      warnings: ['游戏流水和广告恢复不及预期', '港股流动性受美元利率影响', '低波动不适合激进追涨'],
    }),
  },
  {
    id: 'crypto-btc',
    market: 'Crypto',
    name: 'Bitcoin',
    code: 'BTC/USDT',
    industry: '数字资产',
    theme: 'Crypto',
    price: '$69,420',
    change: '+2.96%',
    aiScore: 80,
    risk: '高',
    trend: '高波动上行',
    finance: '链上持币结构稳定，资金费率偏热',
    news: 'ETF 资金流和宏观利率预期驱动波动',
    technical: '突破箱体后回踩，短线波动率抬升',
    buyZone: '67,800 - 69,600',
    take1: '74,800',
    take2: '80,500',
    stop: '64,900',
    position: '15%',
    probability: '65%',
    tags: ['Crypto', '24x7', '高波动', '趋势策略'],
    supportLevels: [
      { price: '67,800', label: '主要支撑', y: 218 },
      { price: '64,900', label: '强支撑/止损', y: 306 },
    ],
    resistanceLevels: [
      { price: '74,800', label: '关键压力', y: 138 },
      { price: '80,500', label: '第二压力', y: 88 },
    ],
    research: createResearchProfile({
      style: 'Volatility Trend 波动趋势',
      stylePrinciple: '关注趋势、波动率、资金费率、链上持仓结构和清算风险，适合严格止损的小仓位交易。',
      rating: '趋势持有',
      targetPrice: '$80,500',
      riskScore: '7/10',
      suggestedPosition: '15%',
      sentimentScore: '6.9',
      fiftyTwoWeek: '$38,500 - $73,800',
      pricePercentile: '88%',
      revenueGrowth: '链上活跃度 +18%',
      profitMargin: '不适用',
      pe: '不适用',
      peg: '不适用',
      vix: 'Crypto 波动率偏高',
      putCall: '资金费率偏热',
      treasuryYield: '美元流动性偏紧',
      sector: '数字资产',
      sectorEtf: 'BTC ETF',
      sectorStrength: '76/100',
      sync: '84/100',
      correlation: '0.64',
      rotationStage: '趋势扩散',
      fundConcentration: '高波动吸筹',
      fundSignal: 'ETF资金流入支撑，但杠杆资金偏热',
      optionIdeas: [
        { name: 'Protective Put', description: '持有 BTC 时用保护性看跌控制极端下跌。' },
        { name: 'Covered Call', description: '高波动持仓可卖出虚值看涨增强收益。' },
      ],
      warnings: ['资金费率过热后容易出现快速清算', '周末流动性薄弱会放大波动', '跌破 $64,900 必须降低仓位'],
    }),
  },
];

const baseSignals: Signal[] = [
  {
    id: 's1',
    label: 'B1',
    type: 'buy',
    x: 18,
    y: 63,
    price: '38.20',
    time: '2025-08-12 10:30',
    strategy: '趋势突破 + AI 确认',
    confidence: '72%',
    reason: ['突破近 20 日高点', '成交量放大至 5 日均量 1.8 倍', 'MACD 金叉后柱体扩大'],
    indicators: ['RSI 62，未进入超买', '站上 MA5/MA10/MA20', 'ATR 波动率温和抬升'],
    result: '10 日后最大浮盈 8.7%，信号有效。',
  },
  {
    id: 's2',
    label: 'S1',
    type: 'sell',
    x: 37,
    y: 34,
    price: '43.80',
    time: '2025-09-03 14:15',
    strategy: '移动止盈',
    confidence: '68%',
    reason: ['价格接近第二目标位', '成交量未继续放大', '短周期动量背离'],
    indicators: ['RSI 74，进入偏热区', 'MACD 红柱缩短', '价格远离 MA20'],
    result: '卖出后 5 日回撤 4.1%，保护利润。',
  },
  {
    id: 's3',
    label: 'B2',
    type: 'buy',
    x: 56,
    y: 58,
    price: '40.60',
    time: '2025-10-21 09:55',
    strategy: '回踩确认',
    confidence: '64%',
    reason: ['回踩 MA20 后重新站回', '资金流从负转正', 'AI 5 日上涨概率升至 66%'],
    indicators: ['BOLL 中轨支撑', 'KDJ 低位金叉', '成交额恢复至均值上方'],
    result: '3 日后上涨 3.2%，后续震荡。',
  },
  {
    id: 's4',
    label: 'SL',
    type: 'stop',
    x: 74,
    y: 72,
    price: '37.10',
    time: '2025-11-18 13:40',
    strategy: '风控止损',
    confidence: '81%',
    reason: ['跌破策略失效价', '大盘风险状态升高', '模型置信度快速下降'],
    indicators: ['跌破 MA20/MA60', 'ATR 快速放大', '资金流连续 3 日流出'],
    result: '止损后继续下探 5.4%，风控有效。',
  },
];

const initialStrategies: Strategy[] = [
  {
    id: 'st-1',
    name: '稳健趋势 Alpha',
    market: 'A股 / 港股',
    risk: '中低',
    annual: '18.6%',
    drawdown: '7.8%',
    sharpe: '1.72',
    win: '58%',
    status: '模拟盘验证',
    tags: ['趋势突破', '低回撤', '人工确认'],
    logic: '只在中期趋势转强且资金确认时买入，跌破趋势失效价立即退出。核心目标是少交易、低回撤、只做胜率较高的趋势段。',
    buyRules: ['收盘价站上 MA20 和 MA60', '成交量大于 20 日均量 1.4 倍', 'RSI 介于 48-68，避免高位追涨', 'AI趋势评分大于 70 且大盘风险不高'],
    sellRules: ['跌破 MA20 两日不收回', '价格触及第二压力位后动量背离', 'ATR 快速放大且资金流转负', '单笔浮亏达到 4.5% 触发风控'],
    positionRules: ['单股基础仓位 10%-18%', '确认突破后最多加到 25%', '行业集中度不超过 40%', '连续两次误信号后策略降权'],
    holdings: [
      { code: '300750', name: '宁德时代', market: 'A股', weight: '18%', role: '新能源趋势核心', latestAction: '买入区观察' },
      { code: '603986', name: '兆易创新', market: 'A股', weight: '14%', role: '存储周期修复', latestAction: '放量突破买入' },
      { code: '688008', name: '澜起科技', market: 'A股', weight: '12%', role: 'AI服务器存储链', latestAction: '回踩确认' },
      { code: '00700', name: '腾讯控股', market: '港股', weight: '10%', role: '低波动平台资产', latestAction: '趋势持有' },
    ],
    indicators: [
      { name: 'MA20 / MA60', type: '趋势', period: '日线', usage: '判断中期趋势是否转强，过滤弱势反弹。' },
      { name: '成交量均比', type: '量价', period: '日线', usage: '确认突破是否有真实资金参与。' },
      { name: 'RSI14', type: '动量', period: '日线', usage: '过滤过热追涨和弱势反弹。' },
      { name: 'ATR14', type: '波动率', period: '日线', usage: '决定止损宽度和仓位缩放。' },
    ],
    customIndicators: [
      { name: 'AI趋势评分', formula: '0.35*均线结构 + 0.25*资金流 + 0.2*量能确认 + 0.2*消息面情绪', usage: '超过 70 才允许新开仓，低于 55 停止加仓。' },
      { name: '突破质量分', formula: '放量倍数 * 收盘突破幅度 / ATR14', usage: '区分有效突破和缩量假突破。' },
    ],
    backtestByYear: [
      { year: '2021', return: '+16.8%', benchmark: '+4.8%', drawdown: '-6.9%', trades: '42' },
      { year: '2022', return: '+7.4%', benchmark: '-15.1%', drawdown: '-7.8%', trades: '31' },
      { year: '2023', return: '+21.6%', benchmark: '+3.2%', drawdown: '-6.4%', trades: '46' },
      { year: '2024', return: '+18.9%', benchmark: '+8.7%', drawdown: '-7.2%', trades: '39' },
      { year: '2025', return: '+20.1%', benchmark: '+10.4%', drawdown: '-5.8%', trades: '44' },
    ],
    transferTests: [
      { code: '300750', name: '宁德时代', market: 'A股', return: '+18.2%', drawdown: '-8.1%', win: '57%', verdict: '适配，趋势段清晰但波动较大。' },
      { code: '603986', name: '兆易创新', market: 'A股', return: '+24.7%', drawdown: '-9.3%', win: '61%', verdict: '适配，周期修复阶段效果更好。' },
      { code: 'NVDA', name: 'NVIDIA', market: '美股', return: '+31.5%', drawdown: '-13.8%', win: '54%', verdict: '收益高但回撤超出稳健目标。' },
      { code: 'BTC/USDT', name: 'Bitcoin', market: 'Crypto', return: '+12.4%', drawdown: '-21.6%', win: '48%', verdict: '不适配，24x7 高波动需要单独风控。' },
    ],
    failureCases: ['缩量突破后快速回落', '财报或政策突发导致跳空', '高位 RSI 钝化后趋势反转', '行业系统性风险升高时同向回撤'],
  },
  {
    id: 'st-2',
    name: 'BTC 波动率网格',
    market: 'Crypto',
    risk: '中',
    annual: '32.4%',
    drawdown: '14.2%',
    sharpe: '1.38',
    win: '64%',
    status: '可模拟跟单',
    tags: ['网格', '趋势过滤', '24x7'],
    logic: '在 BTC 中期趋势不破坏时运行波动率网格，趋势向上时提高下沿补仓权重，跌破风控线时暂停网格。',
    buyRules: ['价格回落到动态网格下沿', '资金费率低于过热阈值', 'ATR 分位数处于 35%-80%', '4小时趋势评分不低于 55'],
    sellRules: ['价格触及上沿网格自动止盈', '资金费率过热且 RSI 超过 76', '跌破 4小时 MA120 暂停补仓', '单轮网格浮亏超过 8% 降低密度'],
    positionRules: ['单格资金 3%-5%', '最大网格占用 35%', '高波动时扩大间距', '趋势转空时只减仓不补仓'],
    holdings: [
      { code: 'BTC/USDT', name: 'Bitcoin', market: 'Crypto', weight: '70%', role: '主交易标的', latestAction: '网格补仓' },
      { code: 'ETH/USDT', name: 'Ethereum', market: 'Crypto', weight: '20%', role: '相关资产验证', latestAction: '低仓位跟随' },
      { code: 'SOL/USDT', name: 'Solana', market: 'Crypto', weight: '10%', role: '高波动备选', latestAction: '观察' },
    ],
    indicators: [
      { name: 'ATR14', type: '波动率', period: '4小时', usage: '动态调整网格宽度。' },
      { name: 'MA120', type: '趋势', period: '4小时', usage: '判断是否允许继续补仓。' },
      { name: 'RSI14', type: '动量', period: '1小时 / 4小时', usage: '识别短线过热止盈。' },
      { name: '资金费率', type: '衍生品', period: '8小时', usage: '过滤过度拥挤行情。' },
    ],
    customIndicators: [
      { name: '网格温度', formula: '资金费率分位 + 波动率分位 + 多空持仓拥挤度', usage: '超过 75 时减少补仓次数。' },
      { name: '趋势保护线', formula: 'MA120 - 1.2*ATR14', usage: '跌破后暂停网格，避免左侧越跌越买。' },
    ],
    backtestByYear: [
      { year: '2021', return: '+46.2%', benchmark: '+59.8%', drawdown: '-18.4%', trades: '618' },
      { year: '2022', return: '+9.8%', benchmark: '-64.2%', drawdown: '-14.2%', trades: '544' },
      { year: '2023', return: '+38.5%', benchmark: '+155.7%', drawdown: '-12.9%', trades: '487' },
      { year: '2024', return: '+33.6%', benchmark: '+121.1%', drawdown: '-13.6%', trades: '526' },
      { year: '2025', return: '+29.4%', benchmark: '+18.9%', drawdown: '-10.8%', trades: '472' },
    ],
    transferTests: [
      { code: 'BTC/USDT', name: 'Bitcoin', market: 'Crypto', return: '+32.4%', drawdown: '-14.2%', win: '64%', verdict: '适配，流动性和趋势结构最好。' },
      { code: 'ETH/USDT', name: 'Ethereum', market: 'Crypto', return: '+27.8%', drawdown: '-16.1%', win: '61%', verdict: '适配，但受 BTC 趋势影响明显。' },
      { code: 'SOL/USDT', name: 'Solana', market: 'Crypto', return: '+41.6%', drawdown: '-28.4%', win: '58%', verdict: '收益高，回撤不适合稳健用户。' },
      { code: 'QQQ', name: '纳指ETF', market: '美股', return: '+8.2%', drawdown: '-9.7%', win: '52%', verdict: '不适配，波动不足导致网格效率低。' },
    ],
    failureCases: ['单边暴跌时网格补仓过早', '极端行情交易所深度变差', '资金费率持续过热后突然反转', '稳定币或交易所风险事件'],
  },
  {
    id: 'st-3',
    name: '美股 AI 动量轮动',
    market: '美股 ETF',
    risk: '中高',
    annual: '24.1%',
    drawdown: '12.5%',
    sharpe: '1.51',
    win: '55%',
    status: 'AI 迭代中',
    tags: ['AI预测', 'ETF轮动', '周频'],
    logic: '每周在美股 AI、半导体、纳指和现金之间轮动，使用动量、波动率、财报预期和 AI 资金情绪评分决定权重。',
    buyRules: ['4周动量排名进入前 30%', '波动率未超过自身 80% 分位', 'AI情绪评分大于 65', '宏观风险状态不为高'],
    sellRules: ['动量排名跌出前 50%', '财报预期下修且价格跌破 MA50', '组合回撤超过 8% 自动降仓', 'VIX 快速上行时切换到 ETF 或现金'],
    positionRules: ['单一股票不超过 22%', 'ETF 最高 50%', '高风险状态现金不低于 30%', '每周一重新计算权重'],
    holdings: [
      { code: 'NVDA', name: 'NVIDIA', market: '美股', weight: '22%', role: 'AI算力龙头', latestAction: '趋势持有' },
      { code: 'QQQ', name: '纳指ETF', market: '美股', weight: '28%', role: '指数 Beta', latestAction: '核心配置' },
      { code: 'SMH', name: '半导体ETF', market: '美股', weight: '20%', role: '行业动量', latestAction: '加仓观察' },
      { code: 'CASH', name: '美元现金', market: '现金', weight: '30%', role: '风险缓冲', latestAction: '等待确认' },
    ],
    indicators: [
      { name: '4周 / 12周动量', type: '动量', period: '周线', usage: '决定候选资产排序。' },
      { name: 'MA50', type: '趋势', period: '日线', usage: '趋势破坏时降仓。' },
      { name: '历史波动率', type: '风险', period: '20日', usage: '控制仓位和换手。' },
      { name: 'VIX', type: '宏观风险', period: '日线', usage: '判断是否增加现金。' },
    ],
    customIndicators: [
      { name: 'AI资金情绪评分', formula: 'ETF资金流 + 期权偏度 + 新闻情绪 + 盈利预期修正', usage: '用于区分强趋势和拥挤交易。' },
      { name: '轮动置信差', formula: '第一名综合分 - 第二名综合分', usage: '差值小于 6 时降低换仓，减少噪音交易。' },
    ],
    backtestByYear: [
      { year: '2021', return: '+28.1%', benchmark: '+26.9%', drawdown: '-9.4%', trades: '34' },
      { year: '2022', return: '-3.8%', benchmark: '-32.6%', drawdown: '-12.5%', trades: '29' },
      { year: '2023', return: '+37.4%', benchmark: '+54.9%', drawdown: '-8.8%', trades: '38' },
      { year: '2024', return: '+31.2%', benchmark: '+25.6%', drawdown: '-10.1%', trades: '41' },
      { year: '2025', return: '+27.7%', benchmark: '+18.3%', drawdown: '-9.6%', trades: '36' },
    ],
    transferTests: [
      { code: 'NVDA', name: 'NVIDIA', market: '美股', return: '+36.8%', drawdown: '-18.5%', win: '53%', verdict: '收益强但波动过高，适合进攻账户。' },
      { code: 'QQQ', name: '纳指ETF', market: '美股', return: '+21.4%', drawdown: '-11.2%', win: '57%', verdict: '适配，回撤更可控。' },
      { code: 'SPY', name: '标普500ETF', market: '美股', return: '+14.6%', drawdown: '-8.4%', win: '60%', verdict: '稳健但收益弹性不足。' },
      { code: '300750', name: '宁德时代', market: 'A股', return: '+9.7%', drawdown: '-15.3%', win: '49%', verdict: '不适配，周频美股因子迁移效果差。' },
    ],
    failureCases: ['AI主题拥挤交易快速降温', '财报预期突然下修', '宏观利率上行压缩估值', '高相关资产同向回撤'],
  },
];

const factorySteps = [
  ['用户目标解析', '解析收益目标、回撤约束、市场范围和交易周期'],
  ['指标自动挖掘', '筛选量价、财务、消息、情绪、链上因子'],
  ['策略生成', '生成候选策略，组合入场、出场、仓位和风控'],
  ['批量回测评估', '滚动验证、手续费、滑点、市场状态分层'],
  ['模拟盘部署', '通过策略进入观察池并持续复盘'],
];

const themeReports = {
  storage: {
    title: '存储方向',
    summary: 'AI服务器和端侧AI提升高带宽、大容量存储需求；周期处于价格修复阶段，但不同细分环节弹性和风险差异很大。',
    thesis: '优先跟踪高端服务器内存链、国产控制器、先进封装和具备客户认证能力的模组公司。',
    chain: [
      ['上游', ['半导体设备', '光刻胶/靶材', '晶圆制造', 'EDA/IP']],
      ['中游', ['DRAM/NAND', 'NOR Flash', '控制器', '先进封装']],
      ['下游', ['AI服务器', '手机/PC', '汽车电子', '企业级存储']],
    ],
    chokepoints: [
      ['高端 DRAM/NAND 制程', '受先进制程、良率和设备能力约束，国产替代空间大但验证周期长。'],
      ['存储控制器与固件', '决定性能、稳定性和企业级客户认证，是从模组走向高端市场的核心能力。'],
      ['HBM 与先进封装', 'AI 算力推动高带宽内存需求，关键在堆叠、TSV、热管理和良率。'],
      ['核心设备与材料', '刻蚀、薄膜沉积、光刻胶、靶材等环节会影响扩产确定性。'],
    ],
    risks: ['存储价格回落压缩利润', '扩产过快导致折旧压力', '客户认证慢于预期', '海外限制影响高端环节'],
  },
  ai: {
    title: 'AI算力方向',
    summary: '云厂商资本开支、国产算力替代和推理需求共同驱动算力链，但估值和供应链约束需要动态跟踪。',
    thesis: '优先关注GPU/加速卡、光模块、服务器、液冷、电源管理和具备订单兑现能力的公司。',
    chain: [
      ['上游', ['先进制程', 'HBM', '光芯片', '电源/散热']],
      ['中游', ['GPU/ASIC', '服务器', '光模块', '交换机']],
      ['下游', ['云厂商', '大模型公司', '政企AI', '边缘推理']],
    ],
    chokepoints: [
      ['高端GPU与先进制程', '性能、生态和供应限制决定国产替代难度。'],
      ['高速互联', '光模块、交换芯片和网络拓扑影响集群效率。'],
      ['HBM供应', '高带宽内存是大模型训练性能瓶颈之一。'],
      ['液冷与电力', '机柜功率密度提升后，散热和电力成为落地约束。'],
    ],
    risks: ['资本开支放缓', '估值过高', '订单延期', '海外供应限制'],
  },
  robot: {
    title: '机器人方向',
    summary: '人形机器人处于主题和产业验证并行阶段，短期看样机和订单，中长期看成本下降和量产能力。',
    thesis: '优先关注减速器、丝杠、伺服、传感器、控制器和进入核心客户供应链的公司。',
    chain: [
      ['上游', ['稀土磁材', '轴承', '传感器', '芯片']],
      ['中游', ['减速器', '丝杠', '伺服系统', '控制器']],
      ['下游', ['整机厂', '工业场景', '物流仓储', '家庭服务']],
    ],
    chokepoints: [
      ['高精度减速器', '寿命、精度和一致性决定高端应用可靠性。'],
      ['滚柱丝杠', '加工精度和批量良率影响成本下降。'],
      ['运动控制算法', '实时控制和多传感融合构成核心壁垒。'],
      ['量产一致性', '从样机到规模交付是利润兑现关键。'],
    ],
    risks: ['商业化慢于预期', '估值先行', '量产良率不足', '客户订单不稳定'],
  },
};

const initialOrders: Order[] = [
  { id: 'o-1', name: '宁德时代', action: '买入', amount: '30%', reason: '趋势突破 + AI上涨概率 67%', status: '待审批' },
  { id: 'o-2', name: 'NVDA', action: '减仓', amount: '15%', reason: '接近压力位，估值敏感度升高', status: '待审批' },
  { id: 'o-3', name: 'BTC/USDT', action: '网格补仓', amount: '10%', reason: '回踩网格下沿，波动率仍在阈值内', status: '待审批' },
  { id: 'o-4', name: '恒生科技 ETF', action: '观察', amount: '0%', reason: '趋势未确认，等待放量突破', status: '观察' },
];

const historicalRows = [
  ['2026-06-01', '181.20', '186.80', '179.60', '184.62', '12.8亿', '+2.18%'],
  ['2026-05-29', '177.40', '182.10', '176.80', '180.68', '9.6亿', '+1.35%'],
  ['2026-05-28', '174.10', '178.50', '172.90', '178.28', '8.1亿', '+2.06%'],
  ['2026-05-27', '176.00', '177.20', '171.40', '174.68', '10.4亿', '-1.82%'],
  ['2026-05-26', '170.80', '176.90', '169.70', '177.92', '13.2亿', '+4.10%'],
];

const chipRows = [
  ['176-180', '18%', '低位吸筹', '机构成本区'],
  ['180-185', '31%', '当前密集区', '多空换手充分'],
  ['185-192', '24%', '短压区', '突破后确认强势'],
  ['192-205', '17%', '上方套牢', '需要放量消化'],
  ['205+', '10%', '远端压力', '第二止盈附近'],
];

const indicatorSets: IndicatorSet[] = [
  {
    name: 'MA20 + 放量突破 + RSI过滤',
    accuracy: '73.6%',
    winRate: '61.2%',
    bestPeriod: '日线 / 波段',
    falseSignal: '12.4%',
    sample: '近 3 年 126 次信号',
    reason: '该股票趋势启动时通常伴随成交量放大，RSI过滤可减少高位追涨。',
  },
  {
    name: 'MACD金叉 + BOLL中轨支撑',
    accuracy: '68.9%',
    winRate: '57.8%',
    bestPeriod: '30分钟 / 日线',
    falseSignal: '17.1%',
    sample: '近 3 年 184 次信号',
    reason: '适合震荡转强阶段，但在单边下跌中容易出现提前信号。',
  },
  {
    name: '资金流转正 + ATR收敛 + 突破前高',
    accuracy: '76.4%',
    winRate: '63.5%',
    bestPeriod: '日线',
    falseSignal: '9.8%',
    sample: '近 3 年 88 次信号',
    reason: '资金、波动率和价格结构同时确认时，信号数量少但质量更高。',
  },
  {
    name: 'KDJ低位金叉 + 超跌反弹',
    accuracy: '58.2%',
    winRate: '52.1%',
    bestPeriod: '短线',
    falseSignal: '26.7%',
    sample: '近 3 年 211 次信号',
    reason: '反弹信号多，但容易遇到弱势延续，必须配合止损和成交量确认。',
  },
];

const predictedSignals = [
  {
    label: 'AI买点',
    x: 825,
    y: 218,
    type: 'buy' as SignalType,
    price: '回踩买入区',
    reason: '预测回踩支撑后仍能站上 MA20，且成交量维持均量上方。',
  },
  {
    label: 'AI卖点',
    x: 875,
    y: 138,
    type: 'take' as SignalType,
    price: '第一止盈区',
    reason: '预测接近关键压力位，RSI进入偏热区，适合分批止盈。',
  },
];

const labInstruments: LabInstrument[] = [
  {
    code: 'MU',
    name: 'Micron Technology',
    market: '美股',
    price: 129.8,
    dateRange: '2016-05-23 ~ 2026-05-22',
    entries: '76',
    volatilityTag: '高波动档',
    winRate: '87%',
    maxDrawdown: '-58%',
    cagr: '+58.3%',
    buy: 124.6,
    add: 118.2,
    reduce: 143.8,
    take: 156.5,
    stop: 112.4,
    support: 121.2,
    resistance: 146.8,
  },
  {
    code: 'SPY',
    name: 'SPDR S&P 500 ETF',
    market: '美股ETF',
    price: 629.4,
    dateRange: '2016-05-23 ~ 2026-05-22',
    entries: '64',
    volatilityTag: '低波动档',
    winRate: '74%',
    maxDrawdown: '-23%',
    cagr: '+13.8%',
    buy: 618.5,
    add: 606.2,
    reduce: 646.8,
    take: 662.4,
    stop: 592.6,
    support: 611.4,
    resistance: 648.2,
  },
  {
    code: 'QQQ',
    name: 'Invesco QQQ',
    market: '美股ETF',
    price: 548.2,
    dateRange: '2016-05-23 ~ 2026-05-22',
    entries: '69',
    volatilityTag: '中波动档',
    winRate: '76%',
    maxDrawdown: '-35%',
    cagr: '+21.6%',
    buy: 536.4,
    add: 522.8,
    reduce: 571.6,
    take: 592.4,
    stop: 508.2,
    support: 529.8,
    resistance: 574.6,
  },
  {
    code: 'AAPL',
    name: 'Apple',
    market: '美股',
    price: 203.4,
    dateRange: '2016-05-23 ~ 2026-05-22',
    entries: '58',
    volatilityTag: '中波动档',
    winRate: '72%',
    maxDrawdown: '-31%',
    cagr: '+24.1%',
    buy: 198.2,
    add: 191.8,
    reduce: 214.6,
    take: 226.2,
    stop: 184.4,
    support: 195.6,
    resistance: 216.8,
  },
  {
    code: 'NVDA',
    name: 'NVIDIA',
    market: '美股',
    price: 142.18,
    dateRange: '2016-05-23 ~ 2026-05-22',
    entries: '82',
    volatilityTag: '高波动档',
    winRate: '79%',
    maxDrawdown: '-54%',
    cagr: '+64.7%',
    buy: 136,
    add: 129.4,
    reduce: 153.5,
    take: 168,
    stop: 124.8,
    support: 136,
    resistance: 153.5,
  },
  {
    code: 'TSLA',
    name: 'Tesla',
    market: '美股',
    price: 214.6,
    dateRange: '2016-05-23 ~ 2026-05-22',
    entries: '91',
    volatilityTag: '极高波动档',
    winRate: '68%',
    maxDrawdown: '-64%',
    cagr: '+39.5%',
    buy: 204.2,
    add: 188.6,
    reduce: 238.4,
    take: 266.8,
    stop: 176.4,
    support: 199.8,
    resistance: 241.6,
  },
  {
    code: 'COIN',
    name: 'Coinbase',
    market: '美股',
    price: 268.4,
    dateRange: '2021-04-14 ~ 2026-05-22',
    entries: '43',
    volatilityTag: '极高波动档',
    winRate: '63%',
    maxDrawdown: '-72%',
    cagr: '+28.2%',
    buy: 252.6,
    add: 231.4,
    reduce: 298.8,
    take: 336.5,
    stop: 218.2,
    support: 246.8,
    resistance: 304.2,
  },
  {
    code: 'PLTR',
    name: 'Palantir',
    market: '美股',
    price: 126.2,
    dateRange: '2020-09-30 ~ 2026-05-22',
    entries: '52',
    volatilityTag: '高波动档',
    winRate: '71%',
    maxDrawdown: '-61%',
    cagr: '+45.6%',
    buy: 119.8,
    add: 108.4,
    reduce: 141.2,
    take: 158.6,
    stop: 101.6,
    support: 116.4,
    resistance: 144.8,
  },
];

const strategyBacktestMatrix: Record<string, StrategyLabRow[]> = {
  MU: [
    { strategyId: 'st-1', return: '+43.6%', drawdown: '-28.4%', win: '74%', trades: '68', verdict: '趋势策略适配，需接受较大回撤。' },
    { strategyId: 'st-2', return: '+18.2%', drawdown: '-22.6%', win: '57%', trades: '122', verdict: '网格能吃波动，但股票隔夜缺口风险高。' },
    { strategyId: 'st-3', return: '+52.8%', drawdown: '-35.1%', win: '69%', trades: '44', verdict: 'AI动量适配，适合小仓位进攻。' },
  ],
  SPY: [
    { strategyId: 'st-1', return: '+12.6%', drawdown: '-9.4%', win: '66%', trades: '44', verdict: '稳健适配，信号较少。' },
    { strategyId: 'st-2', return: '+5.8%', drawdown: '-8.8%', win: '51%', trades: '86', verdict: '波动不足，网格效率偏低。' },
    { strategyId: 'st-3', return: '+14.6%', drawdown: '-8.4%', win: '60%', trades: '39', verdict: '适合作为防守替代。' },
  ],
  QQQ: [
    { strategyId: 'st-1', return: '+18.4%', drawdown: '-14.2%', win: '63%', trades: '49', verdict: '趋势清晰，适合中等仓位。' },
    { strategyId: 'st-2', return: '+8.2%', drawdown: '-9.7%', win: '52%', trades: '94', verdict: '波动不足导致网格收益一般。' },
    { strategyId: 'st-3', return: '+21.4%', drawdown: '-11.2%', win: '57%', trades: '42', verdict: 'AI动量适配度最好。' },
  ],
  AAPL: [
    { strategyId: 'st-1', return: '+19.6%', drawdown: '-13.6%', win: '61%', trades: '45', verdict: '适合趋势策略，回撤可控。' },
    { strategyId: 'st-2', return: '+7.4%', drawdown: '-11.8%', win: '50%', trades: '91', verdict: '震荡阶段可用，趋势段拖累。' },
    { strategyId: 'st-3', return: '+20.2%', drawdown: '-12.9%', win: '56%', trades: '38', verdict: '动量轮动稳定但弹性不如 NVDA。' },
  ],
  NVDA: [
    { strategyId: 'st-1', return: '+31.5%', drawdown: '-13.8%', win: '54%', trades: '51', verdict: '收益高但超出稳健风险。' },
    { strategyId: 'st-2', return: '+14.8%', drawdown: '-19.4%', win: '55%', trades: '118', verdict: '波动可用，但缺口风险较高。' },
    { strategyId: 'st-3', return: '+36.8%', drawdown: '-18.5%', win: '53%', trades: '46', verdict: '进攻适配，适合小仓位。' },
  ],
  TSLA: [
    { strategyId: 'st-1', return: '+24.2%', drawdown: '-34.8%', win: '49%', trades: '57', verdict: '趋势收益可观，但风控压力大。' },
    { strategyId: 'st-2', return: '+19.6%', drawdown: '-31.2%', win: '54%', trades: '140', verdict: '高波动适合网格，小仓位优先。' },
    { strategyId: 'st-3', return: '+27.4%', drawdown: '-38.6%', win: '48%', trades: '49', verdict: '收益来自少数大趋势，误信号多。' },
  ],
  COIN: [
    { strategyId: 'st-1', return: '+21.7%', drawdown: '-42.6%', win: '47%', trades: '38', verdict: '趋势断裂多，需强止损。' },
    { strategyId: 'st-2', return: '+35.4%', drawdown: '-44.2%', win: '56%', trades: '126', verdict: '波动收益高，但只适合激进账户。' },
    { strategyId: 'st-3', return: '+30.1%', drawdown: '-48.8%', win: '46%', trades: '33', verdict: '与 Crypto 周期相关，风险较高。' },
  ],
  PLTR: [
    { strategyId: 'st-1', return: '+28.4%', drawdown: '-30.2%', win: '52%', trades: '41', verdict: '突破有效时收益明显。' },
    { strategyId: 'st-2', return: '+16.1%', drawdown: '-27.9%', win: '55%', trades: '103', verdict: '可吃波动，但需要扩大网格。' },
    { strategyId: 'st-3', return: '+34.6%', drawdown: '-32.7%', win: '51%', trades: '36', verdict: 'AI动量适配，适合想赚足类型。' },
  ],
};

function getThemeKey(input: string): keyof typeof themeReports {
  if (/算力|gpu|ai/i.test(input)) return 'ai';
  if (/机器人|robot/i.test(input)) return 'robot';
  return 'storage';
}

function App() {
  const [active, setActive] = useState<NavKey>('dashboard');
  const [selectedInstrument, setSelectedInstrument] = useState<Instrument>(instruments[0]);
  const [selectedSignal, setSelectedSignal] = useState<Signal>(baseSignals[0]);
  const [strategies, setStrategies] = useState<Strategy[]>(initialStrategies);
  const [followedStrategies, setFollowedStrategies] = useState<string[]>(['st-1']);
  const [orders, setOrders] = useState<Order[]>(initialOrders);
  const [riskMode, setRiskMode] = useState('人工确认');
  const [toast, setToast] = useState('前端演示模式：当前所有数据均为 mock，后续可接后端 API。');

  const title = useMemo(() => {
    const names: Record<NavKey, string> = {
      dashboard: 'AI 交易总览',
      research: '股票研究与智能选股',
      chart: '个股实时分析工作台',
      factory: 'AI 策略工厂',
      market: '策略市场与跟单',
      portfolio: '模拟盘与组合',
      risk: '风控中心',
    };
    return names[active];
  }, [active]);

  const openChart = (instrument: Instrument) => {
    setSelectedInstrument(instrument);
    setSelectedSignal(baseSignals[0]);
    setActive('chart');
  };

  const searchAndOpenChart = (keyword: string) => {
    const normalized = keyword.trim().toLowerCase();
    const found =
      instruments.find((item) => item.code.toLowerCase() === normalized) ||
      instruments.find((item) => item.name.toLowerCase().includes(normalized) || item.code.toLowerCase().includes(normalized));
    if (found) {
      openChart(found);
      setToast(`已切换到 ${found.name} · ${found.code} 的走势和指标分析。`);
    } else {
      setToast(`未找到“${keyword}”，当前 mock 股票池可搜 300750、603986、688008、NVDA、00700、BTC。`);
    }
  };

  const approveOrder = (id: string, status: OrderStatus) => {
    setOrders((prev) => prev.map((order) => (order.id === id ? { ...order, status } : order)));
    setToast(status === '已通过' ? '订单已通过模拟盘审批。' : '订单已拒绝，并已写入审计日志。');
  };

  const toggleFollow = (id: string) => {
    setFollowedStrategies((prev) => {
      const next = prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id];
      setToast(prev.includes(id) ? '已停止模拟跟单。' : '已加入模拟跟单，真实交易仍保持关闭。');
      return next;
    });
  };

  const addStrategy = (strategy: Strategy) => {
    setStrategies((prev) => [strategy, ...prev]);
    setToast('AI 已生成候选策略，并进入回测评估列表。');
  };

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-mark">
            <BrainCircuit size={23} />
          </div>
          <div>
            <strong>QuantMind AI</strong>
            <span>智能量化交易平台</span>
          </div>
        </div>

        <nav className="nav">
          <NavButton icon={<Gauge />} label="总览" active={active === 'dashboard'} onClick={() => setActive('dashboard')} />
          <NavButton icon={<Search />} label="股票研究" active={active === 'research'} onClick={() => setActive('research')} />
          <NavButton icon={<CandlestickChart />} label="图表分析" active={active === 'chart'} onClick={() => setActive('chart')} />
          <NavButton icon={<Bot />} label="策略工厂" active={active === 'factory'} onClick={() => setActive('factory')} />
          <NavButton icon={<Store />} label="策略市场" active={active === 'market'} onClick={() => setActive('market')} />
          <NavButton icon={<WalletCards />} label="模拟组合" active={active === 'portfolio'} onClick={() => setActive('portfolio')} />
          <NavButton icon={<ShieldCheck />} label="风控中心" active={active === 'risk'} onClick={() => setActive('risk')} />
        </nav>

        <div className="mode-box">
          <div className="mode-title">
            <Lock size={15} />
            当前交易模式
          </div>
          <strong>{riskMode}</strong>
          <p>真实交易接口预留，默认关闭。</p>
        </div>
      </aside>

      <main className="main">
        <header className="topbar">
          <div>
            <span className="eyebrow">AI Research / Strategy Factory / Real-time Quant Workbench</span>
            <h1>{title}</h1>
          </div>
          <div className="top-actions">
            <button className="icon-button" aria-label="刷新" onClick={() => setToast('已刷新 mock 行情和策略状态。')}>
              <RefreshCw size={18} />
            </button>
            <button className="icon-button" aria-label="提醒" onClick={() => setToast('提醒中心：3 个价格提醒，2 个策略提醒。')}>
              <Bell size={18} />
            </button>
            <button className="primary-action" onClick={() => setActive('factory')}>
              <Sparkles size={18} />
              生成策略
            </button>
          </div>
        </header>

        <div className="toast-line">
          <span>{toast}</span>
        </div>

        {active === 'dashboard' && (
          <Dashboard
            selectedInstrument={selectedInstrument}
            followedCount={followedStrategies.length}
            pendingOrders={orders.filter((order) => order.status === '待审批').length}
            onOpenChart={() => openChart(selectedInstrument)}
            onOpenResearch={() => setActive('research')}
          />
        )}
        {active === 'research' && <StockResearch onOpenChart={openChart} />}
        {active === 'chart' && (
          <ChartWorkbench
            instrument={selectedInstrument}
            selectedSignal={selectedSignal}
            onSelectSignal={setSelectedSignal}
            onSearchInstrument={searchAndOpenChart}
            onAddOrder={(order) => {
              setOrders((prev) => [{ ...order, id: `o-${prev.length + 1}` }, ...prev]);
              setToast(`${order.name} 的订单建议已加入模拟盘审批队列。`);
            }}
          />
        )}
        {active === 'factory' && <StrategyFactory strategies={strategies} onAddStrategy={addStrategy} />}
        {active === 'market' && <StrategyMarket strategies={strategies} followed={followedStrategies} onToggleFollow={toggleFollow} />}
        {active === 'portfolio' && <Portfolio orders={orders} onApproveOrder={approveOrder} />}
        {active === 'risk' && <RiskCenter riskMode={riskMode} onRiskModeChange={setRiskMode} />}
      </main>
    </div>
  );
}

function Dashboard({
  selectedInstrument,
  followedCount,
  pendingOrders,
  onOpenChart,
  onOpenResearch,
}: {
  selectedInstrument: Instrument;
  followedCount: number;
  pendingOrders: number;
  onOpenChart: () => void;
  onOpenResearch: () => void;
}) {
  return (
    <section className="page-grid">
      <div className="metric-row">
        <Metric icon={<Activity />} label="今日 AI 信号" value="36" detail="11 个高置信度" tone="green" />
        <Metric icon={<Target />} label="策略观察池" value="18" detail={`${followedCount} 个模拟跟单`} tone="blue" />
        <Metric icon={<AlertTriangle />} label="组合风险" value="中低" detail="最大回撤 4.8%" tone="amber" />
        <Metric icon={<Zap />} label="待审批订单" value={String(pendingOrders)} detail="模拟盘队列" tone="violet" />
      </div>

      <div className="dashboard-layout">
        <section className="panel hero-panel">
          <div className="hero-copy">
            <span className="tag">AI 自动策略挖掘</span>
            <h2>用户不懂策略，也能从目标生成可验证交易计划</h2>
            <p>系统自动挖掘指标、生成策略、批量回测、进入模拟盘观察，再根据表现持续迭代。</p>
            <div className="button-row">
              <button className="primary-action" onClick={onOpenChart}>
                <CandlestickChart size={18} />
                查看当前标的
              </button>
              <button className="secondary-action" onClick={onOpenResearch}>
                <Search size={18} />
                智能选股
              </button>
            </div>
          </div>
          <div className="signal-stack">
            <SignalMiniCard title={selectedInstrument.name} action={selectedInstrument.trend} price={`买入区 ${selectedInstrument.buyZone}`} />
            <SignalMiniCard title="NVDA" action="谨慎买入" price="止损 129.40" />
            <SignalMiniCard title="BTC/USDT" action="趋势持有" price="止盈 74,800" />
          </div>
        </section>

        <section className="panel">
          <PanelHeader icon={<Radar />} title="AI 策略工厂状态" />
          <div className="job-list">
            {factorySteps.map(([name, desc], index) => (
              <div className="job-item" key={name}>
                <span className={`status-dot ${index < 2 ? 'done' : index < 4 ? 'active' : ''}`} />
                <div>
                  <strong>{name}</strong>
                  <p>{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>

      <section className="research-strip">
        <div className="panel search-panel">
          <PanelHeader icon={<Search />} title="股票搜索" />
          <div className="search-box">
            <span>市场</span>
            <strong>{selectedInstrument.market}</strong>
            <span>代码/名称</span>
            <strong>{selectedInstrument.code} · {selectedInstrument.name}</strong>
            <button className="primary-action" onClick={onOpenChart}>
              <Search size={16} />
              分析股票
            </button>
          </div>
        </div>
        <div className="panel research-prompt">
          <PanelHeader icon={<Factory />} title="主题调研" />
          <p>示例：研究“存储”方向，AI 会拆产业链、筛股票、分析财报、消息面、技术面和关键风险。</p>
        </div>
      </section>

      <section className="panel">
        <PanelHeader icon={<LineChart />} title="推荐策略" />
        <StrategyTable strategies={initialStrategies} />
      </section>
    </section>
  );
}

function StockResearch({ onOpenChart }: { onOpenChart: (instrument: Instrument) => void }) {
  const [market, setMarket] = useState<Market | '全部'>('全部');
  const [query, setQuery] = useState('');
  const [themeInput, setThemeInput] = useState('存储');
  const [themeKey, setThemeKey] = useState<keyof typeof themeReports>('storage');
  const [activeFilters, setActiveFilters] = useState<string[]>(['AI评分 > 75', '风险可控']);
  const [selectedStockId, setSelectedStockId] = useState(instruments[0].id);
  const report = themeReports[themeKey];

  const filters = ['AI评分 > 75', '毛利率改善', '营收增速为正', '趋势转强', '消息面非负面', '风险可控'];

  const results = useMemo(() => {
    const keyword = query.trim().toLowerCase();
    return instruments.filter((item) => {
      const marketOk = market === '全部' || item.market === market;
      const queryOk =
        !keyword ||
        item.name.toLowerCase().includes(keyword) ||
        item.code.toLowerCase().includes(keyword) ||
        item.theme.toLowerCase().includes(keyword) ||
        item.industry.toLowerCase().includes(keyword);
      const scoreOk = !activeFilters.includes('AI评分 > 75') || item.aiScore > 75;
      const trendOk = !activeFilters.includes('趋势转强') || /强|突破|上行|持有/.test(item.trend);
      const riskOk = !activeFilters.includes('风险可控') || item.risk !== '高';
      return marketOk && queryOk && scoreOk && trendOk && riskOk;
    });
  }, [activeFilters, market, query]);

  const runResearch = () => {
    setThemeKey(getThemeKey(themeInput));
    if (!query) setQuery(themeInput);
  };

  const toggleFilter = (filter: string) => {
    setActiveFilters((prev) => (prev.includes(filter) ? prev.filter((item) => item !== filter) : [...prev, filter]));
  };

  const selectedStock = results.find((stock) => stock.id === selectedStockId) || results[0] || instruments[0];

  return (
    <section className="research-layout">
      <div className="panel research-query">
        <PanelHeader icon={<Search />} title="股票搜索与智能选股" />
        <div className="form-grid">
          <label className="field-control">
            <span>市场</span>
            <select value={market} onChange={(event) => setMarket(event.target.value as Market | '全部')}>
              {['全部', 'A股', '港股', '美股', 'Crypto'].map((item) => (
                <option key={item}>{item}</option>
              ))}
            </select>
          </label>
          <label className="field-control">
            <span>代码 / 名称 / 行业</span>
            <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="300750 / NVDA / 存储 / AI算力" />
          </label>
          <label className="field-control wide-field">
            <span>主题调研需求</span>
            <div className="input-with-button">
              <input value={themeInput} onChange={(event) => setThemeInput(event.target.value)} placeholder="例如：存储、AI算力、机器人" />
              <button className="primary-action" onClick={runResearch}>
                <Send size={16} />
                开始调研
              </button>
            </div>
          </label>
        </div>
        <div className="filter-row">
          {filters.map((filter) => (
            <button key={filter} className={activeFilters.includes(filter) ? 'chip active' : 'chip'} onClick={() => toggleFilter(filter)}>
              {filter}
            </button>
          ))}
        </div>
      </div>

      <section className="panel">
        <PanelHeader icon={<Target />} title="搜索结果 / AI 股票池" />
        <div className="stock-grid">
          {results.map((stock) => (
            <StockCard
              key={stock.id}
              stock={stock}
              selected={stock.id === selectedStock.id}
              onSelect={() => setSelectedStockId(stock.id)}
              onOpenChart={onOpenChart}
            />
          ))}
        </div>
      </section>

      <StockResearchReport stock={selectedStock} />

      <div className="research-main">
        <section className="panel">
          <PanelHeader icon={<Factory />} title={`${report.title}产业链调研`} />
          <div className="industry-map">
            {report.chain.map(([title, items]) => (
              <IndustryColumn key={title} title={title} items={items} />
            ))}
          </div>
          <div className="research-summary">
            <ResearchInsight title="行业判断" text={report.summary} />
            <ResearchInsight title="投资主线" text={report.thesis} />
          </div>
        </section>

        <section className="panel">
          <PanelHeader icon={<AlertTriangle />} title="关键卡脖子技术" />
          <div className="chokepoint-grid">
            {report.chokepoints.map(([title, text]) => (
              <div className="chokepoint-card" key={title}>
                <strong>{title}</strong>
                <p>{text}</p>
              </div>
            ))}
          </div>
        </section>
      </div>

      <section className="analysis-grid">
        <AnalysisPanel
          icon={<BarChart3 />}
          title="财报分析"
          items={['看营收增速是否来自真实需求，而非一次性价格修复。', '重点跟踪毛利率、库存、应收账款、资本开支和经营现金流。', '警惕扩产过快导致折旧压力和库存减值。']}
        />
        <AnalysisPanel
          icon={<Newspaper />}
          title="消息面分析"
          items={['关注涨价、客户认证、订单、扩产、政策支持和海外限制。', '公告与新闻需按可信度分层，避免只追热点。', '负面消息密集时降低策略权重。']}
        />
        <AnalysisPanel
          icon={<LineChart />}
          title="技术面分析"
          items={['优先筛选站上中期均线、放量突破、回踩不破的股票。', '结合历史买卖点、支撑压力和 AI 预测曲线。', '若高位放量滞涨或跌破失效价，转入观察。']}
        />
        <AnalysisPanel icon={<ShieldCheck />} title="产能与利润风险" items={report.risks} />
      </section>
    </section>
  );
}

function ChartWorkbench({
  instrument,
  selectedSignal,
  onSelectSignal,
  onSearchInstrument,
  onAddOrder,
}: {
  instrument: Instrument;
  selectedSignal: Signal;
  onSelectSignal: (signal: Signal) => void;
  onSearchInstrument: (keyword: string) => void;
  onAddOrder: (order: Omit<Order, 'id'>) => void;
}) {
  const [period, setPeriod] = useState('日线');
  const [strategyView, setStrategyView] = useState('趋势策略');
  const [query, setQuery] = useState(instrument.code);
  const [view, setView] = useState('价格走势');
  const [enabledIndicators, setEnabledIndicators] = useState(['MA', 'MACD', 'RSI', '成交量']);

  const toggleIndicator = (indicator: string) => {
    setEnabledIndicators((prev) => (prev.includes(indicator) ? prev.filter((item) => item !== indicator) : [...prev, indicator]));
  };

  return (
    <section className="chart-layout">
      <div className="panel chart-panel">
        <div className="chart-search">
          <label className="field-control">
            <span>搜索股票 / 代码</span>
            <div className="input-with-button">
              <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="输入 300750 / NVDA / BTC" />
              <button className="primary-action" onClick={() => onSearchInstrument(query)}>
                <Search size={16} />
                查看走势
              </button>
            </div>
          </label>
        </div>

        <div className="instrument-head">
          <div>
            <span className="tag">{instrument.market} / AI 实时分析 / {period}</span>
            <h2>{instrument.name} · {instrument.code}</h2>
            <p className="muted-line">{instrument.industry} · {instrument.theme} · {instrument.tags.join(' / ')}</p>
          </div>
          <div className="price-block">
            <strong>{instrument.price}</strong>
            <span>{instrument.change} · AI上涨概率 {instrument.probability}</span>
          </div>
        </div>

        <div className="segmented-row">
          {['5分钟', '30分钟', '日线', '周线'].map((item) => (
            <button key={item} className={period === item ? 'segment active' : 'segment'} onClick={() => setPeriod(item)}>
              {item}
            </button>
          ))}
          {['趋势策略', '均值回归', 'AI预测', '风控视图'].map((item) => (
            <button key={item} className={strategyView === item ? 'segment active' : 'segment'} onClick={() => setStrategyView(item)}>
              {item}
            </button>
          ))}
        </div>

        <div className="segmented-row compact">
          {['价格走势', '历史数据', '筹码分布', '指标准确率', '盘前报告'].map((item) => (
            <button key={item} className={view === item ? 'segment active' : 'segment'} onClick={() => setView(item)}>
              {item}
            </button>
          ))}
        </div>

        <div className="trade-plan">
          <PlanItem label="建议买入区" value={instrument.buyZone} tone="green" />
          <PlanItem label="第一止盈" value={instrument.take1} tone="blue" />
          <PlanItem label="第二止盈" value={instrument.take2} tone="violet" />
          <PlanItem label="止损价" value={instrument.stop} tone="red" />
          <PlanItem label="建议仓位" value={instrument.position} tone="amber" />
        </div>

        {view === '价格走势' && (
          <>
            <div className="indicator-toolbar">
              {['MA', 'MACD', 'RSI', 'KDJ', 'BOLL', '成交量', '资金流'].map((indicator) => (
                <button key={indicator} className={enabledIndicators.includes(indicator) ? 'chip active' : 'chip'} onClick={() => toggleIndicator(indicator)}>
                  {indicator}
                </button>
              ))}
            </div>
            <PriceChart instrument={instrument} signals={baseSignals} onSelectSignal={onSelectSignal} enabledIndicators={enabledIndicators} />
          </>
        )}

        {view === '历史数据' && <HistoryTable />}
        {view === '筹码分布' && <ChipDistribution />}
        {view === '指标准确率' && <IndicatorAccuracy />}
        {view === '盘前报告' && <GeneratedReport instrument={instrument} />}

        <div className="chart-action-row">
          <button
            className="primary-action"
            onClick={() =>
              onAddOrder({
                name: instrument.name,
                action: '买入',
                amount: instrument.position,
                reason: `${strategyView}：买入区 ${instrument.buyZone}，AI上涨概率 ${instrument.probability}`,
                status: '待审批',
              })
            }
          >
            <WalletCards size={16} />
            加入模拟盘审批
          </button>
          <button className="secondary-action">
            <Bell size={16} />
            设置价格提醒
          </button>
          <button className="secondary-action" onClick={() => setView('盘前报告')}>
            <FileText size={16} />
            生成分析报告
          </button>
        </div>
      </div>

      <aside className="panel explain-panel">
        <PanelHeader icon={<Crosshair />} title="买卖点解释" />
        <div className={`signal-badge ${selectedSignal.type}`}>{selectedSignal.label}</div>
        <h3>{selectedSignal.strategy}</h3>
        <div className="explain-meta">
          <span>{selectedSignal.time}</span>
          <span>价格 {selectedSignal.price}</span>
          <span>置信度 {selectedSignal.confidence}</span>
        </div>
        <h4>触发原因</h4>
        <ul>
          {selectedSignal.reason.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
        <h4>指标特征</h4>
        <ul>
          {selectedSignal.indicators.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
        <div className="result-box">
          <strong>AI 复盘</strong>
          <p>{selectedSignal.result}</p>
        </div>
        <div className="result-box">
          <strong>当前综合分析</strong>
          <p>{instrument.finance}；{instrument.news}；{instrument.technical}。</p>
        </div>
      </aside>
    </section>
  );
}

function StrategyFactory({ strategies, onAddStrategy }: { strategies: Strategy[]; onAddStrategy: (strategy: Strategy) => void }) {
  const [prompt, setPrompt] = useState('我想稳健一点，最大回撤不要超过 10%，优先 A股和美股；如果有 Crypto 策略，先模拟盘观察。');
  const [risk, setRisk] = useState<RiskLevel>('中低');
  const [market, setMarket] = useState('A股 / 美股');
  const [activeStep, setActiveStep] = useState(2);

  const generate = () => {
    setActiveStep(4);
    onAddStrategy({
      id: `st-${Date.now()}`,
      name: prompt.includes('存储') ? '存储国产替代精选' : prompt.includes('BTC') ? 'BTC 趋势网格混合' : 'AI 定制稳健策略',
      market,
      risk,
      annual: risk === '低' || risk === '中低' ? '16.8%' : '28.4%',
      drawdown: risk === '低' || risk === '中低' ? '6.4%' : '15.6%',
      sharpe: risk === '低' || risk === '中低' ? '1.84' : '1.42',
      win: risk === '低' || risk === '中低' ? '61%' : '55%',
      status: '新生成 / 待模拟盘',
      tags: ['AI生成', '自动回测', '可解释'],
      logic: '根据用户目标自动生成候选逻辑，先做多市场回测和样本外验证，再进入模拟盘观察，不直接进入真实交易。',
      buyRules: ['AI评分大于 70', '趋势或均值回归条件满足', '目标市场风险状态不高', '成交额和流动性达到阈值'],
      sellRules: ['触发止损或策略失效价', '目标收益达到并出现动量衰减', '模型置信度低于 55', '风控中心发出降仓事件'],
      positionRules: ['单标的仓位不超过 15%', '最大组合回撤阈值按用户风险等级设置', '新策略先模拟盘运行 20 个交易日', '连续误信号后暂停自动交易'],
      holdings: [
        { code: prompt.includes('BTC') ? 'BTC/USDT' : prompt.includes('存储') ? '603986' : '300750', name: prompt.includes('BTC') ? 'Bitcoin' : prompt.includes('存储') ? '兆易创新' : '宁德时代', market: prompt.includes('BTC') ? 'Crypto' : 'A股', weight: '15%', role: 'AI首选标的', latestAction: '待回测确认' },
        { code: prompt.includes('BTC') ? 'ETH/USDT' : prompt.includes('存储') ? '688008' : 'NVDA', name: prompt.includes('BTC') ? 'Ethereum' : prompt.includes('存储') ? '澜起科技' : 'NVIDIA', market: prompt.includes('BTC') ? 'Crypto' : prompt.includes('存储') ? 'A股' : '美股', weight: '10%', role: '相关性验证标的', latestAction: '观察' },
      ],
      indicators: [
        { name: 'MA20 / MA60', type: '趋势', period: '日线', usage: '过滤弱势行情。' },
        { name: 'RSI14', type: '动量', period: '日线', usage: '过滤过热或过弱信号。' },
        { name: 'ATR14', type: '风险', period: '日线', usage: '决定止损和仓位。' },
        { name: '成交量均比', type: '量价', period: '日线', usage: '确认信号质量。' },
      ],
      customIndicators: [
        { name: 'AI适配评分', formula: '目标匹配度 + 指标稳定性 + 回测稳健性 + 风控适配度', usage: '低于 65 的策略不进入模拟盘。' },
        { name: '策略拥挤度', formula: '同类信号数量 + 行业相关性 + 换手热度', usage: '拥挤度高时降低仓位。' },
      ],
      backtestByYear: [
        { year: '2021', return: risk === '低' || risk === '中低' ? '+12.4%' : '+24.6%', benchmark: '+8.0%', drawdown: risk === '低' || risk === '中低' ? '-5.8%' : '-12.4%', trades: '34' },
        { year: '2022', return: risk === '低' || risk === '中低' ? '+4.6%' : '-2.8%', benchmark: '-15.1%', drawdown: risk === '低' || risk === '中低' ? '-6.4%' : '-15.6%', trades: '27' },
        { year: '2023', return: risk === '低' || risk === '中低' ? '+18.2%' : '+31.6%', benchmark: '+6.9%', drawdown: risk === '低' || risk === '中低' ? '-6.1%' : '-13.8%', trades: '41' },
        { year: '2024', return: risk === '低' || risk === '中低' ? '+16.8%' : '+28.4%', benchmark: '+10.2%', drawdown: risk === '低' || risk === '中低' ? '-6.4%' : '-15.6%', trades: '38' },
      ],
      transferTests: [
        { code: '300750', name: '宁德时代', market: 'A股', return: '+16.8%', drawdown: '-7.4%', win: '59%', verdict: '初步适配，需模拟盘验证。' },
        { code: 'NVDA', name: 'NVIDIA', market: '美股', return: '+25.6%', drawdown: '-14.9%', win: '53%', verdict: '收益高，风险也更高。' },
        { code: 'BTC/USDT', name: 'Bitcoin', market: 'Crypto', return: '+18.1%', drawdown: '-22.7%', win: '47%', verdict: '需要单独 Crypto 风控。' },
      ],
      failureCases: ['样本外验证不稳定', '市场状态突变', '指标拥挤导致信号失效', '流动性不足影响成交'],
    });
  };

  return (
    <section className="factory-layout">
      <ProfitStrategyLab strategies={strategies} />

      <div className="panel">
        <PanelHeader icon={<Bot />} title="需求到策略" />
        <div className="factory-controls">
          <label className="field-control wide-field">
            <span>用户目标</span>
            <textarea value={prompt} onChange={(event) => setPrompt(event.target.value)} rows={4} />
          </label>
          <label className="field-control">
            <span>风险等级</span>
            <select value={risk} onChange={(event) => setRisk(event.target.value as RiskLevel)}>
              {['低', '中低', '中', '中高', '高'].map((item) => (
                <option key={item}>{item}</option>
              ))}
            </select>
          </label>
          <label className="field-control">
            <span>市场范围</span>
            <select value={market} onChange={(event) => setMarket(event.target.value)}>
              {['A股 / 美股', 'A股 / 港股', 'Crypto', '全市场'].map((item) => (
                <option key={item}>{item}</option>
              ))}
            </select>
          </label>
          <button className="primary-action" onClick={generate}>
            <Sparkles size={16} />
            AI 生成策略
          </button>
        </div>
        <div className="factory-flow">
          {factorySteps.map(([name, desc], index) => (
            <div className={`flow-step ${index < activeStep ? 'done' : index === activeStep ? 'active' : ''}`} key={name}>
              <CheckCircle2 size={18} />
              <strong>{name}</strong>
              <span>{desc}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="panel">
        <PanelHeader icon={<Layers3 />} title="候选策略评估" />
        <StrategyTable strategies={strategies} />
      </div>
    </section>
  );
}

function ProfitStrategyLab({ strategies }: { strategies: Strategy[] }) {
  const [symbol, setSymbol] = useState('MU');
  const [strategyId, setStrategyId] = useState(strategies[0]?.id ?? 'st-1');
  const [entryPrice, setEntryPrice] = useState('100');
  const [shares, setShares] = useState('100');
  const [positionBand, setPositionBand] = useState<PositionBand>('10-30%');
  const [persona, setPersona] = useState<TraderPersona>('想赚足');

  const instrument = labInstruments.find((item) => item.code === symbol.toUpperCase()) ?? labInstruments[0];
  const selectedStrategy = strategies.find((strategy) => strategy.id === strategyId) ?? strategies[0];
  const matrixRows = strategyBacktestMatrix[instrument.code] ?? strategyBacktestMatrix.MU;
  const selectedBacktest = matrixRows.find((row) => row.strategyId === selectedStrategy.id) ?? matrixRows[0];
  const parsedEntry = Number(entryPrice) || instrument.price;
  const parsedShares = Number(shares) || 0;
  const cost = parsedEntry * parsedShares;
  const currentValue = instrument.price * parsedShares;
  const unrealized = currentValue - cost;
  const unrealizedPct = cost > 0 ? (unrealized / cost) * 100 : 0;

  const bandAdjustment: Record<PositionBand, number> = {
    '<10%': 1.02,
    '10-30%': 1,
    '>30%': 0.97,
  };
  const personaAdjustment: Record<TraderPersona, { take: number; stop: number; note: string }> = {
    均衡: { take: 1, stop: 1, note: '按标准止盈止损执行，兼顾回撤和收益。' },
    稳健优先: { take: 0.96, stop: 1.03, note: '提前止盈并抬高止损，优先保护利润。' },
    想赚足: { take: 1.06, stop: 0.98, note: '放宽止盈目标，用移动止盈争取趋势尾段。' },
    怕错过: { take: 1.02, stop: 0.99, note: '允许小仓试错，但加仓必须等待确认。' },
    懒人: { take: 0.99, stop: 1.01, note: '减少操作频率，以GTC挂单和提醒为主。' },
  };
  const adjustedBuy = instrument.buy * bandAdjustment[positionBand];
  const adjustedAdd = instrument.add * bandAdjustment[positionBand];
  const adjustedTake = instrument.take * personaAdjustment[persona].take;
  const adjustedStop = instrument.stop * personaAdjustment[persona].stop;
  const riskPerShare = Math.max(adjustedBuy - adjustedStop, 0);
  const rewardPerShare = Math.max(adjustedTake - adjustedBuy, 0);
  const rr = riskPerShare > 0 ? rewardPerShare / riskPerShare : 0;

  const runBacktest = () => {
    const normalized = symbol.trim().toUpperCase();
    const found = labInstruments.find((item) => item.code === normalized);
    if (found) setSymbol(found.code);
  };

  return (
    <section className="panel strategy-lab">
      <div className="lab-title">
        <div className="lab-icon">
          <Target size={22} />
        </div>
        <div>
          <h2>止盈策略实验室</h2>
          <p>根据股票、策略、持仓数量、仓位占比和交易性格，生成具体买卖点，并回测不同策略收益。</p>
        </div>
      </div>

      <div className="lab-step">
        <h3>第 1 步 · 输入标的与策略</h3>
        <div className="lab-search-row">
          <label className="field-control">
            <span>股票 / ETF / Crypto 代码</span>
            <div className="input-with-button">
              <input value={symbol} onChange={(event) => setSymbol(event.target.value.toUpperCase())} placeholder="MU / SPY / NVDA / BTC" />
              <button className="primary-action" onClick={runBacktest}>
                <Radar size={16} />
                回测
              </button>
            </div>
          </label>
          <label className="field-control">
            <span>选择策略</span>
            <select value={strategyId} onChange={(event) => setStrategyId(event.target.value)}>
              {strategies.map((strategy) => (
                <option key={strategy.id} value={strategy.id}>{strategy.name}</option>
              ))}
            </select>
          </label>
        </div>
        <div className="quick-symbols">
          <span>快选：</span>
          {labInstruments.map((item) => (
            <button key={item.code} className={instrument.code === item.code ? 'chip active' : 'chip'} onClick={() => setSymbol(item.code)}>
              {item.code}
            </button>
          ))}
        </div>
        <div className="lab-summary">
          <div>
            <strong>{instrument.code}</strong>
            <span>{instrument.volatilityTag}</span>
          </div>
          <div>
            <span>{instrument.dateRange} · {instrument.entries} 入场点</span>
          </div>
        </div>
        <div className="lab-metrics">
          <Stat label="过山车率" value={instrument.winRate} />
          <Stat label="最大回撤" value={instrument.maxDrawdown} />
          <Stat label="长期持有 CAGR" value={instrument.cagr} />
        </div>
      </div>

      <div className="lab-step">
        <h3>第 2 步 · 填持仓详情</h3>
        <div className="lab-form-grid">
          <label className="field-control">
            <span>入场价</span>
            <input value={entryPrice} onChange={(event) => setEntryPrice(event.target.value)} placeholder="e.g. 100" />
          </label>
          <label className="field-control">
            <span>持股数量</span>
            <input value={shares} onChange={(event) => setShares(event.target.value)} placeholder="e.g. 100" />
          </label>
        </div>
        <span className="section-label">仓位占净资产比例</span>
        <div className="option-grid three">
          {[
            ['<10%', '小仓位，可激进点'],
            ['10-30%', '中等仓位'],
            ['>30%', '大仓位，降一档保稳'],
          ].map(([label, desc]) => (
            <button key={label} className={positionBand === label ? 'option-card selected' : 'option-card'} onClick={() => setPositionBand(label as PositionBand)}>
              <strong>{label}</strong>
              <span>{desc}</span>
            </button>
          ))}
        </div>
        <div className="position-readout">
          <Stat label="持仓成本" value={`$${cost.toLocaleString(undefined, { maximumFractionDigits: 0 })}`} />
          <Stat label="当前市值" value={`$${currentValue.toLocaleString(undefined, { maximumFractionDigits: 0 })}`} />
          <Stat label="浮动盈亏" value={`${unrealized >= 0 ? '+' : ''}${unrealizedPct.toFixed(1)}%`} />
        </div>
      </div>

      <div className="lab-step">
        <h3>第 3 步 · 你的性格</h3>
        <div className="option-grid five">
          {[
            ['均衡', '要个稳的方案'],
            ['稳健优先', '愿意牺牲部分收益换取可控回撤'],
            ['想赚足', '能扛波动，前提仓位小'],
            ['怕错过', '宁可小赚也不想看回撤'],
            ['懒人', '挂完单就不想再管'],
          ].map(([label, desc]) => (
            <button key={label} className={persona === label ? 'option-card selected' : 'option-card'} onClick={() => setPersona(label as TraderPersona)}>
              <strong>{label}</strong>
              <span>{desc}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="lab-output-grid">
        <section className="lab-result">
          <h3>AI 买卖点方案</h3>
          <div className="price-plan-grid">
            <PlanItem label="建议买入" value={`$${adjustedBuy.toFixed(2)}`} tone="green" />
            <PlanItem label="加仓位置" value={`$${adjustedAdd.toFixed(2)}`} tone="amber" />
            <PlanItem label="减仓位置" value={`$${instrument.reduce.toFixed(2)}`} tone="blue" />
            <PlanItem label="止盈目标" value={`$${adjustedTake.toFixed(2)}`} tone="violet" />
            <PlanItem label="止损价格" value={`$${adjustedStop.toFixed(2)}`} tone="red" />
          </div>
          <div className="order-script">
            <strong>GTC 挂单建议</strong>
            <p>买入限价 ${adjustedBuy.toFixed(2)}，若跌到 ${adjustedAdd.toFixed(2)} 且未跌破支撑 ${instrument.support.toFixed(2)} 可小幅加仓；接近 ${instrument.reduce.toFixed(2)} 先减仓，突破压力 ${instrument.resistance.toFixed(2)} 后移动止盈。</p>
            <p>盈亏比约 {rr.toFixed(2)}，{personaAdjustment[persona].note}</p>
          </div>
        </section>

        <section className="lab-result">
          <h3>不同策略回测收益</h3>
          <div className="backtest-compare">
            {matrixRows.map((row) => {
              const strategy = strategies.find((item) => item.id === row.strategyId);
              return (
                <article className={row.strategyId === selectedStrategy.id ? 'compare-card selected' : 'compare-card'} key={`${instrument.code}-${row.strategyId}`}>
                  <strong>{strategy?.name ?? row.strategyId}</strong>
                  <div className="transfer-stats">
                    <Stat label="收益" value={row.return} />
                    <Stat label="回撤" value={row.drawdown} />
                    <Stat label="胜率" value={row.win} />
                    <Stat label="交易" value={row.trades} />
                  </div>
                  <p>{row.verdict}</p>
                </article>
              );
            })}
          </div>
        </section>
      </div>

      <div className="lab-note">
        <strong>当前结论</strong>
        <p>{instrument.name} 使用 {selectedStrategy.name} 的历史测试收益为 {selectedBacktest.return}，最大回撤 {selectedBacktest.drawdown}。若仓位为 {positionBand} 且性格为“{persona}”，系统会把止盈/止损做对应调整，并优先进入模拟盘审批。</p>
      </div>
    </section>
  );
}

function StrategyMarket({
  strategies,
  followed,
  onToggleFollow,
}: {
  strategies: Strategy[];
  followed: string[];
  onToggleFollow: (id: string) => void;
}) {
  const [marketFilter, setMarketFilter] = useState('全部');
  const [selected, setSelected] = useState<Strategy>(strategies[0]);

  const visible = strategies.filter((strategy) => marketFilter === '全部' || strategy.market.includes(marketFilter));

  return (
    <section className="market-page">
      <div className="panel market-toolbar">
        <PanelHeader icon={<Filter />} title="策略筛选" />
        <div className="segmented-row">
          {['全部', 'A股', '美股', 'Crypto'].map((item) => (
            <button key={item} className={marketFilter === item ? 'segment active' : 'segment'} onClick={() => setMarketFilter(item)}>
              {item}
            </button>
          ))}
        </div>
      </div>

      <div className="market-grid">
        {visible.map((strategy) => (
          <article className={`strategy-card ${selected.id === strategy.id ? 'selected' : ''}`} key={strategy.id}>
            <div className="card-head">
              <div>
                <span className="tag">{strategy.market}</span>
                <h3>{strategy.name}</h3>
                <p>{strategy.logic}</p>
              </div>
              <span className="risk-pill">{strategy.risk}</span>
            </div>
            <div className="strategy-stats">
              <Stat label="年化" value={strategy.annual} />
              <Stat label="回撤" value={strategy.drawdown} />
              <Stat label="夏普" value={strategy.sharpe} />
              <Stat label="胜率" value={strategy.win} />
            </div>
            <div className="tag-row">
              {strategy.tags.map((tag) => (
                <span key={tag}>{tag}</span>
              ))}
            </div>
            <div className="card-actions">
              <button className="secondary-action" onClick={() => setSelected(strategy)}>
                <Eye size={16} />
                详情
              </button>
              <button className={followed.includes(strategy.id) ? 'primary-action active-follow' : 'primary-action'} onClick={() => onToggleFollow(strategy.id)}>
                <Star size={16} />
                {followed.includes(strategy.id) ? '已跟单' : '模拟跟单'}
              </button>
            </div>
          </article>
        ))}
      </div>

      <section className="panel strategy-detail">
        <PanelHeader icon={<Store />} title="策略详情" />
        <div className="detail-grid">
          <div>
            <h3>{selected.name}</h3>
            <p className="muted-line">{selected.status} · {selected.tags.join(' / ')}</p>
            <p>{selected.logic}</p>
          </div>
          <Stat label="年化收益" value={selected.annual} />
          <Stat label="最大回撤" value={selected.drawdown} />
          <Stat label="夏普" value={selected.sharpe} />
          <Stat label="胜率" value={selected.win} />
        </div>
        <StrategyDetail strategy={selected} />
      </section>
    </section>
  );
}

function StrategyDetail({ strategy }: { strategy: Strategy }) {
  return (
    <div className="strategy-profile">
      <section className="strategy-block">
        <h3>策略规则</h3>
        <div className="rule-columns">
          <RuleList title="买入条件" items={strategy.buyRules} tone="green" />
          <RuleList title="卖出条件" items={strategy.sellRules} tone="red" />
          <RuleList title="仓位控制" items={strategy.positionRules} tone="amber" />
        </div>
      </section>

      <section className="strategy-block">
        <h3>当前策略买入股票</h3>
        <div className="holding-grid">
          {strategy.holdings.map((holding) => (
            <article className="holding-card" key={`${strategy.id}-${holding.code}`}>
              <div>
                <strong>{holding.name}</strong>
                <span>{holding.market} · {holding.code}</span>
              </div>
              <b>{holding.weight}</b>
              <p>{holding.role}</p>
              <em>{holding.latestAction}</em>
            </article>
          ))}
        </div>
      </section>

      <section className="strategy-block">
        <h3>使用指标与自定义指标</h3>
        <div className="indicator-detail-grid">
          {strategy.indicators.map((indicator) => (
            <article className="indicator-detail" key={`${strategy.id}-${indicator.name}`}>
              <span>{indicator.type} · {indicator.period}</span>
              <strong>{indicator.name}</strong>
              <p>{indicator.usage}</p>
            </article>
          ))}
          {strategy.customIndicators.map((indicator) => (
            <article className="indicator-detail custom" key={`${strategy.id}-${indicator.name}`}>
              <span>AI自定义指标</span>
              <strong>{indicator.name}</strong>
              <code>{indicator.formula}</code>
              <p>{indicator.usage}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="strategy-block">
        <h3>历年回测收益</h3>
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>年份</th>
                <th>策略收益</th>
                <th>基准收益</th>
                <th>最大回撤</th>
                <th>交易次数</th>
              </tr>
            </thead>
            <tbody>
              {strategy.backtestByYear.map((row) => (
                <tr key={`${strategy.id}-${row.year}`}>
                  <td>{row.year}</td>
                  <td>{row.return}</td>
                  <td>{row.benchmark}</td>
                  <td>{row.drawdown}</td>
                  <td>{row.trades}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="strategy-block">
        <h3>使用别的股票收益测试</h3>
        <div className="transfer-grid">
          {strategy.transferTests.map((test) => (
            <article className="transfer-card" key={`${strategy.id}-${test.code}`}>
              <div>
                <strong>{test.name}</strong>
                <span>{test.market} · {test.code}</span>
              </div>
              <div className="transfer-stats">
                <Stat label="收益" value={test.return} />
                <Stat label="回撤" value={test.drawdown} />
                <Stat label="胜率" value={test.win} />
              </div>
              <p>{test.verdict}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="strategy-block">
        <h3>容易失效的场景</h3>
        <div className="failure-list">
          {strategy.failureCases.map((item) => (
            <span key={item}>{item}</span>
          ))}
        </div>
      </section>
    </div>
  );
}

function RuleList({ title, items, tone }: { title: string; items: string[]; tone: string }) {
  return (
    <div className={`rule-list ${tone}`}>
      <strong>{title}</strong>
      <ul>
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </div>
  );
}

function Portfolio({ orders, onApproveOrder }: { orders: Order[]; onApproveOrder: (id: string, status: OrderStatus) => void }) {
  return (
    <section className="page-grid">
      <div className="metric-row">
        <Metric icon={<WalletCards />} label="模拟资产" value="¥1,248,600" detail="+6.8% 本月" tone="green" />
        <Metric icon={<TrendingUp />} label="持仓策略" value="5" detail="2 个 AI 自动迭代" tone="blue" />
        <Metric icon={<TrendingDown />} label="最大回撤" value="4.8%" detail="低于 10% 阈值" tone="amber" />
        <Metric icon={<BarChart3 />} label="待审批" value={String(orders.filter((order) => order.status === '待审批').length)} detail="订单建议" tone="violet" />
      </div>
      <section className="panel">
        <PanelHeader icon={<WalletCards />} title="模拟盘订单建议" />
        <div className="order-list rich">
          {orders.map((order) => (
            <div className="order-item rich" key={order.id}>
              <div>
                <strong>{order.name} · {order.action} {order.amount}</strong>
                <p>{order.reason}</p>
              </div>
              <span className={`order-status ${order.status}`}>{order.status}</span>
              {order.status === '待审批' && (
                <div className="button-row">
                  <button className="primary-action" onClick={() => onApproveOrder(order.id, '已通过')}>
                    <CheckCircle2 size={16} />
                    通过
                  </button>
                  <button className="secondary-action" onClick={() => onApproveOrder(order.id, '已拒绝')}>
                    <XCircle size={16} />
                    拒绝
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>
      </section>
    </section>
  );
}

function RiskCenter({ riskMode, onRiskModeChange }: { riskMode: string; onRiskModeChange: (mode: string) => void }) {
  const [rules, setRules] = useState([
    ['单策略资金上限 20%', true],
    ['单日亏损 3% 熔断', true],
    ['最大回撤 10% 停止跟单', true],
    ['模型置信度低于 55% 禁止自动', true],
    ['行情延迟禁止下单', true],
    ['连续亏损 5 次降权', true],
  ] as Array<[string, boolean]>);

  return (
    <section className="risk-layout">
      {['只分析', '人工确认', '小仓位自动', '全自动关闭'].map((mode, index) => (
        <div className={`panel risk-card ${riskMode === mode ? 'selected' : ''}`} key={mode}>
          <PanelHeader icon={index === 3 ? <Lock /> : <ShieldCheck />} title={mode} />
          <p>{mode === '只分析' ? '只生成报告、提醒和订单建议，不进入模拟盘。' : mode === '人工确认' ? 'AI 生成订单建议，用户确认后进入模拟盘或实盘。' : mode === '小仓位自动' ? '满足置信度和风控阈值后，仅允许小仓位自动执行。' : '真实全自动交易默认关闭，需要多重授权。'}</p>
          <button className={riskMode === mode ? 'primary-action' : 'secondary-action'} onClick={() => onRiskModeChange(mode)}>
            <Settings2 size={16} />
            {riskMode === mode ? '当前模式' : '切换模式'}
          </button>
        </div>
      ))}
      <section className="panel wide">
        <PanelHeader icon={<AlertTriangle />} title="强制风控规则" />
        <div className="rules-grid">
          {rules.map(([rule, enabled], index) => (
            <button
              className={enabled ? 'rule-item enabled' : 'rule-item'}
              key={rule}
              onClick={() => setRules((prev) => prev.map((item, itemIndex) => (itemIndex === index ? [item[0], !item[1]] : item)))}
            >
              <ShieldCheck size={17} />
              {rule}
            </button>
          ))}
        </div>
      </section>
      <section className="panel wide">
        <PanelHeader icon={<SlidersHorizontal />} title="参数滑块" />
        <div className="slider-grid">
          <Slider label="单策略仓位上限" value="20%" />
          <Slider label="最大回撤熔断" value="10%" />
          <Slider label="最低模型置信度" value="55%" />
        </div>
      </section>
    </section>
  );
}

function PriceChart({
  instrument,
  signals,
  enabledIndicators,
  onSelectSignal,
}: {
  instrument: Instrument;
  signals: Signal[];
  enabledIndicators: string[];
  onSelectSignal: (signal: Signal) => void;
}) {
  return (
    <div className="chart-canvas" aria-label="实时图表原型">
      <svg viewBox="0 0 900 420" role="img" aria-label="K线、买卖点和预测曲线">
        <defs>
          <linearGradient id="forecastFill" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0%" stopColor="#6d8cff" stopOpacity="0.2" />
            <stop offset="100%" stopColor="#6d8cff" stopOpacity="0.02" />
          </linearGradient>
        </defs>
        {[70, 130, 190, 250, 310, 370].map((y) => (
          <line key={y} x1="35" x2="865" y1={y} y2={y} className="grid-line" />
        ))}
        {[90, 190, 290, 390, 490, 590, 690, 790].map((x) => (
          <line key={x} x1={x} x2={x} y1="44" y2="376" className="grid-line" />
        ))}
        {[70, 112, 154, 196, 238, 280, 322, 364, 406, 448, 490, 532, 574, 616, 658, 700, 742].map((x, index) => {
          const open = 260 - (index % 5) * 18 + (index > 9 ? 30 : 0);
          const close = open - (index % 2 === 0 ? 28 : -22);
          const high = Math.min(open, close) - 22;
          const low = Math.max(open, close) + 24;
          const up = close < open;
          return (
            <g key={x}>
              <line x1={x} x2={x} y1={high} y2={low} className={up ? 'candle up' : 'candle down'} />
              <rect x={x - 7} y={Math.min(open, close)} width="14" height={Math.abs(open - close) || 4} className={up ? 'candle-body up' : 'candle-body down'} />
            </g>
          );
        })}
        <polyline points="45,295 95,270 145,286 195,238 245,210 295,178 345,136 395,154 445,205 495,226 545,192 595,214 645,254 695,304 745,278 795,236" className="price-line" />
        {enabledIndicators.includes('MA') && <polyline points="45,302 95,288 145,270 195,250 245,232 295,212 345,190 395,180 445,184 495,196 545,202 595,210 645,224 695,244 745,252 795,248" className="ma-line" />}
        {enabledIndicators.includes('BOLL') && (
          <>
            <polyline points="45,248 95,230 145,214 195,188 245,170 295,150 345,122 395,118 445,138 495,154 545,150 595,166 645,190 695,220 745,214 795,190" className="boll-line" />
            <polyline points="45,340 95,326 145,326 195,306 245,292 295,274 345,256 395,246 445,260 495,278 545,268 595,286 645,318 695,350 745,342 795,320" className="boll-line" />
          </>
        )}
        <polyline points="795,236 825,218 855,196 885,174" className="forecast-line" />
        <polygon points="795,218 825,185 855,154 885,126 885,230 855,246 825,254 795,260" fill="url(#forecastFill)" />
        <line x1="35" x2="865" y1="188" y2="188" className="buy-zone" />
        <line x1="35" x2="865" y1="138" y2="138" className="take-line" />
        <line x1="35" x2="865" y1="306" y2="306" className="stop-line" />
        {instrument.supportLevels.map((level) => (
          <g key={`${level.price}-${level.label}`}>
            <line x1="35" x2="865" y1={level.y} y2={level.y} className="support-line" />
            <rect x="46" y={level.y - 18} width="152" height="24" rx="6" className="level-label-bg support" />
            <text x="56" y={level.y - 2} className="level-label">{level.label} {level.price}</text>
          </g>
        ))}
        {instrument.resistanceLevels.map((level) => (
          <g key={`${level.price}-${level.label}`}>
            <line x1="35" x2="865" y1={level.y} y2={level.y} className="resistance-line" />
            <rect x="674" y={level.y - 18} width="176" height="24" rx="6" className="level-label-bg resistance" />
            <text x="684" y={level.y - 2} className="level-label">{level.label} {level.price}</text>
          </g>
        ))}
        {signals.map((signal) => (
          <g key={signal.id} onClick={() => onSelectSignal(signal)} className="signal-marker" tabIndex={0}>
            <circle cx={(signal.x / 100) * 830 + 35} cy={(signal.y / 100) * 330 + 44} r="15" className={`marker ${signal.type}`} />
            <text x={(signal.x / 100) * 830 + 35} y={(signal.y / 100) * 330 + 49} textAnchor="middle">
              {signal.label}
            </text>
          </g>
        ))}
        {predictedSignals.map((signal) => (
          <g
            key={signal.label}
            className="signal-marker predicted"
            tabIndex={0}
            onClick={() =>
              onSelectSignal({
                id: signal.label,
                label: signal.label,
                type: signal.type,
                x: 0,
                y: 0,
                price: signal.price,
                time: '未来预测窗口',
                strategy: `${signal.label} · AI预测`,
                confidence: signal.type === 'buy' ? '69%' : '64%',
                reason: [signal.reason, signal.type === 'buy' ? '支撑位未跌破，资金流仍保持改善。' : '接近压力位，短线盈亏比下降。'],
                indicators: ['MA20 趋势仍向上', '成交量维持均量上方', 'RSI 未出现极端背离'],
                result: '这是 AI 预测信号，需要开盘后行情确认，不等同于确定成交指令。',
              })
            }
          >
            <circle cx={signal.x} cy={signal.y} r="17" className={`marker ${signal.type} predicted`} />
            <text x={signal.x} y={signal.y + 5} textAnchor="middle">
              AI
            </text>
          </g>
        ))}
      </svg>
      <div className="chart-legend">
        <span><i className="legend buy" />买入区</span>
        <span><i className="legend take" />止盈线</span>
        <span><i className="legend stop" />止损线</span>
        <span><i className="legend support" />支撑位</span>
        <span><i className="legend resistance" />压力位</span>
        <span><i className="legend forecast" />AI预测曲线</span>
        {enabledIndicators.includes('MA') && <span><i className="legend ma" />MA均线</span>}
        {enabledIndicators.includes('BOLL') && <span><i className="legend boll" />BOLL</span>}
      </div>
      <div className="indicator-panels">
        {enabledIndicators.includes('MACD') && <MiniIndicator title="MACD" values={['DIF 1.26', 'DEA 0.88', '柱体扩大']} tone="green" />}
        {enabledIndicators.includes('RSI') && <MiniIndicator title="RSI" values={['RSI6 62', 'RSI12 57', '未超买']} tone="blue" />}
        {enabledIndicators.includes('KDJ') && <MiniIndicator title="KDJ" values={['K 68', 'D 55', '金叉后上行']} tone="violet" />}
        {enabledIndicators.includes('成交量') && <MiniIndicator title="成交量" values={['量比 1.8', '5日均量上方', '放量突破']} tone="amber" />}
        {enabledIndicators.includes('资金流') && <MiniIndicator title="资金流" values={['主力净流入', '北向加仓', '连续 3 日改善']} tone="green" />}
      </div>
    </div>
  );
}

function HistoryTable() {
  return (
    <div className="table-wrap chart-table">
      <table>
        <thead>
          <tr>
            <th>日期</th>
            <th>开盘</th>
            <th>最高</th>
            <th>最低</th>
            <th>收盘</th>
            <th>成交额</th>
            <th>涨跌幅</th>
          </tr>
        </thead>
        <tbody>
          {historicalRows.map((row) => (
            <tr key={row[0]}>
              {row.map((cell) => (
                <td key={cell}>{cell}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function ChipDistribution() {
  return (
    <div className="chip-layout">
      <div className="chip-bars">
        {chipRows.map(([range, percent, label, note]) => (
          <div className="chip-row" key={range}>
            <span>{range}</span>
            <div className="chip-bar">
              <i style={{ width: percent }} />
            </div>
            <strong>{percent}</strong>
            <em>{label}</em>
            <p>{note}</p>
          </div>
        ))}
      </div>
      <div className="result-box">
        <strong>AI 筹码解读</strong>
        <p>当前价格处在 180-185 的筹码密集区上沿，若放量站稳 185，上方 185-192 压力将被逐步消化；若跌回 180 以下，短线买入信号降级为观察。</p>
      </div>
    </div>
  );
}

function IndicatorAccuracy() {
  return (
    <div className="accuracy-grid">
      {indicatorSets.map((set) => (
        <article className="accuracy-card" key={set.name}>
          <div className="accuracy-head">
            <div>
              <span className="tag">{set.bestPeriod}</span>
              <h3>{set.name}</h3>
            </div>
            <strong>{set.accuracy}</strong>
          </div>
          <div className="strategy-stats">
            <Stat label="胜率" value={set.winRate} />
            <Stat label="误信号" value={set.falseSignal} />
            <Stat label="样本" value={set.sample} />
            <Stat label="适用" value={set.bestPeriod} />
          </div>
          <p>{set.reason}</p>
        </article>
      ))}
      <div className="panel wide accuracy-summary">
        <PanelHeader icon={<BrainCircuit />} title="AI 指标组合结论" />
        <p>该股票历史上最有效的不是单一指标，而是“资金流转正 + ATR收敛 + 突破前高”的组合，准确率 76.4%。当只看 KDJ 超跌反弹时信号数量最多，但误信号率也最高，因此系统会降低其自动交易权重。</p>
      </div>
    </div>
  );
}

function MiniIndicator({ title, values, tone }: { title: string; values: string[]; tone: string }) {
  return (
    <div className={`mini-indicator ${tone}`}>
      <strong>{title}</strong>
      {values.map((value) => (
        <span key={value}>{value}</span>
      ))}
    </div>
  );
}

function StockResearchReport({ stock }: { stock: Instrument }) {
  const profile = stock.research;

  return (
    <section className="panel stock-report">
      <div className="report-hero">
        <div>
          <span className="tag">AI 股票智能研究</span>
          <h2>{stock.name} · {stock.code}</h2>
          <p>{profile.style} · {profile.stylePrinciple}</p>
        </div>
        <div className="rating-card">
          <span>投资评级</span>
          <strong>{profile.rating}</strong>
          <em>建议仓位 {profile.suggestedPosition}</em>
        </div>
      </div>

      <div className="warning-strip">
        {profile.warnings.map((warning) => (
          <span key={warning}>{warning}</span>
        ))}
      </div>

      <div className="research-kpi-grid">
        <Stat label="当前价格" value={stock.price} />
        <Stat label="目标价格" value={profile.targetPrice} />
        <Stat label="情绪分" value={profile.sentimentScore} />
        <Stat label="风控等级" value={profile.riskScore} />
        <Stat label="52周区间" value={profile.fiftyTwoWeek} />
        <Stat label="价格分位" value={profile.pricePercentile} />
      </div>

      <div className="gbm-grid">
        <article className="gbm-card">
          <span>G · Gain 收益</span>
          <strong>{stock.probability}</strong>
          <p>AI 上涨概率结合目标价 {profile.targetPrice}、支撑 {stock.supportLevels[0].price} 和压力 {stock.resistanceLevels[0].price} 计算。</p>
        </article>
        <article className="gbm-card">
          <span>B · Basics 基本面</span>
          <strong>{profile.revenueGrowth}</strong>
          <p>营收增长 {profile.revenueGrowth}，利润率 {profile.profitMargin}。{stock.finance}。</p>
        </article>
        <article className="gbm-card">
          <span>M · Momentum 市场动量</span>
          <strong>{profile.pe}</strong>
          <p>PE {profile.pe}，PEG {profile.peg}；{stock.technical}。</p>
        </article>
      </div>

      <div className="research-detail-grid">
        <section className="research-box">
          <h3>市场预警</h3>
          <div className="fact-list">
            <span>VIX：{profile.vix}</span>
            <span>Put/Call：{profile.putCall}</span>
            <span>10年美债：{profile.treasuryYield}</span>
          </div>
        </section>

        <section className="research-box">
          <h3>板块轮动</h3>
          <div className="fact-list">
            <span>{profile.sector} · ETF {profile.sectorEtf}</span>
            <span>板块强度 {profile.sectorStrength}</span>
            <span>同步度 {profile.sync} · 相关性 {profile.correlation}</span>
            <span>轮动阶段：{profile.rotationStage}</span>
          </div>
        </section>

        <section className="research-box">
          <h3>资金结构</h3>
          <div className="fund-meter">
            <i style={{ width: profile.fundConcentration === '拥挤期' ? '82%' : profile.fundConcentration === '吸筹期' ? '64%' : '50%' }} />
          </div>
          <p>{profile.fundConcentration} · {profile.fundSignal}</p>
        </section>

        <section className="research-box">
          <h3>建仓策略</h3>
          <div className="fact-list">
            <span>买入区：{stock.buyZone}</span>
            <span>目标价：{profile.targetPrice}</span>
            <span>止损价：{stock.stop}</span>
            <span>仓位限制：不超过 {profile.suggestedPosition}</span>
          </div>
        </section>
      </div>

      <div className="research-detail-grid compact">
        <section className="research-box">
          <h3>宏观事件提醒</h3>
          <ul>
            {profile.macroEvents.map((event) => (
              <li key={event}>{event}</li>
            ))}
          </ul>
        </section>

        <section className="research-box">
          <h3>期权交易机会</h3>
          <div className="option-idea-grid">
            {profile.optionIdeas.map((idea) => (
              <article key={idea.name}>
                <strong>{idea.name}</strong>
                <p>{idea.description}</p>
              </article>
            ))}
          </div>
        </section>
      </div>
    </section>
  );
}

function GeneratedReport({ instrument }: { instrument: Instrument }) {
  const mainSupport = instrument.supportLevels[0];
  const strongSupport = instrument.supportLevels[instrument.supportLevels.length - 1];
  const mainResistance = instrument.resistanceLevels[0];
  const secondResistance = instrument.resistanceLevels[1];
  const generatedAt = new Intl.DateTimeFormat('zh-CN', {
    dateStyle: 'medium',
    timeStyle: 'short',
    hour12: false,
  }).format(new Date());

  return (
    <article className="report-page">
      <header className="report-title">
        <div>
          <span className="tag">AI 生成报告</span>
          <h2>{instrument.name} 盘前分析报告</h2>
          <p>盘前走势综合分析 | 支撑压力、AI预测买卖点、指标组合与交易剧本</p>
          <p>生成时间：{generatedAt}</p>
        </div>
        <div className="report-price">
          <strong>{instrument.price}</strong>
          <button className="secondary-action report-export" onClick={() => window.print()}>
            <Download size={16} />
            导出PDF
          </button>
        </div>
      </header>

      <section className="report-section highlight">
        <h3>核心摘要</h3>
        <p>
          {instrument.name} 当前处于“{instrument.trend}”状态，AI 上涨概率为 {instrument.probability}。价格需要守住 {mainSupport.price}
          附近支撑，并尝试突破 {mainResistance.price}，才更适合确认偏多修复或趋势延续。
        </p>
      </section>

      <div className="report-grid">
        <section className="report-section">
          <h3>关键技术位</h3>
          <div className="level-list">
            <span>主要支撑：{mainSupport.price}</span>
            <span>强支撑/止损：{strongSupport.price}</span>
            <span>关键压力：{mainResistance.price}</span>
            <span>第二压力：{secondResistance.price}</span>
          </div>
        </section>
        <section className="report-section">
          <h3>AI预测买卖点</h3>
          <div className="level-list">
            <span>AI买点：回踩买入区 {instrument.buyZone}，并守住 {mainSupport.price} 后重新站稳</span>
            <span>AI卖点：接近 {mainResistance.price} 先做第一止盈</span>
            <span>失效条件：跌破 {strongSupport.price} 且成交量放大</span>
          </div>
        </section>
      </div>

      <section className="report-section">
        <h3>综合分析</h3>
        <div className="report-columns">
          <ReportPoint title="财报/基本面" text={instrument.finance} />
          <ReportPoint title="消息面" text={instrument.news} />
          <ReportPoint title="技术面" text={instrument.technical} />
          <ReportPoint title="指标组合" text="资金流转正 + ATR收敛 + 突破前高 的历史准确率最高，当前适合提高趋势确认权重。" />
        </div>
      </section>

      <section className="report-section">
        <h3>执行剧本</h3>
        <div className="scenario-grid">
          <div className="scenario strong">
            <strong>偏强剧本</strong>
            <p>价格站稳 {mainSupport.price}，并突破 {mainResistance.price}，成交量维持均量上方，则可按趋势延续处理，目标看向 {secondResistance.price}。</p>
          </div>
          <div className="scenario weak">
            <strong>偏弱剧本</strong>
            <p>价格跌破 {strongSupport.price}，且 RSI/MACD 同步走弱，则当前买点失效，优先减仓或等待重新确认。</p>
          </div>
        </div>
      </section>

      <section className="report-section">
        <h3>策略建议</h3>
        <div className="strategy-stats">
          <Stat label="短线" value="回踩确认" />
          <Stat label="波段" value="趋势持有" />
          <Stat label="止盈" value={mainResistance.price} />
          <Stat label="止损" value={strongSupport.price} />
        </div>
      </section>

      <footer className="report-disclaimer">
        本内容由 AI 基于前端 mock 数据生成，用于产品原型演示，不构成投资建议。真实使用前必须接入真实行情、财报、新闻和风控校验。
      </footer>
    </article>
  );
}

function ReportPoint({ title, text }: { title: string; text: string }) {
  return (
    <div className="report-point">
      <strong>{title}</strong>
      <p>{text}</p>
    </div>
  );
}

function StockCard({
  stock,
  selected,
  onSelect,
  onOpenChart,
}: {
  stock: Instrument;
  selected: boolean;
  onSelect: () => void;
  onOpenChart: (instrument: Instrument) => void;
}) {
  return (
    <article className={`stock-card ${selected ? 'selected' : ''}`}>
      <div className="stock-head">
        <div>
          <h3>{stock.name}</h3>
          <span>{stock.market} · {stock.code}</span>
        </div>
        <strong>{stock.aiScore}</strong>
      </div>
      <p>{stock.industry} / {stock.theme}</p>
      <div className="stock-factors">
        <span>{stock.trend}</span>
        <span>{stock.finance}</span>
        <span>{stock.risk}风险</span>
      </div>
      <button className="secondary-action" onClick={onSelect}>
        <FileText size={16} />
        查看研究报告
      </button>
      <button className="secondary-action" onClick={() => onOpenChart(stock)}>
        <CandlestickChart size={16} />
        查看买卖点
      </button>
    </article>
  );
}

function NavButton({
  icon,
  label,
  active,
  onClick,
}: {
  icon: React.ReactNode;
  label: string;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button className={`nav-button ${active ? 'active' : ''}`} onClick={onClick}>
      {React.cloneElement(icon as React.ReactElement, { size: 18 })}
      <span>{label}</span>
    </button>
  );
}

function Metric({ icon, label, value, detail, tone }: { icon: React.ReactNode; label: string; value: string; detail: string; tone: string }) {
  return (
    <div className={`metric ${tone}`}>
      <div className="metric-icon">{React.cloneElement(icon as React.ReactElement, { size: 20 })}</div>
      <span>{label}</span>
      <strong>{value}</strong>
      <p>{detail}</p>
    </div>
  );
}

function PanelHeader({ icon, title }: { icon: React.ReactNode; title: string }) {
  return (
    <div className="panel-header">
      <span>{React.cloneElement(icon as React.ReactElement, { size: 18 })}</span>
      <h2>{title}</h2>
    </div>
  );
}

function PlanItem({ label, value, tone }: { label: string; value: string; tone: string }) {
  return (
    <div className={`plan-item ${tone}`}>
      <span>{label}</span>
      <strong>{value}</strong>
    </div>
  );
}

function SignalMiniCard({ title, action, price }: { title: string; action: string; price: string }) {
  return (
    <div className="mini-card">
      <span>{title}</span>
      <strong>{action}</strong>
      <p>{price}</p>
    </div>
  );
}

function StrategyTable({ strategies }: { strategies: Strategy[] }) {
  return (
    <div className="table-wrap">
      <table>
        <thead>
          <tr>
            <th>策略</th>
            <th>市场</th>
            <th>买入标的</th>
            <th>核心指标</th>
            <th>年化</th>
            <th>回撤</th>
            <th>夏普</th>
            <th>状态</th>
          </tr>
        </thead>
        <tbody>
          {strategies.map((strategy) => (
            <tr key={strategy.id}>
              <td>{strategy.name}</td>
              <td>{strategy.market}</td>
              <td>{strategy.holdings.slice(0, 3).map((holding) => holding.code).join(' / ')}</td>
              <td>{strategy.indicators.slice(0, 3).map((indicator) => indicator.name).join(' / ')}</td>
              <td>{strategy.annual}</td>
              <td>{strategy.drawdown}</td>
              <td>{strategy.sharpe}</td>
              <td>{strategy.status}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function IndustryColumn({ title, items }: { title: string; items: string[] }) {
  return (
    <div className="industry-column">
      <strong>{title}</strong>
      {items.map((item) => (
        <span key={item}>{item}</span>
      ))}
    </div>
  );
}

function ResearchInsight({ title, text }: { title: string; text: string }) {
  return (
    <div className="research-insight">
      <strong>{title}</strong>
      <p>{text}</p>
    </div>
  );
}

function AnalysisPanel({ icon, title, items }: { icon: React.ReactNode; title: string; items: string[] }) {
  return (
    <section className="panel analysis-panel">
      <PanelHeader icon={icon} title={title} />
      <ul>
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </section>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <span>{label}</span>
      <strong>{value}</strong>
    </div>
  );
}

function Slider({ label, value }: { label: string; value: string }) {
  return (
    <label className="slider-control">
      <span>{label}</span>
      <input type="range" min="1" max="100" defaultValue={parseInt(value, 10)} />
      <strong>{value}</strong>
    </label>
  );
}

createRoot(document.getElementById('root')!).render(<App />);
