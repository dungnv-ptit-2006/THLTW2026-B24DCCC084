import React, { useEffect } from 'react';
import { Tabs } from 'antd';

import Dashboard from '../FitnessApp/components/Dashboard';
import WorkoutLog from '../FitnessApp/components/WorkoutLog';
import HealthLog from '../FitnessApp/components/HealthLog';
import Goals from '../FitnessApp/components/Goals';
import ExerciseLibrary from '../FitnessApp/components/ExcerciseLibrary';
import { setData, STORAGE_KEYS } from '../FitnessApp/utils/storage';

const { TabPane } = Tabs;

const FitnessApp: React.FC = () => {
  // Initialize sample data
  useEffect(() => {
    // Sample workouts data
    const sampleWorkouts = [
      {
        id: '1',
        date: '2026-04-20T00:00:00.000Z',
        type: 'Cardio',
        duration: 30,
        calories: 250,
        note: 'Chạy bộ buổi sáng',
        status: 'done',
      },
      {
        id: '2',
        date: '2026-04-21T00:00:00.000Z',
        type: 'Strength',
        duration: 45,
        calories: 320,
        note: 'Tập ngực và vai',
        status: 'done',
      },
      {
        id: '3',
        date: '2026-04-22T00:00:00.000Z',
        type: 'Yoga',
        duration: 60,
        calories: 180,
        note: 'Yoga thư giãn',
        status: 'done',
      },
      {
        id: '4',
        date: '2026-04-23T00:00:00.000Z',
        type: 'HIIT',
        duration: 25,
        calories: 300,
        note: 'HIIT cường độ cao',
        status: 'done',
      },
      {
        id: '5',
        date: '2026-04-24T00:00:00.000Z',
        type: 'Cardio',
        duration: 40,
        calories: 350,
        note: 'Đạp xe',
        status: 'missed',
      },
      {
        id: '6',
        date: '2026-04-25T00:00:00.000Z',
        type: 'Strength',
        duration: 50,
        calories: 380,
        note: 'Tập chân và mông',
        status: 'done',
      },
      {
        id: '7',
        date: '2026-04-26T00:00:00.000Z',
        type: 'Cardio',
        duration: 35,
        calories: 280,
        note: 'Bơi lội',
        status: 'done',
      },
      {
        id: '8',
        date: '2026-04-15T00:00:00.000Z',
        type: 'Strength',
        duration: 55,
        calories: 400,
        note: 'Tập lưng và tay',
        status: 'done',
      },
      {
        id: '9',
        date: '2026-04-10T00:00:00.000Z',
        type: 'Yoga',
        duration: 45,
        calories: 150,
        note: 'Yoga nâng cao',
        status: 'done',
      },
      {
        id: '10',
        date: '2026-04-05T00:00:00.000Z',
        type: 'HIIT',
        duration: 30,
        calories: 350,
        note: 'HIIT toàn thân',
        status: 'done',
      },
    ];

    // Sample health data
    const sampleHealth = [
      {
        id: '1',
        date: '2026-04-01T00:00:00.000Z',
        weight: 68,
        height: 165,
        bmi: 25.0,
        heartRate: 75,
        sleep: 7.5,
      },
      {
        id: '2',
        date: '2026-04-08T00:00:00.000Z',
        weight: 67.5,
        height: 165,
        bmi: 24.8,
        heartRate: 72,
        sleep: 8,
      },
      {
        id: '3',
        date: '2026-04-15T00:00:00.000Z',
        weight: 67,
        height: 165,
        bmi: 24.6,
        heartRate: 70,
        sleep: 7,
      },
      {
        id: '4',
        date: '2026-04-22T00:00:00.000Z',
        weight: 66.5,
        height: 165,
        bmi: 24.4,
        heartRate: 68,
        sleep: 8.5,
      },
      {
        id: '5',
        date: '2026-04-26T00:00:00.000Z',
        weight: 66,
        height: 165,
        bmi: 24.2,
        heartRate: 70,
        sleep: 7.5,
      },
    ];

    // Sample goals data
    const sampleGoals = [
      {
        id: '1',
        name: 'Giảm cân',
        type: 'Giảm cân',
        target: 10,
        current: 4,
        deadline: '2026-06-30T00:00:00.000Z',
        status: 'active',
      },
      {
        id: '2',
        name: 'Tăng cơ bắp',
        type: 'Tăng cơ',
        target: 5,
        current: 2,
        deadline: '2026-08-01T00:00:00.000Z',
        status: 'active',
      },
      {
        id: '3',
        name: 'Chạy marathon 5km',
        type: 'Sức bền',
        target: 5,
        current: 3,
        deadline: '2026-05-15T00:00:00.000Z',
        status: 'active',
      },
      {
        id: '4',
        name: 'Tập thể dục đều đặn',
        type: 'Sức bền',
        target: 30,
        current: 30,
        deadline: '2026-03-01T00:00:00.000Z',
        status: 'done',
      },
    ];

    // Sample exercises data
    const sampleExercises = [
      {
        id: '1',
        name: 'Chống đẩy',
        muscle: 'Chest',
        level: 'easy',
        description: 'Tập cơ ngực, vai và tay sau',
        calories: 300,
      },
      {
        id: '2',
        name: 'Gánh tạ',
        muscle: 'Legs',
        level: 'hard',
        description: 'Tập cơ đùi và mông',
        calories: 500,
      },
      {
        id: '3',
        name: 'Plank',
        muscle: 'Core',
        level: 'medium',
        description: 'Tập cơ bụng và lưng dưới',
        calories: 200,
      },
      {
        id: '4',
        name: 'Chạy bộ',
        muscle: 'Full Body',
        level: 'easy',
        description: 'Tăng sức bền tim mạch',
        calories: 400,
      },
      {
        id: '5',
        name: 'Kéo xà',
        muscle: 'Back',
        level: 'hard',
        description: 'Tập cơ lưng và tay',
        calories: 350,
      },
      {
        id: '6',
        name: 'Gập bụng',
        muscle: 'Core',
        level: 'easy',
        description: 'Tập cơ bụng trên',
        calories: 250,
      },
      {
        id: '7',
        name: 'Đẩy vai với tạ đơn',
        muscle: 'Shoulders',
        level: 'medium',
        description: 'Tập cơ vai và cơ delta',
        calories: 320,
      },
      {
        id: '8',
        name: 'Nhảy dây',
        muscle: 'Full Body',
        level: 'medium',
        description: 'Tăng sức bền và đốt mỡ',
        calories: 450,
      },
    ];

    // Check if data exists, if not, initialize with sample data
    const existingWorkouts = localStorage.getItem(STORAGE_KEYS.WORKOUTS);
    if (!existingWorkouts) {
      setData(STORAGE_KEYS.WORKOUTS, sampleWorkouts);
    }

    const existingHealth = localStorage.getItem(STORAGE_KEYS.HEALTH);
    if (!existingHealth) {
      setData(STORAGE_KEYS.HEALTH, sampleHealth);
    }

    const existingGoals = localStorage.getItem(STORAGE_KEYS.GOALS);
    if (!existingGoals) {
      setData(STORAGE_KEYS.GOALS, sampleGoals);
    }

    const existingExercises = localStorage.getItem(STORAGE_KEYS.EXERCISES);
    if (!existingExercises) {
      setData(STORAGE_KEYS.EXERCISES, sampleExercises);
    }
  }, []);

  return (
    <Tabs defaultActiveKey="dashboard">
      <TabPane tab="Dashboard" key="dashboard">
        <Dashboard />
      </TabPane>

      <TabPane tab="Nhật ký tập luyện" key="workout">
        <WorkoutLog />
      </TabPane>

      <TabPane tab="Chỉ số sức khỏe" key="health">
        <HealthLog />
      </TabPane>

      <TabPane tab="Mục tiêu" key="goals">
        <Goals />
      </TabPane>

      <TabPane tab="Thư viện bài tập" key="library">
        <ExerciseLibrary />
      </TabPane>
    </Tabs>
  );
};

export default FitnessApp;