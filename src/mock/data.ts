// 订单概览数据
export const orderOverviewData = [
  { name: '总订单量', value: 12500, change: 12.5, unit: '单' },
  { name: '总销售额', value: 8500000, change: 8.2, unit: '元' },
  { name: '平均客单价', value: 680, change: -2.1, unit: '元' },
  { name: '订单完成率', value: 92.5, change: 3.2, unit: '%' },
];

// 区域业绩数据
export const regionPerformanceData = [
  { name: '华东', value: 3200000, percentage: 37.6 },
  { name: '华南', value: 2500000, percentage: 29.4 },
  { name: '华北', value: 1800000, percentage: 21.2 },
  { name: '西南', value: 700000, percentage: 8.2 },
  { name: '东北', value: 300000, percentage: 3.5 },
];

// 渠道转化数据
export const channelConversionData = [
  { name: '搜索', value: 45, rate: 3.2 },
  { name: '社交媒体', value: 30, rate: 2.8 },
  { name: '直接访问', value: 15, rate: 4.5 },
  { name: '邮件营销', value: 10, rate: 1.8 },
];

// 时间范围选项
export const timeRangeOptions = [
  { label: '今日', value: 'today' },
  { label: '本周', value: 'week' },
  { label: '本月', value: 'month' },
  { label: '本季度', value: 'quarter' },
  { label: '本年', value: 'year' },
];

// 区域选项
export const regionOptions = [
  { label: '全部区域', value: 'all' },
  { label: '华东', value: 'east' },
  { label: '华南', value: 'south' },
  { label: '华北', value: 'north' },
  { label: '西南', value: 'southwest' },
  { label: '东北', value: 'northeast' },
];

// 根据时间范围和区域获取筛选后的数据
export const getFilteredData = (timeRange: string, region: string) => {
  // 这里可以根据时间范围和区域进行数据筛选
  // 为了演示，我们简单地返回不同时间范围的数据
  let filteredOrderOverviewData = [...orderOverviewData];
  let filteredRegionPerformanceData = [...regionPerformanceData];
  let filteredChannelConversionData = [...channelConversionData];

  // 根据时间范围调整数据
  switch (timeRange) {
    case 'today':
      filteredOrderOverviewData = orderOverviewData.map(item => ({
        ...item,
        value: Math.round(item.value * 0.1),
        change: item.change * 1.5
      }));
      break;
    case 'week':
      filteredOrderOverviewData = orderOverviewData.map(item => ({
        ...item,
        value: Math.round(item.value * 0.3),
        change: item.change * 1.2
      }));
      break;
    case 'month':
      // 使用原始数据
      break;
    case 'quarter':
      filteredOrderOverviewData = orderOverviewData.map(item => ({
        ...item,
        value: Math.round(item.value * 1.5),
        change: item.change * 0.8
      }));
      break;
    case 'year':
      filteredOrderOverviewData = orderOverviewData.map(item => ({
        ...item,
        value: Math.round(item.value * 3),
        change: item.change * 0.5
      }));
      break;
  }

  // 根据区域筛选数据
  if (region !== 'all') {
    const regionMap: Record<string, string> = {
      'east': '华东',
      'south': '华南',
      'north': '华北',
      'southwest': '西南',
      'northeast': '东北'
    };
    
    const regionName = regionMap[region];
    if (regionName) {
      filteredRegionPerformanceData = regionPerformanceData.filter(item => item.name === regionName);
    }
  }

  return {
    orderOverviewData: filteredOrderOverviewData,
    regionPerformanceData: filteredRegionPerformanceData,
    channelConversionData: filteredChannelConversionData
  };
};
