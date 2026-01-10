# 在repair_cases表中添加新字段的实现方案

## 1. 需求分析
需要在repair_cases表中添加三个新字段：
- 预防措施
- 造成原因（人为还是机器）
- 产品牌号

并更新所有与repair_cases相关的数据库操作，确保这些字段能被正确处理。

## 2. 数据库设计

### 2.1 新字段设计

| 字段名 | 类型 | 描述 | 默认值 |
|--------|------|------|--------|
| preventive_measures | TEXT | 预防措施 | NULL |
| cause_type | TEXT | 造成原因（human/machine/other） | NULL |
| product_brand | TEXT | 产品牌号 | NULL |

### 2.2 表结构修改
在config/db.js的createTables函数中修改repair_cases表的SQL语句，添加新字段。

## 3. 代码修改

### 3.1 config/db.js修改
- 修改repair_cases表的CREATE TABLE语句，添加三个新字段
- 确保字段类型和约束合理

### 3.2 routes/index.js修改

#### 3.2.1 新增维修案例接口（/api/repair-case）
- 添加新字段到INSERT语句
- 更新参数绑定

#### 3.2.2 修改维修案例接口（/api/repair-case/update）
- 添加新字段到UPDATE语句
- 更新参数绑定
- 更新修改历史记录的字段映射关系

#### 3.2.3 获取维修案例详情接口（/repair-case/detail）
- 确保新字段能被正确返回

#### 3.2.4 获取缺陷信息接口（/defects）
- 确保新字段能被正确返回

#### 3.2.5 其他相关接口
- 检查所有涉及repair_cases表的查询，确保新字段能被正确处理

## 4. 具体实施步骤

### 4.1 修改config/db.js
1. 在repair_cases表的CREATE TABLE语句中添加三个新字段
2. 设置合理的默认值和约束

### 4.2 修改routes/index.js

#### 4.2.1 新增维修案例接口
1. 在INSERT语句中添加新字段
2. 在参数绑定中添加新字段的值

#### 4.2.2 修改维修案例接口
1. 在UPDATE语句中添加新字段
2. 在参数绑定中添加新字段的值
3. 在fieldMappings中添加新字段的映射关系

#### 4.2.3 其他接口
- 检查并更新所有相关接口

## 5. 实现代码

### 5.1 config/db.js修改
```javascript
db.run(`CREATE TABLE IF NOT EXISTS repair_cases (
  case_id INTEGER PRIMARY KEY AUTOINCREMENT,
  username TEXT NOT NULL,           -- 提交人员用户名
  machine_category TEXT NOT NULL, -- 机型种类
  model_name TEXT NOT NULL,         -- 机型号
  machine_number INTEGER NOT NULL,   -- 机台号
  title TEXT NOT NULL,               -- 案例标题
  defect_description TEXT NOT NULL,  -- 产品缺陷
  failure_cause TEXT,                -- 故障原因
  solution TEXT,                     -- 解决方法
  preventive_measures TEXT,          -- 预防措施
  cause_type TEXT CHECK(cause_type IN ('human', 'machine', 'other')), -- 造成原因
  product_brand TEXT,                -- 产品牌号
  model_file_name TEXT ,             -- 3D模型文件名称
  face_name TEXT ,               -- 选中的面的名称
  position TEXT,                     -- threejs 3D建模位置数据（JSON字符串）
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  deleted_at DATETIME
);`);
```

### 5.2 routes/index.js修改

#### 5.2.1 新增维修案例接口
```javascript
// 在INSERT语句中添加新字段
db.run(
  `INSERT INTO repair_cases (
    username,
    machine_category,
    model_name,
    machine_number,
    title,
    defect_description,
    failure_cause,
    solution,
    preventive_measures,
    cause_type,
    product_brand,
    model_file_name,
    face_name
  ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
  [
    '08205', // 默认用户名，实际应该从session获取
    body.type,
    body.model,
    body.machine,
    body.defect, // 使用缺陷名称作为标题
    body.defect,
    body.reason,
    body.solution,
    body.preventiveMeasures,
    body.causeType,
    body.productBrand,
    body.modelCategory,
    body.faceNumber?.toString()
  ],
  function (err) {
    if (err) reject(err);
    else resolve(this.lastID);
  }
);
```

#### 5.2.2 修改维修案例接口
```javascript
// 在UPDATE语句中添加新字段
db.run(
  `UPDATE repair_cases SET
    machine_category = ?,
    model_name = ?,
    machine_number = ?,
    title = ?,
    defect_description = ?,
    failure_cause = ?,
    solution = ?,
    preventive_measures = ?,
    cause_type = ?,
    product_brand = ?,
    model_file_name = ?,
    face_name = ?,
    updated_at = CURRENT_TIMESTAMP
  WHERE case_id = ?`,
  [
    body.type,
    body.model,
    body.machine,
    body.defect, // 使用缺陷名称作为标题
    body.defect,
    body.reason,
    body.solution,
    body.preventiveMeasures,
    body.causeType,
    body.productBrand,
    body.modelCategory,
    body.faceNumber?.toString(),
    body.case_id
  ],
  function (err) {
    if (err) reject(err);
    else resolve();
  }
);

// 在fieldMappings中添加新字段的映射关系
const fieldMappings = [
  // 现有字段...
  { dbField: 'preventive_measures', displayName: '预防措施', bodyField: 'preventiveMeasures' },
  { dbField: 'cause_type', displayName: '造成原因', bodyField: 'causeType' },
  { dbField: 'product_brand', displayName: '产品牌号', bodyField: 'productBrand' }
];
```

## 6. 注意事项

1. **向后兼容**：确保现有数据不会因为添加新字段而丢失或出错
2. **默认值**：新字段使用NULL作为默认值，确保现有记录能正常工作
3. **类型约束**：cause_type字段使用CHECK约束，确保只能存储指定的值
4. **参数绑定**：确保所有数据库操作的参数绑定顺序正确
5. **修改历史**：确保新字段的修改能被正确记录
6. **前端配合**：确保前端能正确传递和展示这些新字段

## 7. 测试建议

1. 重启服务器，检查数据库表是否正确创建
2. 测试新增维修案例，确保新字段能被正确保存
3. 测试修改维修案例，确保新字段能被正确更新
4. 测试查询接口，确保新字段能被正确返回
5. 检查修改历史，确保新字段的修改能被正确记录

## 8. 风险提示

1. 数据库结构修改需要谨慎，建议先备份数据库
2. 确保所有相关接口都被正确更新，避免遗漏
3. 新字段的命名和类型需要与前端保持一致
4. 检查是否有其他文件也涉及repair_cases表的操作

通过以上方案，可以确保新字段被正确添加到repair_cases表中，并在所有相关的数据库操作中得到正确处理。