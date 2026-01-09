# API 接口文档

## 1. 维修案例管理 API

### 1.1 新增维修案例

**接口名称**：新增维修案例

**URL**: `/api/repair-case`

**Method**: POST

**Auth**: 不需要

**描述**: 创建新的维修案例，支持上传缺陷图片和维修过程图片

**请求参数 (Body)**: 

| 字段名 | 类型 | 必填 | 说明 |
|--------|------|------|------|
| type | string | 是 | 机型种类 |
| model | string | 是 | 机型号 |
| machine | number | 是 | 机台号 |
| defect | string | 是 | 缺陷名称 |
| reason | string | 否 | 故障原因 |
| solution | string | 否 | 解决方法 |
| preventiveMeasures | string | 否 | 预防措施 |
| causeType | string | 否 | 造成原因 |
| productBrand | string | 否 | 产品牌号 |
| modelCategory | string | 否 | 3D模型文件名称 |
| faceNumber | number | 否 | 选中的面的名称 |
| images | file[] | 否 | 产品缺陷图片，最多10张 |
| repairImages | file[] | 否 | 维修过程图片，最多10张 |

**响应示例**: 

```json
{
  "success": true,
  "data": {
    "case_id": 1
  }
}
```

---

### 1.2 修改维修案例

**接口名称**：修改维修案例

**URL**: `/api/repair-case/update`

**Method**: POST

**Auth**: 不需要

**描述**: 更新现有维修案例的信息，支持上传新的图片

**请求参数 (Body)**: 

| 字段名 | 类型 | 必填 | 说明 |
|--------|------|------|------|
| case_id | number | 是 | 案例ID |
| type | string | 是 | 机型种类 |
| model | string | 是 | 机型号 |
| machine | number | 是 | 机台号 |
| defect | string | 是 | 缺陷名称 |
| reason | string | 否 | 故障原因 |
| solution | string | 否 | 解决方法 |
| preventiveMeasures | string | 否 | 预防措施 |
| causeType | string | 否 | 造成原因 |
| productBrand | string | 否 | 产品牌号 |
| modelCategory | string | 否 | 3D模型文件名称 |
| faceNumber | number | 否 | 选中的面的名称 |
| images | file[] | 否 | 产品缺陷图片，最多10张 |
| repairImages | file[] | 否 | 维修过程图片，最多10张 |

**响应示例**: 

```json
{
  "success": true,
  "data": {
    "case_id": 1
  }
}
```

---

### 1.3 获取维修案例详情

**接口名称**：获取维修案例详情

**URL**: `/repair-case/detail`

**Method**: POST

**Auth**: 不需要

**描述**: 获取指定维修案例的详细信息，包括缺陷图片和维修过程图片

**请求参数 (Body)**: 

| 字段名 | 类型 | 必填 | 说明 |
|--------|------|------|------|
| case_id | number | 是 | 案例ID |

**响应示例**: 

```json
{
  "success": true,
  "data": {
    "case_id": 1,
    "username": "08205",
    "machine_category": "包装",
    "model_name": "GDX1",
    "machine_number": 1,
    "title": "烟盒破损",
    "defect_description": "烟盒破损",
    "failure_cause": "机械压力过大",
    "solution": "调整机械压力",
    "preventive_measures": "定期检查机械压力",
    "cause_type": "machine",
    "product_brand": "真龙（海韵）2301",
    "model_file_name": "cigarette_box",
    "face_name": "1",
    "created_at": "2024-01-01T00:00:00.000Z",
    "updated_at": "2024-01-01T00:00:00.000Z",
    "deleted_at": null,
    "defect_images": [
      {
        "image_id": 1,
        "file_path": "/uploads/1234567890-123456789.jpg",
        "is_main": 1,
        "position_marker_id": null,
        "created_at": "2024-01-01T00:00:00.000Z"
      }
    ],
    "repair_images": [
      {
        "image_id": 1,
        "file_path": "/uploads/1234567890-987654321.jpg",
        "description": null,
        "created_at": "2024-01-01T00:00:00.000Z"
      }
    ]
  }
}
```

---

### 1.4 删除维修案例

**接口名称**：删除维修案例

**URL**: `/repair-case/delete`

**Method**: POST

**Auth**: 不需要

**描述**: 删除指定的维修案例，包括关联的图片、评论和修改记录

**请求参数 (Body)**: 

