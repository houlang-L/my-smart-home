my-smart-home/
├── package.json # [脚本总控] 启动所有服务
├── pnpm-workspace.yaml # [JS 依赖] 管理 Web 和 Node 服务
├── apps/ # [前端应用层] 直接面向用户
│ ├── web-admin/ # -> React (Umi4) 后台
│ └── mobile-app/ # -> Flutter (Dart) 手机端
├── services/ # [后端服务层] 你的学习核心区
│ ├── home-api/ # -> NestJS (Node) [阶段 2: 核心网关]
│ ├── data-center/ # -> Spring Boot (Java) [阶段 3: 数据分析]
│ └── smart-guard/ # -> Go + MQTT [阶段 4: 离家安防]
├── packages/ # [共享代码层] (高阶用法)
│ └── shared-types/ # -> TS 类型定义 (让 React 和 NestJS 共享接口定义)
└── infra/ # [基础设施层]
├── docker-compose.yml # -> 统一编排 HA, MySQL, MQTT
├── home-assistant/ # -> HA 配置
├── mysql/ # -> [阶段 3] 数据库初始化脚本
└── mosquitto/ # -> [阶段 4] MQTT 配置
