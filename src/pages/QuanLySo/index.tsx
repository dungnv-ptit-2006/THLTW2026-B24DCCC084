import React, { useState } from 'react';
import { Layout, Tabs, Menu } from 'antd';
import {
  SettingOutlined,
  UserOutlined,
  BookOutlined,
  FileTextOutlined,
  SearchOutlined,
  BarChartOutlined,
  AppstoreOutlined
} from '@ant-design/icons';

import CustomFieldManager from '../QuanLySo/components/CustomFieldManagement';
import QuyetDinhManager from '../QuanLySo/components/QuyetDinhManagement';
import SoVanBangManager from '../QuanLySo/components/SoVanBangManagement';
import VanBangManager from '../QuanLySo/components/VanBangManagement';
import TraCuuVanBang from '../QuanLySo/components/TraCuuVanBang';
import ThongKeTraCuu from '../QuanLySo/components/ThongKeTraCuu';

import {
  CustomField,
  QuyetDinhTotNghiep,
  SoVanBang,
  VanBang,
  ThongKeTraCuu as ThongKeTraCuuType
} from './components/types';

const { Header, Content, Sider } = Layout;
const { TabPane } = Tabs;

const App: React.FC = () => {
  const [customFields, setCustomFields] = useState<CustomField[]>([
    { id: '1', tenTruong: 'Dân tộc', kieuDuLieu: 'string', batBuoc: false, thuTu: 0 },
    { id: '2', tenTruong: 'Nơi sinh', kieuDuLieu: 'string', batBuoc: true, thuTu: 1 },
    { id: '3', tenTruong: 'Điểm trung bình', kieuDuLieu: 'number', batBuoc: true, thuTu: 2 },
    { id: '4', tenTruong: 'Xếp hạng', kieuDuLieu: 'string', batBuoc: false, thuTu: 3 },
    { id: '5', tenTruong: 'Hệ đào tạo', kieuDuLieu: 'string', batBuoc: true, thuTu: 4 },
  ]);

  const [quyetDinhList, setQuyetDinhList] = useState<QuyetDinhTotNghiep[]>([
    {
      id: '1',
      soQd: '123/QĐ-ĐHKT',
      ngayBanHanh: new Date('2024-06-15'),
      trichYeu: 'Quyết định công nhận tốt nghiệp đợt 1 năm 2024',
      soVanBangId: '1',
      soLanTraCuu: 0
    },
    {
      id: '2',
      soQd: '456/QĐ-ĐHKT',
      ngayBanHanh: new Date('2024-12-20'),
      trichYeu: 'Quyết định công nhận tốt nghiệp đợt 2 năm 2024',
      soVanBangId: '1',
      soLanTraCuu: 0
    }
  ]);

  const [soVanBangList, setSoVanBangList] = useState<SoVanBang[]>([
    {
      id: '1',
      nam: 2024,
      soVaoSoHienTai: 2,
      soVanBangId: 'SVB2024',
      quyetDinhIds: ['1', '2']
    }
  ]);

  const [vanBangList, setVanBangList] = useState<VanBang[]>([
    {
      id: '1',
      soVaoSo: 1,
      soHieuVanBang: 'VB2024-001',
      maSinhVien: '20210001',
      hoTen: 'Nguyễn Văn A',
      ngaySinh: new Date('2002-01-15'),
      soVanBangId: '1',
      quyetDinhId: '1',
      thongTinBoSung: {
        'Dân tộc': 'Kinh',
        'Nơi sinh': 'Hà Nội',
        'Điểm trung bình': 8.5,
        'Xếp hạng': 'Giỏi',
        'Hệ đào tạo': 'Chính quy'
      },
      ngayTao: new Date()
    },
    {
      id: '2',
      soVaoSo: 2,
      soHieuVanBang: 'VB2024-002',
      maSinhVien: '20210002',
      hoTen: 'Trần Thị B',
      ngaySinh: new Date('2002-03-20'),
      soVanBangId: '1',
      quyetDinhId: '1',
      thongTinBoSung: {
        'Dân tộc': 'Kinh',
        'Nơi sinh': 'Hải Phòng',
        'Điểm trung bình': 9.2,
        'Xếp hạng': 'Xuất sắc',
        'Hệ đào tạo': 'Chính quy'
      },
      ngayTao: new Date()
    }
  ]);

  const [thongKeTraCuu, setThongKeTraCuu] = useState<ThongKeTraCuuType[]>([]);

  const handleUpdateSoVaoSo = (soVanBangId: string, soMoi: number) => {
    setSoVanBangList(prev =>
      prev.map(sb =>
        sb.id === soVanBangId ? { ...sb, soVaoSoHienTai: soMoi } : sb
      )
    );
  };

  const handleUpdateSoVanBangQuyetDinh = (soVanBangId: string, quyetDinhId: string, isAdding: boolean) => {
    setSoVanBangList(prev => 
      prev.map(sb => {
        if (sb.id === soVanBangId) {
          if (isAdding) {
            // Thêm quyết định mới vào danh sách nếu chưa tồn tại
            if (!sb.quyetDinhIds.includes(quyetDinhId)) {
              return { ...sb, quyetDinhIds: [...sb.quyetDinhIds, quyetDinhId] };
            }
          } else {
            // Xóa quyết định khỏi danh sách
            return { ...sb, quyetDinhIds: sb.quyetDinhIds.filter(id => id !== quyetDinhId) };
          }
        }
        return sb;
      })
    );
  };

  const handleTraCuu = (quyetDinhId: string) => {
    setQuyetDinhList(prev =>
      prev.map(qd =>
        qd.id === quyetDinhId ? { ...qd, soLanTraCuu: qd.soLanTraCuu + 1 } : qd
      )
    );
    
    // Ghi nhận thống kê tra cứu
    const newThongKe: ThongKeTraCuuType = {
      quyetDinhId,
      soQuyetDinh: quyetDinhList.find(q => q.id === quyetDinhId)?.soQd || '',
      soLanTraCuu: 1,
      thoiGian: new Date()
    };
    setThongKeTraCuu([...thongKeTraCuu, newThongKe]);
  };

  const [activeMenu, setActiveMenu] = useState('config');

  const renderContent = () => {
    switch (activeMenu) {
      case 'config':
        return (
          <CustomFieldManager
            data={customFields}
            onChange={setCustomFields}
          />
        );
      case 'so-van-bang':
        return (
          <SoVanBangManager
            data={soVanBangList}
            quyetDinhList={quyetDinhList}
            onChange={setSoVanBangList}
          />
        );
      case 'quyet-dinh':
        return (
          <QuyetDinhManager
            data={quyetDinhList}
            soVanBangList={soVanBangList}
            onChange={setQuyetDinhList}
            onUpdateSoVanBang={handleUpdateSoVanBangQuyetDinh}
          />
        );
      case 'van-bang':
        return (
          <VanBangManager
            data={vanBangList}
            soVanBangList={soVanBangList}
            quyetDinhList={quyetDinhList}
            customFields={customFields}
            onChange={setVanBangList}
            onUpdateSoVaoSo={handleUpdateSoVaoSo}
          />
        );
      case 'tra-cuu':
        return (
          <TraCuuVanBang
            vanBangList={vanBangList}
            quyetDinhList={quyetDinhList}
            soVanBangList={soVanBangList}
            customFields={customFields}
            onTraCuu={handleTraCuu}
          />
        );
      case 'thong-ke':
        return (
          <ThongKeTraCuu
            quyetDinhList={quyetDinhList}
            thongKeList={thongKeTraCuu}
          />
        );
      default:
        return null;
    }
  };

  return (
    <Layout style={{ minHeight: '100vh' }}>
      <Layout>
        <Sider width={250} theme="light">
          <Menu
            mode="inline"
            selectedKeys={[activeMenu]}
            style={{ height: '100%', borderRight: 0 }}
            onClick={({ key }) => setActiveMenu(key)}
          >
            <Menu.Item key="config" icon={<SettingOutlined />}>
              Cấu hình biểu mẫu
            </Menu.Item>
            <Menu.Item key="so-van-bang" icon={<BookOutlined />}>
              Sổ văn bằng
            </Menu.Item>
            <Menu.Item key="quyet-dinh" icon={<FileTextOutlined />}>
              Quyết định tốt nghiệp
            </Menu.Item>
            <Menu.Item key="van-bang" icon={<UserOutlined />}>
              Quản lý văn bằng
            </Menu.Item>
            <Menu.Item key="tra-cuu" icon={<SearchOutlined />}>
              Tra cứu văn bằng
            </Menu.Item>
            <Menu.Item key="thong-ke" icon={<BarChartOutlined />}>
              Thống kê tra cứu
            </Menu.Item>
          </Menu>
        </Sider>
        <Layout style={{ padding: '24px' }}>
          <Content style={{ background: '#fff', padding: 24, minHeight: 280 }}>
            {renderContent()}
          </Content>
        </Layout>
      </Layout>
    </Layout>
  );
};

export default App;