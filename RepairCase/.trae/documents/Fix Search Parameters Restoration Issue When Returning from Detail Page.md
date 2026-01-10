# 修复详情页返回时检索条件恢复失败的问题

## 当前问题
当从详情页返回首页时，检索条件无法正确恢复，主要原因是：

1. **参数设置顺序错误**：`loadSearchParamsFromQuery` 函数中，`modelCategory` 在 `modelType` 之前设置
2. **监听器提前触发**：`modelCategory` 监听器在所有参数设置完成前就触发，调用 `clearSelectedDefects()` 和 `saveSearchParamsToQuery()`
3. **搜索参数被清除**：刚恢复的搜索参数被监听器清除，导致搜索条件丢失

## 解决方案

### 1. 调整参数设置顺序
- 在 `loadSearchParamsFromQuery` 函数中，先设置 `modelType`，再设置 `modelCategory`
- 确保依赖关系正确，避免监听器提前触发

### 2. 优化监听器逻辑
- 为 `modelCategory` 监听器添加保护，避免在初始化时触发
- 确保监听器只在用户主动修改时执行，而不是在参数恢复时执行

### 3. 增强模型类别规则的鲁棒性
- 确保 `modelCategoryRules` 在各种情况下都能正确工作
- 添加必要的空值检查

## 实现步骤

### 1. 调整 loadSearchParamsFromQuery 函数
```javascript
const loadSearchParamsFromQuery = () => {
  // 直接从路由query中获取所有参数，然后依次赋值给对应的ref对象
  search.value = route.query.search || ''
  selectedDefect.value = route.query.defectName || ''
  // 将路由query中的faceNumber转换为数字类型，因为路由query中的值是字符串
  selectedFaceNumber.value = route.query.faceNumber ? parseInt(route.query.faceNumber, 10) : null
  
  // 先设置modelType，再设置modelCategory，避免监听器触发错误
  modelType.value = route.query.modelType || ''
  filterType.value = modelType.value
  
  // 最后设置modelCategory，确保所有依赖都已准备就绪
  modelCategory.value = route.query.modelCategory || ''
  filterMachine.value = route.query.filterMachine || ''
}
```

### 2. 添加初始化保护
```javascript
// 添加初始化状态标记
const isInitializing = ref(true)

// 在onMounted结束时设置为false，表示初始化完成
onMounted(() => {
  window.addEventListener('scroll', handleScroll)
  get_alldefectnames()
  
  // 从路由query中加载搜索参数
  loadSearchParamsFromQuery()
  
  // 初始化时获取数据
  fetchDefectCases()
  
  // 初始化完成，设置标记为false
  isInitializing.value = false
})
```

### 3. 优化 modelCategory 监听器
```javascript
// 监听模型类别变化时清除选中的缺陷
watch(() => modelCategory.value, () => {
  // 初始化期间不执行清除操作，避免清除刚恢复的搜索参数
  if (isInitializing.value) return
  
  clearSelectedDefects()
  saveSearchParamsToQuery()
})
```

### 4. 增强 modelCategoryRules 处理
```javascript
// 辅助函数：获取用于搜索的模型类别数组
function getModelCategoriesForSearch() {
  // 如果没有选择模型类别或模型类型，直接返回当前选择
  if (!modelCategory.value || !modelType.value) {
    return modelCategory.value
  }
  
  // 查找匹配的规则
  const rule = modelCategoryRules.find(rule => 
    rule.type === modelType.value && rule.sourceCategory === modelCategory.value
  )
  
  // 如果找到规则，返回包含源类别和关联类别的数组
  if (rule) {
    return [modelCategory.value, ...rule.relatedCategories]
  }
  
  // 没有匹配规则时，只返回当前选择的模型类别
  return modelCategory.value
}
```

## 预期效果

1. **从详情页返回时，检索条件正确恢复**：包括模型类型、模型类别、选中的面、缺陷等
2. **监听器不再提前触发**：避免了搜索参数被意外清除
3. **模型类别关联规则正常工作**：3D小盒和2D小盒(外)的关联搜索功能保持正常
4. **代码更加健壮**：添加了必要的保护和检查，提高了系统的稳定性

## 修复文件

- `src/views/HomeView.vue`