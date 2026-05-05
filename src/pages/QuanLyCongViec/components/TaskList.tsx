import React, { useState, useMemo } from 'react';
import { Table, Button, Space, Input, Select, Tag, Popconfirm, Modal, Tooltip, Card, Row, Col } from 'antd';
import {
  PlusOutlined,
  EditOutlined,
  DeleteOutlined,
  SearchOutlined,
  ReloadOutlined,
} from '@ant-design/icons';
import type { ColumnsType } from 'antd/es/table';
import { Task, TaskStatus, priorityConfig, statusConfig } from '../components/types';
import TaskForm from './TaskForm';

const { Option } = Select;

interface Props {
  tasks: Task[];
  onAddTask: (task: Task) => void;
  onUpdateTask: (task: Task) => void;
  onDeleteTask: (id: string) => void;
}

const TaskList: React.FC<Props> = ({ tasks, onAddTask, onUpdateTask, onDeleteTask }) => {
  const [searchText, setSearchText] = useState('');
  const [filterStatus, setFilterStatus] = useState<TaskStatus | 'all'>('all');
  const [filterPriority, setFilterPriority] = useState<string>('all');
  const [sortBy, setSortBy] = useState<'deadline' | 'createdAt'>('deadline');
  const [sortOrder, setSortOrder] = useState<'ascend' | 'descend'>('ascend');
  const [modalVisible, setModalVisible] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | null>(null);

  const getPriorityTag = (priority: string) => {
    const config = priorityConfig[priority as keyof typeof priorityConfig];
    return <Tag color={config.color}>{config.label}</Tag>;
  };

  const getStatusTag = (status: TaskStatus) => {
    const config = statusConfig[status];
    return <Tag color={config.color}>{config.label}</Tag>;
  };

  const filteredAndSortedTasks = useMemo(() => {
    let filtered = [...tasks];

    if (searchText) {
      filtered = filtered.filter(
        task =>
          task.title.toLowerCase().includes(searchText.toLowerCase()) ||
          task.description.toLowerCase().includes(searchText.toLowerCase())
      );
    }
    if (filterStatus !== 'all') {
      filtered = filtered.filter(task => task.status === filterStatus);
    }
    if (filterPriority !== 'all') {
      filtered = filtered.filter(task => task.priority === filterPriority);
    }

    filtered.sort((a, b) => {
      let comparison = 0;
      if (sortBy === 'deadline') {
        comparison = a.deadline.localeCompare(b.deadline);
      } else {
        comparison = new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime();
      }
      return sortOrder === 'ascend' ? comparison : -comparison;
    });

    return filtered;
  }, [tasks, searchText, filterStatus, filterPriority, sortBy, sortOrder]);

  const columns: ColumnsType<Task> = [
    {
      title: 'STT',
      key: 'index',
      width: 60,
      render: (_: any, __: any, index: number) => index + 1,
    },
    {
      title: 'Tên task',
      dataIndex: 'title',
      key: 'title',
      sorter: true,
    },
    {
      title: 'Mô tả',
      dataIndex: 'description',
      key: 'description',
      ellipsis: true,
      width: 200,
      render: (text: string) => text || '—',
    },
    {
      title: 'Deadline',
      dataIndex: 'deadline',
      key: 'deadline',
      sorter: true,
      render: (deadline: string) => {
        const today = new Date().toISOString().split('T')[0];
        const isOverdue = deadline < today;
        return (
          <span style={{ color: isOverdue ? '#ff4d4f' : undefined }}>
            {deadline}
            {isOverdue && <Tag color="red" style={{ marginLeft: 8 }}>Quá hạn</Tag>}
          </span>
        );
      },
    },
    {
      title: 'Ưu tiên',
      dataIndex: 'priority',
      key: 'priority',
      render: (priority: string) => getPriorityTag(priority),
    },
    {
      title: 'Tags',
      dataIndex: 'tags',
      key: 'tags',
      render: (tags: string[]) => (
        <>
          {tags.map(tag => (
            <Tag key={tag}>{tag}</Tag>
          ))}
        </>
      ),
    },
    {
      title: 'Trạng thái',
      dataIndex: 'status',
      key: 'status',
      render: (status: TaskStatus) => getStatusTag(status),
    },
    {
      title: 'Thao tác',
      key: 'action',
      width: 120,
      render: (_: any, record: Task) => (
        <Space>
          <Tooltip title="Sửa">
            <Button
              type="link"
              icon={<EditOutlined />}
              onClick={() => {
                setEditingTask(record);
                setModalVisible(true);
              }}
            />
          </Tooltip>
          <Popconfirm
            title="Bạn có chắc muốn xóa task này?"
            onConfirm={() => onDeleteTask(record.id)}
            okText="Có"
            cancelText="Không"
          >
            <Tooltip title="Xóa">
              <Button type="link" danger icon={<DeleteOutlined />} />
            </Tooltip>
          </Popconfirm>
        </Space>
      ),
    },
  ];

  const handleAddTask = (task: Task) => {
    onAddTask(task);
    setModalVisible(false);
  };

  const handleUpdateTask = (task: Task) => {
    onUpdateTask(task);
    setModalVisible(false);
    setEditingTask(null);
  };

  const handleSubmit = (formData: Omit<Task, 'id' | 'createdAt'>) => {
    if (editingTask) {
      handleUpdateTask({
        ...editingTask,
        ...formData,
      });
    } else {
      handleAddTask({
        ...formData,
        id: Date.now().toString(),
        createdAt: new Date().toISOString(),
      });
    }
  };

  const resetFilters = () => {
    setSearchText('');
    setFilterStatus('all');
    setFilterPriority('all');
    setSortBy('deadline');
    setSortOrder('ascend');
  };

  return (
    <div>
      <Card>
        <Row gutter={[16, 16]} align="middle">
          <Col xs={24} md={4}>
            <Button
              type="primary"
              icon={<PlusOutlined />}
              onClick={() => {
                setEditingTask(null);
                setModalVisible(true);
              }}
              style={{ width: '100%' }}
            >
              Thêm task
            </Button>
          </Col>
          <Col xs={24} md={6}>
            <Input
              placeholder="Tìm kiếm theo tên/mô tả"
              prefix={<SearchOutlined />}
              value={searchText}
              onChange={e => setSearchText(e.target.value)}
              allowClear
            />
          </Col>
          <Col xs={12} md={4}>
            <Select
              placeholder="Lọc theo trạng thái"
              value={filterStatus}
              onChange={setFilterStatus}
              style={{ width: '100%' }}
              allowClear
            >
              <Option value="all">Tất cả</Option>
              <Option value="todo">Cần làm</Option>
              <Option value="in-progress">Đang làm</Option>
              <Option value="done">Hoàn thành</Option>
            </Select>
          </Col>
          <Col xs={12} md={4}>
            <Select
              placeholder="Lọc theo ưu tiên"
              value={filterPriority}
              onChange={setFilterPriority}
              style={{ width: '100%' }}
              allowClear
            >
              <Option value="all">Tất cả</Option>
              <Option value="high">Cao</Option>
              <Option value="medium">Trung bình</Option>
              <Option value="low">Thấp</Option>
            </Select>
          </Col>
          <Col xs={12} md={3}>
            <Select
              value={sortBy}
              onChange={setSortBy}
              style={{ width: '100%' }}
            >
              <Option value="deadline">Theo deadline</Option>
              <Option value="createdAt">Theo ngày tạo</Option>
            </Select>
          </Col>
          <Col xs={12} md={3}>
            <Select
              value={sortOrder}
              onChange={setSortOrder}
              style={{ width: '100%' }}
            >
              <Option value="ascend">Tăng dần</Option>
              <Option value="descend">Giảm dần</Option>
            </Select>
          </Col>
        </Row>

        <div style={{ marginTop: 16, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            Hiển thị {filteredAndSortedTasks.length} / {tasks.length} task
          </div>
          <Button icon={<ReloadOutlined />} onClick={resetFilters}>
            Đặt lại bộ lọc
          </Button>
        </div>
      </Card>

      <Table
        columns={columns}
        dataSource={filteredAndSortedTasks}
        rowKey="id"
        style={{ marginTop: 16 }}
        pagination={{
          pageSize: 10,
          showSizeChanger: true,
          showTotal: (total, range) => `${range[0]}-${range[1]} của ${total} task`,
        }}
      />

      <Modal
        title={editingTask ? 'Chỉnh sửa task' : 'Thêm task mới'}
        visible={modalVisible}
        onCancel={() => {
          setModalVisible(false);
          setEditingTask(null);
        }}
        footer={null}
        destroyOnClose
        width={600}
      >
        <TaskForm
          initialData={editingTask || undefined}
          onSubmit={handleSubmit}
          onCancel={() => {
            setModalVisible(false);
            setEditingTask(null);
          }}
        />
      </Modal>
    </div>
  );
};

export default TaskList;