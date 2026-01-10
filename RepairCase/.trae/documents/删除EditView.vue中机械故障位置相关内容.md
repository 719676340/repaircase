# 删除EditView.vue中机械故障位置相关内容

## 1. 分析相关内容
- 表单中的机械故障位置表单项（第106-108行）
- 表单数据中的fault字段（第183行）
- 验证规则中的fault验证规则（第289行）
- 表单提交时的fault字段处理（第486行）
- 获取案例详情时的fault字段处理（第343行）

## 2. 删除计划

### 2.1 删除表单中的机械故障位置表单项
```html
<!-- 删除这部分 -->
<el-form-item label="机械故障位置" prop="fault">
  <el-input v-model="form.fault" type="textarea" placeholder="请输入机械故障位置" />
</el-form-item>
```

### 2.2 删除表单数据中的fault字段
```javascript
const form = ref({
  type: '',
  machine: '',
  model: '',
  defect: '',
  // 删除fault字段
  reason: '',
  solution: '',
  images: [],
  repairImages: [],
  modelCategory: '',
  faceNumber: ''
})
```

### 2.3 删除验证规则中的fault验证规则
```javascript
const rules = {
  type: [{ required: true, message: '请选择类型', trigger: 'change' }],
  machine: [{ required: true, message: '请选择机台号', trigger: 'change' }],
  model: [{ required: true, message: '请选择机型', trigger: 'change' }],
  defect: [{ required: true, message: '请输入产品缺陷', trigger: 'blur' }],
  // 删除fault验证规则
  reason: [{ required: true, message: '请输入原因', trigger: 'blur' }],
  solution: [{ required: true, message: '请输入解决方法', trigger: 'blur' }],
  images: [{ type: 'array', required: true, message: '请上传产品缺陷图', trigger: 'change' }]
}
```

### 2.4 删除表单提交时的fault字段处理
```javascript
// 准备表单数据
const formData = new FormData()
formData.append('case_id', route.params.id)
formData.append('type', form.value.type)
formData.append('machine', form.value.machine)
formData.append('model', form.value.model)
formData.append('defect', form.value.defect)
// 删除fault字段处理
formData.append('reason', form.value.reason)
formData.append('solution', form.value.solution)
```

### 2.5 删除获取案例详情时的fault字段处理
```javascript
// 填充表单数据
form.value = {
  type: detail.machine_category,
  machine: detail.machine_number,
  model: detail.model_name,
  defect: detail.defect_description,
  // 删除fault字段处理
  reason: detail.failure_cause,
  solution: detail.solution,
  // 其他字段
}
```

## 3. 静态代码检查
- 确保所有相关内容都已删除
- 确保代码语法正确
- 确保表单提交功能正常

## 4. 预期效果
- 表单中不再显示机械故障位置输入框
- 表单验证不再检查机械故障位置
- 表单提交时不再包含fault字段
- 获取案例详情时不再处理fault字段
- 代码简洁，没有无用的字段和逻辑