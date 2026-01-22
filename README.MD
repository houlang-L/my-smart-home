my-smart-home/
├── package.json                  # [总控] 包含 "dev:go", "dev:java" 等快捷脚本
├── pnpm-workspace.yaml           # [Monorepo] 定义 apps/* 和 services/home-api 为工作区
├── .gitignore                    # 统一忽略 target/, node_modules/, .env 等
├── README.md                     # 项目说明书
│
├── 📱 apps/                      # 【前端层】
│   ├── web-admin/                # [React + Umi4]
│   │   ├── src/
│   │   │   ├── pages/            # 页面: Dashboard, Login, DeviceList
│   │   │   ├── services/         # API请求: 调用 Node 层的接口
│   │   │   └── app.ts            # 全局配置
│   │   └── package.json
│   │
│   └── mobile-app/               # [Flutter]
│       ├── lib/
│       │   ├── screens/          # 页面: Home, Control
│       │   └── providers/        # 状态管理
│       └── pubspec.yaml
│
├── 🧠 services/                  # 【后端层 - 三驾马车】
│   │
│   ├── 🟢 home-api/              # [Node.js (NestJS)] -> 聚合 & 前台业务
│   │   ├── src/
│   │   │   ├── modules/          # 模块划分
│   │   │   │   ├── device/       # -> DeviceModule (负责调用 Go 服务)
│   │   │   │   ├── user/         # -> UserModule (负责调用 Java 服务)
│   │   │   │   └── automation/   # -> AutomationModule (本地自动化脚本)
│   │   │   ├── app.module.ts     # 根模块
│   │   │   └── main.ts           # 入口文件
│   │   └── package.json
│   │
│   ├── 🔵 iot-gateway/           # [Go (Gin)] -> 硬件网关
│   │   ├── config/               # 配置: 存放 HA Token, URL
│   │   ├── handlers/             # 路由处理: 处理 HTTP 请求
│   │   │   └── ha_handler.go     # "去请求 HA API 并返回结果"
│   │   ├── models/               # 数据模型
│   │   │   └── entity.go         # 定义 Device 结构体
│   │   ├── ha_client/            # 核心逻辑: 封装 HTTP Client
│   │   ├── main.go               # [入口] 启动 Gin Server
│   │   └── go.mod                # 依赖管理
│   │
│   └── 🔴 biz-service/           # [Java (Spring Boot)] -> 核心业务 & 登录
│       ├── src/main/
│       │   ├── java/com/mysmart/
│       │   │   ├── controller/   # Web层: 对外暴露接口
│       │   │   │   ├── AuthController.java    # 登录接口
│       │   │   │   └── ReportController.java  # 报表接口
│       │   │   ├── service/      # ★业务逻辑层★ (这里写复杂逻辑)
│       │   │   │   ├── impl/
│       │   │   │   ├── AuthService.java       # "校验密码、生成Token"
│       │   │   │   └── EnergyService.java     # "计算阶梯电价"
│       │   │   ├── mapper/       # DAO层: 操作数据库 (MyBatis-Plus)
│       │   │   │   └── UserMapper.java
│       │   │   ├── entity/       # 数据库实体类
│       │   │   │   └── User.java
│       │   │   ├── task/         # 定时任务
│       │   │   │   └── DailyJob.java          # "每天凌晨跑数据"
│       │   │   └── BizApplication.java        # [入口] 启动类
│       │   └── resources/
│       │       ├── application.yml            # 配置: 数据库密码、端口
│       │       └── mapper/       # XML SQL文件 (如果需要)
│       └── pom.xml               # Maven 依赖管理
│
├── 📦 packages/                  # 【共享层】
│   └── shared-types/             # [TypeScript]
│       ├── index.ts              # 导出所有类型
│       └── package.json
│
└── 🏗️ infra/                     # 【基建层】
    ├── docker-compose.yml        # 编排 MySQL, Redis, HA
    ├── mysql/
    │   └── init.sql              # 数据库初始化脚本 (建表语句)
    ├── mosquitto/
    │   └── mosquitto.conf        # MQTT配置
    └── home-assistant/           # HA 挂载目录