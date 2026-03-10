// components/MonHocManager.tsx
import React, { useState } from 'react';
import { Table, Button, Modal, Form, Input, InputNumber, Select, Space, Popconfirm, message } from 'antd';
import { PlusOutlined, EditOutlined, DeleteOutlined } from '@ant-design/icons';
import { MonHoc, KhoiKienThuc } from '../components/types';

const { Option } = Select;

interface Props {
  data: MonHoc[];
  khoiKienThucs: KhoiKienThuc[];
  onChange: (data: MonHoc[]) => void;
}

const MonHocManager: React.FC<Props> = ({ data, khoiKienThucs, onChange }) => {
  const [modalVisible, setModalVisible] = useState(false);
  const [editingItem, setEditingItem] = useState<MonHoc | null>(null);
  const [form] = Form.useForm();

  const handleSave = () => {
    form.validateFields().then(values => {
      if (editingItem) {
        const newData = data.map(item => 
          item.id === editingItem.id ? { ...item, ...values } : item
        );
        onChange(newData);
        message.success('Cập nhật môn học thành công');
      } else {
        const newItem: MonHoc = {
          id: Date.now().toString(),
          ...values
        };
        onChange([...data, newItem]);
        message.success('Thêm môn học thành công');
      }
      setModalVisible(false);
      setEditingItem(null);
      form.resetFields();
    });
  };

  const handleDelete = (id: string) => {
    const newData = data.filter(item => item.id !== id);
    onChange(newData);
    message.success('Xóa môn học thành công');
  };

  const columns = [
    {
      title: 'STT',
      key: 'index',
      render: (_: any, __: any, index: number) => index + 1,
    },
    {
      title: 'Mã môn',
      dataIndex: 'maMon',
      key: 'maMon',
    },
    {
      title: 'Tên môn học',
      dataIndex: 'tenMon',
      key: 'tenMon',
    },
    {
      title: 'Số tín chỉ',
      dataIndex: 'soTinChi',
      key: 'soTinChi',
    },
    {
      title: 'Khối kiến thức',
      key: 'khoiKienThucs',
      render: (_: any, record: MonHoc) => (
        <span>
          {record.khoiKienThucs.map(id => {
            const kt = khoiKienThucs.find(k => k.id === id);
            return kt ? <div key={id}>{kt.ten}</div> : null;
          })}
        </span>
      ),
    },
    {
      title: 'Thao tác',
      key: 'action',
      render: (_: any, record: MonHoc) => (
        <Space>
          <Button 
            icon={<EditOutlined />} 
            onClick={() => {
              setEditingItem(record);
              form.setFieldsValue(record);
              setModalVisible(true);
            }}
          >
            Sửa
          </Button>
          <Popconfirm
            title="Bạn có chắc muốn xóa?"
            onConfirm={() => handleDelete(record.id)}
            okText="Có"
            cancelText="Không"
          >
            <Button icon={<DeleteOutlined />} danger>Xóa</Button>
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
        Thêm môn học
      </Button>

      <Table 
        dataSource={data} 
        columns={columns} 
        rowKey="id"
        pagination={{ pageSize: 5 }}
      />

      <Modal
        title={editingItem ? 'Sửa môn học' : 'Thêm môn học'}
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
            name="maMon"
            label="Mã môn"
            rules={[{ required: true, message: 'Vui lòng nhập mã môn' }]}
          >
            <Input />
          </Form.Item>
          <Form.Item
            name="tenMon"
            label="Tên môn học"
            rules={[{ required: true, message: 'Vui lòng nhập tên môn học' }]}
          >
            <Input />
          </Form.Item>
          <Form.Item
            name="soTinChi"
            label="Số tín chỉ"
            rules={[{ required: true, message: 'Vui lòng nhập số tín chỉ' }]}
          >
            <InputNumber min={1} max={10} style={{ width: '100%' }} />
          </Form.Item>
          <Form.Item
            name="khoiKienThucs"
            label="Khối kiến thức"
            rules={[{ required: true, message: 'Vui lòng chọn khối kiến thức' }]}
          >
            <Select mode="multiple" placeholder="Chọn khối kiến thức">
              {khoiKienThucs.map(kt => (
                <Option key={kt.id} value={kt.id}>{kt.ten}</Option>
              ))}
            </Select>
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
};

export default MonHocManager;