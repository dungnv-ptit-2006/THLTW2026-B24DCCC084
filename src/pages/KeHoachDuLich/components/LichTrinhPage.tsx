// LichTrinhPage.tsx - Cập nhật với tính năng chọn điểm đến và tính toán thời gian di chuyển
import React, { useState } from 'react';
import { 
  Card, Button, Modal, Form, Input, DatePicker, Select, 
  Table, Space, Popconfirm, message, Tabs, Row, Col, 
  TimePicker, Tag, Alert, Steps, Divider, Badge, Drawer,
  List, Typography, Progress, Timeline, Statistic 
} from 'antd';
import { 
  PlusOutlined, EditOutlined, DeleteOutlined, 
  ClockCircleOutlined, DollarOutlined, EnvironmentOutlined,
  CalendarOutlined, DragOutlined, CarOutlined
} from '@ant-design/icons';
import { DiemDen, LichTrinh, DiemTrongLichTrinh } from '../components/types';
import moment from 'moment';

const { TabPane } = Tabs;
const { RangePicker } = DatePicker;
const { TextArea } = Input;
const { Title, Text } = Typography;

interface Props {
  lichTrinhs: LichTrinh[];
  diemDens: DiemDen[];
  onSaveLichTrinh: (lichTrinh: LichTrinh) => void;
  onUpdateLichTrinh: (id: string, lichTrinh: LichTrinh) => void;
  onDeleteLichTrinh: (id: string) => void;
}

