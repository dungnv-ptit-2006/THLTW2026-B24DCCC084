import React, { useState } from 'react';
import {
  Table, Button, Modal, Select, message, Space, Tag, Card,
  Row, Col, Avatar, Descriptions, Typography, Alert
} from 'antd';
import {
  SwapOutlined, UserOutlined, MailOutlined,
  PhoneOutlined, EnvironmentOutlined, TrophyOutlined
} from '@ant-design/icons';
import { Member, Club } from '../component/types';
import moment from 'moment';

const { Title, Text } = Typography;

interface Props {
  members: Member[];
  clubs: Club[];
  applications: any[];
  onMembersChange: (members: Member[]) => void;
  selectedClub?: Club | null;
  onBack?: () => void;
}

const MemberManagement: React.FC<Props> = ({
  members,
  clubs,
  applications,
  onMembersChange,
  selectedClub,
  onBack
}) => {
  const [transferModalVisible, setTransferModalVisible] = useState(false);
  const [selectedRowKeys, setSelectedRowKeys] = useState<React.Key[]>([]);
  const [targetClubId, setTargetClubId] = useState<string>('');
  const [detailVisible, setDetailVisible] = useState(false);
  const [selectedMember, setSelectedMember] = useState<Member | null>(null);

  const filteredMembers = selectedClub
    ? members.filter(m => m.clubId === selectedClub.id)
    : members;

  const getClubName = (clubId: string) => {
    const club = clubs.find(c => c.id === clubId);
    return club?.tenClub || 'Không xác định';
  };

  const getApplicationInfo = (applicationId: string) => {
    return applications.find(a => a.id === applicationId);
  };

  const handleTransferMembers = () => {
    if (!targetClubId) {
      message.warning('Vui lòng chọn câu lạc bộ đích');
      return;
    }

    const updatedMembers = members.map(member =>
      selectedRowKeys.includes(member.id)
        ? { ...member, clubId: targetClubId }
        : member
    );

    onMembersChange(updatedMembers);
    message.success(`Đã chuyển ${selectedRowKeys.length} thành viên sang ${getClubName(targetClubId)}`);
    setTransferModalVisible(false);
    setSelectedRowKeys([]);
    setTargetClubId('');
  };

  const rowSelection = {
    selectedRowKeys,
    onChange: (keys: React.Key[]) => setSelectedRowKeys(keys),
  };

  const columns = [
    {
      title: 'Họ tên',
      dataIndex: 'hoTen',
      key: 'hoTen',
      sorter: (a: Member, b: Member) => a.hoTen.localeCompare(b.hoTen),
    },
    {
      title: 'Email',
      dataIndex: 'email',
      key: 'email',
    },
    {
      title: 'SĐT',
      dataIndex: 'soDienThoai',
      key: 'soDienThoai',
    },
    {
      title: 'Giới tính',
      dataIndex: 'gioiTinh',
      key: 'gioiTinh',
      render: (gender: string) => gender === 'male' ? 'Nam' : gender === 'female' ? 'Nữ' : 'Khác',
    },
    {
      title: 'Sở trường',
      dataIndex: 'soTruong',
      key: 'soTruong',
    },
    {
      title: 'Ngày tham gia',
      dataIndex: 'ngayThamGia',
      key: 'ngayThamGia',
      render: (date: Date) => moment(date).format('DD/MM/YYYY'),
      sorter: (a: Member, b: Member) => moment(a.ngayThamGia).unix() - moment(b.ngayThamGia).unix(),
    },
    {
      title: 'Thao tác',
      key: 'action',
      width: 100,
      render: (_: any, record: Member) => (
        <Button
          icon={<UserOutlined />}
          onClick={() => {
            setSelectedMember(record);
            setDetailVisible(true);
          }}
          size="small"
        >
          Chi tiết
        </Button>
      ),
    },
  ];

  return (
    <div>
      {selectedClub && (
        <Card style={{ marginBottom: 16 }}>
          <Row gutter={16} align="middle">
            <Col>
              <Avatar size={64} src={selectedClub.avatar} />
            </Col>
            <Col flex="auto">
              <Title level={4} style={{ margin: 0 }}>{selectedClub.tenClub}</Title>
              <Text type="secondary">Chủ nhiệm: {selectedClub.chuNhiem}</Text>
            </Col>
            <Col>
              {onBack && (
                <Button onClick={onBack}>Quay lại danh sách CLB</Button>
              )}
            </Col>
          </Row>
        </Card>
      )}

      {selectedRowKeys.length > 0 && (
        <Alert
          message={`Đã chọn ${selectedRowKeys.length} thành viên`}
          type="info"
          showIcon
          action={
            <Button
              size="small"
              type="primary"
              icon={<SwapOutlined />}
              onClick={() => setTransferModalVisible(true)}
            >
              Chuyển CLB
            </Button>
          }
          style={{ marginBottom: 16 }}
        />
      )}

      <Table
        rowSelection={rowSelection}
        dataSource={filteredMembers}
        columns={columns}
        rowKey="id"
        pagination={{ pageSize: 10 }}
      />

      {/* Modal chuyển CLB */}
      <Modal
        title="Chuyển câu lạc bộ cho thành viên"
        visible={transferModalVisible}
        onOk={handleTransferMembers}
        onCancel={() => {
          setTransferModalVisible(false);
          setSelectedRowKeys([]);
          setTargetClubId('');
        }}
        okText="Xác nhận chuyển"
        cancelText="Hủy"
      >
        <Alert
          message={`Sẽ chuyển ${selectedRowKeys.length} thành viên sang câu lạc bộ mới`}
          type="warning"
          showIcon
          style={{ marginBottom: 16 }}
        />
        <Select
          placeholder="Chọn câu lạc bộ đích"
          style={{ width: '100%' }}
          value={targetClubId || undefined}
          onChange={setTargetClubId}
        >
          {clubs.filter(c => c.hoatDong && (!selectedClub || c.id !== selectedClub.id)).map(club => (
            <Select.Option key={club.id} value={club.id}>
              {club.tenClub}
            </Select.Option>
          ))}
        </Select>
      </Modal>

      {/* Modal chi tiết thành viên */}
      <Modal
        title="Chi tiết thành viên"
        visible={detailVisible}
        onCancel={() => setDetailVisible(false)}
        footer={[
          <Button key="close" onClick={() => setDetailVisible(false)}>Đóng</Button>
        ]}
        width={600}
      >
        {selectedMember && (
          <Descriptions bordered column={1}>
            <Descriptions.Item label="Họ tên">{selectedMember.hoTen}</Descriptions.Item>
            <Descriptions.Item label="Email">{selectedMember.email}</Descriptions.Item>
            <Descriptions.Item label="Số điện thoại">{selectedMember.soDienThoai}</Descriptions.Item>
            <Descriptions.Item label="Giới tính">
              {selectedMember.gioiTinh === 'male' ? 'Nam' : selectedMember.gioiTinh === 'female' ? 'Nữ' : 'Khác'}
            </Descriptions.Item>
            <Descriptions.Item label="Địa chỉ">{selectedMember.diaChi}</Descriptions.Item>
            <Descriptions.Item label="Sở trường">{selectedMember.soTruong}</Descriptions.Item>
            <Descriptions.Item label="Câu lạc bộ">{getClubName(selectedMember.clubId)}</Descriptions.Item>
            <Descriptions.Item label="Ngày tham gia">
              {moment(selectedMember.ngayThamGia).format('DD/MM/YYYY HH:mm')}
            </Descriptions.Item>
          </Descriptions>
        )}
      </Modal>
    </div>
  );
};

export default MemberManagement;