export type LoaiHinhDuLich = 'bien' | 'nui' | 'thanh-pho' | 'nong-thon' | 'van-hoa';

export type DiemDen = {
  id: string;
  maDiaDiem: string;
  tenDiaDiem: string;
  loaiHinh: LoaiHinhDuLich[];
  moTa: string;
  diaChi: string;
  hinhAnh: string;
  rating: number;
  soLuotDanhGia: number;
  chiPhiAnUong: number;
  chiPhiDiChuyen: number;
  chiPhiLuuTru: number;
  thoiGianThamQuan: number;
  kinhDo: number;
  viDo: number;
  trangThai: 'hoat-dong' | 'tam-dung';
};

export type DiemTrongLichTrinh = {
  id: string;
  diemDenId: string;
  ngay: number;
  thuTu: number;
  thoiGianBatDau: string;
  thoiGianKetThuc: string;
  ghiChu?: string;
};

export type LichTrinh = {
  id: string;
  maLichTrinh: string;
  tenLichTrinh: string;
  ngayBatDau: Date;
  ngayKetThuc: Date;
  soNguoi: number;
  diemTrongLichTrinh: DiemTrongLichTrinh[];
  nganSachDuKien: number;
  nganSachThucTe?: number;
  trangThai: 'dang-lap' | 'da-hoan-thanh' | 'da-huy';
  ngayTao: Date;
};

export type NganSach = {
  anUong: number;
  diChuyen: number;
  luuTru: number;
  thamQuan: number;
  khac: number;
};

export type ThongKeAdmin = {
  tongLichTrinh: number;
  tongDoanhThu: number;
  diemDenPhoBien: Array<{ diemDenId: string; tenDiaDiem: string; soLuot: number }>;
  doanhThuTheoThang: Array<{ thang: string; doanhThu: number }>;
  doanhThuTheoHangMuc: NganSach;
};