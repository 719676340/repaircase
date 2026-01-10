# 维修案例管理系统管理端API文档

## 1. 接口概述

本文档描述了维修案例管理系统管理端的API接口，所有接口均以`/admin`为前缀，提供了对系统所有数据的增删改查功能。

## 2. 基础信息

- **基础URL**：`http://localhost:8981/admin`
- **请求方式**：GET、POST、PUT、DELETE
- **响应格式**：JSON
- **认证方式**：暂无

## 3. 统一响应格式

### 成功响应
```json
{
  "success": true,
  "data": {
    // 接口返回数据
  },
  "error": null
}
```

### 错误响应
```json
{
  "success": false,
  "data": null,
  "error": "错误信息"
}
```

## 4. 接口列表

### 4.1 用户管理

| 接口路径 | 请求方法 | 功能描述 |
|---------|---------|---------|
| `/users` | GET | 查询用户列表 |
| `/users/:id` | GET | 查询单个用户 |
| `/users` | POST | 添加用户 |
| `/users/:id` | PUT | 更新用户 |
| `/users/:id` | DELETE | 删除用户 |

#### 查询用户列表
- **路径**：`/users`
- **方法**：GET
- **响应数据**：用户列表数组
- **返回示例**：
```json
{
  "success": true,
  "data": [
    {
      "user_id": 1,
      "username": "admin",
      "role": "admin",
      "created_at": "2025-01-01T00:00:00.000Z",
      "updated_at": "2025-01-01T00:00:00.000Z"
    },
    {
      "user_id": 2,
      "username": "testuser",
      "role": "user",
      "created_at": "2025-01-02T00:00:00.000Z",
      "updated_at": "2025-01-02T00:00:00.000Z"
    }
  ],
  "error": null
}
```

#### 查询单个用户
- **路径**：`/users/:id`
- **方法**：GET
- **响应数据**：单个用户对象
- **返回示例**：
```json
{
  "success": true,
  "data": {
    "user_id": 1,
    "username": "admin",
    "role": "admin",
    "created_at": "2025-01-01T00:00:00.000Z",
    "updated_at": "2025-01-01T00:00:00.000Z"
  },
  "error": null
}
```

#### 添加用户
- **路径**：`/users`
- **方法**：POST
- **请求参数**：
  | 参数名 | 类型 | 必填 | 描述 |
  |-------|------|------|------|
  | username | string | 是 | 用户名 |
  | role | string | 是 | 角色（admin/super_admin/user） |
- **返回示例**：
```json
{
  "success": true,
  "data": {
    "user_id": 3
  },
  "error": null
}
```

#### 更新用户
- **路径**：`/users/:id`
- **方法**：PUT
- **请求参数**：
  | 参数名 | 类型 | 必填 | 描述 |
  |-------|------|------|------|
  | username | string | 是 | 用户名 |
  | role | string | 是 | 角色（admin/super_admin/user） |
- **返回示例**：
```json
{
  "success": true,
  "data": {
    "changes": 1
  },
  "error": null
}
```

#### 删除用户
- **路径**：`/users/:id`
- **方法**：DELETE
- **返回示例**：
```json
{
  "success": true,
  "data": {
    "changes": 1
  },
  "error": null
}
```

### 4.2 机台型号管理

| 接口路径 | 请求方法 | 功能描述 |
|---------|---------|---------|
| `/machine-models` | GET | 查询机台型号列表 |
| `/machine-models/:id` | GET | 查询单个机台型号 |
| `/machine-models` | POST | 添加机台型号 |
| `/machine-models/:id` | PUT | 更新机台型号 |
| `/machine-models/:id` | DELETE | 删除机台型号 |

#### 查询机台型号列表
- **路径**：`/machine-models`
- **方法**：GET
- **响应数据**：机台型号列表数组
- **返回示例**：
```json
{
  "success": true,
  "data": [
    {
      "model_id": 1,
      "category": "卷接",
      "model_name": "ZJ17",
      "created_at": "2025-01-01T00:00:00.000Z"
    },
    {
      "model_id": 2,
      "category": "包装",
      "model_name": "GDX2",
      "created_at": "2025-01-02T00:00:00.000Z"
    }
  ],
  "error": null
}
```

#### 查询单个机台型号
- **路径**：`/machine-models/:id`
- **方法**：GET
- **响应数据**：单个机台型号对象
- **返回示例**：
```json
{
  "success": true,
  "data": {
    "model_id": 1,
    "category": "卷接",
    "model_name": "ZJ17",
    "created_at": "2025-01-01T00:00:00.000Z"
  },
  "error": null
}
```

