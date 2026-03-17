// components/DanhGiaManager.tsx
import React, { useState } from 'react';
import { Card, Rate, Input, Button, List, Avatar, Modal, Form, message, Tag, Tabs, Statistic, Row, Col, Space } from 'antd';
import { UserOutlined, MessageOutlined, StarOutlined } from '@ant-design/icons';
import { DanhGia, LichHen, NhanVien, DichVu } from './types';
import moment from 'moment';

const { TextArea } = Input;
const { TabPane } = Tabs;

interface Props {
  danhGias: DanhGia[];
  lichHens: LichHen[];
  nhanViens: NhanVien[];
  dichVus: DichVu[];
  onAddDanhGia: (danhGia: DanhGia) => void;
  onPhanHoi: (id: string, phanHoi: string) => void;
}

const DanhGiaManager: React.FC<Props> = ({
  danhGias,
  lichHens,
  nhanViens,
  dichVus,
  onAddDanhGia,
  onPhanHoi
}) => {
  const [modalVisible, setModalVisible] = useState(false);
  const [phanHoiModalVisible, setPhanHoiModalVisible] = useState(false);
  const [selectedDanhGia, setSelectedDanhGia] = useState<DanhGia | null>(null);
  const [form] = Form.useForm();
  const [phanHoiForm] = Form.useForm();

  const lichHenChuaDanhGia = lichHens.filter(lh => 
    lh.trangThai === 'hoan-thanh' && 
    !danhGias.some(dg => dg.lichHenId === lh.id)
  );

  const handleDanhGia = () => {
    form.validateFields().then(values => {
      const lichHen = lichHens.find(lh => lh.id === values.lichHenId);
      if (!lichHen) return;

      const danhGiaMoi: DanhGia = {
        id: Date.now().toString(),
        lichHenId: values.lichHenId,
        nhanVienId: lichHen.nhanVienId,
        khachHang: {
          ten: lichHen.khachHang.ten,
          soDienThoai: lichHen.khachHang.soDienThoai
        },
        diem: values.diem,
        nhanXet: values.nhanXet,
        ngayDanhGia: new Date()
      };

      onAddDanhGia(danhGiaMoi);
      message.success('Cảm ơn bạn đã đánh giá!');
      setModalVisible(false);
      form.resetFields();
    });
  };

  const handlePhanHoi = () => {
    phanHoiForm.validateFields().then(values => {
      if (selectedDanhGia) {
        onPhanHoi(selectedDanhGia.id, values.phanHoi);
        message.success('Phản hồi thành công');
        setPhanHoiModalVisible(false);
        setSelectedDanhGia(null);
        phanHoiForm.resetFields();
      }
    });
  };

  const thongKeTheoNhanVien = nhanViens.map(nv => {
    const danhGiaNV = danhGias.filter(dg => dg.nhanVienId === nv.id);
    const tongDiem = danhGiaNV.reduce((sum, dg) => sum + dg.diem, 0);
    const diemTB = danhGiaNV.length > 0 ? tongDiem / danhGiaNV.length : 0;
    
    return {
      ...nv,
      soDanhGia: danhGiaNV.length,
      diemTrungBinh: diemTB
    };
  });

  return (
    <div>
      <Tabs defaultActiveKey="1">
        <TabPane tab="Đánh giá mới" key="1">
          <Card title="Lịch hẹn hoàn thành chưa đánh giá">
            {lichHenChuaDanhGia.length === 0 ? (
              <div style={{ textAlign: 'center', padding: 20 }}>
                <StarOutlined style={{ fontSize: 48, color: '#ccc' }} />
                <p>Không có lịch hẹn nào cần đánh giá</p>
              </div>
            ) : (
              <List
                dataSource={lichHenChuaDanhGia}
                renderItem={(item) => {
                  const nv = nhanViens.find(n => n.id === item.nhanVienId);
                  const dv = dichVus.find(d => d.id === item.dichVuId);
                  
                  return (
                    <List.Item
                      actions={[
                        <Button 
                          type="primary" 
                          onClick={() => {
                            setModalVisible(true);
                            form.setFieldsValue({ lichHenId: item.id });
                          }}
                        >
                          Đánh giá
                        </Button>
                      ]}
                    >
                      <List.Item.Meta
                        avatar={<Avatar icon={<UserOutlined />} />}
                        title={item.khachHang.ten}
                        description={
                          <div>
                            <div>Dịch vụ: {dv?.tenDichVu}</div>
                            <div>Nhân viên: {nv?.tenNhanVien}</div>
                            <div>Ngày: {moment(item.ngayHen).format('DD/MM/YYYY')}</div>
                          </div>
                        }
                      />
                    </List.Item>
                  );
                }}
              />
            )}
          </Card>
        </TabPane>

        <TabPane tab="Danh sách đánh giá" key="2">
          <Card>
            <List
              dataSource={danhGias}
              renderItem={(item) => {
                const nv = nhanViens.find(n => n.id === item.nhanVienId);
                
                return (
                  <List.Item
                    actions={[
                      !item.phanHoi && (
                        <Button 
                          size="small"
                          onClick={() => {
                            setSelectedDanhGia(item);
                            setPhanHoiModalVisible(true);
                          }}
                        >
                          Phản hồi
                        </Button>
                      )
                    ]}
                  >
                    <List.Item.Meta
                      avatar={<Avatar icon={<UserOutlined />} />}
                      title={
                        <Space>
                          <span>{item.khachHang.ten}</span>
                          <Rate disabled defaultValue={item.diem} />
                          <Tag color="blue">{nv?.tenNhanVien}</Tag>
                        </Space>
                      }
                      description={
                        <div>
                          <div><MessageOutlined /> {item.nhanXet}</div>
                          {item.phanHoi && (
                            <div style={{ marginLeft: 20, marginTop: 8, padding: 8, background: '#f5f5f5' }}>
                              <strong>Phản hồi từ nhân viên:</strong> {item.phanHoi}
                            </div>
                          )}
                          <div style={{ fontSize: 12, color: '#999', marginTop: 4 }}>
                            {moment(item.ngayDanhGia).format('DD/MM/YYYY HH:mm')}
                          </div>
                        </div>
                      }
                    />
                  </List.Item>
                );
              }}
            />
          </Card>
        </TabPane>

        <TabPane tab="Thống kê đánh giá" key="3">
          <Row gutter={16}>
            {thongKeTheoNhanVien.map(nv => (
              <Col span={8} key={nv.id}>
                <Card>
                  <Statistic
                    title={nv.tenNhanVien}
                    value={nv.diemTrungBinh}
                    precision={1}
                    suffix={`/5 (${nv.soDanhGia} đánh giá)`}
                    prefix={<StarOutlined />}
                  />
                  <Rate disabled defaultValue={nv.diemTrungBinh} allowHalf />
                </Card>
              </Col>
            ))}
          </Row>
        </TabPane>
      </Tabs>

      <Modal
        title="Đánh giá dịch vụ"
        visible={modalVisible}
        onOk={handleDanhGia}
        onCancel={() => {
          setModalVisible(false);
          form.resetFields();
        }}
      >
        <Form form={form} layout="vertical">
          <Form.Item name="lichHenId" hidden>
            <Input />
          </Form.Item>
          <Form.Item
            name="diem"
            label="Đánh giá của bạn"
            rules={[{ required: true, message: 'Vui lòng chọn số sao' }]}
          >
            <Rate />
          </Form.Item>
          <Form.Item
            name="nhanXet"
            label="Nhận xét"
            rules={[{ required: true, message: 'Vui lòng nhập nhận xét' }]}
          >
            <TextArea rows={4} placeholder="Chia sẻ trải nghiệm của bạn..." />
          </Form.Item>
        </Form>
      </Modal>

      <Modal
        title="Phản hồi đánh giá"
        visible={phanHoiModalVisible}
        onOk={handlePhanHoi}
        onCancel={() => {
          setPhanHoiModalVisible(false);
          setSelectedDanhGia(null);
          phanHoiForm.resetFields();
        }}
      >
        <Form form={phanHoiForm} layout="vertical">
          <Form.Item
            name="phanHoi"
            label="Nội dung phản hồi"
            rules={[{ required: true, message: 'Vui lòng nhập phản hồi' }]}
          >
            <TextArea rows={4} placeholder="Cảm ơn khách hàng và phản hồi..." />
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
};

export default DanhGiaManager;