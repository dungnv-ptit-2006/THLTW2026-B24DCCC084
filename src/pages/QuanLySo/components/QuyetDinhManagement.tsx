import React, { useState } from 'react';
import { Table, Button, Modal, Form, Input, DatePicker, Select, message, Space, Popconfirm, Card, Tag } from 'antd';
import { PlusOutlined, EditOutlined, DeleteOutlined, FileTextOutlined } from '@ant-design/icons';
import { QuyetDinhTotNghiep, SoVanBang } from '../components/types';
import moment from 'moment';

const { TextArea } = Input;

interface Props {
  data: QuyetDinhTotNghiep[];
  soVanBangList: SoVanBang[];
  onChange: (data: QuyetDinhTotNghiep[]) => void;
  onUpdateSoVanBang?: (soVanBangId: string, quyetDinhId: string, isAdding: boolean) => void; // Thêm prop mới
}

const QuyetDinhManager: React.FC<Props> = ({ data, soVanBangList, onChange, onUpdateSoVanBang }) => {
  const [modalVisible, setModalVisible] = useState(false);
  const [editingItem, setEditingItem] = useState<QuyetDinhTotNghiep | null>(null);
  const [form] = Form.useForm();

  const handleSave = () => {
    form.validateFields().then(values => {
      const newItem: QuyetDinhTotNghiep = {
        id: editingItem ? editingItem.id : Date.now().toString(),
        soQd: values.soQd,
        ngayBanHanh: values.ngayBanHanh.toDate(),
        trichYeu: values.trichYeu,
        soVanBangId: values.soVanBangId,
        soLanTraCuu: editingItem ? editingItem.soLanTraCuu : 0
      };

      if (editingItem) {
        if (editingItem.soVanBangId !== values.soVanBangId) {
          if (onUpdateSoVanBang) {
            onUpdateSoVanBang(editingItem.soVanBangId, editingItem.id, false);
            onUpdateSoVanBang(values.soVanBangId, newItem.id, true);
          }
        }
        const newData = data.map(item => item.id === editingItem.id ? newItem : item);
        onChange(newData);
        message.success('Cập nhật quyết định thành công');
      } else {
        // Thêm mới: cập nhật quyết địnhIds của sổ văn bằng
        if (onUpdateSoVanBang) {
          onUpdateSoVanBang(values.soVanBangId, newItem.id, true);
        }
        onChange([...data, newItem]);
        message.success('Thêm quyết định thành công');
      }
      
      setModalVisible(false);
      setEditingItem(null);
      form.resetFields();
    });
  };

  const handleDelete = (id: string) => {
    const quyetDinh = data.find(q => q.id === id);
    if (quyetDinh && onUpdateSoVanBang) {
      // Xóa quyết định khỏi sổ văn bằng
      onUpdateSoVanBang(quyetDinh.soVanBangId, id, false);
    }
    const newData = data.filter(item => item.id !== id);
    onChange(newData);
    message.success('Xóa quyết định thành công');
  };

  const getSoVanBangByNam = (soVanBangId: string) => {
    const sb = soVanBangList.find(s => s.id === soVanBangId);
    return sb ? `Sổ năm ${sb.nam}` : 'Chưa xác định';
  };

  const columns = [
    {
      title: 'STT',
      key: 'index',
      render: (_: any, __: any, index: number) => index + 1,
      width: 60,
    },
    {
      title: 'Số quyết định',
      dataIndex: 'soQd',
      key: 'soQd',
    },
    {
      title: 'Ngày ban hành',
      dataIndex: 'ngayBanHanh',
      key: 'ngayBanHanh',
      render: (date: Date) => moment(date).format('DD/MM/YYYY'),
    },
    {
      title: 'Trích yếu',
      dataIndex: 'trichYeu',
      key: 'trichYeu',
      ellipsis: true,
    },
    {
      title: 'Sổ văn bằng',
      key: 'soVanBang',
      render: (_: any, record: QuyetDinhTotNghiep) => getSoVanBangByNam(record.soVanBangId),
    },
    {
      title: 'Lượt tra cứu',
      dataIndex: 'soLanTraCuu',
      key: 'soLanTraCuu',
      render: (count: number) => <Tag color="blue">{count}</Tag>,
    },
    {
      title: 'Thao tác',
      key: 'action',
      width: 150,
      render: (_: any, record: QuyetDinhTotNghiep) => (
        <Space>
          <Button 
            icon={<EditOutlined />} 
            onClick={() => {
              setEditingItem(record);
              form.setFieldsValue({
                ...record,
                ngayBanHanh: moment(record.ngayBanHanh)
              });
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
        Thêm quyết định tốt nghiệp
      </Button>

      <Table 
        dataSource={data} 
        columns={columns} 
        rowKey="id"
        pagination={{ pageSize: 5 }}
      />

      <Modal
        title={editingItem ? 'Sửa quyết định' : 'Thêm quyết định tốt nghiệp'}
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
            name="soQd"
            label="Số quyết định"
            rules={[{ required: true, message: 'Vui lòng nhập số quyết định' }]}
          >
            <Input placeholder="VD: 123/QĐ-ĐHKT" />
          </Form.Item>
          <Form.Item
            name="ngayBanHanh"
            label="Ngày ban hành"
            rules={[{ required: true, message: 'Vui lòng chọn ngày ban hành' }]}
          >
            <DatePicker format="DD/MM/YYYY" style={{ width: '100%' }} />
          </Form.Item>
          <Form.Item
            name="soVanBangId"
            label="Sổ văn bằng"
            rules={[{ required: true, message: 'Vui lòng chọn sổ văn bằng' }]}
          >
            <Select placeholder="Chọn sổ văn bằng">
              {soVanBangList.map(sb => (
                <Select.Option key={sb.id} value={sb.id}>
                  Sổ văn bằng năm {sb.nam}
                </Select.Option>
              ))}
            </Select>
          </Form.Item>
          <Form.Item
            name="trichYeu"
            label="Trích yếu"
            rules={[{ required: true, message: 'Vui lòng nhập trích yếu' }]}
          >
            <TextArea rows={3} placeholder="Nội dung quyết định..." />
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
};

export default QuyetDinhManager;