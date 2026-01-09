# 卷烟质量缺陷特征检索库后台管理系统 PRD

## 1. 项目背景与目标

随着卷烟生产自动化程度不断提高，设备故障导致的质量缺陷问题日益突出。为了有效管理和分析这些质量缺陷案例，提高维修效率和产品质量，我们计划开发一个专门的后台数据管理系统。

该系统旨在为管理员提供一个直观、高效的界面，用于管理存储在SQLite数据库中的各类质量缺陷数据。通过该系统，管理员可以轻松地对维修案例、产品缺陷特征、机型信息等数据进行增删改查操作，并支持便捷的数据检索和批量处理功能。

主要目标包括：
- 提供完整的数据管理功能，满足日常维护需求
- 实现高效的数据检索机制，帮助快速定位相关信息
- 支持批量操作和数据导入导出，提升工作效率
- 保持与现有RepairCase前端应用的数据一致性

## 2. 用户角色 (User Personas)

### 系统管理员 (Admin)
- **描述**：负责整个系统的数据维护和管理工作的专业人员
- **职责**：
  - 管理维修案例信息（增删改查）
  - 维护产品缺陷特征库
  - 管理机型型号和产品牌号信息
  - 执行批量数据操作
  - 导入导出数据
- **技术能力**：熟悉基本计算机操作，具备一定的数据分析能力
- **使用场景**：
  - 日常维护数据库中的各类信息
  - 根据生产情况更新缺陷特征库
  - 定期备份和恢复重要数据
  - 分析历史维修案例，优化维修流程

## 3. 用户故事 (User Stories)

1. As an admin, I want to view a paginated list of all repair cases, so that I can efficiently browse through the records.
2. As an admin, I want to search for repair cases by various criteria (machine type, defect name, machine number, etc.), so that I can quickly find specific cases.
3. As an admin, I want to view detailed information about a repair case, so that I can understand the complete context of the issue.
4. As an admin, I want to create new repair cases, so that I can add new defect records to the system.
5. As an admin, I want to edit existing repair cases, so that I can update information when needed.
6. As an admin, I want to delete repair cases, so that I can remove obsolete or incorrect records.
7. As an admin, I want to export selected repair cases to Excel format, so that I can share data with other departments.
8. As an admin, I want to import repair cases from Excel files, so that I can batch add new records.
9. As an admin, I want to manage defect categories and features, so that I can maintain an up-to-date defect library.
10. As an admin, I want to manage machine models and product brands, so that I can keep the system configuration current.
11. As an admin, I want to view modification history of repair cases, so that I can track changes made to records.

## 4. 功能列表 (Functional Requirements)

### 4.1 维修案例管理模块 (Repair Cases Management)

#### 4.1.1 案例列表页
- 支持分页显示所有维修案例
- 提供多条件筛选功能：
  - 按机型种类筛选（卷接/包装）
  - 按缺陷名称筛选
  - 按机台号筛选
  - 按产品牌号筛选
  - 按案例标题模糊搜索
- 支持按创建时间排序
- 显示案例关键信息：标题、机型、机台号、创建时间、最后更新时间
- 提供批量操作功能（批量删除、批量导出）

#### 4.1.2 案例详情页
- 展示案例完整信息：
  - 基本信息（提交人员、机型种类、机型号、机台号、案例标题等）
  - 缺陷描述（产品缺陷、故障原因、解决方法、预防措施等）
  - 关联信息（产品牌号、3D模型文件名称、选中的面等）
- 展示关联图片：
  - 产品缺陷图片（支持主图标识）
  - 维修情况图片（带描述信息）
- 显示修改记录历史

#### 4.1.3 新增案例页
- 表单字段包括：
  - 机型种类选择（卷接/包装）
  - 机型号选择（根据机型种类动态加载）
  - 机台号输入
  - 案例标题输入
  - 产品缺陷描述
  - 故障原因填写
  - 解决方法描述
  - 预防措施说明
  - 造成原因选择（人为/设备/其他）
  - 产品牌号选择
  - 3D模型文件名称选择
  - 面号选择
- 支持上传多张产品缺陷图片（支持设置主图）
- 支持上传多张维修情况图片

