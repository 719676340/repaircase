# 维修案例后台管理系统 - 前端架构设计文档

## 1. 技术栈

- **框架**: Vue 3 (Composition API + `<script setup>`)
- **构建工具**: Vite
- **UI组件库**: Element Plus (按需引入)
- **状态管理**: Pinia
- **路由**: Vue Router 4
- **网络请求**: Axios
- **CSS框架**: Tailwind CSS
- **图标库**: Element Plus Icons

---

## 2. 项目目录结构

```
src/
├── api/                      # API接口定义
│   ├── index.js              # Axios实例配置
│   ├── auth.js               # 认证相关接口
│   ├── machine-models.js     # 机台型号接口
│   ├── product-brands.js     # 产品牌号接口
│   ├── defect-categories.js  # 缺陷特征接口
│   ├── repair-cases.js       # 维修案例接口
│   ├── defect-images.js      # 缺陷图片接口
│   ├── modifications.js      # 修改记录接口
│   ├── batch.js             # 批量操作接口
│   └── statistics.js        # 数据统计接口
│
├── assets/                   # 静态资源
│   ├── images/              # 图片资源
│   └── styles/              # 全局样式
│       ├── tailwind.css     # Tailwind CSS配置
│       └── variables.css    # CSS变量
│
├── components/               # 公共组件
│   ├── common/             # 通用组件
│   │   ├── PageHeader.vue  # 页面头部
│   │   ├── SearchBar.vue   # 搜索栏
│   │   ├── DataTable.vue   # 数据表格
│   │   ├── Pagination.vue  # 分页器
│   │   ├── ConfirmDialog.vue # 确认对话框
│   │   └── ImagePreview.vue # 图片预览
│   │
│   └── business/           # 业务组件
│       ├── CaseDetail.vue  # 案例详情
│       ├── CaseForm.vue    # 案例表单
│       ├── ImageUpload.vue # 图片上传
│       └── ChartCard.vue   # 图表卡片
│
├── composables/             # 组合式函数
│   ├── useTable.js        # 表格逻辑复用
│   ├── useForm.js         # 表单逻辑复用
│   ├── useDialog.js       # 弹窗逻辑复用
│   ├── useUpload.js       # 上传逻辑复用
│   ├── useBatch.js        # 批量操作逻辑复用
│   └── useChart.js       # 图表逻辑复用
│
├── layouts/                # 布局组件
│   ├── MainLayout.vue     # 主布局（侧边栏+顶部导航+内容区）
│   └── AuthLayout.vue     # 认证布局（登录页）
│
├── router/                 # 路由配置
│   ├── index.js           # 路由主文件
│   └── routes.js         # 路由定义
│
├── stores/                 # Pinia状态管理
│   ├── index.js           # Store入口
│   ├── auth.js            # 认证状态
│   ├── app.js             # 应用全局状态
│   └── cache.js           # 数据缓存状态
│
├── utils/                  # 工具函数
│   ├── request.js         # Axios请求封装
│   ├── auth.js            # Token管理
│   ├── validate.js        # 表单验证
│   ├── format.js          # 数据格式化
│   ├── download.js        # 文件下载
│   └── constants.js      # 常量定义
│
├── views/                  # 页面组件
│   ├── Login.vue          # 登录页
│   │
│   ├── Dashboard/         # 数据看板
│   │   └── index.vue      # 看板首页
│   │
│   ├── MachineModels/      # 机台型号管理
│   │   └── index.vue
│   │
│   ├── ProductBrands/      # 产品牌号管理
│   │   └── index.vue
│   │
│   ├── DefectCategories/   # 缺陷特征管理
│   │   └── index.vue
│   │
│   ├── RepairCases/        # 维修案例管理
│   │   └── index.vue
│   │
│   ├── DefectImages/       # 缺陷图片管理
│   │   └── index.vue
│   │
│   └── Modifications/      # 修改记录管理
│       └── index.vue
│
├── App.vue                # 根组件
└── main.js                # 应用入口
```

---

## 3. 页面编写原则

### 3.1 简洁性原则

**页面文件应该尽可能简洁**，只在以下情况下才划分成组件：

