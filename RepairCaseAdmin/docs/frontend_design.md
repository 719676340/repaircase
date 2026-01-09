# 前端架构设计文档

## 1. 目录结构
src/
├── App.vue
├── main.js
├── assets/
│   ├── images/
│   └── styles/
│       ├── base.css
│       ├── variables.css
│       └── utilities.css
├── router/
│   └── index.js
├── stores/
│   ├── user.js
│   ├── repairCases.js
│   ├── machineModels.js
│   ├── productBrands.js
│   └── defectCategories.js
├── composables/
│   ├── useApi.js
│   ├── usePagination.js
│   ├── useSearchFilters.js
│   └── useFileUpload.js
├── views/
│   ├── Layout.vue
│   ├── Dashboard.vue
│   ├── Login.vue
│   ├── repair-cases/
│   │   ├── List.vue
│   │   ├── Detail.vue
│   │   ├── Create.vue
│   │   └── Edit.vue
│   ├── machine-models/
│   │   ├── List.vue
│   │   ├── Create.vue
│   │   └── Edit.vue
│   ├── product-brands/
│   │   ├── List.vue
│   │   ├── Create.vue
│   │   └── Edit.vue
│   ├── defect-categories/
│   │   ├── List.vue
│   │   ├── Create.vue
│   │   └── Edit.vue
│   ├── users/
│   │   ├── List.vue
│   │   ├── Create.vue
│   │   └── Edit.vue
│   └── data-import-export/
│       ├── Import.vue
│       └── Export.vue
└── components/
├── common/
│   ├── Header.vue
│   ├── Sidebar.vue
│   ├── Footer.vue
│   ├── LoadingSpinner.vue
│   ├── ErrorMessage.vue
│   └── ConfirmDialog.vue
├── forms/
│   ├── RepairCaseForm.vue
│   ├── MachineModelForm.vue
│   ├── ProductBrandForm.vue
│   ├── DefectCategoryForm.vue
│   └── UserForm.vue
├── tables/
│   ├── RepairCasesTable.vue
│   ├── MachineModelsTable.vue
│   ├── ProductBrandsTable.vue
│   ├── DefectCategoriesTable.vue
│   └── UsersTable.vue
├── search/
│   ├── RepairCaseSearch.vue
│   └── FiltersPanel.vue
├── images/
│   ├── ImageUploader.vue
│   ├── ImageViewer.vue
│   └── ImageGallery.vue
└── modals/
├── RepairCaseModal.vue
├── MachineModelModal.vue
├── ProductBrandModal.vue
├── DefectCategoryModal.vue
└── UserModal.vue



## 2. 核心页面及其子组件

### 2.1 登录页面 (Login.vue)
Login.vue (容器组件)
└── LoginForm.vue (哑组件)
### 2.2 仪表板页面 (Dashboard.vue)
Dashboard.vue (容器组件)
├── StatsCard.vue (哑组件)
├── RecentCases.vue (容器组件)
│   └── CaseItem.vue (哑组件)
└── QuickActions.vue (哑组件)

### 2.3 维修案例管理

#### 案例列表页 (repair-cases/List.vue)
ist.vue (容器组件)
├── RepairCaseSearch.vue (容器组件)
│   └── FiltersPanel.vue (哑组件)
├── RepairCasesTable.vue (容器组件)
│   ├── CaseTableRow.vue (哑组件)
│   └── TableActions.vue (哑组件)
├── Pagination.vue (哑组件)
└── BatchActions.vue (哑组件)

#### 案例详情页 (repair-cases/Detail.vue)
Detail.vue (容器组件)
├── CaseHeader.vue (哑组件)
├── CaseBasicInfo.vue (哑组件)
├── CaseDefectInfo.vue (哑组件)
├── ImageGallery.vue (容器组件)
│   └── ImageItem.vue (哑组件)
├── ModificationHistory.vue (容器组件)
│   └── HistoryItem.vue (哑组件)
└── ActionButtons.vue (哑组件)

#### 新增案例页 (repair-cases/Create.vue)
Create.vue (容器组件)
├── RepairCaseForm.vue (容器组件)
│   ├── BasicInfoSection.vue (哑组件)
│   ├── DefectInfoSection.vue (哑组件)
│   ├── ImageUploadSection.vue (容器组件)
│   │   └── ImageUploader.vue (哑组件)
│   └── SubmitButtons.vue (哑组件)
└── FormActions.vue (哑组件)

#### 编辑案例页 (repair-cases/Edit.vue)
Edit.vue (容器组件)
├── RepairCaseForm.vue (容器组件)
│   ├── BasicInfoSection.vue (哑组件)
│   ├── DefectInfoSection.vue (哑组件)
│   ├── ImageUploadSection.vue (容器组件)
│   │   └── ImageUploader.vue (哑组件)
│   └── SubmitButtons.vue (哑组件)
└── FormActions.vue (哑组件)

### 2.4 机台型号管理

#### 型号列表页 (machine-models/List.vue)
List.vue (容器组件)
├── MachineModelSearch.vue (哑组件)
├── MachineModelsTable.vue (容器组件)
│   ├── ModelTableRow.vue (哑组件)
│   └── TableActions.vue (哑组件)
└── CreateButton.vue (哑组件)

#### 新增型号页 (machine-models/Create.vue)
Create.vue (容器组件)
├── MachineModelForm.vue (容器组件)
│   ├── FormFields.vue (哑组件)
│   └── SubmitButtons.vue (哑组件)
└── FormActions.vue (哑组件)

