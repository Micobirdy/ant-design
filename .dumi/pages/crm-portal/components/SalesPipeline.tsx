import React, { useState } from 'react';
import { Row, Col, Card, Tag, Avatar, Space, Statistic, Badge } from 'antd';
import {
  UserOutlined,
  DollarOutlined,
  ClockCircleOutlined,
  TrophyOutlined,
} from '@ant-design/icons';

interface Deal {
  id: string;
  title: string;
  company: string;
  contact: string;
  value: number;
  probability: number;
  lastActivity: string;
}

interface Column {
  id: string;
  title: string;
  color: string;
  deals: Deal[];
}

const SalesPipeline: React.FC = () => {
  const [columns] = useState<Column[]>([
    {
      id: 'lead',
      title: 'Lead',
      color: '#94a3b8',
      deals: [
        {
          id: 'l1',
          title: 'Enterprise License',
          company: 'Future Enterprises',
          contact: 'Robert Wilson',
          value: 95000,
          probability: 20,
          lastActivity: '2 days ago',
        },
        {
          id: 'l2',
          title: 'Platform Integration',
          company: 'Zenith Industries',
          contact: 'Amanda Brown',
          value: 110000,
          probability: 15,
          lastActivity: '3 days ago',
        },
      ],
    },
    {
      id: 'qualified',
      title: 'Qualified',
      color: '#0ea5e9',
      deals: [
        {
          id: 'q1',
          title: 'Cloud Migration',
          company: 'TechStart Inc',
          contact: 'Sarah Johnson',
          value: 85000,
          probability: 40,
          lastActivity: '1 day ago',
        },
        {
          id: 'q2',
          title: 'Security Audit',
          company: 'Summit Solutions',
          contact: 'David Lee',
          value: 175000,
          probability: 45,
          lastActivity: '4 hours ago',
        },
      ],
    },
    {
      id: 'proposal',
      title: 'Proposal',
      color: '#f59e0b',
      deals: [
        {
          id: 'p1',
          title: 'Annual Contract',
          company: 'Acme Corporation',
          contact: 'John Smith',
          value: 125000,
          probability: 70,
          lastActivity: '5 hours ago',
        },
        {
          id: 'p2',
          title: 'System Upgrade',
          company: 'Global Solutions',
          contact: 'Michael Chen',
          value: 200000,
          probability: 65,
          lastActivity: '1 day ago',
        },
      ],
    },
    {
      id: 'negotiation',
      title: 'Negotiation',
      color: '#8b5cf6',
      deals: [
        {
          id: 'n1',
          title: 'Premium Support',
          company: 'Innovation Labs',
          contact: 'Emily Davis',
          value: 150000,
          probability: 85,
          lastActivity: '2 hours ago',
        },
      ],
    },
    {
      id: 'closed',
      title: 'Closed Won',
      color: '#10b981',
      deals: [
        {
          id: 'c1',
          title: 'Multi-year Agreement',
          company: 'Tech Giants Inc',
          contact: 'James Anderson',
          value: 450000,
          probability: 100,
          lastActivity: 'Today',
        },
      ],
    },
  ]);

  const getTotalValue = (deals: Deal[]) => {
    return deals.reduce((sum, deal) => sum + deal.value, 0);
  };

  const getWeightedValue = (deals: Deal[]) => {
    return deals.reduce((sum, deal) => sum + (deal.value * deal.probability) / 100, 0);
  };

  const totalPipelineValue = columns.reduce(
    (sum, col) => sum + getTotalValue(col.deals),
    0,
  );
  const totalWeightedValue = columns.reduce(
    (sum, col) => sum + getWeightedValue(col.deals),
    0,
  );

  return (
    <div>
      <h2 style={{ marginBottom: 16, fontSize: 24, fontWeight: 600 }}>Sales Pipeline</h2>

      {/* Pipeline Statistics */}
      <Row gutter={[16, 16]} style={{ marginBottom: 24 }}>
        <Col xs={12} sm={6}>
          <Card size="small">
            <Statistic
              title="Total Deals"
              value={columns.reduce((sum, col) => sum + col.deals.length, 0)}
              prefix={<TrophyOutlined />}
              valueStyle={{ fontSize: 20 }}
            />
          </Card>
        </Col>
        <Col xs={12} sm={6}>
          <Card size="small">
            <Statistic
              title="Pipeline Value"
              value={totalPipelineValue}
              prefix="$"
              valueStyle={{ fontSize: 20, color: '#1e3a8a' }}
            />
          </Card>
        </Col>
        <Col xs={12} sm={6}>
          <Card size="small">
            <Statistic
              title="Weighted Value"
              value={Math.round(totalWeightedValue)}
              prefix="$"
              valueStyle={{ fontSize: 20, color: '#0ea5e9' }}
            />
          </Card>
        </Col>
        <Col xs={12} sm={6}>
          <Card size="small">
            <Statistic
              title="Avg Deal Size"
              value={Math.round(
                totalPipelineValue / columns.reduce((sum, col) => sum + col.deals.length, 0),
              )}
              prefix="$"
              valueStyle={{ fontSize: 20, color: '#10b981' }}
            />
          </Card>
        </Col>
      </Row>

      {/* Kanban Board */}
      <div style={{ overflowX: 'auto', paddingBottom: 16 }}>
        <Row gutter={16} wrap={false} style={{ minWidth: 1200 }}>
          {columns.map((column) => (
            <Col key={column.id} flex="1" style={{ minWidth: 240 }}>
              <div className="crm-kanban-column">
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    marginBottom: 16,
                  }}
                >
                  <Space>
                    <Badge color={column.color} />
                    <span style={{ fontWeight: 600, fontSize: 14 }}>{column.title}</span>
                  </Space>
                  <Tag>{column.deals.length}</Tag>
                </div>

                <div style={{ marginBottom: 12, fontSize: 12, color: '#64748b' }}>
                  Total: ${getTotalValue(column.deals).toLocaleString()}
                </div>

                <Space direction="vertical" style={{ width: '100%' }} size={12}>
                  {column.deals.map((deal) => (
                    <div key={deal.id} className="crm-kanban-card">
                      <div style={{ marginBottom: 8 }}>
                        <div style={{ fontWeight: 600, fontSize: 14, marginBottom: 4 }}>
                          {deal.title}
                        </div>
                        <div style={{ fontSize: 12, color: '#64748b' }}>{deal.company}</div>
                      </div>

                      <div style={{ marginBottom: 8 }}>
                        <Space size={4}>
                          <Avatar
                            size="small"
                            icon={<UserOutlined />}
                            style={{ backgroundColor: '#1e3a8a', width: 20, height: 20 }}
                          />
                          <span style={{ fontSize: 12 }}>{deal.contact}</span>
                        </Space>
                      </div>

                      <div
                        style={{
                          display: 'flex',
                          justifyContent: 'space-between',
                          alignItems: 'center',
                          marginTop: 12,
                          paddingTop: 12,
                          borderTop: '1px solid #e2e8f0',
                        }}
                      >
                        <Space size={4}>
                          <DollarOutlined style={{ fontSize: 12, color: '#10b981' }} />
                          <span style={{ fontWeight: 600, fontSize: 13 }}>
                            ${deal.value.toLocaleString()}
                          </span>
                        </Space>
                        <Tag color={column.color} style={{ margin: 0 }}>
                          {deal.probability}%
                        </Tag>
                      </div>

                      <div style={{ marginTop: 8, fontSize: 11, color: '#94a3b8' }}>
                        <ClockCircleOutlined style={{ marginRight: 4 }} />
                        {deal.lastActivity}
                      </div>
                    </div>
                  ))}
                </Space>

                {column.deals.length === 0 && (
                  <div
                    style={{
                      textAlign: 'center',
                      padding: 24,
                      color: '#94a3b8',
                      fontSize: 12,
                    }}
                  >
                    No deals in this stage
                  </div>
                )}
              </div>
            </Col>
          ))}
        </Row>
      </div>

      {/* Pipeline Insights */}
      <Row gutter={[16, 16]} style={{ marginTop: 24 }}>
        <Col span={24}>
          <Card title="Pipeline Insights">
            <Row gutter={[16, 16]}>
              <Col xs={24} sm={12} md={6}>
                <div style={{ textAlign: 'center' }}>
                  <div style={{ fontSize: 12, color: '#64748b', marginBottom: 4 }}>
                    Average Deal Cycle
                  </div>
                  <div style={{ fontSize: 20, fontWeight: 600, color: '#1e3a8a' }}>
                    32 days
                  </div>
                </div>
              </Col>
              <Col xs={24} sm={12} md={6}>
                <div style={{ textAlign: 'center' }}>
                  <div style={{ fontSize: 12, color: '#64748b', marginBottom: 4 }}>
                    Win Rate
                  </div>
                  <div style={{ fontSize: 20, fontWeight: 600, color: '#10b981' }}>
                    42%
                  </div>
                </div>
              </Col>
              <Col xs={24} sm={12} md={6}>
                <div style={{ textAlign: 'center' }}>
                  <div style={{ fontSize: 12, color: '#64748b', marginBottom: 4 }}>
                    Deals Closing This Month
                  </div>
                  <div style={{ fontSize: 20, fontWeight: 600, color: '#f59e0b' }}>
                    8
                  </div>
                </div>
              </Col>
              <Col xs={24} sm={12} md={6}>
                <div style={{ textAlign: 'center' }}>
                  <div style={{ fontSize: 12, color: '#64748b', marginBottom: 4 }}>
                    Expected Revenue
                  </div>
                  <div style={{ fontSize: 20, fontWeight: 600, color: '#0ea5e9' }}>
                    $1.2M
                  </div>
                </div>
              </Col>
            </Row>
          </Card>
        </Col>
      </Row>
    </div>
  );
};

export default SalesPipeline;
