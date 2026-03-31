import React from 'react';
import { Card, Row, Col, Statistic, Table, Tag, Progress, Empty } from 'antd';
import {
  TeamOutlined, FileTextOutlined, CheckCircleOutlined,
  CloseCircleOutlined, ClockCircleOutlined, TrophyOutlined
} from '@ant-design/icons';
import { Column } from '@ant-design/plots';
import { Club, Application, Member } from '../component/types';

interface Props {
  clubs: Club[];
  applications: Application[];
  members: Member[];
}

const StatisticsReport: React.FC<Props> = ({ clubs, applications, members }) => {
  // Thống kê số lượng
  const pendingCount = applications.filter(a => a.trangThai === 'pending').length;
  const approvedCount = applications.filter(a => a.trangThai === 'approved').length;
  const rejectedCount = applications.filter(a => a.trangThai === 'rejected').length;

  // Thống kê theo CLB
  const statsByClub = clubs.map(club => {
    const clubApps = applications.filter(a => a.clubId === club.id);
    const clubMembers = members.filter(m => m.clubId === club.id);

    return {
      id: club.id,
      tenClub: club.tenClub,
      pending: clubApps.filter(a => a.trangThai === 'pending').length,
      approved: clubApps.filter(a => a.trangThai === 'approved').length,
      rejected: clubApps.filter(a => a.trangThai === 'rejected').length,
      totalMembers: clubMembers.length,
      totalApplications: clubApps.length,
      conversionRate: clubApps.length > 0
        ? (clubMembers.length / clubApps.length) * 100
        : 0
    };
  });

 
  const chartData = statsByClub.flatMap(club => [
    { club: club.tenClub, status: 'Chờ duyệt', value: club.pending },
    { club: club.tenClub, status: 'Đã duyệt', value: club.approved },
    { club: club.tenClub, status: 'Từ chối', value: club.rejected },
  ]);

  const config = {
    data: chartData,
    xField: 'club',
    yField: 'value',
    seriesField: 'status',
    isGroup: true,
    columnStyle: {
      radius: [4, 4, 0, 0],
    },
    color: ({ status }: { status: string }) => {
      if (status === 'Chờ duyệt') return '#faad14';
      if (status === 'Đã duyệt') return '#52c41a';
      return '#ff4d4f';
    },
    legend: {
      position: 'top' as const,
    },
    label: {
      position: 'top' as const,
      style: {
        fill: '#000',
        opacity: 0.6,
      },
    },
    xAxis: {
      label: {
        autoRotate: true,
        autoHide: true,
      },
    },
  };

  const topClubs = [...statsByClub].sort((a, b) => b.totalMembers - a.totalMembers).slice(0, 5);

  const columns = [
    {
      title: 'STT',
      key: 'index',
      render: (_: any, __: any, index: number) => index + 1,
      width: 60,
    },
    {
      title: 'Câu lạc bộ',
      dataIndex: 'tenClub',
      key: 'tenClub',
    },
    {
      title: 'Số đơn',
      dataIndex: 'totalApplications',
      key: 'totalApplications',
      render: (val: number) => <Tag color="blue">{val}</Tag>,
    },
    {
      title: 'Chờ duyệt',
      dataIndex: 'pending',
      key: 'pending',
      render: (val: number) => <Tag color="gold">{val}</Tag>,
    },
    {
      title: 'Đã duyệt',
      dataIndex: 'approved',
      key: 'approved',
      render: (val: number) => <Tag color="green">{val}</Tag>,
    },
    {
      title: 'Từ chối',
      dataIndex: 'rejected',
      key: 'rejected',
      render: (val: number) => <Tag color="red">{val}</Tag>,
    },
    {
      title: 'Số thành viên',
      dataIndex: 'totalMembers',
      key: 'totalMembers',
      render: (val: number) => <Tag color="purple">{val}</Tag>,
    },
    {
      title: 'Tỷ lệ chuyển đổi',
      dataIndex: 'conversionRate',
      key: 'conversionRate',
      render: (rate: number) => (
        <Progress
          percent={rate / 100}
          size="small"
          format={() => `${rate.toFixed(1)}%`}
          strokeColor={rate > 50 ? '#52c41a' : '#faad14'}
        />
      ),
    },
  ];

  return (
    <div>
  
      <Row gutter={16} style={{ marginBottom: 24 }}>
        <Col span={6}>
          <Card>
            <Statistic
              title="Tổng số CLB"
              value={clubs.length}
              prefix={<TeamOutlined />}
              valueStyle={{ color: '#1890ff', fontSize: 32 }}
            />
          </Card>
        </Col>
        <Col span={6}>
          <Card>
            <Statistic
              title="Tổng số đơn đăng ký"
              value={applications.length}
              prefix={<FileTextOutlined />}
              valueStyle={{ color: '#722ed1', fontSize: 32 }}
            />
          </Card>
        </Col>
        <Col span={6}>
          <Card>
            <Statistic
              title="Chờ duyệt"
              value={pendingCount}
              prefix={<ClockCircleOutlined />}
              valueStyle={{ color: '#faad14', fontSize: 32 }}
            />
          </Card>
        </Col>
        <Col span={6}>
          <Card>
            <Statistic
              title="Tổng số thành viên"
              value={members.length}
              prefix={<CheckCircleOutlined />}
              valueStyle={{ color: '#52c41a', fontSize: 32 }}
            />
          </Card>
        </Col>
      </Row>

      <Row gutter={16} style={{ marginBottom: 24 }}>
        <Col span={12}>
          <Card title="Biểu đồ đơn đăng ký theo CLB" bordered>
            {chartData.length > 0 ? (
              <Column {...config} />
            ) : (
              <Empty description="Chưa có dữ liệu" />
            )}
          </Card>
        </Col>
        <Col span={12}>
          <Card title="Top CLB có số lượng thành viên đông nhất" bordered>
            {topClubs.length > 0 ? (
              topClubs.map((club, index) => (
                <div key={club.id} style={{ marginBottom: 16 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
                    <span>
                      <TrophyOutlined style={{ color: index === 0 ? '#ffd700' : '#c0c0c0', marginRight: 8 }} />
                      {index + 1}. {club.tenClub}
                    </span>
                    <Tag color="purple">{club.totalMembers} thành viên</Tag>
                  </div>
                  <Progress
                    percent={(club.totalMembers / (topClubs[0]?.totalMembers || 1)) * 100}
                    showInfo={false}
                    strokeColor={index === 0 ? '#ffd700' : '#1890ff'}
                  />
                </div>
              ))
            ) : (
              <Empty description="Chưa có dữ liệu" />
            )}
          </Card>
        </Col>
      </Row>

      {/* Bảng chi tiết theo CLB */}
      <Card title="Bảng thống kê chi tiết theo câu lạc bộ" bordered>
        <Table
          dataSource={statsByClub}
          columns={columns}
          rowKey="id"
          pagination={{ pageSize: 10 }}
        />
      </Card>

      {/* Tóm tắt */}
      <Card title="Tóm tắt báo cáo" style={{ marginTop: 24 }}>
        <Row gutter={16}>
          <Col span={8}>
            <Statistic
              title="Tỷ lệ duyệt đơn"
              value={applications.length > 0 ? (approvedCount / applications.length * 100).toFixed(1) : 0}
              suffix="%"
              valueStyle={{ color: '#52c41a' }}
            />
          </Col>
          <Col span={8}>
            <Statistic
              title="Tỷ lệ từ chối"
              value={applications.length > 0 ? (rejectedCount / applications.length * 100).toFixed(1) : 0}
              suffix="%"
              valueStyle={{ color: '#ff4d4f' }}
            />
          </Col>
          <Col span={8}>
            <Statistic
              title="Số thành viên/CLB trung bình"
              value={clubs.length > 0 ? (members.length / clubs.length).toFixed(1) : 0}
              valueStyle={{ color: '#1890ff' }}
            />
          </Col>
        </Row>
      </Card>
    </div>
  );
};

export default StatisticsReport;