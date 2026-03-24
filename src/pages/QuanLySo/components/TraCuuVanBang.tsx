import React, { useState } from 'react';
import { Card, Form, Input, DatePicker, Button, Table, message, Space, Tag, Descriptions, Modal, Statistic, Row, Col, Alert } from 'antd';
import { SearchOutlined, FileTextOutlined, BookOutlined, UserOutlined, CalendarOutlined } from '@ant-design/icons';
import { VanBang, QuyetDinhTotNghiep, SoVanBang, CustomField } from '../components/types';
import moment from 'moment';

interface Props {
  vanBangList: VanBang[];
  quyetDinhList: QuyetDinhTotNghiep[];
  soVanBangList: SoVanBang[];
  customFields: CustomField[];
  onTraCuu: (quyetDinhId: string) => void;
}

const TraCuuVanBang: React.FC<Props> = ({
  vanBangList,
  quyetDinhList,
  soVanBangList,
  customFields,
  onTraCuu
}) => {
  const [form] = Form.useForm();
  const [searchResults, setSearchResults] = useState<VanBang[]>([]);
  const [selectedVanBang, setSelectedVanBang] = useState<VanBang | null>(null);
  const [modalVisible, setModalVisible] = useState(false);
  const [hasSearched, setHasSearched] = useState(false);

  const handleSearch = () => {
    form.validateFields().then(values => {
      // Đếm số tham số có giá trị
      const searchParams = [
        values.soHieuVanBang,
        values.soVaoSo,
        values.maSinhVien,
        values.hoTen,
        values.ngaySinh
      ].filter(param => param !== undefined && param !== null && param !== '');
      
      if (searchParams.length < 2) {
        message.warning('Vui lòng nhập ít nhất 2 tham số tìm kiếm');
        return;
      }

      let results = [...vanBangList];
      
      if (values.soHieuVanBang) {
        results = results.filter(vb => 
          vb.soHieuVanBang.toLowerCase().includes(values.soHieuVanBang.toLowerCase())
        );
      }
      
      if (values.soVaoSo) {
        results = results.filter(vb => vb.soVaoSo === values.soVaoSo);
      }
      
      if (values.maSinhVien) {
        results = results.filter(vb => 
          vb.maSinhVien.toLowerCase().includes(values.maSinhVien.toLowerCase())
        );
      }
      
      if (values.hoTen) {
        results = results.filter(vb => 
          vb.hoTen.toLowerCase().includes(values.hoTen.toLowerCase())
        );
      }
      
      if (values.ngaySinh) {
        const ngaySinh = values.ngaySinh.format('DD/MM/YYYY');
        results = results.filter(vb => 
          moment(vb.ngaySinh).format('DD/MM/YYYY') === ngaySinh
        );
      }
      
      setSearchResults(results);
      setHasSearched(true);
      
      if (results.length === 0) {
        message.info('Không tìm thấy văn bằng phù hợp');
      } else {
        message.success(`Tìm thấy ${results.length} kết quả`);
      }
    });
  };

  const handleViewDetail = (vanBang: VanBang) => {
    setSelectedVanBang(vanBang);
    setModalVisible(true);
    
    // Ghi nhận lượt tra cứu theo quyết định
    onTraCuu(vanBang.quyetDinhId);
  };

  const getSoVanBangInfo = (soVanBangId: string) => {
    return soVanBangList.find(sb => sb.id === soVanBangId);
  };

  const getQuyetDinhInfo = (quyetDinhId: string) => {
    return quyetDinhList.find(qd => qd.id === quyetDinhId);
  };

  const columns = [
    {
      title: 'Số vào sổ',
      dataIndex: 'soVaoSo',
      key: 'soVaoSo',
      width: 100,
    },
    {
      title: 'Số hiệu văn bằng',
      dataIndex: 'soHieuVanBang',
      key: 'soHieuVanBang',
    },
    {
      title: 'Mã sinh viên',
      dataIndex: 'maSinhVien',
      key: 'maSinhVien',
    },
    {
      title: 'Họ tên',
      dataIndex: 'hoTen',
      key: 'hoTen',
    },
    {
      title: 'Ngày sinh',
      dataIndex: 'ngaySinh',
      key: 'ngaySinh',
      render: (date: Date) => moment(date).format('DD/MM/YYYY'),
    },
    {
      title: 'Thao tác',
      key: 'action',
      width: 100,
      render: (_: any, record: VanBang) => (
        <Button 
          type="link" 
          icon={<FileTextOutlined />}
          onClick={() => handleViewDetail(record)}
        >
          Chi tiết
        </Button>
      ),
    },
  ];

  return (
    <div>
      <Card title="Tra cứu văn bằng" style={{ marginBottom: 16 }}>
        <Alert
          message="Yêu cầu tra cứu"
          description="Vui lòng nhập ít nhất 2 tham số tìm kiếm"
          type="info"
          showIcon
          style={{ marginBottom: 16 }}
        />
        
        <Form form={form} layout="vertical">
          <Row gutter={16}>
            <Col span={8}>
              <Form.Item name="soHieuVanBang" label="Số hiệu văn bằng">
                <Input placeholder="Nhập số hiệu văn bằng" />
              </Form.Item>
            </Col>
            <Col span={8}>
              <Form.Item name="soVaoSo" label="Số vào sổ">
                <Input type="number" placeholder="Nhập số vào sổ" />
              </Form.Item>
            </Col>
            <Col span={8}>
              <Form.Item name="maSinhVien" label="Mã sinh viên">
                <Input placeholder="Nhập mã sinh viên" />
              </Form.Item>
            </Col>
          </Row>
          
          <Row gutter={16}>
            <Col span={12}>
              <Form.Item name="hoTen" label="Họ tên">
                <Input placeholder="Nhập họ tên sinh viên" />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item name="ngaySinh" label="Ngày sinh">
                <DatePicker format="DD/MM/YYYY" style={{ width: '100%' }} placeholder="Chọn ngày sinh" />
              </Form.Item>
            </Col>
          </Row>
          
          <Form.Item>
            <Button 
              type="primary" 
              icon={<SearchOutlined />} 
              onClick={handleSearch}
              size="large"
            >
              Tra cứu
            </Button>
          </Form.Item>
        </Form>
      </Card>

      {hasSearched && (
        <Card title="Kết quả tra cứu">
          <Table
            dataSource={searchResults}
            columns={columns}
            rowKey="id"
            pagination={{ pageSize: 10 }}
          />
        </Card>
      )}

      <Modal
        title="Chi tiết văn bằng tốt nghiệp"
        visible={modalVisible}
        onCancel={() => setModalVisible(false)}
        footer={[
          <Button key="close" onClick={() => setModalVisible(false)}>
            Đóng
          </Button>
        ]}
        width={700}
      >
        {selectedVanBang && (
          <>
            <Descriptions bordered column={2}>
              <Descriptions.Item label="Số vào sổ" span={1}>
                {selectedVanBang.soVaoSo}
              </Descriptions.Item>
              <Descriptions.Item label="Số hiệu văn bằng" span={1}>
                {selectedVanBang.soHieuVanBang}
              </Descriptions.Item>
              <Descriptions.Item label="Mã sinh viên" span={1}>
                {selectedVanBang.maSinhVien}
              </Descriptions.Item>
              <Descriptions.Item label="Họ tên" span={1}>
                {selectedVanBang.hoTen}
              </Descriptions.Item>
              <Descriptions.Item label="Ngày sinh" span={1}>
                {moment(selectedVanBang.ngaySinh).format('DD/MM/YYYY')}
              </Descriptions.Item>
              <Descriptions.Item label="Sổ văn bằng" span={1}>
                {getSoVanBangInfo(selectedVanBang.soVanBangId)?.nam}
              </Descriptions.Item>
            </Descriptions>

            <Descriptions bordered column={1} title="Thông tin quyết định" style={{ marginTop: 16 }}>
              {(() => {
                const qd = getQuyetDinhInfo(selectedVanBang.quyetDinhId);
                return (
                  <>
                    <Descriptions.Item label="Số quyết định">
                      {qd?.soQd}
                    </Descriptions.Item>
                    <Descriptions.Item label="Ngày ban hành">
                      {qd && moment(qd.ngayBanHanh).format('DD/MM/YYYY')}
                    </Descriptions.Item>
                    <Descriptions.Item label="Trích yếu">
                      {qd?.trichYeu}
                    </Descriptions.Item>
                  </>
                );
              })()}
            </Descriptions>

            {customFields.length > 0 && (
              <Descriptions bordered column={2} title="Thông tin bổ sung" style={{ marginTop: 16 }}>
                {customFields.sort((a, b) => a.thuTu - b.thuTu).map(field => {
                  const value = selectedVanBang.thongTinBoSung[field.tenTruong];
                  let displayValue = value;
                  if (field.kieuDuLieu === 'date' && value) {
                    displayValue = moment(value as Date).format('DD/MM/YYYY');
                  }
                  return (
                    <Descriptions.Item key={field.id} label={field.tenTruong}>
                      {displayValue || 'Không có'}
                    </Descriptions.Item>
                  );
                })}
              </Descriptions>
            )}
          </>
        )}
      </Modal>
    </div>
  );
};

export default TraCuuVanBang;