| 字段名 | 类型 | 必填 | 说明 |
|--------|------|------|------|
| case_id | number | 是 | 案例ID |

**响应示例**: 

```json
{
  "success": true,
  "message": "案例删除成功"
}
```

---

### 1.5 查询案例修改记录

**接口名称**：查询案例修改记录

**URL**: `/api/repair-case/modifications`

**Method**: POST

**Auth**: 不需要

**描述**: 获取指定案例的所有修改记录

**请求参数 (Body)**: 

| 字段名 | 类型 | 必填 | 说明 |
|--------|------|------|------|
| case_id | number | 是 | 案例ID |

**响应示例**: 

```json
{
  "success": true,
  "data": [
    {
      "modification_id": 1,
      "case_id": 1,
      "field_name": "故障原因",
      "old_value": "机械压力过大",
      "new_value": "机械压力异常",
      "modified_by": "08205",
      "modified_at": "2024-01-01T00:00:00.000Z"
    }
  ]
}
```

---

## 2. 缺陷管理 API

### 2.1 获取产品缺陷名称

**接口名称**：获取产品缺陷名称

**URL**: `/defect-names`

**Method**: POST

**Auth**: 不需要

**描述**: 根据机台种类获取产品缺陷名称列表

**请求参数 (Body)**: 

| 字段名 | 类型 | 必填 | 说明 |
|--------|------|------|------|
| category | string | 是 | 机台种类，必须是"卷接"或"包装" |

**响应示例**: 

```json
{
  "success": true,
  "data": [
    {
      "category": "包装",
      "defect_name": "烟盒破损",
      "weight": 10
    }
  ]
}
```

---

### 2.2 获取所有产品缺陷名称

**接口名称**：获取所有产品缺陷名称

**URL**: `/defect-names-all`

**Method**: GET

**Auth**: 不需要

**描述**: 获取所有产品缺陷名称列表，包括分类信息

**请求参数 (Query)**: 无

**响应示例**: 

```json
{
  "success": true,
  "data": [
    {
      "category": "包装",
      "defect_name": "烟盒破损",
      "product_part": "烟盒",
      "weight": 10
    }
  ]
}
```

---

### 2.3 获取缺陷信息列表

**接口名称**：获取缺陷信息列表

**URL**: `/defects`

**Method**: POST

**Auth**: 不需要

**描述**: 根据筛选条件获取缺陷信息列表，支持分页

**请求参数 (Body)**: 

| 字段名 | 类型 | 必填 | 说明 |
|--------|------|------|------|
| modelType | string | 否 | 机型种类（包装/卷接） |
| defectName | string | 否 | 缺陷名称 |
| faceNumber | number | 否 | 面号 |
| modelCategory | string/array | 否 | 模型类别 |
| filterMachine | number | 否 | 机台号 |
| product_brand | string | 否 | 产品牌号 |
| title | string | 否 | 案例标题（模糊查询） |
| page | number | 否 | 页码，默认1 |
| pageSize | number | 否 | 每页数量，默认10 |

**响应示例**: 

```json
{
  "success": true,
  "data": {
    "total": 1,
    "current_page": 1,
    "page_size": 10,
    "total_pages": 1,
    "items": [
      {
        "case_id": 1,
        "username": "08205",
        "machine_category": "包装",
        "model_name": "GDX1",
        "machine_number": 1,
        "title": "烟盒破损",
        "defect_description": "烟盒破损",
        "failure_cause": "机械压力过大",
        "solution": "调整机械压力",
        "preventive_measures": "定期检查机械压力",
        "cause_type": "machine",
        "product_brand": "真龙（海韵）2301",
        "model_file_name": "cigarette_box",
        "face_name": "1",
        "created_at": "2024-01-01T00:00:00.000Z",
        "updated_at": "2024-01-01T00:00:00.000Z",
        "deleted_at": null,
        "main_image_path": "/uploads/1234567890-123456789.jpg",
        "matches": [
          {
            "field": "案例标题",
            "content": "烟盒破损"
          }
        ]
      }
    ]
  }
}
```

---

## 3. 产品牌号管理 API

### 3.1 获取产品牌号列表

**接口名称**：获取产品牌号列表

**URL**: `/api/product-brands`

**Method**: GET

**Auth**: 不需要

**描述**: 获取所有产品牌号列表

**请求参数 (Query)**: 无

**响应示例**: 

