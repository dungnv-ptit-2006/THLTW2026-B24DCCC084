import React, { useState } from 'react';
import {
  Table,
  Button,
  Modal,
  Form,
  Input,
  Select,
  InputNumber,
  Popconfirm,
  message,
  Space,
  Tag,
  Card,
  Row,
  Col,
  Tooltip,
  Typography
} from 'antd';
import {
  PlusOutlined,
  EditOutlined,
  DeleteOutlined,
  SearchOutlined,
  SortAscendingOutlined,
  SortDescendingOutlined,
  ClearOutlined
} from '@ant-design/icons';
import { Course, GiangVien, GIANG_VIEN_LIST, TRANG_THAI_OPTIONS, CourseStatus } from '../components/types';

const { TextArea } = Input;
const { Title } = Typography;
const { Option } = Select;

interface Props {
  data: Course[];
  onChange: (data: Course[]) => void;
}

const CourseManagement: React.FC<Props> = ({ data, onChange }) => {
  const [modalVisible, setModalVisible] = useState(false);
  const [editingItem, setEditingItem] = useState<Course | null>(null);
  const [form] = Form.useForm();
  
  // State cho tìm kiếm và lọc
  const [searchText, setSearchText] = useState('');
  const [filterGiangVien, setFilterGiangVien] = useState<string>('');
  const [filterTrangThai, setFilterTrangThai] = useState<string>('');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc' | null>(null);

  const isDuplicateTenKhoaHoc = (tenKhoaHoc: string, excludeId?: string): boolean => {
    return data.some(course => 
      course.tenKhoaHoc.toLowerCase() === tenKhoaHoc.toLowerCase() && 
      course.id !== excludeId
    );
  };

  const handleSave = () => {
    form.validateFields().then(values => {
      const { tenKhoaHoc, giangVien, soLuongHocVien, trangThai, moTa } = values;
      if (isDuplicateTenKhoaHoc(tenKhoaHoc, editingItem?.id)) {
        message.error(`Tên khóa học "${tenKhoaHoc}" đã tồn tại. Vui lòng nhập tên khác!`);
        return;
      }

      if (editingItem) {
        const newData = data.map(item =>
          item.id === editingItem.id
            ? {
                ...item,
                tenKhoaHoc,
                giangVien,
                soLuongHocVien,
                trangThai,
                moTa,
                ngayCapNhat: new Date()
              }
            : item
        );
        onChange(newData);
        message.success('Cập nhật khóa học thành công');
      } else {
        const newCourse: Course = {
          id: Date.now().toString(),
          tenKhoaHoc,
          giangVien,
          soLuongHocVien,
          trangThai,
          moTa,
          ngayTao: new Date()
        };
        onChange([...data, newCourse]);
        message.success('Thêm khóa học thành công');
      }

      setModalVisible(false);
      setEditingItem(null);
      form.resetFields();
    });
  };

  const handleDelete = (id: string, soLuongHocVien: number) => {
    if (soLuongHocVien > 0) {
      message.error('Không thể xóa khóa học đã có học viên!');
      return;
    }
    
    const newData = data.filter(item => item.id !== id);
    onChange(newData);
    message.success('Xóa khóa học thành công');
  };

  const getTrangThaiTag = (trangThai: CourseStatus) => {
    const option = TRANG_THAI_OPTIONS.find(opt => opt.value === trangThai);
    return <Tag color={option?.color}>{option?.label}</Tag>;
  };

  const getGiangVienName = (giangVienId: string) => {
    const gv = GIANG_VIEN_LIST.find(g => g.id === giangVienId);
    return gv ? gv.ten : giangVienId;
  };

  // Lọc và sắp xếp dữ liệu
  const getFilteredAndSortedData = () => {
    let filtered = [...data];

    if (searchText) {
      filtered = filtered.filter(course =>
        course.tenKhoaHoc.toLowerCase().includes(searchText.toLowerCase())
      );
    }
    if (filterGiangVien) {
      filtered = filtered.filter(course => course.giangVien === filterGiangVien);
    }
    if (filterTrangThai) {
      filtered = filtered.filter(course => course.trangThai === filterTrangThai);
    }
    if (sortOrder === 'asc') {
      filtered.sort((a, b) => a.soLuongHocVien - b.soLuongHocVien);
    } else if (sortOrder === 'desc') {
      filtered.sort((a, b) => b.soLuongHocVien - a.soLuongHocVien);
    }

    return filtered;
  };

  const handleResetFilters = () => {
    setSearchText('');
    setFilterGiangVien('');
    setFilterTrangThai('');
    setSortOrder(null);
  };

  const columns = [
    {
      title: 'STT',
      key: 'index',
      render: (_: any, __: any, index: number) => index + 1,
      width: 60,
    },
    {
      title: 'ID khóa học',
      dataIndex: 'id',
      key: 'id',
      width: 100,
      render: (id: string) => <Tag color="purple">{id.slice(-6)}</Tag>,
    },
    {
      title: 'Tên khóa học',
      dataIndex: 'tenKhoaHoc',
      key: 'tenKhoaHoc',
      ellipsis: true,
      width: 200,
    },
    {
      title: 'Giảng viên',
      key: 'giangVien',
      width: 150,
      render: (_: any, record: Course) => getGiangVienName(record.giangVien),
    },
    {
      title: 'Số lượng học viên',
      dataIndex: 'soLuongHocVien',
      key: 'soLuongHocVien',
      width: 120,
      sorter: (a: Course, b: Course) => a.soLuongHocVien - b.soLuongHocVien,
      render: (soLuong: number) => (
        <Tag color={soLuong > 50 ? 'red' : soLuong > 20 ? 'orange' : 'green'}>
          {soLuong} học viên
        </Tag>
      ),
    },
    {
      title: 'Trạng thái',
      dataIndex: 'trangThai',
      key: 'trangThai',
      width: 120,
      render: (trangThai: CourseStatus) => getTrangThaiTag(trangThai),
    },
    {
      title: 'Ngày tạo',
      dataIndex: 'ngayTao',
      key: 'ngayTao',
      width: 120,
      render: (date: Date) => date?.toLocaleDateString('vi-VN'),
    },
    {
      title: 'Thao tác',
      key: 'action',
      width: 150,
      fixed: 'right' as const,
      render: (_: any, record: Course) => (
        <Space>
          <Tooltip title="Chỉnh sửa">
            <Button
              icon={<EditOutlined />}
              onClick={() => {
                setEditingItem(record);
                form.setFieldsValue({
                  tenKhoaHoc: record.tenKhoaHoc,
                  giangVien: record.giangVien,
                  soLuongHocVien: record.soLuongHocVien,
                  trangThai: record.trangThai,
                  moTa: record.moTa,
                });
                setModalVisible(true);
              }}
              size="small"
            >
              Sửa
            </Button>
          </Tooltip>
          <Popconfirm
            title={
               <>
                 <div>Xóa khóa học</div>
                 <div style={{ fontSize: '12px', color: '#666', marginTop: '8px' }}>
                  Bạn có chắc chắn muốn xóa khóa học "{record.tenKhoaHoc}"?
                 {record.soLuongHocVien > 0 && ' Khóa học này đang có học viên, không thể xóa!'}
                 </div>
                </>
            }
             onConfirm={() => handleDelete(record.id, record.soLuongHocVien)}
             okText="Xóa"
             cancelText="Hủy"
            disabled={record.soLuongHocVien > 0}
            >
            <Tooltip title={record.soLuongHocVien > 0 ? 'Không thể xóa khóa học đã có học viên' : 'Xóa khóa học'}>
              <Button 
                icon={<DeleteOutlined />} 
                danger 
                size="small"
                disabled={record.soLuongHocVien > 0}
              >
                Xóa
              </Button>
            </Tooltip>
          </Popconfirm>
        </Space>
      ),
    },
  ];

  const filteredData = getFilteredAndSortedData();

  return (
    <div>
      {/* Bộ lọc và tìm kiếm */}
      <Card style={{ marginBottom: 16 }}>
        <Row gutter={[16, 16]}>
          <Col xs={24} sm={24} md={8} lg={8} xl={8}>
            <Input
              placeholder="Tìm kiếm theo tên khóa học"
              prefix={<SearchOutlined />}
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
              allowClear
              style={{ width: '100%' }}
            />
          </Col>
          <Col xs={24} sm={12} md={6} lg={6} xl={6}>
            <Select
              placeholder="Lọc theo giảng viên"
              value={filterGiangVien || undefined}
              onChange={setFilterGiangVien}
              allowClear
              style={{ width: '100%' }}
            >
              {GIANG_VIEN_LIST.map(gv => (
                <Option key={gv.id} value={gv.id}>{gv.ten}</Option>
              ))}
            </Select>
          </Col>
          <Col xs={24} sm={12} md={6} lg={6} xl={6}>
            <Select
              placeholder="Lọc theo trạng thái"
              value={filterTrangThai || undefined}
              onChange={setFilterTrangThai}
              allowClear
              style={{ width: '100%' }}
            >
              {TRANG_THAI_OPTIONS.map(option => (
                <Option key={option.value} value={option.value}>{option.label}</Option>
              ))}
            </Select>
          </Col>
          <Col xs={24} sm={24} md={4} lg={4} xl={4}>
            <Space wrap style={{ width: '100%', justifyContent: 'flex-start' }}>
              <Tooltip title="Sắp xếp tăng dần">
                <Button
                  icon={<SortAscendingOutlined />}
                  type={sortOrder === 'asc' ? 'primary' : 'default'}
                  onClick={() => setSortOrder(sortOrder === 'asc' ? null : 'asc')}
                >
                  Tăng dần
                </Button>
              </Tooltip>
              <Tooltip title="Sắp xếp giảm dần">
                <Button
                  icon={<SortDescendingOutlined />}
                  type={sortOrder === 'desc' ? 'primary' : 'default'}
                  onClick={() => setSortOrder(sortOrder === 'desc' ? null : 'desc')}
                >
                  Giảm dần
                </Button>
              </Tooltip>
              <Tooltip title="Xóa bộ lọc">
                <Button icon={<ClearOutlined />} onClick={handleResetFilters}>
                  Xóa lọc
                </Button>
              </Tooltip>
            </Space>
          </Col>
        </Row>

        {(searchText || filterGiangVien || filterTrangThai || sortOrder) && (
          <div style={{ marginTop: 12 }}>
            <Typography.Text type="secondary">
              Tìm thấy {filteredData.length} / {data.length} khóa học
            </Typography.Text>
          </div>
        )}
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
        Thêm khóa học mới
      </Button>

      {/* Bảng danh sách khóa học */}
      <Table
        dataSource={filteredData}
        columns={columns}
        rowKey="id"
        pagination={{ pageSize: 10, showSizeChanger: true, showTotal: (total) => `Tổng ${total} khóa học` }}
        scroll={{ x: 1000 }}
      />

      {/* Modal Thêm/Sửa khóa học */}
      <Modal
        title={editingItem ? 'Chỉnh sửa khóa học' : 'Thêm khóa học mới'}
        visible={modalVisible}
        width={700}
        onOk={handleSave}
        onCancel={() => {
          setModalVisible(false);
          setEditingItem(null);
          form.resetFields();
        }}
        okText={editingItem ? 'Cập nhật' : 'Thêm mới'}
        cancelText="Hủy"
      >
        <Form form={form} layout="vertical">
          <Form.Item
            name="tenKhoaHoc"
            label="Tên khóa học"
            rules={[
              { required: true, message: 'Vui lòng nhập tên khóa học' },
              { max: 100, message: 'Tên khóa học không được vượt quá 100 ký tự' }
            ]}
            extra={`${form.getFieldValue('tenKhoaHoc')?.length || 0}/100 ký tự`}
          >
            <Input placeholder="Nhập tên khóa học (tối đa 100 ký tự)" maxLength={100} showCount />
          </Form.Item>

          <Row gutter={16}>
            <Col span={12}>
              <Form.Item
                name="giangVien"
                label="Giảng viên"
                rules={[{ required: true, message: 'Vui lòng chọn giảng viên' }]}
              >
                <Select placeholder="Chọn giảng viên">
                  {GIANG_VIEN_LIST.map(gv => (
                    <Option key={gv.id} value={gv.id}>
                      {gv.ten} - {gv.chuyenNganh}
                    </Option>
                  ))}
                </Select>
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item
                name="soLuongHocVien"
                label="Số lượng học viên"
                rules={[
                  { required: true, message: 'Vui lòng nhập số lượng học viên' },
                  { type: 'number', min: 0, message: 'Số lượng học viên phải lớn hơn hoặc bằng 0' }
                ]}
              >
                <InputNumber
                  style={{ width: '100%' }}
                  placeholder="Nhập số lượng học viên"
                  min={0}
                />
              </Form.Item>
            </Col>
          </Row>

          <Form.Item
            name="trangThai"
            label="Trạng thái"
            rules={[{ required: true, message: 'Vui lòng chọn trạng thái' }]}
          >
            <Select placeholder="Chọn trạng thái">
              {TRANG_THAI_OPTIONS.map(option => (
                <Option key={option.value} value={option.value}>
                  <Tag color={option.color}>{option.label}</Tag>
                </Option>
              ))}
            </Select>
          </Form.Item>

          <Form.Item
            name="moTa"
            label="Mô tả khóa học"
            rules={[{ required: true, message: 'Vui lòng nhập mô tả khóa học' }]}
          >
            <TextArea
              rows={6}
              placeholder="Nhập mô tả chi tiết về khóa học (nhập html) ..."
            />
          </Form.Item>

          {form.getFieldValue('moTa') && (
            <Card size="small" title="Xem trước mô tả" style={{ marginTop: 8 }}>
              <div 
                dangerouslySetInnerHTML={{ __html: form.getFieldValue('moTa') }}
                style={{ maxHeight: 150, overflow: 'auto' }}
              />
            </Card>
          )}
        </Form>
      </Modal>
    </div>
  );
};

export default CourseManagement;