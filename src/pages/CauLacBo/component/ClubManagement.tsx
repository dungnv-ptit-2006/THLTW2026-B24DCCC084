import React, { useState } from 'react';
import {
  Table, Button, Modal, Form, Input, DatePicker, Switch, message,
  Space, Popconfirm, Card, Avatar, InputNumber, Row, Col, Select, Tag
} from 'antd';
import {
  PlusOutlined, EditOutlined, DeleteOutlined, TeamOutlined,
  SearchOutlined, PictureOutlined
} from '@ant-design/icons';
import { Club, ClubStatus } from '../component/types';
import moment from 'moment';

const { TextArea } = Input;
const { Option } = Select;

interface Props {
  data: Club[];
  onChange: (data: Club[]) => void;
  onViewMembers: (club: Club) => void;
}

const ClubManagement: React.FC<Props> = ({ data, onChange, onViewMembers }) => {
  const [modalVisible, setModalVisible] = useState(false);
  const [editingItem, setEditingItem] = useState<Club | null>(null);
  const [searchText, setSearchText] = useState('');
  const [form] = Form.useForm();

  const handleSave = () => {
    form.validateFields().then(values => {
      const newClub: Club = {
        id: editingItem ? editingItem.id : Date.now().toString(),
        avatar: values.avatar || 'https://via.placeholder.com/60',
        tenClub: values.tenClub,
        ngayThanhLap: values.ngayThanhLap.toDate(),
        moTa: values.moTa,
        chuNhiem: values.chuNhiem,
        hoatDong: values.hoatDong,
        createdAt: editingItem ? editingItem.createdAt : new Date(),
        updatedAt: new Date()
      };

      let newData: Club[];
      if (editingItem) {
        newData = data.map(item => item.id === editingItem.id ? newClub : item);
        message.success('Cập nhật câu lạc bộ thành công');
      } else {
        newData = [...data, newClub];
        message.success('Thêm câu lạc bộ thành công');
      }

      onChange(newData);
      setModalVisible(false);
      setEditingItem(null);
      form.resetFields();
    });
  };

  const handleDelete = (id: string) => {
    const club = data.find(c => c.id === id);
    if (club && club.hoatDong) {
      message.error('Không thể xóa câu lạc bộ đang hoạt động');
      return;
    }
    const newData = data.filter(item => item.id !== id);
    onChange(newData);
    message.success('Xóa câu lạc bộ thành công');
  };

  const filteredData = data.filter(club =>
    club.tenClub.toLowerCase().includes(searchText.toLowerCase()) ||
    club.chuNhiem.toLowerCase().includes(searchText.toLowerCase())
  );

  const columns = [
    {
      title: 'Ảnh đại diện',
      dataIndex: 'avatar',
      key: 'avatar',
      width: 80,
      render: (avatar: string) => <Avatar src={avatar} size={50} icon={<PictureOutlined />} />
    },
    {
      title: 'Tên câu lạc bộ',
      dataIndex: 'tenClub',
      key: 'tenClub',
      sorter: (a: Club, b: Club) => a.tenClub.localeCompare(b.tenClub),
    },
    {
      title: 'Ngày thành lập',
      dataIndex: 'ngayThanhLap',
      key: 'ngayThanhLap',
      render: (date: Date) => moment(date).format('DD/MM/YYYY'),
      sorter: (a: Club, b: Club) => moment(a.ngayThanhLap).unix() - moment(b.ngayThanhLap).unix(),
    },
    {
      title: 'Mô tả',
      dataIndex: 'moTa',
      key: 'moTa',
      ellipsis: true,
      render: (html: string) => (
        <div dangerouslySetInnerHTML={{ __html: html.length > 50 ? html.substring(0, 50) + '...' : html }} />
      ),
    },
    {
      title: 'Chủ nhiệm CLB',
      dataIndex: 'chuNhiem',
      key: 'chuNhiem',
    },
    {
      title: 'Hoạt động',
      dataIndex: 'hoatDong',
      key: 'hoatDong',
      render: (hoatDong: boolean) => (
        <Tag color={hoatDong ? 'green' : 'red'}>
          {hoatDong ? 'Hoạt động' : 'Tạm dừng'}
        </Tag>
      ),
    },
    {
      title: 'Thao tác',
      key: 'action',
      width: 250,
      render: (_: any, record: Club) => (
        <Space>
          <Button
            icon={<EditOutlined />}
            onClick={() => {
              setEditingItem(record);
              form.setFieldsValue({
                ...record,
                ngayThanhLap: moment(record.ngayThanhLap)
              });
              setModalVisible(true);
            }}
            size="small"
          >
            Sửa
          </Button>
          <Button
            icon={<TeamOutlined />}
            onClick={() => onViewMembers(record)}
            size="small"
          >
            Thành viên
          </Button>
          <Popconfirm
            title="Bạn có chắc muốn xóa?"
            onConfirm={() => handleDelete(record.id)}
            okText="Có"
            cancelText="Không"
          >
            <Button icon={<DeleteOutlined />} danger size="small">Xóa</Button>
          </Popconfirm>
        </Space>
      ),
    },
  ];

  return (
    <div>
      <Row gutter={16} style={{ marginBottom: 16 }}>
        <Col span={8}>
          <Input
            placeholder="Tìm kiếm theo tên CLB hoặc chủ nhiệm"
            prefix={<SearchOutlined />}
            value={searchText}
            onChange={e => setSearchText(e.target.value)}
            allowClear
          />
        </Col>
        <Col span={16} style={{ textAlign: 'right' }}>
          <Button
            type="primary"
            icon={<PlusOutlined />}
            onClick={() => {
              setEditingItem(null);
              form.resetFields();
              form.setFieldsValue({ hoatDong: true, avatar: 'https://via.placeholder.com/60' });
              setModalVisible(true);
            }}
          >
            Thêm câu lạc bộ
          </Button>
        </Col>
      </Row>

      <Table
        dataSource={filteredData}
        columns={columns}
        rowKey="id"
        pagination={{ pageSize: 10 }}
      />

      <Modal
        title={editingItem ? 'Sửa câu lạc bộ' : 'Thêm câu lạc bộ mới'}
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
                name="tenClub"
                label="Tên câu lạc bộ"
                rules={[{ required: true, message: 'Vui lòng nhập tên câu lạc bộ' }]}
              >
                <Input placeholder="VD: Câu lạc bộ Lập trình" />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item
                name="ngayThanhLap"
                label="Ngày thành lập"
                rules={[{ required: true, message: 'Vui lòng chọn ngày thành lập' }]}
              >
                <DatePicker format="DD/MM/YYYY" style={{ width: '100%' }} />
              </Form.Item>
            </Col>
          </Row>

          <Form.Item
            name="chuNhiem"
            label="Chủ nhiệm CLB"
            rules={[{ required: true, message: 'Vui lòng nhập tên chủ nhiệm' }]}
          >
            <Input placeholder="Họ tên chủ nhiệm" />
          </Form.Item>

          <Form.Item
            name="avatar"
            label="URL ảnh đại diện"
          >
            <Input placeholder="https://example.com/avatar.jpg" />
          </Form.Item>

          <Form.Item
            name="moTa"
            label="Mô tả"
            rules={[{ required: true, message: 'Vui lòng nhập mô tả' }]}
          >
            <TextArea rows={4} placeholder="Mô tả về câu lạc bộ (có thể sử dụng HTML)" />
          </Form.Item>

          <Form.Item
            name="hoatDong"
            label="Trạng thái hoạt động"
            valuePropName="checked"
          >
            <Switch checkedChildren="Hoạt động" unCheckedChildren="Tạm dừng" />
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
};

export default ClubManagement;