```json
{
  "success": true,
  "data": [
    {
      "brand_id": 1,
      "brand_name": "真龙（海韵）2301",
      "created_at": "2024-01-01T00:00:00.000Z",
      "updated_at": "2024-01-01T00:00:00.000Z"
    }
  ]
}
```

---

### 3.2 增加产品牌号

**接口名称**：增加产品牌号

**URL**: `/api/product-brand/add`

**Method**: POST

**Auth**: 不需要

**描述**: 添加新的产品牌号

**请求参数 (Body)**: 

| 字段名 | 类型 | 必填 | 说明 |
|--------|------|------|------|
| brand_name | string | 是 | 品牌名称，必须唯一 |

**响应示例**: 

```json
{
  "success": true,
  "data": {
    "brand_id": 2
  },
  "message": "产品牌号添加成功"
}
```

---

### 3.3 修改产品牌号

**接口名称**：修改产品牌号

**URL**: `/api/product-brand/update`

**Method**: POST

**Auth**: 不需要

**描述**: 修改现有产品牌号

**请求参数 (Body)**: 

| 字段名 | 类型 | 必填 | 说明 |
|--------|------|------|------|
| brand_id | number | 是 | 品牌ID |
| brand_name | string | 是 | 新的品牌名称，必须唯一 |

**响应示例**: 

```json
{
  "success": true,
  "message": "产品牌号修改成功"
}
```

---

### 3.4 删除产品牌号

**接口名称**：删除产品牌号

**URL**: `/api/product-brand/delete`

**Method**: POST

**Auth**: 不需要

**描述**: 删除指定的产品牌号

**请求参数 (Body)**: 

| 字段名 | 类型 | 必填 | 说明 |
|--------|------|------|------|
| brand_id | number | 是 | 品牌ID |

**响应示例**: 

```json
{
  "success": true,
  "message": "产品牌号删除成功"
}
```

---

## 4. 机台型号管理 API

### 4.1 查询机台型号列表

**接口名称**：查询机台型号列表

**URL**: `/machine-models`

**Method**: GET

**Auth**: 不需要

**描述**: 获取所有机台型号列表

**请求参数 (Query)**: 无

**响应示例**: 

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

---

## 5. 用户管理 API

### 5.1 查询个人信息

**接口名称**：查询个人信息

**URL**: `/api/user/info`

**Method**: POST

**Auth**: 不需要

**描述**: 根据用户名查询用户信息

**请求参数 (Body)**: 

| 字段名 | 类型 | 必填 | 说明 |
|--------|------|------|------|
| username | string | 是 | 用户名 |

**响应示例**: 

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

---

## 6. 管理系统 API

### 6.1 用户管理

#### 6.1.1 查询用户列表

**接口名称**：查询用户列表

**URL**: `/admin/users`

**Method**: GET

**Auth**: 不需要

**描述**: 获取所有用户列表（管理系统）

**请求参数 (Query)**: 无

**响应示例**: 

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

---

#### 6.1.2 查询单个用户

**接口名称**：查询单个用户

**URL**: `/admin/users/:id`

**Method**: GET

**Auth**: 不需要

**描述**: 根据用户ID查询用户信息（管理系统）

**请求参数 (Query)**: 

| 字段名 | 类型 | 必填 | 说明 |
|--------|------|------|------|
| id | number | 是 | 用户ID |

**响应示例**: 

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

---

#### 6.1.3 添加用户

**接口名称**：添加用户

**URL**: `/admin/users`

**Method**: POST

**Auth**: 不需要

**描述**: 添加新用户（管理系统）

**请求参数 (Body)**: 

| 字段名 | 类型 | 必填 | 说明 |
|--------|------|------|------|
| username | string | 是 | 用户名 |
| role | string | 是 | 用户角色 |

**响应示例**: 

```json
{
  "success": true,
  "data": {
    "user_id": 2
  }
}
```

---

#### 6.1.4 更新用户

**接口名称**：更新用户

**URL**: `/admin/users/:id`

**Method**: PUT

**Auth**: 不需要

**描述**: 更新用户信息（管理系统）

**请求参数 (Body)**: 

| 字段名 | 类型 | 必填 | 说明 |
|--------|------|------|------|
| id | number | 是 | 用户ID |
| username | string | 是 | 用户名 |
| role | string | 是 | 用户角色 |

**响应示例**: 

