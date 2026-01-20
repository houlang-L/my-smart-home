import { LockOutlined, SlackOutlined, UserOutlined } from '@ant-design/icons';
import { LoginForm, ProFormCheckbox, ProFormText } from '@ant-design/pro-components';
import { history, useModel } from '@umijs/max';
import { Tabs, message } from 'antd';
import React, { useState } from 'react';

// 🌟 标准做法：引入 Less 文件作为 styles 对象
// Umi 会自动把 .container 编译成 .container___HashString
import styles from './index.module.less';;

// (Service 代码保持不变)
const loginService = async (body: any) => {
  await new Promise((resolve) => setTimeout(resolve, 800));
  return { status: 'ok', token: 'mock-token-' + new Date().getTime() };
};

const Login: React.FC = () => {
  const [type, setType] = useState<string>('account');
  const { setInitialState } = useModel('@@initialState');

  const handleSubmit = async (values: any) => {
    try {
      const msg = await loginService({ ...values, type });
      if (msg.status === 'ok') {
        message.success('身份验证通过');
        localStorage.setItem('token', msg.token);
        await setInitialState((s) => ({
          ...s,
          currentUser: { name: values.username || 'Admin', avatar: '', access: 'admin' },
        }));
        const urlParams = new URL(window.location.href).searchParams;
        history.push(urlParams.get('redirect') || '/');
      }
    } catch (error) {
      message.error('登录失败');
    }
  };

  return (
    // 🌟 引用方式变了：使用 styles.container
    <div className={styles.container}>
      <div className={styles.glassCard}>
        
        <div className={styles.header}>
          <SlackOutlined style={{ fontSize: '48px', color: '#60efff' }} />
          <div className={styles.title}>SMART HOME</div>
        </div>

        <LoginForm
          logo={null}
          title={null}
          subTitle={null}
          initialValues={{ autoLogin: true, username: 'admin', password: '123' }}
          // 这里为了方便还是用了行内样式去掉了默认背景，这是 AntD 组件特有的配置，可以保留
          style={{ background: 'transparent', padding: 0 }}
          containerStyle={{ background: 'transparent', width: '100%', padding: 0 }}
          
          onFinish={async (values) => { await handleSubmit(values); }}
          
          submitter={{
            render: (props) => {
              return (
                <button
                  type="button"
                  key="submit"
                  // 🌟 核心：这里引用了 Less 里定义的 .loginBtnTech
                  // 编译后，这会变成类似 class="loginBtnTech___a8c7f"
                  className={styles.loginBtnTech}
                  
                  // 简单的布局样式（宽度高度）写在行内也没问题，
                  // 但为了极致标准，也可以移到 Less 里
                  style={{ width: '100%', height: '50px', marginTop: '20px' }}
                  onClick={() => props.form?.submit?.()}
                >
                  登  录
                </button>
              );
            },
          }}
        >
          <Tabs
            activeKey={type}
            onChange={setType}
            centered
            items={[{ key: 'account', label: '账号登录' }]}
            // 样式太细碎时，也可以直接用 style，不必强求全部进 Less，看团队规范
            tabBarStyle={{ marginBottom: 24, borderBottom: '1px solid rgba(255,255,255,0.1)' }}
          />

          <ProFormText
            name="username"
            fieldProps={{
              size: 'large',
              prefix: <UserOutlined style={{ color: 'rgba(255,255,255,0.7)' }} />,
              style: { 
                background: 'rgba(0,0,0,0.2)', 
                border: '1px solid rgba(255,255,255,0.1)',
                color: '#fff',
                borderRadius: '6px'
              },
              placeholder: 'admin'
            }}
            rules={[{ required: true, message: '请输入用户名!' }]}
          />

          <ProFormText.Password
            name="password"
            fieldProps={{
              size: 'large',
              prefix: <LockOutlined style={{ color: 'rgba(255,255,255,0.7)' }} />,
              style: { 
                background: 'rgba(0,0,0,0.2)', 
                border: '1px solid rgba(255,255,255,0.1)',
                color: '#fff',
                borderRadius: '6px'
              },
              placeholder: '123'
            }}
            rules={[{ required: true, message: '请输入密码！' }]}
          />

          <div style={{ marginBottom: 24, display: 'flex', justifyContent: 'space-between' }}>
            <ProFormCheckbox noStyle name="autoLogin">
              <span style={{color: 'rgba(255,255,255,0.6)'}}>记住我</span>
            </ProFormCheckbox>
            <a style={{ color: '#60efff' }}>忘记密码？</a>
          </div>
        </LoginForm>
      </div>
    </div>
  );
};

export default Login;