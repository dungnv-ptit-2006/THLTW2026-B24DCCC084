import React, { useState } from 'react';
import { Layout, Typography, Card, Empty } from 'antd';
import { BookOutlined } from '@ant-design/icons';
import CourseManagement from '../QuanLyKhoaHoc/components/CourseManagement';
import { Course, GIANG_VIEN_LIST } from '../QuanLyKhoaHoc/components/types';

const {Content} = Layout;
const { Title } = Typography;

const initialCourses: Course[] = [
  {
    id: '1',
    tenKhoaHoc: 'Lập trình React cơ bản',
    giangVien: '1',
    soLuongHocVien: 45,
    trangThai: 'active',
    moTa: '<p>Khóa học <strong>Lập trình React cơ bản</strong> dành cho người mới bắt đầu. Học viên sẽ được trang bị kiến thức về React, JSX, Components, Props, State, Hooks cơ bản.</p><ul><li>Thời lượng: 30 giờ</li><li>Bài tập thực hành: 10 bài</li><li>Đồ án cuối khóa: 1</li></ul>',
    ngayTao: new Date('2026-01-15')
  },
  {
    id: '2',
    tenKhoaHoc: 'Node.js & Express nâng cao',
    giangVien: '2',
    soLuongHocVien: 32,
    trangThai: 'active',
    moTa: '<p>Khóa học <strong>Node.js & Express nâng cao</strong> dành cho học viên đã có kiến thức cơ bản về JavaScript. Nội dung bao gồm xây dựng RESTful API, xác thực JWT, kết nối database, xử lý bất đồng bộ.</p>',
    ngayTao: new Date('2026-02-10')
  },
  {
    id: '3',
    tenKhoaHoc: 'Cơ sở dữ liệu MySQL',
    giangVien: '2',
    soLuongHocVien: 68,
    trangThai: 'completed',
    moTa: '<p>Khóa học <strong>Cơ sở dữ liệu MySQL</strong> giúp học viên nắm vững kiến thức về SQL, thiết kế database, tối ưu truy vấn, transaction và stored procedure.</p>',
    ngayTao: new Date('2026-02-05')
  },
  {
    id: '4',
    tenKhoaHoc: 'Machine Learning cơ bản',
    giangVien: '3',
    soLuongHocVien: 25,
    trangThai: 'paused',
    moTa: '<p>Khóa học <strong>Machine Learning cơ bản</strong> giới thiệu các thuật toán ML phổ biến như Linear Regression, Logistic Regression, Decision Tree, K-Means. Sử dụng Python và Scikit-learn.</p>',
    ngayTao: new Date('2026-03-20')
  },
  {
    id: '5',
    tenKhoaHoc: 'An toàn thông tin mạng',
    giangVien: '4',
    soLuongHocVien: 0,
    trangThai: 'active',
    moTa: '<p>Khóa học <strong>An toàn thông tin mạng</strong> cung cấp kiến thức về bảo mật web, mã hóa dữ liệu, phòng chống tấn công XSS, SQL Injection, CSRF.</p>',
    ngayTao: new Date('2026-04-01')
  },
  {
    id: '6',
    tenKhoaHoc: 'Flutter & Dart',
    giangVien: '5',
    soLuongHocVien: 15,
    trangThai: 'active',
    moTa: '<p>Khóa học <strong>Flutter & Dart</strong> giúp học viên xây dựng ứng dụng mobile đa nền tảng với Flutter. Nội dung bao gồm: Widget, Layout, State Management, API integration.</p>',
    ngayTao: new Date('2026-03-01')
  },
  {
    id: '7',
    tenKhoaHoc: 'Lập trình Python',
    giangVien: '3',
    soLuongHocVien: 52,
    trangThai: 'completed',
    moTa: '<p>Khóa học <strong>Lập trình Python</strong> từ cơ bản đến nâng cao. Học viên sẽ được làm quen với cú pháp, OOP, xử lý file, thư viện phổ biến như NumPy, Pandas.</p>',
    ngayTao: new Date('2026-03-10')
  }
];

const App: React.FC = () => {
  const [courses, setCourses] = useState<Course[]>(initialCourses);

  return (
    <Layout style={{ minHeight: '100vh', background: '#f0f2f5' }}>
      
      
      <Content style={{ padding: '24px 48px' }}>
        <Card 
          title="Danh sách khóa học"
          extra={
            <Typography.Text type="secondary">
              Tổng số: {courses.length} khóa học
            </Typography.Text>
          }
        >
          {courses.length === 0 ? (
            <Empty description="Chưa có khóa học nào" />
          ) : (
            <CourseManagement data={courses} onChange={setCourses} />
          )}
        </Card>
      </Content>
      
      
    </Layout>
  );
};

export default App;