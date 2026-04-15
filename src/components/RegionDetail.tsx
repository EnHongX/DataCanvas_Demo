import { Card, Button, Table } from 'antd';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { regionDetailData } from '../mock/data';

interface RegionDetailProps {
  region: string;
  onBack: () => void;
  dateRange: any;
  timeUnit: string;
}

const RegionDetail = ({ region, onBack, dateRange: _dateRange, timeUnit }: RegionDetailProps) => {
  const regionData = regionDetailData[region as keyof typeof regionDetailData];
  
  if (!regionData) {
    return <div>区域数据不存在</div>;
  }

  // 根据时间单位和日期范围筛选数据
  // 目前使用模拟数据，实际项目中应该根据筛选参数从后端获取数据
  let { orderTrend, salesPerson, productDistribution, channelDistribution } = regionData;

  // 根据时间单位筛选订单趋势数据
  if (timeUnit === 'quarter') {
    // 按季度汇总数据
    const quarterlyData = [];
    for (let i = 0; i < 4; i++) {
      const quarterStart = i * 3;
      const quarterEnd = quarterStart + 3;
      const quarterData = orderTrend.slice(quarterStart, quarterEnd);
      const quarterRevenue = quarterData.reduce((sum, item) => sum + item.revenue, 0);
      const quarterOrders = quarterData.reduce((sum, item) => sum + item.orderCount, 0);
      quarterlyData.push({
        month: `Q${i + 1}`,
        revenue: quarterRevenue,
        orderCount: quarterOrders
      });
    }
    orderTrend = quarterlyData;
  } else if (timeUnit === 'year') {
    // 按年汇总数据
    const yearRevenue = orderTrend.reduce((sum, item) => sum + item.revenue, 0);
    const yearOrders = orderTrend.reduce((sum, item) => sum + item.orderCount, 0);
    orderTrend = [{
      month: '全年',
      revenue: yearRevenue,
      orderCount: yearOrders
    }];
  }

  const salesPersonColumns = [
    {
      title: '销售人员',
      dataIndex: 'name',
      key: 'name',
    },
    {
      title: '销售额',
      dataIndex: 'revenue',
      key: 'revenue',
      render: (value: number) => `${value.toLocaleString()} 元`,
    },
    {
      title: '订单数',
      dataIndex: 'orderCount',
      key: 'orderCount',
    },
  ];

  const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884d8'];

  return (
    <>
      <Button className="back-button" onClick={onBack}>返回</Button>
      <h1>{region}区域业绩明细</h1>
      <div className="region-detail-grid">
        {/* 订单趋势 */}
        <Card className="card" title="订单趋势">
          <div className="chart-container">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={orderTrend}>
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

        {/* 销售人员贡献 */}
        <Card className="card" title="销售人员贡献">
          <Table 
            dataSource={salesPerson} 
            columns={salesPersonColumns} 
            rowKey="name" 
            pagination={false}
          />
        </Card>

        {/* 产品分布 */}
        <Card className="card" title="产品分布">
          <div className="chart-container">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={productDistribution}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={(props: any) => `${props.name}: ${(props.percent * 100).toFixed(0)}%`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="revenue"
                >
                  {productDistribution.map((_entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </Card>

        {/* 渠道分布 */}
        <Card className="card" title="渠道分布">
          <div className="chart-container">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={channelDistribution}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={(props: any) => `${props.name}: ${(props.percent * 100).toFixed(0)}%`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="revenue"
                >
                  {channelDistribution.map((_entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </Card>
      </div>
    </>
  );
};

export default RegionDetail;
