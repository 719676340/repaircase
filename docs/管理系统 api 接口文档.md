# 维修案例后台管理系统 API 接口文档

## 基础信息

- **基础URL**: `http://127.0.0.1:8980`
- **API前缀**: `/admin`
- **认证方式**: Token (Bearer Token)
- **响应格式**: 统一JSON格式

### 统一响应格式

```json
{
  "success": true,
  "data": {},
  "error": null
}
```

### 状态码说明

| 状态码 | 说明 |
|--------|------|
| 200 | 请求成功 |
| 400 | 请求参数错误 |
| 401 | 未授权，Token无效或过期 |
| 403 | 拒绝访问 |
| 404 | 资源不存在 |
| 500 | 服务器内部错误 |

---

## 0. 管理员认证

### 0.1 管理员登录

| Method | Endpoint | Request Body | Response Example |
|--------|----------|-------------|------------------|
| POST | `/admin/login` | `{ "username": "admin", "password": "admin123" }` | `{ "success": true, "data": { "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..." } }` |

**请求参数说明**:
- `username` (必填): 管理员用户名
- `password` (必填): 管理员密码

**说明**: 
- 登录成功后返回Token，后续请求需要在请求头中携带 `Authorization: Bearer {token}`
- Token有效期：24小时
- 默认管理员账号：username=`admin`, password=`admin123`

### 0.2 验证Token

| Method | Endpoint | Request Body | Response Example |
|--------|----------|-------------|------------------|
| GET | `/admin/verify` | - | `{ "success": true, "data": { "valid": true, "user": { "username": "admin" } }` |

**说明**: 
- 需要在请求头中携带Token：`Authorization: Bearer {token}`
- 返回Token是否有效以及用户信息
- Token过期时返回401错误

### 0.3 登出

| Method | Endpoint | Request Body | Response Example |
|--------|----------|-------------|------------------|
| POST | `/admin/logout` | - | `{ "success": true, "data": { "message": "登出成功" } }` |

**说明**: 
- 需要在请求头中携带Token
- 登出成功后Token失效

---

## 1. 机台型号管理

### 1.1 查询机台型号列表

| Method | Endpoint | Request Body | Response Example |
|--------|----------|-------------|------------------|
| GET | `/admin/machine-models` | - | `{ "success": true, "data": [{ "model_id": 1, "category": "卷接", "model_name": "ZJ119" }] }` |

### 1.2 查询单个机台型号

| Method | Endpoint | Request Body | Response Example |
|--------|----------|-------------|------------------|
| GET | `/admin/machine-models/:id` | - | `{ "success": true, "data": { "model_id": 1, "category": "卷接", "model_name": "ZJ119" } }` |

### 1.3 添加机台型号

| Method | Endpoint | Request Body | Response Example |
|--------|----------|-------------|------------------|
| POST | `/admin/machine-models` | `{ "category": "卷接", "model_name": "ZJ119" }` | `{ "success": true, "data": { "model_id": 1 } }` |

**请求参数说明**:
- `category` (必填): 机台种类，可选值：`卷接`、`包装`
- `model_name` (必填): 机型号名称

### 1.4 更新机台型号

| Method | Endpoint | Request Body | Response Example |
|--------|----------|-------------|------------------|
| PUT | `/admin/machine-models/:id` | `{ "category": "卷接", "model_name": "ZJ119" }` | `{ "success": true, "data": { "changes": 1 } }` |

### 1.5 删除机台型号

| Method | Endpoint | Request Body | Response Example |
|--------|----------|-------------|------------------|
| DELETE | `/admin/machine-models/:id` | - | `{ "success": true, "data": { "changes": 1 } }` |

---

## 2. 产品牌号管理

### 2.1 查询产品牌号列表

| Method | Endpoint | Request Body | Response Example |
|--------|----------|-------------|------------------|
| GET | `/admin/product-brands` | - | `{ "success": true, "data": [{ "brand_id": 1, "brand_name": "南京", "created_at": "2026-01-10 10:00:00" }] }` |

### 2.2 查询单个产品牌号

| Method | Endpoint | Request Body | Response Example |
|--------|----------|-------------|------------------|
| GET | `/admin/product-brands/:id` | - | `{ "success": true, "data": { "brand_id": 1, "brand_name": "南京" } }` |

### 2.3 添加产品牌号

| Method | Endpoint | Request Body | Response Example |
|--------|----------|-------------|------------------|
| POST | `/admin/product-brands` | `{ "brand_name": "南京" }` | `{ "success": true, "data": { "brand_id": 1 } }` |

