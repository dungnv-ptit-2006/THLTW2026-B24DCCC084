import React, { useState, useMemo } from 'react';
import {
  Table, Button, Modal, Form, Input, Select, Switch, Space, Popconfirm,
  message, Tag as AntTag, InputNumber, Card, Row, Col, Tooltip
} from 'antd';
import { PlusOutlined, EditOutlined, DeleteOutlined, EyeOutlined, SearchOutlined } from '@ant-design/icons';
import { BaiViet, Tag as TagType } from '../components/types';
import moment from 'moment';
import ReactMarkdown from 'react-markdown';

const { TextArea } = Input;
const { Option } = Select;

interface Props {
  data: BaiViet[];
  tags: TagType[];  
  onChange: (data: BaiViet[]) => void;
}

const PostManagement: React.FC<Props> = ({ data, tags, onChange }) => {
  const [modalVisible, setModalVisible] = useState(false);
  const [previewVisible, setPreviewVisible] = useState(false);
  const [editingItem, setEditingItem] = useState<BaiViet | null>(null);
  const [searchKeyword, setSearchKeyword] = useState('');
  const [filterStatus, setFilterStatus] = useState<string>('all');
  const [form] = Form.useForm();

  const handleSave = () => {
    form.validateFields().then(values => {
      const noiDung = values.noiDung;
      const tomTat = noiDung.replace(/[#*`>]/g, '').substring(0, 200) + '...';
      
      if (editingItem) {
        const newData = data.map(item =>
          item.id === editingItem.id
            ? {
                ...item,
                ...values,
                tomTat,
                ngayCapNhat: new Date()
              }
            : item
        );
        onChange(newData);
        message.success('Cập nhật bài viết thành công');
      } else {
        const newItem: BaiViet = {
          id: Date.now().toString(),
          slug: values.slug || values.tieuDe.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
          tomTat,
          luotXem: 0,
          tacGia: {
            ten: 'Admin',
            email: 'admin@blog.com'
          },
          ngayTao: new Date(),
          ...values
        };
        onChange([...data, newItem]);
        message.success('Thêm bài viết thành công');
      }
      setModalVisible(false);
      setEditingItem(null);
      form.resetFields();
    });
  };

  const handleDelete = (id: string) => {
    const newData = data.filter(item => item.id !== id);
    onChange(newData);
    message.success('Xóa bài viết thành công');
  };

  const filteredData = useMemo(() => {
    return data.filter(item => {
      const matchKeyword = !searchKeyword || item.tieuDe.toLowerCase().includes(searchKeyword.toLowerCase());
      const matchStatus = filterStatus === 'all' || item.trangThai === filterStatus;
      return matchKeyword && matchStatus;
    });
  }, [data, searchKeyword, filterStatus]);

  const getTagNames = (tagIds: string[]) => {
    return tagIds.map(id => tags.find(t => t.id === id)?.name || id).join(', ');
  };

  const columns = [
    {
      title: 'STT',
      key: 'index',
      render: (_: any, __: any, index: number) => index + 1,
      width: 60,
    },
    {
      title: 'Tiêu đề',
      dataIndex: 'tieuDe',
      key: 'tieuDe',
      width: 250,
      render: (text: string, record: BaiViet) => (
        <div>
          <strong>{text}</strong>
          <div style={{ fontSize: 12, color: '#999' }}>Slug: {record.slug}</div>
        </div>
      ),
    },
    {
      title: 'Thẻ',
      key: 'tags',
      width: 200,
      render: (_: any, record: BaiViet) => (
        <span>
          {record.tags.map(tagId => {
            const tag = tags.find(t => t.id === tagId);
            return tag ? <AntTag key={tagId} color="blue">{tag.name}</AntTag> : null;
          })}
        </span>
      ),
    },
    {
      title: 'Trạng thái',
      dataIndex: 'trangThai',
      key: 'trangThai',
      width: 100,
      render: (status: string) => (
        <AntTag color={status === 'dadang' ? 'green' : 'orange'}>
          {status === 'dadang' ? 'Đã đăng' : 'Nháp'}
        </AntTag>
      ),
    },
    {
      title: 'Lượt xem',
      dataIndex: 'luotXem',
      key: 'luotXem',
      width: 100,
      render: (views: number) => <span><EyeOutlined /> {views}</span>,
    },
    {
      title: 'Ngày tạo',
      dataIndex: 'ngayTao',
      key: 'ngayTao',
      width: 120,
      render: (date: Date) => moment(date).format('DD/MM/YYYY'),
    },
    {
      title: 'Thao tác',
      key: 'action',
      width: 150,
      render: (_: any, record: BaiViet) => (
        <Space>
          <Tooltip title="Xem trước">
            <Button
              icon={<EyeOutlined />}
              onClick={() => {
                form.setFieldsValue(record);
                setPreviewVisible(true);
              }}
              size="small"
            />
          </Tooltip>
          <Tooltip title="Sửa">
            <Button
              icon={<EditOutlined />}
              onClick={() => {
                setEditingItem(record);
                form.setFieldsValue(record);
                setModalVisible(true);
              }}
              size="small"
            />
          </Tooltip>
          <Popconfirm
            title="Bạn có chắc muốn xóa bài viết này?"
            onConfirm={() => handleDelete(record.id)}
            okText="Có"
            cancelText="Không"
          >
            <Tooltip title="Xóa">
              <Button icon={<DeleteOutlined />} danger size="small" />
            </Tooltip>
          </Popconfirm>
        </Space>
      ),
    },
  ];

  return (
    <div>
      <Card>
        <Row gutter={16} style={{ marginBottom: 16 }}>
          <Col span={12}>
            <Input
              placeholder="Tìm kiếm theo tiêu đề..."
              prefix={<SearchOutlined />}
              allowClear
              onChange={(e) => setSearchKeyword(e.target.value)}
              style={{ width: '100%' }}
            />
          </Col>
          <Col span={6}>
            <Select
              placeholder="Lọc theo trạng thái"
              allowClear
              onChange={(value) => setFilterStatus(value || 'all')}
              style={{ width: '100%' }}
            >
              <Option value="all">Tất cả</Option>
              <Option value="dadang">Đã đăng</Option>
              <Option value="nhaps">Nháp</Option>
            </Select>
          </Col>
          <Col span={6}>
            <Button
              type="primary"
              icon={<PlusOutlined />}
              onClick={() => {
                setEditingItem(null);
                form.resetFields();
                form.setFieldsValue({ trangThai: 'nhaps', tags: [] });
                setModalVisible(true);
              }}
              style={{ width: '100%' }}
            >
              Thêm bài viết
            </Button>
          </Col>
        </Row>

        <Table
          dataSource={filteredData}
          columns={columns}
          rowKey="id"
          pagination={{ pageSize: 10 }}
        />
      </Card>

      <Modal
        title={editingItem ? 'Sửa bài viết' : 'Thêm bài viết mới'}
        visible={modalVisible}
        onOk={handleSave}
        onCancel={() => {
          setModalVisible(false);
          setEditingItem(null);
          form.resetFields();
        }}
        width={800}
        okText="Lưu"
        cancelText="Hủy"
      >
        <Form form={form} layout="vertical">
          <Row gutter={16}>
            <Col span={12}>
              <Form.Item
                name="tieuDe"
                label="Tiêu đề"
                rules={[{ required: true, message: 'Vui lòng nhập tiêu đề' }]}
              >
                <Input />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item
                name="slug"
                label="Slug (URL)"
                tooltip="Để trống sẽ tự động tạo từ tiêu đề"
              >
                <Input placeholder="bai-viet-slug" />
              </Form.Item>
            </Col>
          </Row>

          <Form.Item
            name="anhDaiDien"
            label="Ảnh đại diện (URL)"
            rules={[{ required: true, message: 'Vui lòng nhập URL ảnh' }]}
          >
            <Input placeholder="https://example.com/image.jpg" />
          </Form.Item>

          <Form.Item
            name="tags"
            label="Thẻ"
            rules={[{ required: true, message: 'Vui lòng chọn thẻ' }]}
          >
            <Select mode="multiple" placeholder="Chọn thẻ cho bài viết">
              {tags.map(tag => (
                <Option key={tag.id} value={tag.id}>{tag.name}</Option>
              ))}
            </Select>
          </Form.Item>

          <Form.Item
            name="trangThai"
            label="Trạng thái"
            rules={[{ required: true }]}
          >
            <Select>
              <Option value="nhaps">Nháp</Option>
              <Option value="dadang">Đã đăng</Option>
            </Select>
          </Form.Item>

          <Form.Item
            name="noiDung"
            label="Nội dung (Markdown)"
            rules={[{ required: true, message: 'Vui lòng nhập nội dung' }]}
            tooltip="Hỗ trợ định dạng Markdown"
          >
            <TextArea rows={12} placeholder="# Tiêu đề&#10;&#10;Nội dung bài viết..." />
          </Form.Item>
        </Form>
      </Modal>

      <Modal
        title="Xem trước bài viết"
        visible={previewVisible}
        onCancel={() => setPreviewVisible(false)}
        footer={[
          <Button key="close" onClick={() => setPreviewVisible(false)}>Đóng</Button>
        ]}
        width={800}
      >
        <div style={{ maxHeight: '70vh', overflow: 'auto' }}>
          <h1>{form.getFieldValue('tieuDe')}</h1>
          <div className="preview-markdown">
            <ReactMarkdown>
              {form.getFieldValue('noiDung') || ''}
            </ReactMarkdown>
          </div>
        </div>
      </Modal>

      <style>{`
        .preview-markdown h1, .preview-markdown h2, .preview-markdown h3 {
          margin-top: 16px;
          margin-bottom: 12px;
        }
        .preview-markdown pre {
          background: #f5f5f5;
          padding: 12px;
          border-radius: 6px;
          overflow-x: auto;
        }
        .preview-markdown code {
          background: #f0f0f0;
          padding: 2px 5px;
          border-radius: 3px;
        }
        .preview-markdown img {
          max-width: 100%;
        }
      `}</style>
    </div>
  );
};

export default PostManagement;