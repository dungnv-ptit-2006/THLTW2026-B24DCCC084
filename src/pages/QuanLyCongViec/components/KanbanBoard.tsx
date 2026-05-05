import React, { useState } from 'react';
import { DragDropContext, Droppable, Draggable, DropResult } from 'react-beautiful-dnd';
import { Card, Tag, Empty, Modal, Button, Space, Tooltip } from 'antd';
import { ClockCircleOutlined, EditOutlined, DeleteOutlined } from '@ant-design/icons';
import { Task, TaskStatus, priorityConfig } from '../components/types';
import TaskForm from './TaskForm';

interface Props {
  tasks: Task[];
  onUpdateStatus: (id: string, status: TaskStatus) => void;
  onUpdateTask?: (task: Task) => void;
  onDeleteTask?: (id: string) => void;
}

const KanbanBoard: React.FC<Props> = ({ tasks, onUpdateStatus, onUpdateTask, onDeleteTask }) => {
  const [selectedTask, setSelectedTask] = useState<Task | null>(null);
  const [editModalVisible, setEditModalVisible] = useState(false);

  const columns: { id: TaskStatus; title: string; color: string }[] = [
    { id: 'todo', title: 'Cần làm', color: '#1890ff' },
    { id: 'in-progress', title: 'Đang làm', color: '#faad14' },
    { id: 'done', title: 'Hoàn thành', color: '#52c41a' },
  ];

  const getTasksByStatus = (status: TaskStatus) => {
    return tasks.filter(task => task.status === status);
  };

  const handleDragEnd = (result: DropResult) => {
    const { destination, source, draggableId } = result;

    if (!destination) return;

    if (
      destination.droppableId === source.droppableId &&
      destination.index === source.index
    ) {
      return;
    }

    onUpdateStatus(draggableId, destination.droppableId as TaskStatus);
  };

  const getPriorityTag = (priority: string) => {
    const config = priorityConfig[priority as keyof typeof priorityConfig];
    return <Tag color={config.color}>{config.label}</Tag>;
  };

  const formatDate = (dateStr: string) => {
    const today = new Date().toISOString().split('T')[0];
    const isOverdue = dateStr < today;
    return (
      <span style={{ color: isOverdue ? '#ff4d4f' : '#666', fontSize: 12 }}>
        <ClockCircleOutlined style={{ marginRight: 4 }} />
        {dateStr}
        {isOverdue && (
          <Tag color="red" style={{ marginLeft: 4, fontSize: 11, padding: '0 6px', lineHeight: '18px' }}>
            Quá hạn
          </Tag>
        )}
      </span>
    );
  };

  const handleEditTask = (task: Task) => {
    setSelectedTask(task);
    setEditModalVisible(true);
  };

  const handleUpdateTask = (updatedTask: Omit<Task, 'id' | 'createdAt'>) => {
    if (selectedTask && onUpdateTask) {
      onUpdateTask({
        ...selectedTask,
        ...updatedTask,
      });
    }
    setEditModalVisible(false);
    setSelectedTask(null);
  };

  const handleDeleteTask = (id: string) => {
    if (onDeleteTask) {
      onDeleteTask(id);
    }
  };

  const renderTaskCard = (task: Task, index: number) => {
    const now = new Date();
    const today = now.toISOString().split('T')[0];
    const isOverdue = task.status !== 'done' && task.deadline < today;

    return (
      <Draggable key={task.id} draggableId={task.id} index={index}>
        {(provided, snapshot) => (
          <div
            ref={provided.innerRef}
            {...provided.draggableProps}
            {...provided.dragHandleProps}
            style={{
              ...provided.draggableProps.style,
              marginBottom: 8,
            }}
          >
            <Card
              size="small"
              style={{
                background: snapshot.isDragging ? '#fafafa' : '#fff',
                borderLeft: `3px solid ${isOverdue ? '#ff4d4f' : priorityConfig[task.priority].color}`,
                cursor: 'grab',
              }}
              actions={[
                <Tooltip title="Chỉnh sửa" key="edit">
                  <EditOutlined 
                    style={{ color: '#1890ff' }} 
                    onClick={(e) => {
                      e.stopPropagation();
                      handleEditTask(task);
                    }}
                  />
                </Tooltip>,
                onDeleteTask && (
                  <Tooltip title="Xóa" key="delete">
                    <DeleteOutlined 
                      style={{ color: '#ff4d4f' }} 
                      onClick={(e) => {
                        e.stopPropagation();
                        handleDeleteTask(task.id);
                      }}
                    />
                  </Tooltip>
                ),
              ].filter(Boolean)}
            >
              <Card.Meta
                title={
                  <div style={{ fontWeight: 500, fontSize: 14 }}>
                    {task.title}
                  </div>
                }
                description={
                  <div>
                    {task.description && (
                      <div style={{ fontSize: 12, color: '#999', marginBottom: 8 }}>
                        {task.description.length > 60 
                          ? task.description.substring(0, 60) + '...' 
                          : task.description}
                      </div>
                    )}
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 4, marginBottom: 8 }}>
                      {getPriorityTag(task.priority)}
                      {task.tags.slice(0, 2).map(tag => (
                        <Tag key={tag} style={{ fontSize: 11, margin: 0 }}>
                          {tag}
                        </Tag>
                      ))}
                      {task.tags.length > 2 && (
                        <Tag style={{ fontSize: 11, margin: 0 }}>
                          +{task.tags.length - 2}
                        </Tag>
                      )}
                    </div>
                    <div>
                      {formatDate(task.deadline)}
                    </div>
                  </div>
                }
              />
            </Card>
          </div>
        )}
      </Draggable>
    );
  };

  return (
    <>
      <DragDropContext onDragEnd={handleDragEnd}>
        <div style={{ display: 'flex', gap: 16, overflowX: 'auto', minHeight: 500 }}>
          {columns.map(column => (
            <div
              key={column.id}
              style={{
                flex: 1,
                minWidth: 300,
                background: '#f5f5f5',
                borderRadius: 8,
                padding: 12,
              }}
            >
              <div
                style={{
                  padding: '8px 12px',
                  background: column.color,
                  borderRadius: 6,
                  color: '#fff',
                  fontWeight: 'bold',
                  marginBottom: 12,
                  display: 'flex',
                  justifyContent: 'space-between',
                }}
              >
                <span>{column.title}</span>
                <span style={{ background: 'rgba(0,0,0,0.2)', padding: '0 8px', borderRadius: 12 }}>
                  {getTasksByStatus(column.id).length}
                </span>
              </div>

              <Droppable droppableId={column.id}>
                {(provided, snapshot) => (
                  <div
                    ref={provided.innerRef}
                    {...provided.droppableProps}
                    style={{
                      minHeight: 400,
                      background: snapshot.isDraggingOver ? '#e6f7ff' : '#f5f5f5',
                      borderRadius: 4,
                      transition: 'background 0.2s',
                    }}
                  >
                    {getTasksByStatus(column.id).map((task, index) => renderTaskCard(task, index))}
                    {provided.placeholder}
                    {getTasksByStatus(column.id).length === 0 && (
                      <Empty
                        image={Empty.PRESENTED_IMAGE_SIMPLE}
                        description="Không có task"
                        style={{ marginTop: 40 }}
                      />
                    )}
                  </div>
                )}
              </Droppable>
            </div>
          ))}
        </div>
      </DragDropContext>

      <Modal
        title="Chỉnh sửa task"
        visible={editModalVisible}
        onCancel={() => {
          setEditModalVisible(false);
          setSelectedTask(null);
        }}
        footer={null}
        destroyOnClose
        width={600}
      >
        {selectedTask && (
          <TaskForm
            initialData={selectedTask}
            onSubmit={handleUpdateTask}
            onCancel={() => {
              setEditModalVisible(false);
              setSelectedTask(null);
            }}
          />
        )}
      </Modal>
    </>
  );
};

export default KanbanBoard;