**请求参数说明**:
- `brand_name` (必填): 牌号名称，唯一

### 2.4 更新产品牌号

| Method | Endpoint | Request Body | Response Example |
|--------|----------|-------------|------------------|
| PUT | `/admin/product-brands/:id` | `{ "brand_name": "南京" }` | `{ "success": true, "data": { "changes": 1 } }` |

### 2.5 删除产品牌号

| Method | Endpoint | Request Body | Response Example |
|--------|----------|-------------|------------------|
| DELETE | `/admin/product-brands/:id` | - | `{ "success": true, "data": { "changes": 1 } }` |

---

## 3. 缺陷特征管理

### 3.1 查询缺陷特征列表

| Method | Endpoint | Request Body | Response Example |
|--------|----------|-------------|------------------|
| GET | `/admin/defect-categories` | - | `{ "success": true, "data": [{ "defect_id": 1, "category": "卷接", "product_part": "烟支", "defect_name": "烟支空头" }] }` |

### 3.2 查询单个缺陷特征

| Method | Endpoint | Request Body | Response Example |
|--------|----------|-------------|------------------|
| GET | `/admin/defect-categories/:id` | - | `{ "success": true, "data": { "defect_id": 1, "category": "卷接", "product_part": "烟支", "defect_name": "烟支空头" } }` |

### 3.3 添加缺陷特征

| Method | Endpoint | Request Body | Response Example |
|--------|----------|-------------|------------------|
| POST | `/admin/defect-categories` | `{ "category": "卷接", "product_part": "烟支", "defect_name": "烟支空头" }` | `{ "success": true, "data": { "defect_id": 1 } }` |

**请求参数说明**:
- `category` (必填): 机台种类，可选值：`卷接`、`包装`
- `product_part` (必填): 产品部件
- `defect_name` (必填): 缺陷名称

### 3.4 更新缺陷特征

| Method | Endpoint | Request Body | Response Example |
|--------|----------|-------------|------------------|
| PUT | `/admin/defect-categories/:id` | `{ "category": "卷接", "product_part": "烟支", "defect_name": "烟支空头" }` | `{ "success": true, "data": { "changes": 1 } }` |

### 3.5 删除缺陷特征

| Method | Endpoint | Request Body | Response Example |
|--------|----------|-------------|------------------|
| DELETE | `/admin/defect-categories/:id` | - | `{ "success": true, "data": { "changes": 1 } }` |

---

## 4. 维修案例管理

### 4.1 查询维修案例列表

| Method | Endpoint | Request Body | Response Example |
|--------|----------|-------------|------------------|
| GET | `/admin/repair-cases` | - | `{ "success": true, "data": [{ "case_id": 1, "username": "张三", "machine_category": "卷接", "model_name": "ZJ119", "machine_number": "01", "title": "烟支空头故障", "defect_description": "烟支出现空头现象" }] }` |

**说明**: 仅返回未删除的案例（`deleted_at IS NULL`）

### 4.2 查询单个维修案例

| Method | Endpoint | Request Body | Response Example |
|--------|----------|-------------|------------------|
| GET | `/admin/repair-cases/:id` | - | `{ "success": true, "data": { "case_id": 1, "username": "张三", "machine_category": "卷接", "model_name": "ZJ119", "machine_number": "01", "title": "烟支空头故障", "defect_description": "烟支出现空头现象", "failure_cause": "供料不足", "solution": "调整供料速度", "preventive_measures": "定期检查供料系统", "cause_type": "machine", "product_brand": "南京", "model_file_name": "model.obj", "face_name": "面1", "position": "{\"x\": 10, \"y\": 20, \"z\": 30}", "created_at": "2026-01-10 10:00:00", "updated_at": "2026-01-10 10:00:00" } }` |

### 4.3 添加维修案例

| Method | Endpoint | Request Body | Response Example |
|--------|----------|-------------|------------------|
| POST | `/admin/repair-cases` | `{ "username": "张三", "machine_category": "卷接", "model_name": "ZJ119", "machine_number": "01", "title": "烟支空头故障", "defect_description": "烟支出现空头现象", "failure_cause": "供料不足", "solution": "调整供料速度", "preventive_measures": "定期检查供料系统", "cause_type": "machine", "product_brand": "南京", "model_file_name": "model.obj", "face_name": "面1", "position": "{\"x\": 10, \"y\": 20, \"z\": 30}" }` | `{ "success": true, "data": { "case_id": 1 } }` |

