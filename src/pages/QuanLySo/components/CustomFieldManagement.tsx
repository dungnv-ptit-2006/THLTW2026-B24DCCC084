import React, { useState } from 'react';
import { Table, Button, Modal, Form, Input, Select, Popconfirm, message, Space, InputNumber, Switch, Tag } from 'antd';
import { PlusOutlined, EditOutlined, DeleteOutlined } from '@ant-design/icons';
import { CustomField, FieldType } from '../components/types';

const { Option } = Select;

interface Props {
  data: CustomField[];
  onChange: (data: CustomField[]) => void;
}

const CustomFieldManager: React.FC<Props> = ({ data, onChange }) => {
  const [modalVisible, setModalVisible] = useState(false);
  const [editingItem, setEditingItem] = useState<CustomField | null>(null);
  const [form] = Form.useForm();

  const handleSave = () => {
    form.validateFields().then(values => {
      const newField: CustomField = {
        id: editingItem ? editingItem.id : Date.now().toString(),
        ...values,
        thuTu: data.length 
      };

      let newData: CustomField[];
      if (editingItem) {
        newData = data.map(item => item.id === editingItem.id ? newField : item);
        message.success('Cập nhật trường thông tin thành công');
      } else {
        newData = [...data, newField];
        message.success('Thêm trường thông tin thành công');
      }
      
      onChange(newData);
      setModalVisible(false);
      setEditingItem(null);
      form.resetFields();
    });
  };

  const handleDelete = (id: string) => {
    const newData = data.filter(item => item.id !== id);
    onChange(newData);
    message.success('Xóa trường thông tin thành công');
  };

  const getFieldTypeTag = (type: FieldType) => {
    const colors = {
      string: 'blue',
      number: 'green',
      date: 'orange'
    };
    const labels = {
      string: 'Chuỗi',
      number: 'Số',
      date: 'Ngày tháng'
    };
    return <Tag color={colors[type]}>{labels[type]}</Tag>;
  };

  const columns = [
    {
      title: 'STT',
      key: 'index',
      render: (_: any, __: any, index: number) => index + 1,
      width: 60,
    },
    {
      title: 'Tên trường',
      dataIndex: 'tenTruong',
      key: 'tenTruong',
    },
    {
      title: 'Kiểu dữ liệu',
      dataIndex: 'kieuDuLieu',
      key: 'kieuDuLieu',
      render: (type: FieldType) => getFieldTypeTag(type),
    },
    {
      title: 'Bắt buộc',
      dataIndex: 'batBuoc',
      key: 'batBuoc',
      render: (batBuoc: boolean) => (
        <Tag color={batBuoc ? 'red' : 'default'}>
          {batBuoc ? 'Bắt buộc' : 'Không bắt buộc'}
        </Tag>
      ),
    },
    {
      title: 'Thao tác',
      key: 'action',
      width: 150,
      render: (_: any, record: CustomField) => (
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
        Thêm trường thông tin
      </Button>

      <Table
        dataSource={data.sort((a, b) => a.thuTu - b.thuTu)}
        columns={columns}
        rowKey="id"
        pagination={false}
      />

      <Modal
        title={editingItem ? 'Sửa trường thông tin' : 'Thêm trường thông tin'}
        visible={modalVisible}
        width={500}
        onOk={handleSave}
        onCancel={() => {
          setModalVisible(false);
          setEditingItem(null);
          form.resetFields();
        }}
      >
        <Form form={form} layout="vertical">
          <Form.Item
            name="tenTruong"
            label="Tên trường"
            rules={[{ required: true, message: 'Vui lòng nhập tên trường' }]}
          >
            <Input placeholder="VD: Dân tộc, Nơi sinh, Điểm trung bình..." />
          </Form.Item>
          <Form.Item
            name="kieuDuLieu"
            label="Kiểu dữ liệu"
            rules={[{ required: true, message: 'Vui lòng chọn kiểu dữ liệu' }]}
          >
            <Select>
              <Option value="string">Chuỗi (String)</Option>
              <Option value="number">Số (Number)</Option>
              <Option value="date">Ngày tháng (Date)</Option>
            </Select>
          </Form.Item>
          <Form.Item
            name="batBuoc"
            label="Bắt buộc"
            valuePropName="checked"
          >
            <Switch checkedChildren="Bắt buộc" unCheckedChildren="Không bắt buộc" />
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
};

export default CustomFieldManager;