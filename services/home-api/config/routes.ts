/**
 * @name umi 的路由配置
 * @description 智能家居系统 - 完整路由结构
 * @doc https://umijs.org/docs/guides/routes
 */
export default [
  // 1. 用户/登录模块 (不需要侧边栏 Layout)
  {
    path: '/user',
    layout: false,
    routes: [
      {
        name: 'login',
        path: '/user/login',
        component: './User/Login',
      },
    ],
  },

  // 2. 根路径重定向 -> 默认跳到仪表盘
  {
    path: '/',
    redirect: '/dashboard/analysis',
  },

  // 3. 仪表盘 (Dashboard)
  {
    path: '/dashboard',
    name: '中控台', // 注意：如果没有在 locales 配置对应 key，页面会直接显示这个字符串
    icon: 'dashboard',
    routes: [
      {
        path: '/dashboard/analysis',
        name: '家庭概览',
        component: './Dashboard/Analysis',
      },
      {
        path: '/dashboard/workbench',
        name: '自定义面板', // 低代码展示页
        component: './Dashboard/Workbench',
      },
    ],
  },

  // 4. 设备管理 (Device)
  {
    path: '/device',
    name: '设备管理',
    icon: 'hdd', // 也就是 Hard Disk Drive 图标，很像服务器/设备
    routes: [
      {
        path: '/device/list',
        name: '设备列表',
        component: './Device/List',
      },
      {
        path: '/device/category',
        name: '产品品类',
        component: './Device/Category',
      },
    ],
  },

  // 5. 智能自动化 (Automation) - 核心亮点模块
  {
    path: '/automation',
    name: '智能场景',
    icon: 'deploymentUnit', // 类似流程图节点的图标
    routes: [
      {
        path: '/automation/scene',
        name: '场景列表',
        component: './Automation/SceneList',
      },
      {
        // 动态路由：:id 代表场景 ID
        path: '/automation/editor/:id',
        name: '流程编排',
        component: './Automation/FlowEditor',
        // 关键配置：在菜单中隐藏，因为这是通过点击列表进入的详情页
        hideInMenu: true,
      },
    ],
  },

  // 6. 系统监控 (Monitor)
  {
    path: '/monitor',
    name: '系统监控',
    icon: 'fund', // 类似股票/监控走势图的图标
    routes: [
      {
        path: '/monitor/logs',
        name: '操作日志',
        component: './Monitor/Logs',
      },
      {
        path: '/monitor/system',
        name: '硬件状态',
        component: './Monitor/System',
      },
    ],
  },

  // 7. 系统设置 (System)
  {
    path: '/system',
    name: '系统设置',
    icon: 'setting',
    routes: [
      {
        path: '/system/users',
        name: '用户管理',
        component: './System/User',
      },
    ],
  },

  // 8. 404 处理
  {
    path: '*',
    layout: false,
    component: './404',
  },
];