import React, { useState } from 'react';
import { 
  Card, Row, Col, Statistic, Progress, Alert, Select, Table, 
  Tooltip, Typography, Empty 
} from 'antd';
import { 
  PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, 
  CartesianGrid, Tooltip as RechartsTooltip, Legend, 
  ResponsiveContainer 
} from 'recharts';
import { WarningOutlined, DollarOutlined, WalletOutlined, RiseOutlined } from '@ant-design/icons';
import { LichTrinh, DiemDen, NganSach } from '../components/types';
import moment from 'moment';

const { Title, Text } = Typography;
const { Option } = Select;

interface Props {
  lichTrinhs: LichTrinh[];
  diemDens: DiemDen[];
}

const NganSachPage: React.FC<Props> = ({ lichTrinhs, diemDens }) => {
  const [selectedLichTrinh, setSelectedLichTrinh] = useState<string>('');

  const lichTrinh = lichTrinhs.find(lt => lt.id === selectedLichTrinh);

  const calculateBudgetDetails = (): NganSach | null => {
    if (!lichTrinh) return null;

    const chiTiet: NganSach = {
      anUong: 0,
      diChuyen: 0,
      luuTru: 0,
      thamQuan: 0,
      khac: 0
    };

    lichTrinh.diemTrongLichTrinh.forEach(diem => {
      const diemDen = diemDens.find(d => d.id === diem.diemDenId);
      if (diemDen) {
        chiTiet.anUong += diemDen.chiPhiAnUong;
        chiTiet.diChuyen += diemDen.chiPhiDiChuyen;
        chiTiet.luuTru += diemDen.chiPhiLuuTru;
        chiTiet.thamQuan += (diemDen.thoiGianThamQuan / 60) * 50000;
      }
    });

    return chiTiet;
  };

  const budgetDetails = calculateBudgetDetails();
  const totalBudget = budgetDetails 
    ? Object.values(budgetDetails).reduce((a, b) => a + b, 0) 
    : 0;
  const isOverBudget = lichTrinh && totalBudget > (lichTrinh.nganSachDuKien || 0);

  const getPieData = () => {
    if (!budgetDetails) return [];
    return [
      { name: 'Ăn uống', value: budgetDetails.anUong, color: '#52c41a' },
      { name: 'Di chuyển', value: budgetDetails.diChuyen, color: '#1890ff' },
      { name: 'Lưu trú', value: budgetDetails.luuTru, color: '#faad14' },
      { name: 'Tham quan', value: budgetDetails.thamQuan, color: '#722ed1' },
      { name: 'Khác', value: budgetDetails.khac, color: '#eb2f96' },
    ].filter(item => item.value > 0);
  };

  const getBarData = () => {
    if (!budgetDetails || !lichTrinh) return [];
    return [
      { 
        category: 'Ăn uống', 
        amount: budgetDetails.anUong, 
        limit: lichTrinh.nganSachDuKien ? lichTrinh.nganSachDuKien * 0.3 : 0 
      },
      { 
        category: 'Di chuyển', 
        amount: budgetDetails.diChuyen, 
        limit: lichTrinh.nganSachDuKien ? lichTrinh.nganSachDuKien * 0.25 : 0 
      },
      { 
        category: 'Lưu trú', 
        amount: budgetDetails.luuTru, 
        limit: lichTrinh.nganSachDuKien ? lichTrinh.nganSachDuKien * 0.35 : 0 
      },
      { 
        category: 'Tham quan', 
        amount: budgetDetails.thamQuan, 
        limit: lichTrinh.nganSachDuKien ? lichTrinh.nganSachDuKien * 0.1 : 0 
      },
    ];
  };

  const pieData = getPieData();
  const barData = getBarData();

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(value);
  };

  const columns = [
    { title: 'Hạng mục', dataIndex: 'category', key: 'category' },
    { 
      title: 'Chi phí dự kiến', 
      dataIndex: 'amount', 
      key: 'amount',
      render: (val: number) => formatCurrency(val)
    },
    { 
      title: 'Hạn mức khuyến nghị', 
      dataIndex: 'limit', 
      key: 'limit',
      render: (val: number) => formatCurrency(val)
    },
    {
      title: 'Tỷ lệ',
      key: 'percent',
      render: (_: any, record: any) => {
        const percent = totalBudget > 0 ? (record.amount / totalBudget) * 100 : 0;
        const isOverLimit = record.amount > record.limit && record.limit > 0;
        return (
          <Tooltip title={isOverLimit ? 'Vượt hạn mức khuyến nghị' : 'Trong hạn mức'}>
            <Progress 
              percent={Math.round(percent)} 
              size="small" 
              status={isOverLimit ? 'exception' : 'active'}
            />
          </Tooltip>
        );
      }
    }
  ];

  return (
    <div>
      <Card style={{ marginBottom: 16 }}>
        <div style={{ marginBottom: 16 }}>
          <Text strong>Chọn lịch trình để xem chi tiết ngân sách</Text>
          <Select
            placeholder="Chọn lịch trình"
            style={{ width: '100%', marginTop: 8 }}
            onChange={setSelectedLichTrinh}
            value={selectedLichTrinh || undefined}
            allowClear
          >
            {lichTrinhs.map(lt => (
              <Option key={lt.id} value={lt.id}>
                {lt.tenLichTrinh} ({moment(lt.ngayBatDau).format('DD/MM')} - {moment(lt.ngayKetThuc).format('DD/MM')})
              </Option>
            ))}
          </Select>
        </div>

        {isOverBudget && (
          <Alert
            message="Cảnh báo vượt ngân sách"
            description={`Tổng chi phí dự kiến (${formatCurrency(totalBudget)}) vượt quá ngân sách dự kiến (${formatCurrency(lichTrinh?.nganSachDuKien || 0)}). Vui lòng điều chỉnh lịch trình hoặc tăng ngân sách.`}
            type="warning"
            showIcon
            icon={<WarningOutlined />}
            style={{ marginBottom: 16 }}
          />
        )}
      </Card>

      {lichTrinh && budgetDetails ? (
        <>
          <Row gutter={[16, 16]}>
            <Col xs={24} sm={12} lg={6}>
              <Card>
                <Statistic
                  title="Tổng chi phí dự kiến"
                  value={formatCurrency(totalBudget)}
                  prefix={<WalletOutlined />}
                />
              </Card>
            </Col>
            <Col xs={24} sm={12} lg={6}>
              <Card>
                <Statistic
                  title="Ngân sách dự kiến"
                  value={formatCurrency(lichTrinh.nganSachDuKien || 0)}
                  prefix={<DollarOutlined />}
                  valueStyle={{ color: (lichTrinh.nganSachDuKien || 0) >= totalBudget ? '#3f8600' : '#cf1322' }}
                />
              </Card>
            </Col>
            <Col xs={24} sm={12} lg={6}>
              <Card>
                <Statistic
                  title="Chênh lệch"
                  value={formatCurrency(Math.abs((lichTrinh.nganSachDuKien || 0) - totalBudget))}
                  prefix={<RiseOutlined />}
                  valueStyle={{ color: (lichTrinh.nganSachDuKien || 0) >= totalBudget ? '#3f8600' : '#cf1322' }}
                  suffix={ (lichTrinh.nganSachDuKien || 0) >= totalBudget ? 'còn lại' : 'vượt' }
                />
              </Card>
            </Col>
            <Col xs={24} sm={12} lg={6}>
              <Card>
                <div>
                  <div style={{ marginBottom: 8 }}>Tiến độ ngân sách</div>
                  <Progress
                    percent={Math.min(100, Math.round((totalBudget / (lichTrinh.nganSachDuKien || 1)) * 100))}
                    status={(lichTrinh.nganSachDuKien || 0) < totalBudget ? 'exception' : 'active'}
                  />
                </div>
              </Card>
            </Col>
          </Row>

          <Row gutter={[16, 16]} style={{ marginTop: 16 }}>
            <Col xs={24} lg={12}>
              <Card title="Phân bổ ngân sách">
                {pieData.length > 0 ? (
                  <div style={{ height: 300 }}>
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={pieData}
                          cx="50%"
                          cy="50%"
                          labelLine={false}
                          label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                          outerRadius={80}
                          fill="#8884d8"
                          dataKey="value"
                        >
                          {pieData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={entry.color} />
                          ))}
                        </Pie>
                        <RechartsTooltip formatter={(value) => formatCurrency(value as number)} />
                        <Legend />
                      </PieChart>
                    </ResponsiveContainer>
                  </div>
                ) : (
                  <Empty description="Không có dữ liệu phân bổ" />
                )}
              </Card>
            </Col>
            <Col xs={24} lg={12}>
              <Card title="So sánh với hạn mức khuyến nghị">
                {barData.length > 0 ? (
                  <div style={{ height: 300 }}>
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={barData} layout="vertical">
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis type="number" tickFormatter={(value) => formatCurrency(value)} />
                        <YAxis type="category" dataKey="category" width={80} />
                        <RechartsTooltip formatter={(value) => formatCurrency(value as number)} />
                        <Legend />
                        <Bar dataKey="amount" name="Chi phí dự kiến" fill="#1890ff" />
                        <Bar dataKey="limit" name="Hạn mức khuyến nghị" fill="#faad14" />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                ) : (
                  <Empty description="Không có dữ liệu so sánh" />
                )}
              </Card>
            </Col>
          </Row>

          <Card title="Chi tiết từng hạng mục" style={{ marginTop: 16 }}>
            <Table
              dataSource={barData}
              columns={columns}
              pagination={false}
              rowKey="category"
            />
          </Card>
        </>
      ) : (
        <Card>
          <Empty description="Vui lòng chọn một lịch trình để xem chi tiết ngân sách" />
        </Card>
      )}
    </div>
  );
};

export default NganSachPage;