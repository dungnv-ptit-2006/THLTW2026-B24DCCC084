import React, { useState, useEffect } from 'react';
import { Form, Input, DatePicker, Select, Button, Space, message, Tag, Row, Col } from 'antd';
import { PlusOutlined } from '@ant-design/icons';
import { Task, Priority } from '../components/types';
import moment from 'moment';

const { TextArea } = Input;
const { Option } = Select;

interface Props {
  initialData?: Task;
  onSubmit: (data: Omit<Task, 'id' | 'createdAt'>) => void;
  onCancel: () => void;
}

const TaskForm: React.FC<Props> = ({ initialData, onSubmit, onCancel }) => {
  const [form] = Form.useForm();
  const [tags, setTags] = useState<string[]>(initialData?.tags || []);
  const [inputTag, setInputTag] = useState('');

  useEffect(() => {
    if (initialData) {
      form.setFieldsValue({
        title: initialData.title,
        description: initialData.description,
        deadline: moment(initialData.deadline),
        priority: initialData.priority,
        status: initialData.status,
      });
      setTags(initialData.tags);
    }
  }, [initialData, form]);

  const handleAddTag = () => {
    if (inputTag && !tags.includes(inputTag)) {
      setTags([...tags, inputTag]);
      setInputTag('');
    }
  };

  const handleRemoveTag = (tagToRemove: string) => {
    setTags(tags.filter(tag => tag !== tagToRemove));
  };

  const handleSubmit = () => {
    form.validateFields().then(values => {
      if (!values.title) {
        message.error('Vui lòng nhập tên task');
        return;
      }

      onSubmit({
        title: values.title,
        description: values.description || '',
        deadline: values.deadline.format('YYYY-MM-DD'),
        priority: values.priority as Priority,
        tags: tags,
        status: values.status || 'todo',
      });
    });
  };

  return (
    <Form form={form} layout="vertical" initialValues={{ priority: 'medium', status: 'todo' }}>
      <Form.Item
        name="title"
        label="Tên task"
        rules={[{ required: true, message: 'Vui lòng nhập tên task' }]}
      >
        <Input placeholder="Nhập tên task" />
      </Form.Item>

      <Form.Item name="description" label="Mô tả">
        <TextArea rows={3} placeholder="Nhập mô tả chi tiết (tùy chọn)" />
      </Form.Item>

      <Row gutter={16}>
        <Col span={12}>
          <Form.Item
            name="deadline"
            label="Deadline"
            rules={[{ required: true, message: 'Vui lòng chọn deadline' }]}
          >
            <DatePicker
              style={{ width: '100%' }}
              format="DD/MM/YYYY"
              disabledDate={current => current && current < moment().startOf('day')}
            />
          </Form.Item>
        </Col>
        <Col span={12}>
          <Form.Item name="priority" label="Mức độ ưu tiên" rules={[{ required: true }]}>
            <Select>
              <Option value="high">
                <span style={{ color: '#ff4d4f' }}>Cao</span>
              </Option>
              <Option value="medium">
                <span style={{ color: '#faad14' }}>Trung bình</span>
              </Option>
              <Option value="low">
                <span style={{ color: '#52c41a' }}>Thấp</span>
              </Option>
            </Select>
          </Form.Item>
        </Col>
      </Row>

      <Form.Item name="status" label="Trạng thái">
        <Select>
          <Option value="todo">Cần làm</Option>
          <Option value="in-progress">Đang làm</Option>
          <Option value="done">Hoàn thành</Option>
        </Select>
      </Form.Item>

      <Form.Item label="Tags">
        <div style={{ marginBottom: 8 }}>
          {tags.map(tag => (
            <Tag
              key={tag}
              closable
              onClose={() => handleRemoveTag(tag)}
              style={{ marginBottom: 4 }}
            >
              {tag}
            </Tag>
          ))}
        </div>
        <div style={{ display: 'flex', gap: 8 }}>
          <Input
            placeholder="Nhập tag mới"
            value={inputTag}
            onChange={e => setInputTag(e.target.value)}
            onPressEnter={handleAddTag}
            style={{ flex: 1 }}
          />
          <Button icon={<PlusOutlined />} onClick={handleAddTag}>
            Thêm
          </Button>
        </div>
        <div style={{ fontSize: 12, color: '#999', marginTop: 4 }}>
          Nhấn Enter để thêm tag
        </div>
      </Form.Item>

      <Form.Item style={{ marginBottom: 0, textAlign: 'right' }}>
        <Space>
          <Button onClick={onCancel}>Hủy</Button>
          <Button type="primary" onClick={handleSubmit}>
            {initialData ? 'Cập nhật' : 'Tạo task'}
          </Button>
        </Space>
      </Form.Item>
    </Form>
  );
};

export default TaskForm;