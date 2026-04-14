import { useState } from 'react';
import { Layout, Menu, Breadcrumb } from 'antd';
import OrderOverview from './components/OrderOverview';
import RegionPerformance from './components/RegionPerformance';
import RegionDetail from './components/RegionDetail';
import ChannelConversion from './components/ChannelConversion';
import Filter from './components/Filter';
import './App.css';

const { Header, Content, Footer } = Layout;

function App() {
  const [activeKey, setActiveKey] = useState('dashboard');
  const [selectedRegion, setSelectedRegion] = useState<string | null>(null);

  const handleRegionClick = (region: string) => {
    setSelectedRegion(region);
    setActiveKey('region-detail');
  };

  const handleBackToDashboard = () => {
    setSelectedRegion(null);
    setActiveKey('dashboard');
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
              <Filter />
              <div className="dashboard-grid">
                <OrderOverview />
                <RegionPerformance onRegionClick={handleRegionClick} />
                <ChannelConversion />
              </div>
            </>
          ) : (
            <RegionDetail 
              region={selectedRegion!} 
              onBack={handleBackToDashboard} 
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
