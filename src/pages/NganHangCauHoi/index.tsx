// App.tsx
import React, { useState } from 'react';
import { Layout, Tabs } from 'antd';

import KhoiKienThucManager from './components/KhoiKienThucManager';
import MonHocManager from './components/MonHocManager';
import CauHoiManager from './components/CauHoiManager';
import TaoDeThi from './components/TaoDeThi';
import { KhoiKienThuc, MonHoc, CauHoi, DeThi } from './components/types';

const { Header, Content, } = Layout;
const { TabPane } = Tabs;

const App: React.FC = () => {
  // State quản lý dữ liệu
  const [khoiKienThucs, setKhoiKienThucs] = useState<KhoiKienThuc[]>([
    { id: '1', ten: 'Tổng quan', moTa: 'Kiến thức tổng quan về môn học' },
    { id: '2', ten: 'Chuyên sâu', moTa: 'Kiến thức chuyên sâu' },
    { id: '3', ten: 'Thực hành', moTa: 'Kiến thức thực hành' },
  ]);

  const [monHocs, setMonHocs] = useState<MonHoc[]>([
    { 
      id: '1', 
      maMon: 'CT101', 
      tenMon: 'Lập trình cơ bản', 
      soTinChi: 3,
      khoiKienThucs: ['1', '3']
    },
    { 
      id: '2', 
      maMon: 'CT201', 
      tenMon: 'Cấu trúc dữ liệu', 
      soTinChi: 4,
      khoiKienThucs: ['1', '2']
    },
  ]);

  const [cauHois, setCauHois] = useState<CauHoi[]>([
    {
      id: '1',
      maCauHoi: 'CH001',
      monHocId: '1',
      noiDung: 'Biến là gì? Trình bày các kiểu dữ liệu cơ bản?',
      mucDo: 'Dễ',
      khoiKienThucId: '1',
      ngayTao: new Date()
    },
    {
      id: '2',
      maCauHoi: 'CH002',
      monHocId: '1',
      noiDung: 'Vòng lặp for hoạt động như thế nào? Cho ví dụ?',
      mucDo: 'Trung bình',
      khoiKienThucId: '3',
      ngayTao: new Date()
    },
    {
      id: '3',
      maCauHoi: 'CH003',
      monHocId: '2',
      noiDung: 'Stack và Queue khác nhau như thế nào?',
      mucDo: 'Khó',
      khoiKienThucId: '2',
      ngayTao: new Date()
    },
  ]);

 
  const [deThis, setDeThis] = useState<DeThi[]>([]);

  return (
    <Layout style={{ minHeight: '100vh' }}>
      <Header style={{ color: 'white', fontSize: 20, fontWeight: 'bold' }}>
        Hệ thống quản lý ngân hàng câu hỏi
      </Header>
      <Layout>
        
        <Content style={{ padding: 24, background: '#fff' }}>
          <Tabs defaultActiveKey="1">
            <TabPane tab="Khối kiến thức" key="1">
              <KhoiKienThucManager 
                data={khoiKienThucs}
                onChange={setKhoiKienThucs}
              />
            </TabPane>
            <TabPane tab="Môn học" key="2">
              <MonHocManager 
                data={monHocs}
                khoiKienThucs={khoiKienThucs}
                onChange={setMonHocs}
              />
            </TabPane>
            <TabPane tab="Câu hỏi" key="3">
              <CauHoiManager 
                data={cauHois}
                monHocs={monHocs}
                khoiKienThucs={khoiKienThucs}
                onChange={setCauHois}
              />
            </TabPane>
            <TabPane tab="Tạo đề thi" key="4">
              <TaoDeThi 
               cauHois={cauHois}
               monHocs={monHocs}
               khoiKienThucs={khoiKienThucs}
               deThis={deThis} 
               onSaveDeThi={(deThi) => setDeThis([...deThis, deThi])}
               onDeleteDeThi={(id) => setDeThis(deThis.filter(d => d.id !== id))} 
              />
            </TabPane>
          </Tabs>
        </Content>
      </Layout>
    </Layout>
  );
};

export default App;