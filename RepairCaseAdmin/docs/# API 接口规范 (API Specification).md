# API 接口规范 (API Specification)

## 1. 概述

本文档定义了卷烟质量缺陷特征检索库后台管理系统的API接口规范。系统采用RESTful API设计风格，使用JSON格式进行数据传输。

## 2. 公共参数

### 2.1 请求头
Content-Type: application/json
Accept: application/json
### 2.2 响应格式
所有API响应都遵循以下格式：
```json
{
  "success": true/false,
  "data": {}, // 成功时返回数据
  "error": "" // 失败时返回错误信息
}
```

## 3. 用户管理接口

### 3.1 获取用户列表
- **URL**: `/admin/users`
- **Method**: GET
- **请求参数**: 无
- **响应示例**:
```json
{
  "success": true,
  "data": [
    {
      "user_id": 1,
      "username": "08205",
      "role": "super_admin"
    }
  ]
}
```

### 3.2 获取单个用户
- **URL**: `/admin/users/{id}`
- **Method**: GET
- **请求参数**: 
  - id (路径参数) - 用户ID
- **响应示例**:
```json
{
  "success": true,
  "data": {
    "user_id": 1,
    "username": "08205",
    "role": "super_admin"
  }
}
```

### 3.3 添加用户
- **URL**: `/admin/users`
- **Method**: POST
- **请求参数**:
  - username (string) - 用户名
  - role (string) - 角色
- **响应示例**:
```json
{
  "success": true,
  "data": {
    "user_id": 2
  }
}
```

### 3.4 更新用户
- **URL**: `/admin/users/{id}`
- **Method**: PUT
- **请求参数**: 
  - id (路径参数) - 用户ID
  - username (string) - 用户名
  - role (string) - 角色
- **响应示例**:
```json
{
  "success": true,
  "data": {
    "changes": 1
  }
}
```

### 3.5 删除用户
- **URL**: `/admin/users/{id}`
- **Method**: DELETE
- **请求参数**: 
  - id (路径参数) - 用户ID
- **响应示例**:
```json
{
  "success": true,
  "data": {
    "changes": 1
  }
}
```

## 4. 机台型号管理接口

### 4.1 获取机台型号列表
- **URL**: `/admin/machine-models`
- **Method**: GET
- **请求参数**: 无
- **响应示例**:
```json
{
  "success": true,
  "data": [
    {
      "model_id": 1,
      "category": "卷接",
      "model_name": "PT70"
    }
  ]
}
```

### 4.2 获取单个机台型号
- **URL**: `/admin/machine-models/{id}`
- **Method**: GET
- **请求参数**: 
  - id (路径参数) - 型号ID
- **响应示例**:
```json
{
  "success": true,
  "data": {
    "model_id": 1,
    "category": "卷接",
    "model_name": "PT70"
  }
}
```

### 4.3 添加机台型号
- **URL**: `/admin/machine-models`
- **Method**: POST
- **请求参数**:
  - category (string) - 机型种类
  - model_name (string) - 型号名称
- **响应示例**:
```json
{
  "success": true,
  "data": {
    "model_id": 2
  }
}
```

### 4.4 更新机台型号
- **URL**: `/admin/machine-models/{id}`
- **Method**: PUT
- **请求参数**: 
  - id (路径参数) - 型号ID
  - category (string) - 机型种类
  - model_name (string) - 型号名称
- **响应示例**:
```json
{
  "success": true,
  "data": {
    "changes": 1
  }
}
```

### 4.5 删除机台型号
- **URL**: `/admin/machine-models/{id}`
- **Method**: DELETE
- **请求参数**: 
  - id (路径参数) - 型号ID
- **响应示例**:
```json
{
  "success": true,
  "data": {
    "changes": 1
  }
}
```

## 5. 产品牌号管理接口

### 5.1 获取产品牌号列表
- **URL**: `/admin/product-brands`
- **Method**: GET
- **请求参数**: 无
- **响应示例**:
```json
{
  "success": true,
  "data": [
    {
      "brand_id": 1,
      "brand_name": "真龙（海韵）2301"
    }
  ]
}
```

### 5.2 获取单个产品牌号
- **URL**: `/admin/product-brands/{id}`
- **Method**: GET
- **请求参数**: 
  - id (路径参数) - 牌号ID
- **响应示例**:
```json
{
  "success": true,
  "data": {
    "brand_id": 1,
    "brand_name": "真龙（海韵）2301"
  }
}
```

### 5.3 添加产品牌号
- **URL**: `/admin/product-brands`
- **Method**: POST
- **请求参数**:
  - brand_name (string) - 牌号名称
- **响应示例**:
```json
{
  "success": true,
  "data": {
    "brand_id": 2
  }
}
```

