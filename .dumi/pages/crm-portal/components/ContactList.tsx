import React, { useState } from 'react';
import {
  Card,
  Input,
  Table,
  Tag,
  Button,
  Space,
  Select,
  Row,
  Col,
  Avatar,
  Tooltip,
} from 'antd';
import {
  SearchOutlined,
  UserOutlined,
  FilterOutlined,
  MailOutlined,
  PhoneOutlined,
} from '@ant-design/icons';
import type { ColumnsType } from 'antd/es/table';

const { Search } = Input;
const { Option } = Select;

interface Contact {
  key: string;
  id: string;
  name: string;
  email: string;
  phone: string;
  company: string;
  status: 'active' | 'inactive' | 'lead';
  value: number;
  lastContact: string;
  industry: string;
}

interface ContactListProps {
  onCustomerSelect: (customerId: string) => void;
}

const ContactList: React.FC<ContactListProps> = ({ onCustomerSelect }) => {
  const [searchText, setSearchText] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [industryFilter, setIndustryFilter] = useState<string>('all');

  const allContacts: Contact[] = [
    {
      key: '1',
      id: '1',
      name: 'John Smith',
      email: 'john.smith@acme.com',
      phone: '+1 (555) 123-4567',
      company: 'Acme Corporation',
      status: 'active',
      value: 125000,
      lastContact: '2024-01-15',
      industry: 'Technology',
    },
    {
      key: '2',
      id: '2',
      name: 'Sarah Johnson',
      email: 'sarah.j@techstart.com',
      phone: '+1 (555) 234-5678',
      company: 'TechStart Inc',
      status: 'lead',
      value: 85000,
      lastContact: '2024-01-14',
      industry: 'Technology',
    },
    {
      key: '3',
      id: '3',
      name: 'Michael Chen',
      email: 'm.chen@global.com',
      phone: '+1 (555) 345-6789',
      company: 'Global Solutions',
      status: 'active',
      value: 200000,
      lastContact: '2024-01-13',
      industry: 'Finance',
    },
    {
      key: '4',
      id: '4',
      name: 'Emily Davis',
      email: 'emily.d@innovation.com',
      phone: '+1 (555) 456-7890',
      company: 'Innovation Labs',
      status: 'active',
      value: 150000,
      lastContact: '2024-01-12',
      industry: 'Healthcare',
    },
    {
      key: '5',
      id: '5',
      name: 'Robert Wilson',
      email: 'r.wilson@future.com',
      phone: '+1 (555) 567-8901',
      company: 'Future Enterprises',
      status: 'lead',
      value: 95000,
      lastContact: '2024-01-11',
      industry: 'Manufacturing',
    },
    {
      key: '6',
      id: '6',
      name: 'Jessica Martinez',
      email: 'j.martinez@nexus.com',
      phone: '+1 (555) 678-9012',
      company: 'Nexus Corp',
      status: 'inactive',
      value: 0,
      lastContact: '2023-12-20',
      industry: 'Retail',
    },
    {
      key: '7',
      id: '7',
      name: 'David Lee',
      email: 'd.lee@summit.com',
      phone: '+1 (555) 789-0123',
      company: 'Summit Solutions',
      status: 'active',
      value: 175000,
      lastContact: '2024-01-10',
      industry: 'Technology',
    },
    {
      key: '8',
      id: '8',
      name: 'Amanda Brown',
      email: 'a.brown@zenith.com',
      phone: '+1 (555) 890-1234',
      company: 'Zenith Industries',
      status: 'lead',
      value: 110000,
      lastContact: '2024-01-09',
      industry: 'Finance',
    },
  ];

  const filteredContacts = allContacts.filter((contact) => {
    const matchesSearch =
      contact.name.toLowerCase().includes(searchText.toLowerCase()) ||
      contact.company.toLowerCase().includes(searchText.toLowerCase()) ||
      contact.email.toLowerCase().includes(searchText.toLowerCase());

    const matchesStatus = statusFilter === 'all' || contact.status === statusFilter;
    const matchesIndustry = industryFilter === 'all' || contact.industry === industryFilter;

    return matchesSearch && matchesStatus && matchesIndustry;
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active':
        return 'success';
      case 'lead':
        return 'processing';
      case 'inactive':
        return 'default';
      default:
        return 'default';
    }
  };

  const columns: ColumnsType<Contact> = [
    {
      title: 'Contact',
      dataIndex: 'name',
      key: 'name',
      render: (name: string, record: Contact) => (
        <Space>
          <Avatar icon={<UserOutlined />} style={{ backgroundColor: '#1e3a8a' }} />
          <div>
            <div style={{ fontWeight: 500 }}>{name}</div>
            <div style={{ fontSize: 12, color: '#64748b' }}>{record.company}</div>
          </div>
        </Space>
      ),
    },
    {
      title: 'Contact Info',
      key: 'contact',
      render: (_, record: Contact) => (
        <Space direction="vertical" size={0}>
          <Tooltip title="Email">
            <Space size={4}>
              <MailOutlined style={{ color: '#64748b', fontSize: 12 }} />
              <span style={{ fontSize: 12 }}>{record.email}</span>
            </Space>
          </Tooltip>
          <Tooltip title="Phone">
            <Space size={4}>
              <PhoneOutlined style={{ color: '#64748b', fontSize: 12 }} />
              <span style={{ fontSize: 12 }}>{record.phone}</span>
            </Space>
          </Tooltip>
        </Space>
      ),
    },
    {
      title: 'Industry',
      dataIndex: 'industry',
      key: 'industry',
      render: (industry: string) => <Tag>{industry}</Tag>,
    },
    {
      title: 'Status',
      dataIndex: 'status',
      key: 'status',
      render: (status: string) => (
        <Tag color={getStatusColor(status)}>{status.toUpperCase()}</Tag>
      ),
    },
    {
      title: 'Deal Value',
      dataIndex: 'value',
      key: 'value',
      render: (value: number) => (
        <span style={{ fontWeight: 500 }}>
          ${value.toLocaleString()}
        </span>
      ),
      sorter: (a: Contact, b: Contact) => a.value - b.value,
    },
    {
      title: 'Last Contact',
      dataIndex: 'lastContact',
      key: 'lastContact',
      sorter: (a: Contact, b: Contact) =>
        new Date(a.lastContact).getTime() - new Date(b.lastContact).getTime(),
    },
    {
      title: 'Action',
      key: 'action',
      render: (_, record: Contact) => (
        <Button type="primary" size="small" onClick={() => onCustomerSelect(record.id)}>
          View Profile
        </Button>
      ),
    },
  ];

  return (
    <div>
      <h2 style={{ marginBottom: 24, fontSize: 24, fontWeight: 600 }}>Contact Management</h2>

      {/* Search and Filters */}
      <Card className="crm-filter-section">
        <Row gutter={[16, 16]}>
          <Col xs={24} md={12}>
            <Search
              placeholder="Search by name, company, or email..."
              allowClear
              size="large"
              prefix={<SearchOutlined />}
              onChange={(e) => setSearchText(e.target.value)}
              className="crm-search-bar"
            />
          </Col>
          <Col xs={12} md={6}>
            <Select
              placeholder="Filter by Status"
              size="large"
              style={{ width: '100%' }}
              value={statusFilter}
              onChange={setStatusFilter}
              suffixIcon={<FilterOutlined />}
            >
              <Option value="all">All Statuses</Option>
              <Option value="active">Active</Option>
              <Option value="lead">Lead</Option>
              <Option value="inactive">Inactive</Option>
            </Select>
          </Col>
          <Col xs={12} md={6}>
            <Select
              placeholder="Filter by Industry"
              size="large"
              style={{ width: '100%' }}
              value={industryFilter}
              onChange={setIndustryFilter}
              suffixIcon={<FilterOutlined />}
            >
              <Option value="all">All Industries</Option>
              <Option value="Technology">Technology</Option>
              <Option value="Finance">Finance</Option>
              <Option value="Healthcare">Healthcare</Option>
              <Option value="Manufacturing">Manufacturing</Option>
              <Option value="Retail">Retail</Option>
            </Select>
          </Col>
        </Row>
      </Card>

      {/* Contact Table */}
      <Card style={{ marginTop: 16 }}>
        <Table
          columns={columns}
          dataSource={filteredContacts}
          pagination={{
            pageSize: 10,
            showSizeChanger: true,
            showTotal: (total) => `Total ${total} contacts`,
          }}
        />
      </Card>
    </div>
  );
};

export default ContactList;
