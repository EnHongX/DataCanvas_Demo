import { useState } from 'react';
import { Layout, Menu, Breadcrumb, DatePicker, Select, Space } from 'antd';
import OrderOverview from './components/OrderOverview';
import RegionPerformance from './components/RegionPerformance';
import RegionDetail from './components/RegionDetail';
import ChannelConversion from './components/ChannelConversion';
import SalesTargetConfig from './components/SalesTargetConfig';
import SalesDataImport from './components/SalesDataImport';
import './App.css';

const { Header, Content, Footer } = Layout;
const { RangePicker } = DatePicker;
const { Option } = Select;

function App() {
  const [activeKey, setActiveKey] = useState('dashboard');
  const [selectedRegion, setSelectedRegion] = useState<string | null>(null);
  const [dateRange, setDateRange] = useState<any>(null);
  const [regionFilter, setRegionFilter] = useState<string>('all');
  const [timeUnit, setTimeUnit] = useState<string>('month');

  const handleRegionClick = (region: string) => {
    setSelectedRegion(region);
    setActiveKey('region-detail');
  };

  const handleBackToDashboard = () => {
    setSelectedRegion(null);
    setActiveKey('dashboard');
  };

  const handleDateRangeChange = (dates: any) => {
    setDateRange(dates);
    console.log('Date range changed:', dates);
  };

  const handleRegionFilterChange = (value: string) => {
    setRegionFilter(value);
    console.log('Region filter changed:', value);
  };

  const handleTimeUnitChange = (value: string) => {
    setTimeUnit(value);
    console.log('Time unit changed:', value);
  };

  return (
    <Layout className="layout">
      <Header>
        <div className="logo" />
        <Menu
          theme="dark"
          mode="horizontal"
          defaultSelectedKeys={['1']}
          items={[
            {
              key: '1',
              label: '销售看板',
              onClick: () => setActiveKey('dashboard'),
            },
            {
              key: '2',
              label: '销售目标配置',
              onClick: () => setActiveKey('sales-target-config'),
            },
            {
              key: '3',
              label: '销售数据导入',
              onClick: () => setActiveKey('sales-data-import'),
            },
          ]}
        />
      </Header>
      <Content style={{ padding: '0 50px' }}>
        <Breadcrumb 
          style={{ margin: '16px 0' }} 
          items={[
            { title: '首页' },
            ...(selectedRegion ? [
              { title: '销售看板' },
              { title: `${selectedRegion}区域业绩` }
            ] : [])
          ]}
        />
        <div className="site-layout-content">
          {activeKey === 'dashboard' ? (
            <>
              <Space style={{ width: '100%', justifyContent: 'space-between', marginBottom: 24 }}>
                <Space>
                  <RangePicker onChange={handleDateRangeChange} />
                  <Select 
                    defaultValue="all" 
                    style={{ width: 120 }} 
                    onChange={handleRegionFilterChange}
                  >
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
                  <Select 
                    defaultValue="month" 
                    style={{ width: 120 }} 
                    onChange={handleTimeUnitChange}
                  >
                    <Option value="day">按日</Option>
                    <Option value="month">按月</Option>
                    <Option value="quarter">按季度</Option>
                    <Option value="year">按年</Option>
                  </Select>
                </Space>
              </Space>
              <div className="dashboard-grid">
                <OrderOverview 
                  dateRange={dateRange}
                  regionFilter={regionFilter}
                  timeUnit={timeUnit}
                />
                <RegionPerformance 
                  onRegionClick={handleRegionClick}
                  regionFilter={regionFilter}
                />
                <ChannelConversion 
                  dateRange={dateRange}
                  regionFilter={regionFilter}
                  timeUnit={timeUnit}
                />
              </div>
            </>
          ) : activeKey === 'sales-target-config' ? (
            <SalesTargetConfig />
          ) : activeKey === 'sales-data-import' ? (
            <SalesDataImport />
          ) : (
            <RegionDetail 
              region={selectedRegion!} 
              onBack={handleBackToDashboard} 
              dateRange={dateRange}
              timeUnit={timeUnit}
            />
          )}
        </div>
      </Content>
      <Footer style={{ textAlign: 'center' }}>
        销售看板 ©{new Date().getFullYear()} Created by DataCanvas
      </Footer>
    </Layout>
  );
}

export default App;
