import React, { useState } from 'react';
import { Table, Button, Modal, Form, Input, Space, Popconfirm, message, Tag, Card } from 'antd';
import { PlusOutlined, EditOutlined, DeleteOutlined } from '@ant-design/icons';
import { Tag as TagType, BaiViet } from './types';

interface Props {
  data: TagType[];
  baiViets: BaiViet[];
  onChange: (data: TagType[]) => void;
}

const TagManagement: React.FC<Props> = ({ data, baiViets, onChange }) => {
  const [modalVisible, setModalVisible] = useState(false);
  const [editingItem, setEditingItem] = useState<TagType | null>(null);
  const [form] = Form.useForm();

  const countBaiVietByTag = (tagId: string) => {
    return baiViets.filter(bv => bv.tags.includes(tagId)).length;
  };

  const handleSave = () => {
    form.validateFields().then(values => {
      const slug = values.slug || values.name.toLowerCase().replace(/[^a-z0-9]+/g, '-');
      
      if (editingItem) {
        const newData = data.map(item =>
          item.id === editingItem.id ? { ...item, ...values, slug } : item
        );
        onChange(newData);
        message.success('Cập nhật thẻ thành công');
      } else {
        const newItem: TagType = {
          id: Date.now().toString(),
          name: values.name,
          slug
        };
        onChange([...data, newItem]);
        message.success('Thêm thẻ thành công');
      }
      setModalVisible(false);
      setEditingItem(null);
      form.resetFields();
    });
  };

  const handleDelete = (id: string) => {
    const isUsed = baiViets.some(bv => bv.tags.includes(id));
    if (isUsed) {
      message.warning('Không thể xóa thẻ đang được sử dụng trong bài viết');
      return;
    }
    const newData = data.filter(item => item.id !== id);
    onChange(newData);
    message.success('Xóa thẻ thành công');
  };

  const columns = [
    {
      title: 'STT',
      key: 'index',
      render: (_: any, __: any, index: number) => index + 1,
      width: 60,
    },
    {
      title: 'Tên thẻ',
      dataIndex: 'name',
      key: 'name',
      render: (text: string, record: TagType) => (
        <Tag color="blue">{text}</Tag>
      ),
    },
    {
      title: 'Slug',
      dataIndex: 'slug',
      key: 'slug',
    },
    {
      title: 'Số bài viết',
      key: 'baiVietCount',
      render: (_: any, record: TagType) => countBaiVietByTag(record.id),
      width: 120,
    },
    {
      title: 'Thao tác',
      key: 'action',
      width: 150,
      render: (_: any, record: TagType) => (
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
            title="Bạn có chắc muốn xóa thẻ này?"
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
        Thêm thẻ mới
      </Button>

      <Card>
        <Table
          dataSource={data}
          columns={columns}
          rowKey="id"
          pagination={{ pageSize: 10 }}
        />
      </Card>

      <Modal
        title={editingItem ? 'Sửa thẻ' : 'Thêm thẻ mới'}
        visible={modalVisible}
        onOk={handleSave}
        onCancel={() => {
          setModalVisible(false);
          setEditingItem(null);
          form.resetFields();
        }}
        width={400}
      >
        <Form form={form} layout="vertical">
          <Form.Item
            name="name"
            label="Tên thẻ"
            rules={[{ required: true, message: 'Vui lòng nhập tên thẻ' }]}
          >
            <Input placeholder="Ví dụ: React, JavaScript, ..." />
          </Form.Item>
          <Form.Item
            name="slug"
            label="Slug"
            tooltip="Để trống sẽ tự động tạo từ tên thẻ"
          >
            <Input placeholder="react-js" />
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
};

export default TagManagement;