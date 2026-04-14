import { useState } from 'react';
import { Layout, Row, Col } from 'antd';
import './App.css';
import OrderOverview from './components/OrderOverview';
import RegionPerformance from './components/RegionPerformance';
import ChannelConversion from './components/ChannelConversion';
import Filter from './components/Filter';

const { Content } = Layout;

function App() {
  const [, setTimeRange] = useState('month');
  const [, setRegion] = useState('all');

  const handleFilterChange = (newTimeRange: string, newRegion: string) => {
    setTimeRange(newTimeRange);
    setRegion(newRegion);
    console.log('Filter changed:', { timeRange: newTimeRange, region: newRegion });
  };

  return (
    <Layout style={{ minHeight: '100vh' }}>
      <Content style={{ padding: '24px' }}>
        <div className="sales-dashboard">
          <h1 style={{ marginBottom: 24 }}>销售看板</h1>
          <Filter onFilterChange={handleFilterChange} />
          <Row gutter={[16, 16]} style={{ marginTop: 24 }}>
            <Col span={24}>
              <OrderOverview />
            </Col>
            <Col xs={24} md={12}>
              <RegionPerformance />
            </Col>
            <Col xs={24} md={12}>
              <ChannelConversion />
            </Col>
          </Row>
        </div>
      </Content>
    </Layout>
  );
}

export default App;