#### 添加机台型号
- **路径**：`/machine-models`
- **方法**：POST
- **请求参数**：
  | 参数名 | 类型 | 必填 | 描述 |
  |-------|------|------|------|
  | category | string | 是 | 机台类别 |
  | model_name | string | 是 | 机台型号名称 |
- **返回示例**：
```json
{
  "success": true,
  "data": {
    "model_id": 3
  },
  "error": null
}
```

#### 更新机台型号
- **路径**：`/machine-models/:id`
- **方法**：PUT
- **请求参数**：
  | 参数名 | 类型 | 必填 | 描述 |
  |-------|------|------|------|
  | category | string | 是 | 机台类别 |
  | model_name | string | 是 | 机台型号名称 |
- **返回示例**：
```json
{
  "success": true,
  "data": {
    "changes": 1
  },
  "error": null
}
```

#### 删除机台型号
- **路径**：`/machine-models/:id`
- **方法**：DELETE
- **返回示例**：
```json
{
  "success": true,
  "data": {
    "changes": 1
  },
  "error": null
}
```

### 4.3 产品牌号管理

| 接口路径 | 请求方法 | 功能描述 |
|---------|---------|---------|
| `/product-brands` | GET | 查询产品牌号列表 |
| `/product-brands/:id` | GET | 查询单个产品牌号 |
| `/product-brands` | POST | 添加产品牌号 |
| `/product-brands/:id` | PUT | 更新产品牌号 |
| `/product-brands/:id` | DELETE | 删除产品牌号 |

#### 查询产品牌号列表
- **路径**：`/product-brands`
- **方法**：GET
- **响应数据**：产品牌号列表数组
- **返回示例**：
```json
{
  "success": true,
  "data": [
    {
      "brand_id": 1,
      "brand_name": "真龙（海韵）2301",
      "created_at": "2025-01-01T00:00:00.000Z"
    },
    {
      "brand_id": 2,
      "brand_name": "真龙（凌云）2501",
      "created_at": "2025-01-02T00:00:00.000Z"
    }
  ],
  "error": null
}
```

#### 查询单个产品牌号
- **路径**：`/product-brands/:id`
- **方法**：GET
- **响应数据**：单个产品牌号对象
- **返回示例**：
```json
{
  "success": true,
  "data": {
    "brand_id": 1,
    "brand_name": "真龙（海韵）2301",
    "created_at": "2025-01-01T00:00:00.000Z"
  },
  "error": null
}
```

#### 添加产品牌号
- **路径**：`/product-brands`
- **方法**：POST
- **请求参数**：
  | 参数名 | 类型 | 必填 | 描述 |
  |-------|------|------|------|
  | brand_name | string | 是 | 产品牌号名称 |
- **返回示例**：
```json
{
  "success": true,
  "data": {
    "brand_id": 3
  },
  "error": null
}
```

#### 更新产品牌号
- **路径**：`/product-brands/:id`
- **方法**：PUT
- **请求参数**：
  | 参数名 | 类型 | 必填 | 描述 |
  |-------|------|------|------|
  | brand_name | string | 是 | 产品牌号名称 |
- **返回示例**：
```json
{
  "success": true,
  "data": {
    "changes": 1
  },
  "error": null
}
```

#### 删除产品牌号
- **路径**：`/product-brands/:id`
- **方法**：DELETE
- **返回示例**：
```json
{
  "success": true,
  "data": {
    "changes": 1
  },
  "error": null
}
```

### 4.4 缺陷特征管理

| 接口路径 | 请求方法 | 功能描述 |
|---------|---------|---------|
| `/defect-categories` | GET | 查询缺陷特征列表 |
| `/defect-categories/:id` | GET | 查询单个缺陷特征 |
| `/defect-categories` | POST | 添加缺陷特征 |
| `/defect-categories/:id` | PUT | 更新缺陷特征 |
| `/defect-categories/:id` | DELETE | 删除缺陷特征 |

#### 查询缺陷特征列表
- **路径**：`/defect-categories`
- **方法**：GET
- **响应数据**：缺陷特征列表数组
- **返回示例**：
```json
{
  "success": true,
  "data": [
    {
      "defect_id": 1,
      "category": "卷接",
      "product_part": "烟支",
      "defect_name": "烟支过紧",
      "created_at": "2025-01-01T00:00:00.000Z"
    },
    {
      "defect_id": 2,
      "category": "包装",
      "product_part": "小盒",
      "defect_name": "小盒包装不紧密",
      "created_at": "2025-01-02T00:00:00.000Z"
    }
  ],
  "error": null
}
```

