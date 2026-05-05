export type Priority = 'high' | 'medium' | 'low';
export type TaskStatus = 'todo' | 'in-progress' | 'done';

export interface Task {
  id: string;
  title: string;
  description: string;
  deadline: string;
  priority: Priority;
  tags: string[];
  status: TaskStatus;
  createdAt: string;
}

export const priorityConfig = {
  high: { label: 'Cao', color: '#ff4d4f', bg: '#fff1f0' },
  medium: { label: 'Trung bình', color: '#faad14', bg: '#fffbe6' },
  low: { label: 'Thấp', color: '#52c41a', bg: '#f6ffed' },
};

export const statusConfig = {
  todo: { label: 'Cần làm', color: '#1890ff' },
  'in-progress': { label: 'Đang làm', color: '#faad14' },
  done: { label: 'Hoàn thành', color: '#52c41a' },
};