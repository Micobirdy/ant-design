import React from 'react';
import { Row, Col, Card, Statistic, Button, Table, Tag, Progress } from 'antd';
import {
  UserOutlined,
  RiseOutlined,
  DollarOutlined,
  CheckCircleOutlined,
  ArrowRightOutlined,
} from '@ant-design/icons';
import type { ColumnsType } from 'antd/es/table';

interface DashboardProps {
  onViewContacts: () => void;
}

interface RecentActivity {
  key: string;
  customer: string;
  action: string;
  status: string;
  date: string;
}

const Dashboard: React.FC<DashboardProps> = ({ onViewContacts }) => {
  const recentActivities: RecentActivity[] = [
    {
      key: '1',
      customer: 'Acme Corporation',
      action: 'Contract Signed',
      status: 'completed',
      date: '2024-01-15',
    },
    {
      key: '2',
      customer: 'TechStart Inc',
      action: 'Demo Scheduled',
      status: 'pending',
      date: '2024-01-14',
    },
    {
      key: '3',
      customer: 'Global Solutions',
      action: 'Proposal Sent',
      status: 'pending',
      date: '2024-01-13',
    },
    {
      key: '4',
      customer: 'Innovation Labs',
      action: 'Follow-up Call',
      status: 'completed',
      date: '2024-01-12',
    },
  ];

  const columns: ColumnsType<RecentActivity> = [
    {
      title: 'Customer',
      dataIndex: 'customer',
      key: 'customer',
    },
    {
      title: 'Action',
      dataIndex: 'action',
      key: 'action',
    },
    {
      title: 'Status',
      dataIndex: 'status',
      key: 'status',
      render: (status: string) => (
        <Tag color={status === 'completed' ? 'success' : 'processing'}>
          {status === 'completed' ? 'Completed' : 'Pending'}
        </Tag>
      ),
    },
    {
      title: 'Date',
      dataIndex: 'date',
      key: 'date',
    },
  ];

  return (
    <div>
      {/* Hero Banner */}
      <div className="crm-hero-banner">
        <h1 className="crm-hero-title">Good Morning, Admin! 👋</h1>
        <p className="crm-hero-subtitle">
          Here's what's happening with your business today
        </p>
      </div>

      {/* Statistics Cards */}
      <Row gutter={[16, 16]} style={{ marginBottom: 24 }}>
        <Col xs={24} sm={12} lg={6}>
          <Card className="crm-stat-card">
            <Statistic
              title="Total Customers"
              value={1248}
              prefix={<UserOutlined />}
              valueStyle={{ color: '#1e3a8a' }}
            />
            <div style={{ marginTop: 8, fontSize: 12, color: '#64748b' }}>
              <RiseOutlined style={{ color: '#10b981' }} /> 12% from last month
            </div>
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <Card className="crm-stat-card">
            <Statistic
              title="Active Deals"
              value={87}
              prefix={<DollarOutlined />}
              valueStyle={{ color: '#0ea5e9' }}
            />
            <div style={{ marginTop: 8, fontSize: 12, color: '#64748b' }}>
              23 deals closing this week
            </div>
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <Card className="crm-stat-card">
            <Statistic
              title="Revenue (MTD)"
              value={324500}
              prefix="$"
              valueStyle={{ color: '#10b981' }}
            />
            <div style={{ marginTop: 8, fontSize: 12, color: '#64748b' }}>
              <RiseOutlined style={{ color: '#10b981' }} /> 8% above target
            </div>
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <Card className="crm-stat-card">
            <Statistic
              title="Conversion Rate"
              value={28.5}
              suffix="%"
              prefix={<CheckCircleOutlined />}
              valueStyle={{ color: '#f59e0b' }}
            />
            <div style={{ marginTop: 8, fontSize: 12, color: '#64748b' }}>
              <RiseOutlined style={{ color: '#10b981' }} /> 3% improvement
            </div>
          </Card>
        </Col>
      </Row>

      {/* Sales Performance */}
      <Row gutter={[16, 16]} style={{ marginBottom: 24 }}>
        <Col xs={24} lg={16}>
          <Card
            title="Recent Activities"
            extra={
              <Button type="link" onClick={onViewContacts}>
                View All <ArrowRightOutlined />
              </Button>
            }
          >
            <Table
              columns={columns}
              dataSource={recentActivities}
              pagination={false}
              size="small"
            />
          </Card>
        </Col>
        <Col xs={24} lg={8}>
          <Card title="Sales Target Progress">
            <div style={{ marginBottom: 24 }}>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  marginBottom: 8,
                }}
              >
                <span>Monthly Goal</span>
                <span style={{ fontWeight: 'bold' }}>$400,000</span>
              </div>
              <Progress percent={81} strokeColor="#10b981" />
              <div style={{ marginTop: 8, fontSize: 12, color: '#64748b' }}>
                $324,500 of $400,000
              </div>
            </div>

            <div style={{ marginBottom: 24 }}>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  marginBottom: 8,
                }}
              >
                <span>Quarterly Goal</span>
                <span style={{ fontWeight: 'bold' }}>$1,200,000</span>
              </div>
              <Progress percent={67} strokeColor="#0ea5e9" />
              <div style={{ marginTop: 8, fontSize: 12, color: '#64748b' }}>
                $804,000 of $1,200,000
              </div>
            </div>

            <div>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  marginBottom: 8,
                }}
              >
                <span>Annual Goal</span>
                <span style={{ fontWeight: 'bold' }}>$5,000,000</span>
              </div>
              <Progress percent={45} strokeColor="#f59e0b" />
              <div style={{ marginTop: 8, fontSize: 12, color: '#64748b' }}>
                $2,250,000 of $5,000,000
              </div>
            </div>
          </Card>
        </Col>
      </Row>
    </div>
  );
};

export default Dashboard;
