import { Card, Statistic, Row, Col } from 'antd';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { orderOverviewData } from '../mock/data';

interface OrderOverviewProps {
  dateRange: any;
  regionFilter: string;
  timeUnit: string;
}

const OrderOverview = ({ dateRange: _dateRange, regionFilter: _regionFilter, timeUnit }: OrderOverviewProps) => {
  // 根据时间单位和日期范围筛选数据
  // 目前使用模拟数据，实际项目中应该根据筛选参数从后端获取数据
  let filteredData = orderOverviewData;
  
  // 根据时间单位筛选数据
  if (timeUnit === 'quarter') {
    // 按季度汇总数据
    const quarterlyData = [];
    for (let i = 0; i < 4; i++) {
      const quarterStart = i * 3;
      const quarterEnd = quarterStart + 3;
      const quarterData = filteredData.slice(quarterStart, quarterEnd);
      const quarterRevenue = quarterData.reduce((sum, item) => sum + item.revenue, 0);
      const quarterOrders = quarterData.reduce((sum, item) => sum + item.orderCount, 0);
      quarterlyData.push({
        month: `Q${i + 1}`,
        revenue: quarterRevenue,
        orderCount: quarterOrders
      });
    }
    filteredData = quarterlyData;
  } else if (timeUnit === 'year') {
    // 按年汇总数据
    const yearRevenue = filteredData.reduce((sum, item) => sum + item.revenue, 0);
    const yearOrders = filteredData.reduce((sum, item) => sum + item.orderCount, 0);
    filteredData = [{
      month: '全年',
      revenue: yearRevenue,
      orderCount: yearOrders
    }];
  }
  
  // 计算统计数据
  const totalRevenue = filteredData.reduce((sum, item) => sum + item.revenue, 0);
  const totalOrders = filteredData.reduce((sum, item) => sum + item.orderCount, 0);
  const averageRevenue = totalRevenue / filteredData.length;

  return (
    <Card className="card" title="订单概览">
      <Row gutter={16} style={{ marginBottom: 24 }}>
        <Col span={8}>
          <Statistic title="总销售额" value={totalRevenue} precision={2} suffix="元" />
        </Col>
        <Col span={8}>
          <Statistic title="总订单数" value={totalOrders} />
        </Col>
        <Col span={8}>
          <Statistic title="平均销售额" value={averageRevenue} precision={2} suffix="元" />
        </Col>
      </Row>
      <div className="chart-container">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={filteredData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="month" />
            <YAxis yAxisId="left" />
            <YAxis yAxisId="right" orientation="right" />
            <Tooltip />
            <Legend />
            <Line 
              yAxisId="left" 
              type="monotone" 
              dataKey="orderCount" 
              name="订单数" 
              stroke="#8884d8" 
              activeDot={{ r: 8 }} 
            />
            <Line 
              yAxisId="right" 
              type="monotone" 
              dataKey="revenue" 
              name="销售额" 
              stroke="#82ca9d" 
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </Card>
  );
};

export default OrderOverview;
