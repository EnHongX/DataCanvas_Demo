import React from 'react';
import { Card, Row, Col } from 'antd';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer
} from 'recharts';

interface RegionPerformanceItem {
  name: string;
  value: number;
  percentage: number;
}

interface RegionPerformanceProps {
  data: RegionPerformanceItem[];
}

const RegionPerformance: React.FC<RegionPerformanceProps> = ({ data }) => {
  return (
    <Card title="区域业绩" className="region-performance-card">
      <ResponsiveContainer width="100%" height={300}>
        <BarChart
          data={data}
          margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
        >
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="name" />
          <YAxis />
          <Tooltip 
            formatter={(value) => [`${(value || 0).toLocaleString()} 元`, '销售额']} 
            labelFormatter={(label) => `${label}区域`}
          />
          <Legend />
          <Bar dataKey="value" name="销售额" fill="#1890ff" />
        </BarChart>
      </ResponsiveContainer>
      <Row gutter={[16, 16]} style={{ marginTop: 20 }}>
        {data.map((item, index) => (
          <Col key={index} xs={12} sm={8} md={6} lg={4} xl={4}>
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontSize: 14, fontWeight: 500 }}>{item.name}</div>
              <div style={{ fontSize: 12, color: '#666', marginTop: 4 }}>
                {item.percentage}%
              </div>
            </div>
          </Col>
        ))}
      </Row>
    </Card>
  );
};

export default RegionPerformance;