#### 查询单个缺陷特征
- **路径**：`/defect-categories/:id`
- **方法**：GET
- **响应数据**：单个缺陷特征对象
- **返回示例**：
```json
{
  "success": true,
  "data": {
    "defect_id": 1,
    "category": "卷接",
    "product_part": "烟支",
    "defect_name": "烟支过紧",
    "created_at": "2025-01-01T00:00:00.000Z"
  },
  "error": null
}
```

#### 添加缺陷特征
- **路径**：`/defect-categories`
- **方法**：POST
- **请求参数**：
  | 参数名 | 类型 | 必填 | 描述 |
  |-------|------|------|------|
  | category | string | 是 | 机台种类（卷接/包装） |
  | product_part | string | 是 | 产品外观种类（小盒/条盒/烟支等） |
  | defect_name | string | 是 | 缺陷名称 |
- **返回示例**：
```json
{
  "success": true,
  "data": {
    "defect_id": 3
  },
  "error": null
}
```

#### 更新缺陷特征
- **路径**：`/defect-categories/:id`
- **方法**：PUT
- **请求参数**：
  | 参数名 | 类型 | 必填 | 描述 |
  |-------|------|------|------|
  | category | string | 是 | 机台种类（卷接/包装） |
  | product_part | string | 是 | 产品外观种类（小盒/条盒/烟支等） |
  | defect_name | string | 是 | 缺陷名称 |
- **返回示例**：
```json
{
  "success": true,
  "data": {
    "changes": 1
  },
  "error": null
}
```

#### 删除缺陷特征
- **路径**：`/defect-categories/:id`
- **方法**：DELETE
- **返回示例**：
```json
{
  "success": true,
  "data": {
    "changes": 1
  },
  "error": null
}
```

### 4.5 维修案例管理

| 接口路径 | 请求方法 | 功能描述 |
|---------|---------|---------|
| `/repair-cases` | GET | 查询维修案例列表 |
| `/repair-cases/:id` | GET | 查询单个维修案例 |
| `/repair-cases` | POST | 添加维修案例 |
| `/repair-cases/:id` | PUT | 更新维修案例 |
| `/repair-cases/:id` | DELETE | 删除维修案例 |

#### 查询维修案例列表
- **路径**：`/repair-cases`
- **方法**：GET
- **响应数据**：维修案例列表数组
- **返回示例**：
```json
{
  "success": true,
  "data": [
    {
      "case_id": 1,
      "username": "admin",
      "machine_category": "卷接",
      "model_name": "ZJ17",
      "machine_number": 1,
      "title": "烟支过紧故障处理",
      "defect_description": "烟支过紧",
      "failure_cause": "烟支成型器调整不当",
      "solution": "重新调整烟支成型器",
      "preventive_measures": "定期检查成型器状态",
      "cause_type": "machine",
      "product_brand": "真龙（海韵）2301",
      "model_file_name": "zj17.glb",
      "face_name": "face_1",
      "position": "{\"x\": 0, \"y\": 0, \"z\": 0}",
      "created_at": "2025-01-01T00:00:00.000Z",
      "updated_at": "2025-01-01T00:00:00.000Z",
      "deleted_at": null
    }
  ],
  "error": null
}
```

#### 查询单个维修案例
- **路径**：`/repair-cases/:id`
- **方法**：GET
- **响应数据**：单个维修案例对象
- **返回示例**：
```json
{
  "success": true,
  "data": {
    "case_id": 1,
    "username": "admin",
    "machine_category": "卷接",
    "model_name": "ZJ17",
    "machine_number": 1,
    "title": "烟支过紧故障处理",
    "defect_description": "烟支过紧",
    "failure_cause": "烟支成型器调整不当",
    "solution": "重新调整烟支成型器",
    "preventive_measures": "定期检查成型器状态",
    "cause_type": "machine",
    "product_brand": "真龙（海韵）2301",
    "model_file_name": "zj17.glb",
    "face_name": "face_1",
    "position": "{\"x\": 0, \"y\": 0, \"z\": 0}",
    "created_at": "2025-01-01T00:00:00.000Z",
    "updated_at": "2025-01-01T00:00:00.000Z",
    "deleted_at": null
  },
  "error": null
}
```