1. **重复使用的UI元素**：如搜索栏、数据表格、分页器等
2. **复杂的业务逻辑**：如案例详情、案例表单等
3. **独立的交互模块**：如图片上传、图表展示等

**示例：机台型号管理页面**

```vue
<template>
  <div class="machine-models-page">
    <!-- 页面头部：标题和操作按钮 -->
    <PageHeader 
      title="机台型号管理" 
      @add="handleAdd"
    />

    <!-- 搜索栏：按分类和型号搜索 -->
    <SearchBar 
      :fields="searchFields"
      @search="handleSearch"
      @reset="handleReset"
    />

    <!-- 数据表格：展示机台型号列表 -->
    <DataTable
      :columns="tableColumns"
      :data="tableData"
      :loading="loading"
      :selection="true"
      @edit="handleEdit"
      @delete="handleDelete"
      @selection-change="handleSelectionChange"
    />

    <!-- 分页器 -->
    <Pagination
      v-model:page="pagination.page"
      v-model:page-size="pagination.pageSize"
      :total="pagination.total"
      @change="handlePageChange"
    />

    <!-- 新增/编辑弹窗 -->
    <el-dialog
      v-model="dialogVisible"
      :title="dialogTitle"
      width="500px"
    >
      <el-form
        ref="formRef"
        :model="formData"
        :rules="formRules"
        label-width="100px"
      >
        <el-form-item label="机台种类" prop="category">
          <el-select v-model="formData.category" placeholder="请选择">
            <el-option label="卷接" value="卷接" />
            <el-option label="包装" value="包装" />
          </el-select>
        </el-form-item>
        <el-form-item label="机型号" prop="model_name">
          <el-input v-model="formData.model_name" placeholder="请输入机型号" />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="dialogVisible = false">取消</el-button>
        <el-button type="primary" @click="handleSubmit">确定</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup>
import { ref, reactive, onMounted } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import { getMachineModels, addMachineModel, updateMachineModel, deleteMachineModel } from '@/api/machine-models'
import PageHeader from '@/components/common/PageHeader.vue'
import SearchBar from '@/components/common/SearchBar.vue'
import DataTable from '@/components/common/DataTable.vue'
import Pagination from '@/components/common/Pagination.vue'

// 表格数据
const tableData = ref([])
const loading = ref(false)

// 分页
const pagination = reactive({
  page: 1,
  pageSize: 10,
  total: 0
})

// 搜索字段配置
const searchFields = [
  {
    prop: 'category',
    label: '机台种类',
    type: 'select',
    options: [
      { label: '卷接', value: '卷接' },
      { label: '包装', value: '包装' }
    ]
  },
  {
    prop: 'model_name',
    label: '机型号',
    type: 'input'
  }
]

// 表格列配置
const tableColumns = [
  { prop: 'model_id', label: 'ID', width: 80 },
  { prop: 'category', label: '机台种类', width: 120 },
  { prop: 'model_name', label: '机型号', width: 200 }
]

// 弹窗
const dialogVisible = ref(false)
const dialogTitle = ref('新增机台型号')
const formRef = ref(null)
const formData = reactive({
  category: '',
  model_name: ''
})

// 表单验证规则
const formRules = {
  category: [{ required: true, message: '请选择机台种类', trigger: 'change' }],
  model_name: [{ required: true, message: '请输入机型号', trigger: 'blur' }]
}

// 选中的行
const selectedRows = ref([])

// 加载数据
const loadData = async () => {
  loading.value = true
  try {
    const res = await getMachineModels()
    tableData.value = res.data
    pagination.total = res.data.length
  } catch (error) {
    ElMessage.error('加载数据失败')
  } finally {
    loading.value = false
  }
}

// 搜索
const handleSearch = (params) => {
  console.log('搜索参数:', params)
  loadData()
}

// 重置
const handleReset = () => {
  loadData()
}

// 新增
const handleAdd = () => {
  dialogTitle.value = '新增机台型号'
  Object.assign(formData, { category: '', model_name: '' })
  dialogVisible.value = true
}

// 编辑
const handleEdit = (row) => {
  dialogTitle.value = '编辑机台型号'
  Object.assign(formData, row)
  dialogVisible.value = true
}

// 删除
const handleDelete = async (row) => {
  try {
    await ElMessageBox.confirm('确定要删除该机台型号吗？', '提示', {
      type: 'warning'
    })
    await deleteMachineModel(row.model_id)
    ElMessage.success('删除成功')
    loadData()
  } catch (error) {
    if (error !== 'cancel') {
      ElMessage.error('删除失败')
    }
  }
}

// 提交表单
const handleSubmit = async () => {
  try {
    await formRef.value.validate()
    if (formData.model_id) {
      await updateMachineModel(formData.model_id, formData)
      ElMessage.success('更新成功')
    } else {
      await addMachineModel(formData)
      ElMessage.success('添加成功')
    }
    dialogVisible.value = false
    loadData()
  } catch (error) {
    if (error !== false) {
      ElMessage.error('操作失败')
    }
  }
}

// 选择变化
const handleSelectionChange = (selection) => {
  selectedRows.value = selection
}

// 分页变化
const handlePageChange = () => {
  loadData()
}

onMounted(() => {
  loadData()
})
</script>

<style scoped>
.machine-models-page {
  padding: 20px;
}
</style>
```

