
import React, { useState } from 'react';
import { Table, Button, Modal, Form, Input, InputNumber, Select, Space, Popconfirm, message, Tag } from 'antd';
import { PlusOutlined, EditOutlined, DeleteOutlined } from '@ant-design/icons';
import { DichVu } from './types';

const { Option } = Select;
const { TextArea } = Input;

interface Props {
  data: DichVu[];
  onChange: (data: DichVu[]) => void;
}

const DichVuManager: React.FC<Props> = ({ data, onChange }) => {
  const [modalVisible, setModalVisible] = useState(false);
  const [editingItem, setEditingItem] = useState<DichVu | null>(null);
  const [form] = Form.useForm();

  const handleSave = () => {
    form.validateFields().then(values => {
      if (editingItem) {
        const newData = data.map(item => 
          item.id === editingItem.id ? { ...item, ...values } : item
        );
        onChange(newData);
        message.success('Cập nhật dịch vụ thành công');
      } else {
        const newItem: DichVu = {
          id: Date.now().toString(),
          maDichVu: `DV${Date.now()}`,
          ...values
        };
        onChange([...data, newItem]);
        message.success('Thêm dịch vụ thành công');
      }
      setModalVisible(false);
      setEditingItem(null);
      form.resetFields();
    });
  };

  const handleDelete = (id: string) => {
    const newData = data.filter(item => item.id !== id);
    onChange(newData);
    message.success('Xóa dịch vụ thành công');
  };

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(value);
  };

  const columns = [
    {
      title: 'STT',
      key: 'index',
      render: (_: any, __: any, index: number) => index + 1,
      width: 60,
    },
    {
      title: 'Mã dịch vụ',
      dataIndex: 'maDichVu',
      key: 'maDichVu',
      width: 120,
    },
    {
      title: 'Tên dịch vụ',
      dataIndex: 'tenDichVu',
      key: 'tenDichVu',
    },
    {
      title: 'Giá',
      dataIndex: 'gia',
      key: 'gia',
      render: (gia: number) => formatCurrency(gia),
      width: 150,
    },
    {
      title: 'Thời gian (phút)',
      dataIndex: 'thoiGianThucHien',
      key: 'thoiGianThucHien',
      width: 150,
      render: (time: number) => `${time} phút`,
    },
    {
      title: 'Trạng thái',
      dataIndex: 'trangThai',
      key: 'trangThai',
      width: 120,
      render: (trangThai: string) => (
        <Tag color={trangThai === 'dang-phuc-vu' ? 'green' : 'red'}>
          {trangThai === 'dang-phuc-vu' ? 'Đang phục vụ' : 'Ngưng phục vụ'}
        </Tag>
      ),
    },
    {
      title: 'Thao tác',
      key: 'action',
      width: 150,
      render: (_: any, record: DichVu) => (
        <Space>
          <Button 
            icon={<EditOutlined />} 
            onClick={() => {
              setEditingItem(record);
              form.setFieldsValue(record);
              setModalVisible(true);
            }}
            size="small"
          >
            Sửa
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
      <Button 
        type="primary" 
        icon={<PlusOutlined />} 
        onClick={() => {
          setEditingItem(null);
          form.resetFields();
          setModalVisible(true);
        }}
        style={{ marginBottom: 16 }}
      >
        Thêm dịch vụ
      </Button>

      <Table 
        dataSource={data} 
        columns={columns} 
        rowKey="id"
        pagination={{ pageSize: 5 }}
      />

      <Modal
        title={editingItem ? 'Sửa dịch vụ' : 'Thêm dịch vụ'}
        visible={modalVisible}
        width={600}
        onOk={handleSave}
        onCancel={() => {
          setModalVisible(false);
          setEditingItem(null);
          form.resetFields();
        }}
      >
        <Form form={form} layout="vertical">
          <Form.Item
            name="tenDichVu"
            label="Tên dịch vụ"
            rules={[{ required: true, message: 'Vui lòng nhập tên dịch vụ' }]}
          >
            <Input />
          </Form.Item>
          <Form.Item
            name="gia"
            label="Giá dịch vụ (VNĐ)"
            rules={[{ required: true, message: 'Vui lòng nhập giá' }]}
          >
            <InputNumber min={0} step={1000} style={{ width: '100%' }} />
          </Form.Item>
          <Form.Item
            name="thoiGianThucHien"
            label="Thời gian thực hiện (phút)"
            rules={[{ required: true, message: 'Vui lòng nhập thời gian' }]}
          >
            <InputNumber min={5} max={480} step={5} style={{ width: '100%' }} />
          </Form.Item>
          <Form.Item
            name="moTa"
            label="Mô tả dịch vụ"
          >
            <TextArea rows={3} />
          </Form.Item>
          <Form.Item
            name="trangThai"
            label="Trạng thái"
            rules={[{ required: true }]}
            initialValue="dang-phuc-vu"
          >
            <Select>
              <Option value="dang-phuc-vu">Đang phục vụ</Option>
              <Option value="ngung-phuc-vu">Ngưng phục vụ</Option>
            </Select>
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
};

export default DichVuManager;