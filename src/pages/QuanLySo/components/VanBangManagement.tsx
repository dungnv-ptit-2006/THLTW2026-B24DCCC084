import React, { useState, useEffect } from 'react';
import { Table, Button, Modal, Form, Input, DatePicker, Select, message, Space, Popconfirm, Card, Row, Col, InputNumber, Switch } from 'antd';
import { PlusOutlined, EditOutlined, DeleteOutlined, SearchOutlined, FileTextOutlined } from '@ant-design/icons';
import { VanBang, SoVanBang, QuyetDinhTotNghiep, CustomField, FieldType } from '../components/types';
import moment from 'moment';

const { Option } = Select;

interface Props {
  data: VanBang[];
  soVanBangList: SoVanBang[];
  quyetDinhList: QuyetDinhTotNghiep[];
  customFields: CustomField[];
  onChange: (data: VanBang[]) => void;
  onUpdateSoVaoSo: (soVanBangId: string, soMoi: number) => void;
}

const VanBangManager: React.FC<Props> = ({
  data,
  soVanBangList,
  quyetDinhList,
  customFields,
  onChange,
  onUpdateSoVaoSo
}) => {
  const [modalVisible, setModalVisible] = useState(false);
  const [editingItem, setEditingItem] = useState<VanBang | null>(null);
  const [form] = Form.useForm();
  const [selectedSoVanBang, setSelectedSoVanBang] = useState<string>('');
  const [soVaoSoPreview, setSoVaoSoPreview] = useState<number>(0);

  const getSoVanBangByNam = (nam: number) => {
    return soVanBangList.find(sb => sb.nam === nam);
  };

  const handleSoVanBangChange = (soVanBangId: string) => {
    setSelectedSoVanBang(soVanBangId);
    const soVanBang = soVanBangList.find(sb => sb.id === soVanBangId);
    if (soVanBang) {
      setSoVaoSoPreview(soVanBang.soVaoSoHienTai + 1);
    } else {
      setSoVaoSoPreview(0);
    }
  };

  const handleSave = () => {
    form.validateFields().then(values => {
      const soVanBang = soVanBangList.find(sb => sb.id === values.soVanBangId);
      if (!soVanBang) return;

      // Xử lý thông tin bổ sung
      const thongTinBoSung: { [key: string]: string | number | Date } = {};
      customFields.forEach(field => {
        let value = values[field.id];
        if (value) {
          if (field.kieuDuLieu === 'date') {
            thongTinBoSung[field.tenTruong] = value.toDate();
          } else {
            thongTinBoSung[field.tenTruong] = value;
          }
        }
      });

      if (editingItem) {
        const newData = data.map(item => 
          item.id === editingItem.id 
            ? { ...item, ...values, thongTinBoSung, ngayCapNhat: new Date() } 
            : item
        );
        onChange(newData);
        message.success('Cập nhật văn bằng thành công');
      } else {
        const soVaoSoMoi = soVanBang.soVaoSoHienTai + 1;
        const newItem: VanBang = {
          id: Date.now().toString(),
          soVaoSo: soVaoSoMoi,
          soHieuVanBang: values.soHieuVanBang,
          maSinhVien: values.maSinhVien,
          hoTen: values.hoTen,
          ngaySinh: values.ngaySinh.toDate(),
          soVanBangId: values.soVanBangId,
          quyetDinhId: values.quyetDinhId,
          thongTinBoSung,
          ngayTao: new Date()
        };
        
        onChange([...data, newItem]);
        onUpdateSoVaoSo(values.soVanBangId, soVaoSoMoi);
        message.success(`Thêm văn bằng thành công - Số vào sổ: ${soVaoSoMoi}`);
      }
      
      setModalVisible(false);
      setEditingItem(null);
      form.resetFields();
      setSelectedSoVanBang('');
    });
  };

  const handleDelete = (id: string) => {
    const newData = data.filter(item => item.id !== id);
    onChange(newData);
    message.success('Xóa văn bằng thành công');
  };

  const renderFormField = (field: CustomField) => {
    const { id, tenTruong, kieuDuLieu, batBuoc } = field;
    const rules = batBuoc ? [{ required: true, message: `Vui lòng nhập ${tenTruong}` }] : [];

    switch (kieuDuLieu) {
      case 'string':
        return (
          <Form.Item key={id} name={id} label={tenTruong} rules={rules}>
            <Input placeholder={`Nhập ${tenTruong}`} />
          </Form.Item>
        );
      case 'number':
        return (
          <Form.Item key={id} name={id} label={tenTruong} rules={rules}>
            <InputNumber style={{ width: '100%' }} placeholder={`Nhập ${tenTruong}`} />
          </Form.Item>
        );
      case 'date':
        return (
          <Form.Item key={id} name={id} label={tenTruong} rules={rules}>
            <DatePicker format="DD/MM/YYYY" style={{ width: '100%' }} />
          </Form.Item>
        );
      default:
        return null;
    }
  };

  const columns = [
    {
      title: 'STT',
      key: 'index',
      render: (_: any, __: any, index: number) => index + 1,
      width: 60,
    },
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
      title: 'Mã SV',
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
      title: 'Quyết định',
      key: 'quyetDinh',
      render: (_: any, record: VanBang) => {
        const qd = quyetDinhList.find(q => q.id === record.quyetDinhId);
        return qd?.soQd;
      },
    },
    {
      title: 'Thao tác',
      key: 'action',
      width: 150,
      render: (_: any, record: VanBang) => (
        <Space>
          <Button 
            icon={<EditOutlined />} 
            onClick={() => {
              setEditingItem(record);
              const soVanBang = soVanBangList.find(sb => sb.id === record.soVanBangId);
              if (soVanBang) {
                setSelectedSoVanBang(record.soVanBangId);
                setSoVaoSoPreview(record.soVaoSo);
              }
              
              const formValues: any = {
                soHieuVanBang: record.soHieuVanBang,
                maSinhVien: record.maSinhVien,
                hoTen: record.hoTen,
                ngaySinh: moment(record.ngaySinh),
                soVanBangId: record.soVanBangId,
                quyetDinhId: record.quyetDinhId
              };
              
              customFields.forEach(field => {
                const value = record.thongTinBoSung[field.tenTruong];
                if (value) {
                  formValues[field.id] = field.kieuDuLieu === 'date' ? moment(value as Date) : value;
                }
              });
              
              form.setFieldsValue(formValues);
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
          setSelectedSoVanBang('');
          setSoVaoSoPreview(0);
          setModalVisible(true);
        }}
        style={{ marginBottom: 16 }}
      >
        Thêm văn bằng
      </Button>

      <Table 
        dataSource={data} 
        columns={columns} 
        rowKey="id"
        pagination={{ pageSize: 10 }}
      />

      <Modal
        title={editingItem ? 'Sửa văn bằng' : 'Thêm văn bằng mới'}
        visible={modalVisible}
        width={800}
        onOk={handleSave}
        onCancel={() => {
          setModalVisible(false);
          setEditingItem(null);
          form.resetFields();
          setSelectedSoVanBang('');
        }}
      >
        <Form form={form} layout="vertical">
          <Card size="small" title="Thông tin cơ bản" style={{ marginBottom: 16 }}>
            <Row gutter={16}>
              <Col span={12}>
                <Form.Item
                  name="soVanBangId"
                  label="Sổ văn bằng"
                  rules={[{ required: true, message: 'Vui lòng chọn sổ văn bằng' }]}
                >
                  <Select 
                    placeholder="Chọn sổ văn bằng" 
                    onChange={handleSoVanBangChange}
                    disabled={!!editingItem}
                  >
                    {soVanBangList.map(sb => (
                      <Option key={sb.id} value={sb.id}>
                        Sổ văn bằng năm {sb.nam}
                      </Option>
                    ))}
                  </Select>
                </Form.Item>
              </Col>
              <Col span={12}>
                <Form.Item label="Số vào sổ">
                  <Input 
                    value={editingItem ? editingItem.soVaoSo : (soVaoSoPreview || '')}
                    disabled
                    placeholder="Số vào sổ sẽ tự động sinh"
                  />
                </Form.Item>
              </Col>
            </Row>

            <Row gutter={16}>
              <Col span={12}>
                <Form.Item
                  name="soHieuVanBang"
                  label="Số hiệu văn bằng"
                  rules={[{ required: true, message: 'Vui lòng nhập số hiệu văn bằng' }]}
                >
                  <Input placeholder="VD: VB2024-001" />
                </Form.Item>
              </Col>
              <Col span={12}>
                <Form.Item
                  name="maSinhVien"
                  label="Mã sinh viên"
                  rules={[{ required: true, message: 'Vui lòng nhập mã sinh viên' }]}
                >
                  <Input placeholder="VD: 20210001" />
                </Form.Item>
              </Col>
            </Row>

            <Row gutter={16}>
              <Col span={12}>
                <Form.Item
                  name="hoTen"
                  label="Họ tên"
                  rules={[{ required: true, message: 'Vui lòng nhập họ tên' }]}
                >
                  <Input placeholder="Họ và tên sinh viên" />
                </Form.Item>
              </Col>
              <Col span={12}>
                <Form.Item
                  name="ngaySinh"
                  label="Ngày sinh"
                  rules={[{ required: true, message: 'Vui lòng chọn ngày sinh' }]}
                >
                  <DatePicker format="DD/MM/YYYY" style={{ width: '100%' }} />
                </Form.Item>
              </Col>
            </Row>

            <Form.Item
              name="quyetDinhId"
              label="Quyết định tốt nghiệp"
              rules={[{ required: true, message: 'Vui lòng chọn quyết định' }]}
            >
              <Select placeholder="Chọn quyết định">
                {quyetDinhList.map(qd => (
                  <Option key={qd.id} value={qd.id}>
                    {qd.soQd} - {moment(qd.ngayBanHanh).format('DD/MM/YYYY')}
                  </Option>
                ))}
              </Select>
            </Form.Item>
          </Card>

          {customFields.length > 0 && (
            <Card size="small" title="Thông tin bổ sung">
              <Row gutter={16}>
                {customFields.sort((a, b) => a.thuTu - b.thuTu).map(field => (
                  <Col span={12} key={field.id}>
                    {renderFormField(field)}
                  </Col>
                ))}
              </Row>
            </Card>
          )}
        </Form>
      </Modal>
    </div>
  );
};

export default VanBangManager;