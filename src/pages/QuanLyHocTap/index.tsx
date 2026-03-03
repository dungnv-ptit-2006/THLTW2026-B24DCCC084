import React, { useEffect, useState } from 'react';
import {
  Card,
  Button,
  Select,
  Modal,
  List,
  DatePicker,
  InputNumber,
  Input,
  message,
  Progress,
  Popconfirm,
  Row,
  Col
} from 'antd';
import moment from 'moment';

interface Subject {
  id: string;
  name: string;
}

interface StudySession {
  id: string;
  subjectId: string;
  date: string;
  duration: number;
  content: string;
  note: string;
}

interface MonthlyGoal {
  month: string;
  targetMinutes: number;
}

const STORAGE_KEY = "studycheckdata";

const defaultSubjects = [
  "Toán",
  "Văn",
  "Anh",
  "Khoa học",
  "Công nghệ"
];

const StudyCheck: React.FC = () => {

  const [subjects, setSubjects] = useState<Subject[]>([]);
  const [sessions, setSessions] = useState<StudySession[]>([]);
  const [goals, setGoals] = useState<MonthlyGoal[]>([]);

  const [newSubject, setNewSubject] = useState<string>();
  const [editingSubjectId, setEditingSubjectId] = useState<string | null>(null);

  const [visible, setVisible] = useState(false);
  const [currentSession, setCurrentSession] = useState<Partial<StudySession>>({});
  const [editingSessionId, setEditingSessionId] = useState<string | null>(null);

  // LOAD
  useEffect(() => {
    const data = localStorage.getItem(STORAGE_KEY);
    if (data) {
      const parsed = JSON.parse(data);
      setSubjects(parsed.subjects || []);
      setSessions(parsed.sessions || []);
      setGoals(parsed.goals || []);
    }
  }, []);

  // SAVE
  useEffect(() => {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({ subjects, sessions, goals })
    );
  }, [subjects, sessions, goals]);

  // ================= SUBJECT =================

    const saveSubject = () => {
    if (typeof newSubject !== "string") return;

    const normalized = newSubject.trim();
    if (!normalized) return;

    if (editingSubjectId) {
        setSubjects(prev =>
        prev.map(s =>
            s.id === editingSubjectId ? { ...s, name: normalized } : s
        )
        );
        setEditingSubjectId(null);
    } else {
        if (subjects.some(s => s.name.toLowerCase() === normalized.toLowerCase())) {
        message.warning("Môn đã tồn tại!");
        return;
        }

        setSubjects(prev => [
        ...prev,
        { id: Date.now().toString(), name: normalized }
        ]);
    }

    setNewSubject(undefined);
    };

  const editSubject = (subject: Subject) => {
    setNewSubject(subject.name);
    setEditingSubjectId(subject.id);
  };

  const deleteSubject = (id: string) => {
    setSubjects(prev => prev.filter(s => s.id !== id));
    setSessions(prev => prev.filter(s => s.subjectId !== id));
  };

  // ================= SESSION =================

  const saveSession = () => {
    if (!currentSession.subjectId || !currentSession.date || !currentSession.duration) {
      message.error("Thiếu thông tin!");
      return;
    }

    if (editingSessionId) {
      setSessions(prev =>
        prev.map(s =>
          s.id === editingSessionId
            ? { ...s, ...currentSession } as StudySession
            : s
        )
      );
      setEditingSessionId(null);
    } else {
      setSessions(prev => [
        ...prev,
        {
          id: Date.now().toString(),
          subjectId: currentSession.subjectId!,
          date: currentSession.date!,
          duration: currentSession.duration!,
          content: currentSession.content || "",
          note: currentSession.note || ""
        }
      ]);
    }

    setVisible(false);
    setCurrentSession({});
  };

  const editSession = (session: StudySession) => {
    setCurrentSession(session);
    setEditingSessionId(session.id);
    setVisible(true);
  };

  const deleteSession = (id: string) => {
    setSessions(prev => prev.filter(s => s.id !== id));
  };

  // ================= GOAL =================

  const currentMonth = moment().format("YYYY-MM");

  const totalMinutesThisMonth = sessions
    .filter(s => s.date.startsWith(currentMonth))
    .reduce((sum, s) => sum + s.duration, 0);

  const goal = goals.find(g => g.month === currentMonth);

  const percent = goal
    ? Math.min((totalMinutesThisMonth / goal.targetMinutes) * 100, 100)
    : 0;

  const setMonthlyGoal = (value: number | null) => {
    if (!value) return;
    setGoals([{ month: currentMonth, targetMinutes: value }]);
  };

  // ================= UI =================

    return (
    <div style={{ maxWidth: 1200, margin: "0 auto" }}>

        {/* ===== MỤC TIÊU (Ở TRÊN) ===== */}
        <Card
        title=" Mục tiêu tháng"
        style={{ marginBottom: 30 }}
        bordered
        >
        <Row gutter={24} align="middle">
            <Col span={8}>
            <InputNumber
                style={{ width: "100%" }}
                placeholder="Nhập mục tiêu (phút)"
                onChange={setMonthlyGoal}
            />
            </Col>

            <Col span={8}>
            <div>
                <b>Tổng thời gian:</b> {totalMinutesThisMonth} phút
            </div>
            </Col>

            <Col span={8}>
            {goal && (
                <Progress
                percent={Math.round(percent)}
                status={percent >= 100 ? "success" : "active"}
                />
            )}
            </Col>
        </Row>
        </Card>

        {/* ===== 2 CỘT BÊN DƯỚI ===== */}
        <Row gutter={24}>

        {/* ===== DANH MỤC ===== */}
        <Col span={12}>
            <Card title=" Danh mục môn học">

            <Select
                mode="tags"
                allowClear
                placeholder="Chọn hoặc nhập môn học"
                style={{ width: "100%" }}
                value={newSubject ? [newSubject] : []}
                onChange={(values) => {
                if (values.length > 0) {
                    setNewSubject(values[values.length - 1]);
                } else {
                    setNewSubject(undefined);
                }
                }}
            >
                {defaultSubjects.map(item => (
                <Select.Option key={item} value={item}>
                    {item}
                </Select.Option>
                ))}
            </Select>

            <Button
                type="primary"
                onClick={saveSubject}
                style={{ marginTop: 10 }}
                block
            >
                {editingSubjectId ? "Cập nhật" : "Thêm"}
            </Button>

            <List
                style={{ marginTop: 20 }}
                bordered
                dataSource={subjects}
                renderItem={item => (
                <List.Item
                    actions={[
                    <Button size="small" type="primary" onClick={() => editSubject(item)}>
                        Sửa
                    </Button>,
                    <Popconfirm
                        title="Bạn có chắc muốn xóa môn này?"
                        onConfirm={() => deleteSubject(item.id)}
                    >
                        <Button danger size="small">Xóa</Button>
                    </Popconfirm>
                    ]}
                >
                    {item.name}
                </List.Item>
                )}
            />
            </Card>
        </Col>

        {/* ===== LỊCH HỌC ===== */}
        <Col span={12}>
            <Card title=" Lịch học">

            <Button
                type="primary"
                block
                onClick={() => {
                setCurrentSession({});
                setEditingSessionId(null);
                setVisible(true);
                }}
            >
                Thêm lịch học
            </Button>

            <List
                style={{ marginTop: 20 }}
                bordered
                dataSource={sessions}
                renderItem={item => (
                <List.Item
                    actions={[
                    <Button size="small" onClick={() => editSession(item)}>
                        Sửa
                    </Button>,
                    <Popconfirm
                        title="Xóa lịch học này?"
                        onConfirm={() => deleteSession(item.id)}
                    >
                        <Button danger size="small">Xóa</Button>
                    </Popconfirm>
                    ]}
                >
                    <div>
                    <b>{subjects.find(s => s.id === item.subjectId)?.name}</b><br />
                    {item.date} - {item.duration} phút<br />
                    Nội dung: {item.content}
                    </div>
                </List.Item>
                )}
            />
            </Card>
        </Col>

        </Row>

        {/* ===== MODAL ===== */}
        <Modal
        visible={visible}
        onCancel={() => setVisible(false)}
        onOk={saveSession}
        title={editingSessionId ? "Sửa lịch học" : "Thêm lịch học"}
        >
        <Select
            placeholder="Chọn môn"
            style={{ width: "100%" }}
            value={currentSession.subjectId}
            onChange={(value) =>
            setCurrentSession(prev => ({ ...prev, subjectId: value }))
            }
        >
            {subjects.map(s => (
            <Select.Option key={s.id} value={s.id}>
                {s.name}
            </Select.Option>
            ))}
        </Select>

        <DatePicker
            style={{ width: "100%", marginTop: 10 }}
            showTime={{ format: 'HH:mm' }}
            format="YYYY-MM-DD HH:mm"
            value={
            currentSession.date
                ? moment(currentSession.date, "YYYY-MM-DD HH:mm")
                : null
            }
            onChange={(date) =>
            setCurrentSession(prev => ({
                ...prev,
                date: date ? date.format("YYYY-MM-DD HH:mm") : ""
            }))
            }
        />

        <InputNumber
            style={{ width: "100%", marginTop: 10 }}
            placeholder="Thời lượng (phút)"
            value={currentSession.duration}
            onChange={(value) =>
            setCurrentSession(prev => ({
                ...prev,
                duration: Number(value)
            }))
            }
        />

        <Input
            style={{ marginTop: 10 }}
            placeholder="Nội dung"
            value={currentSession.content}
            onChange={(e) =>
            setCurrentSession(prev => ({
                ...prev,
                content: e.target.value
            }))
            }
        />

        <Input.TextArea
            style={{ marginTop: 10 }}
            placeholder="Ghi chú"
            value={currentSession.note}
            onChange={(e) =>
            setCurrentSession(prev => ({
                ...prev,
                note: e.target.value
            }))
            }
        />
        </Modal>

    </div>
    );
};

export default StudyCheck;