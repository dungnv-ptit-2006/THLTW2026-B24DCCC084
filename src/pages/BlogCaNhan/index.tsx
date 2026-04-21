import React, { useState } from 'react';
import { Layout, Menu, ConfigProvider } from 'antd';
import type { MenuProps } from 'antd';
import {
  HomeOutlined,
  EditOutlined,
  TagsOutlined,
  UserOutlined,
} from '@ant-design/icons';
import { Link, useLocation } from 'umi';

import BlogHome from '../BlogCaNhan/components/BlogHome';
import BlogDetail from '../BlogCaNhan/components/BlogDetail';
import About from '../BlogCaNhan/components/About';
import PostManagement from '../BlogCaNhan/components/PostManagement';
import TagManagement from '../BlogCaNhan/components/TagManagement';
import { BaiViet, Tag } from '../BlogCaNhan/components/types';

const { Header, Content } = Layout;

const initialTags: Tag[] = [
  { id: '1', name: 'Du lịch', slug: 'du-lich' },
  { id: '2', name: 'Ẩm thực', slug: 'am-thuc' },
  { id: '3', name: 'Công nghệ', slug: 'cong-nghe' },
  { id: '4', name: 'Đời sống', slug: 'doi-song' },
  { id: '5', name: 'Học tập', slug: 'hoc-tap' },
];