```json
{
  "success": true,
  "data": {
    "changes": 1
  }
}
```

---

#### 6.1.5 删除用户

**接口名称**：删除用户

**URL**: `/admin/users/:id`

**Method**: DELETE

**Auth**: 不需要

**描述**: 删除用户（管理系统）

**请求参数 (Query)**: 

| 字段名 | 类型 | 必填 | 说明 |
|--------|------|------|------|
| id | number | 是 | 用户ID |

**响应示例**: 

```json
{
  "success": true,
  "data": {
    "changes": 1
  }
}
```

---

### 6.2 机台型号管理

#### 6.2.1 查询机台型号列表

**接口名称**：查询机台型号列表

**URL**: `/admin/machine-models`

**Method**: GET

**Auth**: 不需要

**描述**: 获取所有机台型号列表（管理系统）

**请求参数 (Query)**: 无

**响应示例**: 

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

---

#### 6.2.2 查询单个机台型号

**接口名称**：查询单个机台型号

**URL**: `/admin/machine-models/:id`

**Method**: GET

**Auth**: 不需要

**描述**: 根据ID查询机台型号（管理系统）

**请求参数 (Query)**: 

| 字段名 | 类型 | 必填 | 说明 |
|--------|------|------|------|
| id | number | 是 | 机台型号ID |

**响应示例**: 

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

---

#### 6.2.3 添加机台型号

**接口名称**：添加机台型号

**URL**: `/admin/machine-models`

**Method**: POST

**Auth**: 不需要

**描述**: 添加新的机台型号（管理系统）

**请求参数 (Body)**: 

| 字段名 | 类型 | 必填 | 说明 |
|--------|------|------|------|
| category | string | 是 | 机台类别 |
| model_name | string | 是 | 机台型号名称 |

**响应示例**: 

```json
{
  "success": true,
  "data": {
    "model_id": 5
  }
}
```

---

#### 6.2.4 更新机台型号

**接口名称**：更新机台型号

**URL**: `/admin/machine-models/:id`

**Method**: PUT

**Auth**: 不需要

**描述**: 更新机台型号信息（管理系统）

**请求参数 (Body)**: 

| 字段名 | 类型 | 必填 | 说明 |
|--------|------|------|------|
| id | number | 是 | 机台型号ID |
| category | string | 是 | 机台类别 |
| model_name | string | 是 | 机台型号名称 |

**响应示例**: 

```json
{
  "success": true,
  "data": {
    "changes": 1
  }
}
```

---

#### 6.2.5 删除机台型号

**接口名称**：删除机台型号

**URL**: `/admin/machine-models/:id`

**Method**: DELETE

**Auth**: 不需要

**描述**: 删除机台型号（管理系统）

**请求参数 (Query)**: 

| 字段名 | 类型 | 必填 | 说明 |
|--------|------|------|------|
| id | number | 是 | 机台型号ID |

**响应示例**: 

```json
{
  "success": true,
  "data": {
    "changes": 1
  }
}
```

---

### 6.3 产品牌号管理

#### 6.3.1 查询产品牌号列表

**接口名称**：查询产品牌号列表

**URL**: `/admin/product-brands`

**Method**: GET

**Auth**: 不需要

**描述**: 获取所有产品牌号列表（管理系统）

**请求参数 (Query)**: 无

**响应示例**: 

```json
{
  "success": true,
  "data": [
    {
      "brand_id": 1,
      "brand_name": "真龙（海韵）2301",
      "created_at": "2024-01-01T00:00:00.000Z",
      "updated_at": "2024-01-01T00:00:00.000Z"
    }
  ]
}
```

---

#### 6.3.2 查询单个产品牌号

**接口名称**：查询单个产品牌号

**URL**: `/admin/product-brands/:id`

**Method**: GET

**Auth**: 不需要

**描述**: 根据ID查询产品牌号（管理系统）

**请求参数 (Query)**: 

| 字段名 | 类型 | 必填 | 说明 |
|--------|------|------|------|
| id | number | 是 | 产品牌号ID |

**响应示例**: 

```json
{
  "success": true,
  "data": {
    "brand_id": 1,
    "brand_name": "真龙（海韵）2301",
    "created_at": "2024-01-01T00:00:00.000Z",
    "updated_at": "2024-01-01T00:00:00.000Z"
  }
}
```

---

#### 6.3.3 添加产品牌号

**接口名称**：添加产品牌号

