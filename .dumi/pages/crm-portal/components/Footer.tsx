import React from 'react';
import { Row, Col, Space, Divider } from 'antd';
import {
  MailOutlined,
  PhoneOutlined,
  EnvironmentOutlined,
  GithubOutlined,
  TwitterOutlined,
  LinkedinOutlined,
} from '@ant-design/icons';

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <div className="crm-footer">
      <Row gutter={[32, 32]}>
        <Col xs={24} sm={12} md={6}>
          <h3 style={{ color: 'white', marginBottom: 16, fontSize: 16 }}>ClientSphere</h3>
          <p style={{ color: '#94a3b8', fontSize: 14 }}>
            Empowering businesses with intelligent CRM solutions for better customer relationships
            and sales growth.
          </p>
        </Col>

        <Col xs={12} sm={12} md={6}>
          <h4 style={{ color: 'white', marginBottom: 16, fontSize: 14 }}>Quick Links</h4>
          <Space direction="vertical" size={8}>
            <a href="#dashboard">Dashboard</a>
            <a href="#contacts">Contacts</a>
            <a href="#pipeline">Sales Pipeline</a>
            <a href="#reports">Reports</a>
            <a href="#settings">Settings</a>
          </Space>
        </Col>

        <Col xs={12} sm={12} md={6}>
          <h4 style={{ color: 'white', marginBottom: 16, fontSize: 14 }}>Resources</h4>
          <Space direction="vertical" size={8}>
            <a href="#documentation">Documentation</a>
            <a href="#api">API Reference</a>
            <a href="#help">Help Center</a>
            <a href="#tutorials">Tutorials</a>
            <a href="#blog">Blog</a>
          </Space>
        </Col>

        <Col xs={24} sm={12} md={6}>
          <h4 style={{ color: 'white', marginBottom: 16, fontSize: 14 }}>Contact Support</h4>
          <Space direction="vertical" size={12}>
            <Space>
              <MailOutlined style={{ color: '#0ea5e9' }} />
              <a href="mailto:support@clientsphere.com">support@clientsphere.com</a>
            </Space>
            <Space>
              <PhoneOutlined style={{ color: '#0ea5e9' }} />
              <a href="tel:+18005551234">+1 (800) 555-1234</a>
            </Space>
            <Space>
              <EnvironmentOutlined style={{ color: '#0ea5e9' }} />
              <span style={{ color: '#94a3b8', fontSize: 14 }}>
                San Francisco, CA
              </span>
            </Space>
          </Space>
        </Col>
      </Row>

      <Divider style={{ borderColor: '#334155', margin: '32px 0 24px' }} />

      <Row justify="space-between" align="middle">
        <Col xs={24} sm={12} style={{ textAlign: 'center', marginBottom: 16 }}>
          <Space size={16}>
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              style={{ fontSize: 18 }}
            >
              <GithubOutlined />
            </a>
            <a
              href="https://twitter.com"
              target="_blank"
              rel="noopener noreferrer"
              style={{ fontSize: 18 }}
            >
              <TwitterOutlined />
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              style={{ fontSize: 18 }}
            >
              <LinkedinOutlined />
            </a>
          </Space>
        </Col>
        <Col xs={24} sm={12} style={{ textAlign: 'center' }}>
          <p style={{ color: '#94a3b8', margin: 0, fontSize: 14 }}>
            © {currentYear} ClientSphere. All rights reserved. Built with{' '}
            <a
              href="https://ant.design"
              target="_blank"
              rel="noopener noreferrer"
              style={{ color: '#0ea5e9' }}
            >
              Ant Design
            </a>
          </p>
        </Col>
      </Row>
    </div>
  );
};

export default Footer;