const initialPosts: BaiViet[] = [
  {
    id: '1',
    tieuDe: 'Những địa điểm du lịch tuyệt đẹp ở Việt Nam',
    slug: 'dia-diem-du-lich-dep-viet-nam',
    noiDung: `# Những địa điểm du lịch tuyệt đẹp ở Việt Nam

Việt Nam - đất nước hình chữ S với vô vàn cảnh đẹp thiên nhiên hùng vĩ. Hãy cùng tôi khám phá những điểm đến không thể bỏ qua!

## Vịnh Hạ Long

Vịnh Hạ Long được UNESCO công nhận là Di sản Thiên nhiên Thế giới. Nơi đây có hàng nghìn hòn đảo lớn nhỏ nhấp nhô trên mặt nước xanh ngắt.

![Vịnh Hạ Long](https://www.dulichhalong.net/tin-tuc-du-lich/vinh-ha-long-lot-vao-top-50-ky-quan-dep-nhat-the-gioi/)

Đến Hạ Long, bạn có thể:
- Đi thuyền tham quan các hang động
- Tắm biển tại bãi tắm Ti Tốp
- Thưởng thức hải sản tươi sống

## Phố cổ Hội An

Hội An là một thành phố cổ kính với những ngôi nhà rêu phong, những con phố đèn lồng lung linh.

![Phố cổ Hội An](https://www.victoriahotels.asia/vi/news/pho-co-hoi-an-vien-ngoc-di-san/)

Điều đặc biệt ở Hội An:
- Phố cổ được chiếu sáng bằng đèn lồng vào buổi tối
- Ẩm thực đa dạng với Cao lầu, Mì Quảng
- Nhiều quán cà phê cổ xưa lý tưởng để thư giãn

## Đà Lạt - Thành phố ngàn hoa

Đà Lạt với khí hậu mát mẻ quanh năm, là nơi lý tưởng để nghỉ dưỡng.

![Đà Lạt](https://images.unsplash.com/photo-1562693264-732a5c14d4d5?w=600)

Những trải nghiệm thú vị tại Đà Lạt:
- Tham quan vườn hoa, đồi chè
- Ăn bánh tráng nướng, dâu tây
- Chụp ảnh tại ga xe lửa cổ nhất Đông Dương

## Kết luận

Việt Nam có rất nhiều điểm đến tuyệt vời. Hãy lên kế hoạch cho chuyến đi của bạn ngay hôm nay!`,
    tomTat: 'Khám phá những địa điểm du lịch nổi tiếng và đẹp nhất Việt Nam, từ Vịnh Hạ Long, phố cổ Hội An đến Đà Lạt mộng mơ...',
    anhDaiDien: 'https://images.unsplash.com/photo-1528127269322-5398014f92c8?w=600',
    tags: ['1'],
    trangThai: 'dadang',
    luotXem: 245,
    tacGia: { ten: 'Nguyễn Viết Dũng', email: 'namtv@blog.com' },
    ngayTao: new Date('2024-01-15'),
  },
  {
    id: '2',
    tieuDe: 'Top 10 món ăn đường phố Hà Nội ngon nhất',
    slug: 'mon-an-duong-pho-ha-noi',
    noiDung: `# Top 10 món ăn đường phố Hà Nội ngon nhất

Hà Nội không chỉ nổi tiếng với cảnh đẹp mà còn là thiên đường ẩm thực với vô vàn món ngon.

## 1. Phở Hà Nội

Phở là món ăn quốc hồn quốc túy của người Việt. Nước dùng trong ngọt từ xương, bánh phở mềm mại kết hợp với thịt bò hoặc thịt gà.

![Phở Hà Nội](https://images.unsplash.com/photo-1563636619-e9143da7973b?w=600)

**Địa chỉ gợi ý:** Phở Thìn (Lò Đúc), Phở Bát Đàn

## 2. Bún chả

Bún chả - món ăn từng làm mưa làm gió khi cựu Tổng thống Obama thưởng thức tại Hà Nội.

Món ăn gồm bún trắng, chả thơm, nước chấm chua ngọt cùng rau sống.

## 3. Bánh cuốn

Bánh cuốn nóng hổi, mỏng tang, ăn kèm với chả lụa, chả nướng và nước mắm pha đậm đà.

## 4. Chả cá Lã Vọng

Chả cá thơm phức được tẩm ướp gia vị đặc biệt, ăn kèm với bún, lạc, thì là và hành lá.

## 5. Bún ốc

Bún ốc với nước dùng chua thanh từ dấm bỗng, ốc giòn sần sật.

## 6. Xôi xéo

Xôi vàng ươm, bùi bùi, ăn kèm với đỗ xanh, hành phi và thịt kho.

## 7. Bánh mì que

Bánh mì giòn tan, nhân pate, trứng, ruốc, dưa chua...

## 8. Nem chua rán

Nem chua rán giòn rụm, chấm với tương ớt.

## 9. Sữa chua trân châu

Món tráng miệng yêu thích của giới trẻ Hà Thành.

## 10. Trà đá vỉa hè

Không thể thiếu cốc trà đá mát lạnh sau khi thưởng thức các món ăn.

**Kết luận:** Hãy đến Hà Nội và trải nghiệm ẩm thực đường phố tuyệt vời này nhé!`,
    tomTat: 'Khám phá những món ăn đường phố nổi tiếng nhất Hà Nội, từ phở, bún chả, bánh cuốn đến chả cá Lã Vọng...',
    anhDaiDien: 'https://images.unsplash.com/photo-1563636619-e9143da7973b?w=600',
    tags: ['1', '2'],
    trangThai: 'dadang',
    luotXem: 189,
    tacGia: { ten: 'Nguyễn Viết Dũng', email: 'namtv@blog.com' },
    ngayTao: new Date('2024-01-20'),
  },
  {
    id: '3',
    tieuDe: 'Cách học tiếng Anh hiệu quả tại nhà',
    slug: 'hoc-tieng-anh-hieu-qua-tai-nha',
    noiDung: `# Cách học tiếng Anh hiệu quả tại nhà

Học tiếng Anh không cần đến trung tâm nếu bạn có phương pháp đúng đắn.

## 1. Xây dựng thói quen mỗi ngày

Dành ít nhất 30 phút mỗi ngày để học tiếng Anh. Quan trọng là sự kiên trì, không phải số lượng.

![Học tiếng Anh](https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?w=600)

## 2. Học từ vựng qua hình ảnh và ngữ cảnh

Đừng học từ đơn lẻ. Hãy học từ trong câu, trong tình huống cụ thể.

**Ví dụ:**
- Instead of "apple" → "I eat a red apple every morning"

## 3. Nghe nhạc và xem phim không phụ đề

Bắt đầu với phim hoạt hình, sau đó chuyển dần sang phim có phụ đề tiếng Anh.

**Kênh Youtube gợi ý:**
- Ted Talks
- VOA Learning English
- BBC Learning English

## 4. Luyện nói mỗi ngày

Ghi âm giọng nói của bạn và nghe lại. So sánh với người bản xứ.

## 5. Đọc báo và sách tiếng Anh

Bắt đầu với những bài báo ngắn trên VOA, BBC. Dần dần đọc sách chuyên ngành.

## 6. Viết nhật ký bằng tiếng Anh

Mỗi tối, viết 5-10 câu về những gì bạn đã làm trong ngày.

## 7. Sử dụng ứng dụng học tập

- **Duolingo** - Học từ vựng cơ bản
- **Elsa Speak** - Luyện phát âm
- **Grammarly** - Kiểm tra ngữ pháp

## 8. Tham gia cộng đồng học tiếng Anh

Các group Facebook, Discord để thực hành cùng người khác.

## Lộ trình học đề xuất:

| Tuần | Mục tiêu |
|------|----------|
| 1-4 | Học 100 từ vựng cơ bản, chào hỏi |
| 5-8 | Học 10 cấu trúc ngữ pháp thông dụng |
| 9-12 | Luyện nghe hiểu 70% nội dung |
| 13-16 | Tự tin giao tiếp chủ đề hàng ngày |

## Kết luận

Học tiếng Anh là hành trình dài, hãy kiên nhẫn và tận hưởng quá trình. Chúc bạn thành công!`,
    tomTat: 'Bí quyết học tiếng Anh tại nhà hiệu quả với lộ trình rõ ràng, tiết kiệm chi phí...',
    anhDaiDien: 'https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?w=600',
    tags: ['4', '5'],
    trangThai: 'dadang',
    luotXem: 312,
    tacGia: { ten: 'Lê Thị Mai', email: 'mailt@blog.com' },
    ngayTao: new Date('2024-01-25'),
  },
  {
    id: '4',
    tieuDe: 'Review điện thoại iPhone 15 Pro Max sau 1 tháng sử dụng',
    slug: 'review-iphone-15-pro-max',
    noiDung: `# Review iPhone 15 Pro Max sau 1 tháng sử dụng

Sau 30 ngày trải nghiệm, đây là những cảm nhận thật của mình về chiếc iPhone 15 Pro Max.

## Thiết kế

Apple đã chuyển sang khung titanium, giúp máy nhẹ hơn đáng kể so với thế hệ trước. Cảm giác cầm nắm rất thoải mái.

![iPhone 15 Pro Max](https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=600)

**Ưu điểm:**
- Nhẹ, chắc chắn
- Viền mỏng hơn
- Màu sắc đẹp (đặc biệt là màu Titan Xanh)

**Nhược điểm:**
- Dễ bám mồ hôi và dấu vân tay
- Kích thước vẫn lớn với người có tay nhỏ

## Màn hình

Màn hình Super Retina XDR 6.7 inch, độ sáng lên đến 2000 nits khi dùng ngoài trời.

Trải nghiệm xem phim, chơi game rất tuyệt vời. Always-on Display đã được cải thiện, ít hao pin hơn.

## Camera

Nâng cấp đáng kể nhất là camera tele 5x, giúp chụp xa rõ nét hơn.

**Chất lượng ảnh:**
- **Ngày đẹp:** Ảnh rất chi tiết, màu sắc tự nhiên
- **Đêm:** Khử nhiễu tốt, sáng rõ
- **Zoom 5x:** Sắc nét, ổn định

## Hiệu năng và pin

Chip A17 Pro mạnh mẽ, xử lý mọi tác vụ mượt mà. Chơi game nặng như Genshin Impact không bị giật lag.

Pin dùng thoải mái 1.5 - 2 ngày với nhu cầu cơ bản. Sạc nhanh lên 50% trong 30 phút.

## Cổng USB-C

Cuối cùng Apple cũng chuyển sang USB-C! Tiện lợi hơn rất nhiều, có thể sạc chung với MacBook, iPad.

## Nên mua không?

**Mua nếu bạn:**
- Đang dùng iPhone 12 trở xuống
- Thích chụp ảnh zoom xa
- Cần hiệu năng mạnh mẽ

**Không nên mua nếu:**
- Đang dùng iPhone 14 Pro Max
- Ngân sách hạn chế

## Tổng kết

iPhone 15 Pro Max là chiếc điện thoại đáng mua nhất hiện tại. Điểm trừ lớn nhất chỉ là giá thành cao.`,
    tomTat: 'Đánh giá chi tiết iPhone 15 Pro Max sau 1 tháng sử dụng, ưu nhược điểm và có nên mua không...',
    anhDaiDien: 'https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=600',
    tags: ['3'],
    trangThai: 'nhaps',
    luotXem: 45,
    tacGia: { ten: 'Phạm Quốc Anh', email: 'anhpq@blog.com' },
    ngayTao: new Date('2024-02-01'),
  },
];