### 3.2 注释规范

**必须添加注释的地方**：

1. **文件顶部**：说明页面/组件的用途
2. **复杂逻辑**：解释算法或业务逻辑
3. **关键函数**：说明函数的作用和参数
4. **数据结构**：说明复杂数据的用途

**示例**：

```vue
<script setup>
/**
 * 机台型号管理页面
 * 功能：机台型号的增删改查、搜索、分页
 */

import { ref, reactive, onMounted } from 'vue'

// 表格数据
const tableData = ref([])

// 加载状态
const loading = ref(false)

/**
 * 加载机台型号列表数据
 * @returns {Promise<void>}
 */
const loadData = async () => {
  loading.value = true
  try {
    const res = await getMachineModels()
    tableData.value = res.data
  } catch (error) {
    ElMessage.error('加载数据失败')
  } finally {
    loading.value = false
  }
}

/**
 * 处理新增操作
 * 打开新增弹窗，清空表单数据
 */
const handleAdd = () => {
  dialogTitle.value = '新增机台型号'
  Object.assign(formData, { category: '', model_name: '' })
  dialogVisible.value = true
}
</script>
```

---

## 4. 状态管理设计

### 4.1 Pinia Store vs 组件内部ref

**原则**：
- **全局共享的数据** → Pinia Store
- **页面/组件内部的数据** → 组件内部ref
- **需要持久化的数据** → Pinia Store + localStorage
- **临时交互状态** → 组件内部ref

### 4.2 Store设计

#### 4.2.1 auth.js - 认证状态

**存储内容**：
- 用户信息（username）
- Token
- 登录状态

**原因**：全局需要，需要持久化

```javascript
import { defineStore } from 'pinia'
import { ref } from 'vue'
import { login as loginApi, verify as verifyApi } from '@/api/auth'
import { setToken, getToken, removeToken } from '@/utils/auth'

export const useAuthStore = defineStore('auth', () => {
  // 用户信息
  const user = ref(null)
  
  // Token
  const token = ref(getToken())
  
  // 登录状态
  const isLoggedIn = ref(!!token.value)

  /**
   * 登录
   * @param {Object} credentials - 登录凭证
   * @returns {Promise<void>}
   */
  const login = async (credentials) => {
    const res = await loginApi(credentials)
    token.value = res.data.token
    user.value = { username: credentials.username }
    isLoggedIn.value = true
    setToken(res.data.token)
  }

  /**
   * 登出
   */
  const logout = () => {
    token.value = null
    user.value = null
    isLoggedIn.value = false
    removeToken()
  }

  /**
   * 验证Token
   * @returns {Promise<boolean>}
   */
  const verify = async () => {
    try {
      const res = await verifyApi()
      return res.data.valid
    } catch (error) {
      logout()
      return false
    }
  }

  return {
    user,
    token,
    isLoggedIn,
    login,
    logout,
    verify
  }
}, {
  persist: true
})
```

#### 4.2.2 app.js - 应用全局状态

**存储内容**：
- 侧边栏折叠状态
- 主题配置
- 全局加载状态

