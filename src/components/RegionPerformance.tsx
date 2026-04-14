import { Card, Table } from 'antd';
import { regionPerformanceData } from '../mock/data';

interface RegionPerformanceProps {
  onRegionClick: (region: string) => void;
}

const RegionPerformance = ({ onRegionClick }: RegionPerformanceProps) => {
  const columns = [
    {
      title: '区域',
      dataIndex: 'region',
      key: 'region',
      render: (text: string) => (
        <a onClick={() => onRegionClick(text)}>{text}</a>
      ),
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
    {
      title: '同比增长',
      dataIndex: 'growth',
      key: 'growth',
      render: (value: number) => `${value}%`,
    },
  ];

  return (
    <Card className="card" title="区域业绩">
      <Table 
        dataSource={regionPerformanceData} 
        columns={columns} 
        rowKey="region" 
        pagination={false}
      />
    </Card>
  );
};

export default RegionPerformance;
