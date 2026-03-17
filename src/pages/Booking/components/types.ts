export type DichVu = {
  id: string;
  maDichVu: string;
  tenDichVu: string;
  moTa?: string;
  gia: number;
  thoiGianThucHien: number;
  trangThai: 'dang-phuc-vu' | 'ngung-phuc-vu';
};

export type NhanVien = {
  id: string;
  maNhanVien: string;
  tenNhanVien: string;
  chuyenMon: string[];
  soDienThoai: string;
  email?: string;
  gioiHanKhach: number; 
  lichLamViec: LichLamViec[];
  danhGiaTrungBinh?: number;
  tongDanhGia?: number;
};

export type LichLamViec = {
  thu: number;
  gioBatDau: string; 
  gioKetThuc: string; 
  nghi?: boolean; 
};

export type TrangThaiLichHen = 'cho-duyet' | 'xac-nhan' | 'hoan-thanh' | 'huy';

export type LichHen = {
  id: string;
  maLichHen: string;
  khachHang: {
    ten: string;
    soDienThoai: string;
    email?: string;
    ghiChu?: string;
  };
  nhanVienId: string;
  dichVuId: string;
  ngayHen: Date;
  gioHen: string; 
  thoiGianKetThuc: string; 
  trangThai: TrangThaiLichHen;
  ghiChu?: string;
  ngayTao: Date;
  ngayCapNhat?: Date;
};

export type DanhGia = {
  id: string;
  lichHenId: string;
  nhanVienId: string;
  khachHang: {
    ten: string;
    soDienThoai?: string;
  };
  diem: number; 
  nhanXet?: string;
  phanHoi?: string; 
  ngayDanhGia: Date;
  ngayPhanHoi?: Date;
};

export type ThongKe = {
  tuNgay: Date;
  denNgay: Date;
  tongLichHen: number;
  daHoanThanh: number;
  daHuy: number;
  doanhThu: number;
  doanhThuTheoDichVu: {
    dichVuId: string;
    tenDichVu: string;
    soLuong: number;
    doanhThu: number;
  }[];
  doanhThuTheoNhanVien: {
    nhanVienId: string;
    tenNhanVien: string;
    soLuong: number;
    doanhThu: number;
  }[];
};