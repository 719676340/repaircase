# 优化HomeView检索逻辑，支持3D和2D模型相同面结果一起展示

## 当前问题
在HomeView中，当用户选择"3D小盒"或"2D小盒(外)"并选择一个面时，系统只会返回对应模型类别的结果。用户希望无论选择哪个，只要面相同，都能显示来自两个模型类别的结果。

## 解决方案
1. **修改fetchDefectCases函数**：当选择3D小盒或2D小盒(外)时，同时向API发送这两个模型类别
2. **保持UI一致性**：UI上仍显示用户最初选择的模型类别，不改变用户体验
3. **确保现有功能不受影响**：其他模型类别的检索逻辑保持不变

## 实现步骤

### 1. 修改fetchDefectCases函数
在fetchDefectCases函数中，当检测到当前模型类别是"3D小盒"或"2D小盒(外)"时，将API请求的modelCategory参数设置为包含这两个类别的数组。

```javascript
// 修改fetchDefectCases函数中的API调用部分
const res = await getDefectCases({
  modelType: modelType.value,
  defectName: selectedDefect.value,
  faceNumber: selectedFaceNumber.value,
  // 关键修改：当选择3D小盒或2D小盒(外)时，同时包含这两个模型类别
  modelCategory: getModelCategoriesForSearch(),
  filterMachine: filterMachine.value,
  title: search.value,
  page: currentPage.value,
  pageSize: pageSize.value
})
```

### 2. 添加辅助函数getModelCategoriesForSearch
创建一个辅助函数来确定要发送的模型类别数组：

```javascript
// 辅助函数：获取用于搜索的模型类别数组
function getModelCategoriesForSearch() {
  // 如果当前模型类别是3D小盒或2D小盒(外)，则同时包含这两个类别
  if (modelCategory.value === '3D小盒' || modelCategory.value === '2D小盒(外)') {
    return ['3D小盒', '2D小盒(外)']
  }
  // 其他情况，只使用当前选择的模型类别
  return modelCategory.value
}
```

### 3. 更新相关函数
确保所有调用fetchDefectCases的地方都能正确处理新的模型类别逻辑，包括：
- onSearch
- onConfirmFilter
- handleDefectSelect
- removeFilterTag

### 4. 测试验证
- 选择"3D小盒"并选择一个面，验证结果中包含"2D小盒(外)"的相同面结果
- 选择"2D小盒(外)"并选择一个面，验证结果中包含"3D小盒"的相同面结果
- 选择其他模型类别，验证检索逻辑保持不变
- 验证清除筛选和移除标签功能正常工作

## 预期效果
- 当用户选择"3D小盒"并点击某个面时，系统会显示所有3D小盒和2D小盒(外)中该面的缺陷案例
- 当用户选择"2D小盒(外)"并点击某个面时，系统会显示所有2D小盒(外)和3D小盒中该面的缺陷案例
- UI上仍显示用户最初选择的模型类别，保持良好的用户体验
- 其他模型类别的检索功能不受影响

## 修改文件
- `src/views/HomeView.vue`

## 技术要点
- 使用数组作为modelCategory参数，需要确保后端API支持接收数组类型
- 保持前端UI显示与用户选择一致，不造成混淆
- 确保现有功能的兼容性，不破坏其他检索逻辑