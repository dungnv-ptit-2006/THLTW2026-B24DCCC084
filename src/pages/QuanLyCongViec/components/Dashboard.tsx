import React from 'react';
import { Card, Row, Col, Statistic, Table, Tag } from 'antd';
import {
  CheckCircleOutlined,
  ClockCircleOutlined,
  ExceptionOutlined,
  FileDoneOutlined,
} from '@ant-design/icons';
import { Task, priorityConfig, TaskStatus } from '../components/types';

interface Props {
  tasks: Task[];
}

const Dashboard: React.FC<Props> = ({ tasks }) => {
  const now = new Date();
  const today = now.toISOString().split('T')[0];

  const totalTasks = tasks.length;
  const completedTasks = tasks.filter(t => t.status === 'done').length;
  const inProgressTasks = tasks.filter(t => t.status === 'in-progress').length;
  const todoTasks = tasks.filter(t => t.status === 'todo').length;

  const overdueTasks = tasks.filter(t => {
    if (t.status === 'done') return false;
    return t.deadline < today;
  }).length;

  const inProgressOverdue = tasks.filter(t => {
    if (t.status !== 'in-progress') return false;
    return t.deadline < today;
  }).length;

  const todoOverdue = tasks.filter(t => {
    if (t.status !== 'todo') return false;
    return t.deadline < today;
  }).length;

  const getPriorityTag = (priority: string) => {
    const config = priorityConfig[priority as keyof typeof priorityConfig];
    return <Tag color={config.color}>{config.label}</Tag>;
  };

  const getStatusTag = (status: TaskStatus) => {
    const config = {
      todo: { label: 'Cần làm', color: 'blue' },
      'in-progress': { label: 'Đang làm', color: 'orange' },
      done: { label: 'Hoàn thành', color: 'green' },
    };
    return <Tag color={config[status].color}>{config[status].label}</Tag>;
  };

  const recentTasks = [...tasks]
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
    .slice(0, 5);

  const columns = [
    {
      title: 'Tên task',
      dataIndex: 'title',
      key: 'title',
    },
    {
      title: 'Deadline',
      dataIndex: 'deadline',
      key: 'deadline',
      render: (deadline: string) => {
        const isOverdue = deadline < today;
        return (
          <span style={{ color: isOverdue ? '#ff4d4f' : undefined }}>
            {deadline}
            {isOverdue && <Tag color="red" style={{ marginLeft: 8 }}>Quá hạn</Tag>}
          </span>
        );
      },
    },
    {
      title: 'Ưu tiên',
      dataIndex: 'priority',
      key: 'priority',
      render: (priority: string) => getPriorityTag(priority),
    },
    {
      title: 'Trạng thái',
      dataIndex: 'status',
      key: 'status',
      render: (status: TaskStatus) => getStatusTag(status),
    },
  ];

  return (
    <div>
      <Row gutter={[16, 16]}>
        <Col xs={24} sm={12} lg={6}>
          <Card>
            <Statistic
              title="Tổng số task"
              value={totalTasks}
              prefix={<FileDoneOutlined />}
              valueStyle={{ color: '#1890ff' }}
            />
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <Card>
            <Statistic
              title="Hoàn thành"
              value={completedTasks}
              prefix={<CheckCircleOutlined />}
              valueStyle={{ color: '#52c41a' }}
              suffix={`/ ${totalTasks}`}
            />
            <div style={{ marginTop: 8 }}>
              Tỉ lệ: {totalTasks ? ((completedTasks / totalTasks) * 100).toFixed(1) : 0}%
            </div>
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <Card>
            <Statistic
              title="Đang làm"
              value={inProgressTasks}
              prefix={<ClockCircleOutlined />}
              valueStyle={{ color: '#faad14' }}
            />
            {inProgressOverdue > 0 && (
              <div style={{ marginTop: 8, color: '#ff4d4f' }}>
                {inProgressOverdue} task quá hạn
              </div>
            )}
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <Card>
            <Statistic
              title="Quá hạn"
              value={overdueTasks}
              prefix={<ExceptionOutlined />}
              valueStyle={{ color: '#ff4d4f' }}
            />
            <div style={{ marginTop: 8 }}>
              Cần làm: {todoOverdue} | Đang làm: {inProgressOverdue}
            </div>
          </Card>
        </Col>
      </Row>

      <Card title="Task mới nhất" style={{ marginTop: 24 }}>
        <Table
          dataSource={recentTasks}
          columns={columns}
          rowKey="id"
          pagination={false}
          size="small"
        />
      </Card>

      <Row gutter={[16, 16]} style={{ marginTop: 24 }}>
        <Col xs={24} md={8}>
          <Card title="Thống kê theo trạng thái">
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <div>
                <span style={{ display: 'inline-block', width: 100 }}>Cần làm:</span>
                <strong>{todoTasks}</strong> task
              </div>
              <div>
                <span style={{ display: 'inline-block', width: 100 }}>Đang làm:</span>
                <strong>{inProgressTasks}</strong> task
              </div>
              <div>
                <span style={{ display: 'inline-block', width: 100 }}>Hoàn thành:</span>
                <strong>{completedTasks}</strong> task
              </div>
            </div>
          </Card>
        </Col>
        <Col xs={24} md={8}>
          <Card title="Thống kê theo độ ưu tiên">
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <div>
                <span style={{ display: 'inline-block', width: 100 }}>Cao:</span>
                <strong>{tasks.filter(t => t.priority === 'high').length}</strong> task
              </div>
              <div>
                <span style={{ display: 'inline-block', width: 100 }}>Trung bình:</span>
                <strong>{tasks.filter(t => t.priority === 'medium').length}</strong> task
              </div>
              <div>
                <span style={{ display: 'inline-block', width: 100 }}>Thấp:</span>
                <strong>{tasks.filter(t => t.priority === 'low').length}</strong> task
              </div>
            </div>
          </Card>
        </Col>
        <Col xs={24} md={8}>
          <Card title="Tiến độ hoàn thành">
            <div
              style={{
                height: 20,
                background: '#f0f0f0',
                borderRadius: 10,
                overflow: 'hidden',
                marginBottom: 8,
              }}
            >
              <div
                style={{
                  width: `${totalTasks ? (completedTasks / totalTasks) * 100 : 0}%`,
                  height: '100%',
                  background: '#52c41a',
                  transition: 'width 0.3s',
                }}
              />
            </div>
            <div style={{ textAlign: 'center' }}>
              {totalTasks ? ((completedTasks / totalTasks) * 100).toFixed(1) : 0}% hoàn thành
            </div>
          </Card>
        </Col>
      </Row>
    </div>
  );
};

export default Dashboard;