// 销售数据模拟

// 订单概览数据
export const orderOverviewData = [
  { month: '1月', orderCount: 1200, revenue: 1200000 },
  { month: '2月', orderCount: 1300, revenue: 1300000 },
  { month: '3月', orderCount: 1500, revenue: 1500000 },
  { month: '4月', orderCount: 1400, revenue: 1400000 },
  { month: '5月', orderCount: 1600, revenue: 1600000 },
  { month: '6月', orderCount: 1800, revenue: 1800000 },
  { month: '7月', orderCount: 1700, revenue: 1700000 },
  { month: '8月', orderCount: 1900, revenue: 1900000 },
  { month: '9月', orderCount: 2000, revenue: 2000000 },
  { month: '10月', orderCount: 2100, revenue: 2100000 },
  { month: '11月', orderCount: 2300, revenue: 2300000 },
  { month: '12月', orderCount: 2500, revenue: 2500000 },
];

// 区域业绩数据
export const regionPerformanceData = [
  { region: '华东', revenue: 8000000, orderCount: 8000, growth: 12.5 },
  { region: '华南', revenue: 6000000, orderCount: 6000, growth: 10.2 },
  { region: '华北', revenue: 5000000, orderCount: 5000, growth: 8.7 },
  { region: '华中', revenue: 4000000, orderCount: 4000, growth: 7.5 },
  { region: '西南', revenue: 3000000, orderCount: 3000, growth: 6.8 },
  { region: '西北', revenue: 2000000, orderCount: 2000, growth: 5.2 },
];

