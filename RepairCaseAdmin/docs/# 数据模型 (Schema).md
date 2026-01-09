# 数据模型 (Schema)

## 1. 概述

本系统使用SQLite数据库存储所有数据，包含11个核心数据表，用于管理卷烟质量缺陷案例及相关信息。以下是各表的详细结构和关系说明。

## 2. 数据表结构

### 2.1 用户表 (users)
存储系统用户信息

| 字段名 | 类型 | 约束 | 说明 |
|--------|------|------|------|
| user_id | INTEGER | PRIMARY KEY AUTOINCREMENT | 用户ID |
| username | TEXT | NOT NULL UNIQUE | 用户名 |
| role | TEXT | NOT NULL CHECK(role IN ('admin', 'super_admin', 'user')) | 用户角色 |

### 2.2 机台型号表 (machine_models)
存储卷接机和包装机的型号信息

| 字段名 | 类型 | 约束 | 说明 |
|--------|------|------|------|
| model_id | INTEGER | PRIMARY KEY AUTOINCREMENT | 型号ID |
| category | TEXT | NOT NULL | 机型种类（卷接/包装） |
| model_name | TEXT | NOT NULL UNIQUE | 型号名称 |

### 2.3 维修案例表 (repair_cases)
存储所有维修案例的核心信息

| 字段名 | 类型 | 约束 | 说明 |
|--------|------|------|------|
| case_id | INTEGER | PRIMARY KEY AUTOINCREMENT | 案例ID |
| username | TEXT | NOT NULL | 提交人员用户名 |
| machine_category | TEXT | NOT NULL | 机型种类 |
| model_name | TEXT | NOT NULL | 机型号 |
| machine_number | INTEGER | NOT NULL | 机台号 |
| title | TEXT | NOT NULL | 案例标题 |
| defect_description | TEXT | NOT NULL | 产品缺陷 |
| failure_cause | TEXT | - | 故障原因 |
| solution | TEXT | - | 解决方法 |
| preventive_measures | TEXT | - | 预防措施 |
| cause_type | TEXT | CHECK(cause_type IN ('human', 'machine', 'other')) | 造成原因 |
| product_brand | TEXT | - | 产品牌号 |
| model_file_name | TEXT | - | 3D模型文件名称 |
| face_name | TEXT | - | 选中的面的名称 |
| position | TEXT | - | threejs 3D建模位置数据（JSON字符串） |
| created_at | DATETIME | DEFAULT CURRENT_TIMESTAMP | 创建时间 |
| updated_at | DATETIME | DEFAULT CURRENT_TIMESTAMP | 更新时间 |
| deleted_at | DATETIME | - | 删除时间（软删除） |

### 2.4 位置标记表 (position_markers)
存储烟包六面体坐标

| 字段名 | 类型 | 约束 | 说明 |
|--------|------|------|------|
| marker_id | INTEGER | PRIMARY KEY AUTOINCREMENT | 标记ID |
| case_id | INTEGER | NOT NULL, FOREIGN KEY(repair_cases.case_id) | 关联案例ID |
| face | INTEGER | NOT NULL CHECK(face BETWEEN 1 AND 6) | 面号（1-6表示烟包六个面） |
| coordinates | TEXT | NOT NULL | JSON格式坐标 |
| is_2d | BOOLEAN | DEFAULT 0 | 0=3D坐标, 1=2D坐标 |

### 2.5 产品缺陷图片表 (defect_images)
存储产品缺陷相关的图片

| 字段名 | 类型 | 约束 | 说明 |
|--------|------|------|------|
| image_id | INTEGER | PRIMARY KEY AUTOINCREMENT | 图片ID |
| case_id | INTEGER | NOT NULL, FOREIGN KEY(repair_cases.case_id) | 关联案例ID |
| file_path | TEXT | NOT NULL | 文件路径 |
| is_main | BOOLEAN | DEFAULT 0 | 是否为主图 |
| position_marker_id | INTEGER | FOREIGN KEY(position_markers.marker_id) | 关联位置标记 |
| created_at | DATETIME | DEFAULT CURRENT_TIMESTAMP | 创建时间 |

### 2.6 维修情况图片表 (repair_images)
存储维修过程的图片及描述

