import React from 'react';

interface LoginProps {}

const Login: React.FC<LoginProps> = () => {
  return (
    <div style={{ padding: '24px', background: '#f0f2f5', minHeight: '100%' }}>
      <div style={{ background: '#fff', padding: '24px', borderRadius: '8px' }}>
        <h1>页面名称: Login</h1>
        <p>文件路径: src\pages\User\Login\index.tsx</p>
        <p>这里显示当前的菜单内容...</p>
      </div>
    </div>
  );
};

export default Login;
