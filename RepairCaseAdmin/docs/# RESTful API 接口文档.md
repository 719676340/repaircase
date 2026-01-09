# RESTful API 接口文档

## 1. 概述

本文档定义了卷烟质量缺陷特征检索库系统的RESTful API接口规范，包括用户管理、机台型号管理、产品牌号管理、缺陷特征管理、维修案例管理等功能模块的接口。

## 2. 公共参数

### 2.1 请求头
所有请求均需包含以下请求头：

### 2.2 响应格式
所有接口响应均采用统一的JSON格式：
```json
{
  "success": true,           // 请求是否成功
  "data": {},                // 返回数据（查询类接口）
  "message": "操作成功"      // 操作结果描述（操作类接口）
}
```

## 3. 接口详情

### 3.1 用户管理接口

#### 获取用户列表
- **URL**: `/admin/users`
- **Method**: GET
- **Request**: 无
- **Response**:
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

#### 获取单个用户
- **URL**: `/admin/users/:id`
- **Method**: GET
- **Request**: 无
- **Response**:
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

#### 添加用户
- **URL**: `/admin/users`
- **Method**: POST
- **Request**:
```json
{
  "username": "testuser",
  "role": "admin"
}
```
- **Response**:
```json
{
  "success": true,
  "data": {
    "user_id": 2
  }
}
```

#### 更新用户
- **URL**: `/admin/users/:id`
- **Method**: PUT
- **Request**:
```json
{
  "username": "updateduser",
  "role": "user"
}
```
- **Response**:
```json
{
  "success": true,
  "message": "用户信息更新成功"
}
```

#### 删除用户
- **URL**: `/admin/users/:id`
- **Method**: DELETE
- **Request**: 无
- **Response**:
```json
{
  "success": true,
  "message": "用户删除成功"
}
```

### 3.2 机台型号管理接口

#### 获取机台型号列表
- **URL**: `/admin/machine-models`
- **Method**: GET
- **Request**: 无
- **Response**:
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

#### 获取单个机台型号
- **URL**: `/admin/machine-models/:id`
- **Method**: GET
- **Request**: 无
- **Response**:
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

#### 添加机台型号
- **URL**: `/admin/machine-models`
- **Method**: POST
- **Request**:
```json
{
  "category": "卷接",
  "model_name": "NEW_MODEL"
}
```
- **Response**:
```json
{
  "success": true,
  "data": {
    "model_id": 2
  }
}
```

#### 更新机台型号
- **URL**: `/admin/machine-models/:id`
- **Method**: PUT
- **Request**:
```json
{
  "category": "包装",
  "model_name": "UPDATED_MODEL"
}
```
- **Response**:
```json
{
  "success": true,
  "message": "机台型号更新成功"
}
```

#### 删除机台型号
- **URL**: `/admin/machine-models/:id`
- **Method**: DELETE
- **Request**: 无
- **Response**:
```json
{
  "success": true,
  "message": "机台型号删除成功"
}
```

### 3.3 产品牌号管理接口

#### 获取产品牌号列表
- **URL**: `/admin/product-brands`
- **Method**: GET
- **Request**: 无
- **Response**:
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

#### 获取单个产品牌号
- **URL**: `/admin/product-brands/:id`
- **Method**: GET
- **Request**: 无
- **Response**:
```json
{
  "success": true,
  "data": {
    "brand_id": 1,
    "brand_name": "真龙（海韵）2301"
  }
}
```

#### 添加产品牌号
- **URL**: `/admin/product-brands`
- **Method**: POST
- **Request**:
```json
{
  "brand_name": "新产品牌号"
}
```
- **Response**:
```json
{
  "success": true,
  "data": {
    "brand_id": 2
  }
}
```

#### 更新产品牌号
- **URL**: `/admin/product-brands/:id`
- **Method**: PUT
- **Request**:
```json
{
  "brand_name": "更新的产品牌号"
}
```
- **Response**:
```json
{
  "success": true,
  "message": "产品牌号更新成功"
}
```

#### 删除产品牌号
- **URL**: `/admin/product-brands/:id`
- **Method**: DELETE
- **Request**: 无
- **Response**:
```json
{
  "success": true,
  "message": "产品牌号删除成功"
}
```

### 3.4 缺陷特征管理接口

#### 获取缺陷特征列表
- **URL**: `/admin/defect-categories`
- **Method**: GET
- **Request**: 无
- **Response**:
```json
{
  "success": true,
  "data": [
    {
      "defect_id": 1,
      "category": "卷接",
      "product_part": "烟支",
      "defect_name": "漏气"
    }
  ]
}
```

#### 获取单个缺陷特征
- **URL**: `/admin/defect-categories/:id`
- **Method**: GET
- **Request**: 无
- **Response**:
```json
{
  "success": true,
  "data": {
    "defect_id": 1,
    "category": "卷接",
    "product_part": "烟支",
    "defect_name": "漏气"
  }
}
```

#### 添加缺陷特征
- **URL**: `/admin/defect-categories`
- **Method**: POST
- **Request**:
```json
{
  "category": "包装",
  "product_part": "小盒",
  "defect_name": "破损"
}
```
- **Response**:
```json
{
  "success": true,
  "data": {
    "defect_id": 2
  }
}
```

