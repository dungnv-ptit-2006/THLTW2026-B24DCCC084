import React, { useState } from 'react';
import { Table, Button, Modal, Form, InputNumber, message, Space, Popconfirm, Card, Tag, Statistic } from 'antd';
import { PlusOutlined, EditOutlined, DeleteOutlined, BookOutlined } from '@ant-design/icons';
import { SoVanBang, QuyetDinhTotNghiep } from '../components/types';

interface Props {
  data: SoVanBang[];
  quyetDinhList: QuyetDinhTotNghiep[];
  onChange: (data: SoVanBang[]) => void;
}

const SoVanBangManager: React.FC<Props> = ({ data, quyetDinhList, onChange }) => {
  const [modalVisible, setModalVisible] = useState(false);
  const [editingItem, setEditingItem] = useState<SoVanBang | null>(null);
  const [form] = Form.useForm();

  const handleSave = () => {
    form.validateFields().then(values => {
      const nam = values.nam;
      
      // Kiểm tra năm đã tồn tại chưa
      if (!editingItem && data.some(sb => sb.nam === nam)) {
        message.error(`Sổ văn bằng năm ${nam} đã tồn tại`);
        return;
      }

      const newItem: SoVanBang = {
        id: editingItem ? editingItem.id : Date.now().toString(),
        nam: nam,
        soVaoSoHienTai: editingItem ? editingItem.soVaoSoHienTai : 0,
        soVanBangId: `SVB${nam}`,
        quyetDinhIds: editingItem ? editingItem.quyetDinhIds : []
      };

      if (editingItem) {
        const newData = data.map(item => item.id === editingItem.id ? newItem : item);
        onChange(newData);
        message.success('Cập nhật sổ văn bằng thành công');
      } else {
        onChange([...data, newItem]);
        message.success(`Tạo sổ văn bằng năm ${nam} thành công`);
      }
      
      setModalVisible(false);
      setEditingItem(null);
      form.resetFields();
    });
  };

  const handleDelete = (id: string) => {
    const sb = data.find(s => s.id === id);
    if (sb && sb.quyetDinhIds.length > 0) {
      message.error(`Không thể xóa sổ văn bằng năm ${sb.nam} vì đã có ${sb.quyetDinhIds.length} quyết định`);
      return;
    }
    const newData = data.filter(item => item.id !== id);
    onChange(newData);
    message.success('Xóa sổ văn bằng thành công');
  };

  const getQuyetDinhBySoVanBang = (soVanBangId: string) => {
    return quyetDinhList.filter(qd => qd.soVanBangId === soVanBangId);
  };

  const columns = [
    {
      title: 'STT',
      key: 'index',
      render: (_: any, __: any, index: number) => index + 1,
      width: 60,
    },
    {
      title: 'Năm',
      dataIndex: 'nam',
      key: 'nam',
      render: (nam: number) => <Tag color="blue">{nam}</Tag>,
    },
    {
      title: 'Số hiệu sổ',
      dataIndex: 'soVanBangId',
      key: 'soVanBangId',
    },
    {
      title: 'Số vào sổ hiện tại',
      dataIndex: 'soVaoSoHienTai',
      key: 'soVaoSoHienTai',
      render: (so: number) => <Tag color="green">{so}</Tag>,
    },
    {
      title: 'Số quyết định',
      key: 'soQuyetDinh',
      render: (_: any, record: SoVanBang) => {
        const qds = getQuyetDinhBySoVanBang(record.id);
        if (qds.length === 0) {
          return <span style={{ color: '#999' }}>Chưa có quyết định</span>;
        }
        return (
          <Space wrap size="small">
            {qds.map(qd => (
              <Tag key={qd.id} color="blue" style={{ marginBottom: 4 }}>
                {qd.soQd}
              </Tag>
            ))}
          </Space>
        );
      },
    },
    {
      title: 'Số lượng quyết định',
      key: 'soLuongQuyetDinh',
      render: (_: any, record: SoVanBang) => {
        const count = getQuyetDinhBySoVanBang(record.id).length;
        return <Tag color={count > 0 ? 'orange' : 'default'}>{count}</Tag>;
      },
    },
    {
      title: 'Thao tác',
      key: 'action',
      width: 150,
      render: (_: any, record: SoVanBang) => (
        <Space>
          <Button 
            icon={<EditOutlined />} 
            onClick={() => {
              setEditingItem(record);
              form.setFieldsValue({ nam: record.nam });
              setModalVisible(true);
            }}
            size="small"
          >
            Sửa
          </Button>
          <Popconfirm
            title={`Bạn có chắc muốn xóa sổ văn bằng năm ${record.nam}?`}
            onConfirm={() => handleDelete(record.id)}
            okText="Có"
            cancelText="Không"
            disabled={record.quyetDinhIds.length > 0}
          >
            <Button 
              icon={<DeleteOutlined />} 
              danger 
              size="small"
              disabled={record.quyetDinhIds.length > 0}
            >
              Xóa
            </Button>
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
        Tạo sổ văn bằng mới
      </Button>

      <Table 
        dataSource={data} 
        columns={columns} 
        rowKey="id"
        pagination={{ pageSize: 5 }}
      />

      <Modal
        title={editingItem ? 'Sửa sổ văn bằng' : 'Tạo sổ văn bằng mới'}
        visible={modalVisible}
        width={400}
        onOk={handleSave}
        onCancel={() => {
          setModalVisible(false);
          setEditingItem(null);
          form.resetFields();
        }}
      >
        <Form form={form} layout="vertical">
          <Form.Item
            name="nam"
            label="Năm"
            rules={[
              { required: true, message: 'Vui lòng nhập năm' },
              { type: 'number', min: 2000, max: 2100, message: 'Năm từ 2000-2100' }
            ]}
          >
            <InputNumber 
              style={{ width: '100%' }} 
              placeholder="VD: 2024"
              disabled={!!editingItem}
            />
          </Form.Item>
          {editingItem && (
            <Form.Item label="Thông tin">
              <Card size="small">
                <p><strong>Số hiệu sổ:</strong> {editingItem.soVanBangId}</p>
                <p><strong>Số vào sổ hiện tại:</strong> {editingItem.soVaoSoHienTai}</p>
                <p><strong>Số quyết định:</strong> {editingItem.quyetDinhIds.length}</p>
              </Card>
            </Form.Item>
          )}
        </Form>
      </Modal>
    </div>
  );
};

export default SoVanBangManager;