#### 4.1.4 编辑案例页
- 提供与新增页面相同的表单字段
- 预填充原有数据
- 支持图片替换和新增
- 记录修改历史到case_modifications表

#### 4.1.5 删除功能
- 支持单个案例删除
- 支持批量删除
- 采用软删除机制（设置deleted_at字段）

### 4.2 产品缺陷特征管理模块 (Defect Categories Management)

#### 4.2.1 缺陷特征列表
- 按机台种类（卷接/包装）分类展示
- 显示产品外观种类和缺陷名称
- 支持新增、编辑、删除操作

#### 4.2.2 缺陷特征维护
- 提供表单用于添加/编辑缺陷特征
- 字段包括：机台种类、产品外观种类、缺陷名称

### 4.3 机型型号管理模块 (Machine Models Management)

#### 4.3.1 机型列表
- 按类别（卷接/包装）展示型号
- 支持新增、编辑、删除操作

#### 4.3.2 机型维护
- 提供表单用于添加/编辑机型型号
- 字段包括：类别（卷接/包装）、型号名称

### 4.4 产品牌号管理模块 (Product Brands Management)

#### 4.4.1 牌号列表
- 展示所有产品牌号
- 支持新增、编辑、删除操作

#### 4.4.2 牌号维护
- 提供表单用于添加/编辑产品牌号
- 字段包括：牌号名称

### 4.5 用户管理模块 (Users Management)

#### 4.5.1 用户列表
- 展示所有用户及其角色
- 支持按角色筛选

#### 4.5.2 用户信息查看
- 查看用户详细信息
- 查看用户相关操作记录

### 4.6 数据导入导出模块

#### 4.6.1 数据导出
- 支持将维修案例导出为Excel格式
- 可选择导出全部或筛选后的数据
- 导出字段应包含案例的所有关键信息

#### 4.6.2 数据导入
- 支持从Excel文件导入维修案例数据
- 提供模板下载功能
- 支持批量导入并显示导入结果

## 5. 数据概览 (Data Overview)

系统使用SQLite数据库存储所有数据，核心数据实体包括：

### 5.1 用户表 (users)
- 存储系统用户信息
- 主要字段：id（用户工号）、password、role（角色）、created_at等

### 5.2 机型型号表 (machine_models)
- 存储卷接机和包装机的型号信息
- 主要字段：id、category（卷接/包装）、model_name等

### 5.3 维修案例表 (repair_cases)
- 存储所有维修案例的核心信息
- 主要字段：id、submitter_id（提交人）、machine_category（机型种类）、machine_model_id、machine_number、title（案例标题）、product_defect、fault_cause、solution、prevention_measure、cause_category（造成原因）、product_brand_id、model_filename（3D模型文件名）、face_number、created_at、updated_at、deleted_at等

### 5.4 位置标记表 (position_markers)
- 存储烟包六个面的位置坐标信息
- 主要字段：id、repair_case_id、face_number（1-6）、x、y、z等

### 5.5 产品缺陷图片表 (defect_images)
- 存储产品缺陷相关的图片
- 主要字段：id、repair_case_id、image_path、is_primary（是否为主图）、created_at等

### 5.6 维修情况图片表 (repair_images)
- 存储维修过程的图片及描述
- 主要字段：id、repair_case_id、image_path、description、created_at等

### 5.7 案例评论表 (case_comments)
- 存储针对维修案例的评论
- 主要字段：id、repair_case_id、user_id、content、created_at等

### 5.8 评论图片表 (comment_images)
- 存储评论关联的图片
- 主要字段：id、comment_id、image_path、created_at等

### 5.9 修改记录表 (case_modifications)
- 存储维修案例的修改历史
- 主要字段：id、repair_case_id、field_name（修改字段名）、old_value、new_value、modified_at、modified_by等

### 5.10 产品缺陷特征表 (defect_categories)
- 存储产品缺陷的分类信息
- 主要字段：id、machine_category（机型种类）、appearance_type（产品外观种类）、defect_name等

### 5.11 产品牌号表 (product_brands)
- 存储产品牌号信息
- 主要字段：id、brand_name等

---

有关详细的API接口定义，请参见 `api_spec.md` 文档。
有关详细的数据模型定义，请参见 `schema.md` 文档。