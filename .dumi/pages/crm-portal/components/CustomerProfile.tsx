import React, { useState } from 'react';
import {
  Card,
  Row,
  Col,
  Avatar,
  Descriptions,
  Timeline,
  Button,
  Input,
  List,
  Tag,
  Space,
  Divider,
  message,
} from 'antd';
import {
  UserOutlined,
  MailOutlined,
  PhoneOutlined,
  EnvironmentOutlined,
  DollarOutlined,
  ArrowLeftOutlined,
  PlusOutlined,
  CalendarOutlined,
  FileTextOutlined,
} from '@ant-design/icons';

const { TextArea } = Input;

interface Note {
  id: string;
  content: string;
  timestamp: string;
  author: string;
}

interface CustomerProfileProps {
  customerId: string | null;
  onBack: () => void;
}

const CustomerProfile: React.FC<CustomerProfileProps> = ({ customerId, onBack }) => {
  const [notes, setNotes] = useState<Note[]>([
    {
      id: '1',
      content: 'Initial meeting went well. Customer interested in enterprise plan.',
      timestamp: '2024-01-15 10:30 AM',
      author: 'Admin',
    },
    {
      id: '2',
      content: 'Sent proposal for annual contract. Follow up scheduled for next week.',
      timestamp: '2024-01-10 02:15 PM',
      author: 'Admin',
    },
    {
      id: '3',
      content: 'Customer requested additional features. Updated proposal sent.',
      timestamp: '2024-01-05 11:45 AM',
      author: 'Admin',
    },
  ]);
  const [newNote, setNewNote] = useState('');

  // Mock customer data
  const customerData = {
    1: {
      name: 'John Smith',
      email: 'john.smith@acme.com',
      phone: '+1 (555) 123-4567',
      company: 'Acme Corporation',
      position: 'CEO',
      location: 'San Francisco, CA',
      industry: 'Technology',
      status: 'Active',
      dealValue: 125000,
      joinDate: '2023-06-15',
    },
    // Add more customer data as needed
  };

  const customer = customerData[customerId as keyof typeof customerData] || customerData['1'];

  const handleAddNote = () => {
    if (!newNote.trim()) {
      message.warning('Please enter a note');
      return;
    }

    const note: Note = {
      id: Date.now().toString(),
      content: newNote,
      timestamp: new Date().toLocaleString('en-US', {
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
        hour: '2-digit',
        minute: '2-digit',
      }),
      author: 'Admin',
    };

    setNotes([note, ...notes]);
    setNewNote('');
    message.success('Note added successfully');
  };

  const activities = [
    {
      color: 'green',
      children: (
        <>
          <p style={{ margin: 0, fontWeight: 500 }}>Contract Signed</p>
          <p style={{ margin: 0, fontSize: 12, color: '#64748b' }}>January 15, 2024</p>
        </>
      ),
    },
    {
      color: 'blue',
      children: (
        <>
          <p style={{ margin: 0, fontWeight: 500 }}>Proposal Sent</p>
          <p style={{ margin: 0, fontSize: 12, color: '#64748b' }}>January 10, 2024</p>
        </>
      ),
    },
    {
      color: 'blue',
      children: (
        <>
          <p style={{ margin: 0, fontWeight: 500 }}>Demo Completed</p>
          <p style={{ margin: 0, fontSize: 12, color: '#64748b' }}>January 5, 2024</p>
        </>
      ),
    },
    {
      color: 'gray',
      children: (
        <>
          <p style={{ margin: 0, fontWeight: 500 }}>Initial Contact</p>
          <p style={{ margin: 0, fontSize: 12, color: '#64748b' }}>December 20, 2023</p>
        </>
      ),
    },
  ];

  return (
    <div>
      <Button
        icon={<ArrowLeftOutlined />}
        onClick={onBack}
        style={{ marginBottom: 16 }}
        type="link"
      >
        Back to Contacts
      </Button>

      {/* Customer Header */}
      <Card className="crm-profile-header">
        <Row gutter={[24, 24]}>
          <Col>
            <Avatar size={96} icon={<UserOutlined />} style={{ backgroundColor: '#1e3a8a' }} />
          </Col>
          <Col flex="auto">
            <h2 style={{ margin: 0, fontSize: 24, fontWeight: 600 }}>{customer.name}</h2>
            <p style={{ margin: '4px 0', fontSize: 16, color: '#64748b' }}>
              {customer.position} at {customer.company}
            </p>
            <Space size={16} style={{ marginTop: 8 }}>
              <Tag color="success">{customer.status}</Tag>
              <Tag>{customer.industry}</Tag>
            </Space>
          </Col>
          <Col>
            <Space direction="vertical" align="end">
              <div style={{ fontSize: 12, color: '#64748b' }}>Deal Value</div>
              <div style={{ fontSize: 24, fontWeight: 600, color: '#10b981' }}>
                ${customer.dealValue.toLocaleString()}
              </div>
            </Space>
          </Col>
        </Row>
      </Card>

      <Row gutter={[16, 16]} style={{ marginTop: 24 }}>
        {/* Left Column */}
        <Col xs={24} lg={16}>
          {/* Contact Information */}
          <Card title="Contact Information" style={{ marginBottom: 16 }}>
            <Descriptions column={1}>
              <Descriptions.Item
                label={
                  <Space>
                    <MailOutlined />
                    Email
                  </Space>
                }
              >
                <a href={`mailto:${customer.email}`}>{customer.email}</a>
              </Descriptions.Item>
              <Descriptions.Item
                label={
                  <Space>
                    <PhoneOutlined />
                    Phone
                  </Space>
                }
              >
                <a href={`tel:${customer.phone}`}>{customer.phone}</a>
              </Descriptions.Item>
              <Descriptions.Item
                label={
                  <Space>
                    <EnvironmentOutlined />
                    Location
                  </Space>
                }
              >
                {customer.location}
              </Descriptions.Item>
              <Descriptions.Item
                label={
                  <Space>
                    <CalendarOutlined />
                    Customer Since
                  </Space>
                }
              >
                {customer.joinDate}
              </Descriptions.Item>
            </Descriptions>
          </Card>

          {/* Notes Section */}
          <Card
            title={
              <Space>
                <FileTextOutlined />
                Notes & Comments
              </Space>
            }
          >
            <Space direction="vertical" style={{ width: '100%' }} size="large">
              <div>
                <TextArea
                  rows={4}
                  placeholder="Add a note about this customer..."
                  value={newNote}
                  onChange={(e) => setNewNote(e.target.value)}
                  style={{ marginBottom: 8 }}
                />
                <Button type="primary" icon={<PlusOutlined />} onClick={handleAddNote}>
                  Add Note
                </Button>
              </div>

              <Divider style={{ margin: 0 }} />

              <List
                dataSource={notes}
                renderItem={(note) => (
                  <List.Item style={{ padding: '12px 0' }}>
                    <List.Item.Meta
                      avatar={
                        <Avatar
                          style={{ backgroundColor: '#0ea5e9' }}
                          icon={<UserOutlined />}
                        />
                      }
                      title={
                        <Space>
                          <span style={{ fontWeight: 500 }}>{note.author}</span>
                          <span style={{ fontSize: 12, color: '#64748b' }}>
                            {note.timestamp}
                          </span>
                        </Space>
                      }
                      description={note.content}
                    />
                  </List.Item>
                )}
              />
            </Space>
          </Card>
        </Col>

        {/* Right Column */}
        <Col xs={24} lg={8}>
          {/* Activity Timeline */}
          <Card title="Activity Timeline" className="crm-activity-timeline">
            <Timeline items={activities} />
          </Card>

          {/* Quick Actions */}
          <Card title="Quick Actions" style={{ marginTop: 16 }}>
            <Space direction="vertical" style={{ width: '100%' }}>
              <Button block icon={<MailOutlined />}>
                Send Email
              </Button>
              <Button block icon={<PhoneOutlined />}>
                Schedule Call
              </Button>
              <Button block icon={<DollarOutlined />}>
                Create Deal
              </Button>
              <Button block icon={<CalendarOutlined />}>
                Add Event
              </Button>
            </Space>
          </Card>
        </Col>
      </Row>
    </div>
  );
};

export default CustomerProfile;