#### 编辑型号页 (machine-models/Edit.vue)
Edit.vue (容器组件)
├── MachineModelForm.vue (容器组件)
│   ├── FormFields.vue (哑组件)
│   └── SubmitButtons.vue (哑组件)
└── FormActions.vue (哑组件)

### 2.5 产品牌号管理

#### 牌号列表页 (product-brands/List.vue)
List.vue (容器组件)
├── ProductBrandSearch.vue (哑组件)
├── ProductBrandsTable.vue (容器组件)
│   ├── BrandTableRow.vue (哑组件)
│   └── TableActions.vue (哑组件)
└── CreateButton.vue (哑组件)

### 2.6 缺陷特征管理

#### 特征列表页 (defect-categories/List.vue)
List.vue (容器组件)
├── DefectCategorySearch.vue (哑组件)
├── DefectCategoriesTable.vue (容器组件)
│   ├── CategoryTableRow.vue (哑组件)
│   └── TableActions.vue (哑组件)
└── CreateButton.vue (哑组件)

### 2.7 用户管理

#### 用户列表页 (users/List.vue)
List.vue (容器组件)
├── UserSearch.vue (哑组件)
├── UsersTable.vue (容器组件)
│   ├── UserTableRow.vue (哑组件)
│   └── TableActions.vue (哑组件)
└── CreateButton.vue (哑组件)


### 2.8 数据导入导出

#### 导入页面 (data-import-export/Import.vue)
Import.vue (容器组件)
├── FileUploader.vue (哑组件)
├── ImportSettings.vue (哑组件)
└── ImportResult.vue (容器组件)
└── ResultItem.vue (哑组件)

#### 导出页面 (data-import-export/Export.vue)
Export.vue (容器组件)
├── ExportSettings.vue (哑组件)
└── ExportActions.vue (哑组件)

## 3. 状态管理

### 3.1 应该放在 Pinia Store 中的数据

#### 用户状态 (stores/user.js)
- 当前登录用户信息
- 用户权限和角色
- 认证令牌

#### 维修案例状态 (stores/repairCases.js)
- 维修案例列表数据
- 分页信息
- 搜索过滤条件
- 当前选中的案例详情

#### 机台型号状态 (stores/machineModels.js)
- 所有机台型号列表
- 按类别分组的型号数据

#### 产品牌号状态 (stores/productBrands.js)
- 所有产品牌号列表

#### 缺陷特征状态 (stores/defectCategories.js)
- 所有缺陷特征列表
- 按机台种类分组的特征数据

### 3.2 应该放在组件内部 ref 中的数据

#### 表单数据
- 各个表单页面中的临时输入数据
- 表单验证状态

#### UI 状态
- 加载状态 (loading)
- 错误消息
- 对话框显示状态
- 图片预览状态

#### 本地计算数据
- 表格排序状态
- 本地搜索过滤结果
- 临时计算值

## 4. 可复用组合式函数 (Composables)

### 4.1 API 请求封装 (composables/useApi.js)
- 统一的 HTTP 请求封装
- 请求拦截和响应处理
- 错误处理机制

### 4.2 分页逻辑 (composables/usePagination.js)
- 分页状态管理
- 页面切换逻辑
- 分页信息计算

### 4.3 搜索过滤 (composables/useSearchFilters.js)
- 搜索条件管理
- 过滤逻辑实现
- 查询参数构建

### 4.4 文件上传 (composables/useFileUpload.js)
- 文件选择处理
- 上传进度跟踪
- 文件验证逻辑

## 5. 路由设计

### 5.1 主要路由
- `/login` - 登录页面
- `/dashboard` - 仪表板
- `/repair-cases` - 维修案例列表
- `/repair-cases/create` - 新增维修案例
- `/repair-cases/:id` - 维修案例详情
- `/repair-cases/:id/edit` - 编辑维修案例
- `/machine-models` - 机台型号管理
- `/product-brands` - 产品牌号管理
- `/defect-categories` - 缺陷特征管理
- `/users` - 用户管理
- `/data-import` - 数据导入
- `/data-export` - 数据导出

### 5.2 路由守卫
- 登录状态验证
- 权限控制
- 页面访问记录

## 6. 样式和主题

### 6.1 样式架构
- 使用 Tailwind CSS 作为基础样式框架
- 自定义 CSS 变量定义主题色
- 响应式设计适配不同屏幕尺寸

### 6.2 组件样式
- 统一的组件间距和布局规范
- 一致的颜色使用规范
- 可复用的工具类样式

## 7. 性能优化策略

### 7.1 数据缓存
- 合理使用 Pinia 持久化存储
- 避免重复请求相同数据
- 实现数据过期机制

### 7.2 组件懒加载
- 路由组件懒加载
- 大型组件按需加载
- 图片懒加载

### 7.3 虚拟滚动
- 大表格数据虚拟滚动
- 无限滚动加载
- 分页优化

## 8. 错误处理和用户体验

### 8.1 错误边界
- 全局错误捕获和处理
- 组件级错误边界
- API 错误统一处理

### 8.2 用户反馈
- 加载状态提示
- 操作成功/失败反馈
- 表单验证提示

### 8.3 无障碍访问
- 键盘导航支持
- 屏幕阅读器兼容
- 语义化 HTML 结构