// 区域详情数据
export const regionDetailData = {
  // 华东区域数据
  '华东': {
    orderTrend: [
      { month: '1月', orderCount: 700, revenue: 700000 },
      { month: '2月', orderCount: 750, revenue: 750000 },
      { month: '3月', orderCount: 850, revenue: 850000 },
      { month: '4月', orderCount: 800, revenue: 800000 },
      { month: '5月', orderCount: 900, revenue: 900000 },
      { month: '6月', orderCount: 1000, revenue: 1000000 },
      { month: '7月', orderCount: 950, revenue: 950000 },
      { month: '8月', orderCount: 1050, revenue: 1050000 },
      { month: '9月', orderCount: 1100, revenue: 1100000 },
      { month: '10月', orderCount: 1150, revenue: 1150000 },
      { month: '11月', orderCount: 1250, revenue: 1250000 },
      { month: '12月', orderCount: 1350, revenue: 1350000 },
    ],
    salesPerson: [
      { name: '张三', revenue: 1500000, orderCount: 1500 },
      { name: '李四', revenue: 1200000, orderCount: 1200 },
      { name: '王五', revenue: 1000000, orderCount: 1000 },
      { name: '赵六', revenue: 900000, orderCount: 900 },
      { name: '钱七', revenue: 800000, orderCount: 800 },
    ],
    productDistribution: [
      { product: '产品A', revenue: 3000000, percentage: 37.5 },
      { product: '产品B', revenue: 2000000, percentage: 25 },
      { product: '产品C', revenue: 1500000, percentage: 18.75 },
      { product: '产品D', revenue: 1000000, percentage: 12.5 },
      { product: '其他', revenue: 500000, percentage: 6.25 },
    ],
    channelDistribution: [
      { channel: '线上', revenue: 4000000, percentage: 50 },
      { channel: '线下', revenue: 2500000, percentage: 31.25 },
      { channel: '经销商', revenue: 1500000, percentage: 18.75 },
    ],
  },
  // 华南区域数据
  '华南': {
    orderTrend: [
      { month: '1月', orderCount: 500, revenue: 500000 },
      { month: '2月', orderCount: 550, revenue: 550000 },
      { month: '3月', orderCount: 650, revenue: 650000 },
      { month: '4月', orderCount: 600, revenue: 600000 },
      { month: '5月', orderCount: 700, revenue: 700000 },
      { month: '6月', orderCount: 800, revenue: 800000 },
      { month: '7月', orderCount: 750, revenue: 750000 },
      { month: '8月', orderCount: 850, revenue: 850000 },
      { month: '9月', orderCount: 900, revenue: 900000 },
      { month: '10月', orderCount: 950, revenue: 950000 },
      { month: '11月', orderCount: 1050, revenue: 1050000 },
      { month: '12月', orderCount: 1150, revenue: 1150000 },
    ],
    salesPerson: [
      { name: '张三', revenue: 1200000, orderCount: 1200 },
      { name: '李四', revenue: 1000000, orderCount: 1000 },
      { name: '王五', revenue: 900000, orderCount: 900 },
      { name: '赵六', revenue: 800000, orderCount: 800 },
      { name: '钱七', revenue: 700000, orderCount: 700 },
    ],
    productDistribution: [
      { product: '产品A', revenue: 2000000, percentage: 33.33 },
      { product: '产品B', revenue: 1800000, percentage: 30 },
      { product: '产品C', revenue: 1200000, percentage: 20 },
      { product: '产品D', revenue: 800000, percentage: 13.33 },
      { product: '其他', revenue: 200000, percentage: 3.34 },
    ],
    channelDistribution: [
      { channel: '线上', revenue: 3000000, percentage: 50 },
      { channel: '线下', revenue: 2000000, percentage: 33.33 },
      { channel: '经销商', revenue: 1000000, percentage: 16.67 },
    ],
  },
  // 华北区域数据
  '华北': {
    orderTrend: [
      { month: '1月', orderCount: 400, revenue: 400000 },
      { month: '2月', orderCount: 450, revenue: 450000 },
      { month: '3月', orderCount: 550, revenue: 550000 },
      { month: '4月', orderCount: 500, revenue: 500000 },
      { month: '5月', orderCount: 600, revenue: 600000 },
      { month: '6月', orderCount: 700, revenue: 700000 },
      { month: '7月', orderCount: 650, revenue: 650000 },
      { month: '8月', orderCount: 750, revenue: 750000 },
      { month: '9月', orderCount: 800, revenue: 800000 },
      { month: '10月', orderCount: 850, revenue: 850000 },
      { month: '11月', orderCount: 950, revenue: 950000 },
      { month: '12月', orderCount: 1050, revenue: 1050000 },
    ],
    salesPerson: [
      { name: '张三', revenue: 1000000, orderCount: 1000 },
      { name: '李四', revenue: 900000, orderCount: 900 },
      { name: '王五', revenue: 800000, orderCount: 800 },
      { name: '赵六', revenue: 700000, orderCount: 700 },
      { name: '钱七', revenue: 600000, orderCount: 600 },
    ],
    productDistribution: [
      { product: '产品A', revenue: 1800000, percentage: 36 },
      { product: '产品B', revenue: 1500000, percentage: 30 },
      { product: '产品C', revenue: 1000000, percentage: 20 },
      { product: '产品D', revenue: 500000, percentage: 10 },
      { product: '其他', revenue: 200000, percentage: 4 },
    ],
    channelDistribution: [
      { channel: '线上', revenue: 2000000, percentage: 40 },
      { channel: '线下', revenue: 2000000, percentage: 40 },
      { channel: '经销商', revenue: 1000000, percentage: 20 },
    ],
  },
  // 华中区域数据
  '华中': {
    orderTrend: [
      { month: '1月', orderCount: 300, revenue: 300000 },
      { month: '2月', orderCount: 350, revenue: 350000 },
      { month: '3月', orderCount: 450, revenue: 450000 },
      { month: '4月', orderCount: 400, revenue: 400000 },
      { month: '5月', orderCount: 500, revenue: 500000 },
      { month: '6月', orderCount: 600, revenue: 600000 },
      { month: '7月', orderCount: 550, revenue: 550000 },
      { month: '8月', orderCount: 650, revenue: 650000 },
      { month: '9月', orderCount: 700, revenue: 700000 },
      { month: '10月', orderCount: 750, revenue: 750000 },
      { month: '11月', orderCount: 850, revenue: 850000 },
      { month: '12月', orderCount: 950, revenue: 950000 },
    ],
    salesPerson: [
      { name: '张三', revenue: 800000, orderCount: 800 },
      { name: '李四', revenue: 700000, orderCount: 700 },
      { name: '王五', revenue: 600000, orderCount: 600 },
      { name: '赵六', revenue: 500000, orderCount: 500 },
      { name: '钱七', revenue: 400000, orderCount: 400 },
    ],
    productDistribution: [
      { product: '产品A', revenue: 1500000, percentage: 37.5 },
      { product: '产品B', revenue: 1200000, percentage: 30 },
      { product: '产品C', revenue: 800000, percentage: 20 },
      { product: '产品D', revenue: 300000, percentage: 7.5 },
      { product: '其他', revenue: 200000, percentage: 5 },
    ],
    channelDistribution: [
      { channel: '线上', revenue: 1500000, percentage: 37.5 },
      { channel: '线下', revenue: 1500000, percentage: 37.5 },
      { channel: '经销商', revenue: 1000000, percentage: 25 },
    ],
  },
  // 西南区域数据
  '西南': {
    orderTrend: [
      { month: '1月', orderCount: 200, revenue: 200000 },
      { month: '2月', orderCount: 250, revenue: 250000 },
      { month: '3月', orderCount: 350, revenue: 350000 },
      { month: '4月', orderCount: 300, revenue: 300000 },
      { month: '5月', orderCount: 400, revenue: 400000 },
      { month: '6月', orderCount: 500, revenue: 500000 },
      { month: '7月', orderCount: 450, revenue: 450000 },
      { month: '8月', orderCount: 550, revenue: 550000 },
      { month: '9月', orderCount: 600, revenue: 600000 },
      { month: '10月', orderCount: 650, revenue: 650000 },
      { month: '11月', orderCount: 750, revenue: 750000 },
      { month: '12月', orderCount: 850, revenue: 850000 },
    ],
    salesPerson: [
      { name: '张三', revenue: 600000, orderCount: 600 },
      { name: '李四', revenue: 500000, orderCount: 500 },
      { name: '王五', revenue: 400000, orderCount: 400 },
      { name: '赵六', revenue: 300000, orderCount: 300 },
      { name: '钱七', revenue: 200000, orderCount: 200 },
    ],
    productDistribution: [
      { product: '产品A', revenue: 1000000, percentage: 33.33 },
      { product: '产品B', revenue: 900000, percentage: 30 },
      { product: '产品C', revenue: 600000, percentage: 20 },
      { product: '产品D', revenue: 300000, percentage: 10 },
      { product: '其他', revenue: 200000, percentage: 6.67 },
    ],
    channelDistribution: [
      { channel: '线上', revenue: 1000000, percentage: 33.33 },
      { channel: '线下', revenue: 1000000, percentage: 33.33 },
      { channel: '经销商', revenue: 1000000, percentage: 33.34 },
    ],
  },
  // 西北区域数据
  '西北': {
    orderTrend: [
      { month: '1月', orderCount: 100, revenue: 100000 },
      { month: '2月', orderCount: 150, revenue: 150000 },
      { month: '3月', orderCount: 250, revenue: 250000 },
      { month: '4月', orderCount: 200, revenue: 200000 },
      { month: '5月', orderCount: 300, revenue: 300000 },
      { month: '6月', orderCount: 400, revenue: 400000 },
      { month: '7月', orderCount: 350, revenue: 350000 },
      { month: '8月', orderCount: 450, revenue: 450000 },
      { month: '9月', orderCount: 500, revenue: 500000 },
      { month: '10月', orderCount: 550, revenue: 550000 },
      { month: '11月', orderCount: 650, revenue: 650000 },
      { month: '12月', orderCount: 750, revenue: 750000 },
    ],
    salesPerson: [
      { name: '张三', revenue: 400000, orderCount: 400 },
      { name: '李四', revenue: 300000, orderCount: 300 },
      { name: '王五', revenue: 300000, orderCount: 300 },
      { name: '赵六', revenue: 200000, orderCount: 200 },
      { name: '钱七', revenue: 200000, orderCount: 200 },
    ],
    productDistribution: [
      { product: '产品A', revenue: 800000, percentage: 40 },
      { product: '产品B', revenue: 600000, percentage: 30 },
      { product: '产品C', revenue: 300000, percentage: 15 },
      { product: '产品D', revenue: 200000, percentage: 10 },
      { product: '其他', revenue: 100000, percentage: 5 },
    ],
    channelDistribution: [
      { channel: '线上', revenue: 500000, percentage: 25 },
      { channel: '线下', revenue: 1000000, percentage: 50 },
      { channel: '经销商', revenue: 500000, percentage: 25 },
    ],
  },
};

