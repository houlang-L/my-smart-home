# Ant Design Pro

This project is initialized with [Ant Design Pro](https://pro.ant.design). Follow is the quick guide for how to use.

## Environment Prepare

Install `node_modules`:

```bash
npm install
```

or

```bash
yarn
```

## Provided Scripts

Ant Design Pro provides some useful script to help you quick start and build with web project, code style check and test.

Scripts provided in `package.json`. It's safe to modify or add additional script:

### Start project

```bash
npm start
```

### Build project

```bash
npm run build
```

### Check code style

```bash
npm run lint
```

You can also use script to auto fix some lint error:

```bash
npm run lint:fix
```

### Test code

```bash
npm test
```

## More

You can view full document on our [official website](https://pro.ant.design). And welcome any feedback in our [github](https://github.com/ant-design/ant-design-pro).

src/
├── components/ # 全局公共组件 (如：头部导航、通用图表封装)
├── layouts/ # 全局布局 (BasicLayout, UserLayout)
├── models/ # 全局状态 (Pinia Store 对应物)
│ ├── global.ts # 全局设置 (主题、语言)
│ └── user.ts # 用户信息
├── services/ # API 接口层 (按模块划分)
│ ├── device.ts
│ └── automation.ts
├── pages/ # 页面视图 (核心区域)
│ ├── Dashboard/ # 1. 仪表盘模块
│ │ ├── Analysis/ # - 数据概览 (图表)
│ │ └── Workbench/ # - 工作台 (低代码自定义页)
│ ├── Device/ # 2. 设备管理模块
│ │ ├── List/ # - 设备列表 (ProTable)
│ │ └── Category/ # - 设备品类/产品库
│ ├── Automation/ # 3. 智能自动化模块
│ │ ├── SceneList/ # - 场景列表
│ │ └── FlowEditor/ # - 流程编排器 (画布核心)
│ ├── Monitor/ # 4. 监控与日志
│ │ ├── Logs/ # - 操作日志
│ │ └── System/ # - 硬件状态监控
│ ├── System/ # 5. 系统设置
│ │ └── User/ # - 用户管理
│ └── User/ # 登录注册页
│ └── Login/
└── utils/ # 工具库