#### 更新缺陷特征
- **URL**: `/admin/defect-categories/:id`
- **Method**: PUT
- **Request**:
```json
{
  "category": "包装",
  "product_part": "条盒",
  "defect_name": "变形"
}
```
- **Response**:
```json
{
  "success": true,
  "message": "缺陷特征更新成功"
}
```

#### 删除缺陷特征
- **URL**: `/admin/defect-categories/:id`
- **Method**: DELETE
- **Request**: 无
- **Response**:
```json
{
  "success": true,
  "message": "缺陷特征删除成功"
}
```

### 3.5 维修案例管理接口

#### 获取维修案例列表
- **URL**: `/admin/repair-cases`
- **Method**: GET
- **Request**:
```json
{
  "page": 1,
  "pageSize": 10
}
```
- **Response**:
```json
{
  "success": true,
  "data": {
    "total": 100,
    "current_page": 1,
    "page_size": 10,
    "total_pages": 10,
    "items": [
      // 案例数据
    ]
  }
}
```

#### 获取单个维修案例
- **URL**: `/admin/repair-cases/:id`
- **Method**: GET
- **Request**: 无
- **Response**:
```json
{
  "success": true,
  "data": {
    "case_id": 1,
    "username": "08205",
    "machine_category": "卷接",
    "model_name": "PT70",
    // 其他字段...
  }
}
```

#### 添加维修案例
- **URL**: `/admin/repair-cases`
- **Method**: POST
- **Request**:
```json
{
  "username": "08205",
  "machine_category": "卷接",
  "model_name": "PT70",
  "machine_number": 1,
  "title": "案例标题",
  "defect_description": "产品缺陷",
  "failure_cause": "故障原因",
  "solution": "解决方法"
}
```
- **Response**:
```json
{
  "success": true,
  "data": {
    "case_id": 1
  }
}
```

#### 更新维修案例
- **URL**: `/admin/repair-cases/:id`
- **Method**: PUT
- **Request**:
```json
{
  "username": "08205",
  "machine_category": "包装",
  "model_name": "GDX1",
  "machine_number": 2,
  "title": "更新的案例标题",
  "defect_description": "更新的产品缺陷"
}
```
- **Response**:
```json
{
  "success": true,
  "message": "维修案例更新成功"
}
```

#### 删除维修案例
- **URL**: `/admin/repair-cases/:id`
- **Method**: DELETE
- **Request**: 无
- **Response**:
```json
{
  "success": true,
  "message": "维修案例删除成功"
}
```

### 3.6 产品缺陷系统业务接口

#### 获取机台型号
- **URL**: `/machine-models`
- **Method**: GET
- **Request**: 无
- **Response**:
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

#### 获取产品缺陷名称
- **URL**: `/defect-names`
- **Method**: POST
- **Request**:
```json
{
  "category": "卷接"
}
```
- **Response**:
```json
{
  "success": true,
  "data": [
    {
      "category": "卷接",
      "defect_name": "漏气",
      "weight": 1
    }
  ]
}
```

#### 获取所有产品缺陷名称
- **URL**: `/defect-names-all`
- **Method**: GET
- **Request**: 无
- **Response**:
```json
{
  "success": true,
  "data": [
    {
      "category": "卷接",
      "defect_name": "漏气",
      "product_part": "烟支",
      "weight": 10
    }
  ]
}
```

#### 获取缺陷信息列表
- **URL**: `/defects`
- **Method**: POST
- **Request**:
```json
{
  "modelType": "卷接",
  "defectName": "漏气",
  "page": 1,
  "pageSize": 10
}
```
- **Response**:
```json
{
  "success": true,
  "data": {
    "total": 50,
    "current_page": 1,
    "page_size": 10,
    "total_pages": 5,
    "items": [
      // 缺陷数据
    ]
  }
}
```

### 3.7 维修案例详情接口

#### 获取维修案例详情
- **URL**: `/repair-case/detail`
- **Method**: POST
- **Request**:
```json
{
  "case_id": 1
}
```
- **Response**:
```json
{
  "success": true,
  "data": {
    "case_id": 1,
    "username": "08205",
    "machine_category": "卷接",
    "model_name": "PT70",
    "defect_images": [
      // 缺陷图片数据
    ],
    "repair_images": [
      // 维修图片数据
    ]
    // 其他字段...
  }
}
```

### 3.8 案例修改记录接口

#### 获取案例修改记录
- **URL**: `/api/repair-case/modifications`
- **Method**: POST
- **Request**:
```json
{
  "case_id": 1
}
```
- **Response**:
```json
{
  "success": true,
  "data": [
    {
      "modification_id": 1,
      "case_id": 1,
      "field_name": "title",
      "old_value": "旧标题",
      "new_value": "新标题",
      "modified_by": "08205",
      "modified_at": "2025-12-15 10:00:00"
    }
  ]
}
```

### 3.9 产品牌号列表接口

#### 获取产品牌号列表
- **URL**: `/api/product-brands`
- **Method**: GET
- **Request**: 无
- **Response**:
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

## 4. 错误响应格式

当请求发生错误时，接口将返回以下格式的响应：
```json
{
  "success": false,
  "error": "错误信息描述"
}
```

常见的HTTP状态码：
- 200: 请求成功
- 400: 请求参数错误
- 401: 未授权访问
- 404: 资源不存在
- 500: 服务器内部错误