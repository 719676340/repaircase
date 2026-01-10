# RepairCase 项目文档
# test2
## 项目简介

RepairCase 是一个基于 Vue 3 + Koa 2 构建的产品缺陷与维修案例管理系统，主要用于管理和展示产品缺陷与对应的维修案例信息。项目采用前后端分离架构，包含三个主要子项目：

### 核心技术栈

| 项目类型 | 核心技术 | 依赖包 |
|---------|---------|--------|
| 前端应用 | Vue 3 | vue, vue-router, pinia |
| 前端应用 | UI 框架 | element-plus, tailwindcss |
| 前端应用 | 3D 渲染 | three.js |
| 前端应用 | 构建工具 | vite |
| 后端服务 | Web 框架 | koa |
| 后端服务 | 数据库 | sqlite3 |
| 后端服务 | 文件上传 | @koa/multer |
| 后端服务 | 路由管理 | koa-router |

### 项目功能

RepairCase 是一个产品缺陷记录与维修方法管理系统，主要功能包括：

- 产品缺陷信息记录与管理
- 维修方法与解决方案记录
- 3D 模型展示与缺陷位置标记
- 案例搜索与多维度筛选
- 维修案例图片管理（缺陷图片与维修过程图片）
- 案例评论与互动功能
- 案例修改记录追踪
- 产品部件与缺陷名称联动选择
- 管理系统对数据库数据的统一管理

## 环境要求

- **Node.js**：推荐使用 v16.x 或 v18.x 版本
- **npm**：v8.x 或更高版本

## 快速开始

### 1. 克隆项目

```bash
git clone <repository-url>
cd RepairCase
```

### 2. 安装依赖

#### 前端应用 (RepairCase)

```bash
cd RepairCase
npm install
```

#### 后端服务 (RepairCaseServer)

```bash
cd RepairCaseServer
npm install
```

#### 管理端应用 (RepairCaseAdmin)

```bash
cd RepairCaseAdmin
npm install
```

### 3. 启动项目

#### 前端应用

```bash
cd RepairCase
npm run dev
```

访问地址：http://localhost:5173

#### 后端服务

```bash
cd RepairCaseServer
npm run dev
```

服务地址：http://localhost:3000

#### 管理端应用

```bash
cd RepairCaseAdmin
npm run dev
```

访问地址：http://localhost:5174

## 目录结构说明

### 项目根目录

```
RepairCase/
├── RepairCase/             # 前端应用主目录
├── RepairCaseAdmin/        # 管理端应用目录
├── RepairCaseServer/       # 后端服务目录
├── docs/                   # 项目文档目录
└── README.md               # 项目根目录说明文档
```

### 前端应用目录 (RepairCase)

```
RepairCase/
├── public/                 # 静态资源目录
├── src/                    # 源代码目录
│   ├── api/                # API 请求封装
│   ├── assets/             # 静态资源（CSS、图片等）
│   ├── components/         # Vue 组件
│   ├── router/             # 路由配置
│   ├── stores/             # Pinia 状态管理
│   ├── views/              # 页面组件
│   ├── App.vue             # 根组件
│   └── main.js             # 入口文件
├── 前端原型/               # 前端原型设计
├── .gitignore              # Git 忽略配置
├── index.html              # HTML 模板
├── package.json            # 项目配置和依赖
├── vite.config.js          # Vite 配置
└── README.md               # 前端项目说明
```

### 后端服务目录 (RepairCaseServer)

```
RepairCaseServer/
├── bin/                    # 启动脚本
│   └── www                 # 服务入口文件
├── config/                 # 配置文件
│   └── db.js               # 数据库配置
├── public/                 # 静态资源目录
├── routes/                 # 路由定义
│   ├── index.js            # 主路由
│   └── users.js            # 用户相关路由
├── views/                  # 视图模板
├── app.js                  # Koa 应用实例
├── database.sqlite         # SQLite 数据库文件
├── package.json            # 项目配置和依赖
└── README.md               # 后端项目说明
```

### 管理端应用目录 (RepairCaseAdmin)

```
RepairCaseAdmin/
├── public/                 # 静态资源目录
├── src/                    # 源代码目录
│   ├── assets/             # 静态资源
│   ├── components/         # Vue 组件
│   ├── router/             # 路由配置
│   ├── stores/             # Pinia 状态管理
│   ├── views/              # 页面组件
│   ├── App.vue             # 根组件
│   └── main.js             # 入口文件
├── docs/                   # 管理端文档
├── .gitignore              # Git 忽略配置
├── index.html              # HTML 模板
├── package.json            # 项目配置和依赖
└── vite.config.js          # Vite 配置
```