**原因**：全局UI状态，多个组件共享

```javascript
import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useAppStore = defineStore('app', () => {
  // 侧边栏折叠状态
  const sidebarCollapsed = ref(false)

  // 全局加载状态
  const globalLoading = ref(false)

  /**
   * 切换侧边栏
   */
  const toggleSidebar = () => {
    sidebarCollapsed.value = !sidebarCollapsed.value
  }

  /**
   * 设置全局加载状态
   * @param {boolean} loading
   */
  const setGlobalLoading = (loading) => {
    globalLoading.value = loading
  }

  return {
    sidebarCollapsed,
    globalLoading,
    toggleSidebar,
    setGlobalLoading
  }
}, {
  persist: true
})
```

#### 4.2.3 cache.js - 数据缓存状态

**存储内容**：
- 机台型号列表（用于下拉选择）
- 产品牌号列表（用于下拉选择）
- 缺陷特征列表（用于下拉选择）

**原因**：多个页面需要使用，避免重复请求

```javascript
import { defineStore } from 'pinia'
import { ref } from 'vue'
import { getMachineModels } from '@/api/machine-models'
import { getProductBrands } from '@/api/product-brands'
import { getDefectCategories } from '@/api/defect-categories'

export const useCacheStore = defineStore('cache', () => {
  // 机台型号列表
  const machineModels = ref([])
  
  // 产品牌号列表
  const productBrands = ref([])
  
  // 缺陷特征列表
  const defectCategories = ref([])

  /**
   * 加载机台型号
   * @returns {Promise<void>}
   */
  const loadMachineModels = async () => {
    if (machineModels.value.length > 0) return
    const res = await getMachineModels()
    machineModels.value = res.data
  }

  /**
   * 加载产品牌号
   * @returns {Promise<void>}
   */
  const loadProductBrands = async () => {
    if (productBrands.value.length > 0) return
    const res = await getProductBrands()
    productBrands.value = res.data
  }

  /**
   * 加载缺陷特征
   * @returns {Promise<void>}
   */
  const loadDefectCategories = async () => {
    if (defectCategories.value.length > 0) return
    const res = await getDefectCategories()
    defectCategories.value = res.data
  }

  /**
   * 清空缓存
   */
  const clearCache = () => {
    machineModels.value = []
    productBrands.value = []
    defectCategories.value = []
  }

  return {
    machineModels,
    productBrands,
    defectCategories,
    loadMachineModels,
    loadProductBrands,
    loadDefectCategories,
    clearCache
  }
})
```

### 4.3 组件内部ref

**存储内容**：
- 表格数据（当前页面）
- 表单数据
- 弹窗状态
- 分页信息
- 搜索条件
- 临时交互状态

**原因**：页面内部状态，不需要全局共享

**示例**：

```vue
<script setup>
// 表格数据 - 仅当前页面使用
const tableData = ref([])

// 表单数据 - 仅当前页面使用
const formData = reactive({
  category: '',
  model_name: ''
})

// 弹窗状态 - 仅当前页面使用
const dialogVisible = ref(false)

// 分页信息 - 仅当前页面使用
const pagination = reactive({
  page: 1,
  pageSize: 10,
  total: 0
})

// 搜索条件 - 仅当前页面使用
const searchParams = ref({})
</script>
```

---

## 5. Composables设计

### 5.1 useTable.js - 表格逻辑复用

**用途**：封装表格的通用逻辑（加载、搜索、分页）

```javascript
import { ref, reactive } from 'vue'
import { ElMessage } from 'element-plus'

export function useTable(apiFunction) {
  const tableData = ref([])
  const loading = ref(false)
  const pagination = reactive({
    page: 1,
    pageSize: 10,
    total: 0
  })

  /**
   * 加载表格数据
   * @param {Object} params - 查询参数
   */
  const loadData = async (params = {}) => {
    loading.value = true
    try {
      const res = await apiFunction(params)
      tableData.value = res.data
      pagination.total = res.data.length
    } catch (error) {
      ElMessage.error('加载数据失败')
    } finally {
      loading.value = false
    }
  }

  /**
   * 分页变化
   */
  const handlePageChange = () => {
    loadData()
  }

  return {
    tableData,
    loading,
    pagination,
    loadData,
    handlePageChange
  }
}
```