### 5.4 更新产品牌号
- **URL**: `/admin/product-brands/{id}`
- **Method**: PUT
- **请求参数**: 
  - id (路径参数) - 牌号ID
  - brand_name (string) - 牌号名称
- **响应示例**:
```json
{
  "success": true,
  "data": {
    "changes": 1
  }
}
```

### 5.5 删除产品牌号
- **URL**: `/admin/product-brands/{id}`
- **Method**: DELETE
- **请求参数**: 
  - id (路径参数) - 牌号ID
- **响应示例**:
```json
{
  "success": true,
  "data": {
    "changes": 1
  }
}
```

## 6. 缺陷特征管理接口

### 6.1 获取缺陷特征列表
- **URL**: `/admin/defect-categories`
- **Method**: GET
- **请求参数**: 无
- **响应示例**:
```json
{
  "success": true,
  "data": [
    {
      "defect_id": 1,
      "category": "卷接",
      "product_part": "烟支",
      "defect_name": "触头"
    }
  ]
}
```

### 6.2 获取单个缺陷特征
- **URL**: `/admin/defect-categories/{id}`
- **Method**: GET
- **请求参数**: 
  - id (路径参数) - 缺陷ID
- **响应示例**:
```json
{
  "success": true,
  "data": {
    "defect_id": 1,
    "category": "卷接",
    "product_part": "烟支",
    "defect_name": "触头"
  }
}
```

### 6.3 添加缺陷特征
- **URL**: `/admin/defect-categories`
- **Method**: POST
- **请求参数**:
  - category (string) - 机型种类
  - product_part (string) - 产品部位
  - defect_name (string) - 缺陷名称
- **响应示例**:
```json
{
  "success": true,
  "data": {
    "defect_id": 2
  }
}
```

### 6.4 更新缺陷特征
- **URL**: `/admin/defect-categories/{id}`
- **Method**: PUT
- **请求参数**: 
  - id (路径参数) - 缺陷ID
  - category (string) - 机型种类
  - product_part (string) - 产品部位
  - defect_name (string) - 缺陷名称
- **响应示例**:
```json
{
  "success": true,
  "data": {
    "changes": 1
  }
}
```

### 6.5 删除缺陷特征
- **URL**: `/admin/defect-categories/{id}`
- **Method**: DELETE
- **请求参数**: 
  - id (路径参数) - 缺陷ID
- **响应示例**:
```json
{
  "success": true,
  "data": {
    "changes": 1
  }
}
```

## 7. 维修案例管理接口

### 7.1 获取维修案例列表
- **URL**: `/admin/repair-cases`
- **Method**: GET
- **请求参数**: 无
- **响应示例**:
```json
{
  "success": true,
  "data": [
    {
      "case_id": 1,
      "username": "08205",
      "machine_category": "卷接",
      "model_name": "PT70",
      "machine_number": 1,
      "title": "触头缺陷",
      "defect_description": "触头",
      "created_at": "2023-01-01 12:00:00",
      "updated_at": "2023-01-01 12:00:00",
      "deleted_at": null
    }
  ]
}
```

### 7.2 获取单个维修案例
- **URL**: `/admin/repair-cases/{id}`
- **Method**: GET
- **请求参数**: 
  - id (路径参数) - 案例ID
- **响应示例**:
```json
{
  "success": true,
  "data": {
    "case_id": 1,
    "username": "08205",
    "machine_category": "卷接",
    "model_name": "PT70",
    "machine_number": 1,
    "title": "触头缺陷",
    "defect_description": "触头",
    "created_at": "2023-01-01 12:00:00",
    "updated_at": "2023-01-01 12:00:00",
    "deleted_at": null
  }
}
```

### 7.3 添加维修案例
- **URL**: `/admin/repair-cases`
- **Method**: POST
- **请求参数**:
  - username (string) - 用户名
  - machine_category (string) - 机型种类
  - model_name (string) - 机型号
  - machine_number (integer) - 机台号
  - title (string) - 案例标题
  - defect_description (string) - 产品缺陷
  - failure_cause (string, optional) - 故障原因
  - solution (string, optional) - 解决方法
  - preventive_measures (string, optional) - 预防措施
  - cause_type (string, optional) - 造成原因
  - product_brand (string, optional) - 产品牌号
  - model_file_name (string, optional) - 3D模型文件名称
  - face_name (string, optional) - 选中的面的名称
- **响应示例**:
```json
{
  "success": true,
  "data": {
    "case_id": 2
  }
}
```