#### 添加维修案例
- **路径**：`/repair-cases`
- **方法**：POST
- **请求参数**：
  | 参数名 | 类型 | 必填 | 描述 |
  |-------|------|------|------|
  | username | string | 是 | 提交人员用户名 |
  | machine_category | string | 是 | 机型种类 |
  | model_name | string | 是 | 机型号 |
  | machine_number | integer | 是 | 机台号 |
  | title | string | 是 | 案例标题 |
  | defect_description | string | 是 | 产品缺陷 |
  | failure_cause | string | 否 | 故障原因 |
  | solution | string | 否 | 解决方法 |
  | preventive_measures | string | 否 | 预防措施 |
  | cause_type | string | 否 | 造成原因（human/machine/other） |
  | product_brand | string | 否 | 产品牌号 |
  | model_file_name | string | 否 | 3D模型文件名称 |
  | face_name | string | 否 | 选中的面的名称 |
  | position | string | 否 | threejs 3D建模位置数据（JSON字符串） |
- **返回示例**：
```json
{
  "success": true,
  "data": {
    "case_id": 2
  },
  "error": null
}
```

#### 更新维修案例
- **路径**：`/repair-cases/:id`
- **方法**：PUT
- **请求参数**：
  | 参数名 | 类型 | 必填 | 描述 |
  |-------|------|------|------|
  | username | string | 是 | 提交人员用户名 |
  | machine_category | string | 是 | 机型种类 |
  | model_name | string | 是 | 机型号 |
  | machine_number | integer | 是 | 机台号 |
  | title | string | 是 | 案例标题 |
  | defect_description | string | 是 | 产品缺陷 |
  | failure_cause | string | 否 | 故障原因 |
  | solution | string | 否 | 解决方法 |
  | preventive_measures | string | 否 | 预防措施 |
  | cause_type | string | 否 | 造成原因（human/machine/other） |
  | product_brand | string | 否 | 产品牌号 |
  | model_file_name | string | 否 | 3D模型文件名称 |
  | face_name | string | 否 | 选中的面的名称 |
  | position | string | 否 | threejs 3D建模位置数据（JSON字符串） |
- **返回示例**：
```json
{
  "success": true,
  "data": {
    "changes": 1
  },
  "error": null
}
```

#### 删除维修案例
- **路径**：`/repair-cases/:id`
- **方法**：DELETE
- **返回示例**：
```json
{
  "success": true,
  "data": {
    "changes": 1
  },
  "error": null
}
```

### 4.6 缺陷图片管理

| 接口路径 | 请求方法 | 功能描述 |
|---------|---------|---------|
| `/defect-images` | GET | 查询缺陷图片列表 |
| `/defect-images/:id` | GET | 查询单个缺陷图片 |
| `/defect-images` | POST | 添加缺陷图片 |
| `/defect-images/:id` | PUT | 更新缺陷图片 |
| `/defect-images/:id` | DELETE | 删除缺陷图片 |

#### 查询缺陷图片列表
- **路径**：`/defect-images`
- **方法**：GET
- **响应数据**：缺陷图片列表数组
- **返回示例**：
```json
{
  "success": true,
  "data": [
    {
      "image_id": 1,
      "case_id": 1,
      "file_path": "/uploads/defect_1.jpg",
      "is_main": 1,
      "position_marker_id": null,
      "created_at": "2025-01-01T00:00:00.000Z"
    }
  ],
  "error": null
}
```

#### 查询单个缺陷图片
- **路径**：`/defect-images/:id`
- **方法**：GET
- **响应数据**：单个缺陷图片对象
- **返回示例**：
```json
{
  "success": true,
  "data": {
    "image_id": 1,
    "case_id": 1,
    "file_path": "/uploads/defect_1.jpg",
    "is_main": 1,
    "position_marker_id": null,
    "created_at": "2025-01-01T00:00:00.000Z"
  },
  "error": null
}
```

#### 添加缺陷图片
- **路径**：`/defect-images`
- **方法**：POST
- **请求参数**：
  | 参数名 | 类型 | 必填 | 描述 |
  |-------|------|------|------|
  | case_id | integer | 是 | 关联的案例ID |
  | file_path | string | 是 | 文件路径 |
  | is_main | integer | 否 | 是否为主图（0/1，默认0） |
  | position_marker_id | integer | 否 | 关联的位置标记ID |
- **返回示例**：
```json
{
  "success": true,
  "data": {
    "image_id": 2
  },
  "error": null
}
```