### 5.2 useForm.js - 表单逻辑复用

**用途**：封装表单的通用逻辑（验证、提交、重置）

```javascript
import { ref, reactive } from 'vue'
import { ElMessage } from 'element-plus'

export function useForm(apiFunction, initialData = {}) {
  const formRef = ref(null)
  const formData = reactive({ ...initialData })
  const dialogVisible = ref(false)
  const dialogTitle = ref('新增')

  /**
   * 打开新增弹窗
   */
  const openAdd = () => {
    dialogTitle.value = '新增'
    Object.assign(formData, initialData)
    dialogVisible.value = true
  }

  /**
   * 打开编辑弹窗
   * @param {Object} row - 行数据
   */
  const openEdit = (row) => {
    dialogTitle.value = '编辑'
    Object.assign(formData, row)
    dialogVisible.value = true
  }

  /**
   * 提交表单
   */
  const submit = async () => {
    try {
      await formRef.value.validate()
      if (formData.id) {
        await apiFunction.update(formData.id, formData)
        ElMessage.success('更新成功')
      } else {
        await apiFunction.add(formData)
        ElMessage.success('添加成功')
      }
      dialogVisible.value = false
      return true
    } catch (error) {
      if (error !== false) {
        ElMessage.error('操作失败')
      }
      return false
    }
  }

  return {
    formRef,
    formData,
    dialogVisible,
    dialogTitle,
    openAdd,
    openEdit,
    submit
  }
}
```

### 5.3 useDialog.js - 弹窗逻辑复用

**用途**：封装弹窗的通用逻辑（确认、取消）

```javascript
import { ref } from 'vue'
import { ElMessageBox } from 'element-plus'

export function useDialog() {
  const dialogVisible = ref(false)

  /**
   * 显示确认对话框
   * @param {string} message - 提示信息
   * @param {string} title - 标题
   * @returns {Promise<boolean>}
   */
  const confirm = (message, title = '提示') => {
    return ElMessageBox.confirm(message, title, {
      type: 'warning'
    }).then(() => true).catch(() => false)
  }

  /**
   * 打开弹窗
   */
  const open = () => {
    dialogVisible.value = true
  }

  /**
   * 关闭弹窗
   */
  const close = () => {
    dialogVisible.value = false
  }

  return {
    dialogVisible,
    confirm,
    open,
    close
  }
}
```

---

## 6. 路由设计

### 6.1 路由结构

```javascript
const routes = [
  {
    path: '/login',
    name: 'Login',
    component: () => import('@/views/Login.vue'),
    meta: { requiresAuth: false }
  },
  {
    path: '/',
    component: () => import('@/layouts/MainLayout.vue'),
    meta: { requiresAuth: true },
    children: [
      {
        path: '',
        redirect: '/dashboard'
      },
      {
        path: 'dashboard',
        name: 'Dashboard',
        component: () => import('@/views/Dashboard/index.vue'),
        meta: { title: '数据看板' }
      },
      {
        path: 'machine-models',
        name: 'MachineModels',
        component: () => import('@/views/MachineModels/index.vue'),
        meta: { title: '机台型号管理' }
      },
      {
        path: 'product-brands',
        name: 'ProductBrands',
        component: () => import('@/views/ProductBrands/index.vue'),
        meta: { title: '产品牌号管理' }
      },
      {
        path: 'defect-categories',
        name: 'DefectCategories',
        component: () => import('@/views/DefectCategories/index.vue'),
        meta: { title: '缺陷特征管理' }
      },
      {
        path: 'repair-cases',
        name: 'RepairCases',
        component: () => import('@/views/RepairCases/index.vue'),
        meta: { title: '维修案例管理' }
      },
      {
        path: 'defect-images',
        name: 'DefectImages',
        component: () => import('@/views/DefectImages/index.vue'),
        meta: { title: '缺陷图片管理' }
      },
      {
        path: 'modifications',
        name: 'Modifications',
        component: () => import('@/views/Modifications/index.vue'),
        meta: { title: '修改记录管理' }
      }
    ]
  }
]
```

---

## 7. API设计

### 7.1 Axios封装

