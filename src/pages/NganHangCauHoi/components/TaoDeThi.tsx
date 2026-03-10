
import React, { useState, useEffect } from 'react';
import { Form, Select, InputNumber, Button, Card, Table, Space, message, Tag, Modal, List,Input } from 'antd';
import { SaveOutlined, PlusOutlined, FileTextOutlined, DeleteOutlined } from '@ant-design/icons';
import { CauHoi, MonHoc, KhoiKienThuc, CauTrucChiTiet, MucDoKho, DeThi } from '../components/types';

const { Option } = Select;

interface Props {
  cauHois: CauHoi[];
  monHocs: MonHoc[];
  khoiKienThucs: KhoiKienThuc[];
  deThis: DeThi[]; 
  onSaveDeThi: (deThi: DeThi) => void;
  onDeleteDeThi?: (id: string) => void; 
}

const TaoDeThiDonGian: React.FC<Props> = ({
  cauHois,
  monHocs,
  khoiKienThucs,
  deThis,
  onSaveDeThi,
  onDeleteDeThi
}) => {
  const [selectedMonHoc, setSelectedMonHoc] = useState<string>('');
  const [cauTrucList, setCauTrucList] = useState<CauTrucChiTiet[]>([]);
  const [generatedDeThi, setGeneratedDeThi] = useState<CauHoi[] | null>(null);
  const [savedDeThi, setSavedDeThi] = useState<DeThi[]>(deThis);
  const [viewMode, setViewMode] = useState<'create' | 'list'>('create');
  const [selectedDeThi, setSelectedDeThi] = useState<DeThi | null>(null);
  const [detailVisible, setDetailVisible] = useState(false);
  const [form] = Form.useForm();

  const mucDoList: MucDoKho[] = ['Dễ', 'Trung bình', 'Khó', 'Rất khó'];

  // Cập nhật state khi props thay đổi
  useEffect(() => {
    setSavedDeThi(deThis);
  }, [deThis]);

  const handleThemCauTruc = (values: any) => {
    if (!selectedMonHoc) {
      message.error('Vui lòng chọn môn học');
      return;
    }

    // Kiểm tra xem đã có cấu trúc này chưa
    const exists = cauTrucList.some(
      item => item.khoiKienThucId === values.khoiKienThucId && item.mucDo === values.mucDo
    );

    if (exists) {
      message.warning('Cấu trúc này đã được thêm');
      return;
    }

    setCauTrucList([...cauTrucList, values]);
    form.resetFields(['khoiKienThucId', 'mucDo', 'soLuong']);
    message.success('Đã thêm cấu trúc');
  };

  const handleXoaCauTruc = (index: number) => {
    const newList = cauTrucList.filter((_, i) => i !== index);
    setCauTrucList(newList);
  };

  const handleTaoDeThi = () => {
    if (!selectedMonHoc) {
      message.error('Chưa chọn môn học');
      return;
    }

    if (cauTrucList.length === 0) {
      message.error('Chưa thêm cấu trúc đề thi');
      return;
    }

    const selectedQuestions: CauHoi[] = [];
    const usedIds = new Set<string>();

    // Lấy câu hỏi theo từng cấu trúc
    for (const item of cauTrucList) {
      const questions = cauHois.filter(q => 
        q.monHocId === selectedMonHoc &&
        q.mucDo === item.mucDo &&
        q.khoiKienThucId === item.khoiKienThucId &&
        !usedIds.has(q.id)
      );

      if (questions.length < item.soLuong) {
        const khoiKT = khoiKienThucs.find(kt => kt.id === item.khoiKienThucId);
        message.error(`Không đủ câu hỏi cho ${khoiKT?.ten} - ${item.mucDo}`);
        return;
      }

      // Chọn ngẫu nhiên
      const shuffled = [...questions].sort(() => 0.5 - Math.random());
      const selected = shuffled.slice(0, item.soLuong);
      
      selected.forEach(q => {
        selectedQuestions.push(q);
        usedIds.add(q.id);
      });
    }

    setGeneratedDeThi(selectedQuestions);
    message.success(`Đã tạo đề thi với ${selectedQuestions.length} câu`);
  };

  const handleLuuDeThi = () => {
    if (!generatedDeThi || generatedDeThi.length === 0) {
      message.error('Chưa có đề thi để lưu');
      return;
    }

    let tenDe = '';
    
    Modal.confirm({
      title: 'Lưu đề thi',
      content: (
        <div style={{ marginTop: 16 }}>
          <Input 
            placeholder="Nhập tên đề thi" 
            onChange={(e) => tenDe = e.target.value}
            onPressEnter={() => {
              if (tenDe) {
                Modal.destroyAll();
                saveDeThi(tenDe);
              }
            }}
          />
        </div>
      ),
      onOk: () => {
        if (!tenDe) {
          message.error('Vui lòng nhập tên đề thi');
          return Promise.reject();
        }
        saveDeThi(tenDe);
        return Promise.resolve();
      }
    });
  };

  const saveDeThi = (tenDe: string) => {
    const monHoc = monHocs.find(m => m.id === selectedMonHoc);
    
    const deThiMoi: DeThi = {
      id: Date.now().toString(),
      maDe: `ĐT${Date.now()}`,
      tenDe: tenDe,
      monHocId: selectedMonHoc,
      monHocTen: monHoc?.tenMon,
      cauHois: generatedDeThi!,
      ngayTao: new Date(),
      soCau: generatedDeThi!.length,
    };

    onSaveDeThi(deThiMoi);
    message.success('Lưu đề thi thành công');
    
    
    setSelectedMonHoc('');
    setCauTrucList([]);
    setGeneratedDeThi(null);
    form.resetFields();
  };

  const handleXoaDeThi = (id: string) => {
    Modal.confirm({
      title: 'Xác nhận xóa',
      content: 'Bạn có chắc chắn muốn xóa đề thi này?',
      okText: 'Xóa',
      okType: 'danger',
      cancelText: 'Hủy',
      onOk: () => {
        if (onDeleteDeThi) {
          onDeleteDeThi(id);
          message.success('Xóa đề thi thành công');
        }
      }
    });
  };

  const handleXemChiTiet = (deThi: DeThi) => {
    setSelectedDeThi(deThi);
    setDetailVisible(true);
  };

  const getMauSacMucDo = (mucDo: MucDoKho) => {
    const colors = {
      'Dễ': 'green',
      'Trung bình': 'blue',
      'Khó': 'orange',
      'Rất khó': 'red'
    };
    return colors[mucDo];
  };

  const formatDate = (date: Date) => {
    return new Date(date).toLocaleDateString('vi-VN', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <div>
    
      <div style={{ marginBottom: 20 }}>
        <Button 
          type={viewMode === 'create' ? 'primary' : 'default'}
          onClick={() => setViewMode('create')}
          style={{ marginRight: 8 }}
        >
          Tạo đề thi mới
        </Button>
        <Button 
          type={viewMode === 'list' ? 'primary' : 'default'}
          onClick={() => setViewMode('list')}
        >
          Danh sách đề thi ({savedDeThi.length})
        </Button>
      </div>

   
      {viewMode === 'create' && (
        <Card title="Tạo đề thi mới">
          <Form form={form} layout="vertical">
            <Form.Item label="Môn học" required>
              <Select 
                placeholder="Chọn môn học"
                value={selectedMonHoc}
                onChange={(value) => {
                  setSelectedMonHoc(value);
                  setCauTrucList([]);
                  setGeneratedDeThi(null);
                }}
                style={{ width: '100%' }}
              >
                {monHocs.map(mh => (
                  <Option key={mh.id} value={mh.id}>{mh.tenMon}</Option>
                ))}
              </Select>
            </Form.Item>


            <Card type="inner" title="Thêm cấu trúc" size="small" style={{ marginBottom: 16 }}>
              <Space wrap align="start">
                <Form.Item name="khoiKienThucId" noStyle>
                  <Select 
                    placeholder="Khối kiến thức" 
                    style={{ width: 180 }}
                    disabled={!selectedMonHoc}
                  >
                    {khoiKienThucs
                      .filter(kt => {
                        const monHoc = monHocs.find(m => m.id === selectedMonHoc);
                        return monHoc ? monHoc.khoiKienThucs.includes(kt.id) : true;
                      })
                      .map(kt => (
                        <Option key={kt.id} value={kt.id}>{kt.ten}</Option>
                      ))
                    }
                  </Select>
                </Form.Item>

                <Form.Item name="mucDo" noStyle>
                  <Select placeholder="Mức độ" style={{ width: 120 }}>
                    {mucDoList.map(md => (
                      <Option key={md} value={md}>{md}</Option>
                    ))}
                  </Select>
                </Form.Item>

                <Form.Item name="soLuong" noStyle>
                  <InputNumber min={1} max={10} placeholder="Số câu" style={{ width: 100 }} />
                </Form.Item>

                <Button 
                  type="primary" 
                  icon={<PlusOutlined />}
                  onClick={() => {
                    form.validateFields(['khoiKienThucId', 'mucDo', 'soLuong'])
                      .then(handleThemCauTruc)
                      .catch(() => message.error('Vui lòng nhập đủ thông tin'));
                  }}
                >
                  Thêm
                </Button>
              </Space>
            </Card>


            {cauTrucList.length > 0 && (
              <Card type="inner" title="Cấu trúc đề thi" style={{ marginBottom: 16 }}>
                {cauTrucList.map((item, index) => {
                  const khoiKT = khoiKienThucs.find(kt => kt.id === item.khoiKienThucId);
                  return (
                    <Tag 
                      key={index} 
                      color="blue"
                      closable
                      onClose={() => handleXoaCauTruc(index)}
                      style={{ margin: 4, padding: '4px 8px' }}
                    >
                      {khoiKT?.ten} - {item.mucDo}: {item.soLuong} câu
                    </Tag>
                  );
                })}
              </Card>
            )}


            <Space style={{ marginBottom: 16 }}>
              <Button 
                type="primary" 
                onClick={handleTaoDeThi}
                disabled={!selectedMonHoc || cauTrucList.length === 0}
              >
                Tạo đề thi
              </Button>
              
              {generatedDeThi && (
                <Button 
                  icon={<SaveOutlined />}
                  onClick={handleLuuDeThi}
                >
                  Lưu đề thi
                </Button>
              )}
            </Space>


            {generatedDeThi && generatedDeThi.length > 0 && (
              <Card title="Đề thi vừa tạo" style={{ marginTop: 16 }}>
                <Table
                  dataSource={generatedDeThi}
                  columns={[
                    {
                      title: 'STT',
                      key: 'stt',
                      render: (_: any, __: any, index: number) => index + 1,
                      width: 60,
                    },
                    {
                      title: 'Nội dung',
                      dataIndex: 'noiDung',
                      ellipsis: true,
                    },
                    {
                      title: 'Mức độ',
                      dataIndex: 'mucDo',
                      width: 100,
                      render: (mucDo: MucDoKho) => (
                        <Tag color={getMauSacMucDo(mucDo)}>{mucDo}</Tag>
                      ),
                    },
                    {
                      title: 'Khối kiến thức',
                      key: 'khoiKT',
                      width: 150,
                      render: (_: any, record: CauHoi) => {
                        const kt = khoiKienThucs.find(k => k.id === record.khoiKienThucId);
                        return kt?.ten;
                      }
                    }
                  ]}
                  rowKey="id"
                  pagination={{ pageSize: 5 }}
                  size="small"
                />
              </Card>
            )}
          </Form>
        </Card>
      )}

    
      {viewMode === 'list' && (
        <Card title="Danh sách đề thi đã lưu">
          {savedDeThi.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '40px 0', color: '#999' }}>
              <FileTextOutlined style={{ fontSize: 48, marginBottom: 16 }} />
              <p>Chưa có đề thi nào được lưu</p>
              <Button type="primary" onClick={() => setViewMode('create')}>
                Tạo đề thi mới
              </Button>
            </div>
          ) : (
            <List
              dataSource={savedDeThi}
              renderItem={(item) => (
                <List.Item
                  key={item.id}
                  actions={[
                    <Button 
                      icon={<FileTextOutlined />} 
                      onClick={() => handleXemChiTiet(item)}
                    >
                      Xem
                    </Button>,
                    <Button 
                      danger 
                      icon={<DeleteOutlined />}
                      onClick={() => handleXoaDeThi(item.id)}
                    >
                      Xóa
                    </Button>
                  ]}
                >
                  <List.Item.Meta
                    title={<strong>{item.tenDe}</strong>}
                    description={
                      <Space direction="vertical" size="small">
                        <div>Mã đề: {item.maDe}</div>
                        <div>Môn học: {monHocs.find(m => m.id === item.monHocId)?.tenMon || item.monHocTen}</div>
                        <div>Số câu: {item.cauHois.length}</div>
                        <div>Ngày tạo: {formatDate(item.ngayTao)}</div>
                      </Space>
                    }
                  />
                </List.Item>
              )}
            />
          )}
        </Card>
      )}

    
      <Modal
        title={`Chi tiết đề thi: ${selectedDeThi?.tenDe}`}
        visible={detailVisible}
        onCancel={() => setDetailVisible(false)}
        footer={[
          <Button key="close" onClick={() => setDetailVisible(false)}>
            Đóng
          </Button>
        ]}
        width={800}
      >
        {selectedDeThi && (
          <div>
            <p><strong>Mã đề:</strong> {selectedDeThi.maDe}</p>
            <p><strong>Môn học:</strong> {monHocs.find(m => m.id === selectedDeThi.monHocId)?.tenMon}</p>
            <p><strong>Ngày tạo:</strong> {formatDate(selectedDeThi.ngayTao)}</p>
            <p><strong>Tổng số câu:</strong> {selectedDeThi.cauHois.length}</p>
            
            <Table
              dataSource={selectedDeThi.cauHois}
              columns={[
                {
                  title: 'STT',
                  key: 'stt',
                  render: (_: any, __: any, index: number) => index + 1,
                  width: 50,
                },
                {
                  title: 'Mã câu hỏi',
                  dataIndex: 'maCauHoi',
                  width: 100,
                },
                {
                  title: 'Nội dung',
                  dataIndex: 'noiDung',
                },
                {
                  title: 'Mức độ',
                  dataIndex: 'mucDo',
                  width: 100,
                  render: (mucDo: MucDoKho) => (
                    <Tag color={getMauSacMucDo(mucDo)}>{mucDo}</Tag>
                  ),
                }
              ]}
              rowKey="id"
              pagination={{ pageSize: 5 }}
              size="small"
            />
          </div>
        )}
      </Modal>
    </div>
  );
};

export default TaoDeThiDonGian;