## 脚本说明

### 前端应用脚本 (RepairCase/package.json)

| 命令 | 说明 |
|------|------|
| `npm run dev` | 启动开发服务器，监听文件变化并热更新 |
| `npm run build` | 构建生产版本，生成优化后的静态资源 |
| `npm run preview` | 预览生产构建的静态资源 |

### 后端服务脚本 (RepairCaseServer/package.json)

| 命令 | 说明 |
|------|------|
| `npm start` | 使用 Node.js 直接启动服务（生产环境） |
| `npm run dev` | 使用 nodemon 启动服务，支持热重载（开发环境） |
| `npm run prd` | 使用 pm2 启动服务（生产环境，需要全局安装 pm2） |
| `npm test` | 运行测试脚本（当前未实现） |

### 管理端应用脚本 (RepairCaseAdmin/package.json)

| 命令 | 说明 |
|------|------|
| `npm run dev` | 启动管理端开发服务器 |
| `npm run build` | 构建管理端生产版本 |
| `npm run preview` | 预览管理端生产构建 |

## 数据库说明

后端服务使用 SQLite 数据库，数据库文件为 `RepairCaseServer/database.sqlite`。主要包含以下表：

- `users`：存储用户账号和角色信息（admin、super_admin、user）
- `machine_models`：存储机台型号信息（卷接型号和包装型号）
- `repair_cases`：存储维修案例主表信息，包括产品缺陷、故障原因、解决方法、预防措施等
- `position_markers`：存储位置标记信息，用于标记烟包六面体坐标（3D/2D坐标）
- `defect_images`：存储产品缺陷图片，支持主图标记和位置标记关联
- `repair_images`：存储维修过程和结果的图片，包含维修步骤描述
- `case_comments`：存储案例评论信息，支持用户互动
- `comment_images`：存储评论中的附加图片
- `case_modifications`：存储案例修改历史记录，记录字段变更
- `defect_categories`：存储产品缺陷特征信息，按机台种类、产品部件、缺陷名称分类
- `product_brands`：存储产品牌号信息，用于前端下拉选择

## API 接口

后端 API 接口主要提供以下功能：

- 用户认证与授权（admin、super_admin、user 三种角色）
- 维修案例的 CRUD 操作（创建、查询、更新、删除）
- 机台型号管理（卷接型号和包装型号）
- 产品牌号管理
- 产品缺陷特征查询（按机台种类、产品部件分类）
- 位置标记管理（3D/2D 坐标标记）
- 缺陷图片上传与管理（支持主图标记）
- 维修过程图片上传与管理
- 案例评论与互动功能
- 案例修改记录查询
- 文件上传与下载

详细 API 文档请查看 `RepairCaseAdmin/docs/` 目录下的接口文档。

## 开发规范

### 前端开发规范

- 使用 Vue 3 Composition API
- 组件命名采用 PascalCase 格式
- 路由使用 RESTful 风格
- 状态管理使用 Pinia
- 样式使用 Tailwind CSS 或 Element Plus

### 后端开发规范

- 使用 Koa 2 中间件架构
- 路由定义清晰，按功能模块划分
- 数据库操作使用参数化查询
- 错误处理统一
- 日志记录完整

## 部署说明

### 前端部署

1. 构建生产版本：

```bash
npm run build
```

2. 将 `dist` 目录下的文件部署到 Nginx 或其他静态文件服务器。

### 后端部署

1. 安装依赖：

```bash
npm install
```

2. 启动服务：

```bash
# 使用 pm2 启动（推荐）
npm run prd

# 或使用 Node.js 直接启动
npm start
```

3. 配置 Nginx 反向代理，将请求转发到后端服务。

## 常见问题

### 1. 前端无法连接后端服务

- 检查后端服务是否正常运行
- 检查前端 API 配置中的 baseURL 是否正确
- 检查 CORS 配置是否允许前端域名访问

### 2. 3D 模型无法正常显示

- 检查 Three.js 版本是否兼容
- 检查模型文件路径是否正确
- 检查浏览器是否支持 WebGL

### 3. 数据库连接失败

- 检查 sqlite3 依赖是否正确安装
- 检查数据库文件权限是否正确
- 检查数据库配置是否正确

## 联系方式

如有问题或建议，请联系项目负责人或提交 Issue。

## 版权信息

© 2024 RepairCase 项目团队。保留所有权利。