```javascript
import axios from 'axios'
import { ElMessage } from 'element-plus'
import { getToken } from '@/utils/auth'

const request = axios.create({
  baseURL: 'http://127.0.0.1:8980/admin',
  timeout: 10000
})

// 请求拦截器
request.interceptors.request.use(
  (config) => {
    const token = getToken()
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
    return config
  },
  (error) => {
    return Promise.reject(error)
  }
)

// 响应拦截器
request.interceptors.response.use(
  (response) => {
    const { success, data, error } = response.data
    if (success) {
      return data
    } else {
      ElMessage.error(error || '请求失败')
      return Promise.reject(new Error(error))
    }
  },
  (error) => {
    if (error.response) {
      switch (error.response.status) {
        case 401:
          ElMessage.error('未授权，请重新登录')
          break
        case 403:
          ElMessage.error('拒绝访问')
          break
        case 404:
          ElMessage.error('请求资源不存在')
          break
        case 500:
          ElMessage.error('服务器错误')
          break
        default:
          ElMessage.error('网络错误')
      }
    } else {
      ElMessage.error('网络连接失败')
    }
    return Promise.reject(error)
  }
)

export default request
```

### 7.2 API模块示例

```javascript
import request from './index'

export const getMachineModels = (params) => {
  return request({
    url: '/machine-models',
    method: 'get',
    params
  })
}

export const getMachineModel = (id) => {
  return request({
    url: `/machine-models/${id}`,
    method: 'get'
  })
}

export const addMachineModel = (data) => {
  return request({
    url: '/machine-models',
    method: 'post',
    data
  })
}

export const updateMachineModel = (id, data) => {
  return request({
    url: `/machine-models/${id}`,
    method: 'put',
    data
  })
}

export const deleteMachineModel = (id) => {
  return request({
    url: `/machine-models/${id}`,
    method: 'delete'
  })
}
```

---

## 8. 样式设计

### 8.1 绿色渐变主题

```css
/* tailwind.css */
@tailwind base;
@tailwind components;
@tailwind utilities;

:root {
  --primary-color: #10b981;
  --primary-light: #34d399;
  --primary-dark: #059669;
}

body {
  background: linear-gradient(180deg, #ecfdf5 0%, #ffffff 100%);
  min-height: 100vh;
}

/* 自定义滚动条 */
::-webkit-scrollbar {
  width: 8px;
  height: 8px;
}

::-webkit-scrollbar-thumb {
  background: #d1d5db;
  border-radius: 4px;
}

::-webkit-scrollbar-thumb:hover {
  background: #9ca3af;
}
```

### 8.2 Tailwind配置

```javascript
// tailwind.config.js
export default {
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#ecfdf5',
          100: '#d1fae5',
          200: '#a7f3d0',
          300: '#6ee7b7',
          400: '#34d399',
          500: '#10b981',
          600: '#059669',
          700: '#047857',
          800: '#065f46',
          900: '#064e3b',
        }
      }
    }
  }
}
```

---

## 9. 实施建议

### 9.1 开发顺序

1. **第一阶段**：项目初始化
   - 创建项目结构
   - 配置Vite、Element Plus、Tailwind CSS
   - 封装Axios和路由
   - 创建基础布局组件

2. **第二阶段**：核心功能
   - 实现认证功能（登录、Token管理）
   - 实现机台型号管理
   - 实现产品牌号管理
   - 实现缺陷特征管理

3. **第三阶段**：复杂功能
   - 实现维修案例管理（最复杂）
   - 实现缺陷图片管理
   - 实现修改记录管理

4. **第四阶段**：高级功能
   - 实现批量操作
   - 实现数据可视化
   - 实现数据导出

### 9.2 代码规范

1. **组件命名**：使用PascalCase（如 `MachineModels.vue`）
2. **文件命名**：使用kebab-case（如 `machine-models.js`）
3. **变量命名**：使用camelCase（如 `tableData`）
4. **常量命名**：使用UPPER_SNAKE_CASE（如 `API_BASE_URL`）
5. **注释语言**：使用中文

---

**文档版本**: v1.0
**编写日期**: 2026-01-10
**编写者**: Vue 3架构专家
**审核状态**: 待审核
