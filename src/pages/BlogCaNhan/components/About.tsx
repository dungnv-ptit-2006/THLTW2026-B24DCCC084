import React from 'react';
import { Card, Avatar, Row, Col, Tag, Button, Divider, Timeline } from 'antd';
import { GithubOutlined, LinkedinOutlined, MailOutlined, FacebookOutlined, CodeOutlined, CoffeeOutlined } from '@ant-design/icons';

const About: React.FC = () => {
  return (
    <div style={{ maxWidth: 1000, margin: '0 auto', padding: '24px' }}>
      <Card>
        <Row gutter={[32, 32]} align="middle">
          <Col xs={24} md={8} style={{ textAlign: 'center' }}>
            <Avatar
              size={200}
              src="https://www.pinterest.com/nightsilverz8/%E1%BA%A3nh-anime-boy/"
              style={{ border: '4px solid #1890ff' }}
            />
            <div style={{ marginTop: 16 }}>
              <Button type="primary" shape="circle" icon={<GithubOutlined />} style={{ margin: 4 }} />
              <Button shape="circle" icon={<LinkedinOutlined />} style={{ margin: 4 }} />
              <Button shape="circle" icon={<FacebookOutlined />} style={{ margin: 4 }} />
              <Button shape="circle" icon={<MailOutlined />} style={{ margin: 4 }} />
            </div>
          </Col>
          <Col xs={24} md={16}>
            <h1 style={{ fontSize: 32, marginBottom: 8 }}>Nguyễn Viết Dũng</h1>
            <Tag color="blue">Fullstack Developer</Tag>
            <Tag color="green">React Specialist</Tag>
            <Tag color="orange">Tech Blogger</Tag>
            
            <Divider />
            
            <p style={{ fontSize: 16, lineHeight: 1.8 }}>
              Xin chào! Tôi là một nhà phát triển phần mềm với hơn 5 năm kinh nghiệm 
              trong lĩnh vực phát triển web. Tôi đam mê viết code, chia sẻ kiến thức 
              và xây dựng những sản phẩm có giá trị cho cộng đồng.
            </p>
            
            <Divider orientation="left">Kỹ năng</Divider>
            <div>
              <Tag color="red">React/Next.js</Tag>
              <Tag color="cyan">TypeScript</Tag>
              <Tag color="green">Node.js</Tag>
              <Tag color="purple">Python</Tag>
              <Tag color="orange">Docker</Tag>
              <Tag color="blue">GraphQL</Tag>
            </div>
            
            <Divider orientation="left">Hành trình</Divider>
            <Timeline>
              <Timeline.Item dot={<CodeOutlined />}>
                <strong>2024 - Hiện tại</strong><br />
                Senior Frontend Developer tại Công ty VNPT
              </Timeline.Item>
              <Timeline.Item dot={<CoffeeOutlined />}>
                <strong>2021 - 2024</strong><br />
                Fullstack Developer tại Công ty VNPT
              </Timeline.Item>
              <Timeline.Item>
                <strong>2019 - 2021</strong><br />
                Freelance Web Developer
              </Timeline.Item>
            </Timeline>
          </Col>
        </Row>
      </Card>
    </div>
  );
};

export default About;