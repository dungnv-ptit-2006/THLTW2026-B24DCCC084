import React, { useState, useEffect } from 'react';
import { Layout, Menu } from 'antd';
import Dashboard from './components/Dashboard';
import KanbanBoard from './components/KanbanBoard';
import TaskList from './components/TaskList';
import { Task, TaskStatus } from '../QuanLyCongViec/components/types';

const { Header, Content, Sider } = Layout;

const App: React.FC = () => {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [activeMenu, setActiveMenu] = useState('dashboard');

  // Load tasks from localStorage
  useEffect(() => {
    const storedTasks = localStorage.getItem('tasks');
    if (storedTasks) {
      setTasks(JSON.parse(storedTasks));
    } else {
      const sampleTasks: Task[] = [
        {
          id: '1',
          title: 'Xây dựng giao diện Dashboard',
          description: 'Thiết kế và phát triển trang Dashboard với các thống kê',
          deadline: '2026-5-20',
          priority: 'high',
          tags: ['frontend', 'ui'],
          status: 'todo',
          createdAt: new Date().toISOString(),
        },
        {
          id: '2',
          title: 'Tích hợp react-beautiful-dnd',
          description: 'Cài đặt và cấu hình drag-drop cho Kanban board',
          deadline: '2026-5-18',
          priority: 'medium',
          tags: ['dnd', 'frontend'],
          status: 'in-progress',
          createdAt: new Date().toISOString(),
        },
        {
          id: '3',
          title: 'Viết unit tests',
          description: 'Viết tests cho các component chính',
          deadline: '2026-5-25',
          priority: 'low',
          tags: ['testing'],
          status: 'todo',
          createdAt: new Date().toISOString(),
        },
        {
          id: '4',
          title: 'Tối ưu performance',
          description: 'Tối ưu re-render và bundle size',
          deadline: '2026-5-15',
          priority: 'high',
          tags: ['optimization'],
          status: 'in-progress',
          createdAt: new Date().toISOString(),
        },
        {
          id: '5',
          title: 'Deploy lên Vercel',
          description: 'Deploy ứng dụng và cấu hình domain',
          deadline: '2026-5-22',
          priority: 'medium',
          tags: ['deployment'],
          status: 'done',
          createdAt: new Date().toISOString(),
        },
      ];
      setTasks(sampleTasks);
      localStorage.setItem('tasks', JSON.stringify(sampleTasks));
    }
  }, []);

  // lưu vào localStorage
  const updateTasks = (newTasks: Task[]) => {
    setTasks(newTasks);
    localStorage.setItem('tasks', JSON.stringify(newTasks));
  };

  const addTask = (task: Task) => {
    updateTasks([...tasks, task]);
  };

  const updateTask = (updatedTask: Task) => {
    updateTasks(tasks.map(task => task.id === updatedTask.id ? updatedTask : task));
  };

  const deleteTask = (id: string) => {
    updateTasks(tasks.filter(task => task.id !== id));
  };

  const updateTaskStatus = (id: string, status: TaskStatus) => {
    updateTasks(tasks.map(task => task.id === id ? { ...task, status } : task));
  };

  const renderContent = () => {
    switch (activeMenu) {
      case 'dashboard':
        return <Dashboard tasks={tasks} />;
      case 'kanban':
        return (
          <KanbanBoard 
            tasks={tasks} 
            onUpdateStatus={updateTaskStatus}
            onUpdateTask={updateTask}
            onDeleteTask={deleteTask}
          />
        );
      case 'list':
        return (
          <TaskList
            tasks={tasks}
            onAddTask={addTask}
            onUpdateTask={updateTask}
            onDeleteTask={deleteTask}
          />
        );
      default:
        return <Dashboard tasks={tasks} />;
    }
  };

  return (
    <Layout style={{ minHeight: '100vh' }}>
      <Layout>
        <Sider width={140} style={{ background: '#fff' }}>
          <Menu
            mode="inline"
            selectedKeys={[activeMenu]}
            style={{ height: '100%', borderRight: 0 }}
            onClick={({ key }) => setActiveMenu(key)}
          >
            <Menu.Item key="dashboard" >
              Dashboard
            </Menu.Item>
            <Menu.Item key="kanban" >
              Kanban Board
            </Menu.Item>
            <Menu.Item key="list" >
              Danh sách Task
            </Menu.Item>
          </Menu>
        </Sider>
        <Layout style={{ padding: '12px' }}>
          <Content
            style={{
              background: '#fff',
              padding: 24,
              margin: 0,
              minHeight: 280,
              borderRadius: 8,
            }}
          >
            {renderContent()}
          </Content>
        </Layout>
      </Layout>
    </Layout>
  );
};

export default App;