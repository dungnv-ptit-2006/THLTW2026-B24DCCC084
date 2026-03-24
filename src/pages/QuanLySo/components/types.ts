export type FieldType = 'string' | 'number' | 'date';

export interface CustomField {
  id: string;
  tenTruong: string;
  kieuDuLieu: FieldType;
  batBuoc: boolean;
  thuTu: number;
}

export interface QuyetDinhTotNghiep {
  id: string;
  soQd: string;
  ngayBanHanh: Date;
  trichYeu: string;
  soVanBangId: string;
  soLanTraCuu: number;
}

export interface SoVanBang {
  id: string;
  nam: number;
  soVaoSoHienTai: number;
  soVanBangId: string;
  quyetDinhIds: string[];
}

export interface VanBang {
  id: string;
  soVaoSo: number;
  soHieuVanBang: string;
  maSinhVien: string;
  hoTen: string;
  ngaySinh: Date;
  soVanBangId: string;
  quyetDinhId: string;
  thongTinBoSung: {
    [key: string]: string | number | Date;
  };
  ngayTao: Date;
  ngayCapNhat?: Date;
}

export interface ThongKeTraCuu {
  quyetDinhId: string;
  soQuyetDinh: string;
  soLanTraCuu: number;
  thoiGian: Date;
}