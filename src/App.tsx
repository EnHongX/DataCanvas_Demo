import { useState, useEffect } from 'react';
import { Layout, Row, Col } from 'antd';
import './App.css';
import OrderOverview from './components/OrderOverview';
import RegionPerformance from './components/RegionPerformance';
import ChannelConversion from './components/ChannelConversion';
import Filter from './components/Filter';
import { getFilteredData } from './mock/data';

const { Content } = Layout;

function App() {
  const [timeRange, setTimeRange] = useState('month');
  const [region, setRegion] = useState('all');
  const [data, setData] = useState(getFilteredData(timeRange, region));

  const handleFilterChange = (newTimeRange: string, newRegion: string) => {
    setTimeRange(newTimeRange);
    setRegion(newRegion);
  };

  useEffect(() => {
    const filteredData = getFilteredData(timeRange, region);
    setData(filteredData);
  }, [timeRange, region]);

  return (
    <Layout style={{ minHeight: '100vh' }}>
      <Content style={{ padding: '24px' }}>
        <div className="sales-dashboard">
          <h1 style={{ marginBottom: 24 }}>销售看板</h1>
          <Filter onFilterChange={handleFilterChange} />
          <Row gutter={[16, 16]} style={{ marginTop: 24 }}>
            <Col span={24}>
              <OrderOverview data={data.orderOverviewData} />
            </Col>
            <Col xs={24} md={12}>
              <RegionPerformance data={data.regionPerformanceData} />
            </Col>
            <Col xs={24} md={12}>
              <ChannelConversion data={data.channelConversionData} />
            </Col>
          </Row>
        </div>
      </Content>
    </Layout>
  );
}

export default App;