| 字段名 | 类型 | 约束 | 说明 |
|--------|------|------|------|
| image_id | INTEGER | PRIMARY KEY AUTOINCREMENT | 图片ID |
| case_id | INTEGER | NOT NULL, FOREIGN KEY(repair_cases.case_id) | 关联案例ID |
| file_path | TEXT | NOT NULL | 文件路径 |
| description | TEXT | - | 维修步骤描述 |
| created_at | DATETIME | DEFAULT CURRENT_TIMESTAMP | 创建时间 |

### 2.7 案例评论表 (case_comments)
存储针对维修案例的评论

| 字段名 | 类型 | 约束 | 说明 |
|--------|------|------|------|
| comment_id | INTEGER | PRIMARY KEY AUTOINCREMENT | 评论ID |
| case_id | INTEGER | NOT NULL | 关联案例ID |
| username | TEXT | NOT NULL | 用户名 |
| content | TEXT | NOT NULL | 评论内容 |
| created_at | DATETIME | DEFAULT CURRENT_TIMESTAMP | 创建时间 |
| deleted_at | DATETIME | - | 删除时间 |

### 2.8 评论图片表 (comment_images)
存储评论关联的图片

| 字段名 | 类型 | 约束 | 说明 |
|--------|------|------|------|
| image_id | INTEGER | PRIMARY KEY AUTOINCREMENT | 图片ID |
| comment_id | INTEGER | NOT NULL, FOREIGN KEY(case_comments.comment_id) | 关联评论ID |
| file_path | TEXT | NOT NULL | 文件路径 |
| created_at | DATETIME | DEFAULT CURRENT_TIMESTAMP | 创建时间 |

### 2.9 修改记录表 (case_modifications)
存储维修案例的修改历史

| 字段名 | 类型 | 约束 | 说明 |
|--------|------|------|------|
| modification_id | INTEGER | PRIMARY KEY AUTOINCREMENT | 修改记录ID |
| case_id | INTEGER | NOT NULL, FOREIGN KEY(repair_cases.case_id) | 关联案例ID |
| field_name | TEXT | NOT NULL | 修改字段名 |
| old_value | TEXT | - | 原值 |
| new_value | TEXT | - | 新值 |
| modified_by | TEXT | NOT NULL | 修改人 |
| modified_at | DATETIME | DEFAULT CURRENT_TIMESTAMP | 修改时间 |

### 2.10 产品缺陷特征表 (defect_categories)
存储产品缺陷的分类信息

| 字段名 | 类型 | 约束 | 说明 |
|--------|------|------|------|
| defect_id | INTEGER | PRIMARY KEY AUTOINCREMENT | 缺陷ID |
| category | TEXT | NOT NULL | 关联机台种类 |
| product_part | TEXT | NOT NULL | 产品外观种类 |
| defect_name | TEXT | NOT NULL | 缺陷名称 |
| created_at | DATETIME | DEFAULT CURRENT_TIMESTAMP | 创建时间 |

### 2.11 产品牌号表 (product_brands)
存储产品牌号信息

| 字段名 | 类型 | 约束 | 说明 |
|--------|------|------|------|
| brand_id | INTEGER | PRIMARY KEY AUTOINCREMENT | 牌号ID |
| brand_name | TEXT | NOT NULL UNIQUE | 牌号名称 |
| created_at | DATETIME | DEFAULT CURRENT_TIMESTAMP | 创建时间 |
| updated_at | DATETIME | DEFAULT CURRENT_TIMESTAMP | 更新时间 |

## 3. 表关系图
users (1) ←→ (N) repair_cases (1) ←→ (N) defect_images
(1) ←→ (N) repair_images
(1) ←→ (N) position_markers
(1) ←→ (N) case_comments (1) ←→ (N) comment_images
(1) ←→ (N) case_modifications

machine_models (1) ←→ (N) repair_cases

product_brands (1) ←→ (N) repair_cases

defect_categories (1) ←→ (N) repair_cases


## 4. 索引和约束

### 4.1 唯一索引
- `users.username`: 确保用户名唯一
- `machine_models.model_name`: 确保型号名称唯一
- `product_brands.brand_name`: 确保牌号名称唯一
- `defect_images(case_id) WHERE is_main = 1`: 确保每个案例只有一张主图

### 4.2 外键约束
- 所有外键关系均已启用外键约束(PRAGMA foreign_keys = ON)