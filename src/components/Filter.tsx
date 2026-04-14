import { DatePicker, Select, Space } from 'antd';

const { RangePicker } = DatePicker;
const { Option } = Select;

const Filter = () => {
  return (
    <Space style={{ width: '100%', justifyContent: 'space-between' }}>
      <Space>
        <RangePicker />
        <Select defaultValue="all" style={{ width: 120 }}>
          <Option value="all">全部区域</Option>
          <Option value="华东">华东</Option>
          <Option value="华南">华南</Option>
          <Option value="华北">华北</Option>
          <Option value="华中">华中</Option>
          <Option value="西南">西南</Option>
          <Option value="西北">西北</Option>
        </Select>
      </Space>
      <Space>
        <Select defaultValue="month" style={{ width: 120 }}>
          <Option value="day">按日</Option>
          <Option value="month">按月</Option>
          <Option value="quarter">按季度</Option>
          <Option value="year">按年</Option>
        </Select>
      </Space>
    </Space>
  );
};

export default Filter;
