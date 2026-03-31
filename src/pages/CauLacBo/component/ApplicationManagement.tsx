import React, { useState } from 'react';
import {
  Table, Button, Modal, Form, Input, Select, message, Space,
  Popconfirm, Card, Tag, Row, Col, Radio, InputNumber, DatePicker,
  Descriptions, Timeline, Badge, Checkbox, Alert
} from 'antd';
import {
  PlusOutlined, EditOutlined, DeleteOutlined, EyeOutlined,
  CheckOutlined, CloseOutlined, HistoryOutlined, UserAddOutlined
} from '@ant-design/icons';
import { Application, Club, ApplicationStatus, ApplicationHistory, Member } from '../component/types';
import moment from 'moment';

const { Option } = Select;
const { TextArea } = Input;

interface Props {
  applications: Application[];
  clubs: Club[];
  members: Member[];
  onChange: (data: Application[]) => void;
  onMembersChange: (data: Member[]) => void;
  onAddMember: (member: Member) => void;
}

const ApplicationManagement: React.FC<Props> = ({
  applications,
  clubs,
  members,
  onChange,
  onMembersChange,
  onAddMember
}) => {
  const [modalVisible, setModalVisible] = useState(false);
  const [detailVisible, setDetailVisible] = useState(false);
  const [historyVisible, setHistoryVisible] = useState(false);
  const [editingItem, setEditingItem] = useState<Application | null>(null);
  const [selectedApplication, setSelectedApplication] = useState<Application | null>(null);
  const [selectedRowKeys, setSelectedRowKeys] = useState<React.Key[]>([]);
  const [rejectModalVisible, setRejectModalVisible] = useState(false);
  const [rejectReason, setRejectReason] = useState('');
  const [pendingActionIds, setPendingActionIds] = useState<string[]>([]);
  const [form] = Form.useForm();
  const [searchText, setSearchText] = useState('');
  const [filterStatus, setFilterStatus] = useState<ApplicationStatus | 'all'>('all');
  const [filterClub, setFilterClub] = useState<string>('all');

  // Lịch sử thao tác
  const [histories, setHistories] = useState<ApplicationHistory[]>([
    {
      id: '1',
      applicationId: '1',
      action: 'approved',
      nguoiThucHien: 'Admin',
      thoiGian: new Date('2024-01-15')
    },
    {
      id: '2',
      applicationId: '2',
      action: 'rejected',
      lyDo: 'Không đủ điều kiện tham gia',
      nguoiThucHien: 'Admin',
      thoiGian: new Date('2024-01-20')
    }
  ]);

  const addHistory = (applicationId: string, action: 'approved' | 'rejected', lyDo?: string) => {
    const newHistory: ApplicationHistory = {
      id: Date.now().toString(),
      applicationId,
      action,
      lyDo,
      nguoiThucHien: 'Admin',
      thoiGian: new Date()
    };
    setHistories([...histories, newHistory]);
  };

  const getApplicationHistories = (applicationId: string) => {
    return histories.filter(h => h.applicationId === applicationId).sort((a, b) =>
      moment(b.thoiGian).unix() - moment(a.thoiGian).unix()
    );
  };

  const handleSave = () => {
    form.validateFields().then(values => {
      const newApplication: Application = {
        id: editingItem ? editingItem.id : Date.now().toString(),
        hoTen: values.hoTen,
        email: values.email,
        soDienThoai: values.soDienThoai,
        gioiTinh: values.gioiTinh,
        diaChi: values.diaChi,
        soTruong: values.soTruong,
        clubId: values.clubId,
        lyDoDangKy: values.lyDoDangKy,
        trangThai: editingItem ? editingItem.trangThai : 'pending',
        createdAt: editingItem ? editingItem.createdAt : new Date(),
        updatedAt: new Date()
      };

      let newData: Application[];
      if (editingItem) {
        newData = applications.map(item => item.id === editingItem.id ? newApplication : item);
        message.success('Cập nhật đơn đăng ký thành công');
      } else {
        newData = [...applications, newApplication];
        message.success('Thêm đơn đăng ký thành công');
      }

      onChange(newData);
      setModalVisible(false);
      setEditingItem(null);
      form.resetFields();
    });
  };

  const handleDelete = (id: string) => {
    const app = applications.find(a => a.id === id);
    if (app && app.trangThai === 'approved') {
      message.error('Không thể xóa đơn đã được duyệt');
      return;
    }
    const newData = applications.filter(item => item.id !== id);
    onChange(newData);
    message.success('Xóa đơn đăng ký thành công');
  };

  const handleApprove = (ids: string[]) => {
    const updatedApplications = applications.map(app =>
      ids.includes(app.id) && app.trangThai === 'pending'
        ? { ...app, trangThai: 'approved' as ApplicationStatus, updatedAt: new Date() }
        : app
    );
    onChange(updatedApplications);

    // Thêm vào danh sách thành viên
    ids.forEach(id => {
      const app = applications.find(a => a.id === id);
      if (app && !members.some(m => m.applicationId === id)) {
        const newMember: Member = {
          id: Date.now().toString() + Math.random(),
          applicationId: app.id,
          clubId: app.clubId,
          hoTen: app.hoTen,
          email: app.email,
          soDienThoai: app.soDienThoai,
          gioiTinh: app.gioiTinh,
          diaChi: app.diaChi,
          soTruong: app.soTruong,
          ngayThamGia: new Date()
        };
        onAddMember(newMember);
        addHistory(app.id, 'approved');
      }
    });

    message.success(`Đã duyệt ${ids.length} đơn đăng ký`);
    setSelectedRowKeys([]);
  };

  const handleReject = (ids: string[], lyDo: string) => {
    if (!lyDo) {
      message.error('Vui lòng nhập lý do từ chối');
      return;
    }

    const updatedApplications = applications.map(app =>
      ids.includes(app.id) && app.trangThai === 'pending'
        ? { ...app, trangThai: 'rejected' as ApplicationStatus, ghiChu: lyDo, updatedAt: new Date() }
        : app
    );
    onChange(updatedApplications);

    ids.forEach(id => {
      addHistory(id, 'rejected', lyDo);
    });

    message.success(`Đã từ chối ${ids.length} đơn đăng ký`);
    setRejectModalVisible(false);
    setRejectReason('');
    setSelectedRowKeys([]);
    setPendingActionIds([]);
  };

  const getClubName = (clubId: string) => {
    const club = clubs.find(c => c.id === clubId);
    return club?.tenClub || 'Không xác định';
  };

  const getStatusTag = (status: ApplicationStatus) => {
    const config = {
      pending: { color: 'processing', text: 'Chờ duyệt' },
      approved: { color: 'success', text: 'Đã duyệt' },
      rejected: { color: 'error', text: 'Từ chối' }
    };
    return <Badge status={config[status].color as any} text={config[status].text} />;
  };

  const filteredApplications = applications.filter(app => {
    const matchSearch = app.hoTen.toLowerCase().includes(searchText.toLowerCase()) ||
      app.email.toLowerCase().includes(searchText.toLowerCase()) ||
      app.soDienThoai.includes(searchText);
    const matchStatus = filterStatus === 'all' || app.trangThai === filterStatus;
    const matchClub = filterClub === 'all' || app.clubId === filterClub;
    return matchSearch && matchStatus && matchClub;
  });

  const rowSelection = {
    selectedRowKeys,
    onChange: (keys: React.Key[]) => {
      const pendingKeys = keys.filter(key => {
        const app = applications.find(a => a.id === key);
        return app?.trangThai === 'pending';
      });
      setSelectedRowKeys(pendingKeys);
    },
    getCheckboxProps: (record: Application) => ({
      disabled: record.trangThai !== 'pending',
    }),
  };

  const columns = [
    {
      title: 'Họ tên',
      dataIndex: 'hoTen',
      key: 'hoTen',
      sorter: (a: Application, b: Application) => a.hoTen.localeCompare(b.hoTen),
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
      title: 'Câu lạc bộ',
      key: 'club',
      render: (_: any, record: Application) => getClubName(record.clubId),
    },
    {
      title: 'Trạng thái',
      dataIndex: 'trangThai',
      key: 'trangThai',
      render: (status: ApplicationStatus) => getStatusTag(status),
      filters: [
        { text: 'Chờ duyệt', value: 'pending' },
        { text: 'Đã duyệt', value: 'approved' },
        { text: 'Từ chối', value: 'rejected' },
      ],
      onFilter: (value: any, record: Application) => record.trangThai === value,
    },
    {
      title: 'Thao tác',
      key: 'action',
      width: 200,
      render: (_: any, record: Application) => (
        <Space>
          <Button
            icon={<EyeOutlined />}
            onClick={() => {
              setSelectedApplication(record);
              setDetailVisible(true);
            }}
            size="small"
          >
            Xem
          </Button>
          {record.trangThai === 'pending' && (
            <>
              <Button
                icon={<EditOutlined />}
                onClick={() => {
                  setEditingItem(record);
                  form.setFieldsValue({
                    ...record,
                    clubId: record.clubId
                  });
                  setModalVisible(true);
                }}
                size="small"
              >
                Sửa
              </Button>
              <Popconfirm
                title="Duyệt đơn đăng ký này?"
                onConfirm={() => handleApprove([record.id])}
                okText="Duyệt"
                cancelText="Hủy"
              >
                <Button icon={<CheckOutlined />} type="primary" size="small">Duyệt</Button>
              </Popconfirm>
              <Button
                icon={<CloseOutlined />}
                danger
                size="small"
                onClick={() => {
                  setPendingActionIds([record.id]);
                  setRejectModalVisible(true);
                }}
              >
                Từ chối
              </Button>
            </>
          )}
          <Popconfirm
            title="Bạn có chắc muốn xóa?"
            onConfirm={() => handleDelete(record.id)}
            okText="Có"
            cancelText="Không"
            disabled={record.trangThai === 'approved'}
          >
            <Button icon={<DeleteOutlined />} danger size="small" disabled={record.trangThai === 'approved'}>Xóa</Button>
          </Popconfirm>
        </Space>
      ),
    },
  ];

  return (
    <div>
      <Row gutter={16} style={{ marginBottom: 16 }}>
        <Col span={6}>
          <Input
            placeholder="Tìm kiếm theo tên, email, SĐT"
            prefix={<EyeOutlined />}
            value={searchText}
            onChange={e => setSearchText(e.target.value)}
            allowClear
          />
        </Col>
        <Col span={6}>
          <Select
            style={{ width: '100%' }}
            placeholder="Lọc theo trạng thái"
            value={filterStatus}
            onChange={setFilterStatus}
            allowClear
          >
            <Option value="all">Tất cả</Option>
            <Option value="pending">Chờ duyệt</Option>
            <Option value="approved">Đã duyệt</Option>
            <Option value="rejected">Từ chối</Option>
          </Select>
        </Col>
        <Col span={6}>
          <Select
            style={{ width: '100%' }}
            placeholder="Lọc theo câu lạc bộ"
            value={filterClub}
            onChange={setFilterClub}
            allowClear
          >
            <Option value="all">Tất cả CLB</Option>
            {clubs.map(club => (
              <Option key={club.id} value={club.id}>{club.tenClub}</Option>
            ))}
          </Select>
        </Col>
        <Col span={6} style={{ textAlign: 'right' }}>
          <Button
            type="primary"
            icon={<PlusOutlined />}
            onClick={() => {
              setEditingItem(null);
              form.resetFields();
              setModalVisible(true);
            }}
          >
            Thêm đơn đăng ký
          </Button>
        </Col>
      </Row>

      {selectedRowKeys.length > 0 && (
        <Alert
          message={`Đã chọn ${selectedRowKeys.length} đơn đăng ký`}
          type="info"
          showIcon
          action={
            <Space>
              <Button
                size="small"
                type="primary"
                icon={<CheckOutlined />}
                onClick={() => handleApprove(selectedRowKeys as string[])}
              >
                Duyệt {selectedRowKeys.length} đơn
              </Button>
              <Button
                size="small"
                danger
                icon={<CloseOutlined />}
                onClick={() => {
                  setPendingActionIds(selectedRowKeys as string[]);
                  setRejectModalVisible(true);
                }}
              >
                Từ chối {selectedRowKeys.length} đơn
              </Button>
            </Space>
          }
          style={{ marginBottom: 16 }}
        />
      )}

      <Table
        rowSelection={rowSelection}
        dataSource={filteredApplications}
        columns={columns}
        rowKey="id"
        pagination={{ pageSize: 10 }}
      />

      {/* Modal thêm/sửa đơn đăng ký */}
      <Modal
        title={editingItem ? 'Sửa đơn đăng ký' : 'Thêm đơn đăng ký mới'}
        visible={modalVisible}
        width={700}
        onOk={handleSave}
        onCancel={() => {
          setModalVisible(false);
          setEditingItem(null);
          form.resetFields();
        }}
      >
        <Form form={form} layout="vertical">
          <Row gutter={16}>
            <Col span={12}>
              <Form.Item
                name="hoTen"
                label="Họ tên"
                rules={[{ required: true, message: 'Vui lòng nhập họ tên' }]}
              >
                <Input placeholder="Họ và tên" />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item
                name="email"
                label="Email"
                rules={[
                  { required: true, message: 'Vui lòng nhập email' },
                  { type: 'email', message: 'Email không hợp lệ' }
                ]}
              >
                <Input placeholder="example@email.com" />
              </Form.Item>
            </Col>
          </Row>

          <Row gutter={16}>
            <Col span={12}>
              <Form.Item
                name="soDienThoai"
                label="Số điện thoại"
                rules={[{ required: true, message: 'Vui lòng nhập số điện thoại' }]}
              >
                <Input placeholder="0123456789" />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item
                name="gioiTinh"
                label="Giới tính"
                rules={[{ required: true, message: 'Vui lòng chọn giới tính' }]}
              >
                <Select>
                  <Option value="male">Nam</Option>
                  <Option value="female">Nữ</Option>
                  <Option value="other">Khác</Option>
                </Select>
              </Form.Item>
            </Col>
          </Row>

          <Form.Item
            name="diaChi"
            label="Địa chỉ"
            rules={[{ required: true, message: 'Vui lòng nhập địa chỉ' }]}
          >
            <Input placeholder="Địa chỉ liên lạc" />
          </Form.Item>

          <Form.Item
            name="soTruong"
            label="Sở trường"
            rules={[{ required: true, message: 'Vui lòng nhập sở trường' }]}
          >
            <Input placeholder="VD: Lập trình, Thiết kế, Nội dung..." />
          </Form.Item>

          <Form.Item
            name="clubId"
            label="Câu lạc bộ đăng ký"
            rules={[{ required: true, message: 'Vui lòng chọn câu lạc bộ' }]}
          >
            <Select placeholder="Chọn câu lạc bộ">
              {clubs.filter(c => c.hoatDong).map(club => (
                <Option key={club.id} value={club.id}>{club.tenClub}</Option>
              ))}
            </Select>
          </Form.Item>

          <Form.Item
            name="lyDoDangKy"
            label="Lý do đăng ký"
            rules={[{ required: true, message: 'Vui lòng nhập lý do đăng ký' }]}
          >
            <TextArea rows={3} placeholder="Tại sao bạn muốn tham gia câu lạc bộ?" />
          </Form.Item>
        </Form>
      </Modal>

      {/* Modal xem chi tiết */}
      <Modal
        title="Chi tiết đơn đăng ký"
        visible={detailVisible}
        onCancel={() => setDetailVisible(false)}
        footer={[
          <Button key="close" onClick={() => setDetailVisible(false)}>Đóng</Button>,
          selectedApplication?.trangThai === 'pending' && (
            <Button key="approve" type="primary" onClick={() => {
              handleApprove([selectedApplication!.id]);
              setDetailVisible(false);
            }}>Duyệt</Button>
          ),
          selectedApplication?.trangThai === 'pending' && (
            <Button key="reject" danger onClick={() => {
              setDetailVisible(false);
              setPendingActionIds([selectedApplication!.id]);
              setRejectModalVisible(true);
            }}>Từ chối</Button>
          )
        ]}
        width={600}
      >
        {selectedApplication && (
          <Descriptions bordered column={1}>
            <Descriptions.Item label="Họ tên">{selectedApplication.hoTen}</Descriptions.Item>
            <Descriptions.Item label="Email">{selectedApplication.email}</Descriptions.Item>
            <Descriptions.Item label="Số điện thoại">{selectedApplication.soDienThoai}</Descriptions.Item>
            <Descriptions.Item label="Giới tính">
              {selectedApplication.gioiTinh === 'male' ? 'Nam' : selectedApplication.gioiTinh === 'female' ? 'Nữ' : 'Khác'}
            </Descriptions.Item>
            <Descriptions.Item label="Địa chỉ">{selectedApplication.diaChi}</Descriptions.Item>
            <Descriptions.Item label="Sở trường">{selectedApplication.soTruong}</Descriptions.Item>
            <Descriptions.Item label="Câu lạc bộ">{getClubName(selectedApplication.clubId)}</Descriptions.Item>
            <Descriptions.Item label="Lý do đăng ký">{selectedApplication.lyDoDangKy}</Descriptions.Item>
            <Descriptions.Item label="Trạng thái">{getStatusTag(selectedApplication.trangThai)}</Descriptions.Item>
            {selectedApplication.ghiChu && (
              <Descriptions.Item label="Ghi chú" style={{ color: 'red' }}>{selectedApplication.ghiChu}</Descriptions.Item>
            )}
            <Descriptions.Item label="Ngày đăng ký">
              {moment(selectedApplication.createdAt).format('DD/MM/YYYY HH:mm')}
            </Descriptions.Item>
          </Descriptions>
        )}
      </Modal>

      {/* Modal từ chối với lý do */}
      <Modal
        title="Từ chối đơn đăng ký"
        visible={rejectModalVisible}
        onOk={() => handleReject(pendingActionIds, rejectReason)}
        onCancel={() => {
          setRejectModalVisible(false);
          setRejectReason('');
          setPendingActionIds([]);
        }}
        okText="Xác nhận từ chối"
        cancelText="Hủy"
        okButtonProps={{ danger: true }}
      >
        <Form layout="vertical">
          <Form.Item
            label="Lý do từ chối"
            required
            help="Vui lòng nhập lý do từ chối đơn đăng ký"
          >
            <TextArea
              rows={4}
              placeholder="Nhập lý do từ chối..."
              value={rejectReason}
              onChange={e => setRejectReason(e.target.value)}
            />
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
};

export default ApplicationManagement;