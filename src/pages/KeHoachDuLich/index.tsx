import React, { useState } from 'react';
import { Layout, Tabs, Drawer, Button, Grid } from 'antd';
import HomePage from '../KeHoachDuLich/components/HomePage';
import LichTrinhPage from '../KeHoachDuLich/components/LichTrinhPage';
import NganSachPage from '../KeHoachDuLich/components/NganSachPage';
import AdminPage from '../KeHoachDuLich/components/AdminPage';
import { DiemDen, LichTrinh } from '../KeHoachDuLich/components/types';

const { Header, Content } = Layout;
const { TabPane } = Tabs;
const { useBreakpoint } = Grid;

const App: React.FC = () => {
  const screens = useBreakpoint();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('1');
  
  const [diemDens, setDiemDens] = useState<DiemDen[]>([
    {
      id: '1',
      maDiaDiem: 'DD001',
      tenDiaDiem: 'Vịnh Hạ Long',
      loaiHinh: ['bien'],
      moTa: 'Di sản thiên nhiên thế giới với hàng nghìn hòn đảo lớn nhỏ',
      diaChi: 'Quảng Ninh, Việt Nam',
      hinhAnh: 'https://cdn-images.vtv.vn/thumb_w/730/66349b6076cb4dee98746cf1/2025/11/05/2310haiphong-qninh3-1761182664471-1761182664577568069586-58987289430366643328337-63289824190268940737805.jpg',
      rating: 4.8,
      soLuotDanhGia: 1523,
      chiPhiAnUong: 300000,
      chiPhiDiChuyen: 200000,
      chiPhiLuuTru: 800000,
      thoiGianThamQuan: 480,
      kinhDo: 107.18,
      viDo: 20.91,
      trangThai: 'hoat-dong'
    },
    {
      id: '2',
      maDiaDiem: 'DD002',
      tenDiaDiem: 'Sa Pa',
      loaiHinh: ['nui'],
      moTa: 'Thị trấn sương mờ với ruộng bậc thang tuyệt đẹp',
      diaChi: 'Lào Cai, Việt Nam',
      hinhAnh: 'https://booking.muongthanh.com/images/news/2025/09/original/dia-diem-du-lich-sapa_1757305579.jpg',
      rating: 4.7,
      soLuotDanhGia: 892,
      chiPhiAnUong: 250000,
      chiPhiDiChuyen: 150000,
      chiPhiLuuTru: 600000,
      thoiGianThamQuan: 720,
      kinhDo: 103.84,
      viDo: 22.34,
      trangThai: 'hoat-dong'
    },
    {
      id: '3',
      maDiaDiem: 'DD003',
      tenDiaDiem: 'Hà Nội',
      loaiHinh: ['thanh-pho', 'van-hoa'],
      moTa: 'Thủ đô ngàn năm văn hiến với nhiều di tích lịch sử',
      diaChi: 'Hà Nội, Việt Nam',
      hinhAnh: 'https://ik.imagekit.io/tvlk/dam/i/01k3wtedg6ne0a0ysg2vjps0t4.png?tr=q-70,c-at_max,w-1000,h-600',
      rating: 4.5,
      soLuotDanhGia: 2156,
      chiPhiAnUong: 350000,
      chiPhiDiChuyen: 100000,
      chiPhiLuuTru: 700000,
      thoiGianThamQuan: 540,
      kinhDo: 105.85,
      viDo: 21.03,
      trangThai: 'hoat-dong'
    },
    {
      id: '4',
      maDiaDiem: 'DD004',
      tenDiaDiem: 'Phú Quốc',
      loaiHinh: ['bien'],
      moTa: 'Đảo ngọc với bãi biển đẹp và resort sang trọng',
      diaChi: 'Kiên Giang, Việt Nam',
      hinhAnh: 'https://cdn.shopify.com/s/files/1/0738/1460/5995/files/08ae65742cda01e85a345a92e2744a2b_fc876b5a720744c1879735e2ffa8b695_grande_6376c6e9-3daf-401a-8d5a-420bcce1ee84.gif?v=1770621618',
      rating: 4.9,
      soLuotDanhGia: 734,
      chiPhiAnUong: 400000,
      chiPhiDiChuyen: 250000,
      chiPhiLuuTru: 1200000,
      thoiGianThamQuan: 600,
      kinhDo: 104.00,
      viDo: 10.29,
      trangThai: 'hoat-dong'
    },
    {
      id: '5',
      maDiaDiem: 'DD005',
      tenDiaDiem: 'Đà Lạt',
      loaiHinh: ['nui'],
      moTa: 'Thành phố ngàn hoa với khí hậu mát mẻ quanh năm',
      diaChi: 'Lâm Đồng, Việt Nam',
      hinhAnh: 'https://cdtour.vn/wp-content/uploads/2025/05/Da-lat.webp',
      rating: 4.6,
      soLuotDanhGia: 1245,
      chiPhiAnUong: 280000,
      chiPhiDiChuyen: 180000,
      chiPhiLuuTru: 650000,
      thoiGianThamQuan: 480,
      kinhDo: 108.44,
      viDo: 11.94,
      trangThai: 'hoat-dong'
    },
    {
      id: '6',
      maDiaDiem: 'DD006',
      tenDiaDiem: 'Huế',
      loaiHinh: ['thanh-pho', 'van-hoa'],
      moTa: 'Cố đô Huế với những lăng tẩm, đền đài cổ kính và sông Hương thơ mộng',
      diaChi: 'Thừa Thiên Huế, Việt Nam',
      hinhAnh: 'https://bizweb.dktcdn.net/100/475/290/articles/kich-thuoc-bai-web-36.jpg?v=1752724053530',
      rating: 4.6,
      soLuotDanhGia: 1876,
      chiPhiAnUong: 280000,
      chiPhiDiChuyen: 120000,
      chiPhiLuuTru: 550000,
      thoiGianThamQuan: 540,
      kinhDo: 107.59,
      viDo: 16.46,
      trangThai: 'hoat-dong'
    },
    {
      id: '7',
      maDiaDiem: 'DD007',
      tenDiaDiem: 'Hội An',
      loaiHinh: ['thanh-pho', 'van-hoa', 'bien'],
      moTa: 'Phố cổ Hội An với những ngôi nhà cổ, đèn lồng và ẩm thực đặc sắc',
      diaChi: 'Quảng Nam, Việt Nam',
      hinhAnh: 'https://bcp.cdnchinhphu.vn/334894974524682240/2025/9/18/cdhoian5-17581621538711341831070.jpeg',
      rating: 4.8,
      soLuotDanhGia: 2341,
      chiPhiAnUong: 320000,
      chiPhiDiChuyen: 100000,
      chiPhiLuuTru: 680000,
      thoiGianThamQuan: 480,
      kinhDo: 108.33,
      viDo: 15.88,
      trangThai: 'hoat-dong'
    },
    {
      id: '8',
      maDiaDiem: 'DD008',
      tenDiaDiem: 'Nha Trang',
      loaiHinh: ['bien'],
      moTa: 'Thành phố biển với bãi tắm đẹp và các đảo hoang sơ',
      diaChi: 'Khánh Hòa, Việt Nam',
      hinhAnh: 'https://bcp.cdnchinhphu.vn/344443456812359680/2022/12/27/nhattrang3-16721128389061596602579.jpg',
      rating: 4.5,
      soLuotDanhGia: 1987,
      chiPhiAnUong: 350000,
      chiPhiDiChuyen: 150000,
      chiPhiLuuTru: 750000,
      thoiGianThamQuan: 420,
      kinhDo: 109.19,
      viDo: 12.24,
      trangThai: 'hoat-dong'
    },
    {
      id: '9',
      maDiaDiem: 'DD009',
      tenDiaDiem: 'Mũi Né',
      loaiHinh: ['bien'],
      moTa: 'Nổi tiếng với đồi cát bay và những resort ven biển',
      diaChi: 'Bình Thuận, Việt Nam',
      hinhAnh: 'https://file.hstatic.net/200000852337/article/sns__2__ae16e86b01ec4ffa9e68e11d9902d7c0_1024x1024.png',
      rating: 4.4,
      soLuotDanhGia: 1123,
      chiPhiAnUong: 300000,
      chiPhiDiChuyen: 130000,
      chiPhiLuuTru: 600000,
      thoiGianThamQuan: 360,
      kinhDo: 108.27,
      viDo: 10.95,
      trangThai: 'hoat-dong'
    },
    {
      id: '10',
      maDiaDiem: 'DD010',
      tenDiaDiem: 'Đà Nẵng',
      loaiHinh: ['thanh-pho', 'bien'],
      moTa: 'Thành phố đáng sống với cầu Rồng, Bà Nà Hills và biển Mỹ Khê',
      diaChi: 'Đà Nẵng, Việt Nam',
      hinhAnh: 'https://vcdn1-dulich.vnecdn.net/2022/06/03/cauvang-1654247842-9403-1654247849.jpg?w=1200&h=0&q=100&dpr=1&fit=crop&s=Swd6JjpStebEzT6WARcoOA',
      rating: 4.7,
      soLuotDanhGia: 2876,
      chiPhiAnUong: 380000,
      chiPhiDiChuyen: 140000,
      chiPhiLuuTru: 720000,
      thoiGianThamQuan: 480,
      kinhDo: 108.22,
      viDo: 16.05,
      trangThai: 'hoat-dong'
    },
    {
      id: '11',
      maDiaDiem: 'DD011',
      tenDiaDiem: 'Cần Thơ',
      loaiHinh: ['nong-thon'],
      moTa: 'Thủ phủ miền Tây với chợ nổi Cái Răng và vườn trái cây',
      diaChi: 'Cần Thơ, Việt Nam',
      hinhAnh: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT306ZXlsLkNZa-mTR5yIUwRCklHXlWPIF1hw&s',
      rating: 4.4,
      soLuotDanhGia: 987,
      chiPhiAnUong: 250000,
      chiPhiDiChuyen: 100000,
      chiPhiLuuTru: 500000,
      thoiGianThamQuan: 420,
      kinhDo: 105.76,
      viDo: 10.03,
      trangThai: 'hoat-dong'
    },
    {
      id: '12',
      maDiaDiem: 'DD012',
      tenDiaDiem: 'Mộc Châu',
      loaiHinh: ['nui', 'nong-thon'],
      moTa: 'Cao nguyên với đồi chè xanh mướt và vườn hoa cải trắng',
      diaChi: 'Sơn La, Việt Nam',
      hinhAnh: 'https://mic.mediacdn.vn/Upload_Moi/2023_02_vn/20232809-duy16.jpg',
      rating: 4.5,
      soLuotDanhGia: 654,
      chiPhiAnUong: 220000,
      chiPhiDiChuyen: 180000,
      chiPhiLuuTru: 450000,
      thoiGianThamQuan: 600,
      kinhDo: 104.70,
      viDo: 20.84,
      trangThai: 'hoat-dong'
    },
    {
      id: '13',
      maDiaDiem: 'DD013',
      tenDiaDiem: 'Phong Nha - Kẻ Bàng',
      loaiHinh: ['nui'],
      moTa: 'Vườn quốc gia với hệ thống hang động kỳ vĩ',
      diaChi: 'Quảng Bình, Việt Nam',
      hinhAnh: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS5xYLAElv_Q5yfOC1f06JUP3aZ5S7kcJ1b3g&s',
      rating: 4.8,
      soLuotDanhGia: 876,
      chiPhiAnUong: 280000,
      chiPhiDiChuyen: 160000,
      chiPhiLuuTru: 550000,
      thoiGianThamQuan: 720,
      kinhDo: 106.20,
      viDo: 17.54,
      trangThai: 'hoat-dong'
    },
    {
      id: '14',
      maDiaDiem: 'DD014',
      tenDiaDiem: 'Hà Giang',
      loaiHinh: ['nui'],
      moTa: 'Cực Bắc Tổ quốc với ruộng bậc thang và núi non hùng vĩ',
      diaChi: 'Hà Giang, Việt Nam',
      hinhAnh: 'https://cdn.xanhsm.com/2025/02/e17bf167-dia-diem-du-lich-ha-giang-1.jpg',
      rating: 4.9,
      soLuotDanhGia: 543,
      chiPhiAnUong: 230000,
      chiPhiDiChuyen: 200000,
      chiPhiLuuTru: 480000,
      thoiGianThamQuan: 840,
      kinhDo: 104.98,
      viDo: 22.83,
      trangThai: 'hoat-dong'
    },
    {
      id: '15',
      maDiaDiem: 'DD015',
      tenDiaDiem: 'Côn Đảo',
      loaiHinh: ['bien'],
      moTa: 'Quần đảo hoang sơ với bãi biển đẹp và di tích lịch sử',
      diaChi: 'Bà Rịa - Vũng Tàu, Việt Nam',
      hinhAnh: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTBb25lHzLFvuVl8dpDeTz7bYRaUcAmNlAw8w&s',
      rating: 4.8,
      soLuotDanhGia: 432,
      chiPhiAnUong: 380000,
      chiPhiDiChuyen: 280000,
      chiPhiLuuTru: 1100000,
      thoiGianThamQuan: 540,
      kinhDo: 106.60,
      viDo: 8.69,
      trangThai: 'hoat-dong'
    },
  ]);

  const [lichTrinhs, setLichTrinhs] = useState<LichTrinh[]>([]);

  const menuContent = (
    <Tabs 
      defaultActiveKey="1" 
      activeKey={activeTab}
      onChange={setActiveTab}
      tabPosition={screens.md ? 'top' : 'left'}
    >
      <TabPane tab="Khám phá" key="1">
        <HomePage diemDens={diemDens} />
      </TabPane>
      <TabPane tab="Lịch trình" key="2">
        <LichTrinhPage
          lichTrinhs={lichTrinhs}
          diemDens={diemDens}
          onSaveLichTrinh={(lt) => setLichTrinhs([...lichTrinhs, lt])}
          onUpdateLichTrinh={(id, lt) => setLichTrinhs(lichTrinhs.map(l => l.id === id ? lt : l))}
          onDeleteLichTrinh={(id) => setLichTrinhs(lichTrinhs.filter(l => l.id !== id))}
        />
      </TabPane>
      <TabPane tab="Ngân sách" key="3">
        <NganSachPage lichTrinhs={lichTrinhs} diemDens={diemDens} />
      </TabPane>
      <TabPane tab="Quản trị" key="4">
        <AdminPage
          diemDens={diemDens}
          lichTrinhs={lichTrinhs}
          onUpdateDiemDen={setDiemDens}
        />
      </TabPane>
    </Tabs>
  );

  return (
    <Layout style={{ minHeight: '100vh' }}>

      <Layout>
        <Content style={{ padding: screens.md ? 24 : 12, background: '#f0f2f5' }}>
          {screens.md ? (
            menuContent
          ) : (
            <>
              {activeTab === '1' && <HomePage diemDens={diemDens} />}
              {activeTab === '2' && (
                <LichTrinhPage
                  lichTrinhs={lichTrinhs}
                  diemDens={diemDens}
                  onSaveLichTrinh={(lt) => setLichTrinhs([...lichTrinhs, lt])}
                  onUpdateLichTrinh={(id, lt) => setLichTrinhs(lichTrinhs.map(l => l.id === id ? lt : l))}
                  onDeleteLichTrinh={(id) => setLichTrinhs(lichTrinhs.filter(l => l.id !== id))}
                />
              )}
              {activeTab === '3' && <NganSachPage lichTrinhs={lichTrinhs} diemDens={diemDens} />}
              {activeTab === '4' && (
                <AdminPage
                  diemDens={diemDens}
                  lichTrinhs={lichTrinhs}
                  onUpdateDiemDen={setDiemDens}
                />
              )}
            </>
          )}
        </Content>
      </Layout>
      
      <Drawer
        title="Menu"
        placement="left"
        visible={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <Button type={activeTab === '1' ? 'primary' : 'default'} onClick={() => { setActiveTab('1'); setMobileMenuOpen(false); }} block>
            Khám phá
          </Button>
          <Button type={activeTab === '2' ? 'primary' : 'default'} onClick={() => { setActiveTab('2'); setMobileMenuOpen(false); }} block>
            Lịch trình
          </Button>
          <Button type={activeTab === '3' ? 'primary' : 'default'} onClick={() => { setActiveTab('3'); setMobileMenuOpen(false); }} block>
            Ngân sách
          </Button>
          <Button type={activeTab === '4' ? 'primary' : 'default'} onClick={() => { setActiveTab('4'); setMobileMenuOpen(false); }} block>
            Quản trị
          </Button>
        </div>
      </Drawer>
    </Layout>
  );
};

export default App;