// 渠道转化数据
export const channelConversionData = [
  { channel: '线上', visit: 10000, conversion: 500, rate: 5 },
  { channel: '线下', visit: 5000, conversion: 300, rate: 6 },
  { channel: '经销商', visit: 3000, conversion: 200, rate: 6.67 },
  { channel: '社交媒体', visit: 8000, conversion: 300, rate: 3.75 },
  { channel: '搜索引擎', visit: 12000, conversion: 400, rate: 3.33 },
];

// 销售目标配置数据
// 按区域的销售目标
export const regionTargetData = [
  { region: '华东', targetRevenue: 9000000, targetOrderCount: 9000 },
  { region: '华南', targetRevenue: 7000000, targetOrderCount: 7000 },
  { region: '华北', targetRevenue: 6000000, targetOrderCount: 6000 },
  { region: '华中', targetRevenue: 5000000, targetOrderCount: 5000 },
  { region: '西南', targetRevenue: 4000000, targetOrderCount: 4000 },
  { region: '西北', targetRevenue: 3000000, targetOrderCount: 3000 },
];

// 按渠道的销售目标
export const channelTargetData = [
  { channel: '线上', targetRevenue: 12000000, targetOrderCount: 12000 },
  { channel: '线下', targetRevenue: 8000000, targetOrderCount: 8000 },
  { channel: '经销商', targetRevenue: 5000000, targetOrderCount: 5000 },
  { channel: '社交媒体', targetRevenue: 3000000, targetOrderCount: 3000 },
  { channel: '搜索引擎', targetRevenue: 4000000, targetOrderCount: 4000 },
];