**URL**: `/admin/product-brands`

**Method**: POST

**Auth**: 不需要

**描述**: 添加新的产品牌号（管理系统）

**请求参数 (Body)**: 

| 字段名 | 类型 | 必填 | 说明 |
|--------|------|------|------|
| brand_name | string | 是 | 产品牌号名称 |

**响应示例**: 

```json
{
  "success": true,
  "data": {
    "brand_id": 2
  }
}
```

---

#### 6.3.4 更新产品牌号

**接口名称**：更新产品牌号

**URL**: `/admin/product-brands/:id`

**Method**: PUT

**Auth**: 不需要

**描述**: 更新产品牌号信息（管理系统）

**请求参数 (Body)**: 

| 字段名 | 类型 | 必填 | 说明 |
|--------|------|------|------|
| id | number | 是 | 产品牌号ID |
| brand_name | string | 是 | 产品牌号名称 |

**响应示例**: 

```json
{
  "success": true,
  "data": {
    "changes": 1
  }
}
```

---

#### 6.3.5 删除产品牌号

**接口名称**：删除产品牌号

**URL**: `/admin/product-brands/:id`

**Method**: DELETE

**Auth**: 不需要

**描述**: 删除产品牌号（管理系统）

**请求参数 (Query)**: 

| 字段名 | 类型 | 必填 | 说明 |
|--------|------|------|------|
| id | number | 是 | 产品牌号ID |

**响应示例**: 

```json
{
  "success": true,
  "data": {
    "changes": 1
  }
}
```

---

### 6.4 缺陷特征管理

#### 6.4.1 查询缺陷特征列表

**接口名称**：查询缺陷特征列表

**URL**: `/admin/defect-categories`

**Method**: GET

**Auth**: 不需要

**描述**: 获取所有缺陷特征列表（管理系统）

**请求参数 (Query)**: 无

**响应示例**: 

```json
{
  "success": true,
  "data": [
    {
      "defect_id": 1,
      "category": "包装",
      "product_part": "烟盒",
      "defect_name": "烟盒破损",
      "created_at": "2024-01-01T00:00:00.000Z"
    }
  ]
}
```

---

#### 6.4.2 查询单个缺陷特征

**接口名称**：查询单个缺陷特征

**URL**: `/admin/defect-categories/:id`

**Method**: GET

**Auth**: 不需要

**描述**: 根据ID查询缺陷特征（管理系统）

**请求参数 (Query)**: 

| 字段名 | 类型 | 必填 | 说明 |
|--------|------|------|------|
| id | number | 是 | 缺陷特征ID |

**响应示例**: 

```json
{
  "success": true,
  "data": {
    "defect_id": 1,
    "category": "包装",
    "product_part": "烟盒",
    "defect_name": "烟盒破损",
    "created_at": "2024-01-01T00:00:00.000Z"
  }
}
```

---

#### 6.4.3 添加缺陷特征

**接口名称**：添加缺陷特征

**URL**: `/admin/defect-categories`

**Method**: POST

**Auth**: 不需要

**描述**: 添加新的缺陷特征（管理系统）

**请求参数 (Body)**: 

| 字段名 | 类型 | 必填 | 说明 |
|--------|------|------|------|
| category | string | 是 | 机台类别 |
| product_part | string | 是 | 产品部件 |
| defect_name | string | 是 | 缺陷名称 |

**响应示例**: 

```json
{
  "success": true,
  "data": {
    "defect_id": 2
  }
}
```

---

#### 6.4.4 更新缺陷特征

**接口名称**：更新缺陷特征

**URL**: `/admin/defect-categories/:id`

**Method**: PUT

**Auth**: 不需要

**描述**: 更新缺陷特征信息（管理系统）

**请求参数 (Body)**: 

| 字段名 | 类型 | 必填 | 说明 |
|--------|------|------|------|
| id | number | 是 | 缺陷特征ID |
| category | string | 是 | 机台类别 |
| product_part | string | 是 | 产品部件 |
| defect_name | string | 是 | 缺陷名称 |

**响应示例**: 

```json
{
  "success": true,
  "data": {
    "changes": 1
  }
}
```

---

#### 6.4.5 删除缺陷特征

**接口名称**：删除缺陷特征

**URL**: `/admin/defect-categories/:id`

**Method**: DELETE

**Auth**: 不需要

**描述**: 删除缺陷特征（管理系统）

