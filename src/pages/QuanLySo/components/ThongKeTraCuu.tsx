import React, { useState } from 'react';
import { Card, Table, Statistic, Row, Col, DatePicker, Space, Tag, Progress, Button } from 'antd';
import { BarChartOutlined, EyeOutlined, FileTextOutlined } from '@ant-design/icons';
import { QuyetDinhTotNghiep, ThongKeTraCuu as ThongKeTraCuuType } from '../components/types';
import moment from 'moment';

const { RangePicker } = DatePicker;

interface Props {
  quyetDinhList: QuyetDinhTotNghiep[];
  thongKeList: ThongKeTraCuuType[];  // Sử dụng alias ThongKeTraCuuType
}

const ThongKeTraCuu: React.FC<Props> = ({ quyetDinhList, thongKeList }) => {
  const [dateRange, setDateRange] = useState<[moment.Moment, moment.Moment]>([
    moment().startOf('month'),
    moment().endOf('month')
  ]);

  const filteredThongKe = thongKeList.filter(tk => 
    moment(tk.thoiGian).isBetween(dateRange[0], dateRange[1], 'day', '[]')
  );

  const tongLuotTraCuu = filteredThongKe.reduce((sum, tk) => sum + tk.soLanTraCuu, 0);

  const thongKeTheoQuyetDinh = quyetDinhList.map(qd => {
    const tong = filteredThongKe
      .filter(tk => tk.quyetDinhId === qd.id)
      .reduce((sum, tk) => sum + tk.soLanTraCuu, 0);
    
    return {
      ...qd,
      soLanTraCuu: tong,
      tyLe: tongLuotTraCuu > 0 ? (tong / tongLuotTraCuu) * 100 : 0
    };
  }).sort((a, b) => b.soLanTraCuu - a.soLanTraCuu);

  const columns = [
    {
      title: 'STT',
      key: 'index',
      render: (_: any, __: any, index: number) => index + 1,
      width: 60,
    },
    {
      title: 'Số quyết định',
      dataIndex: 'soQd',
      key: 'soQd',
    },
    {
      title: 'Ngày ban hành',
      dataIndex: 'ngayBanHanh',
      key: 'ngayBanHanh',
      render: (date: Date) => moment(date).format('DD/MM/YYYY'),
    },
    {
      title: 'Trích yếu',
      dataIndex: 'trichYeu',
      key: 'trichYeu',
      ellipsis: true,
    },
    {
      title: 'Số lượt tra cứu',
      dataIndex: 'soLanTraCuu',
      key: 'soLanTraCuu',
      render: (count: number) => <Tag color="blue" style={{ fontSize: 14 }}>{count}</Tag>,
    },
    {
      title: 'Tỷ lệ',
      key: 'tyLe',
      render: (_: any, record: any) => (
        <Progress percent={record.tyLe} size="small" format={() => `${record.tyLe.toFixed(1)}%`} />
      ),
    },
  ];

  return (
    <div>
      <Card style={{ marginBottom: 16 }}>
        <Space direction="vertical" style={{ width: '100%' }}>
          <div>
            <RangePicker 
              value={dateRange}
              onChange={(dates) => dates && setDateRange(dates)}
              format="DD/MM/YYYY"
            />
          </div>
          
          <Row gutter={16}>
            <Col span={12}>
              <Card>
                <Statistic
                  title="Tổng lượt tra cứu"
                  value={tongLuotTraCuu}
                  prefix={<EyeOutlined />}
                  valueStyle={{ color: '#1890ff', fontSize: 32 }}
                />
              </Card>
            </Col>
            <Col span={12}>
              <Card>
                <Statistic
                  title="Số quyết định được tra cứu"
                  value={thongKeTheoQuyetDinh.filter(q => q.soLanTraCuu > 0).length}
                  prefix={<FileTextOutlined />}
                  valueStyle={{ color: '#52c41a', fontSize: 32 }}
                  suffix={`/ ${quyetDinhList.length}`}
                />
              </Card>
            </Col>
          </Row>
        </Space>
      </Card>

      <Card title="Thống kê lượt tra cứu theo quyết định">
        <Table
          dataSource={thongKeTheoQuyetDinh}
          columns={columns}
          rowKey="id"
          pagination={{ pageSize: 5 }}
        />
      </Card>
    </div>
  );
};

export default ThongKeTraCuu;