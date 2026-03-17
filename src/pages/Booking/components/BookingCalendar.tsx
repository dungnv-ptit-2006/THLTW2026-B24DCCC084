import React, { useState, useEffect } from 'react';
import { Form, Select, DatePicker, Button, Card, Table, Space, message, Tag, Modal, Input, TimePicker, Row, Col, Descriptions, Tabs} from 'antd';
import { SaveOutlined, CalendarOutlined, CheckCircleOutlined, CloseCircleOutlined, ClockCircleOutlined } from '@ant-design/icons';
import { LichHen, NhanVien, DichVu, TrangThaiLichHen } from './types';
import moment from 'moment';

const { Option } = Select;
const { TextArea } = Input;
const { RangePicker } = DatePicker;

interface Props {
  lichHens: LichHen[];
  nhanViens: NhanVien[];
  dichVus: DichVu[];
  onSaveLichHen: (lichHen: LichHen) => void;
  onUpdateTrangThai?: (id: string, trangThai: TrangThaiLichHen) => void;
}

const DatLichHen: React.FC<Props> = ({
  lichHens,
  nhanViens,
  dichVus,
  onSaveLichHen,
  onUpdateTrangThai
}) => {
  const [form] = Form.useForm();
  const [selectedNgay, setSelectedNgay] = useState<moment.Moment | null>(null);
  const [selectedDichVu, setSelectedDichVu] = useState<string>('');
  const [availableNhanViens, setAvailableNhanViens] = useState<NhanVien[]>([]);
  const [availableGio, setAvailableGio] = useState<string[]>([]);
  const [modalVisible, setModalVisible] = useState(false);
  const [selectedLichHen, setSelectedLichHen] = useState<LichHen | null>(null);
  const [lichHensLocal, setLichHensLocal] = useState<LichHen[]>(lichHens);
  const [searchDate, setSearchDate] = useState<moment.Moment | null>(null);

  useEffect(() => {
    setLichHensLocal(lichHens);
  }, [lichHens]);

  useEffect(() => {
    if (selectedDichVu && selectedNgay) {
      const dichVu = dichVus.find(dv => dv.id === selectedDichVu);
      
      const nvCoChuyenMon = nhanViens.filter(nv => 
        nv.chuyenMon?.includes(selectedDichVu)
      );

      setAvailableNhanViens(nvCoChuyenMon);
    } else {
      setAvailableNhanViens([]);
    }
  }, [selectedDichVu, selectedNgay, nhanViens, dichVus]);

  const handleNhanVienChange = (nhanVienId: string) => {
    if (!selectedNgay || !nhanVienId) return;

    const nhanVien = nhanViens.find(nv => nv.id === nhanVienId);
    const dichVu = dichVus.find(dv => dv.id === selectedDichVu);
    
    if (!nhanVien || !dichVu) return;

    // Lấy thứ trong tuần (2-8)
    const thu = selectedNgay.isoWeekday() + 1; 
    
    // Tìm lịch làm việc của nhân viên theo thứ
    const lichLamViec = nhanVien.lichLamViec.find(llv => llv.thu === thu && !llv.nghi);
    
    if (!lichLamViec) {
      setAvailableGio([]);
      message.warning('Nhân viên không làm việc vào ngày này');
      return;
    }

    // Lấy các lịch hẹn đã có trong ngày
    const lichHenTrongNgay = lichHensLocal.filter(lh => 
      lh.nhanVienId === nhanVienId &&
      moment(lh.ngayHen).isSame(selectedNgay, 'day') &&
      lh.trangThai !== 'huy'
    );

    // Tính số lịch hẹn đã có
    if (lichHenTrongNgay.length >= nhanVien.gioiHanKhach) {
      setAvailableGio([]);
      message.warning('Nhân viên đã đạt giới hạn khách trong ngày');
      return;
    }

    // Tạo các khung giờ có thể đặt
    const gioBatDau = parseInt(lichLamViec.gioBatDau.split(':')[0]);
    const gioKetThuc = parseInt(lichLamViec.gioKetThuc.split(':')[0]);
    const thoiGianDichVu = dichVu.thoiGianThucHien / 60; 
    
    const slots: string[] = [];
    
    for (let gio = gioBatDau; gio <= gioKetThuc - thoiGianDichVu; gio++) {
      const gioStr = gio.toString().padStart(2, '0') + ':00';
      
      const isBooked = lichHenTrongNgay.some(lh => lh.gioHen === gioStr);
      
      if (!isBooked) {
        slots.push(gioStr);
      }
    }
    
    setAvailableGio(slots);
  };

  const handleDatLich = () => {
    form.validateFields().then(values => {
      const dichVu = dichVus.find(dv => dv.id === values.dichVuId);
      if (!dichVu) return;

      // Tính giờ kết thúc
      const [gio, phut] = values.gioHen.split(':').map(Number);
      const thoiGianKetThuc = moment(values.ngayHen)
        .hour(gio)
        .minute(phut)
        .add(dichVu.thoiGianThucHien, 'minutes')
        .format('HH:mm');

      const lichHenMoi: LichHen = {
        id: Date.now().toString(),
        maLichHen: `LH${Date.now()}`,
        khachHang: {
          ten: values.tenKhachHang,
          soDienThoai: values.soDienThoai,
          email: values.email,
          ghiChu: values.ghiChuKhach
        },
        nhanVienId: values.nhanVienId,
        dichVuId: values.dichVuId,
        ngayHen: values.ngayHen.toDate(),
        gioHen: values.gioHen,
        thoiGianKetThuc: thoiGianKetThuc,
        trangThai: 'cho-duyet',
        ngayTao: new Date(),
        ghiChu: values.ghiChu
      };

      onSaveLichHen(lichHenMoi);
      message.success('Đặt lịch thành công, vui lòng chờ xác nhận');
      
      form.resetFields();
      setSelectedNgay(null);
      setSelectedDichVu('');
      setAvailableGio([]);
    });
  };

  const handleUpdateTrangThai = (id: string, trangThai: TrangThaiLichHen) => {
    if (onUpdateTrangThai) {
      onUpdateTrangThai(id, trangThai);
      message.success(`Cập nhật trạng thái thành công`);
    }
  };

  const getTrangThaiTag = (trangThai: TrangThaiLichHen) => {
    const colors = {
      'cho-duyet': 'orange',
      'xac-nhan': 'blue',
      'hoan-thanh': 'green',
      'huy': 'red'
    };
    const texts = {
      'cho-duyet': 'Chờ duyệt',
      'xac-nhan': 'Đã xác nhận',
      'hoan-thanh': 'Hoàn thành',
      'huy': 'Đã hủy'
    };
    return <Tag color={colors[trangThai]}>{texts[trangThai]}</Tag>;
  };

  const formatDate = (date: Date) => {
    return moment(date).format('DD/MM/YYYY HH:mm');
  };

  const filteredLichHens = searchDate 
    ? lichHensLocal.filter(lh => moment(lh.ngayHen).isSame(searchDate, 'day'))
    : lichHensLocal;

  return (
    <div>
      <Tabs defaultActiveKey="1">
        <Tabs.TabPane tab="Đặt lịch mới" key="1">
          <Card title="Thông tin đặt lịch">
            <Form form={form} layout="vertical">
              <Row gutter={16}>
                <Col span={12}>
                  <Form.Item
                    name="tenKhachHang"
                    label="Tên khách hàng"
                    rules={[{ required: true, message: 'Vui lòng nhập tên' }]}
                  >
                    <Input />
                  </Form.Item>
                </Col>
                <Col span={12}>
                  <Form.Item
                    name="soDienThoai"
                    label="Số điện thoại"
                    rules={[{ required: true, message: 'Vui lòng nhập SĐT' }]}
                  >
                    <Input />
                  </Form.Item>
                </Col>
              </Row>

              <Row gutter={16}>
                <Col span={12}>
                  <Form.Item
                    name="email"
                    label="Email"
                  >
                    <Input />
                  </Form.Item>
                </Col>
                <Col span={12}>
                  <Form.Item
                    name="dichVuId"
                    label="Dịch vụ"
                    rules={[{ required: true, message: 'Vui lòng chọn dịch vụ' }]}
                  >
                    <Select 
                      placeholder="Chọn dịch vụ"
                      onChange={(value) => setSelectedDichVu(value)}
                    >
                      {dichVus.map(dv => (
                        <Option key={dv.id} value={dv.id}>
                          {dv.tenDichVu} - {dv.thoiGianThucHien} phút - {new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(dv.gia)}
                        </Option>
                      ))}
                    </Select>
                  </Form.Item>
                </Col>
              </Row>

              <Row gutter={16}>
                <Col span={12}>
                  <Form.Item
                    name="ngayHen"
                    label="Ngày hẹn"
                    rules={[{ required: true, message: 'Vui lòng chọn ngày' }]}
                  >
                    <DatePicker 
                      style={{ width: '100%' }} 
                      format="DD/MM/YYYY"
                      disabledDate={(current) => current && current < moment().startOf('day')}
                      onChange={(date) => setSelectedNgay(date)}
                    />
                  </Form.Item>
                </Col>
                <Col span={12}>
                  <Form.Item
                    name="nhanVienId"
                    label="Nhân viên phục vụ"
                    rules={[{ required: true, message: 'Vui lòng chọn nhân viên' }]}
                  >
                    <Select 
                      placeholder="Chọn nhân viên"
                      onChange={handleNhanVienChange}
                      disabled={!selectedDichVu || !selectedNgay}
                    >
                      {availableNhanViens.map(nv => {
                        const lichHomNay = lichHensLocal.filter(lh => 
                          lh.nhanVienId === nv.id && 
                          moment(lh.ngayHen).isSame(selectedNgay, 'day') &&
                          lh.trangThai !== 'huy'
                        ).length;
                        
                        return (
                          <Option key={nv.id} value={nv.id}>
                            {nv.tenNhanVien} ({lichHomNay}/{nv.gioiHanKhach} khách)
                          </Option>
                        );
                      })}
                    </Select>
                  </Form.Item>
                </Col>
              </Row>

              <Row gutter={16}>
                <Col span={12}>
                  <Form.Item
                    name="gioHen"
                    label="Giờ hẹn"
                    rules={[{ required: true, message: 'Vui lòng chọn giờ' }]}
                  >
                    <Select 
                      placeholder="Chọn giờ" 
                      disabled={availableGio.length === 0}
                    >
                      {availableGio.map(gio => (
                        <Option key={gio} value={gio}>{gio}</Option>
                      ))}
                    </Select>
                  </Form.Item>
                </Col>
                <Col span={12}>
                  <Form.Item
                    name="ghiChu"
                    label="Ghi chú thêm"
                  >
                    <TextArea rows={1} placeholder="Yêu cầu đặc biệt (nếu có)" />
                  </Form.Item>
                </Col>
              </Row>

              <Form.Item>
                <Button type="primary" onClick={handleDatLich}>
                  Đặt lịch hẹn
                </Button>
              </Form.Item>
            </Form>
          </Card>
        </ Tabs.TabPane>

        <Tabs.TabPane tab="Danh sách lịch hẹn" key="2">
          <Card>
            <div style={{ marginBottom: 16 }}>
              <Space>
                <DatePicker 
                  placeholder="Tìm theo ngày"
                  onChange={(date) => setSearchDate(date)}
                  format="DD/MM/YYYY"
                />
                <Button onClick={() => setSearchDate(null)}>Xem tất cả</Button>
              </Space>
            </div>

            <Table
              dataSource={filteredLichHens}
              columns={[
                {
                  title: 'Mã lịch',
                  dataIndex: 'maLichHen',
                  key: 'maLichHen',
                  width: 100,
                },
                {
                  title: 'Khách hàng',
                  key: 'khachHang',
                  render: (_: any, record: LichHen) => (
                    <div>
                      <div><strong>{record.khachHang.ten}</strong></div>
                      <div>{record.khachHang.soDienThoai}</div>
                    </div>
                  ),
                },
                {
                  title: 'Dịch vụ',
                  key: 'dichVu',
                  render: (_: any, record: LichHen) => {
                    const dv = dichVus.find(d => d.id === record.dichVuId);
                    return dv?.tenDichVu;
                  },
                },
                {
                  title: 'Nhân viên',
                  key: 'nhanVien',
                  render: (_: any, record: LichHen) => {
                    const nv = nhanViens.find(n => n.id === record.nhanVienId);
                    return nv?.tenNhanVien;
                  },
                },
                {
                  title: 'Thời gian',
                  key: 'thoiGian',
                  render: (_: any, record: LichHen) => (
                    <div>
                      <div>{moment(record.ngayHen).format('DD/MM/YYYY')}</div>
                      <div>{record.gioHen} - {record.thoiGianKetThuc}</div>
                    </div>
                  ),
                },
                {
                  title: 'Trạng thái',
                  dataIndex: 'trangThai',
                  key: 'trangThai',
                  render: (trangThai: TrangThaiLichHen) => getTrangThaiTag(trangThai),
                },
                {
                  title: 'Thao tác',
                  key: 'action',
                  width: 200,
                  render: (_: any, record: LichHen) => (
                    <Space>
                      <Button 
                        size="small"
                        onClick={() => {
                          setSelectedLichHen(record);
                          setModalVisible(true);
                        }}
                      >
                        Chi tiết
                      </Button>
                      {record.trangThai === 'cho-duyet' && (
                        <>
                          <Button 
                            size="small"
                            type="primary"
                            icon={<CheckCircleOutlined />}
                            onClick={() => handleUpdateTrangThai(record.id, 'xac-nhan')}
                          >
                            Duyệt
                          </Button>
                          <Button 
                            size="small"
                            danger
                            icon={<CloseCircleOutlined />}
                            onClick={() => handleUpdateTrangThai(record.id, 'huy')}
                          >
                            Hủy
                          </Button>
                        </>
                      )}
                      {record.trangThai === 'xac-nhan' && (
                        <Button 
                          size="small"
                          type="primary"
                          icon={<CheckCircleOutlined />}
                          onClick={() => handleUpdateTrangThai(record.id, 'hoan-thanh')}
                        >
                          Hoàn thành
                        </Button>
                      )}
                    </Space>
                  ),
                },
              ]}
              rowKey="id"
              pagination={{ pageSize: 5 }}
            />
          </Card>
        </Tabs.TabPane>
      </Tabs>

      {/* Modal chi tiết lịch hẹn */}
      <Modal
        title={`Chi tiết lịch hẹn: ${selectedLichHen?.maLichHen}`}
        visible={modalVisible}
        onCancel={() => setModalVisible(false)}
        footer={[
          <Button key="close" onClick={() => setModalVisible(false)}>
            Đóng
          </Button>
        ]}
        width={500}
      >
        {selectedLichHen && (
          <Descriptions column={1} bordered>
            <Descriptions.Item label="Mã lịch hẹn">
              {selectedLichHen.maLichHen}
            </Descriptions.Item>
            <Descriptions.Item label="Khách hàng">
              {selectedLichHen.khachHang.ten}
            </Descriptions.Item>
            <Descriptions.Item label="Số điện thoại">
              {selectedLichHen.khachHang.soDienThoai}
            </Descriptions.Item>
            <Descriptions.Item label="Email">
              {selectedLichHen.khachHang.email || 'Không có'}
            </Descriptions.Item>
            <Descriptions.Item label="Dịch vụ">
              {dichVus.find(d => d.id === selectedLichHen.dichVuId)?.tenDichVu}
            </Descriptions.Item>
            <Descriptions.Item label="Nhân viên">
              {nhanViens.find(n => n.id === selectedLichHen.nhanVienId)?.tenNhanVien}
            </Descriptions.Item>
            <Descriptions.Item label="Thời gian">
              {moment(selectedLichHen.ngayHen).format('DD/MM/YYYY')} - {selectedLichHen.gioHen} đến {selectedLichHen.thoiGianKetThuc}
            </Descriptions.Item>
            <Descriptions.Item label="Trạng thái">
              {getTrangThaiTag(selectedLichHen.trangThai)}
            </Descriptions.Item>
            <Descriptions.Item label="Ghi chú">
              {selectedLichHen.ghiChu || selectedLichHen.khachHang.ghiChu || 'Không có'}
            </Descriptions.Item>
            <Descriptions.Item label="Ngày tạo">
              {formatDate(selectedLichHen.ngayTao)}
            </Descriptions.Item>
          </Descriptions>
        )}
      </Modal>
    </div>
  );
};

export default DatLichHen;