**请求参数说明**:
- `username` (必填): 提交人员用户名
- `machine_category` (必填): 机型种类，可选值：`卷接`、`包装`
- `model_name` (必填): 机型号
- `machine_number` (必填): 机台号
- `title` (必填): 案例标题
- `defect_description` (必填): 产品缺陷描述
- `failure_cause` (可选): 故障原因
- `solution` (可选): 解决方法
- `preventive_measures` (可选): 预防措施
- `cause_type` (可选): 造成原因，可选值：`human`、`machine`、`other`
- `product_brand` (可选): 产品牌号
- `model_file_name` (可选): 3D模型文件名称
- `face_name` (可选): 选中的面的名称
- `position` (可选): 3D建模位置数据JSON字符串

### 4.4 更新维修案例

| Method | Endpoint | Request Body | Response Example |
|--------|----------|-------------|------------------|
| PUT | `/admin/repair-cases/:id` | `{ "username": "张三", "machine_category": "卷接", "model_name": "ZJ119", "machine_number": "01", "title": "烟支空头故障", "defect_description": "烟支出现空头现象", "failure_cause": "供料不足", "solution": "调整供料速度", "preventive_measures": "定期检查供料系统", "cause_type": "machine", "product_brand": "南京", "model_file_name": "model.obj", "face_name": "面1", "position": "{\"x\": 10, \"y\": 20, \"z\": 30}" }` | `{ "success": true, "data": { "changes": 1 } }` |

**说明**: 更新时会自动更新 `updated_at` 字段

### 4.5 删除维修案例（软删除）

| Method | Endpoint | Request Body | Response Example |
|--------|----------|-------------|------------------|
| DELETE | `/admin/repair-cases/:id` | - | `{ "success": true, "data": { "changes": 1 } }` |

**说明**: 采用软删除机制，设置 `deleted_at` 字段，不物理删除数据

---

## 5. 缺陷图片管理

### 5.1 查询缺陷图片列表

| Method | Endpoint | Request Body | Response Example |
|--------|----------|-------------|------------------|
| GET | `/admin/defect-images` | - | `{ "success": true, "data": [{ "image_id": 1, "case_id": 1, "file_path": "/uploads/defect_001.jpg", "is_main": 1, "position_marker_id": 1, "created_at": "2026-01-10 10:00:00" }] }` |

### 5.2 查询单个缺陷图片

| Method | Endpoint | Request Body | Response Example |
|--------|----------|-------------|------------------|
| GET | `/admin/defect-images/:id` | - | `{ "success": true, "data": { "image_id": 1, "case_id": 1, "file_path": "/uploads/defect_001.jpg", "is_main": 1, "position_marker_id": 1 } }` |

### 5.3 添加缺陷图片

| Method | Endpoint | Request Body | Response Example |
|--------|----------|-------------|------------------|
| POST | `/admin/defect-images` | `{ "case_id": 1, "file_path": "/uploads/defect_001.jpg", "is_main": 1, "position_marker_id": 1 }` | `{ "success": true, "data": { "image_id": 1 } }` |

**请求参数说明**:
- `case_id` (必填): 关联的维修案例ID
- `file_path` (必填): 图片文件路径
- `is_main` (可选): 是否为主图，默认为0
- `position_marker_id` (可选): 关联的3D位置标记ID

### 5.4 更新缺陷图片

| Method | Endpoint | Request Body | Response Example |
|--------|----------|-------------|------------------|
| PUT | `/admin/defect-images/:id` | `{ "case_id": 1, "file_path": "/uploads/defect_001.jpg", "is_main": 1, "position_marker_id": 1 }` | `{ "success": true, "data": { "changes": 1 } }` |

### 5.5 删除缺陷图片

| Method | Endpoint | Request Body | Response Example |
|--------|----------|-------------|------------------|
| DELETE | `/admin/defect-images/:id` | - | `{ "success": true, "data": { "changes": 1 } }` |

---

## 6. 案例修改记录管理

### 6.1 查询案例修改记录列表

| Method | Endpoint | Request Body | Response Example |
|--------|----------|-------------|------------------|
| GET | `/admin/modifications` | - | `{ "success": true, "data": [{ "modification_id": 1, "case_id": 1, "field_name": "title", "old_value": "旧标题", "new_value": "新标题", "modified_by": "管理员", "modified_at": "2026-01-10 10:00:00" }] }` |

**说明**: 默认按修改时间倒序排列

### 6.2 查询单个案例修改记录

