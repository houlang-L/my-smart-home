import {
  BulbOutlined,
  CloudOutlined,
  FireOutlined,
  ThunderboltOutlined,
  RightOutlined,
  HomeOutlined
} from '@ant-design/icons';
import { PageContainer, ProCard, StatisticCard } from '@ant-design/pro-components';
import { Button, message, Space, Tag } from 'antd';
import React, { useState } from 'react';

const { Statistic } = StatisticCard;

// 模拟场景执行
const handleScene = (sceneName: string) => {
  message.loading(`正在执行场景：${sceneName}...`, 1);
  setTimeout(() => {
    message.success(`${sceneName} 执行完毕`);
  }, 1000);
};

const Analysis: React.FC = () => {
  // 模拟一些状态数据
  const [powerUsage, setPowerUsage] = useState(12.8);

  return (
    // PageContainer 会自动帮你生成面包屑和页面标题
    <PageContainer
      title="家庭中控概览"
      content="欢迎回到智能家庭控制中心，系统运行正常。"
      extra={[
        <Button key="1" type="primary" icon={<HomeOutlined />}>全局布防</Button>,
        <Button key="2">系统设置</Button>,
      ]}
    >
      {/* 第一行：核心环境数据 */}
      <ProCard gutter={16} ghost style={{ marginBottom: 24 }}>
        {/* 1. 温度卡片 */}
        <ProCard colSpan={6} layout="center" bordered>
          <StatisticCard
            statistic={{
              title: '室内温度',
              value: 26.5,
              suffix: '°C',
              icon: <FireOutlined style={{ color: '#ff4d4f', fontSize: '24px' }} />,
              description: <Statistic title="较昨日" value="+1.2" trend="up" />,
            }}
          />
        </ProCard>

        {/* 2. 湿度卡片 */}
        <ProCard colSpan={6} layout="center" bordered>
          <StatisticCard
            statistic={{
              title: '室内湿度',
              value: 45,
              suffix: '%',
              icon: <CloudOutlined style={{ color: '#40a9ff', fontSize: '24px' }} />,
              description: <Statistic title="较昨日" value="-5%" trend="down" />,
            }}
          />
        </ProCard>

        {/* 3. 在线设备 */}
        <ProCard colSpan={6} layout="center" bordered>
          <StatisticCard
            statistic={{
              title: '在线设备',
              value: 12,
              suffix: '/ 15',
              icon: <BulbOutlined style={{ color: '#faad14', fontSize: '24px' }} />,
              description: <Space><Tag color="success">网关在线</Tag></Space>,
            }}
          />
        </ProCard>

        {/* 4. 能耗监控 */}
        <ProCard colSpan={6} layout="center" bordered>
          <StatisticCard
            statistic={{
              title: '今日耗电',
              value: powerUsage,
              precision: 2,
              suffix: 'kWh',
              icon: <ThunderboltOutlined style={{ color: '#13c2c2', fontSize: '24px' }} />,
              description: <Statistic title="预计费用" value="¥ 8.5" />,
            }}
          />
        </ProCard>
      </ProCard>

      {/* 第二行：快捷场景控制 + 房间状态 */}
      <ProCard split="vertical" bordered headerBordered>
        
        {/* 左侧：快捷场景 */}
        <ProCard title="快捷场景" colSpan="50%">
          <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
            <Button 
              size="large" 
              type="primary" 
              style={{ background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', border: 'none' }}
              onClick={() => handleScene('回家模式')}
            >
              🏠 回家模式
            </Button>
            
            <Button 
              size="large" 
              style={{ background: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)', border: 'none', color: '#fff' }}
              onClick={() => handleScene('离家模式')}
            >
              🔒 离家模式
            </Button>

            <Button size="large" onClick={() => handleScene('观影模式')}>🎬 观影模式</Button>
            <Button size="large" onClick={() => handleScene('睡眠模式')}>🌙 睡眠模式</Button>
          </div>
          
          <div style={{ marginTop: 24 }}>
            <h4>系统公告</h4>
            <p style={{ color: '#888' }}>• [09:00] 客厅空调已自动关闭</p>
            <p style={{ color: '#888' }}>• [08:30] 扫地机器人完成清扫</p>
          </div>
        </ProCard>

        {/* 右侧：房间概览 (这里先模拟列表) */}
        <ProCard title="房间状态概览">
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', padding: '12px', background: '#f5f5f5', borderRadius: '8px' }}>
              <span>🛋️ 客厅</span>
              <span style={{ color: '#52c41a' }}>2 设备运行中 <RightOutlined /></span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', padding: '12px', background: '#f5f5f5', borderRadius: '8px' }}>
              <span>🛏️ 主卧</span>
              <span style={{ color: '#888' }}>所有设备休眠 <RightOutlined /></span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', padding: '12px', background: '#f5f5f5', borderRadius: '8px' }}>
              <span>🍳 厨房</span>
              <span style={{ color: '#faad14' }}>冰箱运行正常 <RightOutlined /></span>
            </div>
          </div>
        </ProCard>
      </ProCard>
    </PageContainer>
  );
};

export default Analysis;