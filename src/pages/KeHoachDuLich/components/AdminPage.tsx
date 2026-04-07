import React, { useState } from 'react';
import {
  Card, Table, Button, Modal, Form, Input, InputNumber, Select, 
  Space, Popconfirm, message, Tabs, Row, Col, Statistic, Upload,
  Image, Rate, Tag, Switch, DatePicker
} from 'antd';
import {
  PlusOutlined, EditOutlined, DeleteOutlined, UploadOutlined,
  PictureOutlined, DollarOutlined, EnvironmentOutlined, RiseOutlined
} from '@ant-design/icons';
import { DiemDen, LichTrinh, LoaiHinhDuLich } from '../components/types';
import moment from 'moment';

const { TabPane } = Tabs;
const { TextArea } = Input;
const { Option } = Select;

interface Props {
  diemDens: DiemDen[];
  lichTrinhs: LichTrinh[];
  onUpdateDiemDen: (data: DiemDen[]) => void;
}

const AdminPage: React.FC<Props> = ({ diemDens, lichTrinhs, onUpdateDiemDen }) => {
  const [modalVisible, setModalVisible] = useState(false);
  const [editingItem, setEditingItem] = useState<DiemDen | null>(null);
  const [form] = Form.useForm();

  const loaiHinhOptions: { value: LoaiHinhDuLich; label: string }[] = [
    { value: 'bien', label: 'Biển' },
    { value: 'nui', label: 'Núi' },
    { value: 'thanh-pho', label: 'Thành phố' },
    { value: 'nong-thon', label: 'Nông thôn' },
    { value: 'van-hoa', label: 'Văn hóa' },
  ];

  const handleSave = () => {
    form.validateFields().then(values => {
      if (editingItem) {
        const newData = diemDens.map(item =>
          item.id === editingItem.id ? { ...item, ...values } : item
        );
        onUpdateDiemDen(newData);
        message.success('Cập nhật điểm đến thành công');
      } else {
        const newItem: DiemDen = {
          id: Date.now().toString(),
          maDiaDiem: `DD${Date.now()}`,
          soLuotDanhGia: 0,
          rating: 0,
          ...values
        };
        onUpdateDiemDen([...diemDens, newItem]);
        message.success('Thêm điểm đến thành công');
      }
      setModalVisible(false);
      setEditingItem(null);
      form.resetFields();
    });
  };

  const handleDelete = (id: string) => {
    const newData = diemDens.filter(item => item.id !== id);
    onUpdateDiemDen(newData);
    message.success('Xóa điểm đến thành công');
  };

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(value);
  };

  const getTotalLichTrinhByDiemDen = (diemDenId: string) => {
    return lichTrinhs.filter(lt => 
      lt.diemTrongLichTrinh.some(d => d.diemDenId === diemDenId)
    ).length;
  };

  const getTotalRevenue = () => {
    let total = 0;
    lichTrinhs.forEach(lt => {
      lt.diemTrongLichTrinh.forEach(diem => {
        const diemDen = diemDens.find(d => d.id === diem.diemDenId);
        if (diemDen) {
          total += diemDen.chiPhiAnUong + diemDen.chiPhiDiChuyen + diemDen.chiPhiLuuTru;
        }
      });
    });
    return total;
  };

  const getRevenueByMonth = () => {
    const monthMap = new Map<string, number>();
    lichTrinhs.forEach(lt => {
      const month = moment(lt.ngayTao).format('MM/YYYY');
      let revenue = 0;
      lt.diemTrongLichTrinh.forEach(diem => {
        const diemDen = diemDens.find(d => d.id === diem.diemDenId);
        if (diemDen) {
          revenue += diemDen.chiPhiAnUong + diemDen.chiPhiDiChuyen + diemDen.chiPhiLuuTru;
        }
      });
      monthMap.set(month, (monthMap.get(month) || 0) + revenue);
    });
    return Array.from(monthMap.entries())
      .map(([month, revenue]) => ({ month, revenue }))
      .sort((a, b) => a.month.localeCompare(b.month));
  };

  const getPopularDestinations = () => {
    const countMap = new Map<string, number>();
    lichTrinhs.forEach(lt => {
      const uniqueDestinations = new Set(lt.diemTrongLichTrinh.map(d => d.diemDenId));
      uniqueDestinations.forEach(id => {
        countMap.set(id, (countMap.get(id) || 0) + 1);
      });
    });
    return Array.from(countMap.entries())
      .map(([id, count]) => {
        const diemDen = diemDens.find(d => d.id === id);
        return { diemDenId: id, tenDiaDiem: diemDen?.tenDiaDiem || '', soLuot: count };
      })
      .sort((a, b) => b.soLuot - a.soLuot)
      .slice(0, 5);
  };

  const columns = [
    { title: 'Mã', dataIndex: 'maDiaDiem', width: 100 },
    { title: 'Tên điểm đến', dataIndex: 'tenDiaDiem' },
    {
      title: 'Hình ảnh',
      render: (_: any, record: DiemDen) => (
        <Image src={record.hinhAnh} width={50} height={50} style={{ objectFit: 'cover' }} />
      )
    },
    {
      title: 'Loại hình',
      render: (_: any, record: DiemDen) => (
        record.loaiHinh.map(lh => {
          const opt = loaiHinhOptions.find(o => o.value === lh);
          return <Tag key={lh}>{opt?.label}</Tag>;
        })
      )
    },
    {
      title: 'Chi phí (VNĐ)',
      render: (_: any, record: DiemDen) => (
        <div>
          <div> {formatCurrency(record.chiPhiAnUong)}</div>
          <div> {formatCurrency(record.chiPhiDiChuyen)}</div>
          <div>{formatCurrency(record.chiPhiLuuTru)}</div>
        </div>
      )
    },
    {
      title: 'Rating',
      render: (_: any, record: DiemDen) => <Rate disabled defaultValue={record.rating} allowHalf />
    },
    {
      title: 'Lượt chọn',
      render: (_: any, record: DiemDen) => getTotalLichTrinhByDiemDen(record.id)
    },
    {
      title: 'Thao tác',
      width: 150,
      render: (_: any, record: DiemDen) => (
        <Space>
          <Button icon={<EditOutlined />} onClick={() => {
            setEditingItem(record);
            form.setFieldsValue(record);
            setModalVisible(true);
          }} size="small" />
          <Popconfirm title="Xóa điểm đến?" onConfirm={() => handleDelete(record.id)}>
            <Button icon={<DeleteOutlined />} danger size="small" />
          </Popconfirm>
        </Space>
      )
    }
  ];

  const revenueByMonth = getRevenueByMonth();
  const popularDestinations = getPopularDestinations();

  return (
    <div>
      <Tabs defaultActiveKey="1">
        <TabPane tab="Thống kê" key="1">
          <Row gutter={[16, 16]}>
            <Col xs={24} sm={12} lg={6}>
              <Card>
                <Statistic title="Tổng lịch trình" value={lichTrinhs.length} prefix={<RiseOutlined />} />
              </Card>
            </Col>
            <Col xs={24} sm={12} lg={6}>
              <Card>
                <Statistic title="Tổng điểm đến" value={diemDens.length} prefix={<EnvironmentOutlined />} />
              </Card>
            </Col>
            <Col xs={24} sm={12} lg={6}>
              <Card>
                <Statistic 
                  title="Doanh thu dự kiến" 
                  value={formatCurrency(getTotalRevenue())} 
                  prefix={<DollarOutlined />}
                />
              </Card>
            </Col>
            <Col xs={24} sm={12} lg={6}>
              <Card>
                <Statistic 
                  title="Lịch trình hoàn thành" 
                  value={lichTrinhs.filter(lt => lt.trangThai === 'da-hoan-thanh').length}
                />
              </Card>
            </Col>
          </Row>

          <Row gutter={[16, 16]} style={{ marginTop: 16 }}>
            <Col xs={24} lg={12}>
              <Card title="Doanh thu theo tháng">
                {revenueByMonth.length > 0 ? (
                  <Table
                    dataSource={revenueByMonth}
                    columns={[
                      { title: 'Tháng', dataIndex: 'month' },
                      { title: 'Doanh thu', dataIndex: 'revenue', render: (val) => formatCurrency(val) }
                    ]}
                    pagination={false}
                    size="small"
                  />
                ) : (
                  <div style={{ textAlign: 'center', padding: 20 }}>Chưa có dữ liệu</div>
                )}
              </Card>
            </Col>
            <Col xs={24} lg={12}>
              <Card title="Điểm đến phổ biến">
                {popularDestinations.length > 0 ? (
                  <Table
                    dataSource={popularDestinations}
                    columns={[
                      { title: 'Điểm đến', dataIndex: 'tenDiaDiem' },
                      { title: 'Số lượt chọn', dataIndex: 'soLuot' }
                    ]}
                    pagination={false}
                    size="small"
                  />
                ) : (
                  <div style={{ textAlign: 'center', padding: 20 }}>Chưa có dữ liệu</div>
                )}
              </Card>
            </Col>
          </Row>
        </TabPane>

        <TabPane tab="Quản lý điểm đến" key="2">
          <Button 
            type="primary" 
            icon={<PlusOutlined />} 
            onClick={() => {
              setEditingItem(null);
              form.resetFields();
              form.setFieldsValue({ trangThai: 'hoat-dong', loaiHinh: [] });
              setModalVisible(true);
            }}
            style={{ marginBottom: 16 }}
          >
            Thêm điểm đến
          </Button>

          <Table 
            dataSource={diemDens} 
            columns={columns} 
            rowKey="id"
            pagination={{ pageSize: 5 }}
            scroll={{ x: true }}
          />
        </TabPane>
      </Tabs>

      <Modal
        title={editingItem ? 'Sửa điểm đến' : 'Thêm điểm đến'}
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
              <Form.Item name="tenDiaDiem" label="Tên điểm đến" rules={[{ required: true }]}>
                <Input />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item name="diaChi" label="Địa chỉ" rules={[{ required: true }]}>
                <Input />
              </Form.Item>
            </Col>
          </Row>

          <Form.Item name="loaiHinh" label="Loại hình du lịch" rules={[{ required: true }]}>
            <Select mode="multiple">
              {loaiHinhOptions.map(opt => (
                <Option key={opt.value} value={opt.value}>{opt.label}</Option>
              ))}
            </Select>
          </Form.Item>

          <Form.Item name="hinhAnh" label="URL hình ảnh" rules={[{ required: true }]}>
            <Input placeholder="https://..." />
          </Form.Item>

          <Form.Item name="moTa" label="Mô tả">
            <TextArea rows={3} />
          </Form.Item>

          <Row gutter={16}>
            <Col span={8}>
              <Form.Item name="chiPhiAnUong" label="Chi phí ăn uống (VNĐ)" rules={[{ required: true }]}>
                <InputNumber min={0} step={50000} style={{ width: '100%' }} />
              </Form.Item>
            </Col>
            <Col span={8}>
              <Form.Item name="chiPhiDiChuyen" label="Chi phí di chuyển (VNĐ)" rules={[{ required: true }]}>
                <InputNumber min={0} step={50000} style={{ width: '100%' }} />
              </Form.Item>
            </Col>
            <Col span={8}>
              <Form.Item name="chiPhiLuuTru" label="Chi phí lưu trú (VNĐ)" rules={[{ required: true }]}>
                <InputNumber min={0} step={50000} style={{ width: '100%' }} />
              </Form.Item>
            </Col>
          </Row>

          <Row gutter={16}>
            <Col span={12}>
              <Form.Item name="thoiGianThamQuan" label="Thời gian tham quan (phút)" rules={[{ required: true }]}>
                <InputNumber min={30} step={30} style={{ width: '100%' }} />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item name="trangThai" label="Trạng thái" initialValue="hoat-dong">
                <Select>
                  <Option value="hoat-dong">Hoạt động</Option>
                  <Option value="tam-dung">Tạm dừng</Option>
                </Select>
              </Form.Item>
            </Col>
          </Row>
        </Form>
      </Modal>
    </div>
  );
};

export default AdminPage;