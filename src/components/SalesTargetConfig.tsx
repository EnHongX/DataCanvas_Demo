import { useState } from 'react';
import { Card, Table, InputNumber, Select, Button, Space, message, Tabs } from 'antd';
import { regionTargetData, channelTargetData, salesPersonList, salesPersonTargetData } from '../mock/data';

const { Option } = Select;
const { TabPane } = Tabs;

interface SalesTargetConfigProps {
  // 可以根据需要添加props
}

interface RegionTarget {
  region: string;
  targetRevenue: number;
  targetOrderCount: number;
}

interface ChannelTarget {
  channel: string;
  targetRevenue: number;
  targetOrderCount: number;
}

interface SalesPersonTarget {
  id: number;
  salesPersonId: number;
  salesPersonName: string;
  region: string;
  channel: string;
  targetRevenue: number;
  targetOrderCount: number;
}

const SalesTargetConfig: React.FC<SalesTargetConfigProps> = () => {
  // 按区域配置的状态
  const [regionTargets, setRegionTargets] = useState<RegionTarget[]>(regionTargetData);
  
  // 按渠道配置的状态
  const [channelTargets, setChannelTargets] = useState<ChannelTarget[]>(channelTargetData);
  
  // 按销售人员配置的状态
  const [salesPersonTargets, setSalesPersonTargets] = useState<SalesPersonTarget[]>(
    salesPersonTargetData.map(target => {
      const salesPerson = salesPersonList.find(person => person.id === target.salesPersonId);
      return {
        ...target,
        salesPersonName: salesPerson?.name || '',
        region: salesPerson?.region || '',
        channel: salesPerson?.channel || '',
      };
    })
  );

  // 处理区域目标编辑
  const handleRegionTargetChange = (index: number, field: keyof RegionTarget, value: number) => {
    const newTargets = [...regionTargets];
    newTargets[index] = { ...newTargets[index], [field]: value };
    setRegionTargets(newTargets);
  };

  // 处理渠道目标编辑
  const handleChannelTargetChange = (index: number, field: keyof ChannelTarget, value: number) => {
    const newTargets = [...channelTargets];
    newTargets[index] = { ...newTargets[index], [field]: value };
    setChannelTargets(newTargets);
  };

  // 处理销售人员目标编辑
  const handleSalesPersonTargetChange = (index: number, field: keyof SalesPersonTarget, value: number) => {
    const newTargets = [...salesPersonTargets];
    newTargets[index] = { ...newTargets[index], [field]: value };
    setSalesPersonTargets(newTargets);
  };

  // 保存配置
  const handleSave = (type: string) => {
    // 这里可以添加保存逻辑，比如调用API
    message.success(`${type}销售目标配置保存成功！`);
  };

  // 区域目标的列定义
  const regionColumns = [
    {
      title: '区域',
      dataIndex: 'region',
      key: 'region',
    },
    {
      title: '目标销售额',
      dataIndex: 'targetRevenue',
      key: 'targetRevenue',
      render: (text: number, record: RegionTarget, index: number) => (
        <InputNumber
          min={0}
          style={{ width: 150 }}
          value={record.targetRevenue}
          onChange={(value) => handleRegionTargetChange(index, 'targetRevenue', value || 0)}
        />
      ),
    },
    {
      title: '目标订单数',
      dataIndex: 'targetOrderCount',
      key: 'targetOrderCount',
      render: (text: number, record: RegionTarget, index: number) => (
        <InputNumber
          min={0}
          style={{ width: 150 }}
          value={record.targetOrderCount}
          onChange={(value) => handleRegionTargetChange(index, 'targetOrderCount', value || 0)}
        />
      ),
    },
  ];

  // 渠道目标的列定义
  const channelColumns = [
    {
      title: '渠道',
      dataIndex: 'channel',
      key: 'channel',
    },
    {
      title: '目标销售额',
      dataIndex: 'targetRevenue',
      key: 'targetRevenue',
      render: (text: number, record: ChannelTarget, index: number) => (
        <InputNumber
          min={0}
          style={{ width: 150 }}
          value={record.targetRevenue}
          onChange={(value) => handleChannelTargetChange(index, 'targetRevenue', value || 0)}
        />
      ),
    },
    {
      title: '目标订单数',
      dataIndex: 'targetOrderCount',
      key: 'targetOrderCount',
      render: (text: number, record: ChannelTarget, index: number) => (
        <InputNumber
          min={0}
          style={{ width: 150 }}
          value={record.targetOrderCount}
          onChange={(value) => handleChannelTargetChange(index, 'targetOrderCount', value || 0)}
        />
      ),
    },
  ];

  // 销售人员目标的列定义
  const salesPersonColumns = [
    {
      title: '销售人员',
      dataIndex: 'salesPersonName',
      key: 'salesPersonName',
    },
    {
      title: '所属区域',
      dataIndex: 'region',
      key: 'region',
    },
    {
      title: '所属渠道',
      dataIndex: 'channel',
      key: 'channel',
    },
    {
      title: '目标销售额',
      dataIndex: 'targetRevenue',
      key: 'targetRevenue',
      render: (text: number, record: SalesPersonTarget, index: number) => (
        <InputNumber
          min={0}
          style={{ width: 150 }}
          value={record.targetRevenue}
          onChange={(value) => handleSalesPersonTargetChange(index, 'targetRevenue', value || 0)}
        />
      ),
    },
    {
      title: '目标订单数',
      dataIndex: 'targetOrderCount',
      key: 'targetOrderCount',
      render: (text: number, record: SalesPersonTarget, index: number) => (
        <InputNumber
          min={0}
          style={{ width: 150 }}
          value={record.targetOrderCount}
          onChange={(value) => handleSalesPersonTargetChange(index, 'targetOrderCount', value || 0)}
        />
      ),
    },
  ];

  return (
    <div className="sales-target-config">
      <Tabs defaultActiveKey="region" style={{ marginBottom: 24 }}>
        <TabPane tab="按区域配置" key="region">
          <Card className="card" title="区域销售目标配置">
            <Table
              dataSource={regionTargets}
              columns={regionColumns}
              rowKey="region"
              pagination={false}
            />
            <div style={{ marginTop: 20, textAlign: 'right' }}>
              <Button type="primary" onClick={() => handleSave('区域')}>
                保存配置
              </Button>
            </div>
          </Card>
        </TabPane>
        <TabPane tab="按渠道配置" key="channel">
          <Card className="card" title="渠道销售目标配置">
            <Table
              dataSource={channelTargets}
              columns={channelColumns}
              rowKey="channel"
              pagination={false}
            />
            <div style={{ marginTop: 20, textAlign: 'right' }}>
              <Button type="primary" onClick={() => handleSave('渠道')}>
                保存配置
              </Button>
            </div>
          </Card>
        </TabPane>
        <TabPane tab="销售人员目标" key="salesPerson">
          <Card className="card" title="销售人员销售目标配置">
            <Table
              dataSource={salesPersonTargets}
              columns={salesPersonColumns}
              rowKey="id"
              pagination={{ pageSize: 10 }}
            />
            <div style={{ marginTop: 20, textAlign: 'right' }}>
              <Button type="primary" onClick={() => handleSave('销售人员')}>
                保存配置
              </Button>
            </div>
          </Card>
        </TabPane>
      </Tabs>
    </div>
  );
};

export default SalesTargetConfig;