// 销售人员列表
export const salesPersonList = [
  { id: 1, name: '张三', region: '华东', channel: '线上' },
  { id: 2, name: '李四', region: '华东', channel: '线下' },
  { id: 3, name: '王五', region: '华南', channel: '线上' },
  { id: 4, name: '赵六', region: '华南', channel: '经销商' },
  { id: 5, name: '钱七', region: '华北', channel: '线上' },
  { id: 6, name: '孙八', region: '华北', channel: '线下' },
  { id: 7, name: '周九', region: '华中', channel: '线上' },
  { id: 8, name: '吴十', region: '西南', channel: '线下' },
  { id: 9, name: '郑一', region: '西北', channel: '经销商' },
  { id: 10, name: '王二', region: '华东', channel: '社交媒体' },
];

// 销售人员目标数据
export const salesPersonTargetData = [
  { id: 1, salesPersonId: 1, targetRevenue: 2000000, targetOrderCount: 2000 },
  { id: 2, salesPersonId: 2, targetRevenue: 1800000, targetOrderCount: 1800 },
  { id: 3, salesPersonId: 3, targetRevenue: 1500000, targetOrderCount: 1500 },
  { id: 4, salesPersonId: 4, targetRevenue: 1200000, targetOrderCount: 1200 },
  { id: 5, salesPersonId: 5, targetRevenue: 1000000, targetOrderCount: 1000 },
  { id: 6, salesPersonId: 6, targetRevenue: 900000, targetOrderCount: 900 },
  { id: 7, salesPersonId: 7, targetRevenue: 800000, targetOrderCount: 800 },
  { id: 8, salesPersonId: 8, targetRevenue: 700000, targetOrderCount: 700 },
  { id: 9, salesPersonId: 9, targetRevenue: 600000, targetOrderCount: 600 },
  { id: 10, salesPersonId: 10, targetRevenue: 1100000, targetOrderCount: 1100 },
];