const calculateDistance = (point1: DiemDen, point2: DiemDen): number => {
  const R = 6371; 
  const lat1 = point1.viDo * Math.PI / 180;
  const lat2 = point2.viDo * Math.PI / 180;
  const dlat = (point2.viDo - point1.viDo) * Math.PI / 180;
  const dlon = (point2.kinhDo - point1.kinhDo) * Math.PI / 180;
  
  const a = Math.sin(dlat/2) * Math.sin(dlat/2) +
            Math.cos(lat1) * Math.cos(lat2) *
            Math.sin(dlon/2) * Math.sin(dlon/2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
  
  return R * c;
};

// Hàm tính thời gian di chuyển (giờ)
const calculateTravelTime = (distance: number, speed: number = 50): number => {
  return distance / speed; // Giờ
};

// Hàm tính chi phí di chuyển
const calculateTravelCost = (distance: number, costPerKm: number = 10000): number => {
  return distance * costPerKm;
};

const LichTrinhPage: React.FC<Props> = ({
  lichTrinhs,
  diemDens,
  onSaveLichTrinh,
  onUpdateLichTrinh,
  onDeleteLichTrinh
}) => {
  const [modalVisible, setModalVisible] = useState(false);
  const [editingLichTrinh, setEditingLichTrinh] = useState<LichTrinh | null>(null);
  const [selectedLichTrinh, setSelectedLichTrinh] = useState<LichTrinh | null>(null);
  const [drawerVisible, setDrawerVisible] = useState(false);
  const [createModalVisible, setCreateModalVisible] = useState(false);
  const [selectedDestinations, setSelectedDestinations] = useState<DiemDen[]>([]);
  const [tempDestinations, setTempDestinations] = useState<DiemDen[]>([]);
  const [travelDetails, setTravelDetails] = useState<{
    distances: number[];
    travelTimes: number[];
    travelCosts: number[];
  }>({ distances: [], travelTimes: [], travelCosts: [] });
  
  const [form] = Form.useForm();
  const [diemForm] = Form.useForm();

  // Xử lý khi chọn điểm đến trong modal tạo lịch trình
  const handleAddDestination = (diemDenId: string) => {
    const diemDen = diemDens.find(d => d.id === diemDenId);
    if (diemDen && !tempDestinations.find(d => d.id === diemDenId)) {
      const newDestinations = [...tempDestinations, diemDen];
      setTempDestinations(newDestinations);
      calculateTravelBetweenPoints(newDestinations);
    }
  };

  const handleRemoveDestination = (id: string) => {
    const newDestinations = tempDestinations.filter(d => d.id !== id);
    setTempDestinations(newDestinations);
    calculateTravelBetweenPoints(newDestinations);
  };

  const handleMoveDestination = (index: number, direction: 'up' | 'down') => {
    if (direction === 'up' && index > 0) {
      const newDestinations = [...tempDestinations];
      [newDestinations[index - 1], newDestinations[index]] = [newDestinations[index], newDestinations[index - 1]];
      setTempDestinations(newDestinations);
      calculateTravelBetweenPoints(newDestinations);
    } else if (direction === 'down' && index < tempDestinations.length - 1) {
      const newDestinations = [...tempDestinations];
      [newDestinations[index + 1], newDestinations[index]] = [newDestinations[index], newDestinations[index + 1]];
      setTempDestinations(newDestinations);
      calculateTravelBetweenPoints(newDestinations);
    }
  };

  // Tính toán khoảng cách, thời gian, chi phí giữa các điểm
  const calculateTravelBetweenPoints = (destinations: DiemDen[]) => {
    const distances: number[] = [];
    const travelTimes: number[] = [];
    const travelCosts: number[] = [];
    
    for (let i = 0; i < destinations.length - 1; i++) {
      const distance = calculateDistance(destinations[i], destinations[i + 1]);
      distances.push(distance);
      travelTimes.push(calculateTravelTime(distance));
      travelCosts.push(calculateTravelCost(distance));
    }
    
    setTravelDetails({ distances, travelTimes, travelCosts });
  };

  // Tính tổng chi phí cho lịch trình
  const calculateTotalBudget = (destinations: DiemDen[]) => {
    let total = 0;
    destinations.forEach(dest => {
      total += dest.chiPhiAnUong + dest.chiPhiDiChuyen + dest.chiPhiLuuTru;
    });
    travelDetails.travelCosts.forEach(cost => {
      total += cost;
    });
    return total;
  };

  // Tính tổng thời gian cho lịch trình
  const calculateTotalTime = (destinations: DiemDen[]) => {
    let total = 0;
    destinations.forEach(dest => {
      total += dest.thoiGianThamQuan;
    });
    travelDetails.travelTimes.forEach(time => {
      total += time * 60; 
    });
    return total;
  };

  const handleCreateLichTrinh = () => {
    form.validateFields().then(values => {
      if (tempDestinations.length === 0) {
        message.warning('Vui lòng chọn ít nhất một điểm đến');
        return;
      }

      const soNgay = moment(values.ngayKetThuc).diff(moment(values.ngayBatDau), 'days') + 1;
      const totalBudget = calculateTotalBudget(tempDestinations);
      const totalTime = calculateTotalTime(tempDestinations);
      
      const diemTrongLichTrinh: DiemTrongLichTrinh[] = [];

      const destinationsPerDay = Math.ceil(tempDestinations.length / soNgay);
      
      tempDestinations.forEach((dest, idx) => {
        const ngay = Math.floor(idx / destinationsPerDay) + 1;
        const thuTu = idx % destinationsPerDay + 1;
        const gioBatDau = 8 + (thuTu - 1) * (dest.thoiGianThamQuan / 60 + 1);
        
        diemTrongLichTrinh.push({
          id: Date.now().toString() + idx,
          diemDenId: dest.id,
          ngay: ngay,
          thuTu: thuTu,
          thoiGianBatDau: `${Math.floor(gioBatDau)}:${Math.round((gioBatDau % 1) * 60)}`.padStart(5, '0'),
          thoiGianKetThuc: `${Math.floor(gioBatDau + dest.thoiGianThamQuan / 60)}:${Math.round(((gioBatDau + dest.thoiGianThamQuan / 60) % 1) * 60)}`.padStart(5, '0'),
          ghiChu: ''
        });
      });

      const newLichTrinh: LichTrinh = {
        id: Date.now().toString(),
        maLichTrinh: `LT${Date.now()}`,
        tenLichTrinh: values.tenLichTrinh,
        ngayBatDau: values.ngayBatDau,
        ngayKetThuc: values.ngayKetThuc,
        soNguoi: values.soNguoi,
        diemTrongLichTrinh: diemTrongLichTrinh,
        nganSachDuKien: values.nganSachDuKien || totalBudget,
        trangThai: 'dang-lap',
        ngayTao: new Date(),
      };
      
      onSaveLichTrinh(newLichTrinh);
      message.success('Tạo lịch trình thành công');
      setCreateModalVisible(false);
      setTempDestinations([]);
      setTravelDetails({ distances: [], travelTimes: [], travelCosts: [] });
      form.resetFields();
    });
  };

  const handleSave = () => {
    form.validateFields().then(values => {
      const soNgay = moment(values.ngayKetThuc).diff(moment(values.ngayBatDau), 'days') + 1;
      
      if (editingLichTrinh) {
        const updated = { ...editingLichTrinh, ...values, soNgay };
        onUpdateLichTrinh(editingLichTrinh.id, updated);
        message.success('Cập nhật lịch trình thành công');
      } else {
        const newLichTrinh: LichTrinh = {
          id: Date.now().toString(),
          maLichTrinh: `LT${Date.now()}`,
          diemTrongLichTrinh: [],
          trangThai: 'dang-lap',
          ngayTao: new Date(),
          ...values,
        };
        onSaveLichTrinh(newLichTrinh);
        message.success('Tạo lịch trình thành công');
      }
      setModalVisible(false);
      setEditingLichTrinh(null);
      form.resetFields();
    });
  };

  const handleAddDiem = () => {
    if (!selectedLichTrinh) return;
    
    diemForm.validateFields().then(values => {
      const diemDen = diemDens.find(d => d.id === values.diemDenId);
      if (!diemDen) return;
      const diemCungNgay = selectedLichTrinh.diemTrongLichTrinh.filter(d => d.ngay === values.ngay);
      const lastDiem = diemCungNgay[diemCungNgay.length - 1];
      
      let thoiGianBatDau = values.thoiGianBatDau;
      if (lastDiem) {
        const lastDiemDen = diemDens.find(d => d.id === lastDiem.diemDenId);
        if (lastDiemDen) {
          const distance = calculateDistance(lastDiemDen, diemDen);
          const travelTime = calculateTravelTime(distance);
          const lastEndTime = moment(lastDiem.thoiGianKetThuc, 'HH:mm');
          const newStartTime = lastEndTime.add(travelTime, 'hours');
          thoiGianBatDau = newStartTime.format('HH:mm');
          
          message.info(`Thời gian di chuyển từ ${lastDiemDen.tenDiaDiem} đến ${diemDen.tenDiaDiem}: ${Math.floor(travelTime)} giờ ${Math.round((travelTime % 1) * 60)} phút`);
        }
      }

      const newDiem: DiemTrongLichTrinh = {
        id: Date.now().toString(),
        diemDenId: values.diemDenId,
        ngay: values.ngay,
        thuTu: diemCungNgay.length + 1,
        thoiGianBatDau: thoiGianBatDau,
        thoiGianKetThuc: values.thoiGianKetThuc.format('HH:mm'),
        ghiChu: values.ghiChu
      };

      const updated = {
        ...selectedLichTrinh,
        diemTrongLichTrinh: [...selectedLichTrinh.diemTrongLichTrinh, newDiem]
      };
      onUpdateLichTrinh(selectedLichTrinh.id, updated);
      setSelectedLichTrinh(updated);
      diemForm.resetFields();
      message.success('Thêm điểm đến thành công');
    });
  };

  const handleRemoveDiem = (diemId: string) => {
    if (!selectedLichTrinh) return;
    const updated = {
      ...selectedLichTrinh,
      diemTrongLichTrinh: selectedLichTrinh.diemTrongLichTrinh.filter(d => d.id !== diemId)
    };
    onUpdateLichTrinh(selectedLichTrinh.id, updated);
    setSelectedLichTrinh(updated);
    message.success('Xóa điểm đến thành công');
  };

  const calculateBudget = (lichTrinh: LichTrinh) => {
    let tong = 0;
    const destinationsInTrip: DiemDen[] = [];
    
    lichTrinh.diemTrongLichTrinh.forEach(diem => {
      const diemDen = diemDens.find(d => d.id === diem.diemDenId);
      if (diemDen) {
        tong += diemDen.chiPhiAnUong + diemDen.chiPhiDiChuyen + diemDen.chiPhiLuuTru;
        destinationsInTrip.push(diemDen);
      }
    });
    
    for (let i = 0; i < destinationsInTrip.length - 1; i++) {
      const distance = calculateDistance(destinationsInTrip[i], destinationsInTrip[i + 1]);
      tong += calculateTravelCost(distance);
    }
    
    return tong;
  };

  const calculateTime = (lichTrinh: LichTrinh) => {
    let tongThoiGian = 0;
    const destinationsInTrip: DiemDen[] = [];
    
    lichTrinh.diemTrongLichTrinh.forEach(diem => {
      const diemDen = diemDens.find(d => d.id === diem.diemDenId);
      if (diemDen) {
        tongThoiGian += diemDen.thoiGianThamQuan;
        destinationsInTrip.push(diemDen);
      }
    });
    
    // Tính thêm thời gian di chuyển giữa các điểm
    for (let i = 0; i < destinationsInTrip.length - 1; i++) {
      const distance = calculateDistance(destinationsInTrip[i], destinationsInTrip[i + 1]);
      tongThoiGian += calculateTravelTime(distance) * 60;
    }
    
    return tongThoiGian;
  };

  const getStatusTag = (status: string) => {
    const config = {
      'dang-lap': { color: 'blue', text: 'Đang lập' },
      'da-hoan-thanh': { color: 'green', text: 'Hoàn thành' },
      'da-huy': { color: 'red', text: 'Đã hủy' }
    };
    const cfg = config[status as keyof typeof config];
    return <Tag color={cfg?.color}>{cfg?.text}</Tag>;
  };

  const columns = [
    { title: 'Mã', dataIndex: 'maLichTrinh', width: 100 },
    { title: 'Tên lịch trình', dataIndex: 'tenLichTrinh' },
    {
      title: 'Thời gian',
      render: (_: any, record: LichTrinh) => (
        `${moment(record.ngayBatDau).format('DD/MM')} - ${moment(record.ngayKetThuc).format('DD/MM/YYYY')}`
      )
    },
    {
      title: 'Số điểm',
      render: (_: any, record: LichTrinh) => record.diemTrongLichTrinh.length
    },
    {
      title: 'Ngân sách',
      render: (_: any, record: LichTrinh) => {
        const budget = calculateBudget(record);
        return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(budget);
      }
    },
    { title: 'Trạng thái', render: (_: any, record: LichTrinh) => getStatusTag(record.trangThai) },
    {
      title: 'Thao tác',
      width: 200,
      render: (_: any, record: LichTrinh) => (
        <Space>
          <Button size="small" onClick={() => { setSelectedLichTrinh(record); setDrawerVisible(true); }}>
            Chi tiết
          </Button>
          <Button size="small" icon={<EditOutlined />} onClick={() => {
            setEditingLichTrinh(record);
            form.setFieldsValue({
              ...record,
              ngayBatDau: moment(record.ngayBatDau),
              ngayKetThuc: moment(record.ngayKetThuc)
            });
            setModalVisible(true);
          }} />
          <Popconfirm title="Xóa lịch trình?" onConfirm={() => onDeleteLichTrinh(record.id)}>
            <Button size="small" danger icon={<DeleteOutlined />} />
          </Popconfirm>
        </Space>
      )
    }
  ];

  return (
    <div>
      <Button 
        type="primary" 
        icon={<PlusOutlined />} 
        onClick={() => {
          setEditingLichTrinh(null);
          form.resetFields();
          setTempDestinations([]);
          setTravelDetails({ distances: [], travelTimes: [], travelCosts: [] });
          setCreateModalVisible(true);
        }}
        style={{ marginBottom: 16 }}
      >
        Tạo lịch trình mới
      </Button>

      <Table 
        dataSource={lichTrinhs} 
        columns={columns} 
        rowKey="id"
        pagination={{ pageSize: 5 }}
      />

      <Modal
        title="Tạo lịch trình mới"
        visible={createModalVisible}
        width={800}
        onOk={handleCreateLichTrinh}
        onCancel={() => {
          setCreateModalVisible(false);
          setTempDestinations([]);
          setTravelDetails({ distances: [], travelTimes: [], travelCosts: [] });
          form.resetFields();
        }}
        okText="Tạo lịch trình"
        cancelText="Hủy"
      >
        <Form form={form} layout="vertical">
          <Form.Item name="tenLichTrinh" label="Tên lịch trình" rules={[{ required: true }]}>
            <Input placeholder="VD: Tour du lịch Đà Nẵng - Hội An" />
          </Form.Item>
          
          <Row gutter={16}>
            <Col span={12}>
              <Form.Item name="soNguoi" label="Số người" rules={[{ required: true }]} initialValue={2}>
                <Select>
                  {[1,2,3,4,5,6,7,8,9,10].map(n => <Select.Option key={n} value={n}>{n} người</Select.Option>)}
                </Select>
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item name="nganSachDuKien" label="Ngân sách dự kiến (VNĐ)">
                <Input type="number" placeholder="Để trống để tự động tính" />
              </Form.Item>
            </Col>
          </Row>

          <Row gutter={16}>
            <Col span={12}>
              <Form.Item name="ngayBatDau" label="Ngày bắt đầu" rules={[{ required: true }]}>
                <DatePicker style={{ width: '100%' }} format="DD/MM/YYYY" />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item name="ngayKetThuc" label="Ngày kết thúc" rules={[{ required: true }]}>
                <DatePicker style={{ width: '100%' }} format="DD/MM/YYYY" />
              </Form.Item>
            </Col>
          </Row>

          <Divider>Chọn điểm đến</Divider>
          
          <Row gutter={16}>
            <Col span={24}>
              <Select
                style={{ width: '100%', marginBottom: 16 }}
                placeholder="Chọn điểm đến để thêm vào lịch trình"
                onChange={handleAddDestination}
                showSearch
                optionFilterProp="children"
              >
                {diemDens.filter(d => d.trangThai === 'hoat-dong' && !tempDestinations.find(td => td.id === d.id)).map(d => (
                  <Select.Option key={d.id} value={d.id}>
                    {d.tenDiaDiem} - {new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(d.chiPhiAnUong + d.chiPhiDiChuyen + d.chiPhiLuuTru)}
                  </Select.Option>
                ))}
              </Select>
            </Col>
          </Row>

          {tempDestinations.length > 0 && (
            <>
              <Card size="small" title="Các điểm đến đã chọn" style={{ marginBottom: 16 }}>
                {tempDestinations.map((dest, idx) => (
                  <div key={dest.id} style={{ 
                    display: 'flex', 
                    justifyContent: 'space-between', 
                    alignItems: 'center',
                    padding: '8px 0',
                    borderBottom: idx < tempDestinations.length - 1 ? '1px solid #f0f0f0' : 'none'
                  }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                      <span style={{ fontWeight: 'bold', width: 30 }}>{idx + 1}</span>
                      <EnvironmentOutlined style={{ color: '#1890ff' }} />
                      <strong>{dest.tenDiaDiem}</strong>
                      <Text type="secondary" style={{ fontSize: 12 }}>
                        (Tham quan: {Math.floor(dest.thoiGianThamQuan / 60)}h{dest.thoiGianThamQuan % 60}p)
                      </Text>
                    </div>
                    <Space>
                      <Button 
                        size="small" 
                        icon={<span>↑</span>} 
                        onClick={() => handleMoveDestination(idx, 'up')}
                        disabled={idx === 0}
                      />
                      <Button 
                        size="small" 
                        icon={<span>↓</span>} 
                        onClick={() => handleMoveDestination(idx, 'down')}
                        disabled={idx === tempDestinations.length - 1}
                      />
                      <Button 
                        size="small" 
                        danger 
                        icon={<DeleteOutlined />} 
                        onClick={() => handleRemoveDestination(dest.id)}
                      />
                    </Space>
                  </div>
                ))}
              </Card>

              {/* Hiển thị thông tin di chuyển */}
              {travelDetails.distances.length > 0 && (
                <Card size="small" title="Thông tin di chuyển giữa các điểm" style={{ marginBottom: 16 }}>
                  {tempDestinations.slice(0, -1).map((dest, idx) => (
                    <div key={idx} style={{ marginBottom: 8 }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                        <CarOutlined style={{ color: '#52c41a' }} />
                        <Text>{dest.tenDiaDiem}</Text>
                        <span>→</span>
                        <Text>{tempDestinations[idx + 1].tenDiaDiem}</Text>
                      </div>
                      <div style={{ marginLeft: 24, fontSize: 12 }}>
                        <Text type="secondary">
                          Khoảng cách: {travelDetails.distances[idx].toFixed(1)} km | 
                          Thời gian: {Math.floor(travelDetails.travelTimes[idx])}h {Math.round((travelDetails.travelTimes[idx] % 1) * 60)}p | 
                          Chi phí: {new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(travelDetails.travelCosts[idx])}
                        </Text>
                      </div>
                    </div>
                  ))}
                </Card>
              )}

              {/* Hiển thị tổng quan ngân sách */}
              <Card size="small" title="Tổng quan dự kiến">
                <Row gutter={16}>
                  <Col span={12}>
                    <Statistic 
                      title="Tổng chi phí" 
                      value={calculateTotalBudget(tempDestinations)}
                      formatter={(value) => new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(value as number)}
                    />
                  </Col>
                  <Col span={12}>
                    <Statistic 
                      title="Tổng thời gian" 
                      value={Math.floor(calculateTotalTime(tempDestinations) / 60)}
                      suffix={`giờ ${Math.round(calculateTotalTime(tempDestinations) % 60)} phút`}
                    />
                  </Col>
                </Row>
                <Progress 
                  percent={Math.min(100, Math.round((calculateTotalBudget(tempDestinations)) / (form.getFieldValue('nganSachDuKien') || 1) * 100))}
                  status={form.getFieldValue('nganSachDuKien') && calculateTotalBudget(tempDestinations) > form.getFieldValue('nganSachDuKien') ? 'exception' : 'active'}
                  style={{ marginTop: 16 }}
                />
              </Card>
            </>
          )}
        </Form>
      </Modal>

      <Modal
        title={editingLichTrinh ? 'Sửa lịch trình' : 'Tạo lịch trình cơ bản'}
        visible={modalVisible}
        width={600}
        onOk={handleSave}
        onCancel={() => {
          setModalVisible(false);
          setEditingLichTrinh(null);
          form.resetFields();
        }}
      >
        <Form form={form} layout="vertical">
          <Form.Item name="tenLichTrinh" label="Tên lịch trình" rules={[{ required: true }]}>
            <Input />
          </Form.Item>
          <Form.Item name="soNguoi" label="Số người" rules={[{ required: true }]} initialValue={1}>
            <Select>
              {[1,2,3,4,5,6,7,8,9,10].map(n => <Select.Option key={n} value={n}>{n} người</Select.Option>)}
            </Select>
          </Form.Item>
          <Form.Item name="ngayBatDau" label="Ngày bắt đầu" rules={[{ required: true }]}>
            <DatePicker style={{ width: '100%' }} format="DD/MM/YYYY" />
          </Form.Item>
          <Form.Item name="ngayKetThuc" label="Ngày kết thúc" rules={[{ required: true }]}>
            <DatePicker style={{ width: '100%' }} format="DD/MM/YYYY" />
          </Form.Item>
          <Form.Item name="nganSachDuKien" label="Ngân sách dự kiến (VNĐ)">
            <Input type="number" />
          </Form.Item>
        </Form>
      </Modal>

      <Drawer
        title={`Chi tiết lịch trình: ${selectedLichTrinh?.tenLichTrinh}`}
        visible={drawerVisible}
        onClose={() => setDrawerVisible(false)}
        width={window.innerWidth < 768 ? '100%' : 600}
      >
        {selectedLichTrinh && (
          <>
            <Card size="small" style={{ marginBottom: 16 }}>
              <Row gutter={16}>
                <Col span={12}>
                  <div><CalendarOutlined /> {moment(selectedLichTrinh.ngayBatDau).format('DD/MM/YYYY')} - {moment(selectedLichTrinh.ngayKetThuc).format('DD/MM/YYYY')}</div>
                  <div><EnvironmentOutlined /> {selectedLichTrinh.diemTrongLichTrinh.length} điểm đến</div>
                </Col>
                <Col span={12}>
                  <div><DollarOutlined /> Ngân sách: {new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(calculateBudget(selectedLichTrinh))}</div>
                  <div><ClockCircleOutlined /> Tổng thời gian: {Math.floor(calculateTime(selectedLichTrinh) / 60)} giờ {Math.round(calculateTime(selectedLichTrinh) % 60)} phút</div>
                </Col>
              </Row>
            </Card>

            <Divider>Thêm điểm đến</Divider>
            <Form form={diemForm} layout="vertical" size="small">
              <Form.Item name="diemDenId" label="Điểm đến" rules={[{ required: true }]}>
                <Select placeholder="Chọn điểm đến" showSearch optionFilterProp="children">
                  {diemDens.filter(d => d.trangThai === 'hoat-dong').map(d => (
                    <Select.Option key={d.id} value={d.id}>{d.tenDiaDiem}</Select.Option>
                  ))}
                </Select>
              </Form.Item>
              <Row gutter={8}>
                <Col span={12}>
                  <Form.Item name="ngay" label="Ngày" rules={[{ required: true }]}>
                    <Select>
                      {Array.from({ length: moment(selectedLichTrinh.ngayKetThuc).diff(moment(selectedLichTrinh.ngayBatDau), 'days') + 1 }, (_, i) => (
                        <Select.Option key={i + 1} value={i + 1}>Ngày {i + 1}</Select.Option>
                      ))}
                    </Select>
                  </Form.Item>
                </Col>
                <Col span={6}>
                  <Form.Item name="thoiGianBatDau" label="Bắt đầu" rules={[{ required: true }]}>
                    <TimePicker format="HH:mm" style={{ width: '100%' }} />
                  </Form.Item>
                </Col>
                <Col span={6}>
                  <Form.Item name="thoiGianKetThuc" label="Kết thúc" rules={[{ required: true }]}>
                    <TimePicker format="HH:mm" style={{ width: '100%' }} />
                  </Form.Item>
                </Col>
              </Row>
              <Form.Item name="ghiChu" label="Ghi chú">
                <TextArea rows={2} />
              </Form.Item>
              <Form.Item>
                <Button type="primary" onClick={handleAddDiem} block>Thêm điểm đến</Button>
              </Form.Item>
            </Form>

            <Divider>Lịch trình chi tiết</Divider>
            {Array.from({ length: moment(selectedLichTrinh.ngayKetThuc).diff(moment(selectedLichTrinh.ngayBatDau), 'days') + 1 }, (_, i) => i + 1).map(ngay => {
              const diemNgay = selectedLichTrinh.diemTrongLichTrinh.filter(d => d.ngay === ngay).sort((a,b) => a.thuTu - b.thuTu);
              if (diemNgay.length === 0) return null;
              
              return (
                <Card key={ngay} size="small" title={`Ngày ${ngay}`} style={{ marginBottom: 16 }}>
                  <Timeline mode="left">
                    {diemNgay.map((diem, idx) => {
                      const diemDen = diemDens.find(d => d.id === diem.diemDenId);
                      const prevDiem = idx > 0 ? diemNgay[idx - 1] : null;
                      const prevDiemDen = prevDiem ? diemDens.find(d => d.id === prevDiem.diemDenId) : null;
                      const travelInfo = prevDiemDen && diemDen ? calculateDistance(prevDiemDen, diemDen) : null;
                      
                      return (
                        <Timeline.Item
                          key={diem.id}
                          label={`${diem.thoiGianBatDau} - ${diem.thoiGianKetThuc}`}
                          color="blue"
                        >
                          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                            <div>
                              <strong>{diemDen?.tenDiaDiem}</strong>
                              <div style={{ fontSize: 12, color: '#666' }}>{diemDen?.moTa}</div>
                              {diem.ghiChu && <Text type="secondary" style={{ fontSize: 12 }}>📝 {diem.ghiChu}</Text>}
                              {travelInfo && travelInfo > 0 && (
                                <div style={{ fontSize: 11, color: '#52c41a', marginTop: 4 }}>
                                  <CarOutlined /> Di chuyển từ điểm trước: {travelInfo.toFixed(1)}km
                                </div>
                              )}
                            </div>
                            <Button 
                              size="small" 
                              danger 
                              icon={<DeleteOutlined />} 
                              onClick={() => handleRemoveDiem(diem.id)}
                            />
                          </div>
                        </Timeline.Item>
                      );
                    })}
                  </Timeline>
                </Card>
              );
            })}

            {selectedLichTrinh.diemTrongLichTrinh.length === 0 && (
              <Alert message="Chưa có điểm đến nào" description="Hãy thêm các điểm đến vào lịch trình của bạn" type="info" />
            )}
          </>
        )}
      </Drawer>
    </div>
  );
};

export default LichTrinhPage;