| Method | Endpoint | Request Body | Response Example |
|--------|----------|-------------|------------------|
| GET | `/admin/modifications/:id` | - | `{ "success": true, "data": { "modification_id": 1, "case_id": 1, "field_name": "title", "old_value": "旧标题", "new_value": "新标题", "modified_by": "管理员", "modified_at": "2026-01-10 10:00:00" } }` |

### 6.3 添加案例修改记录

| Method | Endpoint | Request Body | Response Example |
|--------|----------|-------------|------------------|
| POST | `/admin/modifications` | `{ "case_id": 1, "field_name": "title", "old_value": "旧标题", "new_value": "新标题", "modified_by": "管理员" }` | `{ "success": true, "data": { "modification_id": 1 } }` |

**请求参数说明**:
- `case_id` (必填): 关联的维修案例ID
- `field_name` (必填): 修改的字段名称
- `old_value` (可选): 旧值
- `new_value` (可选): 新值
- `modified_by` (必填): 修改人

### 6.4 更新案例修改记录

| Method | Endpoint | Request Body | Response Example |
|--------|----------|-------------|------------------|
| PUT | `/admin/modifications/:id` | `{ "case_id": 1, "field_name": "title", "old_value": "旧标题", "new_value": "新标题", "modified_by": "管理员" }` | `{ "success": true, "data": { "changes": 1 } }` |

### 6.5 删除案例修改记录

| Method | Endpoint | Request Body | Response Example |
|--------|----------|-------------|------------------|
| DELETE | `/admin/modifications/:id` | - | `{ "success": true, "data": { "changes": 1 } }` |

---

## 7. 批量操作（待实现）

### 7.1 批量删除

| Method | Endpoint | Request Body | Response Example |
|--------|----------|-------------|------------------|
| DELETE | `/admin/batch/delete` | `{ "type": "repair-cases", "ids": [1, 2, 3] }` | `{ "success": true, "data": { "deleted": 3 } }` |

**说明**: 此接口待后端实现

**请求参数说明**:
- `type` (必填): 数据类型，可选值：`machine-models`、`product-brands`、`defect-categories`、`repair-cases`、`defect-images`、`modifications`
- `ids` (必填): 要删除的ID数组

### 7.2 批量导出

| Method | Endpoint | Request Body | Response Example |
|--------|----------|-------------|------------------|
| POST | `/admin/batch/export` | `{ "type": "repair-cases", "ids": [1, 2, 3] }` | `{ "success": true, "data": { "download_url": "/exports/repair_cases_20260110.xlsx" } }` |

**说明**: 此接口待后端实现

---

## 8. 数据统计（待实现）

### 8.1 获取统计数据

| Method | Endpoint | Request Body | Response Example |
|--------|----------|-------------|------------------|
| GET | `/admin/statistics` | - | `{ "success": true, "data": { "total_cases": 100, "monthly_cases": 10, "total_models": 20, "total_brands": 15, "total_defects": 30, "total_images": 200 } }` |

**说明**: 此接口待后端实现

### 8.2 获取维修案例趋势

| Method | Endpoint | Request Body | Response Example |
|--------|----------|-------------|------------------|
| GET | `/admin/statistics/cases/trend` | - | `{ "success": true, "data": [{ "date": "2026-01-01", "count": 5 }, { "date": "2026-01-02", "count": 8 }] }` |

**说明**: 此接口待后端实现

### 8.3 获取缺陷分布

| Method | Endpoint | Request Body | Response Example |
|--------|----------|-------------|------------------|
| GET | `/admin/statistics/defects/distribution` | - | `{ "success": true, "data": [{ "defect_name": "烟支空头", "count": 30 }, { "defect_name": "烟支空头", "count": 25 }] }` |

**说明**: 此接口待后端实现

---

## 附录

### A. 错误响应示例

```json
{
  "success": false,
  "data": null,
  "error": "缺少必要参数"
}
```

### B. 数据类型说明

| 字段类型 | 说明 |
|---------|------|
| Integer | 整数类型 |
| String | 字符串类型 |
| Boolean | 布尔类型，0或1 |
| JSON | JSON字符串类型 |
| DateTime | 日期时间类型，格式：`YYYY-MM-DD HH:mm:ss` |

### C. 枚举值说明

#### 机台种类 (category)
- `卷接`: 卷接机台
- `包装`: 包装机台

#### 造成原因 (cause_type)
- `human`: 人为原因
- `machine`: 设备原因
- `other`: 其他原因

---

**文档版本**: v1.1
**编写日期**: 2026-01-10
**编写者**: 产品经理
**审核状态**: 已审核
**更新说明**: 完善管理员认证接口，添加Token验证机制