const BlogCaNhanPage: React.FC = () => {
  const location = useLocation();
  const [baiViets, setBaiViets] = useState<BaiViet[]>(initialPosts);
  const [tags, setTags] = useState<Tag[]>(initialTags);

  const handleUpdateLuotXem = (id: string) => {
    setBaiViets(prev => prev.map(bv =>
      bv.id === id ? { ...bv, luotXem: bv.luotXem + 1 } : bv
    ));
  };

  const getSelectedKey = () => {
    const path = location.pathname;
    if (path === '/BlogCaNhan' || path === '/BlogCaNhan/') return 'home';
    if (path === '/BlogCaNhan/about') return 'about';
    if (path.startsWith('/BlogCaNhan/admin/posts')) return 'admin/posts';
    if (path.startsWith('/BlogCaNhan/admin/tags')) return 'admin/tags';
    return 'home';
  };

  const isBlogDetail = location.pathname.match(/\/BlogCaNhan\/bai-viet\//);
  const isAbout = location.pathname === '/BlogCaNhan/about';
  const isAdminPosts = location.pathname.startsWith('/BlogCaNhan/admin/posts');
  const isAdminTags = location.pathname.startsWith('/BlogCaNhan/admin/tags');

  const renderContent = () => {
    if (isBlogDetail) {
      const slug = location.pathname.split('/bai-viet/')[1];
      return (
        <BlogDetail
          baiViets={baiViets}
          tags={tags}
          onUpdateLuotXem={handleUpdateLuotXem}
          slug={slug}
        />
      );
    }
    if (isAbout) {
      return <About />;
    }
    if (isAdminPosts) {
      return <PostManagement data={baiViets} tags={tags} onChange={setBaiViets} />;
    }
    if (isAdminTags) {
      return <TagManagement data={tags} baiViets={baiViets} onChange={setTags} />;
    }
    return <BlogHome baiViets={baiViets} tags={tags} />;
  };

  return (
    <ConfigProvider>
      <Layout style={{ minHeight: '100vh' }}>
        <Header style={{ position: 'fixed', width: '100%', zIndex: 100, display: 'flex', alignItems: 'center', padding: '0 24px', boxShadow: '0 2px 8px rgba(0,0,0,0.1)' }}>
    
          <Menu theme="dark" mode="horizontal" selectedKeys={[getSelectedKey()]} style={{ flex: 1 }}>
            <Menu.Item key="home" icon={<HomeOutlined />}>
              <Link to="/BlogCaNhan">Trang chủ</Link>
            </Menu.Item>
            <Menu.Item key="about" icon={<UserOutlined />}>
              <Link to="/BlogCaNhan/about">Giới thiệu</Link>
            </Menu.Item>
            <Menu.Item key="admin/posts" icon={<EditOutlined />}>
              <Link to="/BlogCaNhan/admin/posts">Quản lý bài viết</Link>
            </Menu.Item>
            <Menu.Item key="admin/tags" icon={<TagsOutlined />}>
              <Link to="/BlogCaNhan/admin/tags">Quản lý thẻ</Link>
            </Menu.Item>
          </Menu>
        </Header>

        <Layout style={{ marginTop: 64 }}>
          <Content style={{ padding: 24, background: '#f0f2f5', minHeight: 'calc(100vh - 64px)' }}>
            {renderContent()}
          </Content>
        </Layout>
      </Layout>
    </ConfigProvider>
  );
};

export default BlogCaNhanPage;