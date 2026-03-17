import React, { useState } from 'react';
import { Table, Button, Modal, Form, Input, InputNumber, Select, Space, Popconfirm, message, Card, Rate, Tag, Tabs } from 'antd';
import { PlusOutlined, EditOutlined, DeleteOutlined, ScheduleOutlined } from '@ant-design/icons';
import { NhanVien, LichLamViec, DichVu, DanhGia } from './types';

const { Option } = Select;
const { TabPane } = Tabs;

interface Props {
  data: NhanVien[];
  dichVus: DichVu[];
  danhGias: DanhGia[];
  onChange: (data: NhanVien[]) => void;
}

const NhanVienManager: React.FC<Props> = ({ data, dichVus, danhGias, onChange }) => {
  const [modalVisible, setModalVisible] = useState(false);
  const [lichLamViecVisible, setLichLamViecVisible] = useState(false);
  const [editingItem, setEditingItem] = useState<NhanVien | null>(null);
  const [selectedNhanVien, setSelectedNhanVien] = useState<NhanVien | null>(null);
  const [form] = Form.useForm();
  const [lichForm] = Form.useForm();

  const thuOptions = [
    { value: 2, label: 'Thứ 2' },
    { value: 3, label: 'Thứ 3' },
    { value: 4, label: 'Thứ 4' },
    { value: 5, label: 'Thứ 5' },
    { value: 6, label: 'Thứ 6' },
    { value: 7, label: 'Thứ 7' },
    { value: 8, label: 'Chủ nhật' },
  ];

  const handleSave = () => {
    form.validateFields().then(values => {
      if (editingItem) {
        const newData = data.map(item => 
          item.id === editingItem.id ? { ...item, ...values } : item
        );
        onChange(newData);
        message.success('Cập nhật nhân viên thành công');
      } else {
        const newItem: NhanVien = {
          id: Date.now().toString(),
          maNhanVien: `NV${Date.now()}`,
          lichLamViec: [],
          danhGiaTrungBinh: 0,
          tongDanhGia: 0,
          ...values
        };
        onChange([...data, newItem]);
        message.success('Thêm nhân viên thành công');
      }
      setModalVisible(false);
      setEditingItem(null);
      form.resetFields();
    });
  };

  const handleSaveLichLamViec = () => {
    if (!selectedNhanVien) return;
    
    lichForm.validateFields().then(values => {
      const lichMoi: LichLamViec = {
        thu: values.thu,
        gioBatDau: values.gioBatDau,
        gioKetThuc: values.gioKetThuc,
        nghi: values.nghi || false
      };

      // Kiểm tra trùng lịch
      const exists = selectedNhanVien.lichLamViec.some(
        l => l.thu === lichMoi.thu && l.gioBatDau === lichMoi.gioBatDau
      );

      if (exists) {
        message.warning('Lịch làm việc này đã tồn tại');
        return;
      }

      const updatedNhanVien = {
        ...selectedNhanVien,
        lichLamViec: [...selectedNhanVien.lichLamViec, lichMoi]
      };

      const newData = data.map(item => 
        item.id === selectedNhanVien.id ? updatedNhanVien : item
      );
      
      onChange(newData);
      setSelectedNhanVien(updatedNhanVien);
      lichForm.resetFields();
      message.success('Thêm lịch làm việc thành công');
    });
  };

  const handleDeleteLichLamViec = (index: number) => {
    if (!selectedNhanVien) return;
    
    const newLich = selectedNhanVien.lichLamViec.filter((_, i) => i !== index);
    const updatedNhanVien = { ...selectedNhanVien, lichLamViec: newLich };
    
    const newData = data.map(item => 
      item.id === selectedNhanVien.id ? updatedNhanVien : item
    );
    
    onChange(newData);
    setSelectedNhanVien(updatedNhanVien);
    message.success('Xóa lịch làm việc thành công');
  };

  const handleDelete = (id: string) => {
    const newData = data.filter(item => item.id !== id);
    onChange(newData);
    message.success('Xóa nhân viên thành công');
  };

  const tinhDanhGiaTrungBinh = (nhanVienId: string) => {
    const danhGiaCuaNV = danhGias.filter(d => d.nhanVienId === nhanVienId);
    if (danhGiaCuaNV.length === 0) return 0;
    const tong = danhGiaCuaNV.reduce((sum, d) => sum + d.diem, 0);
    return tong / danhGiaCuaNV.length;
  };

  const columns = [
    {
      title: 'STT',
      key: 'index',
      render: (_: any, __: any, index: number) => index + 1,
      width: 60,
    },
    {
      title: 'Mã NV',
      dataIndex: 'maNhanVien',
      key: 'maNhanVien',
      width: 100,
    },
    {
      title: 'Tên nhân viên',
      dataIndex: 'tenNhanVien',
      key: 'tenNhanVien',
    },
    {
      title: 'SĐT',
      dataIndex: 'soDienThoai',
      key: 'soDienThoai',
    },
    {
      title: 'Chuyên môn',
      key: 'chuyenMon',
      render: (_: any, record: NhanVien) => (
        <span>
          {record.chuyenMon?.map(id => {
            const dv = dichVus.find(d => d.id === id);
            return dv ? <Tag key={id}>{dv.tenDichVu}</Tag> : null;
          })}
        </span>
      ),
    },
    {
      title: 'Đánh giá',
      key: 'danhGia',
      render: (_: any, record: NhanVien) => {
        const diemTB = tinhDanhGiaTrungBinh(record.id);
        return (
          <Space>
            <Rate disabled defaultValue={diemTB} allowHalf />
            <span>({diemTB.toFixed(1)})</span>
          </Space>
        );
      },
    },
    {
      title: 'Giới hạn',
      dataIndex: 'gioiHanKhach',
      key: 'gioiHanKhach',
      render: (limit: number) => `${limit} khách/ngày`,
      width: 120,
    },
    {
      title: 'Thao tác',
      key: 'action',
      width: 200,
      render: (_: any, record: NhanVien) => (
        <Space>
          <Button 
            icon={<ScheduleOutlined />} 
            onClick={() => {
              setSelectedNhanVien(record);
              setLichLamViecVisible(true);
            }}
            size="small"
          >
            Lịch LV
          </Button>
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
        Thêm nhân viên
      </Button>

      <Table 
        dataSource={data} 
        columns={columns} 
        rowKey="id"
        pagination={{ pageSize: 5 }}
      />

      <Modal
        title={editingItem ? 'Sửa nhân viên' : 'Thêm nhân viên'}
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
            name="tenNhanVien"
            label="Tên nhân viên"
            rules={[{ required: true, message: 'Vui lòng nhập tên' }]}
          >
            <Input />
          </Form.Item>
          <Form.Item
            name="soDienThoai"
            label="Số điện thoại"
            rules={[{ required: true, message: 'Vui lòng nhập SĐT' }]}
          >
            <Input />
          </Form.Item>
          <Form.Item
            name="email"
            label="Email"
            rules={[{ type: 'email', message: 'Email không hợp lệ' }]}
          >
            <Input />
          </Form.Item>
          <Form.Item
            name="chuyenMon"
            label="Chuyên môn (dịch vụ có thể thực hiện)"
            rules={[{ required: true, message: 'Vui lòng chọn chuyên môn' }]}
          >
            <Select mode="multiple" placeholder="Chọn dịch vụ">
              {dichVus.map(dv => (
                <Option key={dv.id} value={dv.id}>{dv.tenDichVu}</Option>
              ))}
            </Select>
          </Form.Item>
          <Form.Item
            name="gioiHanKhach"
            label="Giới hạn khách/ngày"
            rules={[{ required: true, message: 'Vui lòng nhập giới hạn' }]}
          >
            <InputNumber min={1} max={20} style={{ width: '100%' }} />
          </Form.Item>
        </Form>
      </Modal>

      <Modal
        title={`Lịch làm việc - ${selectedNhanVien?.tenNhanVien}`}
        visible={lichLamViecVisible}
        onCancel={() => {
          setLichLamViecVisible(false);
          setSelectedNhanVien(null);
        }}
        footer={null}
        width={600}
      >
        {selectedNhanVien && (
          <Tabs defaultActiveKey="1">
            <TabPane tab="Danh sách lịch" key="1">
              <Table
                dataSource={selectedNhanVien.lichLamViec}
                columns={[
                  {
                    title: 'Thứ',
                    dataIndex: 'thu',
                    render: (thu: number) => {
                      const thuObj = thuOptions.find(t => t.value === thu);
                      return thuObj?.label;
                    }
                  },
                  {
                    title: 'Giờ bắt đầu',
                    dataIndex: 'gioBatDau',
                  },
                  {
                    title: 'Giờ kết thúc',
                    dataIndex: 'gioKetThuc',
                  },
                  {
                    title: 'Trạng thái',
                    dataIndex: 'nghi',
                    render: (nghi: boolean) => nghi ? <Tag color="red">Nghỉ</Tag> : <Tag color="green">Làm việc</Tag>
                  },
                  {
                    title: 'Thao tác',
                    key: 'action',
                    render: (_: any, __: any, index: number) => (
                      <Button 
                        danger 
                        size="small"
                        onClick={() => handleDeleteLichLamViec(index)}
                      >
                        Xóa
                      </Button>
                    )
                  }
                ]}
                rowKey={(_, index) => index.toString()}
                pagination={false}
                size="small"
              />
            </TabPane>
            <TabPane tab="Thêm lịch mới" key="2">
              <Form form={lichForm} layout="vertical">
                <Form.Item
                  name="thu"
                  label="Thứ"
                  rules={[{ required: true }]}
                >
                  <Select placeholder="Chọn thứ">
                    {thuOptions.map(thu => (
                      <Option key={thu.value} value={thu.value}>{thu.label}</Option>
                    ))}
                  </Select>
                </Form.Item>
                <Form.Item
                  name="gioBatDau"
                  label="Giờ bắt đầu"
                  rules={[{ required: true }]}
                >
                  <Select placeholder="Chọn giờ">
                    {Array.from({ length: 24 }, (_, i) => {
                      const hour = i.toString().padStart(2, '0');
                      return <Option key={`${hour}:00`} value={`${hour}:00`}>{`${hour}:00`}</Option>;
                    })}
                  </Select>
                </Form.Item>
                <Form.Item
                  name="gioKetThuc"
                  label="Giờ kết thúc"
                  rules={[{ required: true }]}
                >
                  <Select placeholder="Chọn giờ">
                    {Array.from({ length: 24 }, (_, i) => {
                      const hour = i.toString().padStart(2, '0');
                      return <Option key={`${hour}:00`} value={`${hour}:00`}>{`${hour}:00`}</Option>;
                    })}
                  </Select>
                </Form.Item>
                <Form.Item
                  name="nghi"
                  label="Trạng thái"
                  valuePropName="checked"
                >
                  <Select>
                    <Option value={false}>Làm việc</Option>
                    <Option value={true}>Nghỉ</Option>
                  </Select>
                </Form.Item>
                <Form.Item>
                  <Button type="primary" onClick={handleSaveLichLamViec}>
                    Thêm lịch làm việc
                  </Button>
                </Form.Item>
              </Form>
            </TabPane>
          </Tabs>
        )}
      </Modal>
    </div>
  );
};

export default NhanVienManager;