import React, { useState } from 'react';
import { Layout, Menu } from 'antd';
import {
  TeamOutlined, FormOutlined, UserOutlined,
  BarChartOutlined, HomeOutlined
} from '@ant-design/icons';

import ClubManagement from '../CauLacBo/component/ClubManagement';
import ApplicationManagement from '../CauLacBo/component/ApplicationManagement';
import MemberManagement from '../CauLacBo/component/MemberManagement';
import StatisticsReport from '../CauLacBo/component/StatisticsReport';

import {
  Club, Application, Member, ApplicationStatus,
  Gender, ClubStatus
} from '../CauLacBo/component/types';

const { Header, Content, Sider } = Layout;

const initialClubs: Club[] = [
  {
    id: '1',
    avatar: 'data:image/jpeg;base64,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',
    tenClub: 'Câu lạc bộ Lập trình',
    ngayThanhLap: new Date('2020-01-15'),
    moTa: '<p>Câu lạc bộ dành cho sinh viên đam mê <strong>lập trình</strong> và công nghệ</p>',
    chuNhiem: 'Nguyễn Văn A',
    hoatDong: true,
    createdAt: new Date('2020-01-15'),
  },
  {
    id: '2',
    avatar: 'https://www.google.com.vn/imgres?q=%E1%BA%A3nh%20c%C3%A2u%20l%E1%BA%A1c%20b%E1%BB%99&imgurl=https%3A%2F%2Fpng.pngtree.com%2Felement_our%2Fmd%2F20180517%2Fmd_5afd56a7b8054.jpg&imgrefurl=https%3A%2F%2Fvi.pngtree.com%2Ffreepng%2Fmodern-badminton-sports-club-badge-logo_3569591.html&docid=9wOU3waTfcMZjM&tbnid=jt6ctIenKX29sM&vet=12ahUKEwjyqNXixMmTAxWyzckDHRxVJLAQnPAOegQIIRAB..i&w=640&h=640&hcb=2&ved=2ahUKEwjyqNXixMmTAxWyzckDHRxVJLAQnPAOegQIIRAB',
    tenClub: 'Câu lạc bộ Tiếng Anh',
    ngayThanhLap: new Date('2021-03-20'),
    moTa: '<p>Nâng cao kỹ năng <strong>Tiếng Anh</strong> giao tiếp và học thuật</p>',
    chuNhiem: 'Trần Thị B',
    hoatDong: true,
    createdAt: new Date('2021-03-20'),
  },
];

const initialApplications: Application[] = [
  {
    id: '1',
    hoTen: 'Lê Văn C',
    email: 'levanc@gmail.com',
    soDienThoai: '0987654321',
    gioiTinh: 'male',
    diaChi: 'Hà Nội',
    soTruong: 'Lập trình Web',
    clubId: '1',
    lyDoDangKy: 'Muốn học hỏi và phát triển kỹ năng lập trình',
    trangThai: 'pending',
    createdAt: new Date('2024-01-10'),
  },
  {
    id: '2',
    hoTen: 'Phạm Thị D',
    email: 'phamthid@gmail.com',
    soDienThoai: '0978123456',
    gioiTinh: 'female',
    diaChi: 'Hải Phòng',
    soTruong: 'Giao tiếp',
    clubId: '2',
    lyDoDangKy: 'Muốn cải thiện khả năng giao tiếp tiếng Anh',
    trangThai: 'approved',
    createdAt: new Date('2024-01-15'),
  },
];

const initialMembers: Member[] = [
  {
    id: '1',
    applicationId: '2',
    clubId: '2',
    hoTen: 'Phạm Thị D',
    email: 'phamthid@example.com',
    soDienThoai: '0978123456',
    gioiTinh: 'female',
    diaChi: 'Hải Phòng',
    soTruong: 'Giao tiếp',
    ngayThamGia: new Date('2024-01-20'),
  },
];

const App: React.FC = () => {
  const [clubs, setClubs] = useState<Club[]>(initialClubs);
  const [applications, setApplications] = useState<Application[]>(initialApplications);
  const [members, setMembers] = useState<Member[]>(initialMembers);
  const [activeMenu, setActiveMenu] = useState('clubs');
  const [selectedClub, setSelectedClub] = useState<Club | null>(null);
  const [showMemberList, setShowMemberList] = useState(false);

  const handleAddMember = (member: Member) => {
    setMembers([...members, member]);
  };

  const handleViewMembers = (club: Club) => {
    setSelectedClub(club);
    setShowMemberList(true);
  };

  const handleBackToClubs = () => {
    setSelectedClub(null);
    setShowMemberList(false);
  };

  const renderContent = () => {
    if (showMemberList) {
      return (
        <MemberManagement
          members={members}
          clubs={clubs}
          applications={applications}
          onMembersChange={setMembers}
          selectedClub={selectedClub}
          onBack={handleBackToClubs}
        />
      );
    }

    switch (activeMenu) {
      case 'clubs':
        return (
          <ClubManagement
            data={clubs}
            onChange={setClubs}
            onViewMembers={handleViewMembers}
          />
        );
      case 'applications':
        return (
          <ApplicationManagement
            applications={applications}
            clubs={clubs}
            members={members}
            onChange={setApplications}
            onMembersChange={setMembers}
            onAddMember={handleAddMember}
          />
        );
      case 'members':
        return (
          <MemberManagement
            members={members}
            clubs={clubs}
            applications={applications}
            onMembersChange={setMembers}
          />
        );
      case 'statistics':
        return (
          <StatisticsReport
            clubs={clubs}
            applications={applications}
            members={members}
          />
        );
      default:
        return null;
    }
  };

  return (
    <Layout style={{ minHeight: '100vh' }}>
      <Sider width={250} theme="dark">
        <div style={{ height: 32, margin: 16, color: '#fff', textAlign: 'center', fontSize: 18 }}>
          CLB Management
        </div>
        <Menu
          theme="dark"
          mode="inline"
          selectedKeys={[activeMenu]}
          onClick={({ key }) => {
            setActiveMenu(key);
            setShowMemberList(false);
            setSelectedClub(null);
          }}
        >
          <Menu.Item key="clubs" icon={<HomeOutlined />}>
            Quản lý CLB
          </Menu.Item>
          <Menu.Item key="applications" icon={<FormOutlined />}>
            Đơn đăng ký
          </Menu.Item>
          <Menu.Item key="members" icon={<UserOutlined />}>
            Thành viên
          </Menu.Item>
          <Menu.Item key="statistics" icon={<BarChartOutlined />}>
            Báo cáo thống kê
          </Menu.Item>
        </Menu>
      </Sider>
      <Layout>
        <Header style={{ background: '#fff', padding: '0 24px', boxShadow: '0 1px 4px rgba(0,0,0,0.1)' }}>
          <h2 style={{ margin: 0, lineHeight: '64px' }}>
            {activeMenu === 'clubs' && 'Quản lý Câu lạc bộ'}
            {activeMenu === 'applications' && 'Quản lý Đơn đăng ký'}
            {activeMenu === 'members' && 'Quản lý Thành viên'}
            {activeMenu === 'statistics' && 'Báo cáo Thống kê'}
          </h2>
        </Header>
        <Content style={{ margin: 24, padding: 24, background: '#fff', minHeight: 280 }}>
          {renderContent()}
        </Content>
      </Layout>
    </Layout>
  );
};

export default App;