// components/KhoiKienThucManager.tsx
import React, { useState } from 'react';
import { Table, Button, Modal, Form, Input, Space, Popconfirm, message } from 'antd';
import { PlusOutlined, EditOutlined, DeleteOutlined } from '@ant-design/icons';
import { KhoiKienThuc } from '../components/types';

interface Props {
  data: KhoiKienThuc[];
  onChange: (data: KhoiKienThuc[]) => void;
}

const KhoiKienThucManager: React.FC<Props> = ({ data, onChange }) => {
  const [modalVisible, setModalVisible] = useState(false);
  const [editingItem, setEditingItem] = useState<KhoiKienThuc | null>(null);
  const [form] = Form.useForm();

  const handleSave = () => {
    form.validateFields().then(values => {
      if (editingItem) {
     
        const newData = data.map(item => 
          item.id === editingItem.id ? { ...item, ...values } : item
        );
        onChange(newData);
        message.success('Cập nhật khối kiến thức thành công');
      } else {
    
        const newItem: KhoiKienThuc = {
          id: Date.now().toString(),
          ...values
        };
        onChange([...data, newItem]);
        message.success('Thêm khối kiến thức thành công');
      }
      setModalVisible(false);
      setEditingItem(null);
      form.resetFields();
    });
  };

  const handleDelete = (id: string) => {
    const newData = data.filter(item => item.id !== id);
    onChange(newData);
    message.success('Xóa khối kiến thức thành công');
  };

  const columns = [
    {
      title: 'STT',
      key: 'index',
      render: (_: any, __: any, index: number) => index + 1,
    },
    {
      title: 'Tên khối kiến thức',
      dataIndex: 'ten',
      key: 'ten',
    },
    {
      title: 'Mô tả',
      dataIndex: 'moTa',
      key: 'moTa',
    },
    {
      title: 'Thao tác',
      key: 'action',
      render: (_: any, record: KhoiKienThuc) => (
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
        Thêm khối kiến thức
      </Button>

      <Table 
        dataSource={data} 
        columns={columns} 
        rowKey="id"
        pagination={{ pageSize: 5 }}
      />

      <Modal
        title={editingItem ? 'Sửa khối kiến thức' : 'Thêm khối kiến thức'}
        visible={modalVisible}
        onOk={handleSave}
        onCancel={() => {
          setModalVisible(false);
          setEditingItem(null);
          form.resetFields();
        }}
      >
        <Form form={form} layout="vertical">
          <Form.Item
            name="ten"
            label="Tên khối kiến thức"
            rules={[{ required: true, message: 'Vui lòng nhập tên khối kiến thức' }]}
          >
            <Input />
          </Form.Item>
          <Form.Item
            name="moTa"
            label="Mô tả"
          >
            <Input.TextArea rows={3} />
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
};

export default KhoiKienThucManager;