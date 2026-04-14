import React from 'react';
import { Card, Statistic, Row, Col } from 'antd';
import { ArrowUpOutlined, ArrowDownOutlined } from '@ant-design/icons';

interface OrderOverviewItem {
  name: string;
  value: number;
  change: number;
  unit: string;
}

interface OrderOverviewProps {
  data: OrderOverviewItem[];
}

const OrderOverview: React.FC<OrderOverviewProps> = ({ data }) => {
  return (
    <Card title="订单概览" className="order-overview-card">
      <Row gutter={[16, 16]}>
        {data.map((item, index) => (
          <Col key={index} xs={12} sm={6} md={6} lg={6} xl={6}>
            <Statistic
              title={item.name}
              value={item.value}
              precision={item.name === '平均客单价' || item.name === '订单完成率' ? 1 : 0}
              styles={{
                content: {
                  color: item.change >= 0 ? '#52c41a' : '#f5222d',
                },
              }}
              prefix={
                item.change >= 0 ? 
                <ArrowUpOutlined style={{ color: '#52c41a' }} /> : 
                <ArrowDownOutlined style={{ color: '#f5222d' }} />
              }
              suffix={
                <>
                  {item.unit}
                  <span style={{ marginLeft: 8, fontSize: 12, color: item.change >= 0 ? '#52c41a' : '#f5222d' }}>
                    {Math.abs(item.change)}%
                  </span>
                </>
              }
            />
          </Col>
        ))}
      </Row>
    </Card>
  );
};

export default OrderOverview;