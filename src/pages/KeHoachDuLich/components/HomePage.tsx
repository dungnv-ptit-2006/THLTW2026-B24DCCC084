import React, { useState } from 'react';
import { Card, Row, Col, Select, Slider, Rate, Input, Empty, Tag, Button, Typography, Space } from 'antd';
import { EnvironmentOutlined, DollarOutlined, StarOutlined, FilterOutlined } from '@ant-design/icons';
import { DiemDen, LoaiHinhDuLich } from '../components/types';

const { Title, Paragraph } = Typography;
const { Option } = Select;
const { Search } = Input;

interface Props {
  diemDens: DiemDen[];
}

const HomePage: React.FC<Props> = ({ diemDens }) => {
  const [searchText, setSearchText] = useState('');
  const [selectedLoaiHinh, setSelectedLoaiHinh] = useState<LoaiHinhDuLich[]>([]);
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 2000000]);
  const [minRating, setMinRating] = useState(0);
  const [showFilter, setShowFilter] = useState(false);

  const loaiHinhOptions: { value: LoaiHinhDuLich; label: string; icon: string }[] = [
    { value: 'bien', label: 'Biển', icon: '' },
    { value: 'nui', label: 'Núi', icon: '' },
    { value: 'thanh-pho', label: 'Thành phố', icon: '' },
    { value: 'nong-thon', label: 'Nông thôn', icon: '' },
    { value: 'van-hoa', label: 'Văn hóa', icon: '' },
  ];

  const filteredDiemDens = diemDens.filter(item => {
    const matchSearch = item.tenDiaDiem.toLowerCase().includes(searchText.toLowerCase()) ||
                         item.diaChi.toLowerCase().includes(searchText.toLowerCase());
    
    const matchLoaiHinh = selectedLoaiHinh.length === 0 || 
                          selectedLoaiHinh.some(lh => item.loaiHinh.includes(lh));
    
    const tongChiPhi = item.chiPhiAnUong + item.chiPhiDiChuyen + item.chiPhiLuuTru;
    const matchPrice = tongChiPhi >= priceRange[0] && tongChiPhi <= priceRange[1];
    
    const matchRating = item.rating >= minRating;
    
    return matchSearch && matchLoaiHinh && matchPrice && matchRating;
  });

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(value);
  };

  const getTotalCost = (item: DiemDen) => {
    return item.chiPhiAnUong + item.chiPhiDiChuyen + item.chiPhiLuuTru;
  };

  return (
    <div>
      <div style={{ marginBottom: 24 }}>
        <Search
          placeholder="Tìm kiếm điểm đến..."
          allowClear
          enterButton
          size="large"
          onChange={(e) => setSearchText(e.target.value)}
          style={{ maxWidth: 500, marginBottom: 16 }}
        />
        
        <Button 
          icon={<FilterOutlined />} 
          onClick={() => setShowFilter(!showFilter)}
          style={{ marginBottom: 16 }}
        >
          Bộ lọc {showFilter ? '▲' : '▼'}
        </Button>

        {showFilter && (
          <Card style={{ marginBottom: 16 }}>
            <Row gutter={[16, 16]}>
              <Col xs={24} sm={12}>
                <div><strong>Loại hình du lịch</strong></div>
                <Select
                  mode="multiple"
                  style={{ width: '100%', marginTop: 8 }}
                  placeholder="Chọn loại hình"
                  onChange={setSelectedLoaiHinh}
                  value={selectedLoaiHinh}
                >
                  {loaiHinhOptions.map(opt => (
                    <Option key={opt.value} value={opt.value}>
                      {opt.icon} {opt.label}
                    </Option>
                  ))}
                </Select>
              </Col>
              <Col xs={24} sm={12}>
                <div><strong>Ngân sách (VNĐ)</strong></div>
                <Slider
                  range
                  min={0}
                  max={2000000}
                  step={100000}
                  value={priceRange}
                  onChange={setPriceRange}
                  tipFormatter={(value) => formatCurrency(value || 0)}
                  style={{ marginTop: 8 }}
                />
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span>{formatCurrency(priceRange[0])}</span>
                  <span>{formatCurrency(priceRange[1])}</span>
                </div>
              </Col>
              <Col xs={24} sm={12}>
                <div><strong>Đánh giá tối thiểu</strong></div>
                <Rate 
                  value={minRating} 
                  onChange={setMinRating}
                  style={{ marginTop: 8 }}
                />
              </Col>
            </Row>
          </Card>
        )}
      </div>

      <Row gutter={[16, 16]}>
        {filteredDiemDens.length === 0 ? (
          <Col span={24}>
            <Empty description="Không tìm thấy điểm đến phù hợp" />
          </Col>
        ) : (
          filteredDiemDens.map(item => (
            <Col xs={24} sm={12} md={8} lg={6} key={item.id}>
              <Card
                hoverable
                cover={
                  <img
                    alt={item.tenDiaDiem}
                    src={item.hinhAnh}
                    style={{ height: 200, objectFit: 'cover' }}
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = 'https://placehold.co/400x200?text=No+Image';
                    }}
                  />
                }
                actions={[
                  <Space>
                    <StarOutlined style={{ color: '#faad14' }} />
                    {item.rating} ({item.soLuotDanhGia})
                  </Space>,
                  <Space>
                    <DollarOutlined />
                    {formatCurrency(getTotalCost(item))}
                  </Space>,
                ]}
              >
                <Card.Meta
                  title={
                    <div>
                      {item.tenDiaDiem}
                      <div style={{ fontSize: 12, color: '#666', marginTop: 4 }}>
                        <EnvironmentOutlined /> {item.diaChi}
                      </div>
                    </div>
                  }
                  description={
                    <div>
                      <Paragraph ellipsis={{ rows: 2 }} style={{ marginBottom: 8 }}>
                        {item.moTa}
                      </Paragraph>
                      <div style={{ marginTop: 8 }}>
                        {item.loaiHinh.map(lh => {
                          const opt = loaiHinhOptions.find(o => o.value === lh);
                          return opt ? (
                            <Tag key={lh} style={{ marginBottom: 4 }}>
                              {opt.icon} {opt.label}
                            </Tag>
                          ) : null;
                        })}
                      </div>
                    </div>
                  }
                />
              </Card>
            </Col>
          ))
        )}
      </Row>
    </div>
  );
};

export default HomePage;