**请求参数 (Query)**: 

| 字段名 | 类型 | 必填 | 说明 |
|--------|------|------|------|
| id | number | 是 | 缺陷特征ID |

**响应示例**: 

```json
{
  "success": true,
  "data": {
    "changes": 1
  }
}
```

---

### 6.5 维修案例管理

#### 6.5.1 查询维修案例列表

**接口名称**：查询维修案例列表

**URL**: `/admin/repair-cases`

**Method**: GET

**Auth**: 不需要

**描述**: 获取所有维修案例列表（管理系统）

**请求参数 (Query)**: 无

**响应示例**: 

```json
{
  "success": true,
  "data": [
    {
      "case_id": 1,
      "username": "08205",
      "machine_category": "包装",
      "model_name": "GDX1",
      "machine_number": 1,
      "title": "烟盒破损",
      "defect_description": "烟盒破损",
      "failure_cause": "机械压力过大",
      "solution": "调整机械压力",
      "preventive_measures": "定期检查机械压力",
      "cause_type": "machine",
      "product_brand": "真龙（海韵）2301",
      "model_file_name": "cigarette_box",
      "face_name": "1",
      "created_at": "2024-01-01T00:00:00.000Z",
      "updated_at": "2024-01-01T00:00:00.000Z",
      "deleted_at": null
    }
  ]
}
```

---

#### 6.5.2 查询单个维修案例

**接口名称**：查询单个维修案例

**URL**: `/admin/repair-cases/:id`

**Method**: GET

**Auth**: 不需要

**描述**: 根据ID查询维修案例（管理系统）

**请求参数 (Query)**: 

| 字段名 | 类型 | 必填 | 说明 |
|--------|------|------|------|
| id | number | 是 | 维修案例ID |

**响应示例**: 

```json
{
  "success": true,
  "data": {
    "case_id": 1,
    "username": "08205",
    "machine_category": "包装",
    "model_name": "GDX1",
    "machine_number": 1,
    "title": "烟盒破损",
    "defect_description": "烟盒破损",
    "failure_cause": "机械压力过大",
    "solution": "调整机械压力",
    "preventive_measures": "定期检查机械压力",
    "cause_type": "machine",
    "product_brand": "真龙（海韵）2301",
    "model_file_name": "cigarette_box",
    "face_name": "1",
    "created_at": "2024-01-01T00:00:00.000Z",
    "updated_at": "2024-01-01T00:00:00.000Z",
    "deleted_at": null
  }
}
```

---

#### 6.5.3 添加维修案例

**接口名称**：添加维修案例

**URL**: `/admin/repair-cases`

**Method**: POST

**Auth**: 不需要

**描述**: 添加新的维修案例（管理系统）

**请求参数 (Body)**: 

| 字段名 | 类型 | 必填 | 说明 |
|--------|------|------|------|
| username | string | 是 | 用户名 |
| machine_category | string | 是 | 机台类别 |
| model_name | string | 是 | 机型号 |
| machine_number | number | 是 | 机台号 |
| title | string | 是 | 案例标题 |
| defect_description | string | 是 | 缺陷描述 |
| failure_cause | string | 否 | 故障原因 |
| solution | string | 否 | 解决方法 |
| preventive_measures | string | 否 | 预防措施 |
| cause_type | string | 否 | 造成原因 |
| product_brand | string | 否 | 产品牌号 |
| model_file_name | string | 否 | 3D模型文件名称 |
| face_name | string | 否 | 选中的面的名称 |
| position | string | 否 | 位置数据（JSON字符串） |

**响应示例**: 

```json
{
  "success": true,
  "data": {
    "case_id": 2
  }
}
```

---

#### 6.5.4 更新维修案例

**接口名称**：更新维修案例

**URL**: `/admin/repair-cases/:id`

**Method**: PUT

**Auth**: 不需要

**描述**: 更新维修案例信息（管理系统）

**请求参数 (Body)**: 

| 字段名 | 类型 | 必填 | 说明 |
|--------|------|------|------|
| id | number | 是 | 维修案例ID |
| username | string | 是 | 用户名 |
| machine_category | string | 是 | 机台类别 |
| model_name | string | 是 | 机型号 |
| machine_number | number | 是 | 机台号 |
| title | string | 是 | 案例标题 |
| defect_description | string | 是 | 缺陷描述 |
| failure_cause | string | 否 | 故障原因 |
| solution | string | 否 | 解决方法 |
| preventive_measures | string | 否 | 预防措施 |
| cause_type | string | 否 | 造成原因 |
| product_brand | string | 否 | 产品牌号 |
| model_file_name | string | 否 | 3D模型文件名称 |
| face_name | string | 否 | 选中的面的名称 |
| position | string | 否 | 位置数据（JSON字符串） |