### 7.4 更新维修案例
- **URL**: `/admin/repair-cases/{id}`
- **Method**: PUT
- **请求参数**: 
  - id (路径参数) - 案例ID
  - username (string) - 用户名
  - machine_category (string) - 机型种类
  - model_name (string) - 机型号
  - machine_number (integer) - 机台号
  - title (string) - 案例标题
  - defect_description (string) - 产品缺陷
  - failure_cause (string, optional) - 故障原因
  - solution (string, optional) - 解决方法
  - preventive_measures (string, optional) - 预防措施
  - cause_type (string, optional) - 造成原因
  - product_brand (string, optional) - 产品牌号
  - model_file_name (string, optional) - 3D模型文件名称
  - face_name (string, optional) - 选中的面的名称
- **响应示例**:
```json
{
  "success": true,
  "data": {
    "changes": 1
  }
}
```

### 7.5 删除维修案例
- **URL**: `/admin/repair-cases/{id}`
- **Method**: DELETE
- **请求参数**: 
  - id (路径参数) - 案例ID
- **响应示例**:
```json
{
  "success": true,
  "data": {
    "changes": 1
  }
}
```

## 8. 产品缺陷系统业务接口

### 8.1 获取机台型号
- **URL**: `/machine-models`
- **Method**: GET
- **请求参数**: 无
- **响应示例**:
```json
{
  "success": true,
  "data": [
    {
      "model_id": 1,
      "category": "卷接",
      "model_name": "PT70"
    }
  ]
}
```

### 8.2 获取产品缺陷名称
- **URL**: `/defect-names`
- **Method**: POST
- **请求参数**:
  - category (string) - 机型种类（卷接/包装）
- **响应示例**:
```json
{
  "success": true,
  "data": [
    {
      "category": "卷接",
      "defect_name": "触头",
      "weight": 1
    }
  ]
}
```

### 8.3 获取所有产品缺陷名称
- **URL**: `/defect-names-all`
- **Method**: GET
- **请求参数**: 无
- **响应示例**:
```json
{
  "success": true,
  "data": [
    {
      "category": "卷接",
      "defect_name": "触头",
      "product_part": "烟支",
      "weight": 10
    }
  ]
}
```

### 8.4 获取缺陷信息（案例列表）
- **URL**: `/defects`
- **Method**: POST
- **请求参数**:
  - modelType (string, optional) - 机型种类（包装/卷接）
  - defectName (string, optional) - 缺陷名称
  - faceNumber (string, optional) - 面号
  - modelCategory (string/array, optional) - 模型类别
  - filterMachine (string, optional) - 机台号
  - product_brand (string, optional) - 产品牌号
  - title (string, optional) - 案例标题（模糊查询）
  - page (integer, optional, default: 1) - 分页参数
  - pageSize (integer, optional, default: 10) - 每页数量
- **响应示例**:
```json
{
  "success": true,
  "data": [
    {
      "case_id": 1,
      "username": "08205",
      "machine_category": "卷接",
      "model_name": "PT70",
      "machine_number": 1,
      "title": "触头缺陷",
      "defect_description": "触头",
      "main_image_path": "uploads/image.jpg"
    }
  ],
  "totalCount": 1
}
```

### 8.5 提交维修案例（支持图片上传）
- **URL**: `/api/repair-case`
- **Method**: POST
- **请求参数** (multipart/form-data):
  - type (string) - 机型种类
  - model (string) - 机型号
  - machine (string) - 机台号
  - defect (string) - 缺陷名称/案例标题
  - reason (string) - 故障原因
  - solution (string) - 解决方法
  - preventiveMeasures (string) - 预防措施
  - causeType (string) - 造成原因
  - productBrand (string) - 产品牌号
  - modelCategory (string) - 3D模型文件名称
  - faceNumber (string, optional) - 面号
  - images (file, optional) - 产品缺陷图片（最多10张）
  - repairImages (file, optional) - 维修情况图片（最多10张）
- **响应示例**:
```json
{
  "success": true,
  "data": {
    "case_id": 1
  }
}
```

### 8.6 更新维修案例（支持图片上传）
- **URL**: `/api/repair-case/update`
- **Method**: POST
- **请求参数** (multipart/form-data):
  - case_id (string) - 案例ID
  - type (string) - 机型种类
  - model (string) - 机型号
  - machine (string) - 机台号
  - defect (string) - 缺陷名称/案例标题
  - reason (string) - 故障原因
  - solution (string) - 解决方法
  - preventiveMeasures (string) - 预防措施
  - causeType (string) - 造成原因
  - productBrand (string) - 产品牌号
  - modelCategory (string) - 3D模型文件名称
  - faceNumber (string, optional) - 面号
  - images (file, optional) - 产品缺陷图片（最多10张）
  - repairImages (file, optional) - 维修情况图片（最多10张）
- **响应示例**:
```json
{
  "success": true,
  "data": {
    "case_id": 1
  }
}
```