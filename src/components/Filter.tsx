import React from 'react';
import { Form, Select, Button, Row, Col } from 'antd';
import { timeRangeOptions, regionOptions } from '../mock/data';

interface FilterProps {
  onFilterChange: (timeRange: string, region: string) => void;
}

const Filter: React.FC<FilterProps> = ({ onFilterChange }) => {
  const [form] = Form.useForm();

  const handleSubmit = (values: any) => {
    onFilterChange(values.timeRange, values.region);
  };

  return (
    <Form 
      form={form} 
      layout="inline" 
      onFinish={handleSubmit}
      initialValues={{ timeRange: 'month', region: 'all' }}
    >
      <Row gutter={[16, 16]} align="middle">
        <Col>
          <Form.Item label="时间范围" name="timeRange">
            <Select options={timeRangeOptions} style={{ width: 120 }} />
          </Form.Item>
        </Col>
        <Col>
          <Form.Item label="区域" name="region">
            <Select options={regionOptions} style={{ width: 120 }} />
          </Form.Item>
        </Col>
        <Col>
          <Button type="primary" htmlType="submit">
            应用筛选
          </Button>
        </Col>
      </Row>
    </Form>
  );
};

export default Filter;