**响应示例**: 

```json
{
  "success": true,
  "data": {
    "changes": 1
  }
}
```

---

#### 6.5.5 删除维修案例

**接口名称**：删除维修案例

**URL**: `/admin/repair-cases/:id`

**Method**: DELETE

**Auth**: 不需要

**描述**: 删除维修案例（管理系统，软删除）

**请求参数 (Query)**: 

| 字段名 | 类型 | 必填 | 说明 |
|--------|------|------|------|
| id | number | 是 | 维修案例ID |

**响应示例**: 

```json
{
  "success": true,
  "data": {
    "changes": 1
  }
}
```

---

### 6.6 缺陷图片管理

#### 6.6.1 查询缺陷图片列表

**接口名称**：查询缺陷图片列表

**URL**: `/admin/defect-images`

**Method**: GET

**Auth**: 不需要

**描述**: 获取所有缺陷图片列表（管理系统）

**请求参数 (Query)**: 无

**响应示例**: 

```json
{
  "success": true,
  "data": [
    {
      "image_id": 1,
      "case_id": 1,
      "file_path": "/uploads/1234567890-123456789.jpg",
      "is_main": 1,
      "position_marker_id": null,
      "created_at": "2024-01-01T00:00:00.000Z"
    }
  ]
}
```

---

#### 6.6.2 查询单个缺陷图片

**接口名称**：查询单个缺陷图片

**URL**: `/admin/defect-images/:id`

**Method**: GET

**Auth**: 不需要

**描述**: 根据ID查询缺陷图片（管理系统）

**请求参数 (Query)**: 

| 字段名 | 类型 | 必填 | 说明 |
|--------|------|------|------|
| id | number | 是 | 缺陷图片ID |

**响应示例**: 

```json
{
  "success": true,
  "data": {
    "image_id": 1,
    "case_id": 1,
    "file_path": "/uploads/1234567890-123456789.jpg",
    "is_main": 1,
    "position_marker_id": null,
    "created_at": "2024-01-01T00:00:00.000Z"
  }
}
```

---

#### 6.6.3 添加缺陷图片

**接口名称**：添加缺陷图片

**URL**: `/admin/defect-images`

**Method**: POST

**Auth**: 不需要

**描述**: 添加新的缺陷图片（管理系统）

**请求参数 (Body)**: 

| 字段名 | 类型 | 必填 | 说明 |
|--------|------|------|------|
| case_id | number | 是 | 案例ID |
| file_path | string | 是 | 文件路径 |
| is_main | number | 否 | 是否为主图（0/1），默认0 |
| position_marker_id | number | 否 | 位置标记ID |

**响应示例**: 

```json
{
  "success": true,
  "data": {
    "image_id": 2
  }
}
```

---

#### 6.6.4 更新缺陷图片

**接口名称**：更新缺陷图片

**URL**: `/admin/defect-images/:id`

**Method**: PUT

**Auth**: 不需要

**描述**: 更新缺陷图片信息（管理系统）

**请求参数 (Body)**: 

| 字段名 | 类型 | 必填 | 说明 |
|--------|------|------|------|
| id | number | 是 | 缺陷图片ID |
| case_id | number | 是 | 案例ID |
| file_path | string | 是 | 文件路径 |
| is_main | number | 否 | 是否为主图（0/1） |
| position_marker_id | number | 否 | 位置标记ID |

**响应示例**: 

```json
{
  "success": true,
  "data": {
    "changes": 1
  }
}
```

---

#### 6.6.5 删除缺陷图片

**接口名称**：删除缺陷图片

**URL**: `/admin/defect-images/:id`

**Method**: DELETE

**Auth**: 不需要

**描述**: 删除缺陷图片（管理系统）

**请求参数 (Query)**: 

| 字段名 | 类型 | 必填 | 说明 |
|--------|------|------|------|
| id | number | 是 | 缺陷图片ID |

**响应示例**: 

```json
{
  "success": true,
  "data": {
    "changes": 1
  }
}
```