#### 更新缺陷图片
- **路径**：`/defect-images/:id`
- **方法**：PUT
- **请求参数**：
  | 参数名 | 类型 | 必填 | 描述 |
  |-------|------|------|------|
  | case_id | integer | 是 | 关联的案例ID |
  | file_path | string | 是 | 文件路径 |
  | is_main | integer | 否 | 是否为主图（0/1，默认0） |
  | position_marker_id | integer | 否 | 关联的位置标记ID |
- **返回示例**：
```json
{
  "success": true,
  "data": {
    "changes": 1
  },
  "error": null
}
```

#### 删除缺陷图片
- **路径**：`/defect-images/:id`
- **方法**：DELETE
- **返回示例**：
```json
{
  "success": true,
  "data": {
    "changes": 1
  },
  "error": null
}
```

### 4.7 案例修改记录管理

| 接口路径 | 请求方法 | 功能描述 |
|---------|---------|---------|
| `/modifications` | GET | 查询修改记录列表 |
| `/modifications/:id` | GET | 查询单个修改记录 |
| `/modifications` | POST | 添加修改记录 |
| `/modifications/:id` | PUT | 更新修改记录 |
| `/modifications/:id` | DELETE | 删除修改记录 |

#### 查询修改记录列表
- **路径**：`/modifications`
- **方法**：GET
- **响应数据**：修改记录列表数组
- **返回示例**：
```json
{
  "success": true,
  "data": [
    {
      "modification_id": 1,
      "case_id": 1,
      "field_name": "故障原因",
      "old_value": "设备老化",
      "new_value": "烟支成型器调整不当",
      "modified_by": "admin",
      "modified_at": "2025-01-01T00:00:00.000Z"
    }
  ],
  "error": null
}
```

#### 查询单个修改记录
- **路径**：`/modifications/:id`
- **方法**：GET
- **响应数据**：单个修改记录对象
- **返回示例**：
```json
{
  "success": true,
  "data": {
    "modification_id": 1,
    "case_id": 1,
    "field_name": "故障原因",
    "old_value": "设备老化",
    "new_value": "烟支成型器调整不当",
    "modified_by": "admin",
    "modified_at": "2025-01-01T00:00:00.000Z"
  },
  "error": null
}
```

#### 添加修改记录
- **路径**：`/modifications`
- **方法**：POST
- **请求参数**：
  | 参数名 | 类型 | 必填 | 描述 |
  |-------|------|------|------|
  | case_id | integer | 是 | 关联的案例ID |
  | field_name | string | 是 | 修改的字段名称 |
  | old_value | string | 否 | 旧值 |
  | new_value | string | 否 | 新值 |
  | modified_by | string | 是 | 修改人员用户名 |
- **返回示例**：
```json
{
  "success": true,
  "data": {
    "modification_id": 2
  },
  "error": null
}
```

#### 更新修改记录
- **路径**：`/modifications/:id`
- **方法**：PUT
- **请求参数**：
  | 参数名 | 类型 | 必填 | 描述 |
  |-------|------|------|------|
  | case_id | integer | 是 | 关联的案例ID |
  | field_name | string | 是 | 修改的字段名称 |
  | old_value | string | 否 | 旧值 |
  | new_value | string | 否 | 新值 |
  | modified_by | string | 是 | 修改人员用户名 |
- **返回示例**：
```json
{
  "success": true,
  "data": {
    "changes": 1
  },
  "error": null
}
```

#### 删除修改记录
- **路径**：`/modifications/:id`
- **方法**：DELETE
- **返回示例**：
```json
{
  "success": true,
  "data": {
    "changes": 1
  },
  "error": null
}
```

## 5. 注意事项

1. 所有接口均返回统一的JSON格式响应
2. 错误响应中会包含具体的错误信息
3. 删除操作返回的`data`字段包含删除的记录数
4. 添加操作返回的`data`字段包含新添加记录的ID
5. 更新操作返回的`data`字段包含更新的记录数
6. 查询列表接口返回的`data`字段包含符合条件的所有记录

## 6. 使用示例

### 查询用户列表
```
GET http://localhost:8981/admin/users
```

### 添加用户
```
POST http://localhost:8981/admin/users
Content-Type: application/json

{
  "username": "testuser",
  "role": "user"
}
```

### 响应示例
```json
{
  "success": true,
  "data": {
    "user_id": 1
  },
  "error": null
}
```

## 7. 版本信息

- 版本：1.0.0
- 更新时间：2025-12-14
- 开发者：System

---

**备注**：本文档基于`routes/users.js`文件自动生成，如有接口调整，请及时更新文档。