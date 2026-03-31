export type Gender = 'male' | 'female' | 'other';
export type ApplicationStatus = 'pending' | 'approved' | 'rejected';
export type ClubStatus = 'active' | 'inactive';

export interface Club {
  id: string;
  avatar: string;
  tenClub: string;
  ngayThanhLap: Date;
  moTa: string; // HTML content
  chuNhiem: string;
  hoatDong: boolean;
  createdAt: Date;
  updatedAt?: Date;
}

export interface Application {
  id: string;
  hoTen: string;
  email: string;
  soDienThoai: string;
  gioiTinh: Gender;
  diaChi: string;
  soTruong: string;
  clubId: string;
  lyDoDangKy: string;
  trangThai: ApplicationStatus;
  ghiChu?: string;
  createdAt: Date;
  updatedAt?: Date;
}

export interface ApplicationHistory {
  id: string;
  applicationId: string;
  action: 'approved' | 'rejected';
  lyDo?: string;
  nguoiThucHien: string;
  thoiGian: Date;
}

export interface Member {
  id: string;
  applicationId: string;
  clubId: string;
  hoTen: string;
  email: string;
  soDienThoai: string;
  gioiTinh: Gender;
  diaChi: string;
  soTruong: string;
  ngayThamGia: Date;
}

export interface Statistics {
  totalClubs: number;
  totalApplications: number;
  pendingApplications: number;
  approvedApplications: number;
  rejectedApplications: number;
}