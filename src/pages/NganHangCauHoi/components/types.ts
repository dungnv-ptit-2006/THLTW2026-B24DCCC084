// types.ts (cập nhật)
export type KhoiKienThuc = {
  id: string;
  ten: string;
  moTa?: string;
};

export type MonHoc = {
  id: string;
  maMon: string;
  tenMon: string;
  soTinChi: number;
  khoiKienThucs: string[]; 
};

export type MucDoKho = 'Dễ' | 'Trung bình' | 'Khó' | 'Rất khó';

export type CauHoi = {
  id: string;
  maCauHoi: string;
  monHocId: string;
  noiDung: string;
  mucDo: MucDoKho;
  khoiKienThucId: string;
  ngayTao: Date;
};

export type CauTrucDeThi = {
  id: string;
  ten: string;
  monHocId: string;
  moTa?: string;
  cauTrucChiTiet: CauTrucChiTiet[];
  ngayTao: Date;
};

export type CauTrucChiTiet = {
  khoiKienThucId: string;
  mucDo: MucDoKho;
  soLuong: number;
};

export type DeThi = {
  id: string;
  maDe: string;
  tenDe: string;
  monHocId: string;
  monHocTen?: string; 
  cauTrucId?: string;
  cauHois: CauHoi[];
  ngayTao: Date;
  ghiChu?: string;
  soCau?: number; 
};

export type TimKiemCauHoi = {
  monHocId?: string;
  mucDo?: MucDoKho;
  khoiKienThucId?: string;
  tuKhoa?: string;
};