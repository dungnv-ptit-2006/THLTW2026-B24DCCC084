// components/CauHoiManager.tsx
import React, { useState } from 'react';
import { Table, Button, Modal, Form, Input, Select, Space, Popconfirm, message, Tag, Card} from 'antd';
import { PlusOutlined, EditOutlined, DeleteOutlined, SearchOutlined } from '@ant-design/icons';
import { CauHoi, MonHoc, KhoiKienThuc, MucDoKho, TimKiemCauHoi } from '../components/types';

const { Option } = Select;
const { TextArea } = Input;

interface Props {
  data: CauHoi[];
  monHocs: MonHoc[];
  khoiKienThucs: KhoiKienThuc[];
  onChange: (data: CauHoi[]) => void;
}

const CauHoiManager: React.FC<Props> = ({ data, monHocs, khoiKienThucs, onChange }) => {
  const [modalVisible, setModalVisible] = useState(false);
  const [editingItem, setEditingItem] = useState<CauHoi | null>(null);
  const [searchParams, setSearchParams] = useState<TimKiemCauHoi>({});
  const [form] = Form.useForm();
  const [searchForm] = Form.useForm();

  const mucDoColors: Record<MucDoKho, string> = {
    'Dễ': 'green',
    'Trung bình': 'blue',
    'Khó': 'orange',
    'Rất khó': 'red'
  };

  const handleSave = () => {
    form.validateFields().then(values => {
      if (editingItem) {
        const newData = data.map(item => 
          item.id === editingItem.id ? { ...item, ...values } : item
        );
        onChange(newData);
        message.success('Cập nhật câu hỏi thành công');
      } else {
        const newItem: CauHoi = {
          id: Date.now().toString(),
          maCauHoi: `CH${Date.now()}`,
          ...values,
          ngayTao: new Date()
        };
        onChange([...data, newItem]);
        message.success('Thêm câu hỏi thành công');
      }
      setModalVisible(false);
      setEditingItem(null);
      form.resetFields();
    });
  };

  const handleDelete = (id: string) => {
    const newData = data.filter(item => item.id !== id);
    onChange(newData);
    message.success('Xóa câu hỏi thành công');
  };

  const handleSearch = (values: TimKiemCauHoi) => {
    setSearchParams(values);
  };

  const resetSearch = () => {
    searchForm.resetFields();
    setSearchParams({});
  };

  const getFilteredData = () => {
    return data.filter(item => {
      if (searchParams.monHocId && item.monHocId !== searchParams.monHocId) return false;
      if (searchParams.mucDo && item.mucDo !== searchParams.mucDo) return false;
      if (searchParams.khoiKienThucId && item.khoiKienThucId !== searchParams.khoiKienThucId) return false;
      if (searchParams.tuKhoa) {
        const keyword = searchParams.tuKhoa.toLowerCase();
        if (!item.noiDung.toLowerCase().includes(keyword) && 
            !item.maCauHoi.toLowerCase().includes(keyword)) return false;
      }
      return true;
    });
  };

  const columns = [
    {
      title: 'STT',
      key: 'index',
      render: (_: any, __: any, index: number) => index + 1,
    },
    {
      title: 'Mã câu hỏi',
      dataIndex: 'maCauHoi',
      key: 'maCauHoi',
    },
    {
      title: 'Môn học',
      key: 'monHoc',
      render: (_: any, record: CauHoi) => {
        const monHoc = monHocs.find(m => m.id === record.monHocId);
        return monHoc?.tenMon;
      },
    },
    {
      title: 'Nội dung',
      dataIndex: 'noiDung',
      key: 'noiDung',
      ellipsis: true,
    },
    {
      title: 'Mức độ',
      dataIndex: 'mucDo',
      key: 'mucDo',
      render: (mucDo: MucDoKho) => (
        <Tag color={mucDoColors[mucDo]}>{mucDo}</Tag>
      ),
    },
    {
      title: 'Khối kiến thức',
      key: 'khoiKienThuc',
      render: (_: any, record: CauHoi) => {
        const kt = khoiKienThucs.find(k => k.id === record.khoiKienThucId);
        return kt?.ten;
      },
    },
    {
      title: 'Thao tác',
      key: 'action',
      render: (_: any, record: CauHoi) => (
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

  const filteredData = getFilteredData();

  return (
    <div>
    
      <Card style={{ marginBottom: 16 }}>
        <Form form={searchForm} layout="inline" onFinish={handleSearch}>
          <Form.Item name="tuKhoa" label="Từ khóa">
            <Input placeholder="Nhập từ khóa..." />
          </Form.Item>
          <Form.Item name="monHocId" label="Môn học">
            <Select placeholder="Chọn môn học" allowClear style={{ width: 200 }}>
              {monHocs.map(mh => (
                <Option key={mh.id} value={mh.id}>{mh.tenMon}</Option>
              ))}
            </Select>
          </Form.Item>
          <Form.Item name="mucDo" label="Mức độ">
            <Select placeholder="Chọn mức độ" allowClear style={{ width: 150 }}>
              <Option value="Dễ">Dễ</Option>
              <Option value="Trung bình">Trung bình</Option>
              <Option value="Khó">Khó</Option>
              <Option value="Rất khó">Rất khó</Option>
            </Select>
          </Form.Item>
          <Form.Item name="khoiKienThucId" label="Khối kiến thức">
            <Select placeholder="Chọn khối kiến thức" allowClear style={{ width: 200 }}>
              {khoiKienThucs.map(kt => (
                <Option key={kt.id} value={kt.id}>{kt.ten}</Option>
              ))}
            </Select>
          </Form.Item>
          <Form.Item>
            <Space>
              <Button type="primary" htmlType="submit" icon={<SearchOutlined />}>
                Tìm kiếm
              </Button>
              <Button onClick={resetSearch}>Reset</Button>
            </Space>
          </Form.Item>
        </Form>
      </Card>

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
        Thêm câu hỏi
      </Button>

      <Table 
        dataSource={filteredData} 
        columns={columns} 
        rowKey="id"
        pagination={{ pageSize: 5 }}
      />

      <Modal
        title={editingItem ? 'Sửa câu hỏi' : 'Thêm câu hỏi'}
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
          <Form.Item
            name="monHocId"
            label="Môn học"
            rules={[{ required: true, message: 'Vui lòng chọn môn học' }]}
          >
            <Select placeholder="Chọn môn học">
              {monHocs.map(mh => (
                <Option key={mh.id} value={mh.id}>{mh.tenMon}</Option>
              ))}
            </Select>
          </Form.Item>
          <Form.Item
            name="noiDung"
            label="Nội dung câu hỏi"
            rules={[{ required: true, message: 'Vui lòng nhập nội dung' }]}
          >
            <TextArea rows={4} />
          </Form.Item>
          <Form.Item
            name="mucDo"
            label="Mức độ khó"
            rules={[{ required: true, message: 'Vui lòng chọn mức độ' }]}
          >
            <Select placeholder="Chọn mức độ">
              <Option value="Dễ">Dễ</Option>
              <Option value="Trung bình">Trung bình</Option>
              <Option value="Khó">Khó</Option>
              <Option value="Rất khó">Rất khó</Option>
            </Select>
          </Form.Item>
          <Form.Item
            name="khoiKienThucId"
            label="Khối kiến thức"
            rules={[{ required: true, message: 'Vui lòng chọn khối kiến thức' }]}
          >
            <Select placeholder="Chọn khối kiến thức">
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

export default CauHoiManager;