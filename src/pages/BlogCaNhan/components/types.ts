export type Tag = {
  id: string;
  name: string;
  slug: string;
};

export type BaiViet = {
  id: string;
  tieuDe: string;
  slug: string;
  noiDung: string;
  tomTat: string;
  anhDaiDien: string;
  tags: string[]; 
  trangThai: 'nhaps' | 'dadang';
  luotXem: number;
  tacGia: {
    ten: string;
    email: string;
  };
  ngayTao: Date;
  ngayCapNhat?: Date;
};

export type BaiVietLienQuan = {
  id: string;
  tieuDe: string;
  slug: string;
  anhDaiDien: string;
  ngayTao: Date;
};