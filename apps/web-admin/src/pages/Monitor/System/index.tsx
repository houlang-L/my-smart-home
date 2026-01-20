import React from 'react';

interface SystemMonitorProps {}

const SystemMonitor: React.FC<SystemMonitorProps> = () => {
  return (
    <div style={{ padding: '24px', background: '#f0f2f5', minHeight: '100%' }}>
      <div style={{ background: '#fff', padding: '24px', borderRadius: '8px' }}>
        <h1>页面名称: SystemMonitor</h1>
        <p>文件路径: src\pages\Monitor\System\index.tsx</p>
        <p>这里显示当前的菜单内容...</p>
      </div>
    </div>
  );
};

export default SystemMonitor;
