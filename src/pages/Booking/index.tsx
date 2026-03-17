// App.tsx
import React, { useState } from 'react';
import { Layout, Tabs } from 'antd';

import DichVuManager from './components/ServiceManagement';
import NhanVienManager from './components/EmployeeManagement';
import DatLichHen from './components/BookingCalendar';
import DanhGiaManager from './components/ReviewManagement';
import ThongKeBaoCao from './components/Statistics';
import { DichVu, NhanVien, LichHen, DanhGia } from './components/types';

const { Header, Content } = Layout;
const { TabPane } = Tabs;

const App: React.FC = () => {
  const [dichVus, setDichVus] = useState<DichVu[]>([
    { 
      id: '1', 
      maDichVu: 'DV001',
      tenDichVu: 'Cắt tóc nam', 
      gia: 80000,
      thoiGianThucHien: 30,
      trangThai: 'dang-phuc-vu',
      moTa: 'Cắt tóc nam theo yêu cầu'
    },
    { 
      id: '2', 
      maDichVu: 'DV002',
      tenDichVu: 'Gội đầu dưỡng sinh', 
      gia: 120000,
      thoiGianThucHien: 45,
      trangThai: 'dang-phuc-vu',
      moTa: 'Gội đầu thư giãn kết hợp massage'
    },
    { 
      id: '3', 
      maDichVu: 'DV003',
      tenDichVu: 'Nhuộm tóc', 
      gia: 350000,
      thoiGianThucHien: 120,
      trangThai: 'dang-phuc-vu',
      moTa: 'Nhuộm tóc với hóa chất cao cấp'
    },
  ]);

  const [nhanViens, setNhanViens] = useState<NhanVien[]>([
    { 
      id: '1', 
      maNhanVien: 'NV001',
      tenNhanVien: 'Nguyễn Văn A', 
      soDienThoai: '0987654321',
      email: 'a.nguyen@example.com',
      chuyenMon: ['1', '2'],
      gioiHanKhach: 8,
      lichLamViec: [
        { thu: 2, gioBatDau: '09:00', gioKetThuc: '17:00', nghi: false },
        { thu: 3, gioBatDau: '09:00', gioKetThuc: '17:00', nghi: false },
        { thu: 4, gioBatDau: '09:00', gioKetThuc: '17:00', nghi: false },
        { thu: 5, gioBatDau: '09:00', gioKetThuc: '17:00', nghi: false },
        { thu: 6, gioBatDau: '09:00', gioKetThuc: '17:00', nghi: false },
        { thu: 7, gioBatDau: '09:00', gioKetThuc: '12:00', nghi: false },
        { thu: 8, gioBatDau: '09:00', gioKetThuc: '12:00', nghi: true },
      ],
      danhGiaTrungBinh: 4.5,
      tongDanhGia: 10
    },
    { 
      id: '2', 
      maNhanVien: 'NV002',
      tenNhanVien: 'Trần Thị B', 
      soDienThoai: '0978123456',
      email: 'b.tran@example.com',
      chuyenMon: ['1', '3'],
      gioiHanKhach: 6,
      lichLamViec: [
        { thu: 2, gioBatDau: '13:00', gioKetThuc: '21:00', nghi: false },
        { thu: 3, gioBatDau: '13:00', gioKetThuc: '21:00', nghi: false },
        { thu: 4, gioBatDau: '13:00', gioKetThuc: '21:00', nghi: false },
        { thu: 5, gioBatDau: '13:00', gioKetThuc: '21:00', nghi: false },
        { thu: 6, gioBatDau: '13:00', gioKetThuc: '21:00', nghi: false },
        { thu: 7, gioBatDau: '09:00', gioKetThuc: '17:00', nghi: false },
        { thu: 8, gioBatDau: '09:00', gioKetThuc: '12:00', nghi: false },
      ],
      danhGiaTrungBinh: 4.8,
      tongDanhGia: 15
    },
  ]);

  const [lichHens, setLichHens] = useState<LichHen[]>([]);
  const [danhGias, setDanhGias] = useState<DanhGia[]>([]);

  return (
    <Layout style={{ minHeight: '100vh' }}>
      <Header style={{ color: 'white', fontSize: 20, fontWeight: 'bold' }}>
        Hệ thống quản lý đặt lịch hẹn
      </Header>
      <Layout>
        <Content style={{ padding: 24, background: '#fff' }}>
          <Tabs defaultActiveKey="1">
            <TabPane tab="Dịch vụ" key="1">
              <DichVuManager 
                data={dichVus}
                onChange={setDichVus}
              />
            </TabPane>
            <TabPane tab="Nhân viên" key="2">
              <NhanVienManager 
                data={nhanViens}
                dichVus={dichVus}
                danhGias={danhGias}
                onChange={setNhanViens}
              />
            </TabPane>
            <TabPane tab="Đặt lịch hẹn" key="3">
              <DatLichHen 
                lichHens={lichHens}
                nhanViens={nhanViens}
                dichVus={dichVus}
                onSaveLichHen={(lichHen) => setLichHens([...lichHens, lichHen])}
                onUpdateTrangThai={(id, trangThai) => {
                  setLichHens(lichHens.map(lh => 
                    lh.id === id ? { ...lh, trangThai, ngayCapNhat: new Date() } : lh
                  ));
                }}
              />
            </TabPane>
            <TabPane tab="Đánh giá" key="4">
              <DanhGiaManager 
                danhGias={danhGias}
                lichHens={lichHens}
                nhanViens={nhanViens}
                dichVus={dichVus}
                onAddDanhGia={(danhGia) => setDanhGias([...danhGias, danhGia])}
                onPhanHoi={(id, phanHoi) => {
                  setDanhGias(danhGias.map(dg => 
                    dg.id === id ? { ...dg, phanHoi, ngayPhanHoi: new Date() } : dg
                  ));
                }}
              />
            </TabPane>
            <TabPane tab="Thống kê" key="5">
              <ThongKeBaoCao 
                lichHens={lichHens}
                dichVus={dichVus}
                nhanViens={nhanViens}
              />
            </TabPane>
          </Tabs>
        </Content>
      </Layout>
    </Layout>
  );
};

export default App;