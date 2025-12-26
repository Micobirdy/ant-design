import React, { useState } from 'react';
import { ConfigProvider, Layout, Menu, theme } from 'antd';
import {
  DashboardOutlined,
  TeamOutlined,
  FundProjectionScreenOutlined,
  UserOutlined,
} from '@ant-design/icons';
import { Helmet } from 'dumi';
import Dashboard from './components/Dashboard';
import ContactList from './components/ContactList';
import CustomerProfile from './components/CustomerProfile';
import SalesPipeline from './components/SalesPipeline';
import Footer from './components/Footer';
import './styles.css';

const { Header, Content, Sider } = Layout;

const CRMPortal: React.FC = () => {
  const [currentPage, setCurrentPage] = useState('dashboard');
  const [selectedCustomerId, setSelectedCustomerId] = useState<string | null>(null);

  const {
    token: { colorBgContainer },
  } = theme.useToken();

  const menuItems = [
    {
      key: 'dashboard',
      icon: <DashboardOutlined />,
      label: 'Dashboard',
    },
    {
      key: 'contacts',
      icon: <TeamOutlined />,
      label: 'Contacts',
    },
    {
      key: 'pipeline',
      icon: <FundProjectionScreenOutlined />,
      label: 'Sales Pipeline',
    },
  ];

  const handleCustomerSelect = (customerId: string) => {
    setSelectedCustomerId(customerId);
    setCurrentPage('profile');
  };

  const handleBackToContacts = () => {
    setCurrentPage('contacts');
    setSelectedCustomerId(null);
  };

  const renderContent = () => {
    switch (currentPage) {
      case 'dashboard':
        return <Dashboard onViewContacts={() => setCurrentPage('contacts')} />;
      case 'contacts':
        return <ContactList onCustomerSelect={handleCustomerSelect} />;
      case 'profile':
        return (
          <CustomerProfile
            customerId={selectedCustomerId}
            onBack={handleBackToContacts}
          />
        );
      case 'pipeline':
        return <SalesPipeline />;
      default:
        return <Dashboard onViewContacts={() => setCurrentPage('contacts')} />;
    }
  };

  const customTheme = {
    token: {
      colorPrimary: '#1e3a8a', // Navy blue
      colorBgContainer: '#ffffff',
      colorBorder: '#cbd5e1', // Slate gray
      colorLink: '#0ea5e9', // Sky blue
      borderRadius: 2,
      boxShadow: '0 1px 3px 0 rgb(0 0 0 / 0.1), 0 1px 2px -1px rgb(0 0 0 / 0.1)',
    },
  };

  return (
    <>
      <Helmet>
        <title>ClientSphere - CRM Portal - Ant Design</title>
        <meta property="og:title" content="ClientSphere CRM Portal - Ant Design Demo" />
      </Helmet>
      <ConfigProvider theme={customTheme}>
        <Layout style={{ minHeight: '100vh' }}>
          <Header
            style={{
              display: 'flex',
              alignItems: 'center',
              background: '#1e3a8a',
              padding: '0 24px',
            }}
          >
            <div style={{ color: 'white', fontSize: '20px', fontWeight: 'bold' }}>
              ClientSphere
            </div>
            <div style={{ marginLeft: 'auto', color: 'white' }}>
              <UserOutlined style={{ marginRight: 8 }} />
              Welcome, Admin
            </div>
          </Header>
          <Layout>
            <Sider
              width={200}
              style={{ background: colorBgContainer }}
              breakpoint="lg"
              collapsedWidth="0"
            >
              <Menu
                mode="inline"
                selectedKeys={[currentPage]}
                onClick={({ key }) => setCurrentPage(key)}
                style={{ height: '100%', borderRight: 0 }}
                items={menuItems}
              />
            </Sider>
            <Layout style={{ padding: '0 24px 24px' }}>
              <Content
                style={{
                  padding: 24,
                  margin: 0,
                  minHeight: 280,
                  background: '#f8fafc',
                }}
              >
                {renderContent()}
              </Content>
              <Footer />
            </Layout>
          </Layout>
        </Layout>
      </ConfigProvider>
    </>
  );
};

export default CRMPortal;