---

### 6.7 案例修改记录管理

#### 6.7.1 查询案例修改记录列表

**接口名称**：查询案例修改记录列表

**URL**: `/admin/modifications`

**Method**: GET

**Auth**: 不需要

**描述**: 获取所有案例修改记录列表（管理系统）

**请求参数 (Query)**: 无

**响应示例**: 

```json
{
  "success": true,
  "data": [
    {
      "modification_id": 1,
      "case_id": 1,
      "field_name": "故障原因",
      "old_value": "机械压力过大",
      "new_value": "机械压力异常",
      "modified_by": "08205",
      "modified_at": "2024-01-01T00:00:00.000Z"
    }
  ]
}
```

---

#### 6.7.2 查询单个案例修改记录

**接口名称**：查询单个案例修改记录

**URL**: `/admin/modifications/:id`

**Method**: GET

**Auth**: 不需要

**描述**: 根据ID查询案例修改记录（管理系统）

**请求参数 (Query)**: 

| 字段名 | 类型 | 必填 | 说明 |
|--------|------|------|------|
| id | number | 是 | 修改记录ID |

**响应示例**: 

```json
{
  "success": true,
  "data": {
    "modification_id": 1,
    "case_id": 1,
    "field_name": "故障原因",
    "old_value": "机械压力过大",
    "new_value": "机械压力异常",
    "modified_by": "08205",
    "modified_at": "2024-01-01T00:00:00.000Z"
  }
}
```

---

#### 6.7.3 添加案例修改记录

**接口名称**：添加案例修改记录

**URL**: `/admin/modifications`

**Method**: POST

**Auth**: 不需要

**描述**: 添加新的案例修改记录（管理系统）

**请求参数 (Body)**: 

| 字段名 | 类型 | 必填 | 说明 |
|--------|------|------|------|
| case_id | number | 是 | 案例ID |
| field_name | string | 是 | 字段名称 |
| old_value | string | 否 | 旧值 |
| new_value | string | 否 | 新值 |
| modified_by | string | 是 | 修改人 |

**响应示例**: 

```json
{
  "success": true,
  "data": {
    "modification_id": 2
  }
}
```

---

#### 6.7.4 更新案例修改记录

**接口名称**：更新案例修改记录

**URL**: `/admin/modifications/:id`

**Method**: PUT

**Auth**: 不需要

**描述**: 更新案例修改记录信息（管理系统）

**请求参数 (Body)**: 

| 字段名 | 类型 | 必填 | 说明 |
|--------|------|------|------|
| id | number | 是 | 修改记录ID |
| case_id | number | 是 | 案例ID |
| field_name | string | 是 | 字段名称 |
| old_value | string | 否 | 旧值 |
| new_value | string | 否 | 新值 |
| modified_by | string | 是 | 修改人 |

**响应示例**: 

```json
{
  "success": true,
  "data": {
    "changes": 1
  }
}
```

---

#### 6.7.5 删除案例修改记录

**接口名称**：删除案例修改记录

**URL**: `/admin/modifications/:id`

**Method**: DELETE

**Auth**: 不需要

**描述**: 删除案例修改记录（管理系统）

**请求参数 (Query)**: 

| 字段名 | 类型 | 必填 | 说明 |
|--------|------|------|------|
| id | number | 是 | 修改记录ID |

**响应示例**: 

```json
{
  "success": true,
  "data": {
    "changes": 1
  }
}
```

---

## 7. 响应格式说明

所有 API 接口的响应格式统一为 JSON，包含以下字段：

| 字段名 | 类型 | 说明 |
|--------|------|------|
| success | boolean | 操作是否成功 |
| data | any | 响应数据，根据接口不同而变化 |
| error | string | 错误信息，仅当 success 为 false 时存在 |
| message | string | 提示信息，用于返回成功或失败的描述 |

### 7.1 成功响应示例

```json
{
  "success": true,
  "data": {
    "key1": "value1",
    "key2": "value2"
  },
  "message": "操作成功"
}
```

### 7.2 错误响应示例

```json
{
  "success": false,
  "data": null,
  "error": "具体错误信息",
  "message": "操作失败"
}
```

## 8. 错误码说明

| 错误码 | 说明 |
|--------|------|
| 200 | 请求成功 |
| 400 | 请求参数错误 |
| 404 | 资源不存在 |
| 500 | 服务器内部错误 |
