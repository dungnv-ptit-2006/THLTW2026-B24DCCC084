export type CourseStatus = 'active' | 'completed' | 'paused';

export interface Course {
  id: string;
  tenKhoaHoc: string;
  giangVien: string;
  soLuongHocVien: number;
  trangThai: CourseStatus;
  moTa: string;
  ngayTao: Date;
  ngayCapNhat?: Date;
}

export interface GiangVien {
  id: string;
  ten: string;
  email: string;
  chuyenNganh: string;
}

export const GIANG_VIEN_LIST: GiangVien[] = [
  { id: '1', ten: 'Nguyễn Văn Minh', email: 'nguyenvanminh@example.com', chuyenNganh: 'Lập trình Web' },
  { id: '2', ten: 'Trần Thị Lan', email: 'tranthilan@example.com', chuyenNganh: 'Cơ sở dữ liệu' },
  { id: '3', ten: 'Lê Văn Cường', email: 'levancuong@example.com', chuyenNganh: 'Trí tuệ nhân tạo' },
  { id: '4', ten: 'Phạm Thị Dung', email: 'phamthidung@example.com', chuyenNganh: 'An toàn thông tin' },
  { id: '5', ten: 'Hoàng Văn Hùng', email: 'hoangvanhung@example.com', chuyenNganh: 'Phát triển ứng dụng' },
];

export const TRANG_THAI_OPTIONS: { value: CourseStatus; label: string; color: string }[] = [
  { value: 'active', label: 'Đang mở', color: 'green' },
  { value: 'completed', label: 'Đã kết thúc', color: 'blue' },
  { value: 'paused', label: 'Tạm dừng', color: 'orange' },
];