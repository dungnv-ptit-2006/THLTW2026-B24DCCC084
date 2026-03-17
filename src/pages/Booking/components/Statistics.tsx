import React, { useState, useEffect } from 'react';
import { Card, DatePicker, Row, Col, Statistic, Table, Tabs } from 'antd';
import { LichHen, DichVu, NhanVien, ThongKe } from './types';
import moment from 'moment';

const { RangePicker } = DatePicker;
const { TabPane } = Tabs;

interface Props {
  lichHens: LichHen[];
  dichVus: DichVu[];
  nhanViens: NhanVien[];
}

const ThongKeBaoCao: React.FC<Props> = ({ lichHens, dichVus, nhanViens }) => {
  const [dateRange, setDateRange] = useState<[moment.Moment, moment.Moment]>([
    moment().startOf('month'),
    moment().endOf('month')
  ]);
  const [thongKe, setThongKe] = useState<ThongKe | null>(null);

  useEffect(() => {
    tinhThongKe();
  }, [dateRange, lichHens]);

  const tinhThongKe = () => {
    const [start, end] = dateRange;
    
    const lichHenTrongKhoang = lichHens.filter(lh => 
      moment(lh.ngayHen).isBetween(start, end, 'day', '[]')
    );

    const lichHoanThanh = lichHenTrongKhoang.filter(lh => lh.trangThai === 'hoan-thanh');
    const lichHuy = lichHenTrongKhoang.filter(lh => lh.trangThai === 'huy');

    let doanhThu = 0;
    lichHoanThanh.forEach(lh => {
      const dv = dichVus.find(d => d.id === lh.dichVuId);
      if (dv) doanhThu += dv.gia;
    });

    const doanhThuTheoDichVu = dichVus.map(dv => {
      const lichDV = lichHoanThanh.filter(lh => lh.dichVuId === dv.id);
      const soLuong = lichDV.length;
      const doanhThuDV = soLuong * dv.gia;
      
      return {
        dichVuId: dv.id,
        tenDichVu: dv.tenDichVu,
        soLuong,
        doanhThu: doanhThuDV
      };
    }).filter(item => item.soLuong > 0);

    const doanhThuTheoNhanVien = nhanViens.map(nv => {
      const lichNV = lichHoanThanh.filter(lh => lh.nhanVienId === nv.id);
      const soLuong = lichNV.length;
      const doanhThuNV = lichNV.reduce((sum, lh) => {
        const dv = dichVus.find(d => d.id === lh.dichVuId);
        return sum + (dv?.gia || 0);
      }, 0);
      
      return {
        nhanVienId: nv.id,
        tenNhanVien: nv.tenNhanVien,
        soLuong,
        doanhThu: doanhThuNV
      };
    }).filter(item => item.soLuong > 0);

    setThongKe({
      tuNgay: start.toDate(),
      denNgay: end.toDate(),
      tongLichHen: lichHenTrongKhoang.length,
      daHoanThanh: lichHoanThanh.length,
      daHuy: lichHuy.length,
      doanhThu,
      doanhThuTheoDichVu,
      doanhThuTheoNhanVien
    });
  };

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(value);
  };

  return (
    <div>
      <Card>
        <div style={{ marginBottom: 20 }}>
          <RangePicker 
            value={dateRange}
            onChange={(dates) => dates && setDateRange(dates)}
            format="DD/MM/YYYY"
          />
        </div>

        <Row gutter={16}>
          <Col span={6}>
            <Card>
              <Statistic 
                title="Tổng lịch hẹn" 
                value={thongKe?.tongLichHen || 0} 
              />
            </Card>
          </Col>
          <Col span={6}>
            <Card>
              <Statistic 
                title="Hoàn thành" 
                value={thongKe?.daHoanThanh || 0} 
                valueStyle={{ color: '#3f8600' }}
              />
            </Card>
          </Col>
          <Col span={6}>
            <Card>
              <Statistic 
                title="Đã hủy" 
                value={thongKe?.daHuy || 0} 
                valueStyle={{ color: '#cf1322' }}
              />
            </Card>
          </Col>
          <Col span={6}>
            <Card>
              <Statistic 
                title="Doanh thu" 
                value={formatCurrency(thongKe?.doanhThu || 0)} 
              />
            </Card>
          </Col>
        </Row>

        <Tabs defaultActiveKey="1" style={{ marginTop: 20 }}>
          <TabPane tab="Thống kê trạng thái" key="1">
            <Table
              dataSource={[
                { key: '1', name: 'Hoàn thành', value: thongKe?.daHoanThanh },
                { key: '2', name: 'Đã hủy', value: thongKe?.daHuy },
                { key: '3', name: 'Khác', value: thongKe?.tongLichHen - thongKe?.daHoanThanh - thongKe?.daHuy }
              ]}
              columns={[
                { title: 'Trạng thái', dataIndex: 'name' },
                { title: 'Số lượng', dataIndex: 'value' }
              ]}
              pagination={false}
              size="middle"
              bordered
              title={() => 'Chi tiết trạng thái lịch hẹn'}
            />
          </TabPane>

          <TabPane tab="Doanh thu theo dịch vụ" key="2">
            <Table
              dataSource={thongKe?.doanhThuTheoDichVu}
              columns={[
                { title: 'Dịch vụ', dataIndex: 'tenDichVu' },
                { title: 'Số lượng', dataIndex: 'soLuong' },
                { 
                  title: 'Doanh thu', 
                  dataIndex: 'doanhThu',
                  render: (value) => formatCurrency(value)
                }
              ]}
              rowKey="dichVuId"
              pagination={false}
              size="middle"
              bordered
              title={() => 'Chi tiết doanh thu theo dịch vụ'}
            />
          </TabPane>

          <TabPane tab="Doanh thu theo nhân viên" key="3">
            <Table
              dataSource={thongKe?.doanhThuTheoNhanVien}
              columns={[
                { title: 'Nhân viên', dataIndex: 'tenNhanVien' },
                { title: 'Số lịch', dataIndex: 'soLuong' },
                { 
                  title: 'Doanh thu', 
                  dataIndex: 'doanhThu',
                  render: (value) => formatCurrency(value)
                }
              ]}
              rowKey="nhanVienId"
              pagination={false}
              size="middle"
              bordered
              title={() => 'Chi tiết doanh thu theo nhân viên'}
            />
          </TabPane>
        </Tabs>
      </Card>
    </div>
  );
};

export default ThongKeBaoCao;