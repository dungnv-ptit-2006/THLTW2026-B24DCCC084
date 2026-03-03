import React, { useState, useEffect } from 'react';
import { Card, InputNumber, Button, Alert, Typography, Space, Progress } from 'antd';

const { Title, Text } = Typography;

const NumberGuessingGame: React.FC = () => {
  const [secret, setSecret] = useState(0);
  const [guess, setGuess] = useState<number | null>(null);
  const [attempts, setAttempts] = useState(0);
  const [message, setMessage] = useState('');
  const [gameOver, setGameOver] = useState(false);
  const [won, setWon] = useState(false);
  const maxAttempts = 10;

  useEffect(() => {
    setSecret(Math.floor(Math.random() * 100) + 1);
  }, []);

  const handleGuess = () => {
    if (guess === null || guess < 1 || guess > 100) {
      setMessage('Vui lòng nhập số từ 1-100!');
      return;
    }

    const newAttempts = attempts + 1;
    setAttempts(newAttempts);

    if (guess === secret) {
      setMessage(' Chúc mừng! Bạn đã đoán đúng!');
      setWon(true);
      setGameOver(true);
    } else if (newAttempts >= maxAttempts) {
      setMessage(` Hết lượt! Số đúng là ${secret}.`);
      setGameOver(true);
    } else {
      setMessage(guess < secret ? ' Bạn đoán quá thấp!' : 'Bạn đoán quá cao!');
    }
    setGuess(null);
  };

  const resetGame = () => {
    setSecret(Math.floor(Math.random() * 100) + 1);
    setGuess(null);
    setAttempts(0);
    setMessage('');
    setGameOver(false);
    setWon(false);
  };

  return (
    <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '100vh', background: '#f0f2f5' }}>
      <Card style={{ width: 400, textAlign: 'center' }}>
        <Title level={3}> Đoán Số</Title>
        <Text type='secondary'>Đoán số từ 1-100 trong {maxAttempts} lượt</Text>
        
        <Progress percent={(attempts / maxAttempts) * 100} status={won ? 'success' : gameOver ? 'exception' : 'active'} style={{ margin: '16px 0' }} />
        
        {message && <Alert message={message} type={won ? 'success' : gameOver ? 'error' : 'info'} showIcon style={{ marginBottom: 16 }} />}
        
        <Space direction='vertical' size='middle' style={{ width: '100%' }}>
          <InputNumber 
            min={1} max={100} value={guess} onChange={setGuess} 
            placeholder='Nhập số...' style={{ width: '100%' }} size='large'
            disabled={gameOver}
          />
          <Space>
            <Button type='primary' onClick={handleGuess} disabled={gameOver}>Đoán</Button>
            <Button onClick={resetGame}>Chơi lại</Button>
          </Space>
        </Space>
        
        <Text style={{ marginTop: 16, display: 'block' }}>Lượt: {attempts}/{maxAttempts}</Text>
      </Card>
    </div>
  );
};

export default NumberGuessingGame;