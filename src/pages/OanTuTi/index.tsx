import React, { useState } from 'react';
import { Button, Card, Space, Tag, List, message, Typography } from 'antd';

const { Text } = Typography;

type Choice = 'kéo' | 'búa' | 'bao';
type Result = 'thắng' | 'thua' | 'hòa';

const OanTuTi: React.FC = () => {
  const [history, setHistory] = useState<Array<{ player: Choice; computer: Choice; result: Result }>>([]);
  const [currentPlayerChoice, setCurrentPlayerChoice] = useState<Choice | null>(null);
  const [currentComputerChoice, setCurrentComputerChoice] = useState<Choice | null>(null);
  const [currentResult, setCurrentResult] = useState<Result | null>(null);

  const play = (playerChoice: Choice) => {
    const choices: Choice[] = ['kéo', 'búa', 'bao'];
    const computerChoice = choices[Math.floor(Math.random() * 3)];
    
    let result: Result = 'hòa';
    if (playerChoice !== computerChoice) {
      if (
        (playerChoice === 'kéo' && computerChoice === 'bao') ||
        (playerChoice === 'búa' && computerChoice === 'kéo') ||
        (playerChoice === 'bao' && computerChoice === 'búa')
      ) {
        result = 'thắng';
      } else {
        result = 'thua';
      }
    }
    
    // Cập nhật lựa chọn và kết quả hiện tại
    setCurrentPlayerChoice(playerChoice);
    setCurrentComputerChoice(computerChoice);
    setCurrentResult(result);
    
    setHistory([{ player: playerChoice, computer: computerChoice, result }, ...history].slice(0, 10));
    message.success(`Bạn ${result}!`);
  };

  const getResultColor = (result: Result | null) => {
    if (result === 'thắng') return 'green';
    if (result === 'thua') return 'red';
    if (result === 'hòa') return 'orange';
    return 'default';
  };

  const getResultText = (result: Result | null) => {
    if (result === 'thắng') return 'Bạn thắng! ';
    if (result === 'thua') return 'Bạn thua! ';
    if (result === 'hòa') return 'Hòa! ';
    return 'Chưa có kết quả';
  };

  return (
    <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '100vh', background: '#f0f2f5' }}>
      <Card style={{ width: 500, textAlign: 'center' }}>
        <h2> Oẳn Tù Tì  </h2>
        
        <Space size='large' style={{ margin: '20px 0' }}>
          <Button size='large' onClick={() => play('kéo')} > Kéo</Button>
          <Button size='large' onClick={() => play('búa')} >Búa</Button>
          <Button size='large' onClick={() => play('bao')} >Bao</Button>
        </Space>

      
        <Card style={{ margin: '20px 0', background: '#fafafa' }}>
          <Space direction="vertical" size="middle" style={{ width: '100%' }}>
            <div>
              <Text strong>Bạn chọn: </Text>
              <Tag color="blue" style={{ fontSize: '16px', padding: '4px 12px' }}>
                {currentPlayerChoice ? (currentPlayerChoice === 'kéo' ? ' ' : currentPlayerChoice === 'búa' ? ' ' : '') + currentPlayerChoice : 'Chưa chọn'}
              </Tag>
            </div>
            
            <div>
              <Text strong>Máy chọn: </Text>
              <Tag color="purple" style={{ fontSize: '16px', padding: '4px 12px' }}>
                {currentComputerChoice ? (currentComputerChoice === 'kéo' ? ' ' : currentComputerChoice === 'búa' ? '' : '') + currentComputerChoice : 'Chưa chọn'}
              </Tag>
            </div>
            
            <div>
              <Text strong>Kết quả: </Text>
              <Tag color={getResultColor(currentResult)} style={{ fontSize: '16px', padding: '4px 12px' }}>
                {getResultText(currentResult)}
              </Tag>
            </div>
          </Space>
        </Card>

        <h4>Lịch sử 10 ván gần nhất:</h4>
        <List
          dataSource={history}
          renderItem={(item, index) => (
            <List.Item>
              <Tag color={item.result === 'thắng' ? 'green' : item.result === 'thua' ? 'red' : 'orange'} style={{ width: '100%', textAlign: 'left' }}>
                {index + 1}. Bạn: {item.player === 'kéo' ? '' : item.player === 'búa' ? '' : ''} {item.player} | 
                Máy: {item.computer === 'kéo' ? '' : item.computer === 'búa' ? '' : ''} {item.computer} | 
                Kết quả: {item.result === 'thắng' ? '' : item.result === 'thua' ? '' : ''} {item.result}
              </Tag>
            </List.Item>
          )}
        />
      </Card>
    </div>
  );
};

export default OanTuTi;